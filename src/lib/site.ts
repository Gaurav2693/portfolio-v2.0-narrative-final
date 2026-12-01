// Single place to edit copy, links and the two case studies.
// Anything marked TODO is a link or asset only you can fill in.

export const site = {
  name: 'Gaurav Mishra',
  role: 'Senior Product Designer',
  location: 'Bengaluru, India',
  status: 'Open to Product Designer roles',
  email: 'imgaurav2693@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gauravmystrey',
  github: 'https://github.com/Gaurav2693',
  resume: 'Gaurav-Mishra-Resume.pdf', // in /public; replace the file to update
  headline: ['I design systems', 'for complicated', 'decisions.'],
  subline:
    'Product design for high-volume products: sales quoting, billing and self-service, used by 700+ agents a day. I start from user research, take products from zero to launch with engineering, and test with working prototypes.',
};

export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  facts: [string, string][];
  gated?: boolean;
  draft?: string; // shown as a badge on the card when the study is still being rewritten
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'cost-of-attention',
    eyebrow: 'US telecom · Business Hub + Business 360',
    title: 'The Cost of Attention',
    lead: 'Designing billing urgency that two different people can live with: the agent who has to collect, and the customer who still has a business to run.',
    facts: [
      ['Role', 'Sole UX designer, embedded'],
      ['Decision', 'Phased a persistent banner after engineering priced it'],
      ['Status', 'Agent side shipped · customer side in build'],
    ],
    gated: true,
  },
  {
    slug: 'cpq',
    eyebrow: 'US telecom · Sales quoting',
    title: 'CPQ 2.0 & Express Quote',
    lead: 'A 47-step quoting tool rebuilt as four stages, then a second, faster path once the data showed customers stop listening at fifteen minutes.',
    facts: [
      ['Role', 'Sole designer · design system · Express Quote frontend'],
      ['Decision', 'Two paths decided by the system, not one shorter path'],
      ['Status', 'Both shipped · 700+ daily users'],
    ],
    gated: true,
  },
];

export type Build = {
  title: string;
  what: string;
  stack: string;
  href: string; // TODO: live link or clip
  image?: string; // drop a 1600×1000 screenshot into /public/builds/ and reference it here
  status?: string;
};

export const builds: Build[] = [
  { title: 'BY1 Batcar', what: 'Vehicle-combat game: drive, then switch to turret mode.', stack: 'Babylon.js · Mixamo · Meshy', href: '#', status: 'In progress' },
  { title: 'SKYFLAP', what: '3D airport intelligence; picked up by the official Three.js account.', stack: 'Three.js', href: '#' },
  { title: 'Batcave', what: 'A short film and a fully lit cave scene, built from scratch.', stack: 'Three.js', href: '#' },
  { title: 'Lanterns', what: 'Orthographic diorama told as a story, one posed beat at a time.', stack: 'Three.js · rigged character', href: '#', status: 'In progress' },
  { title: 'RONIN', what: 'Orchestration workspace for running AI agents without modes.', stack: 'React · micro-frontends', href: 'https://roninos.app', status: 'Alpha' },
  { title: '1 Element a Day', what: 'Fifteen UI elements, each built, annotated and shipped in a day.', stack: 'React · vermilion system', href: '#' },
];

export const earlier = ['PlotSync', 'Exiro AI', 'UDIS', 'Still World'];

// "Tools of the trade" on the home page. Only list what you actually use; interviewers ask.
export const tools: { group: string; items: string[] }[] = [
  { group: 'Design', items: ['Figma (components, variants, prototyping)', 'Figma Make', 'Blender'] },
  { group: 'AI', items: ['Claude', 'GPT', 'Cursor', 'v0'] },
  { group: 'Prototyping in code', items: ['React', 'Tailwind', 'Vercel'] },
  { group: 'Research', items: ['User interviews', 'Workflow walkthroughs', 'Prototype tests'] },
  { group: 'Delivery', items: ['Design systems', 'Jira', 'Notion', 'GitHub'] },
];
