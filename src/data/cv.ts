export type CVEntry = {
  title: string; 
  place: string; 
  period: string; 
  points?: string[]; // story mode: the longer, personal version
  bullets?: string[]; // bullet point mode: short, CV-style lines. If missing, `points` is shown instead.
  logo?: string; 
  partsHeading?: string;
  parts?: CVPart[]; 
};

export type CVPart = {
  label?: string; 
  heading: string; 
  points?: string[]; 
  bullets?: string[]; // same as in CVEntry: shown in bullet point mode, falls back to `points`
};


export const experience: CVEntry[] = [
  {
    title: 'Team Lead, Software Engineer',
    place: 'Universal Instruments (Delta Electronics), Slovakia',
    period: '2025 - now',
    logo: '/logos/UniversalInstruments.PNG',
    bullets: [
      'Rewriting a 30-year-old real-time OS for [SMT machines](https://youtu.be/c8cY42-qMcM?si=vIBOFLk2VIuRedUB) into a modern multi-process Linux architecture.',
      'Took over project leadership shortly after joining as a software engineer.',
      'Learned the legacy OS and transferred the know-how to the team.',
      'Plan the work breakdown for all features of the new system.',
      'Built an internal Jira planning tool.',
      'Keep the team aligned on what each PR delivers in an AI-assisted workflow.',
      'Set up the team’s first self-hosted CI/CD pipeline.',
    ],
    points: [
      'I joined the ranks as a software engineer, helping deliver a massive task: rewriting\
      a 30-year-old real-time operating system for [SMT machines](https://youtu.be/c8cY42-qMcM?si=vIBOFLk2VIuRedUB).\
      Imagine 40 threads talking over a single VME bus. After this architecture went straight into the bin,\
      we decided to build a modern multi-process system, with well-encapsulated actors and, I kid you not,\
      with tests.',
      'Just after my probation period ended, our project manager said goodbye, and I took his seat.',
      'It was tough: our team did not have a roadmap, a plan, or know-how of how the old system worked.',
      'I learned to work with the old OS and brought the know-how back to the team.',
      'Now the real task begins: we have the Linux architecture, and I plan the entire work breakdown for all the features.',
      'I made a little Jira planning tool to solve planning forever, so that I can get back to coding.',
      'Now that we write skills and AI writes code, it is more important than ever to spend time understanding code changes\
      and making sure that the whole team knows what each PR moves us towards.',
      'I also set up our very first self-hosted CI/CD pipeline.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    place: 'Measurable Energy, United Kingdom',
    period: '2023 - 2025',
    logo: '/logos/m.e.jpg',
    bullets: [
      'Firmware engineer #2 (employee #18) at a smart wall socket IoT startup.',
      'Moved the device firmware to AWS IoT ahead of the Google IoT shutdown, with redundancy around OTA updates.',
      'Updated the whole device fleet to the new firmware.',
      'Split the codebase into shared business logic and hardware layers to support three devices.',
      'Set up a CI/CD pipeline to keep the codebase regression-free.',
      'Owned firmware releases under business pressure, including late-night debugging.',
    ],
    points: [
      'I was employee #18 and firmware guy #2; this was my first startup experience.',
      'Have you ever heard "We run as fast as we can just to stay in the same place"? Well, we did run fast.',
      'I joined around the time when Google planned to shut down its IoT services. This is bad news when your product \
      is a smart wall socket using IoT services to talk with the world.',
      'I shipped firmware using the AWS IoT library, along with redundancy measures around the over-the-air (OTA) update feature.',
      'We updated the fleet and lived to see successful investment rounds.',
      'With more investors, we expanded our HW product line. We had not one but three different devices!',
      'I separated parts of the code into common business logic and hardware layer components.',
      'I set up a CI/CD pipeline for us; I just like having a regression-free codebase.',
      'This was the closest I have been to business pressure, taking on the huge responsibility of shipping FW when it was needed, \
      sometimes debugging and fixing weird segfaults late into the night.',
      'I still miss the team.'
    ],
  },
  {
    title: 'Software Engineer',
    place: 'Ocado Technology, United Kingdom',
    logo: '/logos/ocado.svg',
    bullets: [
      'Developed firmware for [grocery-picking robots](https://youtu.be/e31UqBT5bKE?si=S4iWUNA09SiEY6Z3).',
      'Practised TDD and clean code in a fail-fast team.',
      'Shipped fixes and features weekly, tested in simulation and on a staging robot fleet.',
      'Analysed fleet data (about 1 GB per robot per hour, thousands of robots) with SQL to tell hardware outliers from software bugs.',
      'Automated attaching the robot simulator to the firmware for debugging, used by the ~50-person department.',
    ],
    period: '2018 - 2022',
    points: [
      '[I made robots pick groceries](https://youtu.be/e31UqBT5bKE?si=S4iWUNA09SiEY6Z3)',
      'This was an immensely formative experience; the robotics department I joined was the smoothest-running group I had ever worked with.',
      'In the pre-AI era, clean code was paramount and my seniors knew how to deliver it; I watched carefully.',
      'FAIL FAST! was our motto. Yes, this is where I learned all about TDD - we actually did it here.',
      'How do you fail fast if your bug shows up only once in a while? You make the bots run in a simulation.',
      'What if the simulation cannot yet capture the bug? You make a staging environment where you watch the robots crash.',
      'I shipped new fixes or features every week. And every week they ran on the staging fleet of robots.',
      'In a fleet of thousands of robots, every one of them produced about 1 GB of data every hour.',
      'I had to learn some SQL query-writing tricks to find out how well the FW was behaving. Data was quick to show us if an issue was a \
      hardware-caused outlier or a software bug.',
      'Despite solving hard problems around robot actuation and sensing, the code I am most proud of does NOT run on the robots themselves.\
      It is a small piece of code that helped everyone debug much faster. Our Java bot simulator needed the process ID of the firmware if we wanted to run\
      and debug our FW while running the bot simulator. I made sure that we did not have to copy-paste that ID manually, saving a few seconds each time \
      someone hit debug. By the time I left the company, most of the people in the department (50-odd people) did not know how to attach the simulator to the firmware\
      manually, because they never had to.'
      // 'With over 10k robots running around, '
    ],
  },
  {
    title: 'A mix of short internships and contract roles',
    place: '',
    period: '2014 - 2018',
    parts: [
      {
        label: 'Airbus, UK',
        heading: 'Mars rover locomotion deployment algorithm',
        points: [
          'I was working with an engineering model of a Mars rover.',
          'I was moving the rover from its stowed position to its deployed position, solving actuator positions for \
          different leg geometries.',
        ]
      },
      {
        label: 'u-blox, Finland',
        heading: 'GNSS firmware',
        points: [
          'I fixed my first bug in a production C codebase (a signed variable overflowing to a negative value).',
          'I released a new version of a protocol spec.',
        ]
      },
      {
        label: 'Space Systems Finland, Finland',
        heading: 'Gaia space observatory - Added Value Interface',
        points: [
          'I wrote unit tests for a Python script.',
          'The script generated asteroid taxonomy and geometry.',
        ]
      },
      {
        label: 'Technical University Vienna, Austria',
        heading: 'CFD post-processing',
        points: [
          'A large CFD dataset was crashing a Python library.',
          'I found the memory leak in the underlying C++ library and fixed it.',
        ]
      },
      {
        label: 'Tampere University, Finland',
        heading: 'GPU-accelerated signal processing',
        points: [
          'The Raspberry Pi had just been released, and it was becoming a thing.',
          'I implemented a program that could perform matrix multiplication on its GPU.',
          'This was helpful for image recognition algorithms.',
        ]
      }
    ]
  }
];

export const education: CVEntry[] = [
  {
    title: 'Joint Master Programme in Space Science and Technology',
    place: 'Germany, Sweden, Finland',
    period: '2015 - 2017',
    partsHeading: 'Semesters:',
    parts: [
      {
        label: '4th semester',
        heading: 'Master\'s thesis at Airbus D&S, Germany',
        points: ['Simulink and Simscape', 'Multibody simulation of a Eurofighter Typhoon nose landing gear'],
      },
      {
        label: '3rd semester',
        heading: 'Aalto University, Helsinki, Finland',
        points: ['Robotics', 'Reinforcement learning', 'System identification and simulation'],
      },
      {
        label: '2nd semester',
        heading: 'Luleå University of Technology, Kiruna Space Campus, Sweden',
        points: [
          'Electrical design in space',
          'Spacecraft environment interactions',
          'Optics',
          'Radar cold plasma observations',
        ],
      },
      {
        label: '1st semester',
        heading: 'Julius-Maximilians-Universität Würzburg, Germany',
        points: [
          'Spacecraft system design',
          'Space dynamics',
          'Attitude control',
          'Embedded real-time operating systems',
        ],
      },
    ],
  },
  {
    title: 'Bachelor\'s degree in Industrial Informatics',
    place: 'Slovak University of Technology',
    period: '2012 - 2015',
    points: [
      'Robotics and cybernetics',
      'Control theory - PID design and implementation',
      'Automation',
      'Sensing',
    ]
  }
];

// A few sentences shown at the top of the CV, next to the download button.
// Leave it as '' to hide it.
export const summary =
  'Embedded software engineer and team lead with a background in robotics and space technology. \
I have shipped firmware for robot fleets and IoT devices. I am currently developing a real-time OS for a state-of-the-art surface mount technology.';

// Short words or phrases, shown as small tags.
export const skills: string[] = ['C', 'C++', 'Python', 'CI/CD', 'Embedded', 'ESP32', 'IoT', 'AWS', 'QP/C', 'Matlab', 'Simulink', 'React', 'Linux', 'Bash', 'Java'];
