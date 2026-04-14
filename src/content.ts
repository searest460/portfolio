import type { ProjectCard } from './components/ProjectBento'
import type { TimelineGroup } from './components/ResumeTimeline'
import { assets } from './assets'

export const CONTACT_EMAIL = 'rahuldevmuraleedharan@gmail.com'
export const PHONE_NUMBER = '+91 7600828972'
export const LINKEDIN_URL = 'https://linkedin.com/in/rahuldevnair'

export const NAV_ITEMS = [
  { id: 'hero', label: 'Index' },
  { id: 'proof', label: 'Proof' },
  { id: 'work', label: 'Visual Lab' },
  { id: 'resume', label: 'Resume' },
  { id: 'reach', label: 'Reach' },
] as const

export const HERO_METRICS = [
  {
    value: '5',
    label: 'MPPT algorithms designed',
    note: 'Built from scratch in MATLAB R2024a for real PV array behavior.',
  },
  {
    value: '30',
    label: 'Simulation configurations',
    note: 'Benchmarked across six shading patterns and multiple optimization strategies.',
  },
  {
    value: '56.7%',
    label: 'Peak gain over baseline',
    note: 'DSO outperformed conventional P&O under narrow shading conditions.',
  },
  {
    value: '14 weeks',
    label: 'Industrial exposure at TARIL',
    note: 'Simulation, testing, documentation, and design-review support on the shop floor.',
  },
] as const

export const IMPACT_PILLARS = [
  {
    title: 'Systems Storytelling',
    body:
      'I turn technical depth into clear visual language, translating robotics, controls, and energy systems into presentations that feel confident and accessible.',
  },
  {
    title: 'Creative Direction with Logic',
    body:
      'My 3D studies in hard-surface modeling, character work, and cinematic lighting give the portfolio a visual edge while the engineering background keeps every choice disciplined.',
  },
  {
    title: 'Research to Execution',
    body:
      'From dissertation writing to hardware validation, I know how to move from concept to proof without losing clarity, structure, or rigor.',
  },
  {
    title: 'Executive Communication',
    body:
      'Technical reports, comparative tables, professional proposals, and cross-functional discussions already sit inside the resume, so the portfolio emphasizes that communication signal.',
  },
] as const

export const VISUAL_PROJECTS: ProjectCard[] = [
  {
    category: 'Mechanical language',
    title: 'Gear Study',
    summary:
      'A clean hard-surface render focused on precision, metal response, and the quiet confidence of engineered form.',
    metric: 'Hard-surface fidelity',
    wireSrc: assets.gear.gearTop,
    finalSrc: assets.gear.gearOne,
    tags: ['Surface discipline', 'Lighting restraint', 'Industrial mood'],
    span: 'col-span-12 md:col-span-7 md:row-span-2 min-h-[380px]',
  },
  {
    category: 'Character direction',
    title: 'Penguin Character',
    summary:
      'A playful silhouette and costume pass that softens the portfolio and shows range beyond mechanical subjects.',
    metric: 'Character warmth',
    wireSrc: assets.penguin.penguinWire,
    finalSrc: assets.penguin.penguinFinal,
    tags: ['Stylized form', 'Color rhythm', 'Appeal'],
    span: 'col-span-12 md:col-span-5 min-h-[250px]',
  },
  {
    category: 'Rig thinking',
    title: 'C3 Mechanism',
    summary:
      'An asset that feels close to robotics work: structural logic, staged angles, and a motion-ready mindset.',
    metric: 'Engineering crossover',
    wireSrc: assets.c3.c3Rig,
    finalSrc: assets.c3.c3_26,
    tags: ['Rig logic', 'Iteration', 'Technical texture'],
    span: 'col-span-12 md:col-span-5 min-h-[250px]',
  },
  {
    category: 'Object cinema',
    title: 'Prop Study',
    summary:
      'Dark, cinematic framing used to demonstrate restraint, material control, and a premium presentation instinct.',
    metric: 'Mood-driven render',
    wireSrc: assets.gun.gunA,
    finalSrc: assets.gun.gunD,
    tags: ['Cinematic crop', 'Material depth', 'Focus'],
    span: 'col-span-12 md:col-span-7 min-h-[280px]',
  },
  {
    category: 'Experimental lab',
    title: 'Robot Figure',
    summary:
      'An expressive machine-form exercise that bridges technical identity and creative play without feeling random.',
    metric: 'Form exploration',
    wireSrc: assets.sc.scd,
    finalSrc: assets.sc.sc,
    tags: ['Robot styling', 'Narrative object', 'Attitude'],
    span: 'col-span-12 md:col-span-6 min-h-[280px]',
  },
  {
    category: 'Coverage frames',
    title: 'Alternative Angles',
    summary:
      'Support views that show understanding of visual coverage, continuity, and presentation-ready asset packaging.',
    metric: 'Presentation coverage',
    wireSrc: assets.gear.gearSide,
    finalSrc: assets.gear.gearBottom,
    tags: ['Angle control', 'Detail checks', 'Gallery polish'],
    span: 'col-span-12 md:col-span-6 min-h-[280px]',
  },
]

export const TIMELINE_GROUPS: TimelineGroup[] = [
  {
    label: 'Experience',
    title: 'Professional exposure',
    intro:
      'The resume is engineering-led, but it already contains the ingredients creative leadership teams care about: systems thinking, communication, review discipline, and structured delivery.',
    items: [
      {
        period: 'Jan 2022 - Apr 2022',
        tag: 'Industry',
        title: 'Engineering Intern',
        organization: 'Transformers and Rectifiers (India) Ltd. (TARIL)',
        summary:
          'Worked on simulation, reporting, documentation accuracy, and equipment testing inside a large industrial electrical manufacturing environment.',
        bullets: [
          'Built MATLAB simulation models to benchmark transformer and reactor performance across voltage and loading conditions.',
          'Flagged reactor optimization opportunities before physical production, reducing rework risk.',
          'Supported structured testing and quality verification against specification across operating conditions.',
        ],
      },
    ],
  },
  {
    label: 'Projects',
    title: 'Academic and technical builds',
    intro:
      'These projects anchor the portfolio in real problem solving, not decorative motion. They are the proof that the visual polish is backed by genuine systems fluency.',
    items: [
      {
        period: '2023 - 2024',
        tag: 'Dissertation',
        title: 'ME Dissertation: PV Modules under Partial Shaded Conditions',
        organization: 'Maharaja Sayajirao University of Baroda',
        summary:
          'Modeled a 3x3 total-cross-tied PV array and compared five MPPT algorithms across multiple real-world shading patterns.',
        bullets: [
          'Implemented P&O, PSO, GWO, FSSO, and DSO from scratch in MATLAB R2024a.',
          'Measured power extraction and convergence tradeoffs over 30 simulation configurations.',
          'Used TOPSIS to identify DSO as the strongest balance of power output and convergence speed.',
        ],
      },
      {
        period: '2022 - 2023',
        tag: 'Embedded control',
        title: 'Single-Phase Brightness Control Using TRIAC with AT89C52',
        organization: '3-member group project',
        summary:
          'A full hardware plus firmware control prototype that translated control logic into real-world electrical behavior.',
        bullets: [
          'Designed a TRIAC-based AC power-control system for phase-angle load adjustment.',
          'Wrote Embedded C firmware for zero-cross detection and PWM-based triggering.',
          'Validated the circuit in Proteus and then matched the final prototype against simulated behavior.',
        ],
      },
    ],
  },
  {
    label: 'Education and growth',
    title: 'Training that broadens the creative-executive profile',
    intro:
      'This section gives the portfolio range: formal engineering education, machine learning exposure, and recent aerospace and robotics simulations that strengthen industry relevance.',
    items: [
      {
        period: '2022 - 2024',
        tag: 'Degree',
        title: 'ME - Electrical (Automatic Control & Robotics)',
        organization: 'Maharaja Sayajirao University of Baroda',
        summary:
          'Specialization in automatic control, robotics, electronics simulation, and problem framing through research.',
        bullets: [
          'Completed postgraduate work with a dissertation centered on optimization and PV system behavior.',
          'Strengthened analytical writing, comparative evaluation, and technical presentation skills.',
        ],
      },
      {
        period: '2018 - 2022',
        tag: 'Degree',
        title: 'BE - Electrical Engineering',
        organization: 'Government Engineering College, Palanpur',
        summary:
          'Built the power-systems and circuit foundation that now informs both technical decision making and visual subject matter.',
        bullets: [
          'Graduated with a CGPA of 8.29 out of 10.',
          'Added exposure to networking and computer vision through HPE Aruba and Intel OpenVINO certifications.',
        ],
      },
      {
        period: '2024 - 2026',
        tag: 'Professional development',
        title: 'Recent certifications and simulations',
        organization: 'DeepLearning.AI, GE Aerospace, Johnson & Johnson',
        summary:
          'Added machine learning fundamentals plus role-specific simulations in aerospace systems and robotics controls.',
        bullets: [
          'Completed GE Aerospace electrical engineering job simulation in January 2026.',
          'Completed Johnson & Johnson robotics and controls engineering simulation in March 2026.',
          'Finished Supervised Machine Learning: Regression and Classification in 2024.',
        ],
      },
    ],
  },
]

export const CORE_STACK = [
  'MATLAB',
  'Simulink',
  'Proteus',
  'Embedded C',
  '8051 architecture',
  'Power electronics',
  'MPPT design',
  'TOPSIS analysis',
  'Technical documentation',
  'Cross-functional collaboration',
  '3D hard-surface studies',
  'Cinematic composition',
] as const

export const CERTIFICATIONS = [
  {
    title: 'GE Aerospace - Explore Electrical Engineering Job Simulation',
    meta: 'Forage / January 2026',
  },
  {
    title: 'Johnson & Johnson - Robotics and Controls Engineering Job Simulation',
    meta: 'Forage / March 2026',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    meta: 'DeepLearning.AI / 2024',
  },
  {
    title: 'HPE Aruba Networking Basics',
    meta: 'Hewlett Packard Enterprise / 2021',
  },
  {
    title: 'Intel OpenVINO Toolkit for Computer Vision Applications',
    meta: 'Intel / 2021',
  },
] as const

export const LAB_GALLERY = [
  {
    src: assets.c3.c3_24,
    title: 'Mechanical silhouette',
    span: 'md:col-span-5 min-h-[240px]',
  },
  {
    src: assets.penguin.penguinFinal2,
    title: 'Color and appeal',
    span: 'md:col-span-7 min-h-[240px]',
  },
  {
    src: assets.gun.gunB,
    title: 'Dark-surface detail',
    span: 'md:col-span-4 min-h-[220px]',
  },
  {
    src: assets.sc.sce,
    title: 'Specular staging',
    span: 'md:col-span-4 min-h-[220px]',
  },
  {
    src: assets.c3.c3Rig2,
    title: 'Technical angles',
    span: 'md:col-span-4 min-h-[220px]',
  },
] as const
