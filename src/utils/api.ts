import config from '../../config.json';
import aboutText from '../../about.md';

// about.md is bundled locally. config.readmeUrl names that file; do not fetch a remote README.

export const getProjects = async () => {
  try {
    const res = await fetch(
      `https://api.github.com/users/${config.social.github}/repos`,
    );
    if (!res.ok) {
      return null;
    }
    return await res.json();
  } catch {
    return null;
  }
};

export const getReadme = async () => {
  return aboutText.replace(/\n$/, '');
};

export const getWeather = async (city: string): Promise<string> => {
  try {
    const res = await fetch(
      `https://wttr.in/${encodeURIComponent(city)}?ATm`,
    );
    if (!res.ok) {
      return 'weather: unavailable';
    }
    const text = await res.text();
    return text ? text : 'weather: unavailable';
  } catch {
    return 'weather: unavailable';
  }
};

export const getQuote = async () => {
  try {
    const res = await fetch('https://api.quotable.io/random');
    if (!res.ok) {
      return { quote: 'quote: unavailable' };
    }
    const data = await res.json();
    const content = typeof data?.content === 'string' ? data.content : '';
    const author = typeof data?.author === 'string' ? data.author : '';
    if (!content) {
      return { quote: 'quote: unavailable' };
    }
    return {
      quote: author ? `“${content}” — ${author}` : `“${content}”`,
    };
  } catch {
    return { quote: 'quote: unavailable' };
  }
};
