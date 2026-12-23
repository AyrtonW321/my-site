import electronicEmpireThumbnail from '../assets/projects/electronic-empire/thumbnail.webp'
import f1FantasyThumbnail from '../assets/projects/f1-fantasy/thumbnail.webp'
import fillsightThumbnail from '../assets/projects/fillsight/thumbnail.webp'
import looplannerThumbnail from '../assets/projects/looplanner/thumbnail.webp'
import lumenThumbnail from '../assets/projects/lumen/thumbnail.webp'
import personTrackerThumbnail from '../assets/projects/person-tracker/thumbnail.webp'
import relayThumbnail from '../assets/projects/relay/thumbnail.webp'
import skillRouterThumbnail from '../assets/projects/skill-router/thumbnail.webp'
import spaceMiningThumbnail from '../assets/projects/space-mining/thumbnail.webp'
import type { Project } from './types'

// Newest first, by start date; the projects page and "next project" follow array order.
export const projects: readonly Project[] = [
  {
    slug: 'relay',
    title: 'Relay',
    year: 2026,
    status: 'done',
    kind: 'ai-tools',
    summary: 'Passes a task between Claude Code and Antigravity when one of them hits its limit.',
    tags: ['Python', 'Claude Code', 'Antigravity', 'Orca'],
    thumbnail: relayThumbnail,
    links: { github: 'https://github.com/AyrtonW321/Relay' },
    body: [
      {
        heading: 'Why I built it',
        paragraphs: [
          "I kept switching between coding agents, and none of them knew what I'd said to the others. I'd plan with Claude, then have another agent do the building. Every time, I had to ask Claude for a handoff file and paste it across myself. Relay does that part for me, so I can stay on the actual work.",
        ],
      },
      {
        heading: 'What it does',
        paragraphs: [
          'When a coding agent hits its usage limit halfway through a task, you normally open another one and explain everything again. Relay writes that explanation for you and starts the other agent on it. You can also just ask, for example "have agy review this" (agy is Antigravity).',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          "Each handoff is two files: a brief from the first agent and a reply from the second. A Python script with no extra packages opens the new chat through Orca, an app for running coding agents. Switching at a limit is off until you turn it on for a project, and a task only switches once, so the agents can't pass it back and forth.",
        ],
      },
    ],
  },
  {
    slug: 'skill-router',
    title: 'Skill Router',
    year: 2026,
    status: 'wip',
    kind: 'ai-tools',
    summary:
      'A Claude Code and Codex plugin that reads your task and loads the skills that fit it.',
    tags: ['JavaScript', 'Node.js', 'Claude Code', 'Codex'],
    thumbnail: skillRouterThumbnail,
    links: { github: 'https://github.com/AyrtonW321/Skill-Router' },
    body: [
      {
        heading: 'Why I built it',
        paragraphs: [
          "I had so many skills installed that I kept losing track of which one to use. There were also a few I wanted running every session without having to remember their names. Now the router picks the ones that fit what I'm doing. I still have a lot I want to change about it.",
        ],
      },
      {
        heading: 'What it does',
        paragraphs: [
          'Skills are instructions a coding agent can load for a certain kind of work. Once you have a lot of them, it gets hard to remember which one to use. With Skill Router you describe the task, and it picks the skills and loads them.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'When a session starts, a small hook gives the agent a table that matches kinds of tasks to skills. The agent picks from that table, and asks first if a skill would deploy something or spend credits. One command installs it, and another builds the table from the skills you already have.',
        ],
      },
    ],
  },
  {
    slug: 'f1-fantasy',
    title: 'F1 Fantasy',
    year: 2026,
    status: 'done',
    kind: 'data-ml',
    summary:
      'Picks the best F1 Fantasy team each round, with an app to track my teams, swaps and chips.',
    tags: ['Python', 'Streamlit', 'PuLP', 'pandas'],
    thumbnail: f1FantasyThumbnail,
    links: { github: 'https://github.com/AyrtonW321/f1-fantasy' },
    body: [
      {
        heading: 'Why I built it',
        paragraphs: [
          'I wanted to make this program to help me get the best possible F1 Fantasy team and win my league.',
          "It's helped me find the strongest drivers and pick better teams, because I can see how everyone is really performing. It's also fun to see how data does against people, and whether I can win with my model instead of my gut.",
        ],
      },
      {
        heading: 'How I built it',
        paragraphs: [
          "It's written in Python. I rebuilt the game's scoring and checked it against every official session score since 2023. Predictions come from a simple average tested on past seasons. I also tried a Monte Carlo simulator and other models, but none of them scored higher on 2026. After that, an integer program (PuLP) picks the team within the budget, transfer and chip rules. A Streamlit app shows my teams and the suggested swaps.",
        ],
      },
    ],
  },
  {
    slug: 'electronic-empire',
    title: 'Electronic Empire',
    year: 2026,
    status: 'wip',
    kind: 'games',
    summary: 'A Roblox game about running a tech store.',
    tags: ['Luau', 'Roblox Studio'],
    thumbnail: electronicEmpireThumbnail,
    links: {},
    body: [
      {
        heading: 'The game',
        paragraphs: [
          'You start by fixing broken phones by hand. The money you earn goes into new devices, better equipment and hiring workers, until you are running a full repair store.',
        ],
      },
      {
        heading: "How it's built",
        paragraphs: [
          'It is written in Luau in Roblox Studio. Devices, faults, prices and workers are all stored as data, so adding a new device does not mean writing new code. The server controls money, inventory and saving, so players cannot change those from their side.',
        ],
      },
    ],
  },
  {
    slug: 'lumen',
    title: 'Lumen',
    year: 2026,
    status: 'wip',
    kind: 'data-ml',
    summary:
      'A local lead tracker and call logger that ranks leads with a PyTorch model and suggests the next step.',
    tags: ['Python', 'PyTorch', 'SQLite', 'TypeScript'],
    thumbnail: lumenThumbnail,
    links: { github: 'https://github.com/AyrtonW321/Lumen' },
    body: [
      {
        heading: 'The problem',
        paragraphs: [
          'When you call leads for work, the notes, contacts, follow-up dates and call results end up spread across spreadsheets and dialers. Lumen keeps all of that in one app on your own computer.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'A Python server keeps everything in SQLite, with a TypeScript interface on top. Simple rules read the history of each lead and suggest what to do next. A PyTorch logistic regression model learns from logged calls and ratings to rank the leads, and some leads are held back to check that it beats guessing the average.',
        ],
      },
    ],
  },
  {
    slug: 'fillsight',
    title: 'Fillsight',
    year: 2026,
    status: 'wip',
    kind: 'data-ml',
    summary:
      'Fuel-price analytics for the Greater Toronto Area: a station explorer, price history and insights, currently a demo on sample data.',
    tags: ['React', 'TypeScript', 'Vite'],
    thumbnail: fillsightThumbnail,
    links: { github: 'https://github.com/AyrtonW321/Fillsight' },
    body: [
      {
        heading: 'The problem',
        paragraphs: [
          'It is hard to compare fuel prices around the Greater Toronto Area, or to tell whether today is a good day to fill up. Fillsight puts stations, prices and price history in one place.',
        ],
      },
      {
        heading: "How it's built",
        paragraphs: [
          'It uses React, TypeScript and Vite, with Recharts for the price history. Every station and price is made-up sample data for now. The next step is replacing it with approved public datasets.',
        ],
      },
    ],
  },
  {
    slug: 'looplanner',
    title: 'LooPlanner',
    year: 2026,
    status: 'done',
    kind: 'web',
    summary: 'Plan a Waterloo degree with an AI agent that checks prerequisites for you.',
    tags: ['React', 'TypeScript', 'Firebase', 'Gemini'],
    thumbnail: looplannerThumbnail,
    links: { github: 'https://github.com/AyrtonW321/LooPlanner' },
    body: [
      {
        heading: 'The problem',
        paragraphs: [
          'Planning a Waterloo degree means keeping track of prerequisites, grades and co-op terms all at once. LooPlanner puts them in one plan.',
        ],
      },
      {
        heading: "How it's built",
        paragraphs: [
          'It is a React and TypeScript app with Firebase for accounts and saved plans. Course descriptions and prerequisites come from the University of Waterloo Open Data API. You can search courses, drag them between terms and see which prerequisites are missing. A Gemini advisor answers questions about your plan, and it checks prerequisites before it recommends a course.',
        ],
      },
    ],
  },
  {
    slug: 'space-mining',
    title: 'Space Mining',
    year: 2026,
    status: 'wip',
    kind: 'games',
    summary: 'A Roblox game about mining asteroids and upgrading your ship.',
    tags: ['Luau', 'Roblox Studio'],
    thumbnail: spaceMiningThumbnail,
    links: {},
  },
  {
    slug: 'person-tracker',
    title: 'Person Tracker',
    year: 2025,
    status: 'done',
    kind: 'hardware',
    summary:
      'Tracks a person on live video from a Raspberry Pi and steers a pan–tilt camera to keep them centered.',
    tags: ['Python', 'OpenCV', 'Raspberry Pi'],
    thumbnail: personTrackerThumbnail,
    links: { github: 'https://github.com/harryliu1125/Person_Tracker' },
    collaborators: ['Harry Liu'],
    body: [
      {
        heading: 'The problem',
        paragraphs: [
          'To keep a moving person in the middle of the frame, the camera has to turn quickly when they are far from the centre, then slow down so it does not swing past them.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'OpenCV finds the person in each video frame and measures how far they are from the centre. That distance decides how far the pan and tilt servos turn, with smaller steps as they get close. The size of the person in the frame also gives an estimate of how far away they are.',
        ],
      },
    ],
  },
]
