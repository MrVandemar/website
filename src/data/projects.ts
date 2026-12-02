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
    title: 'This Website !',
    description: 'This is a self hosted website. I am using an old Android phone to serve with the help of Termux, terminal emulator.',
    link: 'https://github.com/MrVandemar/website',
  },
  {
    title: 'Daily Budget Notification',
    description: 'This is a script ran by crond service, which finds out how much money I can spend today. It uses a an api of a bank agregator to get the data; and NTFY to send a notification to my phone.',
    link: 'https://github.com/MrVandemar/bankapi',
  },
];
