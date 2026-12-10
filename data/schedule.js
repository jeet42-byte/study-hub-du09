// Important dates, notices and the weekly class routine.
// `date` is YYYY-MM-DD (or YYYY-MM-DDTHH:MM). Use null while a date is still TBA —
// visitors can set a personal date for TBA items on the Forecast page.
HUB.add(
  'events',
  {
    id: 'rm-quiz-ch3',
    course: 'research-methods',
    type: 'Quiz',
    title: 'Research Methodology quiz — Chapter 3: Qualitative Research Approaches',
    date: '2026-10-31',
    note: 'MCQ + short essay. Slides (Class 4 & 5) + Bachman & Schutt pp. 235–247. FGDs excluded.',
    link: '#/exams/rm-ch3',
  },
  {
    id: 'rm-final',
    course: 'research-methods',
    type: 'Final exam',
    routine: true,
    title: 'Research Methodology (MCCJ 521)',
    date: '2026-12-04T15:00',
    time: '3:00–6:00 pm',
    room: 'Room 704, 6th floor, FSS, DU',
    note: 'Final is marked out of 50 — answer 5 of 7–8 questions, 10 marks each in 3 parts. Read the 10 questions in the Research Methodology bank: one per chapter (1–9) plus a second for Chapter 6.',
    link: '#/exams/rm-final',
  }
);

HUB.add('notices', {
  course: 'research-methods',
  date: null,
  title: 'Quiz syllabus announced',
  body: 'Chapter 3: Qualitative Research Approaches — lecture content from slides (Class 4 and 5) and pages 235 to 247 of Coursebook 3, "Research in Criminology and Criminal Justice" by Bachman & Schutt. No need to go through FGDs for the quiz. Questions: a mix of multiple choice and short essay. Date to be announced; a room is likely to be available towards mid-September.',
});

HUB.add(
  'events',
  {
    id: 'oc-assignment',
    course: 'organized-crime',
    type: 'Assignment',
    title: 'MCCJ 527 group assignment — movie review (soft copy)',
    date: '2026-10-29T23:59',
    note: 'Email the PDF named Group-N to aungkita.criminology@du.ac.bd by 11:59 pm. 2000–2500 words, APA 7, Times New Roman 12, 1.5 spacing.',
    link: '#/assignments/organized-crime',
  },
  {
    id: 'oc-presentation',
    course: 'organized-crime',
    type: 'Presentation',
    title: 'MCCJ 527 group presentation + hard copy',
    date: null,
    tentative: 'Date to be decided',
    note: 'Bring the hard copy on presentation day. Keep it within 10 minutes.',
    link: '#/assignments/organized-crime',
  },
  {
    id: 'oc-final',
    course: 'organized-crime',
    type: 'Final exam',
    routine: true,
    title: 'Organized Crime and Corruption (MCCJ 527)',
    date: '2026-12-12T15:00',
    time: '3:00–6:00 pm',
    room: 'Room 704, 6th floor, FSS, DU',
    note: '50 marks: answer 5 of 7–8 questions, 10 marks each (2–3 parts). Start with the Tier 1 questions.',
    link: '#/exams/oc-final',
  }
);

// 2nd-semester final exam routine — notice of 18 October 2026, Department of Criminology, DU.
HUB.add(
  'events',
  {
    id: 'cyber-final',
    course: 'cyber-crime',
    type: 'Final exam',
    routine: true,
    title: 'Cyber Crime and Security (MCCJ 525)',
    date: '2026-12-05T15:00',
    time: '3:00–6:00 pm',
    room: 'Room 704, 6th floor, FSS, DU',

    note: 'Scenario-based: 8 questions, answer 5, 10 marks each (usually 3 parts). Read the 10 Tier 1 questions of the Cyber Crime bank — they cover all three final decks.',
    link: '#/exams/cyber-final',
  },
  {
    id: 'forensic-final',
    course: 'forensic-science',
    type: 'Final exam',
    routine: true,
    title: 'Forensic Science (MCCJ 526)',
    date: '2026-12-11T15:00',
    time: '3:00–6:00 pm',
    room: 'Room 704, 6th floor, FSS, DU',
    note: 'The teacher gave a NEW 8-question suggestion. Read all 8 questions of the Forensic bank — each has detailed answers with slide pictures and diagrams; the full set is also a PDF.',
    link: '#/exams/forensic-final',
  },
  {
    id: 'comprehensive-final',
    course: 'comprehensive',
    type: 'Final exam',
    routine: true,
    title: 'Comprehensive and Viva Voce (MCCJ 530)',
    date: '2026-12-18T15:00',
    time: '3:00–6:00 pm',
    room: 'Room 704, 6th floor, FSS, DU',
  },
  {
    id: 'viva',
    course: 'comprehensive',
    type: 'Viva',
    title: 'Oral examination (viva)',
    date: '2026-12-19',
    note: 'The notice text gives 19 December for the oral exam, while the routine table lists "Comprehensive and Viva Voce" on 18 December — confirm with the department.',
  }
);

HUB.add('notices', {
  course: 'research-methods',
  date: '2026-11-29',
  title: 'Final: content analysis dropped, multivariate analysis added',
  body: 'Chapter 7 (content analysis) is no longer part of the Research Methodology final, and multivariate analysis was taught in the last class. The exam bank now has 10 questions in chapter order: one for each examinable chapter (1, 2, 3, 4, 5, 6, 8, 9) plus two more from Chapter 6 (the bivariate percentage table and multivariate analysis). Each has a detailed answer with worked tables, calculations and diagrams.',
  link: '#/exams/rm-final/essay',
});

HUB.add('notices', {
  course: 'cyber-crime',
  date: '2026-12-02',
  title: 'Cyber Crime final: the professor\'s final suggestions — 8 questions and a PDF note',
  body: 'The professor gave his final list of 10 points: the forensic process for computer, mobile and cloud; exhibit handling (on/off, isolation, documentation, first responder vs IO); artifacts in FTK/EnCase, case studies and establishing an insider leak; AI for big-data analysis and threat prediction; unlocking locked devices; do\'s and don\'ts for malware, phishing and social engineering; insider-threat prevention; matching statements to criminological theories; local and international collaboration (bank malware, North Korea, crypto); and online gambling laws. The exam bank now has these as 8 questions with 3-part answers mapped to the slides, and a 26-page PDF note with exam-style answers and diagrams is under Resources.',
  link: '#/exams/cyber-final/essay',
});

HUB.add('notices', {
  course: 'comprehensive',
  date: '2026-10-18',
  title: '2nd semester final exam routine published',
  body: 'Professional Masters in Criminology and Criminal Justice, session 2025–26: 2nd semester finals start on 4 December 2026 (3:00–6:00 pm, Room 704, 6th floor, FSS, DU) and the oral exam is on 19 December 2026. Complete the exam form fill-up on time. — Md. Rezaul Karim Shohag, Chairperson, Professional Masters Final Exam Committee 2026.',
});

HUB.add('notices', {
  course: 'organized-crime',
  date: null,
  title: 'Group assignment: movie review + presentation (20 marks)',
  body: 'Part I movie review (10) relating the film to organized crime and corruption concepts — definitions, classification, models and theories; Part II presentation (10). Soft copy due 29 October 2026, 11:59 pm, by email to aungkita.criminology@du.ac.bd, file named Group-N (PDF). Hard copy on presentation day. Max 20% plagiarism and 20% AI-generated text.',
});

HUB.add('notices', {
  course: 'organized-crime',
  date: '2026-12-08',
  title: 'Final syllabus for MCCJ 527 (9 topics)',
  body: '1. UNTOC  2. Gold smuggling  3. PCN (Political-Criminal Nexus)  4. Counterfeiting  5. Drug smuggling  6. Arms trafficking  7. Human trafficking  8. Corruption  9. White-collar crime. All decks are on the Resources page, including the new OC-7 PCN, OC-9 Corruption and the UNTOC legal document.',
});

HUB.add('notices', {
  course: 'forensic-science',
  date: '2026-12-10',
  title: 'NEW final suggestion for Forensic Science (8 questions) — replaces the earlier set',
  body: '1. DNA and DNA profile, structure of DNA (with picture); types of biological evidence and packaging; paternity test from a chart. 2. Alcohol: definition and sources; types of drugs; effects on the brain, liver, heart and kidneys. 3. What forensic science is and its importance; types of crime-scene evidence; forensic labs in Bangladesh; short brief on the DNA lab. 4. Chain of custody and its importance; its 10 steps; patterns of crime-scene photography. 5. Digital evidence and its seizing procedure; digital forensics, its types and software; phases and mobile forensic examination in the lab. 6. Fingerprint and its unique characteristics; types and lifting from a white surface; activities and importance of AFIS. 7. Questioned documents and their types; individual handwriting characteristics and objectives; examination equipment and forensic analysis of forged handwriting. 8. Counterfeit currency and its four key elements; security features of genuine notes; six steps of banknote production. The Exams page and the PDF now follow this new set, with detailed answers, slide pictures and diagrams.',
});

HUB.add('notices', {
  course: 'forensic-science',
  date: '2026-10-25',
  title: 'Forensic Science written assignment (20 marks)',
  body: 'Individual 3,000-word assignment on the topic allotted to your roll (A: crime scene management; B: forensic science and forensic labs in Bangladesh; C: drugs, drug abuse and combating it). Times New Roman 12, 1.5 spacing, APA 7. Hard copy only, due 7 November 2026. Course teacher: Ms. Shampa Yeasmin.',
});

// Weekly routine, e.g. { course: 'research-methods', day: 'Sunday', start: '10:00', end: '11:30', room: '' }
HUB.add('classes');

// Coursework deadlines (shared in class, October 2026).
HUB.add(
  'events',
  {
    id: 'cyber-assignment',
    course: 'cyber-crime',
    type: 'Assignment',
    title: 'Cyber Crime assignment — security features of online platforms',
    date: '2026-10-25T23:59',
    note: 'Individual, 10 marks. PDF named Roll-Name, uploaded to the drive folder "MCCJ 525 - Cybercrime Assignments".',
    link: '#/assignments/cyber-crime',
  },
  {
    id: 'forensic-deadline',
    course: 'forensic-science',
    type: 'Assignment',
    title: 'Forensic Science assignment — hard copy (Topic A/B/C by roll)',
    date: '2026-11-07',
    note: 'Individual, 20 marks, 3,000 words, APA 7. Hard copy only — no email or messaging-app copies.',
    link: '#/assignments/forensic-science',
  },
  {
    id: 'rm-assignment',
    course: 'research-methods',
    type: 'Assignment',
    title: 'Research Methodology — assignment submission (10–14 Nov)',
    date: '2026-11-14',
    windowStart: '2026-11-10',
    note: 'Submission window opens 10 November; the countdown runs to the last day, 14 November.',
    link: '#/assignments/research-methods',
  }
);
