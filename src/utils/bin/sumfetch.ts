import config from '../../../config.json';

const anchor = (href: string, label: string) =>
  `<u><a href="${href}" target="_blank">${label}</a></u>`;

const resumeLine = config.resume_url
  ? ` ${anchor(config.resume_url, 'resume')}`
  : '';
const repoLine = config.repo ? `爵 ${anchor(config.repo, 'Github repo')}` : '';
const emailLine = config.email
  ? ` ${anchor(`mailto:${config.email}`, config.email)}`
  : '';
const githubLine = config.social.github
  ? ` ${anchor(
      `https://github.com/${config.social.github}`,
      `github.com/${config.social.github}`,
    )}`
  : '';
const linkedinLine = config.social.linkedin
  ? ` ${anchor(
      `https://linkedin.com/in/${config.social.linkedin}`,
      `linkedin.com/in/${config.social.linkedin}`,
    )}`
  : '';
const paypalLine = config.donate_urls.paypal
  ? ` ${anchor(config.donate_urls.paypal, config.donate_urls.paypal)}`
  : '';
const patreonLine = config.donate_urls.patreon
  ? ` ${anchor(config.donate_urls.patreon, config.donate_urls.patreon)}`
  : '';

const aboutSlots = [resumeLine, repoLine].filter(Boolean);
const contactSlots = [emailLine, githubLine, linkedinLine].filter(Boolean);
const donateSlots = [paypalLine, patreonLine].filter(Boolean);
const donateHeader = donateSlots.length ? ' DONATE' : '';
const donateRule = donateSlots.length ? '-----------' : '';

const siteLine = (href: string, label: string) =>
  `爵 ${anchor(href, `${label}  ${href}`)}`;

const siteLines = [
  '-----------',
  '爵 站点 / sites',
  siteLine('https://www.cosmos-voyage.top', '终端简历'),
  siteLine('https://tv.cosmos-voyage.top', '影视站 LibreTV'),
];

const footerLines = donateSlots.length
  ? [donateRule, donateHeader, ...donateSlots, ...siteLines]
  : siteLines;

// Keep filled rows together. Empty contact slots used to leave a gap
// before the sites section; those blanks now fall after the last line.
const lowerLines = [...contactSlots, ...footerLines];
const lower = (index: number) => lowerLines[index] ?? '';
const extraFooter = lowerLines.slice(7).join('\n');

const sumfetch = async (args: string[]): Promise<string> => {
  if (config.ascii === 'cveinnt') {
    return `                                                  
             @@@@@@@@@@@@@                   sumfetch: summary display
        @@@@               @@@@             -----------
      @@                       @@            ABOUT
    @@                           @@          ${config.name}
  @@                               @@       ﰩ ${config.ps1_hostname}
 @@                         @@@     @@      ${aboutSlots[0] ?? ''}
@@        @@@                        @@     ${aboutSlots[1] ?? ''}
@@                                   @@     -----------
@@             .@@@@@@@@@@.          @@      CONTACT 
 @@           @@          @@        @@      ${lower(0)}
  @@           @@        @@        @@       ${lower(1)}
   @@             @@@@@@          @@        ${lower(2)}
     @@@                        @@@         ${lower(3)}
        @@@                  @@@ @@         ${lower(4)}
         @|  @@@@@@@@@@@@@@@@   @@          ${lower(5)}
         @|                      @@         ${lower(6)}
${extraFooter}
`;
  } else {
    return `
           ▄▓▓▓▓▓▓▓▓▓▓▓▓▓▓▄                  sumfetch
        ▄▓▓▀ ▄▓▓▀▓▓▓▀▓▓▄ ▀▀▓▓▄              -----------
      ▓▓▀  ▄▓▀   ▐▓▓  ▀▓▓    ▓▓▄             ABOUT
    ▄▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓            ${config.name}
   ▓▓     ▓▓▓    ▐▓▓    ▐▓▓     ▓▓          ${aboutSlots[0] ?? ''}
▐▓▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▓       ${aboutSlots[1] ?? ''}
▐▓                                 ▐▓       -----------
▐▓         > V O Y A G E R         ▐▓        CONTACT 
▐▓                                 ▐▓       ${lower(0)}
▐▓▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▓       ${lower(1)}
   ▓▓      ▐▓▓    ▓▓    ▐▓▓     ▓▓          ${lower(2)}
    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓           ${lower(3)}
      ▓▓▓   ▐▓▓   ▓▓   ▓▓▓   ▓▓▀            ${lower(4)}
        ▀▓▓▄▄ ▀▓▓▄▓▓▄▓▓▓▄▄▓▓▀               ${lower(5)}
            ▀▓▓▓▓▓▓▓▓▓▓▓▀▀                  ${lower(6)}
${extraFooter}
`;
  }
};

export default sumfetch;
