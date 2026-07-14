import { ArenaKey, ArenaConfig, QueueItem } from '../models/arena.models';

export const ARENA_DATA: Record<ArenaKey, ArenaConfig> = {
  tech: {
    label: 'Tech Arena', tagLabel: 'Tech Stack', xpLabel: 'Projects', statLabel: 'GitHub',
    battles: [
      {
        a: { n: 'Jordan Kim', s: 'Mizzou · CS Junior · 2026', elo: 1420, tags: ['React', 'Python', 'Node.js', 'AWS', 'ML'],
          xp: [{ n: 'StudySync AI', d: 'AI study scheduler — 800+ users', b: 'LIVE' }, { n: 'CampusEats', d: 'Food delivery app — App Store', b: 'SHIPPED' }],
          stats: ['847', '23', '142'], sl: ['Commits', 'Repos', 'Stars'] },
        b: { n: 'Maya Rodriguez', s: 'CAPS Alumni · 2025', elo: 1385, tags: ['Swift', 'Figma', 'Flutter', 'Firebase', 'UI/UX'],
          xp: [{ n: 'MindMap', d: 'Mental health iOS app — 2K downloads', b: 'LIVE' }, { n: 'HackSTL 2024', d: 'AR accessibility nav — 1st place', b: 'WINNER' }],
          stats: ['612', '18', '89'], sl: ['Commits', 'Repos', 'Stars'] },
        r: '#2,847', v: 142,
      },
      {
        a: { n: 'Alex Chen', s: 'NYU · CS Senior · 2025', elo: 1510, tags: ['TypeScript', 'Rust', 'Docker', 'GraphQL'],
          xp: [{ n: 'OpenRoute', d: 'OSS routing lib — 4K stars', b: 'OSS' }, { n: 'DevOps Toolkit', d: 'CLI tools — 800 weekly dl', b: 'LIVE' }],
          stats: ['1204', '31', '412'], sl: ['Commits', 'Repos', 'Stars'] },
        b: { n: 'Priya Nair', s: 'MIT · EECS Junior · 2026', elo: 1488, tags: ['PyTorch', 'C++', 'CUDA', 'Python'],
          xp: [{ n: 'NeuroSight', d: 'Brain tumor ML — 94% accuracy', b: 'RESEARCH' }, { n: 'AI Tutor', d: 'Adaptive learning — YC finalist', b: 'YC' }],
          stats: ['934', '24', '267'], sl: ['Commits', 'Repos', 'Stars'] },
        r: '#2,848', v: 98,
      },
      {
        a: { n: 'Sam Okafor', s: 'UCLA · Cognitive Sci · 2026', elo: 1401, tags: ['React Native', 'Expo', 'Supabase', 'Tailwind'],
          xp: [{ n: 'RecallAI', d: 'GPT-4 spaced repetition — 1.2K users', b: 'LIVE' }, { n: 'Dorm Deals', d: 'Campus marketplace — App Store', b: 'SHIPPED' }],
          stats: ['743', '20', '189'], sl: ['Commits', 'Repos', 'Stars'] },
        b: { n: 'Lily Zhang', s: 'Carnegie Mellon · HCI · 2025', elo: 1398, tags: ['Figma', 'Svelte', 'D3.js', 'Framer'],
          xp: [{ n: 'DataStory', d: 'No-code data viz — PH #3', b: 'PH #3' }, { n: 'Motify', d: 'Animation system — 600 dl', b: 'OSS' }],
          stats: ['511', '17', '234'], sl: ['Commits', 'Repos', 'Stars'] },
        r: '#2,849', v: 57,
      },
    ],
  },
  business: {
    label: 'Business Arena', tagLabel: 'Expertise', xpLabel: 'Experience', statLabel: 'Impact',
    battles: [
      {
        a: { n: 'Marcus Webb', s: 'Wharton · Finance Jr · 2026', elo: 1455, tags: ['Fin. Modeling', 'Excel', 'Valuation', 'M&A'],
          xp: [{ n: 'Venture Analyst — Sequoia Scout', d: 'Sourced 3 deals, 1 closed at $2M seed', b: 'INTERN' }, { n: 'Webb Capital Blog', d: 'Finance newsletter — 4,200 subscribers', b: 'LIVE' }],
          stats: ['4.2K', '3', '$2M'], sl: ['Subs', 'Deals', 'Deal Size'] },
        b: { n: 'Aisha Patel', s: 'Stern NYU · Marketing Sr · 2025', elo: 1428, tags: ['Brand Strategy', 'SEO', 'Copywriting', 'Analytics'],
          xp: [{ n: 'Marketing Lead — Student Gov', d: 'Grew following 340% in one semester', b: 'LEAD' }, { n: 'Rethread', d: 'Thrift marketplace startup — $8K rev', b: 'FOUNDED' }],
          stats: ['12K', '340%', '$8K'], sl: ['Followers', 'Growth', 'Revenue'] },
        r: '#1,204', v: 89,
      },
      {
        a: { n: 'Caleb Torres', s: 'UT Austin · Entrepreneur · 2026', elo: 1380, tags: ['Startup Strategy', 'Pitching', 'CRM', 'Notion'],
          xp: [{ n: 'Founder — SnapShelf', d: 'Inventory app — 50 paying customers', b: 'FOUNDED' }, { n: '1st — McCombs Case Comp', d: 'Led 4-person team, $500 prize', b: 'WINNER' }],
          stats: ['50', '$500', '4'], sl: ['Customers', 'Prize', 'Team'] },
        b: { n: 'Diana Lee', s: 'Ross Michigan · Strategy · 2025', elo: 1362, tags: ['Consulting', 'PowerPoint', 'Data Analysis', 'Leadership'],
          xp: [{ n: 'Summer Analyst — Deloitte', d: 'Built 3 client decks for F500', b: 'INTERN' }, { n: 'Global Case Challenge', d: 'Top 10 finalist of 200 teams', b: 'TOP 10' }],
          stats: ['200', '3', 'Top 10'], sl: ['Teams', 'Decks', 'Finish'] },
        r: '#1,205', v: 114,
      },
    ],
  },
  arts: {
    label: 'Arts Arena', tagLabel: 'Disciplines', xpLabel: 'Work & Shows', statLabel: 'Reach',
    battles: [
      {
        a: { n: 'Zoe Marshall', s: 'RISD · Illustration · 2026', elo: 1392, tags: ['Illustration', 'Procreate', 'Branding', 'Motion'],
          xp: [{ n: 'Art Director — Campus Mag', d: 'Rebrand for 5K-reader publication', b: 'LEAD' }, { n: 'Freelance Clients', d: 'Nike, local agencies — $6K earned', b: 'FREELANCE' }],
          stats: ['18K', '$6K', '12'], sl: ['IG', 'Earned', 'Clients'] },
        b: { n: 'Remi Santos', s: 'NYU Tisch · Film · 2025', elo: 1371, tags: ['Cinematography', 'Premiere Pro', 'Color Grading'],
          xp: [{ n: "Short Film — 'Threshold'", d: 'Sundance Next Wave selection, 2024', b: 'SELECTED' }, { n: 'Video Lead — Athletics', d: '40+ recap videos this season', b: 'LIVE' }],
          stats: ['40+', '1', '22K'], sl: ['Videos', 'Festival', 'Views'] },
        r: '#874', v: 203,
      },
      {
        a: { n: 'Lena Kowalski', s: 'SVA · Graphic Design · 2026', elo: 1445, tags: ['Figma', 'Brand Identity', 'Print', 'Adobe CC'],
          xp: [{ n: 'Brand Designer — Oatly Intern', d: '3 product packaging launches', b: 'INTERN' }, { n: 'AIGA Student Show', d: 'Gold award — best brand system', b: 'AWARD' }],
          stats: ['3', 'Gold', '28K'], sl: ['Launches', 'Award', 'Views'] },
        b: { n: 'Taj Williams', s: 'Berklee · Music Production · 2025', elo: 1419, tags: ['Ableton', 'Sound Design', 'Mixing', 'Logic Pro'],
          xp: [{ n: "Original EP — 'Meridian'", d: 'Self-released — 80K Spotify streams', b: 'RELEASED' }, { n: 'Composer — Student Films', d: 'Scored 7 films at campus festivals', b: 'LIVE' }],
          stats: ['80K', '7', '4.8'], sl: ['Streams', 'Scored', 'Rating'] },
        r: '#875', v: 67,
      },
    ],
  },
  social: {
    label: 'Social Sciences Arena', tagLabel: 'Focus Areas', xpLabel: 'Research & Leadership', statLabel: 'Contributions',
    battles: [
      {
        a: { n: 'Naomi Clarke', s: 'Georgetown · Poli Sci · 2026', elo: 1340, tags: ['Policy Research', 'Public Speaking', 'Journalism'],
          xp: [{ n: 'Policy Intern — Sen. Office', d: 'Drafted 2 briefs on housing policy', b: 'INTERN' }, { n: 'Staff Writer — The Hoya', d: '14 articles, 3 front page', b: 'PUBLISHED' }],
          stats: ['14', '3', '2'], sl: ['Articles', 'Front Pg', 'Briefs'] },
        b: { n: 'Elijah Moore', s: 'Howard · Sociology · 2025', elo: 1318, tags: ['Community Organizing', 'Public Health', 'Advocacy'],
          xp: [{ n: 'Founder — Howard Mutual Aid', d: 'Distributed $14K to 300+ students', b: 'FOUNDED' }, { n: 'Research Asst — Urban Inst.', d: 'Co-authored DC housing disparity report', b: 'CO-AUTHOR' }],
          stats: ['300+', '$14K', '1'], sl: ['Helped', 'Distributed', 'Pub.'] },
        r: '#631', v: 77,
      },
    ],
  },
  healthcare: {
    label: 'Healthcare Arena', tagLabel: 'Clinical Skills', xpLabel: 'Clinical & Research', statLabel: 'Hours & Impact',
    battles: [
      {
        a: { n: 'Sofia Reyes', s: 'UMich · Pre-Med · 2026', elo: 1408, tags: ['Patient Care', 'EMR Systems', 'CPR/BLS'],
          xp: [{ n: 'Clinical Volunteer — UMich Health', d: '500+ hours across 3 departments', b: '500 HRS' }, { n: 'Research — Cardiology Lab', d: 'Co-authored abstract accepted at AHA', b: 'PUBLISHED' }],
          stats: ['500+', '3.9', '1'], sl: ['Hours', 'GPA', 'Pub.'] },
        b: { n: 'James Obi', s: 'Johns Hopkins · Nursing · 2025', elo: 1381, tags: ['Patient Assessment', 'IV Therapy', 'HIPAA'],
          xp: [{ n: 'Extern — Hopkins ICU', d: '400 hours hands-on care, commended', b: '400 HRS' }, { n: 'Health Equity Club Lead', d: 'Organized 3 free health screenings', b: 'LEAD' }],
          stats: ['400+', '3', '98%'], sl: ['Hours', 'Screens', 'NCLEX'] },
        r: '#519', v: 133,
      },
      {
        a: { n: 'Priya Sharma', s: 'Emory · Public Health · 2026', elo: 1355, tags: ['Epidemiology', 'SAS', 'Biostatistics'],
          xp: [{ n: 'CDC Data Intern', d: 'Analyzed flu surveillance for 3 regions', b: 'INTERN' }, { n: 'Global Health Trip — Kenya', d: 'Maternal health initiative', b: 'FIELD' }],
          stats: ['3', '1', '200+'], sl: ['Regions', 'Field', 'Surveys'] },
        b: { n: 'Marcus Hill', s: 'Vanderbilt · PT Pre-Program · 2025', elo: 1332, tags: ['Anatomy', 'Kinesiology', 'Rehab'],
          xp: [{ n: 'PT Observation — Sports Med', d: '300 hours ortho & sports rehab', b: '300 HRS' }, { n: 'Athlete Peer Mentor', d: 'Designed 12 individualized plans', b: 'LEAD' }],
          stats: ['300+', '12', '3.8'], sl: ['Hours', 'Plans', 'GPA'] },
        r: '#520', v: 91,
      },
    ],
  },
};

export const QUEUE_DATA: Record<ArenaKey, QueueItem[]> = {
  tech: [
    { vs: 'Alex Chen vs Priya Nair',   s: 'NYU · MIT',       elo: '1510 / 1488', t: '4:12' },
    { vs: 'Sam Okafor vs Lily Zhang',  s: 'UCLA · CMU',      elo: '1401 / 1398', t: '3:07' },
    { vs: 'Marcus Webb vs Diana Lee',  s: 'Cross-arena',     elo: '1455 / 1362', t: '1:55' },
  ],
  business: [
    { vs: 'Caleb Torres vs Diana Lee', s: 'UT Austin · Michigan', elo: '1380 / 1362', t: '0:58' },
    { vs: 'Raj Gupta vs Mia Chen',     s: 'Booth · Haas',        elo: '1501 / 1489', t: '4:30' },
    { vs: 'Marcus Webb vs Aisha Patel',s: 'Wharton · Stern',     elo: '1455 / 1428', t: '2:44' },
  ],
  arts: [
    { vs: 'Lena Kowalski vs Taj Williams', s: 'SVA · Berklee',  elo: '1445 / 1419', t: '1:44' },
    { vs: 'Nia Brooks vs Kai Park',        s: 'CalArts · Pratt', elo: '1360 / 1344', t: '5:02' },
    { vs: 'Zoe Marshall vs Remi Santos',   s: 'RISD · NYU',     elo: '1392 / 1371', t: '3:18' },
  ],
  social: [
    { vs: 'Yara Hassan vs Leo Kim',     s: 'Columbia · UChicago', elo: '1410 / 1388', t: '3:45' },
    { vs: 'Amara Diallo vs Grace Tran', s: 'Yale · Princeton',   elo: '1290 / 1305', t: '1:20' },
    { vs: 'Naomi Clarke vs Elijah Moore', s: 'Georgetown · Howard', elo: '1340 / 1318', t: '2:10' },
  ],
  healthcare: [
    { vs: 'Priya Sharma vs Marcus Hill', s: 'Emory · Vanderbilt', elo: '1355 / 1332', t: '4:15' },
    { vs: 'Ana Flores vs David Park',    s: 'UCSF · Penn',        elo: '1430 / 1421', t: '0:47' },
    { vs: 'Sofia Reyes vs James Obi',    s: 'UMich · Hopkins',    elo: '1408 / 1381', t: '2:50' },
  ],
};
