import twigaLogo from '../imports/twiga-logo.png'

/** Logo configured in Company Settings, falling back to the bundled TWIGA logo. */
export function companyLogoUrl(logoPath?: string): string {
  return logoPath?.trim() || twigaLogo
}
