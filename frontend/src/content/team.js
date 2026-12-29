// Club groups and verified leadership roster for the Team page.
// Update rosterYear and team whenever new executives take office.

export const teamIntro =
  'University of Guelph Rocketry Club brings together students from engineering, computer science, biological sciences and business to design, test and fly aerospace hardware.'

export const clubGroups = [
  {
    name: 'Rocketry',
    responsibility: 'Airframe, aerodynamics, composites, recovery and propulsion',
    example:
      'Fibreglass layups, fin alignment, parachute packing and liquid engine test-stand design'
  },
  {
    name: 'Avionics',
    responsibility: 'Flight electronics, custom PCBs, sensors and radio hardware',
    example: 'STM32 flight computer boards, barometer integration and LoRa telemetry links'
  },
  {
    name: 'Software',
    responsibility: 'Embedded firmware, flight simulation and ground-station software',
    example: 'MANTLE telemetry packet decoding, trajectory simulations and CubeSat tracking'
  },
  {
    name: 'CubeSat',
    responsibility: '3U satellite mission design, systems engineering and biology payload',
    example: 'CSA CUBICS proposal development, power budgets and sealed payload architecture'
  },
  {
    name: 'Finance and outreach',
    responsibility: 'Sponsorships, club budgets, competition logistics and campus communications',
    example: 'Industry partner proposals, travel planning for Launch Canada and club photography'
  }
]

export const rosterYear = '2025'

export const team = [
  { name: 'Julian', role: 'Club President', photo: '/Images/julian.webp' },
  { name: 'Marko', role: 'VP Operations', photo: '/Images/marko.webp' },
  { name: 'Rachel', role: 'VP Regulatory', photo: '/Images/rachel.webp' },
  { name: 'Nick', role: 'Software Team Lead', photo: '/Images/nick.webp' },
  { name: 'Aban', role: 'Avionics Team Lead', photo: '/Images/aban.webp' },
  { name: 'Sohum', role: 'Outreach Lead', photo: '/Images/sohum.webp' }
]
