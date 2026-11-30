// Lists on the Projects page. The rest of that page's writing is in pages/Projects.jsx.

// Labels that follow parts of the 3D rocket and CubeSat as you scroll. `anchor` is the name of a
// part in the 3D model and `side`/`vside` say which way the label sticks out, so only change the
// title and text.
export const storyLabels = [
  {
    anchor: 'rocket-nose',
    title: 'Nose cone',
    text: 'Slices through Mach 2 air',
    side: 'up',
    vside: 'left'
  },
  {
    anchor: 'rocket-chute',
    title: 'Parachutes',
    text: 'So it lands instead of lawn-darting',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'rocket-avionics',
    title: 'Av bay',
    text: 'The brains, sensors and radio',
    side: 'up',
    vside: 'right'
  },
  {
    anchor: 'rocket-fins',
    title: 'Fins',
    text: 'Keep the pointy end pointing up',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'rocket-motor',
    title: 'Solid motor',
    text: 'All the fire and thunder',
    side: 'up',
    vside: 'left'
  },
  {
    anchor: 'sat-wing',
    title: 'Solar panels',
    text: 'Soaks up the sun',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'sat-antenna',
    title: 'UHF antennas',
    text: 'How it phones home',
    side: 'up',
    vside: 'left'
  },
  {
    anchor: 'sat-payload',
    title: 'Payload',
    text: 'Our space-bound bio experiment',
    side: 'down',
    vside: 'left'
  },
  {
    anchor: 'guelph',
    title: 'Guelph ground station',
    text: 'Our radio reach from campus',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'orbit-sat',
    title: 'Our CubeSat',
    text: 'Oversized so you can see it',
    side: 'up',
    vside: 'left'
  }
]

// Read out to screen readers while the rocket comes apart (sighted people get the labels above).
export const rocketParts = [
  { name: 'Nose cone', text: 'slices through Mach 2 air' },
  {
    name: 'Parachutes',
    text: 'pop out below the nose cone so the rocket lands safely instead of lawn-darting'
  },
  {
    name: 'Av bay',
    text: 'the brains, sensors and LoRa radio tucked right below the parachute bay'
  },
  { name: 'Fins', text: 'keep the pointy end pointing up' },
  { name: 'Solid motor', text: 'brings all the fire and thunder' }
]

// "What goes into a satellite". `key` links each one to its parts in the 3D cutaway (hover one
// and its parts light up), so only change the title and text.
export const subsystems = [
  {
    key: 'power',
    title: 'Power',
    text: 'Solar panels soak up sunlight to charge a battery pack, and the power board keeps every system alive even on the freezing night side of Earth'
  },
  {
    key: 'attitude',
    title: 'Attitude control',
    text: 'Sensors figure out which way it’s tumbling, then tiny spinning reaction wheels and magnetic coils steer it right back on target'
  },
  {
    key: 'computer',
    title: 'Flight computer',
    text: 'Mission control in a tiny box. It runs our flight software, checks in on every subsystem, and stashes data until the next pass over Guelph'
  },
  {
    key: 'radio',
    title: 'Radio',
    text: 'A UHF transceiver and four springy tape antennas that unroll in orbit so we can beam commands up and pull science back down'
  },
  {
    key: 'payload',
    title: 'Experiment',
    text: 'A sealed biology based payload with its own sensors, wrapped in shiny gold insulation. This is the whole reason we’re flying!'
  },
  {
    key: 'structure',
    title: 'Structure',
    text: 'A machined aluminium 3U skeleton with rails that slide into the deployer, built to laugh off violent rocket vibrations on the ride up'
  },
  {
    key: 'thermal',
    title: 'Thermal',
    text: 'Space swings from roasting to freezing every orbit, so tiny heaters and a radiator keep the electronics and bio payload right in their comfort zone'
  },
  {
    key: 'ground',
    title: 'Ground station',
    text: 'Our own roof-mounted antenna and tracking software right here in Guelph, following the satellite across the sky pass after pass'
  },
  {
    key: 'deorbit',
    title: 'Deorbit',
    text: 'No space junk allowed! When the mission wraps up it has to burn up within 5 years, so we’re looking at a pop-out drag sail to slow it down'
  }
]

// Labels around the 3D CubeSat cutaway. `part` is the part in the model the line points at and
// `key` is the subsystem above it belongs to, so only change the title and text.
export const cutawayLabels = [
  {
    part: 'radio',
    key: 'radio',
    side: 'right',
    title: 'Radio',
    text: 'UHF radio and antenna deployer'
  },
  {
    part: 'power',
    key: 'power',
    side: 'right',
    title: 'Power',
    text: 'Power board and battery pack'
  },
  { part: 'solar', key: 'power', side: 'right', title: 'Solar panels', text: 'On every side' },
  {
    part: 'payload',
    key: 'payload',
    side: 'right',
    title: 'Payload bay',
    text: 'The biology based experiment'
  },
  {
    part: 'deorbit',
    key: 'deorbit',
    side: 'right',
    title: 'Drag sail',
    text: 'Folded up until the end'
  },
  { part: 'computer', key: 'computer', side: 'left', title: 'Flight computer' },
  {
    part: 'attitude',
    key: 'attitude',
    side: 'left',
    title: 'Attitude control',
    text: 'Reaction wheels and torque rods'
  },
  {
    part: 'thermal',
    key: 'thermal',
    side: 'left',
    title: 'Thermal',
    text: 'Heaters and a radiator'
  },
  { part: 'structure', key: 'structure', side: 'left', title: 'Structure', text: 'Rails and frame' }
]

// "Where we're at". Set `current: true` on the step we're on now and it gets highlighted.
export const timeline = [
  {
    tag: 'Now',
    when: 'Fall 2026',
    text: 'Writing our proposal and rallying the CubeSat crew',
    current: true
  },
  {
    tag: 'Deadline',
    when: 'November 19, 2026',
    text: 'Hit submit and send our pitch off to the Canadian Space Agency'
  },
  {
    tag: 'Decision',
    when: 'Around March 2027',
    text: 'Fingers crossed! The CSA usually lets teams know about 15 weeks after the deadline'
  },
  {
    tag: 'If we’re picked',
    when: 'Build and test',
    text: 'Go time: we build, wire, shake-test, and qualify real flight hardware'
  },
  {
    tag: 'Launch',
    when: 'Into orbit',
    text: 'The CSA hooks us up with a ride to space, and we fly the mission right from Guelph!'
  }
]
