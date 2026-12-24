// Command output is either plain text or site-authored HTML.
// Plain text covers user input and external text, and is rendered as text.
// trustedHtml is only for links and layout written by this site.
const trustedBrand = Symbol('trusted-html');

export const linkClass = 'text-light-blue dark:text-dark-blue underline';

export type TrustedHtml = {
  readonly html: string;
  readonly [trustedBrand]: true;
};

export type CommandOutput = string | TrustedHtml;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function trustedHtml(html: string): TrustedHtml {
  return {
    html,
    [trustedBrand]: true,
  };
}

export function isTrustedHtml(value: CommandOutput): value is TrustedHtml {
  return (
    typeof value === 'object' &&
    value !== null &&
    trustedBrand in value &&
    typeof value.html === 'string'
  );
}

export function isSafeHref(href: string): boolean {
  try {
    const url = new URL(href, 'https://example.com');
    return (
      url.protocol === 'http:' ||
      url.protocol === 'https:' ||
      url.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

export function anchor(
  href: string,
  label: string,
  options?: { className?: string; underline?: boolean },
): string {
  const text = escapeHtml(label);
  if (!isSafeHref(href)) {
    return text;
  }

  const className = options?.className;
  const classAttr = className ? ` class="${escapeHtml(className)}"` : '';
  const link = `<a${classAttr} href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  return options?.underline === false ? link : `<u>${link}</u>`;
}
