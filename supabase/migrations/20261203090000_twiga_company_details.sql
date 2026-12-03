-- TWIGA STAR CARGO — company contact details for printed documents.
--
-- Values are copied from the official website (https://www.twigastarcargo.com,
-- read 2026-12-03). Only blank fields are filled, so details an administrator
-- has already entered in Company Settings are never overwritten.

update public.company_settings set
  company_name     = 'TWIGA STAR CARGO',
  address          = coalesce(nullif(address, ''), 'Avon Building, Sabkha Road, Deira, Dubai, UAE'),
  phone            = coalesce(nullif(phone, ''), '+971 54 285 9771'),
  email            = coalesce(nullif(email, ''), 'info@twigastarcargo.com'),
  whatsapp         = coalesce(nullif(whatsapp, ''), '+971 54 285 9771'),
  website          = 'https://www.twigastarcargo.com',
  dubai_address    = coalesce(nullif(dubai_address, ''), 'Avon Building, Sabkha Road, Deira, Dubai, UAE'),
  dubai_phone      = coalesce(nullif(dubai_phone, ''), '+971 54 285 9771'),
  dubai_email      = coalesce(nullif(dubai_email, ''), 'info@twigastarcargo.com'),
  tanzania_address = coalesce(nullif(tanzania_address, ''), 'Mwinyijuma RD House No 15, Mwananyamala, Kinondoni, Dar es Salaam, Tanzania'),
  tanzania_phone   = coalesce(nullif(tanzania_phone, ''), '+255 764 262 132'),
  tanzania_email   = coalesce(nullif(tanzania_email, ''), 'info@twigastarcargo.com'),
  primary_color    = '#223A72',
  secondary_color  = '#E81C24',
  accent_color     = '#182A54'
where id = 'default';

insert into supabase_migrations.schema_migrations (version, name)
values ('20261203090000', 'twiga_company_details')
on conflict (version) do nothing;
