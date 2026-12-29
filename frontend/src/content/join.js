import { site } from './site'

// Pre-launch checklist on the Join page. Keep the `id` values stable so visitors' saved
// progress in localStorage stays intact.
export const checklist = [
  {
    id: 'discord',
    title: 'Join our Discord',
    text: 'Say hello and check the meetings channel for current room numbers and build nights.',
    link: { href: site.discord, text: 'Open Discord', external: true }
  },
  {
    id: 'meeting',
    title: 'Come to a meeting',
    text: 'Drop by a weekly build night, meet the crew and see the hardware up close.'
  },
  {
    id: 'team',
    title: 'Pick a subteam (or two)',
    text: 'Try writing flight software, laying up fins, wiring avionics or finding sponsors.',
    link: { href: '#departments', text: 'See the teams' }
  },
  {
    id: 'github',
    title: 'Get on our GitHub',
    text: 'Writing firmware or designing PCBs? Grab the join code from Discord and hop in.',
    link: { href: '#github', text: 'Join the org' }
  }
]

// Subteams listed on the Join page.
export const departments = [
  {
    name: 'Software',
    summary: 'Flight computers, live ground stations, physics sims and telemetry tools.',
    details:
      'Write STM32 flight code, decode MANTLE LoRa telemetry and build tracking software for our CubeSat.',
    link: '/projects#flight',
    linkLabel: 'See the flight sim'
  },
  {
    name: 'Avionics',
    summary: 'Sensors, custom PCBs, power boards and long-range radio links.',
    details:
      'Wire up the avionics bay inside the competition rocket and the electronics of the CubeSat.',
    link: '/projects#competition',
    linkLabel: 'See the competition rocket'
  },
  {
    name: 'Rocketry',
    summary: 'Propulsion, aerodynamics, composite structures and recovery systems.',
    details:
      'Shape the airframe, lay up fins, pack chutes and help design our liquid rocket engine.',
    link: '/projects#engine',
    linkLabel: 'See the liquid engine'
  },
  {
    name: 'Finance',
    summary: 'Sponsors, budgets, outreach and competition logistics.',
    details:
      'Keep hardware funded, pitch industry partners and coordinate travel to Launch Canada in Timmins.',
    link: '/sponsors',
    linkLabel: 'See how sponsors help'
  }
]
