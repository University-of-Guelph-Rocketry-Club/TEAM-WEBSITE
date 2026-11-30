import { site } from './site'

// "What we're building" on the home page. Each card goes with one stop in the 3D hangar
// (rocket, then CubeSat, then engine), so keep them in this order. Changing the wording is fine,
// but adding or removing a project also needs the 3D scene changed (components/home/hangarScene.js).
export const hangarProjects = [
  {
    name: 'Rocket',
    title: 'Competition rocket',
    text: `Our ticket to ${site.competition}: a solid rocket we design, lay up, wire, and launch ourselves. Target speed: Mach 2.2!`,
    link: '/projects#competition',
    linkText: 'Take it apart'
  },
  {
    name: 'CubeSat',
    title: 'CubeSat',
    text: 'Yep, we’re pitching a real 3U CubeSat to the Canadian Space Agency! Help us pack a whole spacecraft (and a bio experiment) into the size of a loaf of bread',
    link: '/projects#cubesat',
    linkText: 'See it unfold'
  },
  {
    name: 'Engine',
    title: 'Liquid engine',
    text: 'Solid motors are fun, so naturally we want to build a liquid rocket engine too! Right now we’re designing the chamber, plumbing, and the test stand to hot-fire it on the ground'
  }
]

// The "I'm into ___" picker. `label` is the button, then it says "You'd fit right in on
// {team}!" followed by `text`. `photo` is a photo from content/gallery.js, written '<event>/<name>', and shows
// up next to the answer (leave it out and there's just no photo). Add or remove as many as you like.
export const interests = [
  {
    label: 'writing code',
    photo: 'cubesat-conference-2026/booth-2',
    team: 'Software',
    text: 'Flight computers, live ground station plots, physics sims, and even the website you’re scrolling right now'
  },
  {
    label: 'circuits',
    photo: 'launch-canada-2026/avionics-table',
    team: 'Avionics',
    text: 'Custom PCBs, tiny sensors, LoRa radios, and making sure nothing catches fire that isn’t supposed to'
  },
  {
    label: 'building stuff',
    photo: 'launch-canada-2026/aft-end',
    team: 'Rocketry',
    text: 'Carbon fibre airframes, razor-straight fins, parachutes, motors, and a literal liquid rocket engine'
  },
  {
    label: 'biology',
    photo: 'cubesat-conference-2026/booth',
    team: 'the CubeSat team',
    text: 'We’re putting a biology based experiment inside a satellite and sending it to orbit (yes, really!)'
  },
  {
    label: 'money stuff',
    photo: 'launch-canada-2026/sponsor-decal',
    team: 'Finance',
    text: 'Rockets aren’t cheap! You’ll pitch sponsors, run the budget, and get the whole crew up to Timmins for competition'
  },
  {
    label: 'social media',
    photo: 'launch-canada-2026/gopro',
    team: 'Outreach',
    text: 'Run our Instagram and LinkedIn, film launches up close, and show campus why rocketry is the coolest club here'
  }
]
