import type { Profile } from './types'

export const profile: Profile = {
  first: 'Ayrton',
  last: 'Wong',
  program: 'Applied Mathematics',
  university: 'University of Waterloo',
  tagline: ['Applied Mathematics', 'Scientific Computing + ML', 'University of Waterloo'],
  /** Meta description; index.html must carry the same text (checked by a test). */
  description:
    'Applied Mathematics student at the University of Waterloo, concentrating in Scientific Computing and Machine Learning. Projects, experience and contact.',
  intro: {
    lead: "I'm an Applied Mathematics student at the University of Waterloo, concentrating in Scientific Computing and Machine Learning.",
    body: 'I like to build tools for problems that I have.',
  },
  showcase: ['looplanner', 'skill-router', 'relay', 'f1-fantasy'],
  showcaseLeads: ['looplanner', 'skill-router', 'relay'],
  now: { label: 'School term', title: 'Back at Waterloo for 2B', previousRole: 'haneco-energy' },
  basedIn: { from: 'Markham, ON', to: 'Waterloo, ON' },
  toolbox: [
    'Python',
    'TypeScript',
    'JavaScript',
    'C',
    'C++',
    'React',
    'Node.js',
    'Tailwind CSS',
    'Firebase',
    'OpenCV',
    'Luau',
    'Figma',
  ],
  offTheClock: [
    { activity: 'Badminton', cadence: 'occasional' },
    { activity: 'Gym', cadence: 'daily' },
    { activity: 'Experimenting with AI', cadence: 'every day' },
    { activity: 'Family + friends', cadence: 'always' },
  ],
  sections: {
    about: 'The short version.',
    projects: "Stuff I've built.",
    experience: "Where I've worked.",
    contact: {
      lead: "Let's build",
      accent: 'something.',
      blurb:
        'Open to software, data, and ML co-op roles for upcoming terms. Email is the quickest way to reach me.',
    },
  },
  emails: { primary: 'ayrtonwongg@gmail.com', school: 'a393wong@uwaterloo.ca' },
  githubHandle: 'AyrtonW321',
  links: {
    github: 'https://github.com/AyrtonW321',
    linkedin: 'https://www.linkedin.com/in/ayrton-wong-312445303/',
  },
  resume: { pdf: '/resume.pdf', preview: '/resume.png', updated: '2026-12' },
}
