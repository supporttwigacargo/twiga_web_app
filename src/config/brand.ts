/**
 * TWIGA STAR CARGO — static brand defaults.
 *
 * These are only fallbacks used before company settings load from the
 * database. Everything a business owner may need to change (name, logo,
 * contacts, prefixes, colours, footers) lives in `company_settings` and is
 * edited from Company Settings. Do not hardcode business details elsewhere.
 *
 * Colour values were sampled from the supplied official logo
 * (twiga-star-cargo-logo-transparent.png): navy #223A72 and red #E81C24.
 * The navy shade #182A54 is a darker step of the logo navy.
 */
export const BRAND = {
  companyName: 'TWIGA STAR CARGO',
  shortName: 'TWIGA',
  code: 'TSC',
  storagePrefix: 'tsc',
  website: 'https://www.twigastarcargo.com',
  /** Public address of this app, used for links when it runs inside the native app shells. */
  appUrl: 'https://app.twigastarcargo.com',
  colors: {
    primary: '#223A72', // logo blue
    secondary: '#E81C24', // logo red
    navy: '#182A54', // darker logo navy
  },
} as const

/** Default document prefixes (editable in Company Settings). */
export const DEFAULT_DOCUMENT_PREFIXES = {
  shipment: `${BRAND.code}-SHP`,
  invoice: `${BRAND.code}-INV`,
  receipt: `${BRAND.code}-RCP`,
  packingList: `${BRAND.code}-PL`,
  grn: `${BRAND.code}-GRN`,
  customer: `${BRAND.code}-CUS`,
} as const
