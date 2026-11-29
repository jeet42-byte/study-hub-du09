// Cyber Crime and Security (MCCJ 525) — end-term scenario question bank: 10 questions.
// Questions 1–8 answer the eight question concepts the teacher announced in class; 9 (cyber laws of
// Bangladesh) and 10 (technology-facilitated sexual violence) are the most likely extras from the newest decks.
HUB.add('quizzes', {
 "id": "cyber-final",
 "course": "cyber-crime",
 "title": "End-term — Cyber Crime and Security",
 "scope": "Final: the three final-term decks plus the two newest decks (Cybercrime and Criminological Theory; Cyber Laws and Strategies of Bangladesh). Scenario-based: 8 questions, 4 technical and 4 non-technical, answer 5, 10 marks each. Questions 1–8 answer the teacher's eight question concepts; 9–10 are the two most likely extras.",
 "format": "Scenario-based questions with answers",
 "notes": "resources/cyber-crime/cyber-final-notes.html",
 "factors": {
  "S": "1 = a full section of a final-term deck (digital forensics, AI in investigation, or government data protection), or a topic repeated across decks; 0.75 = a short final-deck section; 0.5 = a closing list.",
  "D": "1 = formal definition or list on the slides; 0.5 = described only.",
  "E": "1 = converts naturally into a real-world incident scenario (the exam format); 0.5 = needs a stretch.",
  "F": "How cleanly it splits into 2–3 scenario parts (define → apply → recommend)."
 },
 "probabilityNote": "Questions 1–8 come straight from the teacher's announced concepts. Questions 9 (cyber laws of Bangladesh) and 10 (technology-facilitated sexual violence) are the largest sections of the two newest decks that no concept names directly, so they are the most likely extra questions.",
 "planMethod": [
  "<b>Start from the teacher's eight concepts</b>: questions 1–8 answer them one by one, in the teacher's order.",
  "<b>Structure answers on the slides</b>: the theory answers follow the 'Cybercrime and Criminological Theory' deck; the law answers follow the 'Cyber Laws and Strategies of BD' deck.",
  "<b>Add the two most likely extras</b>: question 9 (the Cyber Security Act 2026, PDPA 2026, Telecom Amendment 2026 and their criticisms) and question 10 (technology-facilitated sexual violence), the biggest new-deck sections not covered by a concept. Space transition and labeling theory are folded into question 4; national strategy, treaties and Interpol into question 6.",
  "<b>Ten questions only</b>: technical = 1, 2, 3, 7; non-technical = 4, 5, 6, 9, 10; question 8 (mid-term) mixes both."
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
      "Strain (Merton, Agnew)",
      "Labeling theory (Becker): primary → secondary deviance"
     ],
     "model": "Theories of criminology explain **why people commit crimes**, **how societies define and respond to crime**, and **what shapes crime rates over time** (slides). Four families appear on the slides:\n\n| Family | Theories | Core idea |\n|---|---|---|\n| **Classical and choice** | Classical (Beccaria, Bentham), rational choice, routine activity | Free will; crime when rewards outweigh risks and opportunity exists |\n| **Biological and psychological (trait)** | Biosocial, personality, low self-control | Individual traits interact with environment |\n| **Sociological** | Strain/anomie, social learning, differential association, social control, social disorganisation | Society and peers shape offending |\n| **Critical, labeling, developmental** | Labeling (Becker), conflict, feminist, life-course | Labels, power and turning points |\n\n### 1. Routine activity theory (Cohen & Felson, 1979): the best fit\n[triangle] Crime happens when three elements converge in time and space\nMotivated offender | jobless youth wanting quick money\nSuitable target | new MFS users who trust a \"bKash officer\"\nNo capable guardian | no verification, weak awareness, little online policing\n= CRIME\n\nThe target's suitability is judged by **VIVA**: **Value** (money in an MFS account), **Inertia** (a digital transfer has no weight), **Visibility** (numbers and profiles are public online), **Access** (anyone can call or message). Guardians online are technical (OTP warnings, fraud monitoring) and personal (the user's own awareness).\n\n### 2. Rational choice (Cornish & Clarke, 1986)\nThe scammer weighs **extrinsic benefits** (money) and **intrinsic benefits** (thrill) against **formal risks** (arrest) and **informal risks** (loss of respect). Low effort, low risk, high reward → he chooses the crime. Decisions are made with **bounded rationality**: limited time and information. The slides separate **criminal involvement** (willingness to offend, shaped by learning and morals) from the **criminal event** (the specific call, shaped by the situation).\n\n### 3. Social learning and differential association\n| Akers' 4 concepts | In the village group |\n|---|---|\n| **Differential association** | He spends time with peers who run scams |\n| **Definitions** | He learns that scamming is \"smart business\" (neutralising definitions) |\n| **Differential reinforcement** | Rewards (money, status) outweigh punishment |\n| **Imitation / modelling** | He copies the scripts and tone of successful seniors |\n\nSutherland: criminal behaviour is **learned in intimate groups**: both the **techniques** (the script) and the **motives and rationalisations**; a person offends because of an **excess of definitions favourable** to law-breaking.\n\n### 4. Space transition theory (Jaishankar, 2008)\nPeople behave differently when they move from physical space to cyberspace: **identity flexibility, dissociative anonymity and lack of deterrence** let men who would never rob anyone face to face cheat strangers by phone (proposition 2), and the \"visit and exit\" nature of cyberspace helps them escape (proposition 4).\n\n### 5. Strain (Merton; Agnew)\nSociety stresses financial success but **legitimate means are blocked** (unemployment, debt), creating pressure that pushes young men towards illegal means.\n\n### 6. Labeling theory (Becker, *Outsiders*, 1963)\nPublicly labeling someone deviant can push him into a criminal identity. If a boy caught on his first scam call is shamed as a \"fraudster\" and thrown out of school, he may accept the label and move from **primary deviance** (a minor first act) to **secondary deviance** (a criminal career). Turgeman-Goldschmidt found the same with young people labeled \"hackers\".\n\n[flow] From primary to secondary deviance (Lemert, Becker)\nPrimary deviance (first scam call) → Others label him \"fraudster\" → He internalises the label → Secondary deviance (full-time scammer)\n\n[tip] For full marks, name at least three theories, each with its author and year, and apply each one to the scenario in a sentence."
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
   "q": "Prosecuting online gambling and pornography cases under Bangladesh law: from complaint to conviction (non-technical)",
   "scenario": "Police receive complaints about a betting app promoted by Facebook influencers and paid through bKash agents, and about a Telegram channel selling intimate videos of local women. You are the investigating officer (IO), and the case must be prosecuted in court.",
   "parts": [
    {
     "marks": 2,
     "q": "Which offences have been committed, and under which laws will the accused be prosecuted? What must the prosecution prove for each?",
     "points": [
      "Gambling Prevention Act 2026: operating, promoting, MFS/crypto/ghost-SIM use; Cyber Tribunal",
      "Pornography Control Act 2012: producing, storing, selling, distributing; cognizable, non-bailable",
      "Cyber Security Act 2026: revenge pornography, online sexual harassment",
      "MLPA 2012 for the money; Evidence Act and CrPC for procedure",
      "Elements of each offence"
     ],
     "model": "| Accused | Offence | Law | What the prosecution must prove |\n|---|---|---|---|\n| **App operators** | Operating or facilitating an online gambling platform | **Gambling Prevention Act 2026** (24 categories of offences; online offences tried in the **Cyber Tribunal**) | The app is a game of chance played for money, and the accused ran or facilitated it |\n| **Influencers** | Promoting and advertising a betting platform | Gambling Prevention Act 2026 (promotion by celebrities, influencers, media) | They published the adverts, knowingly, for the app |\n| **bKash agents** | Using MFS, ghost SIMs or false NID for gambling money | Gambling Prevention Act 2026; **Money Laundering Prevention Act 2012** | Their accounts received and moved betting money |\n| **Channel admins** | Producing, storing, selling, distributing pornography | **Pornography Control Act 2012** (cognizable, non-bailable) | The content is pornographic and the accused made, stored or sold it |\n| **Channel admins** | Sharing intimate images of real women without consent | **Cyber Security Act 2026** (revenge pornography, online sexual harassment) | The women are identifiable and did not consent |\n\n**Procedure:** the **CrPC 1898** governs the FIR, investigation, charge sheet and trial; the **Evidence Act 1872 (amended 2022)** allows digital records as evidence.\n\n[trap] A June 2026 amendment removed the stand-alone online gambling offence from the Cyber Security Act 2026: charge gambling under the **Gambling Prevention Act 2026** (law and strategy deck)."
    },
    {
     "marks": 4,
     "q": "As IO, how would you investigate the case and build the prosecution file up to the charge sheet?",
     "points": [
      "FIR (CrPC s. 154); case to CID Cyber Police Centre/CTTC; PCSW for victims",
      "Preserve before blocking; hash; chain of custody",
      "Platform, operator and MFS requests; NID–SIM–MFS link; BFIU",
      "Search, seizure, arrest under warrant; forensic lab report",
      "Witness and victim statements (s. 161, s. 164); proof matrix; charge sheet (s. 173)"
     ],
     "model": "[flow] From complaint to charge sheet\nFIR → Preserve evidence → Requests to platforms, operators, MFS → Identify accused → Search, seize, arrest → Forensic analysis → Statements → Proof matrix → Charge sheet to the Cyber Tribunal\n\n1. **Register the case.** The complaint is recorded as an **FIR** (CrPC s. 154) at the police station, or the case is taken up by the **CID Cyber Police Centre** or the **DMP CTTC** cyber crime division. Victims of the channel can go to **Police Cyber Support for Women**.\n2. **Preserve before blocking.** Screen recordings and full-page captures with URL, date and time; download the app (APK), influencer posts and channel content; **hash** every file and start the **chain of custody**. Only then ask BTRC to block.\n3. **Requests.** Preservation and disclosure requests to Meta and Telegram (admins, ad payments, login IPs); app-store and domain records; operator records (SIM owners, IMEIs); MFS transaction and KYC records through **BFIU** or a court order. The **NID–SIM–MFS linking system** ties numbers to people.\n4. **Identify and arrest.** Link operators, influencers, agents and admins to the accounts; obtain warrants; search, seize devices (phones in Faraday bags) and arrest.\n5. **Forensic analysis.** The CID lab extracts admin panels, betting ledgers, chats with buyers and the original video files, and writes a report with hashes and tool versions.\n6. **Statements.** Record statements of victims and witnesses (CrPC s. 161); a willing witness or accused may give a statement or confession before a magistrate (s. 164).\n7. **Proof matrix and charge sheet.** Match every element of every offence to evidence, then submit the **police report (charge sheet, CrPC s. 173)** to the court, listing the accused, the sections, the seized items and the witnesses.\n\n| Element to prove | Evidence that proves it |\n|---|---|\n| The app is gambling for money | App screenshots, game rules, deposit and payout records |\n| The accused ran it | Admin-panel access from his device, server and domain records, IP and IMEI links |\n| The influencers promoted it | Archived posts, payment contracts, chats with the operators |\n| Agents moved the money | bKash statements, KYC, NID–SIM–MFS links |\n| Admins sold the videos | Channel admin rights, sales chats, payment records, originals on seized phones |\n| Victims did not consent | Victims' statements, identification of the women in the videos |"
    },
    {
     "marks": 4,
     "q": "How is the case prosecuted in the Cyber Tribunal, from the charge sheet to the verdict and appeal? How are digital evidence and the victims handled at trial?",
     "points": [
      "Cognizance → charge framing → prosecution witnesses → s. 342 examination → defence → arguments → judgment → sentence",
      "Public prosecutor presents the case; IO and forensic expert testify",
      "Admissibility: lawful collection, hash, chain of custody, expert; Evidence Act 2022",
      "Defence challenges and rebuttals; victim protection; appeal to the Cyber Appellate Tribunal"
     ],
     "model": "[flow] Prosecution in the Cyber Tribunal\nCharge sheet filed → Tribunal takes cognizance → Charges framed and read to the accused → Accused pleads → Prosecution witnesses (victims, IO, forensic expert, bank officials) → Examination of the accused (CrPC s. 342) → Defence evidence → Arguments → Judgment and sentence → Appeal\n\n| Stage | What happens | Who acts |\n|---|---|---|\n| **Cognizance** | The Tribunal accepts the charge sheet and summons the accused | Judge |\n| **Framing of charges** | Each offence and section is stated; the accused pleads guilty or not guilty | Judge, accused |\n| **Prosecution evidence** | Witnesses testify and are cross-examined; seized devices, forensic report and bank records are exhibited | **Public prosecutor**, IO, forensic expert, victims |\n| **Examination of the accused** | The judge puts the evidence to the accused (CrPC s. 342) | Judge, accused |\n| **Defence and arguments** | The defence may call witnesses; both sides argue | Defence lawyer, prosecutor |\n| **Judgment** | Guilty or not guilty; sentence and confiscation of devices and illegal proceeds | Judge |\n| **Appeal** | To the **Cyber Appellate Tribunal** (in practice the High Court Division) | Either side |\n\n### Making the digital evidence stand up\n| Defence argument | How the prosecution answers |\n|---|---|\n| \"The chats were edited after seizure\" | Matching **hash values** at seizure and in the lab; unbroken **chain of custody** forms |\n| \"Someone else used the account\" | Device, IMEI, IP and payment records all link to the accused (**attribution**) |\n| \"The evidence was collected illegally\" | Warrants, court orders and lawful requests are produced; no unauthorised logins |\n| \"The tools are unreliable\" | A **forensic expert** explains the validated tools and versions |\n\nUnder the **Evidence Act 1872 (amended 2022)**, digital records are admissible when their **authenticity and integrity** are shown; intercepted material is admissible only if lawfully authorised, with chain of custody and proven integrity (Telecommunication (Amendment) Act 2026, s. 97A).\n\n### Protecting the victims during trial\n• Keep their names and images confidential; the videos are shown only to the court, never in open court.\n• Ask the Tribunal for an **in-camera hearing** where it allows, and for testimony with support present.\n• Seek **take-down orders** and destruction of seized copies after the case.\n• Refer victims for counselling and legal aid throughout.\n\n[key] \"Prosecution succeeds when every element of every offence is matched to authentic, lawfully obtained evidence that is tied to the accused, and presented by the prosecutor and expert witness so that it survives cross-examination.\""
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
      "UN Convention against Cybercrime (2024): 24/7 assistance, e-evidence sharing",
      "Bangladesh's national, bilateral and multilateral cooperation"
     ],
     "model": "| Challenge | Why it matters |\n|---|---|\n| **Jurisdiction** | Data and the suspect are outside Bangladesh's legal reach |\n| **Slow MLA, different laws** | Months per request; the act may not be a crime abroad |\n| **Technology** | Encryption, VPNs, disappearing messages, crypto mixers |\n\n**Frameworks from the slides:** the **Budapest Convention (2001)** harmonises laws and sets up real-time cooperation networks, but Bangladesh is not a party; the **UN Convention against Cybercrime (2024)** is the first comprehensive global treaty, with **24/7 law-enforcement assistance and cross-border e-evidence sharing**.\n\n| Bangladesh's own cooperation (law and strategy deck) | Detail |\n|---|---|\n| **National** | Cyber Security Act 2026, Cybersecurity Framework 2026–2030, 37 critical information infrastructures, Bangladesh Bank's NIST/ISO 27001 framework; CERT/CSIRT, industry and academia working together |\n| **Bilateral** | KOICA (AI and cybersecurity), Estonia (CERT operations, cyber diplomacy), Lithuania (cybersecurity, fintech) |\n| **Multilateral** | UNDP, EU Digital Services Act alignment; Interpol operations such as HAECHI and Synergia; FIRST for incident-response teams |\n\n[key] \"Preserve fast through providers and Interpol, prove formally through mutual legal assistance, and follow the money through financial intelligence units.\""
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
   "id": "q-tfsv",
   "rank": 10,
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
  }
 ],
 "examPattern": {
  "total": 50,
  "answer": 5,
  "of": [
   8
  ],
  "each": 10,
  "scope": "Expected pattern: 8 scenario questions, 4 technical and 4 non-technical, answer any 5, each 10 marks in about 3 parts. Questions 1–8 follow the teacher's concepts one by one; 9 and 10 are the most likely extras from the newest decks."
 }
});
