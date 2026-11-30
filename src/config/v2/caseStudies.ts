import type { MetricEvidence } from '@/src/config/v2/profile';

const unconfirmedMethod = 'TODO: [FILL: baseline and method for this metric]';

export type CaseStory = {
  eyebrow: string;
  lede: string;
  /** Required one-sentence summary at the top of every case study. No invented numbers. */
  tldr: string;
  support: string;
  /** Let the opening paragraphs use the full story column. */
  supportWide?: boolean;
  /** Show screens without the caption line under each one. */
  hideCaptions?: boolean;
  facts: { label: string; value: string }[];
  problemTitle: string;
  problemPoints: { title: string; body: string }[];
  problemClose: string;
  /** Diagram that states the solution, after the challenge. */
  solutionImage?: { src: string; alt: string };
  ideaTitle: string;
  ideaFlow: string[];
  idea: string;
  /** Questions asked; `answer` adds what was heard, shown under each one. */
  questions: { index: string; body: string; answer?: string }[];
  ideaNote: string;
  /** Planning image, shown before the designed screens. */
  plan?: { label: string; title: string; body: string; image: { src: string; alt: string } };
  redesignTitle: string;
  /** Place the roles block before the journey. */
  rolesFirst?: boolean;
  moments: {
    label: string;
    title: string;
    body: string;
    image: { src: string; alt: string };
    /** Extra screens shown with this moment, not as their own step. */
    also?: { src: string; alt: string }[];
    /** Screens shown in one row, above any video. */
    pair?: { src: string; alt: string }[];
    video?: string;
  }[];
  redesignClose: string;
  systemTitle: string;
  /** Heading above `kit`; defaults to "UI kit". */
  kitTitle?: string;
  kit: string;
  iconsTitle: string;
  icons: string;
  scaleTitle: string;
  scaleShared: string[];
  scaleFlexible: string[];
  scale: string;
  resultsTitle: string;
  /** Diagram for how the capability is understood, before the results. */
  capabilityImage?: { src: string; alt: string };
  results: { title: string; body: string }[];
  honesty: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  company: string;
  cardRole: string;
  /** Card outcome, two lines split by a newline. */
  outcomeLine: string;
  outcomeEvidence: MetricEvidence[];
  tags: string[];
  industry: string;
  client: string;
  customers: string;
  challenge: string;
  role: string;
  platforms: string;
  year: string;
  metrics: { label: string; value: string }[];
  problem: string[];
  goal: string[];
  process: { title: string; body: string }[];
  solution: string[];
  sections?: { title: string; body: string }[];
  story?: CaseStory;
  outcomes: string[];
  measurementNote?: string;
  image: string;
  imageAlt?: string;
  /** Wide opening video. The still in `image` stays the card frame. */
  heroVideo?: string;
  /** Card frames. While the pointer is on the card, these crossfade in order. */
  cardImages?: string[];
  /** Fill the wide thumbnail. Later frames are not letterboxed. */
  cardCover?: boolean;
  /** Shown on the homepage as a locked card, with no case study page yet. */
  comingSoon?: boolean;
  /** Unpublished studies stay out of nav, sitemap, and the machine page. */
  published?: boolean;
  /** Outcome-led card title. The page h1 stays `title`. */
  cardTitle?: string;
  domain?: string;
  seoTitle?: string;
  images: { src: string; alt: string }[];
};

const asset = (name: string) => `/assets/case-studies/${name}`;

export const projects: Project[] = [
{
    slug: 'fleet-track',
    index: '02',
    comingSoon: false,
    title: 'Redesigning an enterprise fleet management platform',
    seoTitle: 'Redesigning an enterprise fleet management platform | Vittesh Sinha',
    cardTitle: 'Redesigning an enterprise fleet management platform',
    domain: 'Logistics',
    summary:
      'I modernised an established fleet management platform across dashboards, driver analytics, tracking, reporting and camera management.',
    company: 'LB Technology',
    cardRole: 'Senior Product Designer',
    outcomeLine: 'One platform for fleet visibility,\nreporting and camera operations.',
    outcomeEvidence: [],
    tags: ['Fleet', 'Enterprise', 'Telematics'],
    industry: 'Fleet management / logistics / transportation',
    client: 'Fleet operators',
    customers: 'Fleet managers and administrators',
    challenge:
      'Bring many operational workflows into one application without losing clarity.',
    role: 'Senior Product Designer · sole designer',
    platforms: 'Web',
    year: '2025',
    metrics: [
      { label: 'Role', value: 'Sole designer' },
      { label: 'Timeline', value: '6–7 mo' },
      { label: 'Product areas', value: '7' }
    ],
    problem: [
      'The platform was established, but its interface had become dated.',
      'Maps, analytics, tables, video timelines and settings each needed their own patterns.',
      'Navigation and visual language had to stay recognisable across every module.'
    ],
    goal: [
      'Modernise the overall experience.',
      'Improve existing functionality.',
      'Expand the platform with new capabilities, including camera management.'
    ],
    process: [
      {
        title: 'Understand the product',
        body: 'Requirements came from the product and business teams. I ran stakeholder interviews to understand how the platform was used and where it slowed people down.'
      },
      {
        title: 'Design and review',
        body: 'I designed the screens, presented them to stakeholders, and refined them through regular review cycles.'
      },
      {
        title: 'Hand off and implement',
        body: 'Accepted designs went to developers, and I supported them through implementation.'
      }
    ],
    solution: [
      'Fleet dashboard and driver analytics.',
      'Vehicle tracking and route heat maps.',
      'Reports and user management.',
      'Camera management: monitoring, video history, event details and configuration.'
    ],
    story: {
      eyebrow: 'Case study · Enterprise UX · Fleet management',
      hideCaptions: true,
      lede: 'Modernising an established enterprise platform across fleet visibility, driver analytics, reporting and camera management.',
      tldr: 'As the sole designer, I modernised a dated fleet platform, adding a camera experience from scratch, scalable dashboards and deeper reporting.',
      support:
        'The Fleet Management Platform is a web application for logistics and transportation teams, particularly trucking and commercial vehicle operations. It brings together vehicle tracking, driver analytics, maps, reporting, user administration and camera management.\n\nThe product was established, but its interface had become dated. The business started a redesign to modernise the experience, improve existing functionality and add new capabilities. I joined midway, became the sole designer during my involvement, and owned design execution across seven product areas.',
      facts: [
        { label: 'Role', value: 'Senior Product Designer · sole designer during my involvement' },
        { label: 'Team', value: 'Product and business teams, developers, stakeholders' },
        { label: 'Timeline', value: '6–7 months · joined midway' }
      ],
      problemTitle: 'What users were struggling with',
      problemPoints: [
        {
          title: 'An outdated interface that was hard to use',
          body: 'The product had grown dated, and the whole tool was hard to use. The redesign set out to bring it up to a modern standard in both look and interaction.'
        },
        {
          title: 'Dashboards that did not scale',
          body: 'The dashboards were not designed to grow with more vehicles, data and widgets. Everything in the redesign had to scale cleanly as fleets and needs grew.'
        },
        {
          title: 'No way to see what was happening on the road',
          body: 'There was no camera capability. Users could not see what was happening with their drivers and vehicles, and events were not captured. This feature had to be built from scratch.'
        },
        {
          title: 'Reports that did very little',
          body: 'Reporting was minimally implemented, with few operations users could perform on their data. It needed real grouping, filtering, calculations and ways to reuse the results.'
        }
      ],
      problemClose: 'The redesign had to modernise what existed and add what was missing.',
      ideaTitle: 'Understanding the product before designing',
      ideaFlow: ['Requirements', 'Stakeholder interviews', 'Pain points', 'Design', 'Review', 'Handoff'],
      idea: 'Requirements came to me from the product and business teams. Before designing, I ran stakeholder interviews to understand how the platform was used day to day, where it fell short and what they expected from the redesign. These are the questions I asked, and what I heard.',
      questions: [
        {
          index: '01',
          body: 'What makes the current tool hard to use?',
          answer: 'It looks and feels dated. Screens are crowded, every module behaves a little differently, and simple tasks take too many steps.'
        },
        {
          index: '02',
          body: 'What happens to the dashboard as your fleet grows?',
          answer: 'It gets cluttered and slow to read. There is no good way to choose what to see, so more vehicles and data just mean more noise.'
        },
        {
          index: '03',
          body: 'How do you find out what happened on the road today?',
          answer: 'We often cannot. There are no cameras in the product, so events and driver behaviour reach us late, if at all.'
        },
        {
          index: '04',
          body: 'What do you need from reports that you cannot do today?',
          answer: 'Group and filter the data, run calculations, and keep useful reports close at hand instead of rebuilding them every time.'
        }
      ],
      ideaNote:
        'Four priorities came out of the interviews: a modern, easier interface, dashboards built to scale, a camera experience built from the ground up, and reports that do real work. Regular stakeholder reviews then tested each design against them.',
      redesignTitle: 'Designing across the fleet management ecosystem',
      moments: [
        {
          label: '01 / Dashboard & analytics',
          title: 'Fleet dashboard and driver analytics',
          body: 'The dashboard is built from cards, so it can grow with the fleet. These are the cards used to show fleet and driver data, and any custom report can become a new card, with a chosen graph type and a live preview before it is published.',
          image: {
            src: asset('fleet-chart-efficiency.webp'),
            alt: 'Vehicle efficiency comparison across ICE, hybrid and EV.'
          },
          pair: [
            { src: asset('fleet-chart-efficiency.webp'), alt: 'Vehicle efficiency comparison across ICE, hybrid and EV.' },
            { src: asset('fleet-chart-consumption.webp'), alt: 'Weekly fuel and energy consumption trend.' },
            { src: asset('fleet-chart-charge.webp'), alt: 'EV state of charge across the day.' },
            { src: asset('fleet-report-tile.webp'), alt: 'Creating a dashboard card from a custom report.' }
          ]
        },
        {
          label: '02 / Tracking',
          title: 'Vehicle tracking and route heat maps',
          body: 'The tracking experience brings geographical information and vehicle movement into the platform. I also designed route-based heat maps, including their configuration and interactions.',
          image: {
            src: asset('fleet-map-overview.jpg'),
            alt: 'Map overview for a selected vehicle, with its trips listed beside the route.'
          }
        },
        {
          label: '03 / Reports',
          title: 'Reports and user management',
          body: 'Reports moved from a minimal feature to a working tool, with grouping, sub-grouping, filters and calculations such as sum, average, min and max. User management supports administration in a multi-user environment.',
          image: {
            src: asset('fleet-report-custom.webp'),
            alt: 'Custom report grouped by asset and fuelling date, with the calculations menu open.'
          }
        },
        {
          label: '04 / Camera events',
          title: 'Monitoring camera events',
          body: 'Camera management did not exist before. It was based on an established camera-management reference product, which I adapted to the platform’s conventions while adding new requirements. Events appear on the map and in a filterable list in the same workspace, so what happened and where is answered on one screen.',
          image: {
            src: asset('fleet-camera-events.webp'),
            alt: 'Camera events on a map, with an event popover and a filterable event table below.'
          }
        },
        {
          label: '05 / Video & events',
          title: 'Finding footage and reviewing it in context',
          body: 'Users pick a camera, choose a date and move through recordings on a timeline with events marked on it, then play or download the clip. Opening an event brings the video together with the driver, vehicle, location and event data, so an incident is reviewed in one view.',
          image: {
            src: asset('fleet-camera-playback.webp'),
            alt: 'Video playback with a camera list, date and lens filters, a recording timeline, the player and an event list.'
          },
          also: [
            { src: asset('fleet-camera-event.webp'), alt: 'Event details with split road-facing and driver-facing video, a location map and event data.' }
          ]
        },
        {
          label: '06 / Configuration',
          title: 'Managing devices and settings',
          body: 'Configuration brings device preferences, recording settings and event detection together, and settings can be applied to several cameras at once. The camera list gives each device quick actions, and every device has a health view that flags problems before footage is needed.',
          image: {
            src: asset('fleet-camera-settings.webp'),
            alt: 'Camera settings for video recording, with capture toggles, setup by camera model and 14 cameras selected.'
          },
          pair: [
            { src: asset('fleet-camera-list.webp'), alt: 'Camera list with status, model and actions such as live view, voice call and configuration.' },
            { src: asset('fleet-camera-device.webp'), alt: 'Device overview with signal, groups and a health check flagging a GPS issue.' }
          ]
        }
      ],
      redesignClose: 'Monitor devices → retrieve recordings → review events → manage configuration',
      systemTitle: 'Design considerations across the platform',
      kitTitle: 'Consistency',
      kit: 'Stakeholders described modules that each worked differently. A consistent interface language mattered, but consistency did not mean forcing every module into the same layout.',
      iconsTitle: 'Patterns that fit the job',
      icons:
        'The platform is information dense. Maps, tables, dashboards, video timelines and configuration screens each used patterns suited to their function, while navigation and interaction conventions stayed recognisable throughout.',
      scaleTitle: 'Collaboration and development',
      scaleShared: [],
      scaleFlexible: ['Product & business teams', 'Stakeholders', 'Developers'],
      scale:
        'As the sole designer during my involvement, I worked closely with the product and business teams, stakeholders and developers. Designs went through regular reviews, and once accepted they moved into development.',
      resultsTitle: 'Outcomes',
      results: [
        {
          title: 'Implemented',
          body: 'All designs within my scope went through development and were implemented.'
        },
        {
          title: 'Accepted',
          body: 'The work received client acceptance and positive stakeholder feedback throughout delivery.'
        },
        {
          title: 'My takeaway',
          body: 'Enterprise UX is not about presenting more information. It is about structuring complex capabilities so they stay understandable, consistent and usable across a whole product.'
        }
      ],
      honesty: ''
    },

    outcomes: [
      'All designs within my scope were implemented.',
      'The work received client acceptance and positive stakeholder feedback.',
      'Camera monitoring, video history, event details and configuration now sit inside the fleet platform.'
    ],
    measurementNote:
      'No usage metrics were available for this project, so none are stated here.',
    image: asset('fleet-card.webp'),
    cardImages: [
      asset('fleet-card.webp'),
      asset('fleet-cameras-device.webp'),
      asset('fleet-thumb-video.jpg')
    ],
    imageAlt: 'Fleet platform collage showing the live map, cameras and event list.',
    images: [
      { src: asset('fleet-report-tile.webp'), alt: 'Creating a dashboard card from a custom report' },
      { src: asset('fleet-map-overview.jpg'), alt: 'Map overview for a selected vehicle with its trips' },
      { src: asset('fleet-report-custom.webp'), alt: 'Custom report with grouping and calculations' },
      { src: asset('fleet-camera-playback.webp'), alt: 'Camera video history with timeline and player' },
      { src: asset('fleet-camera-settings.webp'), alt: 'Camera settings applied to several cameras' }
    ]
  },
{
    slug: 'vr-eeg-analytics',
    index: '01',
    title: 'Designing a VR city walk and its EEG analytics platform',
    seoTitle: 'Designing a VR city walk and its EEG analytics platform | Vittesh Sinha',
    cardTitle: 'Designing a VR city walk and its EEG analytics platform',
    domain: 'VR',
    summary:
      'I was the sole designer, shaping the immersive VR experience and the analytics platform end to end. A future city had to be walked before it was built.',
    company: 'TODO: [FILL: employer for Future City VR + EEG]',
    cardRole: 'Senior Product Designer',
    outcomeLine: 'Building a VR city for users to explore\nand gather their emotional data.',
    outcomeEvidence: [],
    tags: ['VR', 'Experience', 'Dashboards'],
    industry: 'Urban development · Spatial computing',
    client: 'Future-city development group',
    customers: 'Participants, urban planners, and the teams running the sessions',
    challenge:
      'A future city had to be walked in VR, while four roles still needed a way to prepare people, keep raw EEG data, and configure simulations.',
    role: 'Senior Product Designer · sole designer',
    platforms: 'VR headset · Web',
    year: '2024',
    metrics: [
      { label: 'Role', value: 'Sole designer' },
      { label: 'Timeline', value: '3 months' },
      { label: 'Platforms', value: 'VR · Web' }
    ],
    problem: [
      'There was no existing workflow for inviting people, preparing them, and guiding them through the city.',
      'The virtual city was too large to wander without a sequence of meaningful places.',
      'Participants, data providers, planners, and admins each needed a different screen on the same operation.'
    ],
    goal: [
      'Map the journey before the screens: invitation, profile, diagnostics, the city, then a response.',
      'Keep questions at selected places so the walk stays intact.',
      'Give each role control without exposing the technical system underneath.'
    ],
    process: [
      {
        title: 'Map the operation',
        body: 'The participant journey came first. Everything else, from admin access to the simulation, hung off that sequence.'
      },
      {
        title: 'Structure the city',
        body: 'Predefined routes moved people between places such as homes and a university, so sessions could be compared.'
      },
      {
        title: 'Split the roles',
        body: 'Admins managed access. Raw Data Providers kept the EEG record available. Planners configured the world, the people, the time, and the environment.'
      }
    ],
    solution: [
      'A staged participant list, from invitation through a completed experience.',
      'A setup check for the EEG device, the network, the microphone, and the headset.',
      'Routes and in-headset prompts, plus separate screens for admins and planners.'
    ],
    story: {
      eyebrow: 'Case study · Experience design · VR',
      lede: 'An immersive walk through a future city, and a platform that captures, analyses, and visualises how people respond.',
      tldr: 'As the sole designer, I designed a VR walk through a city that was not built yet, and the platform that captured how participants felt through EEG and check-ins.',
      supportWide: true,
      support:
        'A future city had to be walked before it was built. The VR session opened its key places and captured the response.\n\nI was the sole designer on the project, responsible for shaping the experience end to end. I worked closely with the product, engineering, and research teams, owning design decisions across both the immersive VR experience and the supporting analytics platform.',
      facts: [
        { label: 'Role', value: 'Senior Product Designer · sole designer' },
        { label: 'Scope', value: 'VR, participants, simulation, and dashboards' },
        { label: 'Timeline', value: '3 months' }
      ],
      rolesFirst: true,
      problemTitle: 'The goal was twofold.',
      problemPoints: [
        {
          title: 'Explore the future city',
          body: 'Create an immersive VR experience that lets users explore the future city.'
        },
        {
          title: 'Read the response',
          body: 'Build a unified platform to capture, analyse, and visualise emotional responses during that experience.'
        }
      ],
      problemClose:
        'How might we let everyday residents experience a city that doesn’t exist yet? How might we capture how they feel in a form planners can trust and compare?',
      solutionImage: {
        src: asset('cloud-diagram.webp'),
        alt: 'The solution: an immersive VR experience, passive EEG capture while questions are asked, then centralised insights for the team.'
      },
      ideaTitle: '',
      ideaFlow: [],
      idea: '',
      questions: [],
      ideaNote: '',
      plan: {
        label: 'Planning',
        title: 'Predefined user routes',
        body: 'For all three cities, Module 45, Module 47, and Capital of Tiran, we mapped the route so people could walk them and get the best experience.',
        image: {
          src: asset('future-route.png'),
          alt: 'A planned route from Primary Homes to Creative University across the city map.'
        }
      },
      redesignTitle: '',
      moments: [
        {
          label: '01 / Administer',
          title: 'Keep roles explicit',
          body: 'Admins created users, assigned a role, and turned access on or off. Administration stayed a short list, not a second product.',
          image: {
            src: asset('future-admin.png'),
            alt: 'Admin user list with a filter for role and status.'
          }
        },
        {
          label: '02 / Configure',
          title: 'Configure the simulation',
          body: 'Planners chose a world, the areas and points of interest, who the virtual population was, how many, the period, and the situation for that session: time of day, light, cloud, and sound.',
          image: {
            src: asset('future-configure.png'),
            alt: 'Urban planner screen for configuring a simulation: world, areas, virtual population, period, and environment.'
          },
          also: [
            {
              src: asset('future-visualisation.png'),
              alt: 'Urban planner list of simulations, with the execution date, status, and a way to open each one.'
            }
          ]
        },
        {
          label: '03 / Prepare',
          title: 'Track your progress',
          body: 'Participants had a separate dashboard to track their progress and update their profile, so the Urban Planner got accurate data.',
          image: {
            src: asset('future-profile.jpg'),
            alt: 'The participant profile, with current status from mobile number verified through experience completed, and fields for name, age, and gender.'
          }
        },
        {
          label: '04 / Diagnose',
          title: 'System diagnostics before users experience the city',
          body: 'Once the headset is on, this is what they see. Diagnostics is open. The city stays closed until that step is done, and only then does the experience begin.',
          image: {
            src: asset('future-headset.jpg'),
            alt: 'Diagnostics runs first. The city stays closed until it passes.'
          },
          pair: [
            {
              src: asset('future-headset.jpg'),
              alt: 'Diagnostics runs first. The city stays closed until it passes.'
            },
            {
              src: asset('future-question.jpg'),
              alt: 'A question in the headset, with a microphone prompt to answer by voice.'
            }
          ]
        },
        {
          label: '05 / Settle',
          title: 'Settle in: headset fit, guidance and comfort check',
          body: 'Before the city, the participant confirmed the headset felt right, or stopped and called a moderator.',
          image: {
            src: asset('future-diagnostics.png'),
            alt: 'A check that the headset is comfortable before the session starts.'
          },
          video: asset('future-comfort.mp4')
        },
        {
          label: '06 / Experience',
          title: 'The VR experience of the city',
          body: 'Moving. A small group moved through the areas assigned to them, on foot or by teleport, across flat ground, stairs, and slopes. Seeing others. The other people in the group were visible nearby, and a virtual population filled the streets. Answering. Questions appeared in the place and were answered by voice. Knowing where you are. The same walk kept a record of where they were, the light and sound there, and the raw EEG. The controller guide stayed in the city, and a journey card held the current area, the destination, and the time spent.',
          image: {
            src: asset('future-controller.webp'),
            alt: 'Walking through the virtual city with other people, across paths, stairs, and slopes.'
          },
          video: asset('future-city-walk.mp4'),
          pair: [
            {
              src: asset('future-controller.webp'),
              alt: 'Controller guide in the virtual city, marking the triggers for the interface and the microphone.'
            },
            {
              src: asset('future-journey.jpg'),
              alt: 'Journey tracker in the headset, with the current area, destination, and time spent.'
            }
          ]
        }
      ],
      redesignClose: '',
      systemTitle: 'One kit for the web dashboards.',
      kit: 'A reusable kit for forms, tables, filters, and controls, shared by every dashboard.',
      iconsTitle: 'One visual language',
      icons: 'I also set the logo and the visual foundation, so the web tools and the VR moments read as one product.',
      scaleTitle: 'One experience, four roles.',
      scaleShared: ['Manage', 'Prepare', 'Experience', 'Capture', 'Configure'],
      scaleFlexible: ['Admin', 'Participant', 'Raw Data Provider', 'Urban Planner'],
      scale:
        'Four roles, one shared data flow. Admins managed access. Participants prepared and entered the city. Raw Data Providers kept the EEG record available for the people downstream. Urban planners set the world, the people, the time, and the environment.',
      resultsTitle: 'Learnings',
      results: [
        {
          title: 'Passive signals and self-reporting',
          body: 'EEG captured a continuous emotional signal. Asking participants, at intervals, how they were feeling validated that signal and gave it context, without fully breaking immersion.'
        },
        {
          title: 'Timing of prompts',
          body: 'Prompts placed too often disrupted immersion and added noise to both the EEG and what people reported. Check-ins at natural transitions produced more consistent emotional insight, and still captured a conscious response.'
        },
        {
          title: 'Baseline mood',
          body: 'Mood at the start strongly shaped the emotional response in the early part of the VR journey. Pre-experience diagnostics were essential for reading those first peaks accurately.'
        },
        {
          title: 'Synthesis, not volume',
          body: 'The real challenge was not collecting more emotional input. It was aligning the EEG with what people reported, so the patterns were ones stakeholders could trust.'
        }
      ],
      honesty: ''
    },
    outcomes: [
      'EEG captured a continuous emotional signal. Periodic self-reporting validated it without fully breaking immersion.',
      'Prompts placed too often added noise. Check-ins at natural transitions produced more consistent emotional insight.',
      'Baseline mood shaped the early VR journey, so pre-experience diagnostics were essential for reading the first peaks.',
      'The challenge was aligning EEG with what people reported, so stakeholders could trust the patterns.'
    ],
    measurementNote:
      'No formal quantitative outcome was captured during the project, so no numerical performance claims are being made.',
    image: asset('future-city.jpg'),
    imageAlt: 'A participant standing in the virtual city, with session updates beside the path.',
    heroVideo: asset('future-welcome.mp4'),
    cardCover: true,
    cardImages: [
      asset('future-city.jpg'),
      asset('future-headset.jpg'),
      asset('future-controller.webp'),
      asset('future-configure.png')
    ],
    images: [
      {
        src: asset('future-city.jpg'),
        alt: 'A participant standing in the virtual city, with session updates beside the path.'
      },
      {
        src: asset('future-participants.png'),
        alt: 'Participant list with a status path from invitation sent through experience completed.'
      },
      {
        src: asset('future-diagnostics.png'),
        alt: 'System connection checks, with the EEG device marked checked.'
      },
      {
        src: asset('future-controller.webp'),
        alt: 'Controller guide in the virtual city, marking the triggers for the interface and the microphone.'
      },
      {
        src: asset('future-route.png'),
        alt: 'A planned route from Primary Homes to Creative University across the city map.'
      },
      {
        src: asset('future-journey.jpg'),
        alt: 'Journey tracker in the headset, with the current area, destination, and time spent.'
      },
      {
        src: asset('future-admin.png'),
        alt: 'Admin user list with a filter for role and status.'
      },
      {
        src: asset('future-simulation.png'),
        alt: 'Urban planner screen for configuring a simulation: world, people, time, and environment.'
      }
    ]
  },
{
    slug: 'b2b-configurator',
    index: '03',
    comingSoon: true,
    published: false,
    title: 'Redesigning a global B2B product configurator',
    summary: 'Modernising legacy configuration software for an international market.',
    company: 'TODO: [FILL: case 03 company]',
    cardRole: 'Senior Product Designer',
    outcomeLine: 'Modernising legacy configuration software for an international market.',
    outcomeEvidence: [
      {
        metric: '30% faster waste diagnosis across 20+ AWS services',
        baseline: unconfirmedMethod,
        method: unconfirmedMethod,
        source: 'Cloud Cost Optimization'
      }
    ],
    tags: ['FinOps', 'AI', 'Cloud SaaS'],
    industry: 'Cloud Infrastructure · DevOps',
    client: 'Cloud engineering and finance teams',
    customers: 'Engineering leads, FinOps specialists, and CFOs',
    challenge:
      'Help teams find cloud waste without drowning in billing CSVs and six different AWS consoles.',
    role: 'Senior Product Designer',
    platforms: 'Enterprise web SaaS',
    year: '2026',
    metrics: [
      { label: 'Diagnosis speed', value: '+30%' },
      { label: 'AWS services', value: '20+' },
      { label: 'Primary action', value: '1-click' }
    ],
    problem: [
      'Billing and utilization evidence lived in separate service-specific consoles.',
      'Static reports identified waste but did not explain the next action.',
      'Engineering and finance teams used incompatible language for the same decisions.'
    ],
    goal: [
      'Create a single-pane view of cost, utilization, and anomalies.',
      'Quantify the savings and risk of every recommendation.',
      'Make optimization decisions inspectable before execution.'
    ],
    process: [
      {
        title: 'Unify the cost model',
        body: 'Aligned EC2, RDS, S3, Lambda, volume, and snapshot data around resources and actionable states.'
      },
      {
        title: 'Prioritize recommendations',
        body: 'Designed cards that combined evidence, exact savings, operational risk, and a specific action.'
      },
      {
        title: 'Build for trust',
        body: 'Added search, profile context, recommendation rationale, and reversible decision states.'
      }
    ],
    solution: [
      'A multi-service dashboard for trends, anomalies, and idle resources.',
      'Recommendation cards with exact monthly savings and instance-level actions.',
      'Service-specific workspaces sharing one consistent interaction model.'
    ],
    outcomes: [
      'Made cloud waste 30% faster to identify.',
      'Consolidated more than 20 infrastructure services and funnels.',
      'Turned passive cost reporting into an action-oriented optimization workflow.'
    ],
    image: asset('configurator-preview.jpg'),
    cardCover: true,
    images: [
      { src: asset('cloud-rds.png'), alt: 'RDS cost optimization recommendations' },
      { src: asset('cloud-ec2.png'), alt: 'EC2 service recommendation table' },
      { src: asset('cloud-processing.png'), alt: 'Cloud analysis processing state' }
    ]
  }
];

export type ProjectCardData = Pick<
  Project,
  | 'slug'
  | 'title'
  | 'cardTitle'
  | 'cardRole'
  | 'domain'
  | 'year'
  | 'outcomeLine'
  | 'image'
  | 'imageAlt'
  | 'cardImages'
  | 'cardCover'
  | 'comingSoon'
>;

export function isPublished(project: Project) {
  return project.published !== false && !project.comingSoon;
}

function isHomepageCard(project: Project) {
  return Boolean(project.comingSoon) || project.published !== false;
}

const homepageCardOrder = ['vr-eeg-analytics', 'fleet-track', 'b2b-configurator'];

export const publishedCaseStudyCount = projects.filter(isPublished).length;

/** Card fields only. Server pages pass this into client landings so story copy stays off the homepage bundle. */
export function getProjectCards(): ProjectCardData[] {
  return projects
    .filter(isHomepageCard)
    .sort((a, b) => homepageCardOrder.indexOf(a.slug) - homepageCardOrder.indexOf(b.slug))
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      cardTitle: project.cardTitle,
      cardRole: project.cardRole,
      domain: project.domain,
      year: project.year,
      outcomeLine: project.outcomeLine,
      image: project.image,
      imageAlt: project.imageAlt,
      cardImages: project.cardImages,
      cardCover: project.cardCover,
      comingSoon: project.comingSoon
    }));
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug && isPublished(project));
}

export function getAllSlugs() {
  return projects.filter(isPublished).map((project) => project.slug);
}

export function howMeasured(project: Project) {
  return project.outcomeEvidence
    .map(
      (item) =>
        `${item.metric}. Baseline: ${item.baseline}. Method: ${item.method}. Source: ${item.source}.`
    )
    .join(' ');
}
