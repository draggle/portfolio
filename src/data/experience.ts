export interface Experience {
  id: 'pure' | 'tern' | 'apple' | 'uwaterloo'
  company: string
  role: string
  dateRange: string
  isCurrent: boolean
  description: string
  cardDescription?: string
  location?: string
  highlights?: string[]
  tags?: string[]
  logoColor: string
  logoUrl?: string
  link?: string
  linkLabel?: string
  websiteUrl?: string
  websiteLabel?: string
}

export const experiences: Experience[] = [
  {
    id: 'pure',
    company: 'Pure',
    role: 'Growth Engineer Intern',
    dateRange: 'Jan 2027 → Present',
    isCurrent: true,
    location: 'New York, New York, United States',
    description: 'In progress.',
    logoColor: '#000000',
    logoUrl: '/logos/pure.png',
    link: 'https://pureapp.com',
    linkLabel: 'pureapp.com ↗',
  },
  {
    id: 'tern',
    company: 'TERN',
    role: 'Engineering Intern',
    dateRange: 'May 2026 → Aug 2026',
    isCurrent: false,
    location: 'Austin, Texas, United States',
    cardDescription: 'Building the future of positioning through resilient, satellite-free navigation.',
    description:
      'First engineering intern — backend infrastructure for IDPS™, an AI-powered, satellite-free positioning stack.',
    highlights: [
      'Shipped a GPS-free cold-start localization stack (C++) using scored road-graph matching and persisted position priors, delivering 5.2x more position fixes at a 2.6x lower error rate, validated on a 251-drive RTK corpus',
      'Rebuilt the offline road-graph builder (OpenStreetMap → matching graphs), eliminating non-determinism across runs and threads, while achieving 3.8x faster runtime and 53% lower peak memory',
      'Owned the RTK ground-truth evaluation harness used as the ship gate for localization changes, with per-drive scoring that uncovered a bug understating baseline accuracy by 5x',
      'Developed a magnetometer validation channel that learned per-vehicle compass calibration and vetoed incorrect heading candidates, catching localization failures up to 29 km away that other signals could not detect',
    ],
    tags: ['TypeScript', 'Next.js', 'Python', 'AI/ML', 'Positioning Systems'],
    logoColor: '#0ea5e9',
    logoUrl: '/logos/tern.png',
    link: 'https://tern.ai',
    linkLabel: 'tern.ai ↗',
  },
  {
    id: 'apple',
    company: 'Apple',
    role: 'Software Engineering Mentorship',
    dateRange: 'Feb 2024 → Jul 2024',
    isCurrent: false,
    location: 'Toronto, Ontario, Canada',
    description: 'Mentorship on iOS native apps.',
    highlights: [
      'Built native iOS features in Swift and SwiftUI as part of a selective technical Apple mentorship in iOS development, emphasizing performance optimization and scalable UI architecture',
      'Architected EduBuddy, an iOS productivity app with a personalized recommendation engine; increased beta engagement by 30% through HIG-aligned UX design and performance optimization',
      'Reduced UI load times by 400ms and memory usage by 25% via lazy loading, view hierarchy refactoring, and SwiftUI lifecycle optimization',
      'Owned full SDLC from wireframing to TestFlight deployment; presented a technical demo to Apple iOS engineers and was selected for showcase among 200+ participants',
    ],
    tags: ['Swift', 'SwiftUI', 'Xcode', 'iOS', 'HIG'],
    logoColor: '#555555',
    logoUrl: '/logos/apple.svg',
    link: '/recommendation-letter.pdf',
    linkLabel: 'View recommendation letter ↗',
    websiteUrl: 'https://www.apple.com',
    websiteLabel: 'apple.com ↗',
  },
  {
    id: 'uwaterloo',
    company: 'University of Waterloo',
    role: 'Honours Bachelor of Mathematics',
    dateRange: 'Present',
    isCurrent: true,
    location: 'Waterloo, Ontario, Canada',
    cardDescription: 'Applied Mathematics with Scientific Computing and Scientific Machine Learning.',
    description:
      'Applied Mathematics with Scientific Computing and Scientific Machine Learning.',
    highlights: [
      'Coursework spanning DSA, linear algebra, discrete math, and computational theory',
    ],
    tags: ['Applied Mathematics', 'Scientific Computing', 'Machine Learning', 'Co-op'],
    logoColor: '#f59e0b',
    logoUrl: '/logos/uwaterloo.svg',
    link: 'https://uwaterloo.ca/future-students/programs/applied-mathematics-scientific-computing',
    linkLabel: 'View program ↗',
  },
]
