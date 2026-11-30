import { site } from './site'

// The launch checklist on the Join page. `id` is what we save in the browser to remember which
// switches someone has flipped, so give new steps a new id. `link` is optional.
export const checklist = [
  {
    id: 'discord',
    title: 'Join our Discord',
    text: 'Jump in and say hi! Meeting times, build nights, and memes all live there',
    link: { href: site.discord, text: 'Open Discord', external: true }
  },
  {
    id: 'meeting',
    title: 'Come to a meeting',
    text: 'Drop by, meet the crew, and see real rocket hardware up close'
  },
  {
    id: 'team',
    title: 'Pick a team (or two)',
    text: 'Not sure where you fit? Try a couple! Here’s what each subteam builds',
    link: { href: '#departments', text: 'See the teams' }
  },
  {
    id: 'github',
    title: 'Get on our GitHub',
    text: 'Writing code or laying out PCBs? Grab the join code from Discord and hop in',
    link: { href: '#github', text: 'Join the org' }
  }
]

// "Where will you start?" on the Join page. `link` is where "See what they're up to" goes.
export const departments = [
  {
    name: 'Software',
    summary: 'Flight computers, live ground stations, physics sims, and data viz',
    details:
      'Write flight code, decode LoRa telemetry, and build the ground station that tracks our CubeSat',
    link: '/projects#flight'
  },
  {
    name: 'Avionics',
    summary: 'Sensors, custom PCBs, radios, and flight control electronics',
    details: 'Wire up everything inside the av bay, plus the brains of the CubeSat',
    link: '/projects#competition'
  },
  {
    name: 'Rocketry',
    summary: 'Propulsion, aerodynamics, structures, and composites',
    details:
      'Shape the airframe, lay up fins, pack chutes, and help design our liquid rocket engine',
    link: '/projects#propulsion'
  },
  {
    name: 'Finance',
    summary: 'Sponsors, budgets, outreach, and competition logistics',
    details:
      'Keep the club funded, pitch industry partners, and get our whole crew to Launch Canada',
    link: '/sponsors'
  }
]
