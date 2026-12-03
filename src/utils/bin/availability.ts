import config from '../../../config.json';

const unavailable = new Set<string>();

if (!config.email) {
  unavailable.add('email');
}

if (!config.resume_url) {
  unavailable.add('resume');
}

if (!config.social?.linkedin) {
  unavailable.add('linkedin');
}

if (!config.donate_urls?.paypal && !config.donate_urls?.patreon) {
  unavailable.add('donate');
}

export const isCommandAvailable = (command: string): boolean =>
  !unavailable.has(command);
