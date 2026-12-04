// Cyber Crime and Security (MCCJ 525) — the professor's final suggestions as 8 exam questions.
// Each question: 10 marks in 3 parts, built from the slides (digital forensics, AI, government data protection,
// criminology theory and cyber law decks).
HUB.add('quizzes', {
 "id": "cyber-final",
 "course": "cyber-crime",
 "title": "End-term — Cyber Crime and Security",
 "scope": "Final: the professor's final list of suggestions, organised into 8 questions (10 marks each, 3 parts): forensic process and exhibit handling; artifacts, tools and insider leaks; AI; locked devices; prevention of malware, phishing, social engineering and insider threats; criminological theories; local and international collaboration; online gambling laws. Answers follow the digital forensics, AI, government, criminology and cyber law decks. Every point carries its slide number in brackets, e.g. (slide 61) or (AI slide 7); points marked (not on slides) are extra knowledge from standard practice, to be written as your own point.",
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
   "why": "Points 1–2 of the final list: the five main steps; the first responder's four jobs (slide 17); on/off handling, isolation, documentation."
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
   "why": "Point 5 of the final list; mobile forensics slides 57, 61–66 and 29."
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
   "q": "The digital forensic process and handling exhibits at the scene (first responder)",
   "scenario": "(Based on the case study, Digital Forensics deck slide 32.) A company suspects an employee of stealing intellectual property. At his desk the first responder finds his corporate laptop switched on and connected to the office network, his mobile phone switched on and locked, and a desktop computer switched off. Some files are also synced to a cloud drive. In the original case, the devices were not isolated, a VPN auto-connected, a remote wipe was triggered and critical data was lost.",
   "parts": [
    {
     "marks": 4,
     "q": "Explain the five main steps of the digital forensic process, and show how they apply to the laptop (computer forensics), the phone (mobile forensics) and the cloud drive (cloud forensics).",
     "points": [
      "Define digital forensics (slide 2)",
      "Six stages (slide 6); five main steps (slide 63)",
      "How each step differs for computer, mobile, cloud (slides 6, 63, 74)",
      "Documentation runs through every step (slides 6, 55)"
     ],
     "model": "**Digital forensics** is the process of investigating digital devices for evidence; it involves collecting, preserving and analysing digital evidence, and its key goal is to **identify, recover and document evidence** (slide 2). Slide 6 shows six stages: identification, collection, preservation, analysis, documentation and presentation (slide 6). The mobile forensics process groups them into **five main steps**: identification, seizure, acquisition, analysis and reporting (slide 63). **Documentation runs through every step** (slides 6, 55).\n\n[flow] Diagram to draw: the five main steps (slide 63)\n1. Identification → 2. Preservation (seizure) → 3. Acquisition (collection) → 4. Analysis → 5. Reporting (presentation)\n\n**1. Identification.** The investigator decides which devices and accounts may hold evidence (slides 6, 63). Here, the laptop, the phone, the desktop and the cloud drive are identified, and each is recorded by make, model and serial number (slide 19); the phone is also recorded by its IMEI (slide 27).\n\n**2. Preservation (seizure).** The evidence is protected from change. The laptop is disconnected from the network (slide 18) and its RAM is captured (slide 21); the phone is placed in a Faraday bag or airplane mode (slide 64); for the cloud drive, the provider is asked to preserve the account through a legal request (slide 25) and snapshots, logs and metadata are captured (slide 74).\n\n**3. Acquisition (collection).** A forensic copy is made. For computers this is a bit-for-bit image through a write blocker, verified by a hash (slides 37–39); for phones, a logical, file-system or physical extraction with tools such as Cellebrite UFED (slides 62, 65, 66); for the cloud, an export of files, metadata and logs through APIs or platform tools such as Google Takeout and AWS logs (slide 51).\n\n**4. Analysis.** The copy, never the original, is examined (slide 56): file-system analysis, deleted-file recovery, memory and timeline analysis on the laptop (slides 40–42, 54); calls, texts, app logs, photos and GPS on the phone (slide 50); and correlation of virtual machines, storage and logs in the cloud (slide 74).\n\n**5. Reporting (presentation).** The findings are written in a clear, professional and legally admissible report that records every tool, version number, hash and step, so that it can withstand cross-examination (slide 55).\n\n| Step | Computer (slides 6, 37–42) | Mobile (slides 63–66) | Cloud (slides 51, 74) |\n|---|---|---|---|\n| Identification | PCs, disks, USBs, logs | Device type and OS | Locate cloud services and data |\n| Preservation | Isolate; capture RAM if on | Faraday bag; record lock and battery | Legal request; snapshots, logs, metadata |\n| Acquisition | Image + hash (FTK Imager) | UFED / XRY / Oxygen extraction | Google Takeout, AWS logs |\n| Analysis | File system, deleted files, RAM | Calls, SMS, apps, GPS | Correlate VMs, storage, logs (AWS CloudTrail) |\n| Reporting | Admissible report | Admissible report | Report + chain of access |"
    },
    {
     "marks": 3,
     "q": "What are the jobs of the first responder at a digital crime scene? How would you handle each device depending on whether it is found ON or OFF, and how would you isolate the devices?",
     "points": [
      "Four jobs (slide 17): secure the scene, document device condition, record time/people/actions, preserve on/off state",
      "How each job is done (slides 18–21)",
      "Phone: Faraday bag / airplane mode, no screen interaction, gloves, keep charged (slides 23, 28, 64)",
      "Isolation methods (slide 26); documentation (slides 19, 27)"
     ],
     "model": "### The jobs of the first responder (slide 17)\nSlide 17 gives four jobs of the first responder, and slides 18–21 explain how each is done:\n\n| Job (slide 17) | How it is done | Slides |\n|---|---|---|\n| **1. Secure the scene and prevent device access** | Keep everyone, including the suspect, away from the devices; **disconnect from networks** (pull Ethernet, disable Wi-Fi); check for **VPN, remote desktop and sync** that could trigger a wipe; put phones in **Faraday bags**; label each device and keep them separate | 17, 18 |\n| **2. Photograph and document device condition** | Record **make, model and serial number**; connected ports and peripherals (USBs, external drives, cable positions); **on/off and logged-in state** with screen photos; any **signs of tampering**; for phones, the **IMEI** and the SIM's **ICCID** | 19, 27 |\n| **3. Record time, people present and actions taken** | Note the time, everyone present and **every action** taken; documenting every step keeps the **chain of custody** | 16, 17 |\n| **4. Preserve the digital state (powered on/off)** | Do not switch on a device that is off; if it is on, **capture RAM and active sessions first**; use **write blockers**; pack media in **tamper-evident, anti-static bags** | 20, 21 |\n\nFor **mobile phones**: airplane mode or a Faraday bag at once (slides 23, 64); **do not unlock, swipe or touch the screen** unless trained and authorised (slide 23); wear **gloves** to keep fingerprints and DNA (slide 64); photograph the phone with its surroundings, such as cables and the SIM card (slide 64); record whether it is on, locked or low on battery (slide 64).\n\n[flow] Diagram to draw: the first responder's four jobs (slide 17)\nSecure the scene → Document device condition → Record time, people, actions → Preserve on/off state → Chain of custody\n\nThe rule at a digital scene is **\"on stays on, off stays off\"**: switching an off device on may alter data or trigger destructive scripts (slide 20), while cutting the power of a running device loses volatile data in RAM (slide 21).\n\n### Handling by state\n| Device | Found ON | Found OFF |\n|---|---|---|\n| **Laptop** | Photograph the screen (slide 19); disconnect from the network and check VPN and sync (slide 18); **capture RAM and active sessions first** with FTK Imager or Belkasoft (slides 21, 38); record running processes and connections (slide 21); then image it as a static acquisition (slide 38) | — |\n| **Phone** | **Faraday bag** or airplane mode at once (slides 23, 64); do not unlock or swipe (slide 23); record lock state, battery and SIM (slides 23, 64); keep it charged above 50% (slide 28) | Keep it off (slide 20), bag it and label it (slide 20) |\n| **Desktop** | — | **Keep it off** (slide 20); label and log it (slide 20); image it with a write blocker (slide 37) |\n\n### Isolation (slide 26)\nIsolation stops remote wiping, syncing and tracking, which is exactly what went wrong in the slide 32 case. Slide 26 lists the methods: an EMI-shielded enclosure or room, airplane mode, operating without a SIM or with a forensic or cloned SIM, a signal jammer, a StrongHold box, Faraday bags and cages, aluminium foil, or asking the service provider to disable the account. Because isolation shortens battery life, start with a full battery (slide 26).\n\n[flow] Diagram to draw: if the device is ON\nPhotograph screen → Isolate from network → Capture RAM → Document processes → Image → Label and bag\n\n[flow] Diagram to draw: if the device is OFF\nKeep it OFF → Photograph and document → Label → Bag → Image in the lab with a write blocker"
    },
    {
     "marks": 3,
     "q": "Explain how the first responder preserves the exhibits and delivers them to the forensic lab. What went wrong in the slide 32 case, and how would correct handling have prevented the loss?",
     "points": [
      "Label with unique ID, tamper-evident anti-static bags, evidence log (slide 20)",
      "Chain of custody from scene to lab (slide 16)",
      "Lab: image with write blocker, hash, work on the copy (slides 37–39, 56)",
      "Slide 32: no isolation → VPN → remote wipe; common mistakes (slide 31)"
     ],
     "model": "The first responder is described as the **\"gatekeeper of digital truth\"**: what is done in the first few moments can preserve the evidence that solves the case or destroy it beyond recovery (slide 17).\n\n### Preservation and delivery to the lab\n1. **Label and log** every device with a unique identifier and keep a detailed evidence log (slide 20).\n2. **Package** each item in **anti-static, tamper-evident evidence bags** (slide 20); phones go in Faraday bags (slides 23, 64).\n3. **Keep the chain of custody**: document every step from collection to analysis so that the evidence cannot be said to have been tampered with (slide 16).\n4. **Transport** the exhibits securely, keeping phones charged and isolated *(not on slides)*.\n5. At the lab, the examiner makes a **bit-for-bit image through a write blocker** and **hashes** the original and the copy (slides 37–39); the original and working copies are stored separately (slide 37), and all analysis is done on the copy (slide 56).\n\n[flow] Diagram to draw: scene to lab\nSecure scene → Document → Isolate → Capture RAM (if ON) → Label + bag → Evidence log + chain of custody → Transport → Lab: image + hash → Analyse copy\n\n### What went wrong in the slide 32 case\n| What happened (slide 32) | Correct handling |\n|---|---|\n| The responder **failed to isolate** the laptop and phone | Disconnect the network and bag the phone at once (slide 18) |\n| A **VPN auto-connected** | Check for VPN, remote desktop and sync settings (slide 18) |\n| A **remote wipe** was triggered | A Faraday bag or airplane mode blocks remote wipes (slides 23, 26) |\n| **Critical data was lost** | Capture RAM first and image the disk before the evidence can change (slides 21, 37) |\n\nThese are the **common mistakes** listed on slide 31: failing to document actions, powering on suspect devices, not isolating devices from networks, using unverified tools and mishandling the chain of custody (slide 31). The key takeaway is that immediate, proper scene handling is essential to preserve digital evidence (slide 32).\n\n[key] \"The slide 32 case shows that the first few minutes decide the case: isolate first, capture what is volatile, document everything and keep the chain of custody unbroken from the scene to the lab.\""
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
   "q": "Forensic artifacts, FTK and EnCase, and establishing an insider leak",
   "scenario": "(Based on the case study, Digital Forensics deck slide 58.) A company executive is suspected of leaking confidential files to a competitor. He used his office laptop and the company's cloud storage, and the leak appears to have happened after business hours.",
   "parts": [
    {
     "marks": 3,
     "q": "Which devices and data would you preserve in this cloud-linked case, and why?",
     "points": [
      "Endpoint laptop: browser data, RAM, disk image (slides 21, 37–39, 42, 49)",
      "Cloud account: files, metadata with timestamps, logs, by legal request (slides 25, 51)",
      "Network and server logs (slides 22, 52)",
      "Why act fast: cloud challenges (slide 71)"
     ],
     "model": "Although the confidential files are stored in the cloud, the **endpoint device is still a key exhibit**, because it shows who used the account and from which device *(not on slides)*. The investigator must therefore preserve **both sides**.\n\n**1. The office laptop (endpoint).** It holds synced cloud content (slide 50), browser history, cookies and cached emails (slide 49) and, if it is running, RAM with unsaved documents, passwords and session keys (slide 42). It is isolated, its RAM is captured and its disk is imaged and hashed (slides 21, 37–39).\n\n**2. The cloud account.** The files and their **metadata with timestamps** (creation, access, modification), login data, IP history and account activity are obtained through **legal channels** such as warrants, subpoenas or MLATs, working with the service provider (slide 25). APIs or platform tools such as Google Takeout and AWS logs are used, and the access method and chain of access are documented (slide 51).\n\n**3. Network and server logs.** Logs from routers, firewalls and servers are collected and exported in their original format (slide 22); network traffic analysis shows how data left the system (slide 52).\n\n[layers] Diagram to draw: what to preserve in a cloud-linked case\nNetwork | router, firewall and server logs (slides 22, 52)\nCloud account | files, metadata and timestamps, login IPs (slides 25, 51)\nEndpoint laptop | browser data, RAM, disk image (slides 21, 37–42, 49)\nThe leaked files | the evidence\n\n**Why act quickly:** cloud data is hard to control. It may be stored in another jurisdiction, shared with other tenants, changed dynamically or encrypted, and the investigator depends on the provider (slide 71), so it must be preserved before it can be altered or deleted."
    },
    {
     "marks": 4,
     "q": "Which artifacts would you look for (timestamps, MAC address, USB history, files and a memory dump), where are they found, and how do FTK and EnCase reveal them?",
     "points": [
      "Timestamps: file metadata, cloud metadata (slides 25, 40)",
      "MAC address and USB: Windows registry (slides 47–48)",
      "Files and deleted files: file system, carving (slides 40–41)",
      "Memory dump: capture and Volatility (slide 42)",
      "Workflow inside EnCase/FTK (slides 37, 44–46)"
     ],
     "model": "An **artifact** is a trace left on a system by a user's activity; the slides show registry files as a key source (slides 43, 53). In an insider case, the investigator looks for artifacts that show what was accessed, copied and sent out, and when.\n\n| Artifact | Where it is found | What it proves | Slide |\n|---|---|---|---|\n| **Timestamps** (last access, created, modified) | File-system metadata; cloud file metadata | **When** a file was opened, copied or uploaded | 25, 40 |\n| **MAC address** | Windows **registry** | **Which device** was connected to the network | 48 |\n| **USB history** | Windows **registry** (USB drive entries) | **Which USB drive** was plugged in | 47 |\n| **Files and deleted files** | File system; carving of fragments when data is deleted | Which documents were accessed, hidden or deleted | 40, 41 |\n| **Memory dump** | RAM of the running laptop | Active processes, unsaved documents, passwords, session keys | 42 |\n| **Browser and email artifacts** | Browsing history, cookies, cached emails, attachments | That files were **sent out** | 49 |\n\n### How the tools reveal them\n**FTK Imager** creates the bit-for-bit image with hash verification (slide 37) and captures RAM (slide 42). **EnCase** analyses the image (slides 44–45): the examiner browses the evidence, runs a **keyword search** for the confidential file names (slide 46), and reads the **registry** for the USB history (slide 47) and the MAC address (slide 48). The **memory dump** is analysed with **Volatility** (slide 42), and email and browser evidence with tools such as Magnet AXIOM (slides 42, 58) or Internet Evidence Finder (slide 49). Results are cross-checked with more than one tool (slide 56).\n\n[flow] Diagram to draw: the examiner's workflow in EnCase / FTK\nLoad image → Verify hash → Browse evidence → Keyword search → Registry (USB, MAC) → File metadata and timestamps → Memory (Volatility) → Report\n\n[trap] \"MAC\" has two meanings: the **MAC address** is the network card's identifier (slide 48), while **MAC times** are the Modified, Accessed and Created timestamps of a file *(not on slides)*. Mentioning both shows depth."
    },
    {
     "marks": 3,
     "q": "Using the slide 58 case study, explain how the investigator establishes that the executive leaked the files.",
     "points": [
      "Slide 58 chain: FTK Imager → Autopsy → AXIOM → metadata and timeline",
      "Timeline correlation (slide 54)",
      "Prove access, exfiltration, timing, attribution (not on slides)",
      "Integrity: hashes, documentation (slides 39, 55)"
     ],
     "model": "In the slide 58 case, the leak was established because **several tools produced independent evidence that pointed to the same conclusion** (slide 58):\n\n1. **FTK Imager** was used to **clone the drive** (slide 58).\n2. **Autopsy** revealed **suspicious document access** (slide 58).\n3. **Magnet AXIOM** recovered **browser evidence showing that the files were sent through webmail** (slide 58).\n4. **Metadata and timeline reconstruction** proved that **it all happened after business hours** (slide 58).\n\nTimeline analysis correlates events from emails, logs, files and browser history into a chronology that tells the story (slide 54).\n\n[timeline] Diagram to draw: the reconstructed timeline (times illustrative)\n19:02 | Confidential files opened (Autopsy, file timestamps)\n19:10 | Files copied into an archive (file system)\n!19:16 | Archive sent through webmail (AXIOM, browser history)\n19:25 | Laptop logged off; office closed since 18:00 (logs, timeline)\n\nTo prove an insider leak, the answer can be organised under four headings *(not on slides)*, each backed by slide evidence:\n\n| What must be proved | Evidence |\n|---|---|\n| **Access**: he opened the files | Document access found by Autopsy; file timestamps (slides 40, 58) |\n| **Exfiltration**: the files left the company | Webmail evidence from AXIOM (slide 58); USB history in the registry (slide 47) |\n| **Timing**: after business hours | Metadata and timeline reconstruction (slides 54, 58) |\n| **Attribution**: it was him | His account and his laptop's MAC address (slide 48) |\n\nFinally, the **integrity** of the evidence is protected by hashes (slide 39), documentation of every tool, version and step, and a legally admissible report (slide 55). As slide 58 concludes, \"the tools worked together to build a solid case.\"\n\n[key] \"An insider leak is established when independent artifacts from different tools agree on one timeline that ties the files' exit to the suspect.\""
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
   "scenario": "(Based on the example, AI in Criminal Investigation deck slide 23.) Investigators are examining a large-scale online banking fraud involving thousands of transactions and terabytes of logs and emails. The attackers used AI-written phishing emails and malware that keeps changing its code.",
   "parts": [
    {
     "marks": 3,
     "q": "Why is AI needed for high-speed analysis of big data in this investigation? Explain machine learning, deep learning and natural language processing.",
     "points": [
      "Data-volume crisis (AI slides 7–8)",
      "ML, DL, NLP (AI slide 11)",
      "Applications (AI slides 9–10)",
      "Benefits: speed, scale, patterns, automation, early detection (AI slide 20)"
     ],
     "model": "*In this question, slide numbers refer to the AI in Criminal Investigation deck unless another deck is named.*\n\nModern cyber investigations face a **data-volume crisis** (slide 8). Cases involve terabytes and petabytes of logs, backups and cloud storage; manual review of everything is practically impossible, leading to delays and missed evidence; investigators must move from \"finding everything\" to **\"finding what matters\"**; and the scale of the data makes automated, intelligent analysis inevitable (slide 8). The sheer volume of data has become a bottleneck for human analysts (slide 7).\n\nAI uses three main techniques (slide 11):\n1. **Machine learning (ML)** analyses large datasets without explicit programming and learns from experience to recognise patterns and make predictions (slide 11). In this case it can identify unusual financial transactions (slide 10).\n2. **Deep learning (DL)** is a subset of ML that trains multi-layered neural networks, simulating the human brain (slide 11). It supports image and video analysis and the detection of new malware variants (slide 19).\n3. **Natural language processing (NLP)** is the automated analysis, interpretation and generation of human language (slide 11). It can analyse posts and messages for indicators relevant to the investigation (slide 9).\n\nThe goal is to enhance speed, accuracy and efficiency to manage the data-volume crisis (slide 11).\n\n[hub] Diagram to draw: benefits of AI (slide 20)\n= AI analysis\nSpeed | much faster than manual review\nScale | millions of records, logs and files\nPattern recognition | relationships humans miss\nAutomation | fewer repetitive tasks\nEarly detection | suspicious activity found sooner\nInvestigation support | organises evidence, generates leads"
    },
    {
     "marks": 4,
     "q": "Why is it difficult to identify and classify an attack carried out with AI? Using the slide 23 example, explain how AI-assisted analysis helps the investigators.",
     "points": [
      "Behaviour, not signatures (AI slide 19); adversarial AI, deepfakes (AI slides 25–26)",
      "AI-written phishing, polymorphic malware (not on slides)",
      "Slide 23: analyse records, detect patterns, link accounts and devices, group events, timeline, flag files, visualise",
      "AI-assisted process (AI slide 21)"
     ],
     "model": "### Why AI-driven attacks are hard to classify\n• Malware that **keeps changing its code** has no stable signature, which is why machine-learning models must identify new or sophisticated malware variants **by their behaviour rather than simple signatures** (slide 19).\n• Criminals use **adversarial AI** to evade detection or poison forensic data, and deliberately manipulate data to deceive AI models (slides 25–26).\n• **Deepfakes**, AI-generated audio, images and video, make evidence authentication harder (slide 25); Interpol lists AI-driven scams and deepfakes among its key threats (Law slide 22).\n• **AI-written phishing** is fluent and personalised, so it lacks the spelling mistakes that once exposed it *(not on slides)*.\n• The speed and scale of the attack produce more data than human analysts can review (slides 7–8).\n\n### How AI-assisted analysis helps (slide 23)\nIn the slide 23 banking-fraud example, AI can:\n1. **Analyse the transaction records.**\n2. **Detect unusual transaction patterns.**\n3. **Identify related accounts and devices.**\n4. **Group potentially connected events.**\n5. **Build a timeline** of the activity.\n6. **Flag relevant communications or files** for human review.\n7. **Help investigators visualise** relationships between suspects, accounts, devices and transactions.\n\nThe investigators then **verify these findings** using original records and legally obtained evidence (slide 23). AI also helps classify malware and identify similarities between malicious programs (slide 9), and can connect IP addresses, domains, accounts, devices and transactions for attribution (slide 9).\n\n[flow] Diagram to draw: AI-assisted investigation process (slide 21)\nCyber incident → Evidence collection → Data processing → AI-assisted analysis → Pattern identification → Human investigation → Verification → Legal assessment"
    },
    {
     "marks": 3,
     "q": "How can AI predict future attacks and support threat intelligence? What are the limits of relying on AI?",
     "points": [
      "Proactive / predictive forensics (AI slide 27)",
      "Attribution links; AI-driven threat detection (AI slide 9; Gov slide 19)",
      "Limits: false positives, bias, black box, privacy, integrity, over-reliance (AI slides 24–26)",
      "Human role (AI slide 22)"
     ],
     "model": "### Prediction and threat intelligence\nAI makes investigation **proactive rather than reactive**: slide 27 describes **proactive forensics**, using AI and machine learning for predictive analytics to anticipate and prevent attacks (slide 27). AI detects anomalies and hidden connections (slide 19) and connects IP addresses, domains, accounts, devices and transactions (slide 9), so the indicators of a campaign can be recognised early (slide 20). Learning attackers' patterns to predict likely next targets and sharing alerts with banks is how this is used in threat intelligence *(not on slides)*. Governments are also adopting **AI-driven threat detection** (Gov slide 19), and tighter integration of forensic tools, security monitoring and AI platforms is expected (slide 27).\n\n[cycle] Diagram to draw: AI-driven threat-intelligence cycle (built from slides 9, 19, 27)\nCollect indicators → Correlate across sources → Identify patterns and campaigns → Predict likely targets → Share alerts and block\n= Proactive defence\n\n### Limits of AI (slides 24–26)\n1. **False positives and false negatives**: AI may wrongly identify or overlook evidence (slide 25).\n2. **Bias**: skewed training data or system design can produce unfair or unreliable results (slides 25, 26).\n3. **The black-box problem**: if a model cannot explain why it flagged something, its output is hard to defend; explainable AI (XAI) is crucial (slide 26), and courts are still deciding how to admit AI-derived evidence (slide 26).\n4. **Privacy**: processing personal data requires legal authority and safeguards (slide 25).\n5. **Evidence integrity**: AI analysis must not compromise authenticity or the chain of custody (slide 25).\n6. **Over-reliance**: an AI result must not be treated as proof without corroboration (slide 25); human oversight is needed (slide 24).\n\n[key] Slide 22: \"AI finds patterns and assists analysis; investigators establish facts and make accountable decisions.\""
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
   "scenario": "In an online-fraud case, police seize the suspect's iPhone and Android phone. Both are locked with a passcode, the iPhone is still switched on, and the suspect refuses to reveal the codes. The investigators need his messages and payment records.",
   "parts": [
    {
     "marks": 3,
     "q": "Why is a locked device a challenge in mobile forensics?",
     "points": [
      "Four challenges on slide 61: encryption, device diversity, rapid updates, cloud integration",
      "Locked and proprietary operating systems (AI slide 7)",
      "Tool limits: encrypted data, newest devices (slide 57)",
      "Extra: BFU/AFU, wrong-attempt delays and wipes (not on slides)"
     ],
     "model": "A locked smartphone is one of the biggest obstacles in mobile forensics: the spread of smartphones made it necessary to develop techniques for extracting data from **locked and proprietary operating systems** (AI slide 7). Slide 61 lists four challenges:\n\n1. **Encryption.** Modern devices use strong encryption, such as the **iOS Secure Enclave** and **Android Full Disk Encryption**, which hinders data access (slide 61). Without the passcode, the data cannot be read.\n2. **Device diversity.** Variations in hardware and operating system, such as Android fragmentation across Samsung and Xiaomi, complicate tool compatibility (slide 61).\n3. **Rapid updates.** Frequent operating-system and app updates require forensic tools to adapt quickly (slide 61).\n4. **Cloud integration.** Data stored in iCloud or Google Drive may be inaccessible without credentials or legal access (slide 61).\n\nThe tools themselves also have limits: they may fail to detect encrypted data and may not support the newest devices or OS versions (slide 57).\n\n**Additional points (not on slides):**\n5. **Lock state (BFU and AFU).** If the phone has been restarted and not unlocked since (**before first unlock, BFU**), most data stays encrypted; if it has stayed on since the owner last unlocked it (**after first unlock, AFU**), more data can be extracted *(not on slides)*. This is why the iPhone must not be switched off.\n6. **Protection against guessing.** After wrong attempts the device imposes delays, and some devices erase themselves after too many failures *(not on slides)*.\n\n[hub] Diagram to draw: why a locked phone is hard (slide 61)\n= Locked phone\nEncryption | Secure Enclave, Android FDE\nDevice diversity | Samsung, Xiaomi, many OS versions\nRapid updates | tools must keep adapting\nCloud integration | iCloud, Google Drive need legal access"
    },
    {
     "marks": 4,
     "q": "Name and explain the techniques used to unlock or bypass a locked device, and the tools and equipment used for each.",
     "points": [
      "Types of mobile forensics: physical, logical, file system, cloud (slide 62)",
      "Acquisition methods: manual, logical, physical (chip-off), cloud (slide 65)",
      "Tools: Cellebrite UFED, Oxygen, Magnet AXIOM, XRY (slide 66); Elcomsoft and others (slide 29)",
      "Extra: brute force, exploit bypass, JTAG/ISP (not on slides)"
     ],
     "model": "On the slides, getting data from a locked phone is covered through the **types of mobile forensics** (slide 62), the **data acquisition methods** (slide 65) and the **mobile forensic tools** (slides 29, 50, 66). The investigator first identifies the device type and operating system, because iOS and Android need different extraction methods (slides 50, 63).\n\n### Acquisition methods (slides 62, 65)\n1. **Manual acquisition**: interacting with the device to screenshot or document visible data (slide 65). It is done only by trained and authorised staff (slide 23), and on a locked phone it shows only what is on the lock screen.\n2. **Logical acquisition**: using tools to extract user data via backups, such as iTunes, or APIs, such as Android Backup (slide 65); it gets user-accessible data like contacts, SMS and app data (slide 62).\n3. **File-system acquisition**: targeting specific partitions, such as /data on Android, for deeper analysis including app databases (slide 62).\n4. **Physical acquisition**: a **full memory dump** or **chip-off**, removing the storage chip, for comprehensive data access (slide 65); it creates a bit-by-bit image including system files and deleted data (slide 62).\n5. **Cloud acquisition**: retrieving data from cloud services using credentials or legal requests, often with specialised tools (slide 65), such as synced backups and photos (slide 62), obtained through warrants, subpoenas or MLATs (slide 25).\n\n[flow] Diagram to draw: acquisition methods, from least to most invasive (slide 65)\nManual → Logical (backup / API) → File system (partitions) → Physical (memory dump, chip-off) → Cloud in parallel\n\n### Tools on the slides\n| Tool | What the slides say | Slide |\n|---|---|---|\n| **Cellebrite UFED** | Industry standard for logical and physical extractions; supports thousands of device models | 66 (also 29, 50) |\n| **Oxygen Forensics** | Cloud data extraction; decrypting app data such as WhatsApp and Telegram | 66 (also 50) |\n| **Magnet AXIOM** | Integrates device and cloud data for analysis and visualisation | 66 |\n| **XRY (MSAB)** | Logical and physical extractions with detailed reporting | 66 (also 29) |\n| **Elcomsoft, iXAM, Secure View, MOBILedit** | Acquisition, examination and reporting tools | 29, 50 |\n\n### Additional unlocking techniques used in practice *(not on slides)*\n• **Lawful access to the passcode**: by consent, a court order, or biometric unlocking where the law allows *(not on slides)*.\n• **Brute-force passcode recovery** with tools such as GrayKey and Cellebrite Premium *(not on slides)*.\n• **Exploit-based lock-screen bypass**, for example bootloader flaws or Qualcomm EDL mode, which stops working once the flaw is patched *(not on slides)*.\n• **JTAG and ISP**: reading memory through test points on the circuit board *(not on slides)*; chip-off itself is on slide 65.\n• On modern encrypted phones, a physical or chip-off image may still need the key, because of encryption (slide 61).\n\n| Method | Slide | Tools / equipment |\n|---|---|---|\n| Logical | 62, 65 | Cellebrite UFED, XRY, Oxygen |\n| File system | 62 | Cellebrite UFED, Magnet AXIOM |\n| Physical / chip-off | 62, 65 | UFED, XRY; chip reader |\n| Cloud | 25, 62, 65 | Oxygen, Magnet AXIOM; legal request |\n| Brute force / bypass / JTAG, ISP | not on slides | GrayKey, Cellebrite Premium, JTAG/ISP boxes |"
    },
    {
     "marks": 3,
     "q": "How should the first responder preserve a locked device so that unlocking remains possible, and what safeguards must be followed?",
     "points": [
      "Keep ON and charged, Faraday bag (slides 23, 26, 28, 64)",
      "Do not touch the screen (slide 23)",
      "Legal authority, proportionality (slide 16)",
      "Document attempts; hash the extraction (slides 55, 87)"
     ],
     "model": "The way a locked phone is handled at the scene decides whether it can be opened later.\n\n1. **Keep it switched on and charged.** Removing the battery may cause data loss, and most devices need more than 50% charge before an acquisition (slide 28), so the responder keeps it on a power bank. A phone that stays on remains in the AFU state, in which more data can be extracted *(not on slides)*.\n2. **Isolate it.** A Faraday bag or airplane mode blocks remote access, wiping or data alteration (slides 23, 26, 64). Isolation drains the battery faster, so it must start fully charged (slide 26).\n3. **Do not interact with it.** The responder must not unlock, swipe or interact with the device unless trained and authorised (slide 23). Wrong attempts can trigger delays or a wipe *(not on slides)*.\n4. **Record its state.** Note whether it is on, locked or low on battery, and photograph the device and its surroundings (slide 64); record its make, model, IMEI and the SIM's ICCID (slide 27).\n5. **Follow legal safeguards.** Personal data may not be accessed without legal authorisation, and only the data necessary for the case should be examined (proportionality, slide 16).\n6. **Document every step.** Each tool, version, process step and hash is recorded (slide 55), and hashes verify the integrity of the extraction (slides 39, 87), so that the defence cannot argue that the acquisition altered the evidence.\n\n[flow] Diagram to draw: route for a locked phone\nSeize: keep ON + Faraday bag + power bank → Identify make, model, OS, IMEI → Logical / file-system extraction → Physical / chip-off → Cloud acquisition by legal request → Hash and document\n\n[key] \"A locked phone must be kept isolated, powered and untouched, and examined only by lawful, documented forensic methods.\""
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
   "scenario": "(Based on the examples in the Government Cybersecurity deck, slide 15.) Staff of a city's online tax office receive deceptive emails asking them to \"verify\" their passwords; one email carries a malware attachment that could lock the tax system with ransomware; a caller posing as IT support asks for an OTP. Separately, a former employee still has access to taxpayer records.",
   "parts": [
    {
     "marks": 4,
     "q": "Explain malware, phishing and social engineering, and set out the do's and don'ts a person should follow to protect themselves before an attack.",
     "points": [
      "Definitions: phishing and social engineering, ransomware, malware and zero-days (Gov slide 15)",
      "Do's: training, MFA, strong passwords, encryption, updates (Gov slides 14, 17–18)",
      "Don'ts: unknown links/attachments, sharing OTP/PIN, unknown USBs (not on slides)",
      "Red flags: authority, urgency, reward or fear (not on slides)"
     ],
     "model": "*In this question, slide numbers refer to the Cybersecurity & Data Protection in Government deck.*\n\nSlide 15 lists the common cyber threats to government agencies (slide 15):\n• **Phishing and social engineering**: deceptive emails or messages designed to trick employees into revealing sensitive information. They can lead to credential theft and malware installation, and are often the **initial attack vector for larger breaches** (slide 15). Social engineering works on people rather than machines, for example a caller posing as IT support *(not on slides)*.\n• **Ransomware**: malicious software that encrypts government data and demands a ransom for decryption; it can paralyse healthcare, transport and emergency services, for example a city's entire online tax system being locked down (slide 15).\n• **Malware and zero-day exploits**: malicious software designed to infiltrate systems undetected; zero-day vulnerabilities are exploited before patches are available, to gain long-term unauthorised access (slide 15).\n\n| Threat | Do | Don't |\n|---|---|---|\n| **Malware** | Keep software up to date (slide 14); encrypt sensitive data (slide 14); use antivirus and keep offline backups *(not on slides)* | Open unexpected attachments; install cracked software; plug in unknown USB drives *(not on slides)* |\n| **Phishing** | Use multi-factor authentication and strong passwords (slides 14, 17, 18); check the sender's real address and link *(not on slides)* | Click links in unexpected emails or SMS; enter passwords on a page reached from a link *(not on slides)* |\n| **Social engineering** | Attend training to recognise phishing attempts (slides 14, 18); use secure communication channels (slide 17); verify a caller through a known official number *(not on slides)* | Share an OTP, PIN or password; share data without authorisation (slide 17); obey \"urgent\" requests without checking *(not on slides)* |\n\n[triangle] Diagram to draw: the three tricks attackers use (not on slides)\nAuthority | \"I am from IT / the bank\"\nUrgency | \"Your account closes in 10 minutes\"\nReward or fear | \"You have won\" / \"You will be fined\"\n= Stop and verify\n\nSlide 14 sums up the best practices: regular security training, multi-factor authentication, strong passwords, encrypting sensitive data and keeping software up to date (slide 14). Locking devices and limiting what is shared on social media also help *(not on slides)*."
    },
    {
     "marks": 3,
     "q": "What should a person do immediately after falling victim, for example after opening the malicious attachment or sharing a password?",
     "points": [
      "Respond and recover: plan in place (Gov slides 3, 8, 18)",
      "Report incidents promptly (Gov slide 17)",
      "Disconnect; change passwords; MFA; contact bank/MFS; preserve evidence (not on slides)",
      "Don'ts after: pay ransom, delete evidence, stay silent (not on slides)"
     ],
     "model": "Cybersecurity is not foolproof, so there must be a plan to respond to incidents (slide 8); agencies should keep a detailed **incident-response plan** (slide 18) and follow tested plans with clear roles and communication (slide 3). For the individual victim, speed matters:\n\n1. **Disconnect** the device from the internet to stop data leaving and malware spreading *(not on slides)*.\n2. **Change passwords** from a clean device, starting with email and banking, and turn on multi-factor authentication (slides 14, 18).\n3. **Call the bank or mobile-financial-service hotline** to block cards and accounts if financial details were shared *(not on slides)*.\n4. **Scan and clean** the device, or reset it after the evidence has been saved *(not on slides)*.\n5. **Preserve evidence**: screenshots of the email or message, the sender, the link and the time *(not on slides)*.\n6. **Report** any suspicious activity or incident promptly to the supervisor or IT department (slide 17), and to the police cyber unit *(not on slides)*.\n7. **Warn contacts** not to open messages from the compromised account *(not on slides)*.\n\n[cycle] Diagram to draw: the risk-management cycle (slide 3)\nIdentify → Protect → Detect → Respond → Recover\n= Lessons feed back into the next cycle\n\n[flow] Diagram to draw: the first hour after an attack (not on slides)\nDisconnect → Change passwords + MFA → Call bank / MFS → Clean device → Save evidence → Report (IT, police) → Warn contacts\n\n| Don't after an attack | Why |\n|---|---|\n| Pay a ransom | It funds crime and does not guarantee recovery *(not on slides)* |\n| Delete the messages | They are evidence *(not on slides)* |\n| Stay silent | Reporting incidents is every employee's duty (slide 17) |"
    },
    {
     "marks": 3,
     "q": "What measures should the organisation take to prevent insider threats before a problem occurs?",
     "points": [
      "Insider threat: current or former staff; intentional or accidental (Gov slide 15)",
      "Least privilege, role-based access, MFA (Gov slides 4, 18–19)",
      "Monitoring (Gov slide 3); audits (Gov slides 4, 18); training, reporting (Gov slide 17)",
      "DLP, offboarding (not on slides)"
     ],
     "model": "An **insider threat** is a security breach caused by **current or former employees, contractors or partners**. It may be **intentional**, such as sabotage, or **accidental**, such as mishandling sensitive data, and it is often difficult to detect and prevent (slide 15). The former employee in this scenario is an example of the danger.\n\n1. **Least privilege and role-based access.** Role-based access and least privilege limit who can see and use citizen records (slide 4); only authorised personnel can access sensitive data (slide 19).\n2. **Strong authentication.** Multi-factor authentication adds a layer beyond usernames and passwords (slides 18, 19).\n3. **Monitoring.** Networks and systems are monitored continuously to spot anomalies early (slide 3); data-loss-prevention tools block files leaving by email, USB or cloud *(not on slides)*.\n4. **Training and a reporting culture.** Employees are trained to handle data properly, avoid unauthorised sharing and report suspicious activity promptly (slide 17); employees are \"often the weakest link\" (slide 19).\n5. **Governance and audits.** Clear data ownership and accountability, independent audits and compliance reviews (slide 4), and regular security audits and vulnerability assessments (slide 18).\n6. **Prompt offboarding.** Access is removed on the day an employee leaves, which would have prevented the risk in this scenario *(not on slides)*.\n\n[layers] Diagram to draw: layers of insider-threat prevention\nPeople | training, reporting culture (slide 17)\nGovernance | data ownership, audits (slides 4, 18)\nAccess | least privilege, role-based access, MFA (slides 4, 18, 19)\nMonitoring | continuous monitoring (slide 3)\nExit | revoke access when staff leave (not on slides)\nSensitive data | taxpayer records\n\n[key] \"Insider threats are prevented by giving people only the access they need, watching how that access is used, training them, and removing it the moment they leave.\""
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
   "scenario": "The following statements are taken from the research examples on the Cybercrime and Criminological Theory slides. Identify the theory that each supports and justify your choice.",
   "parts": [
    {
     "marks": 4,
     "q": "Identify and justify the theory supporting each statement: (i) Students who \"add strangers\" online are more likely to be cyberstalked (Reyns, Henson and Fisher, 2011). (ii) Association with deviant peers was the best predictor of software piracy and of high-school students' hacking (Morris and Higgins, 2009; Marcum et al., 2014). (iii) Scammers create attractive fake profiles on matrimonial sites to deceive prospective bridegrooms. (iv) Hackers seeking financial information attack banks rather than colleges.",
     "points": [
      "(i) Routine activity theory: three elements, VIVA, guardianship (Crim slides 107, 120–127)",
      "(ii) Social learning / differential association (Crim slides 22, 26–27)",
      "(iii) Space transition theory, proposition 2 (Crim slides 96–97)",
      "(iv) Rational choice: decisions vary by crime type (Crim slides 32, 42)"
     ],
     "model": "*In this question, slide numbers refer to the Criminology Theory and Cyber Crime deck.*\n\n**(i) Routine activity theory (Cohen and Felson, 1979).** Crime occurs when a **motivated offender**, a **suitable target** and the **absence of capable guardians** converge in space and time (slide 107). A target's suitability depends on **VIVA**: value, inertia, visibility and accessibility (slides 121–125). Reyns, Henson and Fisher applied the theory to cyberstalking of 974 college students, and among the online-proximity variables only **\"adding strangers\"** was significantly related to victimisation (slide 120): it raises the student's **visibility and accessibility** to a motivated offender (slides 124–125).\n\n**(ii) Social learning and differential association theory (Akers; Sutherland).** Criminal behaviour is **learned through interaction with others** (slide 26); a person becomes delinquent through an excess of definitions favourable to violating the law (slide 22). Morris and Higgins found differential association to be the single best predictor of self-reported software piracy, and Marcum et al. found that deviant peer association was responsible for hacking by rural high-school students (slide 27).\n\n**(iii) Space transition theory (Jaishankar, 2008).** Proposition 2 states that **identity flexibility, dissociative anonymity and the lack of a deterrence factor** in cyberspace give offenders the choice to commit cybercrime (slide 96). People can assume a false identity, a **\"fake avatar\"**, and matrimonial fraud, where scammers create an attractive profile to dupe prospective bridegrooms, is the slide's own example (slide 97).\n\n**(iv) Rational choice theory (Cornish and Clarke, 1986).** The decision to offend is shaped by the perceived costs and benefits of the crime (slide 32). Because **decision-making varies by crime type**, hackers in pursuit of financial information are more likely to attack a bank than a college (slide 42).\n\n[triangle] Diagram to draw: routine activity theory, statement (i) (slide 107)\nMotivated offender | the cyberstalker\nSuitable target | a visible, accessible student\nAbsence of capable guardian | no privacy settings, no awareness (slides 126–127)\n= CRIME"
    },
    {
     "marks": 3,
     "q": "\"A security guard at a Dallas hospital, known online as 'Ghost Exodus', used his job to plant malicious code in the hospital's computers.\" (slides 55–56) Which perspectives explain this case? Justify with more than one theory.",
     "points": [
      "White-collar crime (Sutherland): at work, in his job role (Crim slides 54–56)",
      "Labeling theory: the 'hacker' label (Crim slides 44, 57–59), applied as our own reading",
      "Rational choice: insiders know the security (Crim slide 42); routine activity (Crim slide 107)",
      "Space transition prop. 5: insider threat (Crim slide 102)"
     ],
     "model": "This case can be explained by several perspectives at once:\n\n1. **White-collar crime (Sutherland).** The slides use this case to show that some cybercrime is white-collar crime, \"a crime committed by a person of respectability and high social status in the course of his occupation\" (slide 54). It is white-collar because **it was committed at work** and **as part of his employment role** (slide 56).\n2. **Labeling theory (Becker, 1963).** Publicly defining someone as deviant can change their identity and increase later deviance (slide 44). Turgeman-Goldschmidt found that people labelled \"hackers\" may respond to the label and see themselves as different from mainstream users (slides 58–59). The slides do not apply labeling to this case; reading the \"Ghost Exodus\" identity this way is our own interpretation *(not on slides)*.\n3. **Rational choice and routine activity.** Inside offenders know enough about their organisation's security to decide how and when to strike without being detected (slide 42). His job gave him access to a suitable target with no capable guardian watching (slide 107).\n4. **Space transition theory, proposition 5.** Jaishankar identifies the **insider threat** as a major problem: a disgruntled employee can harm a company by spying, sabotage or leaking information through cyberspace (slide 102).\n\n[hub] Diagram to draw: one case, several theories\n= Ghost Exodus case\nWhite-collar crime | at work, in his job role (slide 56)\nLabeling | the \"hacker\" identity (slides 57–59)\nRational choice / routine activity | insider knowledge, opportunity (slides 42, 107)\nSpace transition (prop. 5) | the insider in cyberspace (slide 102)"
    },
    {
     "marks": 3,
     "q": "Which theories have the strongest empirical support in explaining cybercrime, and what are the limitations of these theories?",
     "points": [
      "Social learning, self-control, subcultural; RAT visibility (Crim slide 13)",
      "Limits: RAT (Crim slide 128), trait (Crim slide 18), STT (Crim slide 88), rational choice (Crim slide 41)",
      "Conclusion: combine theories"
     ],
     "model": "According to slide 13, **social learning theory, self-control theory and subcultural theories** have received the most empirical attention and support. A lack of moral qualms, association with deviant peers and neutralisations are consistently associated with a wide range of cyber-offending, and from routine activity theory, **increased visibility** is associated with higher cyber-victimisation and offending (slide 13).\n\nEach theory, however, has limits:\n\n| Theory | Limitation | Slide |\n|---|---|---|\n| **Routine activity** | Does not define who the \"motivated offender\" is or why some people are more motivated than others | 128 |\n| **Trait / self-control** | Sophisticated attacks need sustained focus, planning and technical skill, which sit uneasily with purely impulsive explanations; opportunity and peers also shape offending | 18 |\n| **Space transition** | Some propositions are difficult to test and may fit only certain cybercrimes | 88 |\n| **Rational choice** | Offenders act with \"bounded rationality\" and rarely know the full extent of the target's security | 41 |\n| **Labeling** | Explains continued offending better than the first act | *(not on slides)* |\n\n[key] \"No single theory explains all cybercrime: routine activity explains the opportunity, social learning explains how the skills and attitudes are learned, and space transition explains why cyberspace changes behaviour.\""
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
   "scenario": "Malware injected into a Bangladeshi bank's SWIFT payment terminal sends fraudulent transfers to accounts in the Philippines, and part of the money is converted into cryptocurrency. The evidence points to a North Korean state-backed group, as in the 2016 Bangladesh Bank heist, which was attributed to the Lazarus Group. (The 2016 case is not on the slides.)",
   "parts": [
    {
     "marks": 3,
     "q": "How would the attack be investigated locally, and which Bangladeshi bodies must work together?",
     "points": [
      "Contain and preserve: isolate terminals, capture RAM, image, hash, logs (DF slides 18, 21–22, 37–39)",
      "Bangladesh Bank framework; CERT/CSIRT coordination (Law slide 24); NCSA (Law slide 4)",
      "Stop payments; BFIU, CID, CTTC, MoFA (not on slides)"
     ],
     "model": "*In this question, slide numbers refer to the Cyber Laws and Strategies deck unless another deck is named.*\n\nThe local investigation must **contain the attack, preserve the evidence and stop the money** at the same time.\n\n1. **Contain and preserve.** The SWIFT terminals and servers are disconnected from the network (DF slide 18); RAM is captured (DF slide 21); the systems are imaged and hashed (DF slides 37–39); and logs from routers, firewalls and servers are exported in their original format (DF slide 22).\n2. **Stop the payments.** The bank immediately asks the recipient and correspondent banks to stop or recall the transfers *(not on slides)*.\n3. **Analyse.** The malware is analysed and a timeline of the intrusion is built (DF slides 42, 54).\n\n| Local body | Role | Source |\n|---|---|---|\n| **Bangladesh Bank** | Enforces a Cybersecurity Framework for banks and financial institutions based on NIST and ISO 27001 | Slide 24 |\n| **National Cyber Security Agency (NCSA)** | Coordinates policy, incident response and critical-infrastructure protection under the Cyber Security Act 2026 | Slide 4 |\n| **CERT/CSIRT bodies** | Coordinate threat response and recovery with government, industry and academia | Slide 24 |\n| **The bank's security team** | First response, containment, log preservation | *(not on slides)* |\n| **BFIU** | Traces and freezes the funds; contacts foreign financial intelligence units | *(not on slides)* |\n| **CID Cyber Police Centre / DMP CTTC** | Criminal investigation and forensic laboratory | *(not on slides)* |\n| **Ministry of Foreign Affairs** | Diplomatic channel for a state-backed attack | *(not on slides)* |\n\nThe banking sector is critical information infrastructure: Bangladesh has identified 37 CIIs (slide 24), and the Cyber Security Act 2026 covers hacking, malware and unauthorised e-transactions (slide 4).\n\n[flow] Diagram to draw: local response\nIsolate terminals → Capture RAM and image → Preserve logs → Stop / recall payments → Analyse malware and timeline → Coordinate (Bangladesh Bank, NCSA, CSIRT, police)"
    },
    {
     "marks": 4,
     "q": "Which international partners and mechanisms would be used, and how?",
     "points": [
      "Interpol: Collaborative Platform, IGCI, crypto tracing, operations (Law slides 22–23)",
      "FIRST and CSIRTs (Law slide 21); bilateral and multilateral partners (Law slide 25)",
      "Treaties: UN Convention 2024; Budapest (Law slide 20)",
      "FBI, Egmont FIUs, SWIFT, exchanges, MLA (not on slides)"
     ],
     "model": "Because the money and the attackers are outside Bangladesh, the investigation depends on international cooperation (slides 20–25).\n\n1. **Interpol** targets cyber-enabled financial crime (slide 22). Its restricted **Cybercrime Collaborative Platform – Operation** supports active investigations from the **Interpol Global Centre for Innovation (IGCI) in Singapore**; it supports member countries with **blockchain analysis** of cryptocurrency crimes; and its cross-border operations, such as HAECHI, seize illicit assets (slide 23). Interpol also works with regional partners such as Europol (slide 22).\n2. **FIRST** brings together computer security incident response teams to share vulnerability details and coordinate incident response (slide 21).\n3. **Bilateral and multilateral partners**: Bangladesh works with partners such as Estonia on CERT operations and with UNDP on cross-border cyber threats (slide 25).\n4. **Foreign law-enforcement agencies**, such as the FBI, help with attribution and malware analysis *(not on slides)*.\n5. **Financial intelligence units**, through the Egmont Group, trace and freeze funds in the Philippines *(not on slides)*.\n6. **SWIFT, the correspondent bank and cryptocurrency exchanges** stop and recall payments, provide customer (KYC) data and freeze wallets *(not on slides)*.\n7. **Mutual legal assistance (MLA)** requests obtain formal evidence that a Bangladeshi court will admit *(not on slides)*.\n\n[hub] Diagram to draw: international collaboration\n= Bangladesh investigation\nInterpol | Collaborative Platform, IGCI, crypto tracing (slides 22–23)\nCSIRTs (FIRST) | share indicators (slide 21)\nTreaties | UN Convention 2024 (slide 20)\nPartners | Estonia, UNDP (slide 25)\nFIUs, SWIFT, exchanges | trace and freeze funds (not on slides)\n\n**Treaties:** the **UN Convention against Cybercrime (2024)** is the first comprehensive global treaty on cybercrime and provides a framework for international cooperation, **24/7 law-enforcement assistance** and cross-border sharing of electronic evidence. The **Budapest Convention (2001)** is the most influential foundational treaty and sets up real-time investigative cooperation networks (slide 20). Bangladesh is not a party to the Budapest Convention *(not on slides)*."
    },
    {
     "marks": 3,
     "q": "What problems arise because the attackers are in North Korea, a country with no treaty or cooperation, and because the money moved through cryptocurrency? How can investigators respond?",
     "points": [
      "No MLA, no extradition, state protection (not on slides)",
      "Crypto tracing: Interpol blockchain analysis (Law slide 23)",
      "Mixers, chain-hopping; sanctions; 2016 heist (not on slides)",
      "Focus on following the money and prevention"
     ],
     "model": "**The problem of a no-treaty state.** Bangladesh has no mutual legal assistance or extradition arrangement with North Korea, and a state that backs the attackers will not cooperate, so arrest and trial are unrealistic *(not on slides)*. Treaties such as the UN Convention only work between states that cooperate (slide 20).\n\n**The problem of cryptocurrency.** The money can be split across many wallets, passed through mixers, moved between cryptocurrencies (\"chain-hopping\") and cashed out quickly abroad *(not on slides)*. Against this, Interpol supports member countries on cryptocurrency crime with **blockchain analysis** and trains law enforcers (slide 23).\n\n| Problem | Response |\n|---|---|\n| No treaty, no extradition | Work with partner countries that hold evidence; publicly attribute the attack; report to UN sanctions bodies *(not on slides)* |\n| State-backed, skilled group | Share indicators through CSIRTs and FIRST (slide 21); strengthen banks' security under the Bangladesh Bank framework (slide 24) |\n| Crypto laundering | Interpol blockchain analysis (slide 23); freeze funds at the point of cash-out *(not on slides)* |\n| Speed of transfers | 24/7 law-enforcement assistance under the UN Convention (slide 20) |\n\n**The 2016 lesson** *(not on slides)*. About US$81 million was sent through SWIFT to the Philippines; United States authorities later charged a North Korean programmer linked to the Lazarus Group, but only part of the money was recovered. Where the attackers cannot be arrested, investigators must concentrate on **following the money** and on **prevention**.\n\n[key] \"Local agencies contain and preserve; international partners trace and freeze; where no treaty exists, attribution, sanctions and following the money are the remaining tools.\""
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
   "scenario": "Young people in Dhaka play on an offshore betting app promoted by Facebook influencers. They deposit money through bKash agents, use VPNs to reach blocked mirror sites, and receive their winnings in USDT cryptocurrency.",
   "parts": [
    {
     "marks": 4,
     "q": "Which laws apply to this online gambling operation? Explain what each covers.",
     "points": [
      "Gambling Prevention Act 2026: 24 categories (Law slide 15); enforcement (Law slide 16)",
      "Cyber Security Act 2026: gambling offence removed; blocking (Law slides 4–5)",
      "Telecommunication (Amendment) Act 2026: SIM and device data (Law slides 11–12)",
      "MLPA 2012; Foreign Exchange Regulation Act 1947 (not on slides)"
     ],
     "model": "*In this question, slide numbers refer to the Cyber Laws and Strategies deck.*\n\n**1. The Gambling Prevention Act 2026** is the main law. It defines **24 categories** of gambling offences (slide 15), including:\n• **operating, participating in or facilitating** online gambling platforms, virtual casinos and sports betting (slide 15);\n• using or providing **VPNs, proxies, mirror sites**, cloud hosting or CDNs to bypass gambling blocks (slide 15);\n• using **cryptocurrency, digital wallets, mobile financial services, ghost SIMs or false NID** data for gambling transactions (slide 15);\n• match-fixing and spot-fixing (slide 15);\n• producing or taking part in misleading **promotions and advertisements**, including by celebrities, influencers and media houses (slide 15).\n\n**Enforcement:** online gambling offences are tried directly in the **Cyber Tribunals**; the authorities use AI-driven digital monitoring, a **National Digital Blacklist Database** and an integrated **NID–SIM–MFS linking system** to detect and freeze accounts and block sites; and an **Inter-Agency Task Force** can cooperate internationally, for example with Interpol, and search devices without a warrant on suspicion, a power criticised by civil-liberties advocates (slide 16).\n\n**2. The Cyber Security Act 2026.** A June 2026 amendment (Act No. 99 of 2026) **removed the standalone online gambling offence** from this Act (slide 4), so gambling is charged under the Gambling Prevention Act. The Act still covers hacking, online fraud and unauthorised e-transactions (slide 4), and allows content blocking without a prior court order, subject to Cyber Tribunal review within three days (slide 5).\n\n**3. The Telecommunication (Amendment) Act 2026** adjusts BTRC's licensing and enforcement role (slide 11) and makes the misuse of SIM or device registration data an offence (slide 12).\n\n**4. The Money Laundering Prevention Act 2012** applies to moving the betting money through agents, hundi and crypto *(not on slides)*.\n\n**5. The Foreign Exchange Regulation Act 1947** applies because Bangladesh Bank treats cryptocurrency dealings as unauthorised foreign-exchange transactions *(not on slides)*.\n\n[layers] Diagram to draw: the legal framework for online gambling\nGambling Prevention Act 2026 | the gambling offences (24 categories), Cyber Tribunals (slides 15–16)\nCyber Security Act 2026 | gambling offence removed; blocking, fraud (slides 4–5)\nTelecom (Amendment) Act 2026 | BTRC, SIM and device data (slides 11–12)\nMLPA 2012 and FERA 1947 | proceeds and crypto (not on slides)\nThe betting operation | operators, agents, promoters, players"
    },
    {
     "marks": 3,
     "q": "How would investigators trace the crypto transactions, and which laws apply to them?",
     "points": [
      "Seize phones: wallet apps and addresses (DF slides 62–66)",
      "Interpol blockchain analysis (Law slide 23); NID–SIM–MFS link (Law slide 16)",
      "Exchanges, KYC, freezing at cash-out (not on slides)",
      "Laws: GPA 2026 crypto category (Law slide 15); MLPA, FERA (not on slides)"
     ],
     "model": "Cryptocurrency appears anonymous, but every transaction is recorded on a public blockchain, so it can be traced *(not on slides)*.\n\n1. **Seize the phones** of players and agents and extract wallet apps, wallet addresses and chats with mobile forensic tools (DF slides 62–66).\n2. **Trace the transactions** with blockchain analysis; Interpol supports member countries with this capability (slide 23).\n3. **Identify the exchanges and peer-to-peer traders** where the crypto is converted into taka or dollars *(not on slides)*.\n4. **Request KYC records** from the exchanges to identify the people behind the wallets *(not on slides)*.\n5. **Freeze** linked accounts using the NID–SIM–MFS linking system, which is designed to detect and freeze accounts (slide 16).\n6. **Link** the wallets to the bKash agents through the same NID–SIM–MFS data (slide 16).\n\n[flow] Diagram to draw: following the crypto money\nWallet address on phone → Blockchain analysis → Exchange or P2P trader → KYC request → Identity of the person → Freeze funds → Evidence for the Cyber Tribunal\n\n**Applicable law:** using cryptocurrency for gambling transactions is itself one of the offence categories in the **Gambling Prevention Act 2026** (slide 15), and these offences are tried in the Cyber Tribunals (slide 16). Moving the proceeds is money laundering under the **MLPA 2012**, and dealing in crypto breaches the **Foreign Exchange Regulation Act 1947** *(not on slides)*."
    },
    {
     "marks": 3,
     "q": "What should be done about the local gamblers, the young players? Explain the legal position and the appropriate response.",
     "points": [
      "Participation is an offence under GPA 2026 (Law slide 15)",
      "Identify via NID–SIM–MFS; blacklist and blocking (Law slide 16)",
      "Proportionate penalties, counselling, players as witnesses (not on slides)",
      "Promoters and influencers are also offenders (Law slide 15)"
     ],
     "model": "**Legal position.** The Gambling Prevention Act 2026 makes not only operating, facilitating and promoting but also **participating in** online gambling an offence (slide 15). The local players have therefore committed an offence, and they can be identified through the NID–SIM–MFS linking system (slide 16) and their seized phones.\n\n**Appropriate response.** The response should be **proportionate**, with the heaviest action against those who organise and profit from the operation *(not on slides)*:\n\n[layers] Diagram to draw: a proportionate response\nOperators | prosecution in the Cyber Tribunal (slide 16); Interpol for offshore operators (slide 16)\nAgents and promoters | facilitation and advertising offences (slide 15)\nPlayers | participation offence (slide 15); diversion for young first-time players (not on slides)\nPrevention | blocking and blacklist (slide 16); awareness and counselling (not on slides)\n\n1. **Identify** the players through the NID–SIM–MFS link, the blacklist database and seized devices (slide 16).\n2. **Apply proportionate penalties**, taking into account that many players are young and some are addicted *(not on slides)*.\n3. **Offer counselling and treatment**, because gambling addiction drives repeat offending *(not on slides)*.\n4. **Use the players as witnesses**, because their evidence leads to the agents and operators *(not on slides)*.\n5. **Prevent** further gambling through blocking sites and the National Digital Blacklist Database (slide 16) and awareness campaigns *(not on slides)*.\n\n[key] \"The law punishes participation, but the strongest action belongs against the operators, agents and promoters, with proportionate penalties and rehabilitation for local players.\""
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
