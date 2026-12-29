// Shared project details, 3D callout labels, subsystems and CubeSat proposal schedule.

// Labels that follow parts of the 3D rocket and CubeSat as you scroll on /projects.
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
    text: 'Drogue at apogee, main at 457 m',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'rocket-avionics',
    title: 'Av bay',
    text: 'STM32 flight computer, sensors and LoRa radio',
    side: 'up',
    vside: 'right'
  },
  {
    anchor: 'rocket-fins',
    title: 'Fins',
    text: 'Swept composite fins with epoxy fillets',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'rocket-motor',
    title: 'Solid motor',
    text: 'Commercial N-class reload motor',
    side: 'up',
    vside: 'left'
  },
  {
    anchor: 'sat-wing',
    title: 'Solar panels',
    text: 'Hinged deployable arrays',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'sat-antenna',
    title: 'UHF antennas',
    text: 'Four spring-deployed tape antennas',
    side: 'up',
    vside: 'left'
  },
  {
    anchor: 'sat-payload',
    title: 'Payload',
    text: 'Proposed biology experiment',
    side: 'down',
    vside: 'left'
  },
  {
    anchor: 'guelph',
    title: 'Guelph ground station',
    text: 'Campus radio horizon (~8 min passes)',
    side: 'down',
    vside: 'right'
  },
  {
    anchor: 'orbit-sat',
    title: 'Proposed 3U CubeSat',
    text: 'Drawn oversized for visibility',
    side: 'up',
    vside: 'left'
  }
]

// Accessible text equivalent for the rocket disassembly sequence.
export const rocketParts = [
  { name: 'Nose cone', text: 'Ogive composite nose cone with aluminium tip for Mach 2.2 flight.' },
  {
    name: 'Parachutes',
    text: 'Dual-deploy recovery: drogue chute at apogee and main chute at 457 m (1,500 ft).'
  },
  {
    name: 'Av bay',
    text: 'Custom STM32 flight computer, barometric and inertial sensors and LoRa telemetry radio.'
  },
  {
    name: 'Fins',
    text: 'Four swept composite fins with epoxy root fillets and 1515 rail buttons.'
  },
  {
    name: 'Solid motor',
    text: 'Commercial N-class solid reload motor retained in the aft booster.'
  }
]

// Subsystems highlighted on the 3D CubeSat cutaway.
export const subsystems = [
  {
    key: 'power',
    title: 'Power',
    text: 'Body-mounted and deployable solar panels charge a battery pack while the power board regulates voltage through sunlit and dark orbits.'
  },
  {
    key: 'attitude',
    title: 'Attitude control',
    text: 'Onboard sensors determine orientation while miniature reaction wheels and magnetorquers keep the spacecraft pointed.'
  },
  {
    key: 'computer',
    title: 'Flight computer',
    text: 'Runs flight software, checks subsystem health and stores payload telemetry until the next pass over Guelph.'
  },
  {
    key: 'radio',
    title: 'Radio',
    text: 'A UHF transceiver and four spring-deployed tape antennas handle command uplinks and science downlinks.'
  },
  {
    key: 'payload',
    title: 'Experiment',
    text: 'A sealed biology payload with dedicated sensors and thermal insulation, being finalised with University of Guelph faculty.'
  },
  {
    key: 'structure',
    title: 'Structure',
    text: 'A machined aluminium 3U skeleton with deployer rails engineered for launch vibration loads.'
  },
  {
    key: 'thermal',
    title: 'Thermal',
    text: 'Heaters, insulation and radiator surfaces keep electronics and biological samples within operating temperature.'
  },
  {
    key: 'ground',
    title: 'Ground station',
    text: 'A campus UHF antenna and tracking software in Guelph following overhead passes.'
  },
  {
    key: 'deorbit',
    title: 'Deorbit',
    text: 'A planned deployable drag sail so the spacecraft re-enters the atmosphere within five years after mission end.'
  }
]

export const cutawayLabels = [
  { part: 'radio', key: 'radio', side: 'right', title: 'Radio', text: 'UHF radio and deployer' },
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
    text: 'Biology experiment'
  },
  {
    part: 'deorbit',
    key: 'deorbit',
    side: 'right',
    title: 'Drag sail',
    text: 'Stowed until end of mission'
  },
  { part: 'computer', key: 'computer', side: 'left', title: 'Flight computer' },
  {
    part: 'attitude',
    key: 'attitude',
    side: 'left',
    title: 'Attitude control',
    text: 'Reaction wheels and torque rods'
  },
  { part: 'thermal', key: 'thermal', side: 'left', title: 'Thermal', text: 'Heaters and radiator' },
  {
    part: 'structure',
    key: 'structure',
    side: 'left',
    title: 'Structure',
    text: '3U rails and frame'
  }
]

// Recorded CSA CUBICS proposal schedule (unconfirmed beyond proposal stage until CSA selection).
export const timeline = [
  {
    tag: 'Proposal',
    when: 'Fall 2026',
    text: 'Writing our mission proposal and assembling the CubeSat subteam.',
    current: true
  },
  {
    tag: 'Deadline',
    when: 'November 19, 2026',
    text: 'Recorded submission deadline for the Canadian Space Agency CUBICS proposal.'
  },
  {
    tag: 'Decision',
    when: 'Expected March 2027',
    text: 'The CSA typically notifies teams roughly 15 weeks after submission.'
  },
  {
    tag: 'If selected',
    when: 'Build and test',
    text: 'Fabricate, integrate, shake-test and qualify flight hardware.'
  },
  {
    tag: 'Launch',
    when: 'Into orbit',
    text: 'CSA-arranged ride to orbit and mission operations from our campus ground station.'
  }
]
