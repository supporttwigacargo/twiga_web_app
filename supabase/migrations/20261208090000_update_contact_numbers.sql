-- TWIGA STAR CARGO — new contact numbers supplied by the owner on 2026-12-08.
--
-- WhatsApp:      +971 56 848 2789
-- Dubai call:    +971 50 992 1034
-- Tanzania call: +255 623 020 266
--
-- Replaces the earlier numbers (+971 54 285 9771 and +255 764 262 132).

update public.company_settings set
  phone          = '+971 50 992 1034',
  whatsapp       = '+971 56 848 2789',
  dubai_phone    = '+971 50 992 1034',
  tanzania_phone = '+255 623 020 266'
where id = 'default';

insert into supabase_migrations.schema_migrations (version, name)
values ('20261208090000', 'update_contact_numbers')
on conflict (version) do nothing;
