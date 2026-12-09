export type Project = {
  title: string;
  description: string;
  link?: string; // optional: a URL to the project (GitHub, live site, ...)
};

// Your projects, in the order they appear on the page.
// To add one, copy this template inside the [ ] brackets and fill it in:
//
//   {
//     title: 'Project name',
//     description: 'One or two sentences about it.',
//     link: 'https://...',
//   },
//
export const projects: Project[] = [
  {
    title: 'This Website!',
    description: 'This is a self-hosted website, served from an old Android phone using Termux, a terminal emulator.',
    link: 'https://github.com/MrVandemar/website',
  },
  {
    title: 'Daily Budget Notification',
    description: 'This is a script run by cron, which works out how much money I can spend today. It uses a bank aggregator\'s API to get the data, and ntfy to send a notification to my phone.',
    link: 'https://github.com/MrVandemar/bankapi',
  },
  {
    title: 'Automated CFD and stock trading script',
    description: 'I always thought that making trades and investing by hand was not the right way to do it. Only once I started looking around the scene, I found out that not only was I \
    quite late to this game, but that the majority of all trades today are done programmatically. It\'s still fun to try out my own strategies with paper trading. There are brokers out there that will \
    let you trade through their API.',
  }
];
