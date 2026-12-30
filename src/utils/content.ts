/**
 * Returns true when a text field contains real content.
 * Empty strings, whitespace-only values, and "[ADD HERE]" placeholders
 * are treated as empty so unfinished sections or buttons stay hidden.
 */
export function hasContent(value?: string | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.toUpperCase().includes('[ADD HERE]')) return false;
  return true;
}

/**
 * Validates external URLs before rendering target="_blank".
 */
export function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}

/**
 * Smoothly scrolls to a section by ID without adding `#section` to the URL bar,
 * so refreshing the page always starts cleanly at the top with a spotless URL.
 */
export function scrollToSection(sectionId: string): void {
  const cleanId = sectionId.replace(/^#/, '');

  if (cleanId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    const target = document.getElementById(cleanId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Keep the address bar clean (no lingering #hash after clicking nav links)
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}
