import { site } from './site'

// "What we're building" on the home page (Rocket -> CubeSat -> Engine).
export const hangarProjects = [
  {
    id: 'competition',
    name: 'Rocket',
    title: 'Competition rocket',
    text: `We’re aiming for Mach 2.2 at ${site.competition}. Even the flight computer is our own design.`,
    link: '/projects#competition',
    linkText: 'Take it apart'
  },
  {
    id: 'cubesat',
    name: 'CubeSat',
    title: 'CubeSat',
    text: 'How much biology can you fit in a satellite the size of a loaf of bread? That’s what we’re proposing.',
    link: '/projects#cubesat',
    linkText: 'See it unfold'
  },
  {
    id: 'engine',
    name: 'Engine',
    title: 'Liquid engine',
    text: 'We’re designing our first liquid engine and the stand we’ll use to test it on the ground.',
    link: '/projects#engine',
    linkText: 'See the design',
    illustrative: true
  }
]

// Ordered homepage strip for "Postcards from the road".
// Resolves against frontend/public/Images/ and links to the corresponding gallery album.
export const homePostcards = [
  {
    photo: 'launch-canada-2026/sunrise',
    src: '/Images/launch-canada-2026/sunrise.webp',
    thumb: '/Images/launch-canada-2026/sunrise-s.webp',
    slug: 'launch-canada-2026',
    caption: '5:56 am. Worth it.',
    credit: 'Launch Canada 2026',
    alt: 'Early morning sunrise over a lake during Launch Canada 2026 in Timmins, Ontario.',
    angle: -2.4
  },
  {
    photo: 'launch-canada-2026/motor',
    src: '/Images/launch-canada-2026/motor.webp',
    thumb: '/Images/launch-canada-2026/motor-s.webp',
    slug: 'launch-canada-2026',
    caption: 'Ground test prep',
    credit: 'Launch Canada 2026',
    alt: 'Club members in respirators and gloves preparing a solid rocket motor for ground testing.',
    angle: 1.8
  },
  {
    photo: 'cubesat-conference-2026/panels',
    src: '/Images/cubesat-conference-2026/panels-s.webp',
    thumb: '/Images/cubesat-conference-2026/panels-s.webp',
    slug: 'cubesat-conference-2026',
    caption: 'Satellite envy',
    credit: 'Canadian CubeSat Conference 2026 · Reference satellite',
    alt: 'A reference CubeSat with deployed solar wings displayed at the Canadian CubeSat Conference 2026.',
    angle: -1.7
  },
  {
    photo: 'launch-canada-2026/alaris',
    src: '/Images/launch-canada-2026/alaris.webp',
    thumb: '/Images/launch-canada-2026/alaris-s.webp',
    slug: 'launch-canada-2026',
    caption: 'A name for the rocket',
    credit: 'Launch Canada 2026',
    alt: 'Close-up of the white airframe section marked ALARIS resting on the ground at Launch Canada 2026.',
    angle: 1.9
  },
  {
    photo: 'launch-canada-2026/pad-2',
    src: '/Images/launch-canada-2026/pad-2.webp',
    thumb: '/Images/launch-canada-2026/pad-2-s.webp',
    slug: 'launch-canada-2026',
    caption: 'Pad 2, ready',
    credit: 'Launch Canada 2026',
    alt: 'Alaris standing upright on the launch rail at Pad 2 against evergreens and clouds.',
    angle: -2.1
  }
]

// "Never built a rocket? Even better!" — I'm into ___ interest picker.
export const interests = [
  {
    label: 'writing code',
    headline: 'Try the software team.',
    text: 'Write the code that talks to the rocket during a flight.',
    src: '/Images/launch-canada-2026/motor-s.webp',
    slug: 'launch-canada-2026',
    caption: 'Getting ready to test',
    credit: 'Launch Canada 2026',
    alt: 'Students preparing rocket hardware before a test at Launch Canada 2026.'
  },
  {
    label: 'circuits',
    headline: 'Try the avionics team.',
    text: 'Lay out custom PCBs, wire flight sensors and test LoRa radios.',
    src: '/Images/launch-canada-2026/avionics-table-s.webp',
    slug: 'launch-canada-2026',
    caption: 'Flight computer checks',
    credit: 'Launch Canada 2026',
    alt: 'Students testing avionics electronics at a table during build week.'
  },
  {
    label: 'building things',
    headline: 'Try the rocketry team.',
    text: 'Lay up composite airframes and fins, pack chutes and build our liquid test stand.',
    src: '/Images/launch-canada-2026/aft-end-s.webp',
    slug: 'launch-canada-2026',
    caption: 'Buttoning up the aft end',
    credit: 'Launch Canada 2026',
    alt: 'Students assembling the aft end and fins of the competition rocket.'
  },
  {
    label: 'biology',
    headline: 'Come meet the CubeSat team.',
    text: 'Help us design a biology experiment for orbit.',
    src: '/Images/cubesat-conference-2026/panels-s.webp',
    slug: 'cubesat-conference-2026',
    caption: 'Satellite envy',
    credit: 'Canadian CubeSat Conference 2026 · Reference satellite',
    alt: 'A reference CubeSat with deployed solar panels on display at the Canadian CubeSat Conference.'
  },
  {
    label: 'fundraising',
    headline: 'Try the finance team.',
    text: 'Pitch industry sponsors, run the hardware budget and get the crew to Timmins.',
    src: '/Images/launch-canada-2026/pad-2-s.webp',
    slug: 'launch-canada-2026',
    caption: 'Pad 2, ready',
    credit: 'Launch Canada 2026',
    alt: 'Alaris ready on the launch rail at Pad 2 during Launch Canada 2026.'
  },
  {
    label: 'social media',
    headline: 'Try the outreach team.',
    text: 'Film launches up close and share what the club is building across campus.',
    src: '/Images/launch-canada-2026/sunrise-s.webp',
    slug: 'launch-canada-2026',
    caption: '5:56 am. Worth it.',
    credit: 'Launch Canada 2026',
    alt: 'Sunrise over the lake before range day at Launch Canada 2026.'
  }
]
