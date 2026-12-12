// // List of commands that require API calls

import { getProjects } from '../api';
import { getQuote } from '../api';
import { getReadme } from '../api';
import { getWeather } from '../api';
import { anchor, escapeHtml, linkClass, trustedHtml } from '../html';

export const projects = async (args: string[]) => {
  const repos = await getProjects();
  if (!Array.isArray(repos)) {
    return 'projects: unavailable';
  }

  return trustedHtml(
    repos
      .map((repo) => {
        const name = escapeHtml(String(repo?.name ?? ''));
        const url = String(repo?.html_url ?? '');
        return `${name} - ${anchor(url, url, {
          className: linkClass,
          underline: false,
        })}`;
      })
      .join('\n'),
  );
};

export const quote = async (args: string[]): Promise<string> => {
  const data = await getQuote();
  return data.quote;
};

export const readme = async (args: string[]): Promise<string> => {
  return getReadme();
};

export const weather = async (args: string[]): Promise<string> => {
  const city = args.join('+');
  if (!city) {
    return 'Usage: weather [city]. Example: weather casablanca';
  }
  const weather = await getWeather(city);
  return typeof weather === 'string' ? weather : 'weather: unavailable';
};
