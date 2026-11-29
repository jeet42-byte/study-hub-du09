// Cyber Crime and Security (MCCJ 525) — end-term scenario question bank.
// Questions 1–8 answer the eight question concepts the teacher announced in class (4 technical +
// 4 non-technical questions on the paper). Questions 9–13 come from the two newest decks
// ("Cybercrime and Criminological Theory"; "Cyber Laws and Strategies of BD"); 14–21 are earlier deck questions.
HUB.add('quizzes', {
 "id": "cyber-final",
 "course": "cyber-crime",
 "title": "End-term — Cyber Crime and Security",
 "scope": "Final: the three final-term decks (digital forensics, AI in criminal investigation, government data protection) plus the two newest decks (Cybercrime and Criminological Theory; Cyber Laws and Strategies of Bangladesh). Scenario-based: 8 questions, 4 technical and 4 non-technical, answer 5, 10 marks each. Questions 1–8 answer the teacher's eight question concepts.",
 "format": "Scenario-based questions with answers",
 "notes": "resources/cyber-crime/cyber-final-notes.html",
 "factors": {
  "S": "1 = a full section of a final-term deck (digital forensics, AI in investigation, or government data protection), or a topic repeated across decks; 0.75 = a short final-deck section; 0.5 = a closing list.",
  "D": "1 = formal definition or list on the slides; 0.5 = described only.",
  "E": "1 = converts naturally into a real-world incident scenario (the exam format); 0.5 = needs a stretch.",
  "F": "How cleanly it splits into 2–3 scenario parts (define → apply → recommend)."
 },
 "probabilityNote": "Questions 1–8 come straight from the question concepts the teacher announced, so they score highest. Questions 9–13 cover the two newest decks (criminology theory, cyber law and strategy), which the concepts draw on. Questions 14–21 are the earlier deck questions, kept as a safety net.",
 "planMethod": [
  "<b>Start from the teacher's eight concepts</b>: questions 1–8 each answer one concept, in the teacher's order (insider leak; tools and deleted data; the whole investigation with MAC and IMEI; criminological theory and offender psychology; gambling/pornography law with the investigation; the cross-border IO; the AI-driven attack; the mid-term).",
  "<b>Structure answers on the slides</b>: the theory answers follow the 'Cybercrime and Criminological Theory' deck (routine activity and VIVA, rational choice, social learning and differential association, space transition, labeling, SCP, trait theories); the law answers follow the 'Cyber Laws and Strategies of BD' deck (Cyber Security Act 2026, Gambling Prevention Act 2026, Pornography Control Act 2012, PDPA 2026, Telecom Amendment 2026, treaties, Interpol).",
  "<b>Fill the gaps</b>: questions 9–13 cover new-deck sections no concept names directly (cyber laws and their criticism; national and international strategy; TFSV; space transition with routine activity; labeling with SCP).",
  "<b>Keep a safety net</b>: questions 14–21 are earlier deck questions (chain of custody, mobile, imaging, raids, cloud, email, government data).",
  "<b>Split by type</b>: technical = 1, 2, 3, 7; non-technical = 4, 5, 6, 9–13; question 8 mixes both."
 ],
 "answerTips": [
  "<b>Three parts, three blocks</b>: label (a), (b), (c); a 3-mark part ≈ one solid paragraph or a short table, a 4-mark part ≈ a numbered list with explanation and a diagram.",
  "<b>Draw one diagram per question</b>: a flow, a triangle (routine activity, fraud triangle, CIA), a timeline or a table. The diagrams on this page are designed to be copied quickly.",
  "<b>Technical answers</b> name the device, the tool and the identifier (write blocker, FTK Imager, SHA-256, IMEI, MAC).",
  "<b>Non-technical answers</b> name the theory and its author (Cohen & Felson, 1979; Jaishankar, 2008), the law and year (Gambling Prevention Act 2026), or the organisation and channel (Interpol NCB Dhaka, MLA, BFIU → Egmont).",
  "<b>Law questions: focus on the investigation</b>, as the teacher said. Cite the laws in one table, then spend most of the marks on the IO's steps.",
  "<b>End with a one-line conclusion</b> (the green 'Write this line' boxes) that ties back to admissibility, rights or prevention."
 ],
 "topics": [
  {
   "id": "t-insider",
   "group": "Teacher's question concepts (announced in class)",
   "name": "Insider stealing or leaking data: analyse and investigate",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 1 of the teacher's list and a mid-term topic; also space transition proposition 5 on the new deck."
  },
  {
   "id": "t-tools",
   "group": "Teacher's question concepts (announced in class)",
   "name": "Forensic tools, where to collect evidence, restoring deleted data and from which devices",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 2 of the teacher's list."
  },
  {
   "id": "t-process",
   "group": "Teacher's question concepts (announced in class)",
   "name": "The whole forensic investigation: evidence sources, deleted data, MAC address and IMEI",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 3 of the teacher's list."
  },
  {
   "id": "t-theory",
   "group": "Teacher's question concepts (announced in class)",
   "name": "Criminological theories applied to an online scam; psychology of the offender",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 4; the new 'Cybercrime and Criminological Theory' deck (129 slides) covers it in depth."
  },
  {
   "id": "t-law",
   "group": "Teacher's question concepts (announced in class)",
   "name": "Investigating and prosecuting online gambling or pornography under Bangladesh law",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 5 (focus on investigation); the new cyber law deck covers the Gambling Prevention Act 2026 and the Pornography Control Act 2012."
  },
  {
   "id": "t-crossborder",
   "group": "Teacher's question concepts (announced in class)",
   "name": "IO in a Bangladesh-and-abroad case: organisations and investigation",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 6; the law deck adds Interpol platforms, treaties and forums."
  },
  {
   "id": "t-aiattack",
   "group": "Teacher's question concepts (announced in class)",
   "name": "Measures after an AI-driven attack; AI in cybercrime investigation",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Concept 7; AI deck plus the NIST cycle from the government deck."
  },
  {
   "id": "t-midterm",
   "group": "Teacher's question concepts (announced in class)",
   "name": "Mid-term questions: phishing, ransomware, SQL injection, CIA, defence in depth",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 0.9,
   "why": "Concept 8: revise the mid-term questions."
  },
  {
   "id": "n-laws",
   "group": "New decks: criminology theory and cyber law",
   "name": "Cyber laws of Bangladesh: CSA 2026, PDPA 2026, Telecom (Amendment) Act 2026, criticisms",
   "S": 0.9,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "A full section of the new 'Cyber Laws and Strategies of BD' deck."
  },
  {
   "id": "n-strategy",
   "group": "New decks: criminology theory and cyber law",
   "name": "Anti-cybercrime strategies: national strategy, ICT Roadmap, treaties, Interpol, collaboration",
   "S": 0.9,
   "D": 1,
   "E": 1,
   "F": 0.9,
   "why": "Second half of the cyber law deck."
  },
  {
   "id": "n-tfsv",
   "group": "New decks: criminology theory and cyber law",
   "name": "Technology-facilitated sexual violence: dimensions, impacts, prevention",
   "S": 0.85,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "A full section of the criminology deck with a prevalence table."
  },
  {
   "id": "n-stt",
   "group": "New decks: criminology theory and cyber law",
   "name": "Space transition theory (7 propositions) and routine activity theory in cyberspace",
   "S": 0.9,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Two full sections of the criminology deck."
  },
  {
   "id": "n-label",
   "group": "New decks: criminology theory and cyber law",
   "name": "Labeling theory and situational crime prevention",
   "S": 0.8,
   "D": 1,
   "E": 1,
   "F": 0.9,
   "why": "Two sections of the criminology deck."
  },
  {
   "id": "f-basics",
   "group": "Final: Digital forensics",
   "name": "Digital forensics: meaning, process, challenges",
   "S": 1,
   "D": 1,
   "E": 0.5,
   "F": 1,
   "why": "Opening section of the final deck: definition, importance, six-step process, challenges, applications."
  },
  {
   "id": "f-evidence",
   "group": "Final: Digital forensics",
   "name": "Digital evidence: types, characteristics, sources",
   "S": 1,
   "D": 1,
   "E": 0.5,
   "F": 1,
   "why": "Defined twice in the deck, with lists of types, four characteristics and six sources."
  },
  {
   "id": "f-legal",
   "group": "Final: Digital forensics",
   "name": "Chain of custody, legal & ethical principles",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Repeated in almost every section (scene, cloud, IoT, reporting); every scenario can ask \"how do you keep it admissible?\"."
  },
  {
   "id": "f-scene",
   "group": "Final: Digital forensics",
   "name": "First responder & securing the digital crime scene",
   "S": 1,
   "D": 0.5,
   "E": 1,
   "F": 1,
   "why": "Long practical section with a case study (VPN auto-connect → remote wipe) — perfect scenario material."
  },
  {
   "id": "f-imaging",
   "group": "Final: Digital forensics",
   "name": "Disk imaging, write blockers, hashing, live vs static",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Core technique slides; \"how do you prove the copy is identical?\" is a classic exam ask."
  },
  {
   "id": "f-analysis",
   "group": "Final: Digital forensics",
   "name": "Analysis: file system, data carving, memory, timeline, reporting",
   "S": 1,
   "D": 0.5,
   "E": 1,
   "F": 0.8,
   "why": "Several method slides plus a case study (executive leaking files)."
  },
  {
   "id": "f-tools",
   "group": "Final: Digital forensics",
   "name": "Forensic tools: categories, validation, limitations",
   "S": 1,
   "D": 0.5,
   "E": 0.5,
   "F": 0.6,
   "why": "Tool lists are easy MCQ facts but weaker as scenario questions."
  },
  {
   "id": "f-mobile",
   "group": "Final: Digital forensics",
   "name": "Mobile forensics",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Full section: definition, objectives, challenges, four types, process, seizure, acquisition, tools, isolation."
  },
  {
   "id": "f-cloud",
   "group": "Final: Digital forensics",
   "name": "Cloud forensics",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Definitions, service/deployment models, five challenges, legal issues, process and tools."
  },
  {
   "id": "f-iot",
   "group": "Final: Digital forensics",
   "name": "IoT & surveillance-device forensics",
   "S": 0.75,
   "D": 1,
   "E": 1,
   "F": 0.8,
   "why": "Shorter section, but CCTV/smart-device evidence makes a natural scenario."
  },
  {
   "id": "f-email",
   "group": "Final: Digital forensics",
   "name": "Email & social media forensics",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Last full section; Facebook/WhatsApp/email evidence is central to cybercrime cases in Bangladesh."
  },
  {
   "id": "f-trends",
   "group": "Final: Digital forensics",
   "name": "Best practices, forensic readiness & emerging technologies",
   "S": 0.75,
   "D": 0.5,
   "E": 0.5,
   "F": 0.6,
   "why": "Best-practice, emerging-technology and future-trend slides at the end of the cloud/IoT section — mostly lists."
  },
  {
   "id": "f-isolation",
   "group": "Final: Digital forensics",
   "name": "Mobile seizure: network isolation, device ID, battery",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 0.8,
   "why": "Detailed slides with eight isolation methods, device identifiers (IMEI, ICCID) and battery rules — very scenario-friendly."
  },
  {
   "id": "f-artifacts",
   "group": "Final: Digital forensics",
   "name": "Forensic artifacts: registry, USB, email & browser",
   "S": 0.75,
   "D": 0.5,
   "E": 1,
   "F": 0.8,
   "why": "Registry/USB/MAC slides (EnCase screenshots) and email/browser artifact slide; good \"prove what the user did\" scenarios."
  },
  {
   "id": "f-reporting",
   "group": "Final: Digital forensics",
   "name": "Reporting, documentation & testifying",
   "S": 0.75,
   "D": 0.5,
   "E": 1,
   "F": 1,
   "why": "Reporting slide plus best practices and tool limitations — the defence lawyer's line of attack."
  },
  {
   "id": "f-crossborder",
   "group": "Final: Digital forensics",
   "name": "Cross-border evidence: jurisdiction, privacy, MLAT",
   "S": 0.75,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Legal and ethical slides in the cloud/IoT section; most Bangladeshi cases need data held abroad."
  },
  {
   "id": "f-antiforensics",
   "group": "Final: Digital forensics",
   "name": "Challenges: encryption, anti-forensics, volume",
   "S": 0.75,
   "D": 1,
   "E": 1,
   "F": 0.8,
   "why": "Challenge lists appear in three sections (general, mobile, cloud/IoT)."
  },
  {
   "id": "a-digital",
   "group": "Final: AI in criminal investigation",
   "name": "AI in digital investigation: applications, process, human role",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Core of the AI deck: nine applications (evidence analysis, anomaly and fraud detection, attribution, triage…), the AI-assisted process and the principle \"AI finds patterns; investigators establish facts\"."
  },
  {
   "id": "a-risks",
   "group": "Final: AI in criminal investigation",
   "name": "AI limits & risks: bias, black box, deepfakes, admissibility",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Three slides (limitations, challenges and risks, ethical and admissibility hurdles) — a natural \"what could go wrong?\" part in any AI question."
  },
  {
   "id": "a-evolution",
   "group": "Final: AI in criminal investigation",
   "name": "Evolution of forensics, data volume crisis, ML/DL/NLP",
   "S": 0.75,
   "D": 1,
   "E": 0.5,
   "F": 0.8,
   "why": "History from 1980s file recovery to today's petabyte cases explains why AI became necessary; ML, DL and NLP are defined on the slides."
  },
  {
   "id": "a-scene",
   "group": "Final: AI in criminal investigation",
   "name": "AI at the crime scene: CCTV, drones, 3D/VR, simulation",
   "S": 0.75,
   "D": 1,
   "E": 1,
   "F": 0.8,
   "why": "Eight crime-scene applications with figures (CLAHE, object tracking, 3D reconstruction, VR) — strong scenario material."
  },
  {
   "id": "g-importance",
   "group": "Final: Government cybersecurity & data protection",
   "name": "Why public-sector cybersecurity matters & impacts of attacks",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Repeated three times in the deck (four cards, six-point list, diagram) plus six impacts — the opening part of any government scenario."
  },
  {
   "id": "g-threats",
   "group": "Final: Government cybersecurity & data protection",
   "name": "Threats to government: phishing, ransomware, APT, insider, DDoS, zero-day",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Shown twice (text slide and target diagram, which adds supply-chain attacks); classifying the threat is the first step of a scenario answer."
  },
  {
   "id": "g-nist",
   "group": "Final: Government cybersecurity & data protection",
   "name": "NIST cycle, prevention measures & the role of employees",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Identify → Protect → Detect → Respond → Recover, plus four overlapping prevention slides and five employee duties — the \"how should they respond?\" part."
  },
  {
   "id": "g-privacy",
   "group": "Final: Government cybersecurity & data protection",
   "name": "Citizen data protection by design, governance & public trust",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Data minimisation, access control, encryption, privacy by design, five governance measures and four trust pillars; overlaps with privacy law in the forensics deck."
  },
  {
   "id": "g-future",
   "group": "Final: Government cybersecurity & data protection",
   "name": "Future of e-government security: AI, blockchain, cloud, Zero Trust",
   "S": 0.5,
   "D": 0.5,
   "E": 0.5,
   "F": 0.6,
   "why": "Closing list of the deck; mostly useful as a final recommendation line."
  }
 ],
 "mcq": [],
 "essays": [
  {
   "id": "q-insider",
   "rank": 1,
   "t": "t-insider",
   "covers": [
    "t-insider",
    "f-evidence",
    "f-legal"
   ],
   "marks": 10,
   "q": "An insider steals or leaks confidential data: how do you analyse and investigate it? (technical)",
   "scenario": "An IT officer at a private bank in Motijheel is suspected of copying customer account data and passing it to an outside fraud gang, which then empties customers' bKash and bank accounts. Management calls you in as the cyber investigator.",
   "parts": [
    {
     "marks": 3,
     "q": "What is an insider threat? What types are there, why do insiders offend, and how would you detect and confirm the leak?",
     "points": [
      "Misuse of legitimate access by an employee, contractor or partner",
      "Malicious, negligent and compromised insiders",
      "Fraud triangle: pressure, opportunity, rationalisation",
      "Technical signs (DLP, SIEM/UEBA, USB, night logins) and human signs",
      "Confirm covertly with legal and HR authority"
     ],
     "model": "An **insider threat** is the misuse of **legitimate access** by an employee, contractor or business partner to harm the organisation: stealing data, leaking secrets, fraud or sabotage. It is dangerous because the insider is already inside the firewall, knows where valuable data sits, and his activity looks normal. The mid-term slides note that insiders cause far more incidents than outside penetration.\n\n[chart] Share of incidents by source (mid-term slides)\nInsiders | 71 | 71%\nOutside penetration | 25 | 25%\n\n| Type of insider | What they do | Example |\n|---|---|---|\n| **Malicious** | Deliberately steals, sells or sabotages | The IT officer selling customer data to a fraud gang |\n| **Negligent** | Careless: weak password, clicks a phishing link, loses a laptop | A clerk emails a customer list to the wrong address |\n| **Compromised** | His account is taken over by an outsider | An officer's password stolen by phishing and used at night |\n\n[triangle] Why insiders offend: the fraud triangle (Cressey)\nPressure | debt, family need, greed\nOpportunity | admin access, weak checks\nRationalisation | \"the bank underpays me\"\n= FRAUD\n\n### Warning signs\n| Technical signs | Human signs |\n|---|---|\n| DLP alert: customer files sent to personal Gmail, Google Drive or WeTransfer | Sudden money problems or unexplained wealth |\n| SIEM/UEBA alert: logins at night, bulk database exports, access outside his role | Resentment after being passed over or disciplined |\n| A USB storage device plugged in | Unusual contact with outsiders |\n| Logs deleted; wiping tools, VPN or Tor used | Refuses to take leave; resignation pending |\n\n**Confirm quietly:** get legal authority and management/HR approval, involve the legal team, and keep the inquiry **covert**. A suspect who is tipped off can wipe his phone and delete cloud files."
    },
    {
     "marks": 4,
     "q": "Where would you collect evidence, and how would you analyse it to prove that this officer leaked the data?",
     "points": [
      "Preserve server, database and proxy logs first; freeze mailbox and cloud",
      "Image his PC with a write blocker; hash; analyse the copy",
      "Sources: workstation (USBSTOR, LNK), DB audit logs, DLP/proxy, door/CCTV/VPN, phone, money trail",
      "Merge everything into one timeline (log2timeline/Plaso)",
      "Two independent sources must agree; interview him last; chain of custody"
     ],
     "model": "[flow] Insider investigation, step by step\nPreserve logs first → Image his PC (write blocker + hash) → Collect other sources → Build one timeline → Attribute (2 sources agree) → Interview last → Report\n\n| Where | What it proves | How it is collected |\n|---|---|---|\n| **His workstation** | Files opened (LNK files, jump lists); **USB devices** connected, with serial and time (registry USBSTOR); uploads to webmail (browser history) | Write blocker + FTK Imager; analyse in Autopsy or Magnet AXIOM |\n| **Database and server audit logs** | Who ran the bulk query or export, from which account, and when | Export and hash the logs at once, before they rotate |\n| **Email, proxy, DLP, firewall** | The data **leaving**: attachments, uploads, destination sites and IPs | Mail gateway, proxy and DLP records |\n| **Login, VPN, door access, CCTV** | He was present, physically or remotely | Active Directory, VPN and badge logs; CCTV export |\n| **His phone** (with a warrant) | Chats with the gang, photos of screens, payment messages | Faraday bag, then Cellebrite UFED or Oxygen |\n| **Money trail** | Payment from the gang: the **motive** | Bank, bKash or Nagad records by legal request |\n\n[timeline] The timeline you can draw in the exam (times illustrative)\n18:40 | Badge entry to the 2nd floor after office hours (door log)\n18:52 | Bulk export of 12,000 customer records from his account (database audit log)\n!19:05 | USB drive, serial 0A13…, connected to his PC (registry USBSTOR)\n!19:14 | customers.xlsx uploaded to a personal Gmail account (proxy log, browser history)\n19:20 | WhatsApp to an unknown number: \"sent\" (phone extraction)\n21:30 | Tk 2 lakh received in his bKash account (financial records)\n\nThe case is proved when **two independent sources agree** (for example, the door log and the database log). Keep the **chain of custody** for every item, and **interview the suspect last**, when you can confront him with the timeline.\n\n[trap] Don't seize his computer on day one before preserving the server logs and his cloud accounts: logs rotate and accounts can be wiped remotely."
    },
    {
     "marks": 3,
     "q": "What controls would you recommend to prevent another insider leak?",
     "points": [
      "Least privilege (IAM) and PAM",
      "DLP; block USB storage and personal cloud",
      "Logging + SIEM/UEBA monitored by a SOC",
      "People controls: vetting, separation of duties, mandatory leave, offboarding"
     ],
     "model": "[layers] Defence against insiders, from people to data\nPeople controls | background checks, separation of duties, mandatory leave, awareness, quick offboarding\nMonitoring | logging + SIEM/UEBA alerts on night logins and bulk exports, reviewed by a SOC\nAccess control | least privilege (IAM); PAM for admin accounts (checked out, recorded, time-limited)\nData protection | DLP blocks data leaving by email, USB or cloud; encryption\nCustomer data | the asset being protected\n\n| Control | What it stops in this case |\n|---|---|\n| **Least privilege (IAM)** | An IT officer does not need customer balances at all |\n| **PAM** | Admin rights only for a set task and time, with every action recorded |\n| **DLP + USB/cloud blocking** | The export cannot leave by USB or Gmail |\n| **SIEM/UEBA** | A bulk export at 18:52 raises an alert the same evening |\n| **People controls** | Two-person rule for exports; mandatory leave exposes hidden activity |\n\n[key] \"An insider investigation must prove who did what, when, how and to whom, using a timeline built from independent sources, while keeping the chain of custody unbroken.\""
    }
   ]
  },
  {
   "id": "q-tools",
   "rank": 2,
   "t": "t-tools",
   "covers": [
    "t-tools",
    "f-tools",
    "f-imaging",
    "f-analysis"
   ],
   "marks": 10,
   "q": "Digital forensic tools, where to collect evidence, and restoring deleted data from which devices (technical)",
   "scenario": "A suspect in a Facebook-page fraud deleted chats, photos and files before police seized his laptop, Android phone, a USB stick and his home Wi-Fi router in Mirpur.",
   "parts": [
    {
     "marks": 3,
     "q": "Where would you collect evidence in this case?",
     "points": [
      "Laptop/PC, phone, SIM and operator, USB/SD, router",
      "Cloud, email and social media accounts",
      "CCTV/IoT; bank and MFS records",
      "The victim's side: screenshots, payment proof"
     ],
     "model": "Evidence is not only on the suspect's phone. It is spread over every device he touched and every company that served him.\n\n[hub] Evidence map for the case\n= Suspect\nLaptop / PC | documents, browser history, Facebook sessions, USB history, deleted files, RAM\nMobile phone | calls, SMS, WhatsApp/Messenger databases, photos with GPS, deleted messages\nSIM and operator | SIM contacts/SMS; call records, cell towers, IMEI–SIM history, KYC\nUSB stick, SD card | copied files, including deleted ones\nWi-Fi router | which devices (by MAC) connected, when, and their IP addresses\nCloud and social media | Google/iCloud backups, Facebook page admin logs, login IPs\nCCTV and IoT | footage, smart-device logs\nBank, bKash, Nagad | payments from victims and cash-outs\n\nThe **victim's side** matters too: her screenshots, chat history and payment receipts survive even if the suspect deletes everything."
    },
    {
     "marks": 3,
     "q": "Which digital forensic tools would you use, and what does each do?",
     "points": [
      "Imaging: FTK Imager, Guymager + hardware write blocker; hash",
      "Computer analysis: Autopsy/Sleuth Kit, EnCase, FTK, X-Ways, AXIOM",
      "Mobile: Cellebrite UFED, Oxygen, XRY",
      "Memory: Volatility; carving: PhotoRec, Scalpel; network: Wireshark",
      "Use validated tools; record name and version"
     ],
     "model": "| Job | Tools | What it does |\n|---|---|---|\n| **Imaging and hashing** | FTK Imager, Guymager, dd; hardware **write blocker** (e.g. Tableau) | Exact bit-for-bit copy; the write blocker stops anything being written to the original; a SHA-256 hash proves the copy is identical |\n| **Computer analysis** | Autopsy / Sleuth Kit (free), EnCase, FTK, X-Ways, Magnet AXIOM | Searches files, browser history, registry, keyword hits and deleted entries; builds timelines |\n| **Mobile** | Cellebrite UFED, Oxygen Forensic Detective, MSAB XRY | Extracts and decodes phone data (logical, file-system or physical extraction) |\n| **Memory (RAM)** | Volatility, Magnet RAM Capture | Running programs, open chats, keys and passwords |\n| **Recovery and carving** | PhotoRec, Scalpel, Foremost, Recuva | Finds deleted files by their signatures in unallocated space |\n| **Network** | Wireshark, NetworkMiner, router log export | Which devices talked to which servers |\n| **Email and cloud** | MailXaminer; provider export by legal request | Email headers (sender IP, route); cloud account contents |\n\n[flow] How the tools fit together\nWrite blocker → Imager (copy + hash) → Analysis suite on the copy → Carving for deleted files → Report with tool versions\n\n[tip] Courts trust results from **validated** tools. Record the tool name and version, and cross-check key findings with a second tool."
    },
    {
     "marks": 4,
     "q": "The suspect deleted chats, photos and files. How can the deleted data be restored, and from which devices?",
     "points": [
      "Deletion removes the index entry; data stays until overwritten",
      "Stop using the device; image and hash; recover from the copy",
      "File-system recovery (MFT, recycle bin); carving (PhotoRec, Scalpel)",
      "Phone: deleted rows in SQLite databases; chip-off/JTAG for damaged phones",
      "RAM, backups and platform servers; ranking of devices; SSD TRIM limits"
     ],
     "model": "**Why deleted data can come back:** a disk keeps a file table (an index, like a library catalogue). Deleting a file usually removes only its **entry in the table** and marks the space as free. The contents stay on the disk until new data is written over them.\n\n[flow] What \"delete\" really does\nFile + index entry → Delete: index entry removed → Space marked \"free\" → Data still on disk → Overwritten only when new data is saved\n\n### Steps to restore it\n1. **Stop using the device at once** — every new file may overwrite deleted data; phones into a Faraday bag.\n2. **Image and hash** — through a write blocker; all recovery is done on the copy.\n3. **File-system recovery** — the recycle bin and deleted entries still in the table (NTFS MFT records) give back names, dates and contents (Autopsy, X-Ways, EnCase).\n4. **Data carving** — where the entry is gone, even after formatting, PhotoRec or Scalpel search raw unallocated space for file signatures (the header of a JPG or PDF).\n5. **Phone recovery** — deleted SMS and WhatsApp messages often remain as free rows inside the app's SQLite database; a physical extraction with UFED or Oxygen recovers them. Damaged phones: chip-off or JTAG.\n6. **Memory, backups and servers** — RAM holds chats never saved (Volatility); WhatsApp, Google and iCloud backups and Facebook's servers often still hold what was deleted (legal request).\n7. **Verify and report** — re-hash, record tool and version, explain how each item was recovered.\n\n[chart] Devices that can yield deleted data (rule of thumb, not measured)\nCloud backups, platform servers | 90 | high\nHard disk (HDD) | 82 | high\nUSB stick, SD card | 70 | good\nPhone, physical extraction | 55 | medium\nCCTV DVR | 35 | days only\nSSD with TRIM | 18 | low\n\nSSDs erase freed blocks automatically (**TRIM**), encrypted phones protect data after a factory reset, DVRs overwrite footage in a loop, and wiping tools overwrite everything.\n\n[key] \"Image first, hash both copies, recover from the copy. Deleted data survives until it is overwritten, so act fast and never work on the suspect device.\""
    }
   ]
  },
  {
   "id": "q-process",
   "rank": 3,
   "t": "t-process",
   "covers": [
    "t-process",
    "f-basics",
    "f-scene",
    "f-mobile"
   ],
   "marks": 10,
   "q": "The overall forensic investigation: stages, evidence sources, deleted data, MAC address and IMEI (technical)",
   "scenario": "A woman in Uttara is harassed by threatening calls and messages from changing SIM numbers, and by posts from a fake Facebook account. Police arrest a suspect and seize his phone and laptop.",
   "parts": [
    {
     "marks": 4,
     "q": "Describe the stages of the forensic investigation, from the scene to the court.",
     "points": [
      "Identification, collection, preservation, examination/analysis, documentation, presentation",
      "First responder: secure, photograph, on stays on/off stays off, Faraday bag",
      "Order of volatility: RAM before disk",
      "Lab: write blocker, image, hash, analyse the copy, re-hash",
      "Chain of custody throughout"
     ],
     "model": "**Digital forensics** is the identification, collection, preservation, analysis and presentation of digital evidence in a way that is legally acceptable in court.\n\n[flow] The six stages\nIdentification → Collection (lawful) → Preservation (image + hash) → Examination & analysis → Documentation → Presentation in court\n\n| Stage | What the investigator does in this case |\n|---|---|\n| **Identification** | List every device and account that may hold evidence: his phone and SIMs, laptop, the fake Facebook account, the operator's records, the victim's phone |\n| **Collection** | Seize under a search warrant; photograph each item in place; label and bag; start the custody form |\n| **Preservation** | Phone into a Faraday bag (stops remote wipe); laptop RAM captured if running; bit-for-bit image through a write blocker; SHA-256 hash of original and copy |\n| **Examination & analysis** | Search the copy: call logs, messages, Facebook sessions, deleted data; build a timeline |\n| **Documentation** | Every step, tool, version and hash recorded |\n| **Presentation** | A clear report and expert testimony that survives cross-examination |\n\n### At the scene: the first responder\n• Secure the scene — nobody touches the devices.\n• Photograph — screens, cables and serial numbers.\n• On stays on, off stays off — never switch on a powered-off device.\n• Isolate phones — Faraday bag or airplane mode.\n• Order of volatility — collect the most fragile data first.\n\n[chart] Order of volatility: how long each kind of data lasts (RFC 3227)\nCPU registers, cache | 3 | seconds\nRAM, running processes | 14 | until power off\nNetwork connections | 22 | minutes\nTemporary files | 40 | hours\nDisk (HDD, SSD) | 75 | years\nRemote logs, backups | 90 | retention period"
    },
    {
     "marks": 3,
     "q": "What are the IMEI and the MAC address? Where are they found, and how do they help identify the suspect?",
     "points": [
      "IMEI: 15-digit handset serial (*#06#, Settings, SIM tray, box)",
      "IMSI/ICCID identify the subscriber and the SIM; SIMs are NID-registered",
      "MAC: 48-bit network-chip address; router DHCP logs",
      "Operator CDRs link several SIMs to one IMEI",
      "Limits: random MAC, cloned IMEI; corroborate"
     ],
     "model": "| Identifier | What it identifies | Where to find it | How it helps |\n|---|---|---|---|\n| **IMEI** (15 digits) | The **handset**; the first 8 digits (TAC) give make and model | Dial ***#06#**; Settings › About phone; SIM tray, box or invoice; extraction report; operator records | Operators log which IMEI used which SIM, so one IMEI used with many SIMs links all the threatening numbers to **one phone**. BTRC's NEIR registers handsets by IMEI |\n| **IMSI** and **ICCID** | IMSI = the **subscriber** (Bangladesh numbers start 470); ICCID = the **SIM card** serial (starts 89) | The SIM card (UFED/XRY SIM reader); the operator | SIMs are registered with NID and fingerprints, so KYC names the registered owner |\n| **MAC address** (6 bytes, e.g. 3C:5A:B4:…) | The **network chip** (Wi-Fi, Ethernet, Bluetooth); the first half names the manufacturer | Phone: Settings › About › Wi-Fi MAC. Windows: ipconfig /all or registry network profiles. Router: DHCP and connection logs | The router log shows which device was online at the time of a post, with which IP |\n| **IP address** | The **connection**; it changes | Facebook login logs, email headers, ISP records | IP + exact time → ISP names the subscriber; router log then shows which MAC used it |\n\n[flow] The chain that names the suspect\nThreats from SIMs A, B, C → Operator CDRs: all used in one IMEI → Seized phone: *#06# shows that IMEI → SIM KYC: NID and fingerprints → Router log: his laptop's MAC online when the fake account posted\n\n[trap] Modern phones show a **random MAC** to each Wi-Fi network, IMEIs can be cloned, and SIMs are often registered in someone else's name. Identifiers **support** attribution; corroborate them with content, location and money evidence."
    },
    {
     "marks": 3,
     "q": "What evidence sources would you use, and how would you handle the data he deleted?",
     "points": [
      "His devices: phone, SIMs, laptop, USB",
      "Third parties: operator, ISP, Meta, bKash/bank",
      "Victim's phone and screenshots",
      "Deleted data: carving, SQLite free rows, backups, servers; victim's copy survives"
     ],
     "model": "[hub] Evidence sources in the harassment case\n= Threat case\nSuspect's devices | phone (chats, call logs), SIMs, laptop (Facebook sessions), USB drives\nMobile operator | CDRs, cell-tower locations, IMEI–SIM history, SIM KYC\nISP and Meta | login IPs and times for the fake account; subscriber details\nVictim's phone | received messages, call log, screenshots with time\nMoney and other | bKash/bank records if he demanded money; CCTV near his home\n\n**Deleted data** can often be restored, because deletion removes only the index entry: file-system recovery and carving on the laptop image; deleted rows inside the WhatsApp or SMS database from a physical phone extraction; cloud backups and Meta's servers by legal request. Even if he deletes everything, **the victim's copy and the operator's records still exist**.\n\n[key] \"Identify, collect, preserve, analyse, document, present. The IMEI ties the SIMs to one handset, the MAC ties the act to a device on the network, and both must be corroborated before they name a person.\""
    }
   ]
  },
  {
   "id": "q-theory",
   "rank": 4,
   "t": "t-theory",
   "covers": [
    "t-theory",
    "n-stt",
    "n-label"
   ],
   "marks": 10,
   "q": "Applying criminological theories to an online scam, and the psychology of the offender (non-technical)",
   "scenario": "A group of young men in a village runs fake \"bKash prize\" calls and Facebook job-offer scams, cheating hundreds of people of Tk 2,000–50,000 each. Older members train new ones with scripts.",
   "parts": [
    {
     "marks": 4,
     "q": "Which criminological theories explain this crime? Apply them to the case.",
     "points": [
      "Routine activity theory: offender + target (VIVA) + no guardian",
      "Rational choice: cost–benefit, bounded rationality, choice-structuring properties",
      "Social learning (Akers: 4 concepts) and differential association (Sutherland)",
      "Space transition theory (Jaishankar, 2008)",
      "Strain (Merton, Agnew)"
     ],
     "model": "Theories of criminology explain **why people commit crimes**, **how societies define and respond to crime**, and **what shapes crime rates over time** (slides). Four families appear on the slides:\n\n| Family | Theories | Core idea |\n|---|---|---|\n| **Classical and choice** | Classical (Beccaria, Bentham), rational choice, routine activity | Free will; crime when rewards outweigh risks and opportunity exists |\n| **Biological and psychological (trait)** | Biosocial, personality, low self-control | Individual traits interact with environment |\n| **Sociological** | Strain/anomie, social learning, differential association, social control, social disorganisation | Society and peers shape offending |\n| **Critical, labeling, developmental** | Labeling (Becker), conflict, feminist, life-course | Labels, power and turning points |\n\n### 1. Routine activity theory (Cohen & Felson, 1979): the best fit\n[triangle] Crime happens when three elements converge in time and space\nMotivated offender | jobless youth wanting quick money\nSuitable target | new MFS users who trust a \"bKash officer\"\nNo capable guardian | no verification, weak awareness, little online policing\n= CRIME\n\nThe target's suitability is judged by **VIVA**: **Value** (money in an MFS account), **Inertia** (a digital transfer has no weight), **Visibility** (numbers and profiles are public online), **Access** (anyone can call or message). Guardians online are technical (OTP warnings, fraud monitoring) and personal (the user's own awareness).\n\n### 2. Rational choice (Cornish & Clarke, 1986)\nThe scammer weighs **extrinsic benefits** (money) and **intrinsic benefits** (thrill) against **formal risks** (arrest) and **informal risks** (loss of respect). Low effort, low risk, high reward → he chooses the crime. Decisions are made with **bounded rationality**: limited time and information. The slides separate **criminal involvement** (willingness to offend, shaped by learning and morals) from the **criminal event** (the specific call, shaped by the situation).\n\n### 3. Social learning and differential association\n| Akers' 4 concepts | In the village group |\n|---|---|\n| **Differential association** | He spends time with peers who run scams |\n| **Definitions** | He learns that scamming is \"smart business\" (neutralising definitions) |\n| **Differential reinforcement** | Rewards (money, status) outweigh punishment |\n| **Imitation / modelling** | He copies the scripts and tone of successful seniors |\n\nSutherland: criminal behaviour is **learned in intimate groups**: both the **techniques** (the script) and the **motives and rationalisations**; a person offends because of an **excess of definitions favourable** to law-breaking.\n\n### 4. Space transition theory (Jaishankar, 2008)\nPeople behave differently when they move from physical space to cyberspace: **identity flexibility, dissociative anonymity and lack of deterrence** let men who would never rob anyone face to face cheat strangers by phone (proposition 2), and the \"visit and exit\" nature of cyberspace helps them escape (proposition 4).\n\n### 5. Strain (Merton; Agnew)\nSociety stresses financial success but **legitimate means are blocked** (unemployment, debt), creating pressure that pushes young men towards illegal means."
    },
    {
     "marks": 3,
     "q": "Explain the psychology of the offenders: traits, disinhibition and the excuses they use.",
     "points": [
      "Trait concepts: impulsivity/low self-control, sensation-seeking, low empathy, diathesis–stress",
      "Online disinhibition effect (Suler)",
      "Neutralisation techniques (Sykes & Matza)",
      "Limits of trait theories: skill, opportunity and peers also matter"
     ],
     "model": "### Trait concepts applied to cybercrime (slides)\n| Trait | How it shows in the scam |\n|---|---|\n| **Impulsivity and low self-control** | Wants quick money now; does not weigh long-term legal consequences |\n| **Sensation-seeking and risk tolerance** | Enjoys the thrill of \"beating\" the victim and the status it brings |\n| **Low empathy and callousness** | Never sees the victim's distress, so feels little guilt |\n| **Diathesis–stress** | A personality tendency + a trigger (financial pressure, easy access to phones and MFS) |\n\n### The online disinhibition effect (Suler)\n• Dissociative anonymity — \"Nobody knows it's me.\"\n• Invisibility — he never sees the victim's face.\n• Asynchronicity — no immediate reaction or consequence.\n• Dissociative imagination — \"It's a game, not real life.\"\n• Minimised authority — no police or elders visible online.\n\n### Neutralisation: the excuses that switch off guilt (Sykes & Matza)\n| Technique | What he tells himself |\n|---|---|\n| Denial of responsibility | \"I had no job; the leader made me do it.\" |\n| Denial of injury | \"They won't miss Tk 5,000.\" |\n| Denial of the victim | \"They were greedy for a prize.\" |\n| Condemning the condemners | \"Officials steal far more.\" |\n| Appeal to higher loyalties | \"I did it for my family and friends.\" |\n\n[tip] The slides warn of the **limits of trait theories**: skilled cybercrime needs planning and technical mastery, and opportunity and peer networks (in Dhaka, the rapid spread of MFS and online commerce) shape whether traits become offending. Mention this for full marks."
    },
    {
     "marks": 3,
     "q": "Suggest prevention measures that follow from these theories.",
     "points": [
      "Situational crime prevention (Clarke): five strategies",
      "Increase effort and risk; reduce rewards; reduce provocations; remove excuses",
      "Link each to a theory",
      "Address strain and peer learning"
     ],
     "model": "**Situational crime prevention** (Clarke; Cornish & Clarke, 2003) reduces opportunities \"by increasing the associated risks and difficulties and reducing the rewards.\"\n\n| SCP strategy | Measure | Theory it answers |\n|---|---|---|\n| **Increase the effort** | Harden the target: MFA; OTP messages saying \"bKash never asks for this\"; biometric SIM registration | Rational choice |\n| **Increase the risks** | MFS fraud monitoring; police cyber patrols; IMEI-based tracing | Routine activity: add a capable guardian |\n| **Reduce the rewards** | Fast freezing of accounts and agent cash-outs; SIM blocking | Rational choice |\n| **Reduce provocations** | Remove fake prize and job adverts quickly; limit scam groups | Social learning |\n| **Remove excuses** | Publicise arrests and victims' stories (\"it is real theft\") | Neutralisation |\n\nAdd **social measures**: digital-skills jobs for village youth (strain) and breaking the peer network that trains new scammers (social learning).\n\n[key] \"Routine activity theory explains when the scam happens, rational choice explains why it pays, social learning explains how it spreads, and the online disinhibition effect explains why ordinary people commit it.\""
    }
   ]
  },
  {
   "id": "q-law",
   "rank": 5,
   "t": "t-law",
   "covers": [
    "t-law",
    "n-laws",
    "f-legal"
   ],
   "marks": 10,
   "q": "Investigating and prosecuting online gambling and pornography under Bangladesh law (non-technical)",
   "scenario": "Police receive complaints about a betting app promoted by Facebook influencers and paid through bKash, and about a Telegram channel selling intimate videos of local women. You are the investigating officer (IO).",
   "parts": [
    {
     "marks": 3,
     "q": "Which laws apply to these offences? State what each covers.",
     "points": [
      "Gambling Prevention Act 2026: 24 categories incl. online gambling, VPN circumvention, MFS/crypto/ghost SIMs, promotion",
      "Cyber Security Act 2026 (June 2026 amendment removed the standalone gambling offence)",
      "Pornography Control Act 2012: cognizable, non-bailable",
      "MLPA 2012; Telecommunication (Amendment) Act 2026; Evidence Act and CrPC",
      "Trials in Cyber Tribunals"
     ],
     "model": "| Law | What it covers in this case |\n|---|---|\n| **Gambling Prevention Act 2026** | Defines **24 categories** of gambling offences: operating, participating in or facilitating **online gambling platforms**, virtual casinos and sports betting; using **VPNs, proxies, mirror sites** to bypass blocks; using **crypto, digital wallets, MFS, ghost SIMs or false NID** for gambling money; match- and spot-fixing; **promotion and advertising** by celebrities, influencers and media houses. Online offences are tried in **Cyber Tribunals** |\n| **Cyber Security Act 2026** | Hacking, malware, online fraud and forgery, online sexual harassment, **revenge pornography**; content blocking subject to Cyber Tribunal review within 3 days. A June 2026 amendment (Act No. 99 of 2026) **removed the standalone online gambling offence**, so gambling now falls under the Gambling Prevention Act |\n| **Pornography Control Act 2012** | Bans preparing, producing, transporting, storing, displaying, selling or advertising pornography, and aiding these acts. Offences are **cognizable and non-bailable**; police may investigate, search and seize. False complaints are punished |\n| **Money Laundering Prevention Act 2012** | Gambling and sales money moved through MFS agents, hundi or crypto |\n| **Bangladesh Telecommunication (Amendment) Act 2026** | BTRC blocking; misuse of SIM or device registration data is an offence; lawful interception admissible only if authorised, with chain of custody and proven integrity (s. 97A) |\n| **Evidence Act 1872** (amended 2022) and **CrPC 1898** | Digital records as evidence; FIR, search, seizure, arrest and charge sheet |\n\n[timeline] How cyber law reached this point (slides)\n2006 | ICT Act; 2013 amendment: penalties up to 14 years, offences cognizable and non-bailable; s. 57 criticised\n2018 | Digital Security Act replaces parts of the ICT Act\n2023 | Cyber Security Act 2023\n2025 | Cyber Security Ordinance 2025\n!2026 | Cyber Security Act 2026; Gambling Prevention Act 2026; PDPA 2026; Telecom (Amendment) Act 2026"
    },
    {
     "marks": 4,
     "q": "As IO, how would you investigate the case? (The teacher's focus.)",
     "points": [
      "Register the case: GD/FIR; CID Cyber Police Centre, CTTC; Police Cyber Support for Women",
      "Preserve before blocking: captures with URL/time, hashed; download APK and posts",
      "Requests to Meta, Telegram, app stores, registrars",
      "Follow the money: NID–SIM–MFS link, KYC via BFIU/court",
      "Identify, search, seize (warrant), forensics, charge sheet to Cyber Tribunal"
     ],
     "model": "[flow] The investigation, step by step\nRegister the case → Preserve evidence → Platform requests → Follow the money → Identify & locate → Search, seize, arrest → Forensic analysis → Charge sheet to the Cyber Tribunal\n\n1. **Register the case** — GD or FIR at the police station, or with the CID Cyber Police Centre or the DMP CTTC cyber crime division. Victims of the video channel can approach **Police Cyber Support for Women**.\n2. **Preserve before anything vanishes** — full-page screenshots and screen recordings showing URL, date and time; download the betting app (APK), the influencers' adverts and the channel posts; hash every file. Only then ask BTRC to block: **blocking first destroys your evidence**.\n3. **Platform requests** — preservation and disclosure requests to Meta (page admins, ad payments, login IPs) and Telegram; app-store and domain-registrar records for the app and its mirror sites.\n4. **Follow the money** — every betting app needs bKash, Nagad or bank numbers. The **NID–SIM–MFS linking system** and KYC records (through BFIU or a court order) lead from agents to \"master agents\" and the organisers.\n5. **Identify and locate** — combine phone numbers, IMEIs, IP logs and payment KYC; use the **National Digital Blacklist Database** and inter-agency task force intelligence.\n6. **Search, seize and arrest** — under a warrant (the Act allows warrantless device searches only on suspicion and is criticised for it): phones in Faraday bags, computers imaged, SIMs and cash-out records seized; chain of custody from the first minute.\n7. **Forensic analysis** — CID lab: chats with players and buyers, original video files, payment ledgers, admin panels; hashes and a written report.\n8. **Charge sheet** — to the **Cyber Tribunal**: forensic report, money trail, influencer contracts, victim and witness statements.\n\n[flow] How betting money usually flows (the trail to follow)\nPlayer deposits by bKash → Agent number shown in the app → Master agent → Hundi or crypto → Operator, often abroad\n\n### Protecting the victims (pornography case)\n• Keep identities confidential; never circulate the videos beyond need.\n• Take down fast through platform reports and hash-matching to stop re-uploads.\n• Record statements sensitively, by a female officer where possible.\n• Refer for counselling and legal aid."
    },
    {
     "marks": 3,
     "q": "What evidence will the court need to convict, and what practical challenges will you face?",
     "points": [
      "Authentic evidence (hashes, tool versions), unbroken custody",
      "Attribution to the accused (device, IMEI, SIM, IP, payments)",
      "Lawful collection; elements of each offence; expert witness",
      "Challenges: VPNs, mirror sites, encryption, offshore operators"
     ],
     "model": "| The court needs | Meaning |\n|---|---|\n| **Authentic evidence** | Hash values, tool names and versions, so the defence cannot claim tampering |\n| **Unbroken chain of custody** | Who held each device, from seizure to court |\n| **Attribution** | The accused linked to the app or channel by device, IMEI, SIM, IP and payment records, not only a username |\n| **Lawful collection** | Warrants or lawful authority for every search; interception only if authorised (Telecom Act s. 97A) |\n| **Elements of the offence** | Gambling: a game of chance for money, run or promoted by the accused. Pornography: the content, and that he produced, stored or sold it |\n| **Expert witness** | A forensic examiner who can explain the report under cross-examination |\n\n**Practical challenges (slides):** online accessibility, **VPNs and encrypted platforms**, mirror sites that reappear after blocking, offshore operators, and concerns that warrantless powers may be misused.\n\n[key] \"Preserve before you block, follow the money to the people, and present evidence that is authentic, lawfully obtained and linked to the accused.\""
    }
   ]
  },
  {
   "id": "q-crossborder",
   "rank": 6,
   "t": "t-crossborder",
   "covers": [
    "t-crossborder",
    "f-crossborder",
    "n-strategy"
   ],
   "marks": 10,
   "q": "As IO in a case involving Bangladesh and abroad: which organisations to contact, and how to investigate (non-technical)",
   "scenario": "A Dhaka University student is being sextorted by someone abroad through a fake Instagram account. She has already paid twice, and the money went to a foreign crypto wallet.",
   "parts": [
    {
     "marks": 4,
     "q": "Which organisations would you contact, and why?",
     "points": [
      "CID Cyber Police Centre / CTTC: lead and lab",
      "Interpol via NCB Dhaka: I-24/7, notices, Cybercrime Collaborative Platform, crypto tracing",
      "Platform law-enforcement portals: preservation, emergency disclosure",
      "MLA (MLA in Criminal Matters Act 2012); BFIU → Egmont",
      "BGD e-GOV CIRT, NCSA, BTRC; MoFA and embassies; FIRST"
     ],
     "model": "[hub] The IO's partners in a cross-border case\n= IO (CID / CTTC)\nInterpol via NCB Dhaka | police-to-police contact (I-24/7), notices, crypto tracing support\nMeta / Google portals | preservation request, then account data and login IPs\nMLA request | formal evidence a court will admit\nBFIU → Egmont Group | financial intelligence; freezing the wallet\nBGD e-GOV CIRT, NCSA, BTRC | technical support, coordination, blocking\nMoFA and embassies | diplomatic channel; foreign liaison officers\n\n| Organisation | Why you contact it |\n|---|---|\n| **CID Cyber Police Centre / DMP CTTC** | Lead the investigation; run the forensic lab |\n| **Interpol, through NCB Dhaka** (Police HQ) | Police-to-police contact over I-24/7; notices to locate a person. From the slides: the restricted **Cybercrime Collaborative Platform – Operation** for active cases (run from the **IGCI, Singapore**), **blockchain analysis** support for crypto crime, and operations such as **HAECHI, Synergia, Serengeti** |\n| **The platform's law-enforcement portal** (Meta for Instagram) | A **preservation request** at once; **emergency disclosure** where life or safety is at risk (sextortion can lead to suicide) |\n| **Mutual legal assistance** (MLA in Criminal Matters Act 2012), through the Ministry of Home Affairs | The formal government-to-government request for evidence the court will admit |\n| **BFIU → Egmont Group** | Financial intelligence from the other country's FIU; the crypto exchange's compliance team to freeze funds |\n| **BGD e-GOV CIRT, NCSA, BTRC** | Technical incident support (CIRTs share through **FIRST**), national coordination under the Cyber Security Act 2026, telecom records |\n| **Ministry of Foreign Affairs, embassies** | Diplomatic channel; foreign police liaison officers |"
    },
    {
     "marks": 4,
     "q": "How would you conduct the investigation and the forensic analysis?",
     "points": [
      "Support the victim; extract her phone with consent; hash; custody",
      "Preserve abroad on day one; emergency disclosure",
      "Identify via login IPs, reused identifiers, OSINT",
      "Coordinate through NCB Dhaka; MLA for admissible records",
      "Trace the wallet on the blockchain; freeze via BFIU/Egmont; outcome"
     ],
     "model": "[chart] How fast each channel works (order of magnitude, not fixed deadlines)\nPreservation request | 3 | hours\nEmergency disclosure | 4 | hours\nPolice-to-police (Interpol) | 30 | days–weeks\nPlatform data request | 40 | weeks\nMLA request | 95 | months\n\nThis is why you **preserve on day one**, before the suspect deletes the account, and run the slow formal channels **in parallel**.\n\n1. **Support and secure the victim** — tell her not to pay again or delete anything. With consent, extract her phone (chats, profile link, payment proof, wallet address); hash it and start the chain of custody.\n2. **Preserve abroad** — send Meta a preservation request for the fake account the same day; ask for emergency disclosure because of the risk to her.\n3. **Identify** — login IPs and times show the country and ISP; reused emails, phone numbers or photos link other accounts (OSINT, reverse image search).\n4. **Coordinate** — NCB Dhaka passes the information to the other country's police, who can identify and question the suspect.\n5. **Formal evidence** — an MLA request for provider-certified records that a Bangladesh court can admit.\n6. **Money** — trace the wallet on the blockchain to the exchange where it is cashed out; Interpol's blockchain analysis can help; ask the exchange to freeze it through BFIU and Egmont.\n7. **Outcome** — extradition, prosecution in the other country, or a joint operation; take-down of the images; continued support for the victim.\n\n[tip] The 2016 **Bangladesh Bank heist** (about US$81 million sent through SWIFT to the Philippines) needed exactly this kind of cooperation: the FBI, Philippine authorities, SWIFT and the New York Federal Reserve."
    },
    {
     "marks": 2,
     "q": "What challenges will you face, and which international frameworks help?",
     "points": [
      "Jurisdiction, slow MLA, different laws",
      "Encryption, VPNs, crypto mixers",
      "Budapest Convention (2001) — Bangladesh not a party",
      "UN Convention against Cybercrime (2024): 24/7 assistance, e-evidence sharing"
     ],
     "model": "| Challenge | Why it matters |\n|---|---|\n| **Jurisdiction** | Data and the suspect are outside Bangladesh's legal reach |\n| **Slow MLA, different laws** | Months per request; the act may not be a crime abroad |\n| **Technology** | Encryption, VPNs, disappearing messages, crypto mixers |\n\n**Frameworks from the slides:** the **Budapest Convention (2001)** harmonises laws and sets up real-time cooperation networks, but Bangladesh is not a party; the **UN Convention against Cybercrime (2024)** is the first comprehensive global treaty, with **24/7 law-enforcement assistance and cross-border e-evidence sharing**.\n\n[key] \"Preserve fast through providers and Interpol, prove formally through mutual legal assistance, and follow the money through financial intelligence units.\""
    }
   ]
  },
  {
   "id": "q-ai-attack",
   "rank": 7,
   "t": "t-aiattack",
   "covers": [
    "t-aiattack",
    "a-digital",
    "a-risks",
    "g-nist"
   ],
   "marks": 10,
   "q": "After an AI-driven cyber attack: measures to take, and AI in the investigation (technical)",
   "scenario": "A finance officer of a Dhaka garments group transferred Tk 2 crore after a video call with a deepfake of the managing director. At the same time, AI-written phishing emails in fluent Bangla spread malware across the company network.",
   "parts": [
    {
     "marks": 3,
     "q": "How does AI change cybercrime? Explain with examples from this case.",
     "points": [
      "Deepfake video/voice (Arup, Hong Kong, 2024, about US$25m)",
      "AI-written phishing at scale",
      "AI-assisted malware; fake content for sextortion",
      "Interpol priorities: AI scams, deepfakes, BEC, info-stealers"
     ],
     "model": "| AI technique | How criminals use it | In this case |\n|---|---|---|\n| **Deepfake video and voice** | A fake \"boss\" orders an urgent payment. In 2024 an Arup employee in Hong Kong paid about US$25 million after a deepfake video meeting | The fake MD on the video call |\n| **AI-written phishing** | Fluent, personalised emails in Bangla or English, at scale, with no spelling mistakes | The malware emails |\n| **AI-assisted malware** | Code that changes its shape to avoid antivirus signatures and finds weak points automatically | The spreading infection |\n| **Fake content** | Fabricated intimate images for sextortion; fake identities for fraud | — |\n\nInterpol lists **AI-driven scams and deepfakes, ransomware, phishing, business email compromise and info-stealers** among its top cyber threats (law and strategy slides). AI makes attacks **faster, cheaper, more convincing and more numerous**."
    },
    {
     "marks": 4,
     "q": "What measures would you take after the attack?",
     "points": [
      "NIST CSF: Respond and Recover, lessons into Identify/Protect",
      "Contain; stop the money (bank, BFIU)",
      "Preserve evidence; verify the deepfake",
      "Eradicate, recover from clean backups; report to CID/CTTC and BGD e-GOV CIRT",
      "Prevent: call-back rule, two-person approval, MFA, training"
     ],
     "model": "[cycle] The measures follow the NIST Cybersecurity Framework (government deck)\nIdentify → Protect → Detect → Respond → Recover\n= Govern (NIST CSF 2.0)\n\n1. **Contain** — disconnect infected PCs, disable compromised accounts, block malicious domains, IPs and senders.\n2. **Stop the money** — call the bank at once to recall or freeze the Tk 2 crore; alert the receiving bank and BFIU. Hours matter.\n3. **Preserve evidence** — the video-call recording and platform logs, phishing emails with full headers, malware samples, RAM images and system logs; hash everything; chain of custody.\n4. **Verify the deepfake** — visual and audio artefacts (lip sync, blinking, lighting, robotic tone), file metadata, detection tools, and confirmation with the real MD.\n5. **Eradicate and recover** — remove the malware, patch, reset passwords, restore from clean offline backups.\n6. **Report** — to the police (CID or CTTC) for the criminal case and to **BGD e-GOV CIRT** for technical support and warnings to others.\n7. **Learn and prevent** — a call-back rule for any payment request, two-person approval, a code word for urgent requests, MFA, and deepfake awareness training."
    },
    {
     "marks": 3,
     "q": "How can AI help the investigation, and what are its limits?",
     "points": [
      "AI-assisted process: AI analysis in the middle, human verification",
      "Triage, anomaly detection, behavioural malware analysis, attribution, NLP, deepfake detection",
      "Limits: false positives, bias, black box (XAI), privacy, custody",
      "\"AI finds patterns; investigators establish facts\""
     ],
     "model": "[flow] The AI-assisted investigation process (AI deck)\nIncident → Collect evidence → Process data → AI analysis (pattern finding) → Human investigation → Verify → Legal assessment\n\n| What AI does well | Its limits |\n|---|---|\n| **Triage**: sorts terabytes down to what matters | False positives and false negatives |\n| **Anomaly detection** in logs and network traffic | Bias from skewed training data |\n| **Malware analysis** by behaviour, not signature | **Black box**: needs explainable AI (XAI) for court |\n| **Attribution**: links IPs, domains, accounts, wallets | Privacy: needs legal authority |\n| **NLP** on emails and chats; face and CCTV analysis | Must not break the chain of custody |\n| **Deepfake detection** and timeline reconstruction | Courts accept AI output only when corroborated |\n\n[key] Word for word from the slides: \"AI finds patterns and assists analysis; investigators establish facts and make accountable decisions.\""
    }
   ]
  },
  {
   "id": "q-midterm",
   "rank": 8,
   "t": "t-midterm",
   "covers": [
    "t-midterm",
    "t-insider"
   ],
   "marks": 10,
   "q": "Mid-term revision: phishing, ransomware, SQL injection, the CIA triad and layered defence",
   "scenario": "A private hospital in Dhaka is attacked: staff receive a phishing email, one clicks it, ransomware encrypts patient records, and the attackers also stole data through an SQL injection on the hospital website.",
   "parts": [
    {
     "marks": 3,
     "q": "Explain phishing and its types, with defences.",
     "points": [
      "Fake messages or sites impersonating a trusted source",
      "Spear, whaling, smishing, vishing, quishing, angler, pharming",
      "Defences: email filtering, MFA, proxy, simulations, awareness, honeypot"
     ],
     "model": "**Phishing** is sending fake messages or building fake websites that pretend to come from a trusted source, to trick people into giving passwords or money, or into running malware.\n\n| Type | How it works | Bangladesh example |\n|---|---|---|\n| **Spear phishing** | Targets one person using personal details | An email to the hospital accountant naming her supplier |\n| **Whaling** | Targets top executives | A fake \"board meeting\" link to the MD |\n| **Smishing** | By SMS | \"Your bKash account is locked, click here\" |\n| **Vishing** | By voice call | A \"bank officer\" asks for the OTP |\n| **Quishing** | By QR code | A fake payment QR sticker at a shop |\n| **Angler phishing** | Fake customer support on social media | A fake \"Grameenphone Help\" page |\n| **Pharming** | DNS poisoned so the real address opens a fake site | Typing the bank's address but landing on a copy |\n\n**Defences:** email filtering, MFA, web proxy, phishing simulations and awareness training, honeypots."
    },
    {
     "marks": 4,
     "q": "How do ransomware and SQL injection work? How are they stopped?",
     "points": [
      "Ransomware: entry → execution → lateral movement → exfiltration → encryption → ransom (double extortion)",
      "SQLi: input changes the database query (' OR '1'='1)",
      "Fix: parameterised queries, validation, WAF, least privilege, patching, VAPT",
      "Ransomware defences: backups (3-2-1), patching, segmentation, EDR, SOC"
     ],
     "model": "**Ransomware** is malware that encrypts the victim's files and demands payment (usually crypto) for the key; modern gangs also steal the data first and threaten to leak it (**double extortion**). WannaCry (2017) hit hospitals worldwide.\n\n[flow] How the ransomware attack unfolds\nEntry (phishing, stolen password, unpatched server) → Execution on one PC → Lateral movement across the network → Data copied out → Files and reachable backups encrypted → Ransom note\n\n**SQL injection** puts malicious SQL code into an input field (a login or search box), so the website's database runs the attacker's command. It breaks **confidentiality** and **integrity**.\n\n| Step | What happens |\n|---|---|\n| The site builds its query | SELECT * FROM patients WHERE id = '[input]' |\n| The attacker types | ' OR '1'='1 |\n| The query becomes | SELECT * FROM patients WHERE id = '' OR '1'='1' |\n| Result | '1'='1' is always true, so **every patient record** is returned |\n| **The fix** | A **parameterised query**: SELECT * FROM patients WHERE id = ? (input treated as data, never as code) |\n\n**Other fixes:** input validation, a web application firewall (WAF), least-privilege database accounts, encryption, patching and regular **VAPT** (vulnerability assessment and penetration testing)."
    },
    {
     "marks": 3,
     "q": "Which parts of the CIA triad were violated, and what layered defences would you recommend?",
     "points": [
      "Confidentiality (data stolen), integrity (records alterable), availability (files locked)",
      "Also authenticity and non-repudiation",
      "Defence in depth: people/policy, perimeter, network, endpoint, application/data",
      "Standards: ISO/IEC 27001, NIST CSF; insider vs outsider"
     ],
     "model": "[triangle] The CIA triad and what the attack broke\nConfidentiality | patient data stolen (SQLi, exfiltration)\nIntegrity | records could be altered (SQLi)\nAvailability | records locked by ransomware\n= CIA\n\nThe mid-term slides add **authenticity** (the sender is who they claim) and **non-repudiation** (a sender cannot deny sending).\n\n[layers] Defence in depth: one failure is not the end\nPeople and policy | awareness training, phishing simulation, ISO/IEC 27001 policies, incident-response plan\nPerimeter | firewall, email filter, web proxy, WAF for the website\nNetwork | IDS/IPS, segmentation, SIEM monitored by a SOC, honeypots\nEndpoint | antivirus/EDR, patching, no local admin rights\nApplication and data | parameterised queries, MFA, encryption, DLP, 3-2-1 backups (3 copies, 2 media, 1 offline)\nPatient data | the asset protected\n\n**Other mid-term points:** VA finds weaknesses, PT exploits them with permission (ethical hacking); NIST CSF: Govern, Identify, Protect, Detect, Respond, Recover; hacker types: white hat, grey hat, black hat, script kiddie, hacktivist; insider vs outsider threat (question 1).\n\n[key] \"Phishing opens the door, ransomware locks the house, SQL injection empties the filing cabinet; the CIA triad names what was lost, and defence in depth stops one mistake becoming a disaster.\""
    }
   ]
  },
  {
   "id": "q-cyberlaws",
   "rank": 9,
   "t": "n-laws",
   "covers": [
    "n-laws",
    "t-law"
   ],
   "marks": 10,
   "q": "Cyber laws of Bangladesh: the Cyber Security Act 2026, the Personal Data Protection Act 2026 and their criticisms",
   "scenario": "A rights group says Bangladesh's new cyber laws still threaten free expression and privacy, while the government says they finally protect citizens and critical systems. You are asked to brief a parliamentary committee.",
   "parts": [
    {
     "marks": 3,
     "q": "Trace how Bangladesh's cyber law developed, and explain the key features of the Cyber Security Act 2026.",
     "points": [
      "ICT Act 2006 (2013 amendment: 14 years, cognizable, non-bailable; s. 57)",
      "DSA 2018 → CSA 2023 → CSO 2025 → CSA 2026",
      "CSA 2026: NCSA and National Cyber Security Council; offences; blocking with Tribunal review in 3 days",
      "Warrantless powers in urgent cases; Cyber Tribunals; speech offences dropped"
     ],
     "model": "[timeline] From the ICT Act to the Cyber Security Act 2026\n2006 | ICT Act; Cyber Tribunals set up\n2013 | Amendment: maximum term 10 → 14 years (7-year minimum in some cases); offences cognizable (warrantless arrest) and non-bailable; s. 57 criticised for \"fake, obscene, defamatory\" content\n2018 | Digital Security Act replaces parts of the ICT Act\n2023 | Cyber Security Act 2023\n2025 | Cyber Security Ordinance 2025\n!2026 | Cyber Security Act 2026 (June 2026 amendment removes the standalone online gambling offence)\n\n| Feature of the Cyber Security Act 2026 | What it does |\n|---|---|\n| **Governance** | Creates the **National Cyber Security Agency (NCSA)** under the ICT Division and a **National Cyber Security Council** chaired by the Prime Minister: policy, incident response, protection of critical information infrastructure |\n| **Offences** | Hacking, malware, online fraud and forgery, unauthorised e-transactions, cyber terrorism (up to 10 years), online sexual harassment, revenge pornography, religious or ethnic hate speech |\n| **Speech** | Drops the broad speech and defamation offences of earlier laws; cancels pending cases under key sections of the DSA 2018 |\n| **Blocking** | Content can be blocked without a prior court order, but a **Cyber Tribunal must review it within three days** |\n| **Enforcement** | Warrantless search, seizure and arrest only in urgent cases (hacking, attacks on critical infrastructure); limits on who can file a case |\n| **Courts** | Trials in Cyber Tribunals; appeals to the Cyber Appellate Tribunal (in practice the High Court Division) |"
    },
    {
     "marks": 4,
     "q": "Explain the main provisions of the Personal Data Protection Act 2026 and the Telecommunication (Amendment) Act 2026.",
     "points": [
      "PDPA scope incl. extraterritorial; personal data as citizens' property",
      "Consent (clear, informed, specific, withdrawable; burden on organisation) and exceptions",
      "Data subject rights; classification and cross-border transfer; CDO; DPA; fines up to 5% of turnover",
      "Telecom Act 2026: OTT/AI/cloud scope; no internet shutdowns; interception rules; 45-day complaints; SIM data misuse offence"
     ],
     "model": "### Personal Data Protection Act 2026 (gazetted April 2026, replacing the 2025 ordinance)\n| Area | Provision |\n|---|---|\n| **Scope** | Data fiduciaries, controllers and processors in Bangladesh, **and those abroad** processing data of people in Bangladesh |\n| **Personal data** | Names, NID and mobile numbers, financial, location, biometric, genetic and health data; recognised as the **citizen's own property** |\n| **Consent** | Clear, informed, specific and **withdrawable**; the organisation must prove it. Exceptions: contracts, legal claims, employment/social protection, vital health or life interests |\n| **Rights** | Access, information on recipients, correction, update, deletion (across connected systems), withdrawal of consent, objection |\n| **Duties** | Data classification; rules for cross-border transfers; privacy notices, security safeguards, retention controls, audits, children's data protections; a **Chief Data Officer** for qualifying controllers |\n| **Oversight** | A **Data Protection Authority**; fines up to **5% of annual turnover** or BDT 2.5–5 million depending on the violation |\n\n[hub] Rights a citizen holds over personal data (PDPA 2026)\n= Data subject\nAccess | see the data and who received it\nCorrect and update | fix wrong data\nDelete | across connected systems\nWithdraw consent | at any time\nObject | to processing\n\n### Bangladesh Telecommunication (Amendment) Act 2026\n• Wider scope — OTT platforms, AI, M2M, cloud and digital services, data sovereignty.\n• No internet shutdowns — the ban is kept (s. 97(2)).\n• Interception — allowed for state security, public order or serious crime, with court or authority approval, necessity, proportionality and full logs; intercepted data is admissible only if lawfully authorised, with **chain of custody** and proven integrity (s. 97A).\n• Consumers — BTRC online complaints: initial action within 10 working days, final resolution within 45 (s. 59A).\n• SIM and device data — using registration data to spy on or harass someone: up to 2 years, Tk 1.5 crore fine, or both (s. 71).\n• Harassing calls and AI voice/image cloning — fine up to Tk 1 lakh or up to 6 months (s. 70)."
    },
    {
     "marks": 3,
     "q": "What criticisms and legal concerns have been raised about these laws?",
     "points": [
      "Vague terms (humiliation, defamation, bullying, 'likely to')",
      "Warrantless powers, surveillance vs constitutional rights; 'good faith' immunity",
      "PDPA: DPA not independent, broad state exemptions (s. 49), no breach notice to individuals, delays, localisation burden",
      "Capacity gaps: AI, quantum, skilled workforce"
     ],
     "model": "| Law | Criticism (slides) |\n|---|---|\n| **Cyber Security Act 2026** | **Vague terms** (\"humiliation\", \"defamation\", \"bullying\", content \"likely to\" cause unrest) may chill lawful speech; **warrantless** search and arrest and surveillance clash with constitutional rights to expression and privacy; proposed **\"good faith\" immunity** for officials weakens accountability (TIB, Amnesty International); gaps on AI threats, high-risk AI governance and quantum readiness; shortage of skilled staff |\n| **PDPA 2026** | The **Data Protection Authority is not independent** of the executive; **broad state exemptions** (s. 49) let the state \"judge its own actions\"; **no mandatory breach notification** to affected individuals; key parts (complaints, fines, compensation, CDO mandates) delayed; heavy compliance and **data localisation** burdens for small businesses |\n| **Telecom (Amendment) Act 2026** | Broad interception powers kept while earlier safeguards were scaled back; the government chooses the executing agency; the NTMC was retained |\n| **ICT Act 2006 / DSA 2018** (history) | s. 57 and similar sections used against journalists, bloggers and activists |\n\n[key] \"Bangladesh's 2026 laws modernise governance, offences and data rights, but vague terms, warrantless powers and a non-independent regulator mean rights protection depends on how they are enforced.\""
    }
   ]
  },
  {
   "id": "q-strategy",
   "rank": 10,
   "t": "n-strategy",
   "covers": [
    "n-strategy",
    "f-crossborder"
   ],
   "marks": 10,
   "q": "Anti-cybercrime strategies: national strategy, international treaties, Interpol and Bangladesh's collaboration",
   "scenario": "After a wave of ransomware attacks on banks and a large leak of citizens' NID data, the government asks you to recommend a national and international strategy against cybercrime.",
   "parts": [
    {
     "marks": 3,
     "q": "Explain Bangladesh's national strategy against cybercrime.",
     "points": [
      "National Digital Strategy: DPI, connectivity, policy/tax, workforce/AI, cybersecurity and quantum readiness",
      "Cybersecurity Framework 2026–2030; 37 CIIs; quantum-safe",
      "ICT Roadmap 2025–30: nine pillars",
      "Bangladesh Bank framework (NIST, ISO 27001); CERT/CSIRT, academia, industry"
     ],
     "model": "### National Digital Strategy (slides)\n| Pillar | What it means |\n|---|---|\n| **Digital public infrastructure and governance** | Interoperable payments, digital ID, data exchange, government workflows (ICT Division Reform Roadmap 2025–2030) |\n| **Connectivity and rural inclusion** | Affordable broadband, smartphones, rural ICT training |\n| **Policy and tax reform** | Five-year ICT tax framework; laws such as the PDPA |\n| **Workforce and AI readiness** | Upskilling for AI and digital roles |\n| **Cybersecurity and quantum readiness** | **Cybersecurity Framework 2026–2030**; protect **37 critical information infrastructures**; crypto-agility and quantum-safe architectures |\n\n[hub] ICT Roadmap for Bangladesh 2025–30: nine pillars\n= ICT Roadmap 2025–30\n1. Empowering citizens | digital access, service delivery\n2. Efficient government | digital governance, workflows\n3. Enabling businesses | digital economy, startups\n4. Interoperable DPI | scalable digital public infrastructure\n5. Connectivity | broadband, cloud, 5G\n6. Policy and governance | cybersecurity, AI and data governance\n7. AI-driven upskilling | workforce transformation\n8. Independent Data and AI Authority | constitutional, free from government control\n9. Ethical AI (UNESCO AI RAM) | transparency, accountability, inclusion\n\n**Financial sector:** Bangladesh Bank's **Cybersecurity Framework** for banks follows **NIST and ISO 27001**; cybersecurity was only about **7–8% of Tk 2,300 crore** banking IT investment in 2024, so spending must rise, with BIBM and universities doing practical research."
    },
    {
     "marks": 4,
     "q": "Which international treaties, forums and Interpol mechanisms support the fight against cybercrime?",
     "points": [
      "UN Convention against Cybercrime 2024; Budapest Convention 2001; Malabo Convention 2014",
      "Forums: Global Cybersecurity Forum, WEF Centre for Cybersecurity, FIRST",
      "Interpol: pure vs cyber-enabled crime; Knowledge Exchange; Collaborative Platform; IGCI Singapore; CyberEx",
      "Operations: Serengeti, Synergia, Storm Makers II, HAECHI; crypto tracing"
     ],
     "model": "| Treaty | Key point |\n|---|---|\n| **UN Convention against Cybercrime (2024)** | First comprehensive global criminal-justice treaty on cybercrime: international cooperation, **24/7 law-enforcement assistance**, cross-border **e-evidence sharing** |\n| **Budapest Convention (2001)** | Council of Europe; the most influential foundation treaty: harmonises laws on fraud, hacking and child exploitation; real-time cooperation networks |\n| **Malabo Convention (2014)** | African Union: e-commerce, data privacy and cybersecurity laws across Africa |\n\n| Forum | Role |\n|---|---|\n| **Global Cybersecurity Forum (Riyadh)** | Policymakers, industry and NGOs on shared priorities, child protection, workforce |\n| **WEF Centre for Cybersecurity** | Public–private partnerships against systemic and AI-driven risks |\n| **FIRST** | Brings together CSIRTs to share vulnerabilities and coordinate incident response |\n\n[hub] Interpol against cybercrime\n= INTERPOL\nDual threat approach | pure cybercrime (attacks on systems) and cyber-enabled crime (fraud, extortion, trafficking)\nCybercrime Knowledge Exchange | open to police, governments and specialists (non-police information)\nCybercrime Collaborative Platform – Operation | restricted, for active investigations\nIGCI Singapore and CyberEx | innovation centre and expert groups studying AI misuse and defence\nOperations | Serengeti, Synergia, Storm Makers II, HAECHI: disrupt networks, seize assets\nCrypto tracing | blockchain analysis support and training for member countries"
    },
    {
     "marks": 3,
     "q": "How is Bangladesh collaborating nationally and internationally on cybersecurity and AI readiness?",
     "points": [
      "National: legal frameworks, CII protection, Bangladesh Bank, CERT/CSIRT + academia + industry",
      "Bilateral: KOICA, Estonia, Lithuania",
      "Multilateral: UNDP, EU DSA alignment, India's Q-safe committee",
      "AI: AI RAM report, UNESCO/UNDP/EU, WAICO observer, Bangla models"
     ],
     "model": "| Level | Collaboration (slides) |\n|---|---|\n| **National** | Cyber Security Act 2026 and Cybersecurity Framework 2026–2030; 37 CIIs; Bangladesh Bank framework; coordination among agencies, **CERT/CSIRT** bodies, industry and academia on response, recovery and talent |\n| **Bilateral** | **KOICA** (Korea): AI talent, AI-based cybersecurity, DPI; **Estonia**: cyber resilience, CERT operations, cyber diplomacy; **Lithuania**: IT, cybersecurity, fintech |\n| **Multilateral and regional** | UNDP; alignment with the EU's **Digital Services Act**; learning from India's **Q-safe** expert committee |\n| **AI readiness** | ICT Division, MoFA and Ministry of Science and Technology with a2i; **AI Readiness Assessment Methodology (RAM) report**; partners UNESCO, UNDP and the EU; human-rights-centred AI resolutions at the UN; observer in the **World AI Cooperation Organization (WAICO)**; Bangla open-source models |\n\n[key] \"No country can fight cybercrime alone: strong national law and institutions must be linked to treaties, Interpol channels and CSIRT networks so that evidence, intelligence and expertise cross borders as fast as criminals do.\""
    }
   ]
  },
  {
   "id": "q-tfsv",
   "rank": 11,
   "t": "n-tfsv",
   "covers": [
    "n-tfsv",
    "t-theory"
   ],
   "marks": 10,
   "q": "Technology-facilitated sexual violence (TFSV): dimensions, perpetrators, impacts and prevention",
   "scenario": "A college student in Rajshahi finds that her ex-boyfriend has shared edited intimate photos of her in a Facebook group, tracks her location through a shared phone account, and sends threatening messages from fake profiles.",
   "parts": [
    {
     "marks": 3,
     "q": "What is technology-facilitated sexual violence? Identify its dimensions in this case.",
     "points": [
      "Powell & Henry (2014) definition",
      "Five dimensions: online sexual harassment, image-based sexual exploitation, cyber-stalking, gender/sexuality-based harassment, sexual assault/coercion",
      "Pure vs technology-enabled cybercrime (Interpol)"
     ],
     "model": "**Technology-facilitated sexual violence (TFSV)** means harmful sexual behaviours that are **enabled, assisted, prompted or promoted by communicative technology** (Powell & Henry, 2014). Interpol places such crimes in the category of **technology-enabled cybercrime** (traditional offences aided by the internet), as distinct from **pure cybercrime** (offences against hardware or software).\n\n| Dimension (slides) | In this case |\n|---|---|\n| **Online sexual harassment** | Threatening, sexual messages from fake profiles |\n| **Image-based sexual exploitation** | Edited intimate photos shared in a Facebook group |\n| **Cyber-stalking** | Tracking her location through a shared phone account |\n| **Gender- and sexuality-based harassment** | Shaming her in a group because she is a woman |\n| **Sexual assault and/or coercion** | Threats to force her back into the relationship |\n\n[chart] Prevalence of online violence against women, 2025 (slides)\nMiddle East | 98 | 98%\nLatin America & Caribbean | 91 | 91%\nAfrica | 90 | 90%\nAsia Pacific | 88 | 88%\nGlobal | 85 | 85%\nNorth America | 76 | 76%\nEurope | 74 | 74%"
    },
    {
     "marks": 3,
     "q": "Who are the perpetrators, what motivates them, which platforms are used, and what impacts do victims suffer?",
     "points": [
      "Perpetrators: current or ex-partners, friends, classmates, relatives, co-workers, strangers",
      "Motives: money/extortion, revenge, jealousy, control, hegemonic masculinity",
      "Platforms: Facebook, Messenger, WhatsApp, Instagram, Twitter, SMS, GPS",
      "Five impacts: psychological, social, behavioural, financial, physical"
     ],
     "model": "| Aspect | Findings on the slides |\n|---|---|\n| **Perpetrators** | Current or **ex-partners**, friends, friends of friends, virtual friends, classmates, relatives, stepfathers, neighbours, managers, co-workers |\n| **Motives** | Money or extortion, blackmail, sexual exploitation, **revenge, jealousy**, political agendas, anonymity, gender-blaming culture, **hegemonic masculinity**, keeping patriarchal power |\n| **Platforms** | **Facebook, Messenger, WhatsApp, Instagram, Twitter**, dating sites, blogs, calls, SMS, GPS, email |\n| **Context** | Internet use in least developed countries grows about **22% a year** vs 7.2% globally (ITU, 2023), in societies where gender inequality is already high |\n\n[hub] Five impacts on victim-survivors\n= Victim-survivor\nPsychological and emotional | fear, shame, depression, suicidal thoughts\nSocial | isolation, damage to reputation and family relations\nBehavioural | leaving social media, avoiding college\nFinancial | paying blackmail, losing work\nPhysical | self-harm; offline violence"
    },
    {
     "marks": 4,
     "q": "How can TFSV be prevented and responded to? Use routine activity theory and the law.",
     "points": [
      "RAT-based prevention: victim-focused, offender-focused, community-focused",
      "Victim-focused safety steps from the slides",
      "Legal response: CSA 2026 (online sexual harassment, revenge porn), Pornography Control Act 2012, PCSW",
      "Transformative social change for gender equality"
     ],
     "model": "[triangle] Prevention through routine activity theory (slides)\nOffender-focused | reduce motivation: education on consent, deterrent punishment\nVictim-focused | reduce vulnerability: digital safety advice\nCommunity-focused | increase capable guardianship: platforms, police, peers\n= TFSV\n\n### Victim-focused safety steps (slides)\n• Screen calls; block abusers and deactivate accounts if needed.\n• Change passwords and mobile numbers; protect privacy settings.\n• Factory-reset phones to remove spyware; look for GPS trackers and hidden cameras.\n• Avoid sharing explicit images; be cautious with unknown dating contacts.\n\n[tip] Before deleting anything, **preserve the evidence** (screenshots with URL and time, the group link, the fake profile IDs): a factory reset or deletion can destroy what the police need.\n\n### Legal and institutional response\n| Response | Use it for |\n|---|---|\n| **Cyber Security Act 2026** | Online sexual harassment and **revenge pornography** |\n| **Pornography Control Act 2012** | Producing, storing or distributing the images (cognizable, non-bailable) |\n| **Police Cyber Support for Women (PCSW)**, CID, CTTC | Complaints, take-down, investigation |\n| **Platform reporting and hash-matching** | Rapid removal and blocking of re-uploads |\n\n[key] \"Criminal law matters, but the slides conclude that transformative social and cultural change for gender equality is needed to give women equal digital citizenship.\""
    }
   ]
  },
  {
   "id": "q-stt",
   "rank": 12,
   "t": "n-stt",
   "covers": [
    "n-stt",
    "t-theory"
   ],
   "marks": 10,
   "q": "Space transition theory and routine activity theory in cyberspace",
   "scenario": "A shy, well-respected office clerk who never breaks rules offline is found running an anonymous page that posts hate messages and revenge images, and that cheats buyers in online sales.",
   "parts": [
    {
     "marks": 4,
     "q": "Explain space transition theory and its seven propositions, applying them to this case.",
     "points": [
      "Jaishankar, 2008: people behave differently when moving between physical space and cyberspace",
      "Seven propositions",
      "Apply: repressed behaviour, anonymity, escape, closed society",
      "Criticism: some propositions hard to test"
     ],
     "model": "**Space transition theory** (Jaishankar, 2008) explains \"the nature of the behaviour of persons who bring out their conforming and non-conforming behaviour in the physical space and cyberspace… people behave differently when they move from one space to another.\" It is among the most cited theories in cyber criminology.\n\n| # | Proposition | Applied to the clerk |\n|---|---|---|\n| 1 | People with **repressed criminal behaviour** offline offend online, which their **status and position** would stop offline | A respected clerk would never do this at the office |\n| 2 | **Identity flexibility, dissociative anonymity and lack of deterrence** give the choice to offend | Anonymous page, fake identity, little fear of arrest |\n| 3 | Criminal behaviour online may be **imported** to physical space, and vice versa | Online fraud may lead to offline meetings and theft |\n| 4 | **Intermittent ventures** and the dynamic spatio-temporal nature of cyberspace give a chance to **escape** | He logs in and out, uses proxies, deletes the page |\n| 5 | (a) **Strangers unite** online to commit crime offline; (b) **offline associates unite** to offend online | He may join a buyer-fraud group |\n| 6 | People from **closed societies** are more likely to offend online than those from open societies | No outlet for anger offline, so he vents it online |\n| 7 | **Conflict between offline and online norms** may lead to cybercrime | Online \"anything goes\" norms clash with offline values |\n\n[tip] Mention the criticism: some propositions are **difficult to test** and may fit only certain forms of cybercrime."
    },
    {
     "marks": 3,
     "q": "How does routine activity theory apply to cyberspace? Explain VIVA and capable guardianship.",
     "points": [
      "Three elements converge; online the 'place' is the network",
      "VIVA: value, inertia, visibility, accessibility (Yar, 2005)",
      "Guardians: social, technical, personal",
      "Studies: Ngo & Paternoster (2011), Reyns et al. (2011)"
     ],
     "model": "[triangle] Routine activity theory (Cohen & Felson, 1979)\nMotivated offender | fraudsters, hackers, stalkers, pirates\nSuitable target | data, accounts, payment services, systems\nAbsence of capable guardian | no moderators, no security software, no awareness\n= CRIME\n\nGrabosky (2001): \"virtual criminality is basically the same as terrestrial crime.\" Yar (2005) tested each element online:\n\n| VIVA element | Offline | Online |\n|---|---|---|\n| **Value** | Cash, a smartphone | Financial characteristics, account balances |\n| **Inertia** | Weight and size | File size and technical specifications that resist theft |\n| **Visibility** | Goods on display | Online activity and public profiles |\n| **Accessibility** | Neighbourhood layout | Popular software with known holes; chatting with strangers |\n\n| Guardian type | Example |\n|---|---|\n| **Social** | Bystanders, moderators, peers |\n| **Technical** | Firewalls, antivirus, VPNs, authentication systems |\n| **Personal** | The user's own knowledge and awareness of risks |\n\nStudies: **Ngo and Paternoster (2011)** tested visibility, accessibility and guardianship for seven types of victimisation among 295 students; **Reyns, Henson and Fisher (2011)** found \"adding strangers\" significantly related to cyberstalking among 974 students."
    },
    {
     "marks": 3,
     "q": "Compare the two theories, and state their weaknesses.",
     "points": [
      "STT explains offender behaviour shift; RAT explains opportunity",
      "RAT criticism: motivated offender undefined (Akers)",
      "STT criticism: hard to test",
      "Prevention follows: remove one element; reduce anonymity"
     ],
     "model": "| Basis | Space transition theory | Routine activity theory |\n|---|---|---|\n| **Focus** | Why the **person** behaves differently online | When the **situation** allows crime |\n| **Key idea** | Anonymity, identity flexibility, no deterrence | Offender + target + no guardian |\n| **Origin** | Built for cyberspace (Jaishankar, 2008) | Built for street crime (1979), extended online |\n| **Prevention** | Reduce anonymity; raise online deterrence | Remove one element: harden targets, add guardians |\n| **Weakness** | Some propositions hard to test | Does not explain **who** motivated offenders are or why (Akers, 1997) |\n\n[key] \"Space transition theory explains why the clerk offends online but not offline; routine activity theory explains when the opportunity arises; prevention must work on both the person and the situation.\""
    }
   ]
  },
  {
   "id": "q-label",
   "rank": 13,
   "t": "n-label",
   "covers": [
    "n-label",
    "t-theory"
   ],
   "marks": 10,
   "q": "Labeling theory and situational crime prevention (SCP) applied to cybercrime",
   "scenario": "A 17-year-old who defaced a school website for fun is publicly named a \"dangerous hacker\" by the media and expelled; within a year he joins an online group selling stolen accounts.",
   "parts": [
    {
     "marks": 4,
     "q": "Explain labeling theory and apply it to this case.",
     "points": [
      "Becker, Outsiders (1963): deviance is a social creation; moral entrepreneurs",
      "Four categories: falsely accused, conforming, pure deviant, secret deviant",
      "Primary → label → internalisation → secondary deviance (Lemert)",
      "Turgeman-Goldschmidt: the 'hacker' label; cybercrime as white-collar crime"
     ],
     "model": "**Labeling theory**: publicly defining and treating someone as deviant may exclude him from conventional society, change his identity, and **increase later deviance**. Extralegal traits such as race and class influence who is labeled. **Howard Becker** (*Outsiders*, 1963): \"social groups create deviance by making the rules whose infraction constitutes deviance, and by applying those rules to particular people and labeling them as outsiders.\" **Moral entrepreneurs** push to criminalise behaviour on moral grounds.\n\n| Becker's category | Behaviour | Seen as deviant? |\n|---|---|---|\n| **Conforming** | Obeys rules | No |\n| **Falsely accused** | Obeys rules | Yes (wrongly labeled) |\n| **Pure deviant** | Breaks rules | Yes |\n| **Secret deviant** | Breaks rules | No |\n\n[flow] From primary to secondary deviance\nPrimary deviance (defacing the site for fun) → Others label him \"dangerous hacker\" → He internalises the label (expelled, excluded) → Secondary deviance (selling stolen accounts)\n\n**Applied to cybercrime:** Turgeman-Goldschmidt interviewed **50 self-defined hackers** and found that people labeled \"hacker\" may start to see themselves as different from mainstream users and act accordingly. Payne et al. (2018) used three labeling themes: how labels are assigned, their consequences, and how they spread. Some cybercrimes are **white-collar crimes** (Sutherland): committed at work, as part of the job (the \"Ghost Exodus\" security guard case)."
    },
    {
     "marks": 4,
     "q": "What is situational crime prevention, and how can its five strategies prevent cybercrime?",
     "points": [
      "Clarke: reduce opportunities by increasing risks and difficulty, reducing rewards",
      "Event-focused; rational offenders",
      "Theories aligned: RAT (macro), crime pattern (meso), rational choice (micro)",
      "Five strategies (Cornish & Clarke, 2003) with cyber examples; 12 → 16 → 25 techniques"
     ],
     "model": "**Situational crime prevention (SCP)**, first formulated in the 1970s by the British Home Office Research Unit, \"seeks to reduce opportunities for specific categories of crime by **increasing the associated risks and difficulties and reducing the rewards**\" (Clarke, 1995). It is **event-focused**: it assumes rational offenders who act when situations are favourable.\n\n[layers] Three theories behind SCP (slides)\nRoutine activity theory | macro level: social change creates opportunities\nCrime pattern theory | meso level: neighbourhood and travel patterns (Brantingham & Brantingham)\nRational choice | micro level: the individual's decision\nSCP | block the opportunity\n\n| SCP strategy (Cornish & Clarke, 2003) | Cyber example |\n|---|---|\n| **Increase the effort** | Harden targets: patching, strong passwords, MFA; control access to systems |\n| **Increase the risks** | Logging and monitoring, SIEM, intrusion detection, user authentication |\n| **Reduce the rewards** | Encrypt data so stolen files are useless; freeze accounts fast |\n| **Reduce provocations** | Fair treatment of staff (fewer disgruntled insiders); remove hacking challenges |\n| **Remove excuses** | Clear acceptable-use rules and warnings at login |\n\nThe techniques grew from **12** (Clarke, 1992) to **16** (Clarke & Homel, 1997) and then 25. Many map onto security standards such as **ISO/IEC 27001 and 27002**; the slides argue that criminologists and security professionals must work together."
    },
    {
     "marks": 2,
     "q": "What policy lesson do these two perspectives give together?",
     "points": [
      "Avoid stigmatising labels; diversion and mentoring for young offenders",
      "Block opportunities with SCP",
      "Both together: prevent without pushing into secondary deviance"
     ],
     "model": "• **Labeling** warns that heavy public stigma can push a young first-time offender into a criminal career, so use **diversion, mentoring and ethical-hacking programmes** instead of public shaming.\n• **SCP** says the website should never have been so easy to deface: patch it, control access and monitor it.\n\n[key] \"SCP makes the crime harder, labeling theory makes sure our reaction does not create the next criminal.\""
    }
   ]
  },
  {
   "id": "q-custody",
   "rank": 14,
   "t": "f-legal",
   "covers": [
    "f-legal",
    "f-evidence"
   ],
   "marks": 10,
   "q": "Digital evidence and chain of custody in court",
   "scenario": "Police seized a laptop and two phones from a suspect in an online betting and fraud case in Mirpur, Dhaka. At trial, the defence lawyer argues that the WhatsApp chats and Excel ledgers presented by the prosecution \"could have been changed after seizure\" and asks the court to reject them.",
   "parts": [
    {
     "marks": 3,
     "q": "What is digital evidence? Explain its key characteristics and why they matter in this case.",
     "points": [
      "Information stored or transmitted in binary form that may be relied on in court",
      "Characteristics: fragile, volatile, hidden, duplicable",
      "Types/sources: files, chats, logs, cloud, mobile data, memory",
      "Why the defence attack works: evidence is easy to alter without trace"
     ],
     "model": "**Digital evidence** is information stored or transmitted in binary form that may be relied on in court. It supports criminal, civil and administrative cases, can reconstruct timelines and reveal user behaviour, and usually needs forensic tools to extract and interpret.\n\n### Four key characteristics\n| Characteristic | Meaning | Why it matters here |\n|---|---|---|\n| Fragile | Easily altered or destroyed — even by opening a file | Simply browsing the laptop after seizure can change \"last accessed\" dates |\n| Volatile | Some data (RAM, live sessions) disappears when power is cut | If the phones were switched off, live chats in memory may be lost |\n| Hidden | Often not visible to ordinary users (deleted files, metadata, logs) | Deleted betting records may still exist in unallocated space |\n| Duplicable | Can be copied exactly | Investigators should work on a verified copy, never the original |\n\n**Types in this case:** computer files (Excel ledgers), messaging logs (WhatsApp), mobile device data, possibly cloud backups (Google Drive/iCloud).\n\n**Conclusion:** because digital evidence is fragile and easily duplicated, the court will only trust it if the prosecution proves it was not changed — which is exactly what the chain of custody and hashing do."
    },
    {
     "marks": 4,
     "q": "What is chain of custody? How should investigators maintain it so the evidence survives the defence challenge?",
     "points": [
      "Documented, unbroken record of who handled evidence, when, where, why",
      "Label and log every device with unique IDs",
      "Tamper-evident, anti-static bags; secure storage",
      "Write blocker + forensic image + hash (MD5/SHA-256) before and after",
      "Work on copies; record tool versions; every transfer signed"
     ],
     "model": "**Chain of custody** is the documented, unbroken record of who collected, handled, transferred, analysed and stored each item of evidence — from seizure to the courtroom. The lecture stresses it is \"very crucial to ensure that evidence is not tampered with\"; investigators must document every step.\n\n[flow] Chain of custody for the seized laptop and phones\nSeizure at the scene → Labelled & bagged → Evidence register → Forensic lab (imaging + hash) → Analysis on the copy → Report → Court\n\n### How to maintain it\n| Step | What investigators do |\n|---|---|\n| Seizure | Photograph devices in place; record date, time, place, people present |\n| Labelling | Give each device a unique ID (e.g. \"MIR-23-L01\"); note make, model, serial/IMEI |\n| Packaging | Tamper-evident, anti-static evidence bags; phones in Faraday bags |\n| Transfer | Every hand-over signed and timed in a custody form |\n| Imaging | Use a **write blocker**, create a bit-for-bit image, compute **MD5/SHA-256 hashes** before and after |\n| Analysis | Work only on the verified copy; document tool names and versions |\n| Storage | Originals locked in an evidence room with access log |\n\n**Answer to the defence:** the prosecution can show (1) the custody form with every signature, (2) the hash of the original taken at seizure/imaging, and (3) that the hash of the analysed copy matches — proving the chats and ledgers are unchanged. Bangladesh's Evidence Act was amended in 2022 to admit digital records, which makes this documentation decisive.\n\n**Conclusion:** a missing link in the chain lets the defence argue tampering; complete documentation plus matching hashes defeats that argument."
    },
    {
     "marks": 3,
     "q": "What legal and ethical principles must investigators follow while examining these devices?",
     "points": [
      "Legal authorization (warrant) — privacy laws (e.g. GDPR, HIPAA); no access without authority",
      "Impartiality — don't manipulate evidence to fit a narrative",
      "Proportionality — collect only what the case needs",
      "Chain of custody and documentation"
     ],
     "model": "| Principle | Meaning | Application to the Mirpur case |\n|---|---|---|\n| **Legal authorization & privacy** | Investigators cannot access personal data without legal authority, even if useful; must comply with privacy laws (the lecture cites GDPR, HIPAA) | Obtain a court order/warrant to search the laptop and phones |\n| **Impartiality** | Remain neutral; never manipulate evidence to fit a narrative | Report chats that help the accused as well as those that harm him |\n| **Proportionality** | Collect and analyse only data necessary for the case | Examine betting and payment data — not unrelated family photos |\n| **Chain of custody** | Document every step to protect integrity | Custody forms, hashes, tool logs |\n\n**Conclusion:** following these principles protects the suspect's rights and also protects the case — evidence gathered unlawfully or selectively can be excluded or discredited."
    }
   ]
  },
  {
   "id": "q-mobile",
   "rank": 15,
   "t": "f-mobile",
   "covers": [
    "f-mobile"
   ],
   "marks": 10,
   "q": "Mobile forensics in a sextortion case",
   "scenario": "A university student in Dhaka reports that a man she met on Facebook is threatening to publish her private photos unless she pays through bKash. Police arrest the suspect at Kamalapur railway station with a locked Android phone at 40% battery.",
   "parts": [
    {
     "marks": 3,
     "q": "How should the officers seize and isolate the suspect's phone?",
     "points": [
      "Network isolation: airplane mode or Faraday bag to stop remote wipe",
      "Do not unlock, swipe or interact unless trained/authorized",
      "Gloves (fingerprints/DNA); photograph device and surroundings",
      "Record state: on, locked, battery; identifiers IMEI, ICCID",
      "Battery: keep charged (>50% often needed); network isolation drains battery"
     ],
     "model": "### Seizure best practices\n| Step | Why |\n|---|---|\n| **Network isolation** — Faraday bag or airplane mode (other options: forensic SIM, shielded room, jammer device, asking the operator to disable the account) | Blocks Wi-Fi, cellular and Bluetooth, preventing remote wiping, tracking and syncing |\n| **No screen interaction** unless trained and authorized | Swiping or unlocking can change data or trigger wipe apps |\n| **Gloves** | Preserve fingerprints/DNA on the phone |\n| **Record device state** — on, locked, 40% battery | Guides the acquisition method |\n| **Identify the device** — make, model, **IMEI**, serial number, **ICCID** of the SIM | Links the phone to the suspect and to operator records |\n| **Photograph** the device, cables and SIM | Context and chain of custody |\n| **Battery care** — keep it charged; isolation drains battery and many acquisitions need more than 50% charge | A dead phone may lose volatile data or lock harder |\n\n**Conclusion:** isolate, don't touch, document — then hand over to the lab with a chain-of-custody form."
    },
    {
     "marks": 4,
     "q": "What types of mobile forensics and acquisition methods could the lab use? Which would you choose here?",
     "points": [
      "Physical: bit-by-bit image incl. deleted data (memory dump, chip-off)",
      "Logical: user data via backups/APIs",
      "File system: specific partitions (/data), app databases",
      "Cloud: synced backups (Google Drive) via legal request",
      "Manual: screenshots as last resort",
      "Choice: logical + file system for WhatsApp/Messenger/bKash data; physical if deleted photos needed; cloud for backups"
     ],
     "model": "### Types and methods\n| Type / method | What it gets | Use in this case |\n|---|---|---|\n| **Manual acquisition** | Screenshots of what is visible on screen | Last resort, if tools fail |\n| **Logical** | User-accessible data — contacts, SMS, app data — via backups or APIs | Quick extraction of chats and call logs |\n| **File system** | Specific partitions (e.g. /data on Android) including app databases | Messenger, WhatsApp and bKash app databases |\n| **Physical** | Bit-by-bit image of memory, including **deleted data**; may need a memory dump or **chip-off** (removing the storage chip) | Recover deleted photos and threats |\n| **Cloud** | Synced backups and photos (e.g. Google Drive) | The photos may be in his Google account |\n\n**My choice:** start with **logical/file-system extraction** to get Facebook Messenger, WhatsApp and bKash data and the photos; use **physical extraction** if he deleted the threats or images; and send a **legal request** to Google/Meta for cloud backups and account logs.\n\n[flow] Mobile forensics process\nIdentification → Seizure → Acquisition → Analysis → Reporting\n\n**Conclusion:** combining methods gives the fullest picture — the chats prove the threat, the images prove possession, and bKash records prove the demand for money."
    },
    {
     "marks": 3,
     "q": "What challenges might investigators face, and which tools can help?",
     "points": [
      "Device diversity (Android fragmentation)",
      "Encryption (Android FDE, iOS Secure Enclave), locked device",
      "Rapid OS/app updates",
      "Cloud integration — legal access needed",
      "Tools: Cellebrite UFED, Oxygen Forensics, Magnet AXIOM, XRY"
     ],
     "model": "| Challenge | Explanation |\n|---|---|\n| Device diversity | Android varies across brands (Samsung, Xiaomi, etc.), complicating tool support |\n| Encryption | Modern phones use strong encryption (Android full-disk encryption, iOS Secure Enclave); a locked phone may block access |\n| Rapid updates | OS and app updates force tools to keep adapting |\n| Cloud integration | Data in Google Drive/iCloud needs credentials or legal access |\n\n| Tool | Strength |\n|---|---|\n| **Cellebrite UFED** | Industry standard for logical and physical extraction, thousands of models |\n| **Oxygen Forensics** | Cloud extraction; decrypting app data such as WhatsApp and Telegram |\n| **Magnet AXIOM** | Combines device and cloud data for analysis and visualization |\n| **XRY (MSAB)** | User-friendly logical/physical extraction and reporting |\n\n**Conclusion:** the locked, encrypted phone is the main obstacle; specialist tools plus legal requests to platforms are the way through."
    }
   ]
  },
  {
   "id": "q-imaging",
   "rank": 16,
   "t": "f-imaging",
   "covers": [
    "f-imaging"
   ],
   "marks": 10,
   "q": "Imaging, hashing and live vs static acquisition",
   "scenario": "The CID Digital Forensic Lab receives a running desktop computer from a garments factory office. Staff suspect an employee installed malware that is sending payroll data to an outside server. The suspect hard drive must also be examined later in court.",
   "parts": [
    {
     "marks": 3,
     "q": "Should the investigator use live or static acquisition first? Justify.",
     "points": [
      "Live = system on; captures RAM, sessions, running malware",
      "Static = after power-off; disk imaging without changes",
      "Capture live first because RAM is lost at power-off (malware may be memory-only)",
      "Then static imaging of the disk"
     ],
     "model": "| | Live acquisition | Static acquisition |\n|---|---|---|\n| When | System is **on** | After the system is **powered off** |\n| Captures | Volatile data — RAM, active sessions, running processes and malware, network connections | Full disk contents without any changes during imaging |\n| Tools | Belkasoft RAM Capture, Magnet RAM Capture, FTK Imager | FTK Imager, Guymager, EnCase |\n| Risk | Slight changes to the running system | Volatile data lost once power is cut |\n\n**Decision:** do **live acquisition first**. The computer is running and the malware may live only in memory (and its connection to the outside server is visible only while running). Capture RAM, running processes and network connections, document them, then shut down and perform **static acquisition** of the hard drive.\n\n**Conclusion:** the order is volatile first, stable later — choose the method by the situation and the priority of the evidence."
    },
    {
     "marks": 4,
     "q": "Explain the disk-imaging procedure the lab should follow.",
     "points": [
      "Bit-for-bit (exact) copy of the whole drive",
      "Write blocker to prevent changes to the original",
      "Hash before and after imaging; verify match",
      "Store original and working copy separately; analyse the copy",
      "Tools: FTK Imager, EnCase, Guymager, dd; document everything"
     ],
     "model": "**Disk imaging** is the cornerstone of forensics: creating an exact, **bit-for-bit copy** of digital media, including deleted files and unallocated space.\n\n[flow] Imaging procedure\nRemove drive → Connect through write blocker → Hash original → Create bit-for-bit image → Hash image → Compare hashes → Store original, analyse copy\n\n### Steps\n1. **Connect through a write blocker** — hardware or software that allows reading but blocks any writing to the original\n2. **Hash the original** (e.g. SHA-256) and record the value\n3. **Create the image** with a validated tool — FTK Imager, EnCase, Guymager or dd\n4. **Hash the image** and confirm it **matches** the original's hash\n5. **Store original and working copies separately**; seal the original in the evidence room\n6. **Analyse only the working copy**, so the original remains untouched for validation and re-examination\n7. **Document** tool names, versions, settings, hash values and times\n\n**Conclusion:** the write blocker protects the original; matching hashes prove the copy is identical — together they make the evidence admissible."
    },
    {
     "marks": 3,
     "q": "What is hashing, and how does it prove data integrity in court?",
     "points": [
      "Cryptographic fingerprint of data (MD5, SHA-1, SHA-256)",
      "Any change, even one bit, gives a different hash",
      "Hash at seizure/imaging and at every stage; values documented",
      "Matching hash = identical copy → admissible; SHA-256 preferred"
     ],
     "model": "A **hash** is a cryptographic \"fingerprint\" of data, produced by algorithms such as **MD5, SHA-1 or SHA-256**. The same data always gives the same hash, but changing even one bit gives a completely different value.\n\n| Use | How it proves integrity |\n|---|---|\n| At imaging | Hash of original = hash of image → the copy is identical |\n| During analysis | Re-hashing the copy shows nothing was altered |\n| In court | The examiner presents documented hash values; if they match, the evidence is the same as at seizure |\n\n**Good practice:** document every hash value and store it securely; build a verification step with hashes into every stage. MD5 and SHA-1 are older algorithms with known weaknesses, so **SHA-256** is preferred (often recorded alongside MD5).\n\n**Conclusion:** hashing turns \"trust me\" into mathematical proof that the payroll evidence was not changed."
    }
   ]
  },
  {
   "id": "q-raid",
   "rank": 17,
   "t": "f-scene",
   "covers": [
    "f-scene",
    "f-isolation"
   ],
   "marks": 10,
   "q": "First responder at a digital crime scene",
   "scenario": "Acting on a tip, police raid a flat in Uttara used by a gang running fake job advertisements and mobile-money (MFS) fraud. Inside, two laptops are switched on with a VPN connected, three smartphones keep receiving calls, and a router and several USB drives are on the table. A junior officer starts scrolling through one of the phones.",
   "parts": [
    {
     "marks": 4,
     "q": "As the first responder, what immediate steps should you take to secure this digital crime scene?",
     "points": [
      "Secure the scene; stop anyone touching devices (stop the junior officer)",
      "Disconnect from networks: unplug Ethernet, disable Wi-Fi; check VPN/remote sessions",
      "Phones into Faraday bags/airplane mode to stop remote wipe",
      "Preserve state: leave on devices on; capture RAM first",
      "Label and isolate all equipment; log time, people, actions"
     ],
     "model": "The lecture calls the first responder \"the gatekeeper of digital truth\": what happens in the first minutes can preserve evidence or destroy it beyond recovery.\n\n### Immediate steps\n1. **Secure the scene** — move suspects away from devices; **stop the junior officer** scrolling the phone, because interacting changes data and can trigger wipe apps\n2. **Disconnect from networks** — unplug Ethernet, disable Wi-Fi on the router; check for active **VPN**, remote-desktop or sync sessions that could let accomplices wipe data remotely\n3. **Isolate the phones** — place them in **Faraday bags** (or airplane mode) to block cellular, Wi-Fi and Bluetooth signals and stop remote wipes and tracking\n4. **Preserve the digital state** — do not switch off running laptops; capture **RAM and active sessions first** (volatile data), using trusted tools such as FTK Imager or Belkasoft RAM Capture\n5. **Do not power on** devices that are off — powering on may alter data or run destructive scripts\n6. **Label and isolate** every device and USB drive with a unique ID; keep them separate\n7. **Record** the time, people present and every action taken\n\n[flow] Order of work at the scene\nSecure people → Cut network links → Faraday bags for phones → Capture RAM → Photograph & label → Seize & bag\n\n**Conclusion:** isolation and preservation come before examination — the scene is for securing evidence, the lab is for analysing it."
    },
    {
     "marks": 3,
     "q": "What should be documented at the scene?",
     "points": [
      "Make, model, serial numbers/IMEI of every device",
      "Connected ports & peripherals (USB, cables, router)",
      "System status: on/off, logged in/out, screen contents with timestamps",
      "Signs of tampering",
      "Photos/video; time, people present, actions"
     ],
     "model": "| What to document | Examples in the Uttara raid |\n|---|---|\n| Device identity | Make, model, serial number of each laptop; **IMEI** and **ICCID** (SIM) of each phone |\n| Connections and peripherals | Which USB drives and cables are plugged in, router connections, ports in use |\n| System status | On/off, logged in or out, VPN connected, what is on screen — photographed with timestamps |\n| Signs of tampering | Damaged ports, missing parts, broken seals, unknown devices |\n| Scene context | Photos/video of the room and device positions; time, people present and every action taken |\n\n**Why:** documentation proves the condition of evidence at seizure and starts the chain of custody; without it, the defence can claim devices were altered."
    },
    {
     "marks": 3,
     "q": "What common mistakes must be avoided? Use the lecture case study to explain.",
     "points": [
      "Failing to document actions",
      "Powering on suspect devices",
      "Not isolating devices from networks",
      "Using unverified tools",
      "Mishandling chain of custody",
      "Case study: VPN auto-connected → remote wipe → data lost"
     ],
     "model": "### Common mistakes\n| Mistake | Consequence |\n|---|---|\n| Failing to document actions | Evidence challenged in court |\n| Powering on suspect devices | Data altered; destructive scripts triggered |\n| Not isolating devices from networks | Remote wipe or data exfiltration |\n| Using unverified tools | Unreliable or inadmissible results |\n| Mishandling chain of custody | Evidence excluded |\n\n**Lecture case study:** in an insider-theft investigation of a corporate laptop and phone, the responder **failed to isolate the devices**; the **VPN auto-connected**, a **remote wipe was triggered**, and critical data was lost. The lesson: immediate, proper scene handling is essential.\n\n**Application:** in the Uttara flat, the junior officer scrolling a phone and the connected VPN on the laptops are exactly these mistakes — an accomplice could wipe the MFS transaction records remotely."
    }
   ]
  },
  {
   "id": "q-cloud",
   "rank": 18,
   "t": "f-cloud",
   "covers": [
    "f-cloud",
    "f-crossborder"
   ],
   "marks": 10,
   "q": "Cloud forensics",
   "scenario": "A Dhaka software company discovers that client source code and contracts were copied from its cloud storage (hosted on a foreign cloud provider) by an unknown account at 2 a.m. Its servers run on virtual machines that scale up and down automatically.",
   "parts": [
    {
     "marks": 3,
     "q": "What is cloud computing? Explain its service and deployment models and why they matter for forensics.",
     "points": [
      "Delivery of computing services (servers, storage, databases, networking, software) over the internet",
      "IaaS, PaaS, SaaS",
      "Public, private, hybrid, community",
      "Forensic relevance: data stored remotely, often across jurisdictions"
     ],
     "model": "**Cloud computing** is the delivery of computing services — servers, storage, databases, networking and software — over the internet.\n\n| Service model | What the customer controls | Example | Evidence the customer can access |\n|---|---|---|---|\n| **IaaS** (Infrastructure as a Service) | Virtual machines, OS, applications | Virtual servers | Most — VM snapshots, OS logs |\n| **PaaS** (Platform as a Service) | Applications and data | App hosting platforms | Application logs |\n| **SaaS** (Software as a Service) | Only data and settings | Gmail, Google Drive, Office 365 | Least — mostly what the provider exports |\n\n**Deployment models:** public, private, hybrid and community.\n\n**Why it matters:** data is stored remotely, often across jurisdictions, and the further the model moves toward SaaS, the more investigators depend on the provider for evidence."
    },
    {
     "marks": 4,
     "q": "What challenges will investigators face in this cloud case?",
     "points": [
      "Data location — cross-jurisdictional storage",
      "Multi-tenancy — shared resources",
      "Lack of control — dependence on CSP",
      "Data volatility — auto-scaling VMs disappear",
      "Encryption — no keys, no access",
      "Legal: jurisdiction, privacy (GDPR), chain of custody"
     ],
     "model": "| Challenge | Explanation | In this case |\n|---|---|---|\n| **Data location** | Data stored across countries | The provider's data centres are abroad; Bangladeshi police cannot simply seize them |\n| **Multi-tenancy** | Many customers share the same hardware | Investigators cannot image a physical server without touching other customers' data |\n| **Lack of control** | Dependence on the cloud service provider (CSP) | Logs and records must come from the provider |\n| **Data volatility** | Dynamic data — auto-scaling creates and deletes virtual machines | The VM used at 2 a.m. may already be gone |\n| **Encryption** | Data inaccessible without keys | Encrypted storage needs keys from the company or provider |\n\n**Legal issues:** cross-border access, privacy rights (GDPR, CCPA), compliance, and keeping the chain of custody across systems the investigator does not control.\n\n**Conclusion:** cloud forensics depends on cooperation — with the provider, with foreign authorities and with the victim company."
    },
    {
     "marks": 3,
     "q": "How should the evidence be acquired lawfully? Outline the cloud forensics process and tools.",
     "points": [
      "Legal channels: warrants, subpoenas, MLATs",
      "Work with provider for access logs (login data, IP history)",
      "Extract files & metadata with timestamps; document access steps",
      "Process: identification → preservation → analysis → presentation",
      "Tools: AWS CloudTrail, Azure Monitor/Sentinel, Google Cloud Logging, Splunk"
     ],
     "model": "[flow] Cloud forensics process\nIdentification (locate services & data) → Preservation (snapshots, logs, metadata) → Analysis (correlate VMs, storage, logs) → Presentation (document legally)\n\n### Lawful acquisition\n1. **Legal channels** — warrants, subpoenas or **mutual legal assistance treaties (MLATs)**; Bangladesh's Mutual Assistance in Criminal Matters Act 2012 provides the domestic basis for such requests\n2. **Work with the provider** for access logs — login data, IP history, account activity at 2 a.m.\n3. **Preserve quickly** — take snapshots of running VMs before auto-scaling deletes them; export logs\n4. **Extract files and metadata** with creation, access and modification times, without altering content\n5. **Document** every request, response, extraction method and custody step\n\n| Tool | Use |\n|---|---|\n| **AWS CloudTrail** | Records API calls and user activity |\n| **Azure Monitor / Sentinel** | Monitoring, security analytics |\n| **Google Cloud Logging / Operations** | Log monitoring and analysis |\n| Splunk, EnCase, FTK Imager | Third-party analysis and imaging |\n\n**Best practice for companies:** enable logging and auditing in advance and agree data-access terms with the provider — you cannot investigate logs that were never kept."
    }
   ]
  },
  {
   "id": "q-email",
   "rank": 19,
   "t": "f-email",
   "covers": [
    "f-email"
   ],
   "marks": 10,
   "q": "Email and social media forensics",
   "scenario": "A Chattogram businessman receives threatening emails from an anonymous Gmail address, and a fake Facebook page using his photo posts defamatory content and private chats. Some posts are deleted within hours. He files a complaint with police.",
   "parts": [
    {
     "marks": 3,
     "q": "Explain the email and social media forensics process for this case.",
     "points": [
      "Definition: collecting, preserving, analysing evidence from email/social media forensically",
      "Identification of accounts/profiles",
      "Acquisition from devices, cloud, providers",
      "Preservation: hashing, provider backups, screenshots",
      "Analysis of content and metadata; reporting"
     ],
     "model": "**Email and social media forensics** is the process of collecting, preserving and analysing digital evidence from email and social media platforms using forensically sound methods.\n\n[flow] Process\nIdentification → Acquisition → Preservation → Analysis → Reporting\n\n| Stage | In this case |\n|---|---|\n| Identification | Locate the Gmail account and the fake Facebook page; note URLs, profile IDs, dates |\n| Acquisition | Collect the received emails from the victim's account; request account and login data from Google and Meta through legal channels |\n| Preservation | Screenshot and save posts immediately (they are being deleted); hash saved files; ask providers to preserve data |\n| Analysis | Examine content and metadata — email headers, IP addresses, posting times, links between accounts |\n| Reporting | Clear, admissible report linking the accounts to a person |\n\n**Objectives:** evidence recovery, preservation for court, behaviour analysis (timelines, relationships), and support for the criminal case (threats, defamation)."
    },
    {
     "marks": 4,
     "q": "How can investigators acquire and analyse the threatening emails to trace the sender?",
     "points": [
      "Local acquisition (.pst/.ost from victim's Outlook) or webmail export",
      "Full email headers: Received lines, originating IP, timestamps, Message-ID",
      "Server logs: SMTP/IMAP logs from provider via legal request",
      "Tools: Magnet AXIOM, MailXaminer for header analysis",
      "Hash and document; correlate IP with ISP subscriber records"
     ],
     "model": "### Acquisition methods\n| Method | Description |\n|---|---|\n| Local acquisition | Extract email databases from devices (e.g. Outlook **.pst** files) |\n| Cloud acquisition | Access webmail (Gmail) with credentials or through legal requests |\n| Server logs | Obtain **SMTP/IMAP logs** from the provider to trace where messages came from |\n| Tools | **Magnet AXIOM** for extraction; **MailXaminer** for header analysis |\n\n### Tracing the sender\n1. Export the emails **with full headers** from the victim's account\n2. Read the **\"Received:\"** lines from bottom to top to follow the route; note **IP addresses**, timestamps and the **Message-ID**\n3. Request Google's account records (sign-up details, login IPs, recovery phone) through a legal request or MLAT, since Gmail is a US provider\n4. Match the IP and time with **ISP or mobile-operator subscriber records** in Bangladesh\n5. Hash all exported files and record every step\n\n**Limitation:** Gmail often hides the sender's own IP in headers, so provider records are usually essential.\n\n**Conclusion:** headers give the route; provider and ISP records give the person."
    },
    {
     "marks": 3,
     "q": "How can evidence from the fake Facebook page be acquired, and what challenges exist?",
     "points": [
      "Device-based: app data (e.g. SQLite databases) from seized phones",
      "Cloud-based: platform APIs, user data download, legal requests to Meta",
      "Web scraping/capture of public posts if legally permissible; screenshots for ephemeral content",
      "Challenges: volume, end-to-end encryption, cloud storage needs legal access, ephemeral/deleted content"
     ],
     "model": "### Acquisition methods\n| Method | Use |\n|---|---|\n| Device-based | Extract app data (e.g. Messenger/WhatsApp **SQLite databases**) from the suspect's phone once identified |\n| Cloud-based | Data via platform APIs, the user's own data download, or **legal requests to Meta** for page admin details and login IPs |\n| Web capture / scraping | Capture public posts and profile pages, if legally permissible |\n| Screenshots | Capture content before it disappears, with URL and time visible |\n\n### Challenges\n• **Data volume** — thousands of posts, comments and images to filter\n• **End-to-end encryption** — WhatsApp/Signal content unreadable on servers\n• **Cloud storage** — data sits on Meta's servers abroad; needs legal access\n• **Ephemeral content** — deleted posts and disappearing messages\n\n**Bangladesh context:** victims can also report fake pages through police cyber units and to Meta directly; preserving evidence early is vital because posts are removed quickly.\n\n**Conclusion:** fast preservation plus legal requests to the platform are the keys to identifying the page owner."
    }
   ]
  },
  {
   "id": "q-egov-ransom",
   "rank": 20,
   "t": "g-importance",
   "covers": [
    "g-importance",
    "g-threats",
    "g-nist",
    "g-future"
   ],
   "marks": 10,
   "q": "Ransomware on a government e-service",
   "scenario": "On the last day for paying holding tax, a city corporation's online tax and trade-licence portal is locked by ransomware and a ransom note demands payment in cryptocurrency. The attack began when an employee opened a fake \"tax circular\" email and entered his password. Logs suggest citizens' NID numbers, addresses and payment records were copied before encryption. Services stay down for three days and people queue at the city office.",
   "parts": [
    {
     "marks": 3,
     "q": "Why is cybersecurity a priority for public-sector bodies? Explain the impacts of this attack.",
     "points": [
      "Essential services run digitally; citizens cannot opt out of sharing data",
      "Attackers see high value, high leverage; trust is hard to rebuild",
      "Six importance points: national security, citizen data, service continuity, public trust, compliance, economic stability",
      "Impacts here: service disruption, financial loss, loss of citizen trust, legal consequences, reputational damage"
     ],
     "model": "The deck gives four reasons cybersecurity is a **public-sector priority**: essential services (health, tax, identity) now run digitally; citizen data is uniquely sensitive and people **cannot opt out** of sharing it; attackers see **high value, high leverage** because public services are critical and hard to replace; and **trust, once lost, is hard to rebuild**.\n\n### Impacts of this attack\n| Impact (from the deck) | In the city corporation case |\n|---|---|\n| Disruption of public services | Tax and trade-licence portal down for three days; queues at the office |\n| Financial and economic damage | Lost tax revenue on the deadline day; recovery, investigation and legal costs |\n| Loss of citizen trust | People fear their NID data is misused and return to paper |\n| Legal and regulatory consequences | Failure to protect personal data can bring penalties and lawsuits |\n| Long-term reputational damage | Credibility of the city's digital services harmed |\n| Identity theft and fraud risk | Copied NID numbers and addresses can be sold for fraud |\n\n**Conclusion:** the damage goes far beyond the IT system — the deck stresses that a breach erodes confidence \"well beyond the incident itself\"."
    },
    {
     "marks": 3,
     "q": "Identify the threats involved in this attack and explain the other common threats government agencies face.",
     "points": [
      "Phishing / social engineering was the entry point (credential theft)",
      "Ransomware encrypted data; data copied first (double extortion)",
      "Other threats: nation-state espionage (APTs), insider threats, DDoS, malware and zero-day exploits, supply-chain attacks"
     ],
     "model": "### Threats in this case\n1. **Phishing and social engineering** — the fake \"tax circular\" tricked an employee into giving his password. The deck notes phishing is \"often used as the initial attack vector for larger breaches\".\n2. **Ransomware** — malicious software that encrypts government data and demands ransom; the deck's own example is \"a city's entire online tax system being locked down\".\n3. **Data theft before encryption** — citizens' records were copied, so even paying would not undo the breach.\n\n### Other common threats to government\n| Threat | Meaning |\n|---|---|\n| Nation-state espionage (APTs) | Long, hidden attacks on classified and strategic data; can stay undetected for months |\n| Insider threats | Current or former staff, contractors or partners — intentional (sabotage) or accidental (mishandling data) |\n| DDoS attacks | Flooding services with traffic; common during elections or political events |\n| Malware and zero-day exploits | Hidden malicious software; flaws exploited before patches exist |\n| Supply-chain attacks | Compromise through a vendor or software supplier |\n\n**Conclusion:** this was a classic chain — phishing opened the door and ransomware did the damage."
    },
    {
     "marks": 4,
     "q": "Using the NIST Cybersecurity Framework cycle, explain how the city corporation should respond and prevent a repeat.",
     "points": [
      "Continuous cycle: Identify → Protect → Detect → Respond → Recover",
      "Respond: isolate systems, tested incident-response plan, preserve evidence, inform BGD e-GOV CIRT, communicate honestly",
      "Recover: restore from clean backups, feed lessons back",
      "Prevention: training, MFA, audits and vulnerability assessments, encryption, patching, legacy modernisation, Zero Trust, collaboration with agencies"
     ],
     "model": "The deck says public bodies manage cyber risk best as a **continuous cycle, not a one-time project**, aligned to the **NIST Cybersecurity Framework**.\n\n[flow] NIST CSF cycle\nIdentify → Protect → Detect → Respond → Recover → (lessons back to Identify)\n\n| Stage | What the city corporation should do |\n|---|---|\n| **Identify** | Map critical assets (tax portal, NID-linked databases), data flows and suppliers |\n| **Protect** | Multi-factor authentication so a stolen password is not enough; role-based, least-privilege access; encrypt citizen data at rest and in transit; patch and retire unsupported legacy systems |\n| **Detect** | Continuous network monitoring to spot unusual logins and large data transfers early (AI-driven threat detection) |\n| **Respond** | Follow a tested incident-response plan: isolate infected servers, preserve logs and images as evidence, report to the national incident-response team (BGD e-GOV CIRT), tell citizens quickly and honestly |\n| **Recover** | Restore services from clean, offline backups; check integrity; feed lessons into the next cycle |\n\n### Preventing a repeat\n• **Employee training** — recognising phishing is the deck's first prevention measure; employees are \"often the weakest link\"\n• **Regular security audits and vulnerability assessments**\n• **Collaboration** with national and international cybersecurity agencies and cross-agency information sharing\n• **Future technology** — Zero Trust architecture (continuous verification of every user and device), next-generation firewalls\n\n**Conclusion:** the attack succeeded at Protect (no MFA, weak training) and Detect (data left unnoticed); the NIST cycle closes both gaps and makes recovery planned rather than improvised."
    }
   ]
  },
  {
   "id": "q-egov-data",
   "rank": 21,
   "t": "g-privacy",
   "covers": [
    "g-privacy",
    "g-nist",
    "g-importance"
   ],
   "marks": 10,
   "q": "Citizen data leak and public trust",
   "scenario": "A researcher finds that a government service-registration website shows citizens' full names, NID numbers, phone numbers and addresses to anyone who uses a simple search query, because of a misconfigured database. Millions of records are exposed for weeks. After the news spreads, many people refuse to use online government services. (Bangladesh faced a similar case in July 2023, when a government website exposed the personal data of around 50 million citizens.)",
   "parts": [
    {
     "marks": 3,
     "q": "Explain the principles of safeguarding citizen data by design. Which were broken here?",
     "points": [
      "Data minimisation — collect and keep only what is needed, only as long as needed",
      "Strong access control — role-based, least privilege",
      "Encryption everywhere — at rest and in transit, including third parties",
      "Privacy by design — built in at the design stage, not as an afterthought"
     ],
     "model": "| Principle (DP deck) | Meaning | Broken in this case? |\n|---|---|---|\n| **Data minimisation** | Collect and retain only what a service genuinely needs, only as long as needed | Yes — full NID numbers and addresses were kept searchable long after registration |\n| **Strong access control** | Role-based access and least privilege limit who can see citizen records | Yes — the public could query the database |\n| **Encryption everywhere** | Protect data at rest and in transit, across every system and third party | Yes — records were readable in plain text |\n| **Privacy by design** | Bake protection into new services at the design stage, not as an afterthought | Yes — a misconfiguration shows security was not part of the design |\n\n**Conclusion:** every one of the four principles failed, which is why a single configuration error exposed millions of people."
    },
    {
     "marks": 4,
     "q": "What governance measures and employee responsibilities could have prevented the leak or limited the damage?",
     "points": [
      "Governance: clear data ownership and accountability, independent audits, documented breach-notification procedures, staff training, vendor/third-party agreements",
      "Employees: raise awareness, proper data handling, follow security protocols (strong passwords, MFA), report incidents promptly, continuous training",
      "Regular security audits and vulnerability assessments; incident response planning"
     ],
     "model": "### Governance that makes it stick (DP deck)\n| Measure | How it would have helped |\n|---|---|\n| Clear data ownership and accountability per system | A named owner would have been responsible for checking the site's configuration |\n| Independent audits and compliance reviews | An audit or vulnerability assessment would have found the open search |\n| Documented breach-notification procedures | The leak would have been closed and citizens informed quickly, not after weeks |\n| Staff training on handling sensitive records | Staff would know NID data must never be publicly searchable |\n| Vendor and third-party data-sharing agreements | If a contractor built the site, the contract would bind them to security standards |\n\n### Role of employees\n1. **Raising awareness** of threats and best practice\n2. **Proper data handling** — no unauthorised sharing; secure channels\n3. **Following security protocols** — strong passwords, multi-factor authentication\n4. **Reporting incidents** promptly to supervisors or IT\n5. **Continuous training** on the latest threats\n\n**Conclusion:** technology failed, but governance and people are what should have caught it — the deck calls employees \"often the weakest link\"."
    },
    {
     "marks": 3,
     "q": "How can the government rebuild public trust after this leak?",
     "points": [
      "Trust is the real measure of success: safe, fair, accountable",
      "Transparency, accountability, reliability, responsiveness",
      "Report openly on performance; make data protection a service standard"
     ],
     "model": "The deck says **\"trust is the real measure of success\"**: citizens judge digital government less by technology and more by whether it feels safe, fair and accountable.\n\n| Trust pillar | Action after the leak |\n|---|---|\n| **Transparency** | Explain plainly what data was exposed, why, and how it is now protected |\n| **Accountability** | Name the responsible owners, with real consequences for the lapse |\n| **Reliability** | Keep the fixed services available and consistent so people return |\n| **Responsiveness** | Communicate quickly and honestly; help affected citizens guard against identity fraud |\n\nThe deck's priorities add: **report openly on performance** with regular plain-language updates, and **make data protection a service standard** built into every new service's design.\n\n**Conclusion:** trust returns through honest communication plus visible fixes, not through silence."
    }
   ]
  }
 ],
 "examPattern": {
  "total": 50,
  "answer": 5,
  "of": [
   8
  ],
  "each": 10,
  "scope": "Expected pattern: 8 scenario questions, 4 technical and 4 non-technical, answer any 5, each 10 marks in about 3 parts. Questions 1–8 follow the teacher's announced concepts one by one; 9–13 cover the newest decks; 14–21 are a safety net from the earlier decks."
 }
});
