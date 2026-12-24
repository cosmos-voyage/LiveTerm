// List of commands that do not require API calls

import config from '../../../config.json';
import { getReadme } from '../api';
import { anchor, linkClass, trustedHtml } from '../html';
import { isCommandAvailable } from './availability';

const helpGroups: { title: string; entries: [string, string][] }[] = [
  {
    title: '介绍与链接',
    entries: [
      ['about', '中英自我介绍'],
      ['readme', '中英自我介绍'],
      ['sumfetch', '简要摘要'],
      ['banner', '首页 VOYAGER 字（打开页面也会自动出现）'],
      ['github', '打开 GitHub 主页 https://github.com/cosmos-voyage/'],
      ['repo', '打开本站点仓库 https://github.com/cosmos-voyage/LiveTerm'],
      ['projects', '列出 GitHub 上的仓库'],
      ['tv', '打开影视站 LibreTV https://tv.cosmos-voyage.top'],
    ],
  },
  {
    title: '实用工具',
    entries: [
      ['help', '显示指令说明'],
      ['clear', '清屏（Ctrl+L 同样清屏）'],
      ['weather', '查询天气，用法 weather [city]'],
      ['quote', '随机一句名言'],
      ['date', '显示日期'],
      ['echo', '回显文字'],
      ['whoami', '显示当前用户'],
    ],
  },
  {
    title: '搜索',
    entries: [
      ['google', '用 Google 打开查询，用法 google [query]'],
      ['duckduckgo', '用 DuckDuckGo 打开查询，用法 duckduckgo [query]'],
      ['bing', '用 Bing 打开查询，用法 bing [query]'],
      ['reddit', '用 Reddit 打开查询，用法 reddit [query]'],
    ],
  },
  {
    title: '玩笑与彩蛋',
    entries: [
      ['ls', '玩笑指令，不是真正的文件系统'],
      ['cd', '玩笑指令，不是真正的文件系统'],
      ['vi', '彩蛋'],
      ['vim', '彩蛋'],
      ['nvim', '彩蛋'],
      ['emacs', '彩蛋'],
      ['sudo', '彩蛋，会 rickroll'],
    ],
  },
  {
    title: '按键',
    entries: [['Tab', '指令补全']],
  },
];

const alwaysListed = new Set(['clear', 'Tab']);

const openExternal = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

// Help
export const help = async (args: string[]): Promise<string> => {
  const sections = helpGroups
    .map(({ title, entries }) => {
      const lines = entries
        .filter(([name]) => alwaysListed.has(name) || isCommandAvailable(name))
        .map(([name, description]) => `  ${name.padEnd(14)}${description}`);
      if (!lines.length) {
        return '';
      }
      return [title, ...lines].join('\n');
    })
    .filter(Boolean);

  return ['可用指令：', '', sections.join('\n\n')].join('\n');
};

// Redirection
export const repo = async (args: string[]): Promise<string> => {
  openExternal(`${config.repo}`);
  return 'Opening Github repository...';
};

// About
export const about = async (args: string[]): Promise<string> => {
  return getReadme();
};

export const resume = async (args: string[]): Promise<string> => {
  if (!config.resume_url) {
    return 'resume: unavailable';
  }
  openExternal(`${config.resume_url}`);
  return 'Opening resume...';
};

// Donate
export const donate = async (args: string[]) => {
  const paypal = config.donate_urls?.paypal;
  const patreon = config.donate_urls?.patreon;
  if (!paypal && !patreon) {
    return 'donate: unavailable';
  }

  const links = [];
  if (paypal) {
    links.push(`- ${anchor(paypal, 'paypal', { className: linkClass })}`);
  }
  if (patreon) {
    links.push(`- ${anchor(patreon, 'patreon', { className: linkClass })}`);
  }

  return trustedHtml(`thank you for your interest.
here are the ways you can support my work:
${links.join('\n')}
`);
};

// Contact
export const email = async (args: string[]): Promise<string> => {
  if (!config.email) {
    return 'email: unavailable';
  }
  window.open(`mailto:${config.email}`);
  return `Opening mailto:${config.email}...`;
};

export const github = async (args: string[]): Promise<string> => {
  if (!config.social?.github) {
    return 'github: unavailable';
  }
  openExternal(`https://github.com/${config.social.github}/`);

  return 'Opening github...';
};

export const tv = async (args: string[]): Promise<string> => {
  openExternal('https://tv.cosmos-voyage.top');
  return 'Opening LibreTV...';
};

export const linkedin = async (args: string[]): Promise<string> => {
  if (!config.social?.linkedin) {
    return 'linkedin: unavailable';
  }
  openExternal(`https://www.linkedin.com/in/${config.social.linkedin}/`);

  return 'Opening linkedin...';
};

// Search
export const google = async (args: string[]): Promise<string> => {
  const query = args.join(' ').trim();
  if (!query) {
    return 'Usage: google [query]';
  }
  openExternal(`https://google.com/search?q=${encodeURIComponent(query)}`);
  return `Searching google for ${query}...`;
};

export const duckduckgo = async (args: string[]): Promise<string> => {
  const query = args.join(' ').trim();
  if (!query) {
    return 'Usage: duckduckgo [query]';
  }
  openExternal(`https://duckduckgo.com/?q=${encodeURIComponent(query)}`);
  return `Searching duckduckgo for ${query}...`;
};

export const bing = async (args: string[]): Promise<string> => {
  const query = args.join(' ').trim();
  if (!query) {
    return 'Usage: bing [query]';
  }
  openExternal(`https://bing.com/search?q=${encodeURIComponent(query)}`);
  return `Wow, really? You are using bing for ${query}?`;
};

export const reddit = async (args: string[]): Promise<string> => {
  const query = args.join(' ').trim();
  if (!query) {
    return 'Usage: reddit [query]';
  }
  openExternal(`https://www.reddit.com/search/?q=${encodeURIComponent(query)}`);
  return `Searching reddit for ${query}...`;
};

// Typical linux commands
export const echo = async (args: string[]): Promise<string> => {
  return args.join(' ');
};

export const whoami = async (args: string[]): Promise<string> => {
  return `${config.ps1_username}`;
};

export const ls = async (args: string[]): Promise<string> => {
  return `a
bunch
of
fake
directories`;
};

export const cd = async (args: string[]): Promise<string> => {
  return `unfortunately, i cannot afford more directories.`;
};

export const date = async (args: string[]): Promise<string> => {
  return new Date().toString();
};

export const vi = async (args: string[]): Promise<string> => {
  return `woah, you still use 'vi'? just try 'vim'.`;
};

export const vim = async (args: string[]): Promise<string> => {
  return `'vim' is so outdated. how about 'nvim'?`;
};

export const nvim = async (args: string[]): Promise<string> => {
  return `'nvim'? too fancy. why not 'emacs'?`;
};

export const emacs = async (args?: string[]): Promise<string> => {
  return `you know what? just use vscode.`;
};

export const sudo = async (args?: string[]): Promise<string> => {
  openExternal('https://www.youtube.com/watch?v=dQw4w9WgXcQ'); // ...I'm sorry
  return `Permission denied: with little power comes... no responsibility? `;
};

// Banner
export const banner = (args?: string[]) => {
  return trustedHtml(`
 █████   █████    ███████    █████ █████   █████████     █████████  ██████████ ███████████
░░███   ░░███   ███░░░░░███ ░░███ ░░███   ███░░░░░███   ███░░░░░███░░███░░░░░█░░███░░░░░███
 ░███    ░███  ███     ░░███ ░░███ ███   ░███    ░███  ███     ░░░  ░███  █ ░  ░███    ░███
 ░███    ░███ ░███      ░███  ░░█████    ░███████████ ░███          ░██████    ░██████████
 ░░███   ███  ░███      ░███   ░░███     ░███░░░░░███ ░███    █████ ░███░░█    ░███░░░░░███
  ░░░█████░   ░░███     ███     ░███     ░███    ░███ ░░███  ░░███  ░███ ░   █ ░███    ░███
    ░░███      ░░░███████░      █████    █████   █████ ░░█████████  ██████████ █████   █████
     ░░░         ░░░░░░░       ░░░░░    ░░░░░   ░░░░░   ░░░░░░░░░  ░░░░░░░░░░ ░░░░░   ░░░░░

Type 'help' to see the list of available commands.
Type 'sumfetch' to display summary.
Type 'repo' or click ${anchor(config.repo, 'here', {
    className: linkClass,
  })} for the Github repository.
`);
};
