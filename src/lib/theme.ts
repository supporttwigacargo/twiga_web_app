import type { CompanySettings } from '../types'

const HEX = /^#[0-9a-f]{6}$/i

/**
 * Applies brand colours from Company Settings to the central CSS tokens in
 * src/index.css. Tailwind v4 utilities (bg-navy-700, bg-cargo-500, …) read the
 * same CSS variables, so the whole UI follows the configured palette.
 * Invalid values are ignored and the bundled TWIGA palette stays active.
 */
export function applyBrandTheme(settings: Pick<CompanySettings, 'primaryColor' | 'secondaryColor' | 'accentColor'>, root: HTMLElement = document.documentElement): void {
  const set = (names: string[], value: string) => {
    if (!HEX.test(value)) return
    for (const name of names) root.style.setProperty(name, value)
  }
  set(['--tsc-primary', '--color-navy-700'], settings.primaryColor)
  set(['--tsc-secondary', '--color-cargo-500'], settings.secondaryColor)
  set(['--tsc-navy', '--color-navy-900'], settings.accentColor)
}
