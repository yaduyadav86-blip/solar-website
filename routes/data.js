// Central content model — realistic sample copy, placeholder imagery references.
// Image paths point to /public/images/... ; replace with real photography at those paths.

const services = [
  {
    slug: 'residential-solar',
    name: 'Residential Solar',
    number: '01',
    short: 'Rooftop systems engineered for your home\'s exact energy signature.',
    description:
      'We design and install custom rooftop arrays that offset your household consumption from day one — sized to your roof, your usage, and your utility\'s rate structure, not a generic template.',
    image: '/images/service-residential.jpg', // Unsplash-style: sleek black solar panels on a modern home roof at golden hour
    features: ['Custom system design', 'Roof structural assessment', '25-year performance warranty', 'Financing & lease options'],
  },
  {
    slug: 'commercial-solar',
    name: 'Commercial Solar',
    number: '02',
    short: 'Large-scale arrays that turn rooftops and lots into revenue.',
    description:
      'From warehouse rooftops to ground-mount arrays on unused land, we engineer commercial-scale solar that reduces operating costs and strengthens ESG reporting — backed by rigorous financial modeling.',
    image: '/images/service-commercial.jpg', // Unsplash-style: aerial view of solar panel array on large warehouse roof
    features: ['Site & shading analysis', 'PPA & ownership structuring', 'O&M monitoring dashboard', 'Tax incentive navigation'],
  },
  {
    slug: 'battery-storage',
    name: 'Battery Storage',
    number: '03',
    short: 'Store what you generate. Use it when you need it most.',
    description:
      'Pair your array with intelligent battery storage to ride through outages, avoid peak-rate charges, and keep your home or business running on your own power — day or night.',
    image: '/images/service-battery.jpg', // Unsplash-style: modern home battery unit mounted on garage wall
    features: ['Whole-home backup sizing', 'Smart load management', 'Outage detection & switchover', 'App-based monitoring'],
  },
  {
    slug: 'maintenance',
    name: 'Maintenance & Monitoring',
    number: '04',
    short: 'Every system we install, we watch over for the next 25 years.',
    description:
      'Solar is a decades-long asset. Our monitoring platform flags performance drift before you notice a change in your bill, and our field teams keep every array running at peak output.',
    image: '/images/service-maintenance.jpg', // Unsplash-style: technician inspecting solar panel with tablet
    features: ['24/7 remote monitoring', 'Annual performance audits', 'Panel cleaning & inspection', 'Priority repair response'],
  },
];

const projects = [
  {
    slug: 'ridgeline-residence',
    title: 'Ridgeline Residence',
    category: 'residential',
    location: 'Boulder, Colorado',
    year: '2025',
    capacity: '11.2 kW',
    panels: '28 panels',
    savings: '92% bill offset',
    image: '/images/project-ridgeline.jpg', // Unsplash-style: modern mountain home with rooftop solar at dusk
    gallery: ['/images/project-ridgeline.jpg', '/images/project-ridgeline-2.jpg', '/images/project-ridgeline-3.jpg'],
    summary: 'A net-zero retrofit for a mid-century mountain home, balancing steep rooflines with maximum southern exposure.',
  },
  {
    slug: 'harborview-logistics',
    title: 'Harborview Logistics Center',
    category: 'commercial',
    location: 'Oakland, California',
    year: '2024',
    capacity: '2.4 MW',
    panels: '4,850 panels',
    savings: '$310K annual savings',
    image: '/images/project-harborview.jpg', // Unsplash-style: aerial of vast warehouse rooftop covered in solar panels
    gallery: ['/images/project-harborview.jpg', '/images/project-harborview-2.jpg'],
    summary: 'A full-roof commercial array covering 380,000 sq ft of distribution center, cutting grid dependence by two-thirds.',
  },
  {
    slug: 'sable-orchard-farmhouse',
    title: 'Sable Orchard Farmhouse',
    category: 'residential',
    location: 'Sonoma, California',
    year: '2025',
    capacity: '14.6 kW',
    panels: '36 panels',
    savings: '100% bill offset + battery backup',
    image: '/images/project-sable.jpg', // Unsplash-style: restored farmhouse with ground-mount solar array in vineyard
    gallery: ['/images/project-sable.jpg', '/images/project-sable-2.jpg'],
    summary: 'Ground-mount array integrated into working vineyard land, paired with dual battery storage for total energy independence.',
  },
  {
    slug: 'meridian-office-park',
    title: 'Meridian Office Park',
    category: 'commercial',
    location: 'Austin, Texas',
    year: '2023',
    capacity: '1.1 MW',
    panels: '2,200 panels',
    savings: '$148K annual savings',
    image: '/images/project-meridian.jpg', // Unsplash-style: contemporary glass office building with rooftop solar array
    gallery: ['/images/project-meridian.jpg'],
    summary: 'A carport-integrated solar canopy providing shaded parking and covering 71% of the campus\'s annual load.',
  },
  {
    slug: 'copper-canyon-cabin',
    title: 'Copper Canyon Cabin',
    category: 'residential',
    location: 'Park City, Utah',
    year: '2024',
    capacity: '8.4 kW',
    panels: '21 panels',
    savings: 'Off-grid, fully autonomous',
    image: '/images/project-coppercanyon.jpg', // Unsplash-style: remote timber cabin with snow, solar array on adjacent structure
    gallery: ['/images/project-coppercanyon.jpg'],
    summary: 'An off-grid system for a remote cabin, engineered with four days of battery autonomy for winter cloud cover.',
  },
  {
    slug: 'lattice-manufacturing',
    title: 'Lattice Manufacturing Plant',
    category: 'commercial',
    location: 'Columbus, Ohio',
    year: '2025',
    capacity: '3.8 MW',
    panels: '7,600 panels',
    savings: '$490K annual savings',
    image: '/images/project-lattice.jpg', // Unsplash-style: industrial plant roof entirely covered in solar panels, drone shot
    gallery: ['/images/project-lattice.jpg'],
    summary: 'The largest single-roof array in our portfolio, engineered around active manufacturing operations with zero downtime.',
  },
];

const team = [
  {
    name: 'Elena Marsh',
    role: 'Founder & CEO',
    bio: 'Fifteen years in utility-scale renewables before founding Solstice to bring the same rigor to rooftops.',
    image: '/images/team-elena.jpg', // Unsplash-style: professional portrait, confident woman, neutral background
  },
  {
    name: 'Dorian Okafor',
    role: 'Chief Engineer',
    bio: 'Leads system design and structural engineering across every residential and commercial install.',
    image: '/images/team-dorian.jpg', // Unsplash-style: professional portrait, engineer, warm lighting
  },
  {
    name: 'Priya Chandrasekaran',
    role: 'Head of Operations',
    bio: 'Keeps installations on schedule and on budget, from permitting through final inspection.',
    image: '/images/team-priya.jpg', // Unsplash-style: professional portrait, operations lead, natural light
  },
  {
    name: 'Marcus Webb',
    role: 'Director of Client Success',
    bio: 'Your point of contact from first consultation through the 25th year of your system\'s warranty.',
    image: '/images/team-marcus.jpg', // Unsplash-style: professional portrait, friendly, outdoor setting
  },
];

const testimonials = [
  {
    quote: 'Solstice didn\'t just install panels — they redesigned how our building consumes energy. The commercial array paid for itself eighteen months faster than projected.',
    name: 'Renata Kwon',
    location: 'Operations Director, Harborview Logistics',
  },
  {
    quote: 'From the first site visit to the final inspection, everything felt engineered. No upsells, no guesswork — just a system built for our roof and our bills.',
    name: 'Thomas & Ana Reyes',
    location: 'Homeowners, Boulder, CO',
  },
  {
    quote: 'The monitoring dashboard alone is worth it. We caught a 4% output drop within a week and had a technician on-site before it cost us anything.',
    name: 'James Okonkwo',
    location: 'Facilities Manager, Meridian Office Park',
  },
];

const milestones = [
  { year: '2016', title: 'Solstice Founded', description: 'Started as a three-person team installing residential systems across Colorado.' },
  { year: '2019', title: 'Commercial Division Launch', description: 'Expanded into commercial-scale solar with our first megawatt-plus installation.' },
  { year: '2021', title: '100MW Milestone', description: 'Crossed 100 megawatts of cumulative installed capacity across 11 states.' },
  { year: '2023', title: 'Battery Storage Rollout', description: 'Introduced integrated battery storage and whole-home backup systems.' },
  { year: '2025', title: '500MW & Counting', description: 'Now powering over 12,000 homes and businesses nationwide.' },
];

const stats = [
  { value: 500, suffix: 'MW+', label: 'Installed Capacity' },
  { value: 12000, suffix: '+', label: 'Homes & Businesses Powered' },
  { value: 340000, suffix: '', label: 'Tons of CO₂ Offset Annually' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

const values = [
  { icon: 'sun', title: 'Engineered, Not Templated', description: 'Every array is designed from your roof geometry and consumption data — never a one-size-fits-all package.' },
  { icon: 'shield', title: 'Built to Outlast the Warranty', description: 'We over-engineer for the 25-year mark, not the inspection date.' },
  { icon: 'leaf', title: 'Transparent by Default', description: 'Real production data, real savings math, no black-box promises.' },
  { icon: 'compass', title: 'Local Crews, Not Subcontractors', description: 'Our own certified installers do the work — the same people who designed your system.' },
];

module.exports = { services, projects, team, testimonials, milestones, stats, values };
