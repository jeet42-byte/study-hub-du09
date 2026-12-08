// One entry per course. `id` is used by quizzes, resources, assignments and events.
HUB.add('courses', {
  id: 'research-methods',
  code: 'MCCJ 521',
  title: 'Research Methodology',
  subtitle: 'MCCJ 521',
  short: 'RM',
  textbook:
    'Bachman, R., & Schutt, R. K. — The Practice of Research in Criminology and Criminal Justice (Coursebook 3)',
  color: '#2f6fde',
});

HUB.add('courses', {
  id: 'organized-crime',
  code: 'MCCJ 527',
  title: 'Organized Crime and Corruption',
  subtitle: 'MCCJ 527',
  short: 'OC',
  textbook: 'Final syllabus (8 Dec 2026): UNTOC, Gold smuggling, PCN, Counterfeiting, Drug smuggling, Arms trafficking, Human trafficking, Corruption, White-collar crime. Decks: OC-4, OC-5, Smuggling (Arms & Gold), OC-7 PCN, OC-8 Counterfeiting, OC-9 Corruption, UNTOC legal document, Crime Typologies Part 2 (white-collar).',
  color: '#b0452c',
});

// Other 2nd-semester courses (Professional Masters in Criminology and Criminal Justice, 2025–26).
// Add quizzes, resources and assignments for them the same way as above.
HUB.add(
  'courses',
  { id: 'cyber-crime', code: 'MCCJ 525', title: 'Cyber Crime and Security', subtitle: 'MCCJ 525', short: 'Cyber', color: '#6a4bc4' },
  { id: 'forensic-science', code: 'MCCJ 526', title: 'Forensic Science', subtitle: 'MCCJ 526', short: 'Forensic', color: '#1a8a6a' },
  { id: 'comprehensive', code: 'MCCJ 530', title: 'Comprehensive and Viva Voce', subtitle: 'MCCJ 530', short: 'Comp.', color: '#8a6a1a' }
);
