-- Public tracking must not reveal who the cargo belongs to.
--
-- Tracking numbers (TSC-SHP-YYYYMMDD-0001) are sequential, so anyone could
-- guess them. `track_shipment` is callable by anon and used by the app's
-- public tracking page (/?tracking=...) and the agent API. It used to return
-- the receiver's (customer's) name. This version drops the receiver and also
-- hides voided shipments, matching get_public_shipment_tracking.

create or replace function public.track_shipment(p_tracking_number text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_shipment public.shipments%rowtype;
begin
  select * into v_shipment
  from public.shipments
  where upper(tracking_number) = upper(btrim(p_tracking_number))
    and voided_at is null;
  if not found then return null; end if;

  return jsonb_build_object(
    'shipmentNumber', v_shipment.tracking_number,
    'status', v_shipment.status,
    'statusLabel', public.shipment_status_label(v_shipment.status),
    'isOnHold', v_shipment.is_on_hold,
    'origin', v_shipment.origin,
    'destination', v_shipment.destination_city || ', ' || v_shipment.destination,
    'currentLocation', coalesce((
      select history.location
      from public.shipment_status_history as history
      where history.shipment_id = v_shipment.id
        and history.location is not null
      order by history.changed_at desc, history.id desc
      limit 1
    ), v_shipment.destination_city),
    'weightKg', v_shipment.weight_kg,
    'pcs', v_shipment.pcs,
    'lastUpdate', v_shipment.updated_at,
    'history', coalesce((
      select jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
        'status', history.new_status,
        'label', public.shipment_status_label(history.new_status),
        'location', history.location,
        'customsType', history.customs_type,
        'customsLocation', history.customs_location,
        'time', history.changed_at,
        'description', history.public_note
      )) order by history.changed_at, history.id)
      from public.shipment_status_history as history
      where history.shipment_id = v_shipment.id
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.track_shipment(text) from public;
grant execute on function public.track_shipment(text) to anon, authenticated;

insert into supabase_migrations.schema_migrations (version, name)
values ('20261203180000', 'public_tracking_hide_receiver')
on conflict (version) do nothing;
