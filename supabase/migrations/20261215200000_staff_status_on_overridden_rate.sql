-- Fix: ordinary staff could not update the status of a shipment whose rate
-- had been overridden (reported 2026-12-15).
--
-- guard_shipment_pricing_snapshot() refused EVERY update of a shipment with
-- rate_overridden = true unless the caller was an Admin or Manager, so a
-- status change by Operations Staff failed with "Only Admin or Manager can
-- override a shipment rate." Now only creating or changing an override is
-- checked, and Edit Shipment (which sets app.invoice_amend_authorized) is
-- allowed for every staff member, as agreed on 2026-12-14. The rest of the
-- function is unchanged from 20260912090000.

create or replace function public.guard_shipment_pricing_snapshot()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  if new.rate_overridden then
    -- Only a NEW or CHANGED override needs a Manager/Admin. Before, every
    -- update of a shipment that already had an overridden rate (a status
    -- change, a hold) was refused for ordinary staff. Edit Shipment
    -- (correct_shipment_invoice) may change the rate for any staff member;
    -- it records who did it in the shipment's Change History.
    if (tg_op = 'INSERT'
        or old.rate_overridden is distinct from new.rate_overridden
        or old.applied_rate_usd is distinct from new.applied_rate_usd
        or old.override_reason is distinct from new.override_reason)
      and coalesce(current_setting('app.invoice_amend_authorized', true), 'false') <> 'true'
      and public.staff_role() not in ('Admin','Manager') then
      raise exception 'Only Admin or Manager can override a shipment rate.';
    end if;
    if new.override_reason is null or btrim(new.override_reason) = '' then
      raise exception 'An override reason is required.';
    end if;
    new.overridden_by := coalesce(new.overridden_by, auth.uid());
    new.override_timestamp := coalesce(new.override_timestamp, now());
  elsif new.standard_rate_usd is not null and new.applied_rate_usd is distinct from new.standard_rate_usd then
    raise exception 'A changed applied rate must be recorded as an authorized override.';
  end if;

  if new.invoice_finalized_at is not null then
    if new.base_amount_usd is null or new.invoice_currency is null or new.invoice_amount is null then
      raise exception 'A finalized invoice requires base amount, invoice currency and invoice amount snapshots.';
    end if;
    if new.invoice_currency = 'TZS' and new.usd_to_tzs_rate_used is null then
      raise exception 'A TZS invoice requires the USD/TZS rate snapshot.';
    end if;
    if new.invoice_currency = 'AED' and new.usd_to_aed_rate_used is null then
      raise exception 'An AED invoice requires the USD/AED rate snapshot.';
    end if;
  end if;

  if tg_op = 'UPDATE'
    and old.invoice_finalized_at is not null
    and coalesce(current_setting('app.invoice_amend_authorized', true), 'false') <> 'true'
    and (
      new.customer_name_snapshot is distinct from old.customer_name_snapshot or
      new.customer_phone_snapshot is distinct from old.customer_phone_snapshot or
      new.customer_email_snapshot is distinct from old.customer_email_snapshot or
      new.shipment_type is distinct from old.shipment_type or
      new.description is distinct from old.description or
      new.weight_kg is distinct from old.weight_kg or
      new.volume_cbm is distinct from old.volume_cbm or
      new.pcs is distinct from old.pcs or
      new.pricing_unit is distinct from old.pricing_unit or
      new.standard_rate_usd is distinct from old.standard_rate_usd or
      new.applied_rate_usd is distinct from old.applied_rate_usd or
      new.rate_overridden is distinct from old.rate_overridden or
      new.override_reason is distinct from old.override_reason or
      new.base_currency is distinct from old.base_currency or
      new.base_amount_usd is distinct from old.base_amount_usd or
      new.usd_to_tzs_rate_used is distinct from old.usd_to_tzs_rate_used or
      new.usd_to_aed_rate_used is distinct from old.usd_to_aed_rate_used or
      new.selected_exchange_rate is distinct from old.selected_exchange_rate or
      new.exchange_rate_date is distinct from old.exchange_rate_date or
      new.invoice_currency is distinct from old.invoice_currency or
      new.invoice_amount is distinct from old.invoice_amount or
      new.invoice_number is distinct from old.invoice_number or
      new.invoice_finalized_at is distinct from old.invoice_finalized_at
    )
  then
    raise exception 'Finalized invoice pricing snapshots are immutable.';
  end if;

  return new;
end;
$$;
revoke all on function public.guard_shipment_pricing_snapshot() from public, anon, authenticated;

insert into supabase_migrations.schema_migrations (version, name)
values ('20261215200000', 'staff_status_on_overridden_rate') on conflict (version) do nothing;
