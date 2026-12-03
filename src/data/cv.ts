export type CVEntry = {
  title: string; // your role, or the degree / course name
  place: string; // company, school, ...
  period: string; // e.g. '2021 – now'
  points?: string[]; // optional: a few short bullet points. Links: '[link text](https://...)'
};


export const experience: CVEntry[] = [
  {
    title: 'Team Lead, Software Engineer',
    place: 'Universal Instruments (Delta Electronics), Slovakia',
    period: '2025 – now',
    points: [
      'I joined the ranks as a software engineer, helping deliver on a massive task of rewriting\
      30 years old real time operating system.\
      Imagine 40 threads talking over a single VME bus. After this architecture had gone straight into the bin,\
      we decided to build a modern multi-process system, with well-encapsulated actors and, I kid you not,\
      with tests.',
      'Just after my probation period ended, our project manager gave us a goodbye, and I took his seat.',
      'It was tough: our team did not have a road map, a plan or know-how of how the old system works',
      'I learned to operate [the machine](https://youtu.be/c8cY42-qMcM?si=vIBOFLk2VIuRedUB) with the old OS and brought the know-how back to the team',
      'Now the real task begins - we have the Linux architecture, I plan the entire work breakdown for all of the features',
      'I made a little Jira planning tool to solve planning forever, so that I can come back to code',
      'Now that we write skills, and AI writes code, it is more important than ever to spend time understanding code changes\
      and make sure that the whole team knows what each PR moves us towards.',
      'I also set up our very first own locally hosted CI/CD pipeline',
    ],
  },
  {
    title: 'Senior Software Engineer',
    place: 'Measurable Energy, United Kingdom',
    period: '2023 – 2025',
    points: [
      'I was employee #18 and firmware guy #2; this was my first startup experience',
      'Have you ever heard "We run as fast as we can, just to stay at the same spot? ". Well, we did run fast.',
      'I joined around the time when Google planned to shut down its IoT services. This is bad news when your product \
      is a smart wall socket using IoT services to talk with the world.',
      'I shipped firmware using AWS IoT library, along with redundancy measures around over-the-air(OTA) update feature',
      'We updated the fleet, and lived to see successful investment rounds',
      'With more investors, we expanded HW products. We had not one, but 3 different devices!',
      'I separated parts of the code into common business logic and hardware layer components',
      'I set up a CI/CD pipeline for us, I just like having that regression free codebase',
      'This was the closest I have been to the business pressure, taking on huge responsibility to ship FW when it was needed, \
      sometimes debugging and fixing weird segfaults late into the night',
      'I still miss the team'
    ],
  },
  {
    title: 'Software Engineer',
    place: 'Ocado Technology, United Kingdom',
    period: '2018 – 2022',
    points: [
      'I made robots pick groceries',
      'This was immensely formative experience, the robotics department I joined was the smoothest running group I had ever worked with',
      'In the pre-AI era, clean code was paramount and my seniors knew how to deliver it; I watched carefully',
      'FAIL FAST! was our motto. Yes, this is where I learned all about TDD - we actually did it here',
      'How do you fail fast if your bug shows up only once in a while? You make them run in a big simulation.',
      'What if the simulation cannot yet capture the bug? You make a staging environment where you watch the robots crash',
      'I shipped new code every week, every week it got put on our testing fleet of robots',
      // 'With over 10k robots running around, '
    ],
  },
];

export const education: CVEntry[] = [
  {
    title: 'I am working on this section',
    place: '',
    period: '',
  },
];

// Short words or phrases, shown as small tags.
export const skills: string[] = ['C', 'C++', 'Python', 'CI/CD', 'Embedded', 'ESP32', 'IoT', 'AWS', 'QP/C', 'React', 'Linux', 'Bash', 'Java'];
