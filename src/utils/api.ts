import axios from 'axios';
import config from '../../config.json';
import aboutText from '../../about.md';

// about.md is bundled locally. config.readmeUrl names that file; do not fetch a remote README.

export const getProjects = async () => {
  const { data } = await axios.get(
    `https://api.github.com/users/${config.social.github}/repos`,
  );
  return data;
};

export const getReadme = async () => {
  return aboutText.replace(/\n$/, '');
};

export const getWeather = async (city: string): Promise<string> => {
  try {
    const { data } = await axios.get(`https://wttr.in/${city}?ATm`);
    return typeof data === 'string' ? data : 'weather: unavailable';
  } catch {
    return 'weather: unavailable';
  }
};

export const getQuote = async () => {
  const { data } = await axios.get('https://api.quotable.io/random');
  const content = typeof data?.content === 'string' ? data.content : '';
  const author = typeof data?.author === 'string' ? data.author : '';
  return {
    quote: `“${content}” — ${author}`,
  };
};
