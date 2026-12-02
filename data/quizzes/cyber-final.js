// Cyber Crime and Security (MCCJ 525) — the professor's final suggestions as 8 exam questions.
// Each question: 10 marks in 3 parts, built from the slides (digital forensics, AI, government data protection,
// criminology theory and cyber law decks).
HUB.add('quizzes', {
 "id": "cyber-final",
 "course": "cyber-crime",
 "title": "End-term — Cyber Crime and Security",
 "scope": "Final: the professor's final list of suggestions, organised into 8 questions (10 marks each, 3 parts): forensic process and exhibit handling; artifacts, tools and insider leaks; AI; locked devices; prevention of malware, phishing, social engineering and insider threats; criminological theories; local and international collaboration; online gambling laws. Answers follow the digital forensics, AI, government, criminology and cyber law decks.",
 "format": "Scenario-based questions with answers",
 "notes": "resources/cyber-crime/cyber-final-notes.html",
 "factors": {
  "S": "1 = a full section of a final-term deck (digital forensics, AI in investigation, or government data protection), or a topic repeated across decks; 0.75 = a short final-deck section; 0.5 = a closing list.",
  "D": "1 = formal definition or list on the slides; 0.5 = described only.",
  "E": "1 = converts naturally into a real-world incident scenario (the exam format); 0.5 = needs a stretch.",
  "F": "How cleanly it splits into 2–3 scenario parts (define → apply → recommend)."
 },
 "probabilityNote": "All 8 questions come straight from the professor's final list of suggestions, so each is treated as near-certain. Two pairs of his 10 points are merged so the bank matches the 8 questions on the paper: process + exhibit handling (question 1) and attack prevention + insider prevention (question 5).",
 "planMethod": [
  "<b>Take the professor's final list</b> (10 points, given in class) as the syllabus.",
  "<b>Merge into 8 questions</b> to match the paper: points 1–2 (forensic process + exhibit handling) and 6–7 (attack do's and don'ts + insider prevention) share a question.",
  "<b>Build every answer from the slides</b>: each part names the slide numbers it comes from (digital forensics, AI, government, criminology and cyber law decks).",
  "<b>Keep answers crisp</b>: 10 marks in 3 parts, each with a table, flow or diagram you can draw quickly."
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
   "id": "f1",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Forensic process (computer, mobile, cloud) and exhibit handling",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Points 1–2 of the final list: the five main steps and on/off handling, isolation, documentation, first responder vs IO."
  },
  {
   "id": "f2",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Artifacts, FTK/EnCase, case studies, establishing an insider leak",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Point 3: cloud-linked case, timestamps, MAC, USB, files, memory dump, the slide case studies."
  },
  {
   "id": "f3",
   "group": "Professor's final suggestions (announced in class)",
   "name": "AI: big-data analysis, AI-driven attacks, prediction and threat intelligence",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Point 4 of the final list; AI deck."
  },
  {
   "id": "f4",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Locked devices: challenges, unlocking techniques and tools",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Point 5 of the final list; mobile forensics slides 61–65."
  },
  {
   "id": "f5",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Malware, phishing, social engineering do's and don'ts; insider prevention",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Points 6–7 of the final list; government deck slides 15–19."
  },
  {
   "id": "f6",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Matching statements to criminological theories",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Point 8 of the final list; criminology deck."
  },
  {
   "id": "f7",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Local and international collaboration: bank malware, North Korea, crypto",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Point 9 of the final list; law deck slides 20–25."
  },
  {
   "id": "f8",
   "group": "Professor's final suggestions (announced in class)",
   "name": "Online gambling laws, crypto transactions, local gamblers",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Point 10 of the final list; law deck slides 4–5, 15–16."
  }
 ],
 "mcq": [],
 "essays": [
  {
   "id": "c1-process",
   "rank": 1,
   "t": "f1",
   "covers": [
    "f1"
   ],
   "marks": 10,
   "q": "The digital forensic process (computer, mobile, cloud) and exhibit handling at the scene",
   "scenario": "Police raid a flat in Mirpur in an online-fraud case. They find a running laptop, a locked Android phone that is switched on, a desktop that is switched off, and evidence that the suspect stores files on Google Drive.",
   "parts": [
    {
     "marks": 4,
     "q": "Explain the five main steps of the digital forensic process, and show how each step is applied in computer, mobile and cloud forensics.",
     "points": [
      "Identification → Preservation → Acquisition → Analysis → Reporting",
      "Documentation runs through every step (slide 6 lists it separately)",
      "Mobile process slide 63; cloud process slide 74",
      "Device-specific action at each step"
     ],
     "model": "**Digital forensics** is investigating digital devices to identify, recover and document evidence that holds up in court (DF slide 2).\n\n[flow] The five main steps (common to all types)\nIdentification → Preservation (seizure) → Acquisition (collection) → Analysis → Reporting (presentation)\n\n| Step | Computer (slide 6) | Mobile (slide 63) | Cloud (slide 74) |\n|---|---|---|---|\n| **1. Identification** | Which PCs, disks, USBs and logs hold evidence | Device type and OS (Android/iOS), IMEI | Which provider, account, data and region |\n| **2. Preservation** | Isolate; write blocker; on stays on, off stays off | Airplane mode or Faraday bag; record lock and battery state | Legal preservation request; capture snapshots and logs |\n| **3. Acquisition** | Bit-for-bit image + hash; live (RAM) or static | Logical, file-system or physical (chip-off) extraction | Provider export by warrant/MLAT; Google Takeout, AWS logs |\n| **4. Analysis** | File system, registry, carving, memory, timeline | Calls, SMS, app databases, GPS (UFED, Oxygen) | Correlate VMs, metadata, storage logs (CloudTrail, Azure Monitor) |\n| **5. Reporting** | Admissible report with tools, versions, hashes | Findings in a clear, admissible format | Findings + chain of access + jurisdiction notes |\n\n[tip] Slide 6 shows six stages (identification, collection, preservation, analysis, documentation, presentation). Say that **documentation runs through every step**, which is why the main steps are five."
    },
    {
     "marks": 3,
     "q": "How should each exhibit be handled if it is found ON or OFF? How would you isolate and document the devices?",
     "points": [
      "ON computer: photo, cut network, capture RAM first, then shut down",
      "OFF: keep off; never power on",
      "Phone: airplane mode/Faraday, no screen touching, keep charged",
      "Isolation methods (slide 26); documentation checklist (slides 17, 19, 27)"
     ],
     "model": "| Exhibit | Found ON | Found OFF |\n|---|---|---|\n| **Laptop / desktop** | Photograph screen → disconnect network (Ethernet, Wi-Fi) → **capture RAM and active sessions first** (FTK Imager, Belkasoft) → record running processes and connections → shut down | **Keep it off** (powering on alters data or triggers wiping scripts, slide 20) → label, bag, image in the lab |\n| **Phone** | **Airplane mode or Faraday bag at once** → do not unlock or swipe → record lock state, battery, SIM → keep charged (>50%) | Keep off → Faraday bag → label and log |\n\n**Isolation methods (slide 26):** Faraday bag/cage · shielded room · airplane mode · forensic or cloned SIM · jammer · StrongHold box · aluminium foil · ask the provider to disable the account. *Isolation drains the battery.*\n\n| Document (slides 17, 19, 27) | Example |\n|---|---|\n| Time, people present, every action | 14:05, IO + two witnesses, phone bagged |\n| Make, model, serial, IMEI, ICCID | Samsung A54, IMEI 35…, SIM ICCID 89880… |\n| Ports, cables, USBs, peripherals | USB drive in port 2 |\n| State: on/off, logged in, screen photo | Laptop on, user logged in |\n| Signs of tampering | Broken seal, foreign device |"
    },
    {
     "marks": 3,
     "q": "How are the exhibits preserved and delivered to the forensic lab? Distinguish the duties of the first responder and the investigating officer (IO).",
     "points": [
      "Label, tamper-evident anti-static bags, seizure list, chain of custody",
      "Lab: check seal, log, image with write blocker, hash",
      "First responder: secure, isolate, preserve, document (slide 17)",
      "IO: authority, seizure list with witnesses, forwarding to lab, report, charge sheet",
      "Case study slide 32"
     ],
     "model": "[flow] From the scene to the lab\nSecure the scene → Document and photograph → Isolate → Capture volatile data (if ON) → Unique ID label → Tamper-evident, anti-static bag → Seizure list + chain-of-custody form → Transport → Lab checks seal and logs in → Image with write blocker + hash → Analyse the copy\n\n| | First responder (slide 17) | Investigating officer (IO) |\n|---|---|---|\n| **Role** | \"Gatekeeper of digital truth\" in the first minutes | Leads the whole case |\n| **At the scene** | Secures scene, prevents access, preserves on/off state, isolates, captures RAM, documents, labels | Holds legal authority (warrant); directs search and seizure; prepares the **seizure list signed by witnesses** |\n| **Lab** | Hands over packaged exhibits under the chain of custody | Sends exhibits to the lab (e.g. CID) with a **forwarding letter** stating what to examine; receives the report |\n| **Court** | Testifies on scene handling | Keeps the case diary; files the charge sheet |\n\n[trap] Case study (slide 32): insider IP theft; the responder failed to isolate the devices, a VPN auto-connected, a **remote wipe** was triggered and the evidence was lost.\n\n[key] \"Isolate first, capture what is volatile, document everything, and never break the chain of custody from the scene to the court.\""
    }
   ]
  },
  {
   "id": "c2-artifacts",
   "rank": 2,
   "t": "f2",
   "covers": [
    "f2"
   ],
   "marks": 10,
   "q": "Forensic artifacts and tools (FTK, EnCase) in a cloud-linked case, and establishing an insider leak",
   "scenario": "A bank officer is suspected of leaking customer data to a fraud gang. He used his office laptop and the bank's cloud storage, and resigned last week.",
   "parts": [
    {
     "marks": 3,
     "q": "Which devices and data would you preserve in this cloud-linked case, and why?",
     "points": [
      "Endpoint: laptop (synced files, browser sessions, credentials, RAM)",
      "Cloud: files and metadata, login IPs, access logs, snapshots",
      "Legal channels (warrant, MLAT); provider exports",
      "Cloud challenges: location, multi-tenancy, volatility, encryption (slide 71)"
     ],
     "model": "In a cloud case the data sits on the provider's servers, but **the endpoint is still the key exhibit**: it shows **who** used the account and **from which device**.\n\n| Side | What to preserve | How | Slides |\n|---|---|---|---|\n| **Endpoint (office laptop)** | Synced folders, cached files, browser sessions and cookies, saved credentials, sync-app logs, RAM | Isolate → capture RAM → image + hash | 18, 21, 37–39 |\n| **Cloud account** | Files and **metadata with timestamps**, login IPs, download/share logs, snapshots | Warrant, subpoena or MLAT; provider export (Google Takeout, AWS logs); document every access step | 25, 51, 74 |\n| **Network and bank systems** | Proxy, firewall and database audit logs | Export in original format; hash | 22, 52 |\n\n**Why act fast:** cloud data is volatile and outside your control (auto-scaling, deletion, provider dependence, encryption, cross-border storage: slide 71)."
    },
    {
     "marks": 4,
     "q": "Which artifacts would you look for (timestamps, MAC address, USB, files, memory dump), where are they found, and how do FTK and EnCase reveal them?",
     "points": [
      "Timestamps: file metadata, cloud logs",
      "MAC address and USB history: registry (slides 47–48)",
      "Files incl. deleted: file system, carving",
      "Memory dump: FTK Imager/Belkasoft capture → Volatility",
      "Tool workflow inside EnCase/FTK"
     ],
     "model": "| Artifact | Where it is | Tool | What it proves | Slide |\n|---|---|---|---|---|\n| **Timestamps** (created, modified, accessed) | File metadata; cloud file metadata; logs | EnCase, Autopsy; CloudTrail | **When** files were opened, copied, uploaded | 25, 40 |\n| **MAC address** | Registry (network profiles); router logs | EnCase registry view | **Which device** was on the network | 48 |\n| **USB history** | Registry **USBSTOR**: make, serial, first/last connection | EnCase, FTK | **Which USB drive** was plugged in, and when | 47 |\n| **Files** (incl. deleted) | File system; unallocated space | Autopsy, Sleuth Kit; PhotoRec, Scalpel | Which documents were accessed or hidden | 40–41 |\n| **Memory dump** | RAM of the running laptop | Capture: FTK Imager, Belkasoft → analyse: **Volatility** | Open documents, passwords, session keys, malware in RAM | 42 |\n| **Browser / webmail** | History, cache, cookies | Magnet AXIOM, MailXaminer | Files **sent out** by webmail or uploaded | 49 |\n| **Cloud logs** | API calls, logins, downloads | CloudTrail, Azure Sentinel | Who downloaded or shared what, from which IP | 76 |\n\n[flow] Working inside the tool (EnCase / FTK screens, slides 44–48)\nLoad the image → Verify the hash → Browse the evidence tree → Keyword search → Registry (USB, MAC) → File metadata and timestamps → Bookmark findings → Export report\n\n[trap] \"MAC\" has two meanings: the **MAC address** (network card ID, slide 48) and **MAC times** (Modified–Accessed–Created timestamps). Mention both."
    },
    {
     "marks": 3,
     "q": "How would you establish that the officer leaked the data? Support your answer with a case study.",
     "points": [
      "Access → copying → exfiltration → timing → attribution → integrity",
      "Independent sources must agree on one timeline (slide 54)",
      "Case study slide 58: FTK Imager → Autopsy → AXIOM → after-hours timeline",
      "Other cases: slide 32; Ghost Exodus"
     ],
     "model": "[timeline] Building the case: one timeline from independent sources (illustrative)\n18:40 | Badge entry after office hours (door log)\n18:52 | Customer database opened and exported from his account (audit log, file timestamps)\n!19:05 | USB drive serial 0A13… connected (registry USBSTOR)\n!19:14 | customers.xlsx uploaded to personal webmail (browser history, proxy log)\n19:20 | His laptop's MAC seen on the bank Wi-Fi (registry, router log)\n\n| Stage | Proof |\n|---|---|\n| **Access** | File-access timestamps, database audit logs |\n| **Copying** | USB connection in the registry; archive files |\n| **Exfiltration** | Webmail upload, cloud share log, network log |\n| **Timing** | After-hours pattern on the timeline (log2timeline/Plaso, slide 54) |\n| **Attribution** | His login, his device's MAC, badge and CCTV |\n| **Integrity** | Hashes, chain of custody, report (slide 55) |\n\n**Case study (slide 58):** an executive was suspected of leaking files. **FTK Imager** cloned the drive → **Autopsy** showed suspicious document access → **Magnet AXIOM** recovered browser evidence of files sent by webmail → **metadata and timeline** proved it happened after business hours. Other cases: insider IP theft with remote wipe (slide 32); the \"Ghost Exodus\" hospital security guard (criminology deck slides 55–56).\n\n[key] \"A leak is proved when independent artifacts (logs, registry, browser and timestamps) agree on one timeline that ties the data's exit to the suspect.\""
    }
   ]
  },
  {
   "id": "c3-ai",
   "rank": 3,
   "t": "f3",
   "covers": [
    "f3"
   ],
   "marks": 10,
   "q": "Artificial intelligence in cybercrime investigation: big-data analysis, AI-driven attacks, prediction and threat intelligence",
   "scenario": "A Dhaka bank is hit by malware that keeps changing its code, while AI-written phishing emails target its staff. Investigators face 12 TB of logs, emails and transaction records, and management asks whether more attacks are coming.",
   "parts": [
    {
     "marks": 3,
     "q": "Why is AI needed for high-speed analysis of big data in cyber investigations? Explain machine learning, deep learning and NLP.",
     "points": [
      "Data volume crisis: TB/PB, human limits, 'find what matters' (slide 8)",
      "ML, DL, NLP definitions (slide 11)",
      "Benefits: speed, scale, patterns, automation, early detection (slide 20)"
     ],
     "model": "**The data-volume crisis (AI deck slide 8):** modern cases involve terabytes and petabytes of logs, backups and cloud data. Manual review is impossible, so investigators shift from \"finding everything\" to **\"finding what matters\"**.\n\n| AI technique (slide 11) | Meaning | Use in this case |\n|---|---|---|\n| **Machine learning (ML)** | Learns patterns from large data without explicit programming | Flags abnormal transactions and logins |\n| **Deep learning (DL)** | Multi-layered neural networks, modelled on the brain | Classifies malware samples and images |\n| **Natural language processing (NLP)** | Computer analysis of human language | Reads emails and chats; spots phishing wording |\n\n[hub] Benefits of AI in analysis (slide 20)\n= AI analysis\nSpeed | processes large datasets far faster than manual review\nScale | handles millions of records, logs and files\nPattern recognition | finds hidden links and anomalies\nAutomation | removes repetitive tasks\nEarly detection | spots suspicious activity sooner\nInvestigation support | organises evidence and generates leads"
    },
    {
     "marks": 4,
     "q": "Why is it hard to identify and classify an AI-driven attack, and how does AI-assisted analysis help investigators do it?",
     "points": [
      "AI attacks: polymorphic malware, AI phishing, deepfakes, adversarial AI",
      "Hard: no fixed signature, mimics normal behaviour, scale, poisoning (slides 25–26)",
      "AI helps: behaviour-based malware detection, anomaly detection, classification, attribution, triage (slides 9, 19)",
      "AI-assisted process (slide 21); human role (slide 22)"
     ],
     "model": "| Why AI-driven attacks are hard to classify | Example |\n|---|---|\n| **No fixed signature** — malware rewrites itself (polymorphic) | Antivirus signatures miss each new variant |\n| **Looks normal** — mimics real users and traffic | Attack traffic blends with daily logins |\n| **Perfect social engineering** — fluent, personalised phishing; deepfakes | No spelling mistakes to give it away |\n| **Adversarial AI** — criminals poison data or evade detection models (slide 26) | Logs manipulated to mislead the analyst |\n| **Speed and scale** — thousands of variants and messages at once | Too many alerts for humans |\n\n### How AI helps (slides 9, 19)\n• **Behaviour-based malware detection** — judges what code *does*, not its signature.\n• **Classification and similarity** — groups new samples with known malware families.\n• **Anomaly detection** — unusual network activity, logins, transactions.\n• **Attribution** — links IPs, domains, accounts, devices and wallets.\n• **Triage** — scores evidence so analysts see high-priority items first.\n\n[flow] The AI-assisted investigation process (slide 21)\nCyber incident → Evidence collection → Data processing → AI-assisted analysis → Pattern identification → Human investigation → Verification → Legal assessment"
    },
    {
     "marks": 3,
     "q": "How can AI predict future attacks and support threat intelligence? What are its limits?",
     "points": [
      "Proactive/predictive forensics (slide 27)",
      "Threat intelligence: IOCs, correlation, early warning; AI-driven detection (Gov slide 19)",
      "Limits: false positives, bias, black box/XAI, privacy, integrity, over-reliance (slides 25–26)",
      "'AI finds patterns; investigators establish facts'"
     ],
     "model": "**Prediction and threat intelligence:** AI shifts investigation **from reactive to proactive** (slide 27, \"proactive forensics\"). It learns from past incidents and live feeds to forecast likely targets and methods.\n\n[cycle] AI-driven threat intelligence cycle\nCollect indicators (IPs, domains, hashes, wallets) → Correlate across sources → Detect patterns and campaigns → Predict likely next targets → Share alerts (CIRT, Interpol) and block\n= Proactive defence\n\n| Limit (slides 24–26) | Why it matters in court |\n|---|---|\n| False positives / negatives | Innocent flagged, real evidence missed |\n| Bias in training data | Unfair or unreliable results |\n| **Black box** | Must explain the result: needs explainable AI (XAI) |\n| Privacy | Needs legal authority |\n| Evidence integrity | Must not break the chain of custody |\n| Over-reliance | AI output is a lead, not proof |\n\n[key] Slide 22: \"AI finds patterns and assists analysis; investigators establish facts and make accountable decisions.\""
    }
   ]
  },
  {
   "id": "c4-locked",
   "rank": 4,
   "t": "f4",
   "covers": [
    "f4"
   ],
   "marks": 10,
   "q": "Locked mobile devices: the forensic challenge, unlocking techniques and tools",
   "scenario": "In a sextortion case, police seize the suspect's iPhone and Android phone. Both are locked with a passcode, one is still switched on, and the suspect refuses to give the codes.",
   "parts": [
    {
     "marks": 3,
     "q": "Why is a locked device a challenge for mobile forensics?",
     "points": [
      "Strong encryption: iOS Secure Enclave, Android encryption (slide 61)",
      "BFU vs AFU states: keys in memory only after first unlock",
      "Auto-wipe / delays after wrong attempts",
      "Device diversity, rapid OS updates, cloud dependence (slide 61)"
     ],
     "model": "| Challenge (DF slide 61 + practice) | Why it blocks the examiner |\n|---|---|\n| **Encryption** — iOS Secure Enclave, Android full-disk / file-based encryption | Data is unreadable without the passcode-derived key |\n| **Lock state** — BFU (before first unlock) vs AFU (after first unlock) | After a reboot (BFU) most data stays encrypted; a phone kept **on** since unlock (AFU) exposes more |\n| **Wrong-attempt protection** | Delays grow; some devices **erase themselves** after too many failed tries |\n| **Device diversity** — many makers and chipsets | One tool or method does not fit all |\n| **Rapid updates** — new OS versions close old weaknesses | Tools lag behind |\n| **Cloud dependence** — data in iCloud / Google Drive | Needs credentials or legal access |\n\n[tip] Never try to guess the passcode by hand: each wrong attempt can trigger delays or a wipe."
    },
    {
     "marks": 4,
     "q": "What techniques and processes are used to unlock or bypass a locked device, and which tools and equipment are used?",
     "points": [
      "Lawful passcode or biometric access (court order/consent)",
      "Passcode cracking / brute force (GrayKey, Cellebrite Premium, XRY)",
      "Lock-screen bypass via exploits (bootloader, EDL mode)",
      "Hardware methods: JTAG, ISP, chip-off (slide 65)",
      "Alternatives: cloud backups, provider data"
     ],
     "model": "| Technique (process name) | How it works | Tools / equipment | Limit |\n|---|---|---|---|\n| **Lawful access to the passcode** | Suspect discloses under court order, or consent; biometric unlock where the law allows | Court order; forensic workstation | Suspect may refuse |\n| **Passcode recovery (brute force)** | The tool tries passcodes automatically while bypassing attempt limits | **GrayKey**, **Cellebrite Premium**, MSAB XRY | Slow for long passcodes; depends on model and OS |\n| **Lock-screen bypass (exploit-based)** | Uses a software or bootloader weakness to reach data or a full file-system extraction (e.g. Qualcomm EDL mode, older iPhone bootrom exploits) | Cellebrite UFED, Oxygen, XRY | Patched in newer devices |\n| **JTAG / ISP** | Connects to test points or memory pins on the board to read memory directly | JTAG/ISP boxes (e.g. RIFF box), soldering station | Skilled work; data may still be encrypted |\n| **Chip-off** (slide 65) | Removes the memory chip and reads it in a reader | Chip reader, rework station | Destroys the device; encrypted chips give encrypted data |\n| **Cloud acquisition** (slide 65) | Gets synced data from iCloud / Google by legal request or saved tokens | Cellebrite Cloud, Oxygen Cloud, provider export | Needs legal access; partial data |\n\n[flow] Choosing the route\nKeep phone powered and isolated → Identify make, model, OS, lock state → Try lawful passcode access → Software methods (brute force, bypass) → Hardware methods (JTAG, ISP, chip-off) → Cloud backups as a parallel route → Document every attempt"
    },
    {
     "marks": 3,
     "q": "How should a locked device be seized and preserved so that unlocking remains possible, and what legal safeguards apply?",
     "points": [
      "Keep it ON and charged (AFU), Faraday bag (slides 23, 26, 28, 64)",
      "No screen interaction; record lock and battery state",
      "Document every unlocking attempt and tool version",
      "Legal authority; proportionality; chain of custody"
     ],
     "model": "[layers] Preserving a locked phone: from outside in\nLegal authority | warrant / court order; proportionality: examine only what the case needs (slide 16)\nIsolation | Faraday bag or airplane mode to stop remote wipe or lock (slides 23, 26)\nPower | keep it ON and charged (above 50%) so it stays in AFU state (slides 28, 64)\nNo interaction | do not swipe, guess codes or reboot (slide 23)\nPhone data | the evidence\n\n• **Document** the lock state, battery level, screen and every unlocking attempt, with tool name and version (slide 55).\n• **Hash** the extraction and keep the chain of custody, so the defence cannot claim the unlocking altered the evidence.\n\n[key] \"A locked phone is preserved by keeping it isolated, powered and untouched; it is opened only by lawful, documented forensic methods.\""
    }
   ]
  },
  {
   "id": "c5-prevention",
   "rank": 5,
   "t": "f5",
   "covers": [
    "f5"
   ],
   "marks": 10,
   "q": "Malware, phishing and social engineering: do's and don'ts before and after an attack, and preventing insider threats",
   "scenario": "Staff and students at a Dhaka university receive a fake \"bKash prize\" SMS, an email with a malware-laden \"result sheet\" attachment, and a call from someone posing as IT support asking for passwords. Separately, an office assistant plans to copy exam papers before resigning.",
   "parts": [
    {
     "marks": 4,
     "q": "What should a person do, and not do, to protect themselves before a malware, phishing or social-engineering attack?",
     "points": [
      "Define each attack (Gov slide 15; mid-term deck)",
      "Do's: verify sender, MFA, updates, antivirus, backups, strong passwords",
      "Don'ts: click unknown links, open unexpected attachments, share OTP/PIN, install cracked software",
      "Personal level, with Bangladesh examples"
     ],
     "model": "| Attack | What it is | Do | Don't |\n|---|---|---|---|\n| **Malware** | Malicious software (viruses, ransomware, spyware) installed through files, links or USBs | Keep OS and apps **updated**; use antivirus; download only from official stores; keep **offline backups** | Open unexpected attachments (\"result sheet.exe\"); install cracked software; plug in unknown USBs |\n| **Phishing** | Fake messages or sites that steal passwords or money (Gov slide 15) | Check the sender and the real link; type the address yourself; turn on **MFA** | Click links in SMS/email; enter passwords on a linked page |\n| **Social engineering** | Manipulating people by posing as someone trusted (IT support, bank officer) | **Verify through a known number**; ask colleagues; be suspicious of urgency | Share **OTP, PIN or passwords** with anyone; obey \"urgent\" requests without checking |\n\n[triangle] The three tricks every attacker uses\nAuthority | \"I am from IT / bKash / the bank\"\nUrgency | \"Your account closes in 10 minutes\"\nReward or fear | \"You won Tk 1 lakh\" / \"You will be fined\"\n= STOP and verify\n\n**Personal habits:** strong, unique passwords (a password manager) · lock screens · separate personal and work accounts · privacy settings on social media · think before posting personal data."
    },
    {
     "marks": 3,
     "q": "If someone has already clicked a malicious link or shared a password, what should they do immediately afterwards?",
     "points": [
      "Disconnect; don't keep using the device",
      "Change passwords from a clean device; enable MFA",
      "Call bank/MFS to block; scan/clean device",
      "Preserve evidence; report (999, CID cyber unit, PCSW, IT team); warn contacts"
     ],
     "model": "[flow] After falling victim: the first hour\nDisconnect the device from the internet → Change passwords from a clean device and turn on MFA → Call the bank or bKash/Nagad hotline to block the account or card → Scan and clean the device (or reset it after backing up evidence) → Preserve evidence: screenshots, sender number, link, time → Report: institution's IT team, police cyber unit (CID / CTTC), 999, Police Cyber Support for Women → Warn contacts not to open messages from your account\n\n| Do after an attack | Don't after an attack |\n|---|---|\n| Act within minutes: money and accounts move fast | Pay a ransom or blackmailer |\n| Keep evidence before deleting anything | Delete the messages (they are evidence) |\n| Report even small losses | Stay silent out of embarrassment |"
    },
    {
     "marks": 3,
     "q": "What measures should an organisation take to prevent insider threats before a problem occurs?",
     "points": [
      "Least privilege / role-based access; PAM",
      "DLP; USB and personal-cloud control; logging + SIEM/UEBA",
      "Vetting, separation of duties, training, reporting culture",
      "Fast offboarding of leavers (the resigning assistant)"
     ],
     "model": "**An insider threat** is a risk from current or former employees, contractors or partners; it may be **intentional** (sabotage, theft) or **accidental** (mishandling data), and is hard to detect (Gov slide 15).\n\n[layers] Preventing insider threats: layers of control\nPeople | background checks, training and awareness, a culture of reporting (Gov slide 17)\nPolicy | separation of duties, mandatory leave, clear data-handling rules\nAccess | least privilege and role-based access; MFA; PAM for admin accounts (Gov slides 4, 18–19)\nMonitoring | logging, SIEM/UEBA alerts on bulk downloads or night logins; DLP blocks data leaving\nExit | revoke access the day someone resigns; recover devices\nSensitive data | exam papers, customer records\n\n[tip] Apply it to the scenario: the resigning assistant's access to exam papers should have been **limited to his role**, **monitored**, and **removed on the day he resigned**."
    }
   ]
  },
  {
   "id": "c6-theory",
   "rank": 6,
   "t": "f6",
   "covers": [
    "f6"
   ],
   "marks": 10,
   "q": "Which criminological theory supports which statement about cybercrime? Identify and justify",
   "scenario": "Read the following statements about cybercrime in Bangladesh and identify the criminological theory (or theories) that supports each one.",
   "parts": [
    {
     "marks": 4,
     "q": "Identify the theory that supports each statement, and justify your choice: (i) \"Opportunity makes the thief: people who post their bKash numbers publicly get scammed more.\" (ii) \"Hackers learn their tricks from friends and online forums.\" (iii) \"A respected officer who would never steal offline runs an anonymous fraud page.\" (iv) \"Hackers choose banks, not colleges, because the reward is higher and the risk is low.\" (v) \"A teenager publicly branded a 'hacker' goes on to commit bigger cybercrimes.\"",
     "points": [
      "(i) Routine activity theory (VIVA: visibility)",
      "(ii) Social learning / differential association",
      "(iii) Space transition theory (prop. 1–2)",
      "(iv) Rational choice (bounded rationality)",
      "(v) Labeling theory (primary → secondary deviance)"
     ],
     "model": "| Statement | Theory | Justification (slides) |\n|---|---|---|\n| (i) Public bKash numbers → more scams | **Routine activity theory** (Cohen & Felson, 1979) | Crime needs a motivated offender, a **suitable target** and no capable guardian; **visibility** (VIVA) makes a target suitable (slides 105–125) |\n| (ii) Learning tricks from friends and forums | **Social learning / differential association** (Akers; Sutherland) | Crime is **learned in interaction** with peers, including techniques and favourable definitions; peer groups can be virtual (slides 19–28) |\n| (iii) Law-abiding offline, offender online | **Space transition theory** (Jaishankar, 2008) | People with **repressed criminal behaviour** offend in cyberspace; **anonymity, identity flexibility and weak deterrence** free them (propositions 1–2, slides 91–97) |\n| (iv) Banks over colleges: reward vs risk | **Rational choice** (Cornish & Clarke, 1986) | Offenders weigh benefits against risks; decisions vary by crime type and are made with **bounded rationality** (slides 29–43) |\n| (v) Branded \"hacker\" → bigger crimes | **Labeling theory** (Becker, 1963; Lemert) | Primary deviance → label → internalised identity → **secondary deviance**; Turgeman-Goldschmidt's hackers (slides 44–59) |\n\n[triangle] Routine activity theory: the theory behind statement (i)\nMotivated offender | scammer wanting quick money\nSuitable target | visible bKash numbers (VIVA)\nNo capable guardian | no verification or awareness\n= CRIME"
    },
    {
     "marks": 3,
     "q": "\"A jobless young man in a village joins friends running bKash scams because they earn easily and are rarely caught.\" Show how more than one theory supports this statement.",
     "points": [
      "Strain: blocked legitimate goals",
      "Social learning: friends teach and reward",
      "Rational choice: easy earnings, low risk",
      "Routine activity: easy targets, no guardians; combine them"
     ],
     "model": "[hub] One statement, four supporting theories\n= Village bKash scam\nStrain (Merton, Agnew) | jobless: legitimate route to money is blocked (slide 7)\nSocial learning (Akers) | friends teach the script and reward success (slides 26–28)\nRational choice (Cornish & Clarke) | \"earn easily\": high reward; \"rarely caught\": low risk (slides 29–43)\nRoutine activity (Cohen & Felson) | many unaware MFS users, no capable guardian online (slides 105–129)\n\n**Justification:** strain explains **why he is motivated**, social learning explains **how he learned the method**, rational choice explains **why he chooses to do it**, and routine activity explains **why the crime succeeds**. Using several theories gives a fuller explanation than any one alone."
    },
    {
     "marks": 3,
     "q": "Which theories have the strongest support for explaining cybercrime, and what are their limitations?",
     "points": [
      "Strongest support: social learning, self-control, subcultural; RAT visibility (slide 13)",
      "Limits: RAT does not define motivated offender (slide 128)",
      "Trait theories: skill vs impulsivity (slide 18)",
      "STT: some propositions hard to test"
     ],
     "model": "**Strongest support (slide 13):** social learning theory, self-control theory and subcultural theories have the most empirical support; lack of moral qualms, deviant peers and neutralisations are consistently linked to cyber-offending. From routine activity theory, **visibility** is linked to higher victimisation.\n\n| Theory | Main limitation (slides) |\n|---|---|\n| **Routine activity** | Does not define **who** the motivated offender is or why (slide 128) |\n| **Trait / self-control** | Sophisticated attacks need planning and skill, which fits poorly with impulsivity (slide 18) |\n| **Space transition** | Some propositions are difficult to test and fit only some cybercrimes |\n| **Rational choice** | Offenders have only bounded information and rationality (slide 41) |\n| **Labeling** | Explains continuation, not the first offence |\n\n[key] \"No single theory explains all cybercrime: routine activity explains the opportunity, learning and strain explain the motivation, and space transition explains why cyberspace changes behaviour.\""
    }
   ]
  },
  {
   "id": "c7-collab",
   "rank": 7,
   "t": "f7",
   "covers": [
    "f7"
   ],
   "marks": 10,
   "q": "Local and international collaboration in a bank malware attack: North Korea and crypto transactions",
   "scenario": "Malware injected into a Bangladeshi bank's SWIFT terminal sends fraudulent transfers to accounts in the Philippines, and part of the money is converted into cryptocurrency. Evidence points to a North Korean state-backed group, as in the 2016 Bangladesh Bank heist attributed to the Lazarus Group.",
   "parts": [
    {
     "marks": 3,
     "q": "How would the attack be investigated locally, and which Bangladeshi bodies must collaborate?",
     "points": [
      "Contain; preserve SWIFT terminal images, logs, RAM",
      "Stop payments: recipient banks, SWIFT, correspondent bank",
      "Bodies: Bangladesh Bank, BFIU, CID/CTTC, BGD e-GOV CIRT, NCSA, the bank's SOC",
      "Bangladesh Bank cybersecurity framework (NIST, ISO 27001)"
     ],
     "model": "[flow] Local investigation, first 24 hours\nIsolate the SWIFT terminals → Capture RAM and image the servers (hash) → Preserve SWIFT, firewall and database logs → Ask recipient and correspondent banks to stop or recall payments → Analyse the malware and timeline → Report and coordinate\n\n| Local body | Role |\n|---|---|\n| **The bank's SOC / IT security** | Contain, preserve logs, first response |\n| **Bangladesh Bank** | Regulator; enforces its cybersecurity framework for banks (NIST, ISO 27001; law deck slide 24) |\n| **BFIU** | Traces and freezes the money; links to foreign FIUs |\n| **CID Cyber Police Centre / DMP CTTC** | Criminal investigation and forensic lab |\n| **BGD e-GOV CIRT, NCSA** | Technical incident support; national coordination under the Cyber Security Act 2026 |\n| **Ministry of Foreign Affairs** | Diplomatic channel for state-backed attacks |"
    },
    {
     "marks": 4,
     "q": "Which international partners and mechanisms would you use, and how?",
     "points": [
      "Interpol (NCB Dhaka; Collaborative Platform; IGCI; crypto tracing; operations)",
      "FBI / foreign police; recipient-country FIUs via Egmont; SWIFT; correspondent banks",
      "MLA requests; crypto exchanges",
      "Treaties and forums: UN Convention 2024, Budapest (not party), FIRST"
     ],
     "model": "[hub] International collaboration around the IO\n= Bangladesh IO (CID)\nInterpol via NCB Dhaka | Cybercrime Collaborative Platform, IGCI Singapore, blockchain tracing (law deck slides 22–23)\nForeign police (e.g. FBI) | attribution, malware analysis, arrests\nFIUs via Egmont Group | trace and freeze money in the Philippines and elsewhere\nSWIFT and correspondent banks | stop, trace and recall payment messages\nCrypto exchanges | KYC data and freezing of wallets\nCSIRTs via FIRST | share malware indicators (law deck slide 21)\n\n| Mechanism | Use |\n|---|---|\n| **Police-to-police (Interpol)** | Fast information sharing, notices |\n| **Mutual legal assistance (MLA)** | Formal evidence the court will admit |\n| **UN Convention against Cybercrime (2024)** | 24/7 assistance, cross-border e-evidence sharing (law deck slide 20) |\n| **Budapest Convention (2001)** | Main cooperation treaty, but Bangladesh is **not a party** |"
    },
    {
     "marks": 3,
     "q": "What problems arise when the attacker is a state-backed group in a country with no treaty (North Korea), and the money moves through crypto? How can they be addressed?",
     "points": [
      "No treaty: no MLA, no extradition, no cooperation from the state",
      "Response: attribution with partners, sanctions, freeze at points of exit",
      "Crypto: mixers, chain-hopping → blockchain analysis, exchange freezes",
      "Lesson from 2016: partial recovery"
     ],
     "model": "| Problem | Why it is hard | Response |\n|---|---|---|\n| **No treaty with North Korea** | No MLA, no extradition, no cooperation from a state that backs the attackers | Work with partners who have evidence (FBI, other victims); public **attribution**; **UN sanctions** reporting; focus on recovering money, not arrests |\n| **State-backed group** | Highly skilled, well funded, hides behind proxies | Share indicators with CSIRTs and banks; harden SWIFT systems |\n| **Crypto conversion** | Mixers, chain-hopping, many wallets, fast cash-out | **Blockchain analysis** (Interpol support), alerts to exchanges, freeze at the point of cash-out |\n| **Speed** | Money moves within hours | Pre-agreed contacts with SWIFT, correspondent banks and FIUs |\n\n[tip] Quote the 2016 Bangladesh Bank heist: about US$81 million went through SWIFT to the Philippines; US authorities later charged a North Korean programmer linked to the Lazarus Group, and **only part of the money was recovered**. It shows why prevention and fast international contact matter.\n\n[key] \"Local agencies contain and preserve; international partners trace and freeze; where no treaty exists, attribution, sanctions and following the money are the remaining tools.\""
    }
   ]
  },
  {
   "id": "c8-gambling",
   "rank": 8,
   "t": "f8",
   "covers": [
    "f8"
   ],
   "marks": 10,
   "q": "Online gambling under Bangladesh's cyber laws: applicable laws, crypto transactions and dealing with local gamblers",
   "scenario": "Young people in Dhaka play on an offshore betting app promoted by Facebook influencers. Deposits go through bKash agents, some players use VPNs to reach blocked mirror sites, and winnings are paid out in USDT cryptocurrency.",
   "parts": [
    {
     "marks": 4,
     "q": "Which laws apply to this online gambling operation? Explain what each covers.",
     "points": [
      "Gambling Prevention Act 2026: 24 offence categories; Cyber Tribunal; enforcement tools",
      "Cyber Security Act 2026: June 2026 amendment removed standalone gambling offence",
      "MLPA 2012; Foreign Exchange Regulation Act 1947 (crypto)",
      "Telecommunication (Amendment) Act 2026: blocking, SIM data"
     ],
     "model": "| Law | What it covers here | Slide |\n|---|---|---|\n| **Gambling Prevention Act 2026** | **24 categories** of offences: operating, **participating in** or facilitating online gambling platforms and betting; **VPNs, proxies, mirror sites** to bypass blocks; **crypto, digital wallets, MFS, ghost SIMs, false NID** for gambling money; match-fixing; **promotion by influencers** and media | Law deck 15 |\n| **Enforcement under the Act** | Online offences tried in **Cyber Tribunals**; AI-driven monitoring; **National Digital Blacklist Database**; **NID–SIM–MFS linking** to freeze accounts; Inter-Agency Task Force with Interpol cooperation; warrantless device searches (criticised) | Law deck 16 |\n| **Cyber Security Act 2026** | A June 2026 amendment **removed the standalone online gambling offence**; still covers hacking, online fraud, unauthorised e-transactions | Law deck 4–5 |\n| **Money Laundering Prevention Act 2012** | Moving betting money through agents, hundi and crypto | — |\n| **Foreign Exchange Regulation Act 1947** | Bangladesh Bank treats crypto dealings as unauthorised foreign-exchange transactions | — |\n| **Telecommunication (Amendment) Act 2026** | BTRC blocking; misuse of SIM or device data is an offence | Law deck 11–12 |"
    },
    {
     "marks": 3,
     "q": "How would you investigate the crypto transactions, and which laws apply to them?",
     "points": [
      "Trace wallets on the blockchain; link to exchanges and P2P traders",
      "KYC requests to exchanges; freeze via BFIU/Interpol",
      "Link wallets to people through NID–SIM–MFS data and devices",
      "Laws: GPA 2026 (crypto for gambling), MLPA 2012, FERA 1947"
     ],
     "model": "[flow] Following the crypto money\nPayout wallet addresses from players' phones → Blockchain analysis of the flows → Identify exchanges and P2P traders → KYC requests to exchanges (via BFIU / Interpol) → Freeze wallets at cash-out → Link to bKash agents through NID–SIM–MFS data → Evidence for the Cyber Tribunal\n\n| Step | Evidence | Legal basis |\n|---|---|---|\n| Seize players' and agents' phones | Wallet apps, addresses, chats | Gambling Prevention Act 2026 (crypto use is an offence category) |\n| Trace on the blockchain | Transaction flow and timing | Interpol blockchain-analysis support (law deck 23) |\n| Exchange and P2P records | Identity of cash-out users | MLPA 2012; FERA 1947 |\n| Freeze and confiscate | Wallets, MFS balances | MLPA 2012; BFIU orders |"
    },
    {
     "marks": 3,
     "q": "What should be done about the local gamblers (the players)? Explain the legal position and the right response.",
     "points": [
      "Participation is an offence under GPA 2026",
      "Distinguish players from organisers, agents, promoters",
      "Enforcement: identify, freeze, prosecute proportionately in Cyber Tribunal",
      "Prevention and rehabilitation: awareness, counselling, family, blocking"
     ],
     "model": "**Legal position:** the Gambling Prevention Act 2026 makes **participating in** online gambling an offence, as well as operating, facilitating and promoting it (law deck slide 15).\n\n[layers] A proportionate response: heaviest on the organisers\nOrganisers and operators | full prosecution in the Cyber Tribunal; asset freezing; Interpol for offshore operators\nAgents and promoters | prosecution for facilitation and advertising; freeze MFS accounts; act against influencers\nPlayers (local gamblers) | warning, fine or prosecution as the Act allows; diversion for first-time young players\nPrevention | awareness campaigns, blocking and blacklists, counselling for gambling addiction, family support\n\n| Response to local gamblers | Why |\n|---|---|\n| Identify through NID–SIM–MFS links and seized devices | Evidence of participation |\n| Proportionate punishment | Players are often young and addicted, not organisers |\n| Counselling and treatment | Gambling addiction drives repeat offending |\n| Use players as witnesses | Their evidence leads to agents and operators |\n\n[key] \"Punish the organisers hardest, follow the crypto and MFS money to them, and treat local players with proportionate penalties plus prevention and rehabilitation.\""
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
  "scope": "8 scenario questions, 4 technical and 4 non-technical, answer any 5, each 10 marks in 3 parts. Technical: questions 1–4 (process and exhibits, artifacts and insider leaks, AI, locked devices). Non-technical: 5–8 (prevention, theories, collaboration, gambling laws)."
 }
});
