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
   "q": "The digital forensic process and handling exhibits at the scene (first responder)",
   "scenario": "(Based on the case study, Digital Forensics deck slide 32.) A company suspects an employee of stealing intellectual property. At his desk the first responder finds his corporate laptop switched on and connected to the office network, his mobile phone switched on and locked, and a desktop computer switched off. Some files are also synced to a cloud drive. In the original case, the devices were not isolated, a VPN auto-connected, a remote wipe was triggered and critical data was lost.",
   "parts": [
    {
     "marks": 4,
     "q": "Explain the five main steps of the digital forensic process, and show how they apply to the laptop (computer forensics), the phone (mobile forensics) and the cloud drive (cloud forensics).",
     "points": [
      "Define digital forensics",
      "Five steps: identification, preservation, acquisition, analysis, reporting",
      "How each step differs for computer, mobile, cloud (slides 6, 63, 74)",
      "Documentation runs through every step"
     ],
     "model": "**Digital forensics** is the process of investigating digital devices to identify, recover and document evidence in a way that is acceptable in court (slide 2). Whatever the device, the investigator follows the same five main steps, and **documentation runs through every step**. This is why slide 6 shows six stages: identification, collection, preservation, analysis, documentation and presentation.\n\n[flow] Diagram to draw: the five main steps\n1. Identification → 2. Preservation (seizure) → 3. Acquisition (collection) → 4. Analysis → 5. Reporting (presentation)\n\n**1. Identification.** The investigator decides which devices and accounts may hold evidence. Here, the laptop, the phone, the desktop and the cloud drive are identified, and each is recorded by make, model and serial number; the phone is also recorded by its IMEI.\n\n**2. Preservation (seizure).** The evidence is protected from change. The laptop is disconnected from the network and its RAM is captured; the phone is placed in a Faraday bag or airplane mode (slide 64); for the cloud drive, the provider is asked to preserve the account through a legal request, because a cloud server cannot be physically seized (slides 25, 74).\n\n**3. Acquisition (collection).** A forensic copy is made. For computers this is a bit-for-bit image through a write blocker, verified by a hash (slides 37–39); for phones, a logical, file-system or physical extraction with tools such as Cellebrite UFED (slides 62, 65); for the cloud, an export of files, metadata and logs obtained through the provider (slide 51).\n\n**4. Analysis.** The copy, never the original, is examined: file-system analysis, deleted-file recovery, memory and timeline analysis on the laptop; calls, messages, app data and locations on the phone; and correlation of virtual machines, metadata and storage logs in the cloud (slide 74).\n\n**5. Reporting (presentation).** The findings are written in a clear, professional and legally admissible report that records every tool, version, hash and step, so that it can withstand cross-examination (slide 55).\n\n| Step | Computer (slide 6) | Mobile (slide 63) | Cloud (slide 74) |\n|---|---|---|---|\n| Identification | PCs, disks, USBs, logs | Device type and OS | Provider, account, data location |\n| Preservation | Isolate; on stays on, off stays off | Faraday bag; record lock and battery | Legal preservation request; snapshots |\n| Acquisition | Image + hash (FTK Imager) | UFED / AXIOM extraction | Provider export (Takeout, AWS logs) |\n| Analysis | File system, registry, RAM | Calls, SMS, apps, GPS | Logs, metadata, VMs (CloudTrail) |\n| Reporting | Admissible report | Admissible report | Report + chain of access |"
    },
    {
     "marks": 3,
     "q": "What are the jobs of the first responder at a digital crime scene? How would you handle each device depending on whether it is found ON or OFF, and how would you isolate the devices?",
     "points": [
      "Four jobs (slide 17): secure the scene, document device condition, record time/people/actions, preserve on/off state",
      "On stays on, off stays off; running laptop: isolate, capture RAM first",
      "Phone: Faraday bag / airplane mode, no screen interaction, gloves, keep charged",
      "Isolation methods (slide 26); documentation (slides 19, 27)"
     ],
     "model": "### The jobs of the first responder (slide 17)\nThe first responder is the first trained officer to reach the scene. Slide 17 gives four jobs, and slides 18–21 explain how each is done:\n\n| Job (slide 17) | How it is done | Slides |\n|---|---|---|\n| **1. Secure the scene and prevent device access** | Keep everyone, including the suspect, away from the devices; **disconnect from networks** (pull Ethernet, disable Wi-Fi); check for **VPN, remote desktop and sync** that could trigger a wipe; put phones in **Faraday bags**; label each device and keep them separate | 18 |\n| **2. Photograph and document device condition** | Record **make, model and serial number**; connected ports and peripherals (USBs, external drives, cable positions); **on/off and logged-in state** with screen photos; any **signs of tampering**; for phones, the **IMEI** and the SIM's **ICCID** | 19, 27 |\n| **3. Record time, people present and actions taken** | Note the time of arrival, everyone present and **every action** the responder takes, with timestamps; this log starts the **chain of custody** | 16–17 |\n| **4. Preserve the digital state (powered on/off)** | **On stays on, off stays off**; if on, **capture RAM and active sessions first**; never power on a suspect device; use **write blockers**; pack media in **tamper-evident, anti-static bags** | 20–21 |\n\nFor **mobile phones** (slides 23, 64): airplane mode or a Faraday bag at once; **do not unlock, swipe or touch the screen**; wear **gloves** to keep fingerprints and DNA; photograph the phone with its surroundings (cables, SIM); record lock state and battery.\n\n[flow] Diagram to draw: the first responder's four jobs\nSecure the scene → Document device condition → Record time, people, actions → Preserve on/off state → Chain of custody\n\nThe first rule at a digital scene is **\"on stays on, off stays off\"**, because switching a running device off destroys volatile data in RAM, while switching an off device on changes data and can trigger destructive scripts (slides 20–21).\n\n### Handling by state\n| Device | Found ON | Found OFF |\n|---|---|---|\n| **Laptop** | Photograph the screen; disconnect from the network (pull Ethernet, disable Wi-Fi, check VPN and sync); **capture RAM and active sessions first** with FTK Imager or Belkasoft; record running processes and connections; then shut down | — |\n| **Phone** | Put it in a **Faraday bag** or airplane mode at once; do not unlock or swipe; record lock state, battery and SIM; keep it charged above 50% | Keep it off, bag it and label it |\n| **Desktop** | — | **Keep it off**; do not switch it on; label it and send it for imaging with a write blocker |\n\n### Isolation\nIsolation stops remote wiping, syncing and tracking, which is exactly what went wrong in the slide 32 case. Slide 26 lists the methods: Faraday bags and cages, shielded rooms, airplane mode, a forensic or cloned SIM, a signal jammer, a StrongHold box, aluminium foil, or asking the service provider to disable the account. Because isolation drains the battery, the phone must start with a full charge.\n\n[flow] Diagram to draw: if the device is ON\nPhotograph screen → Isolate from network → Capture RAM → Document processes → Shut down → Label and bag\n\n[flow] Diagram to draw: if the device is OFF\nKeep it OFF → Photograph and document → Label → Bag → Image in the lab with a write blocker"
    },
    {
     "marks": 3,
     "q": "Explain how the first responder preserves the exhibits and delivers them to the forensic lab. What went wrong in the slide 32 case, and how would correct handling have prevented the loss?",
     "points": [
      "Label with unique ID, tamper-evident anti-static bags, evidence log",
      "Chain of custody from scene to lab",
      "Lab: check seal, image with write blocker, hash",
      "Slide 32: no isolation → VPN → remote wipe; common mistakes (slide 31)"
     ],
     "model": "The first responder is described as the **\"gatekeeper of digital truth\"**: what is done in the first few minutes can preserve the evidence that solves the case or destroy it beyond recovery (slide 17).\n\n### Preservation and delivery to the lab\n1. **Label and log** every device with a unique identifier and enter it in the evidence log (slide 20).\n2. **Package** each item in **anti-static, tamper-evident evidence bags**; phones go in Faraday bags (slide 20).\n3. **Start the chain of custody**: record who collected the item, when and where, and sign every hand-over (slide 16).\n4. **Transport** the exhibits securely, keeping phones charged and isolated.\n5. At the lab, the seal is checked and the item is logged in; the examiner makes a **bit-for-bit image through a write blocker** and **hashes** the original and the copy (slides 37–39), and all analysis is done on the copy (slide 56).\n\n[flow] Diagram to draw: scene to lab\nSecure scene → Document → Isolate → Capture RAM (if ON) → Label + bag → Evidence log + chain of custody → Transport → Lab: check seal → Image + hash → Analyse copy\n\n### What went wrong in the slide 32 case\n| What happened | Correct handling |\n|---|---|\n| The responder **did not isolate** the laptop and phone | Disconnect the network and bag the phone at once (slide 18) |\n| A **VPN auto-connected** | Check for VPN, remote desktop and sync settings before anything else (slide 18) |\n| A **remote wipe** was triggered | A Faraday bag or airplane mode blocks remote commands (slides 23, 26) |\n| **Critical data was lost** | Capture RAM and image the disk before the evidence can change (slide 21) |\n\nThese are the **common mistakes** listed on slide 31: failing to document, powering on suspect devices, not isolating devices from networks, using unverified tools and mishandling the chain of custody.\n\n[key] \"The slide 32 case shows that the first few minutes decide the case: isolate first, capture what is volatile, document everything and keep the chain of custody unbroken from the scene to the lab.\""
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
      "Endpoint laptop: synced files, browser sessions, credentials, RAM",
      "Cloud account: files, metadata with timestamps, logs, by legal request",
      "Network and server logs",
      "Why both: who and from which device; cloud volatility (slide 71)"
     ],
     "model": "Although the confidential files are stored in the cloud, **the endpoint device is still the key exhibit**, because it shows who used the account and from which device. The investigator must therefore preserve **both sides**.\n\n**1. The office laptop (endpoint).** It holds synced cloud folders, cached copies of files, browser sessions and cookies, saved credentials, sync-application logs and, if it is running, RAM with open documents and active sessions. It is isolated, its RAM is captured and its disk is imaged and hashed (slides 21, 37–39).\n\n**2. The cloud account.** The files and their **metadata with timestamps** (creation, access, modification), login IP addresses, download and sharing logs and snapshots are obtained through **legal channels** such as warrants, subpoenas or MLATs, and with the provider's cooperation (slide 25). Tools such as Google Takeout and AWS logs are used, and every access step is documented (slide 51).\n\n**3. Network and server logs.** Proxy, firewall and email-gateway logs show whether data left the network; they are exported in their original format (slide 22).\n\n[layers] Diagram to draw: what to preserve in a cloud-linked case\nNetwork | proxy, firewall and mail-gateway logs\nCloud account | files, metadata and timestamps, login IPs, sharing logs (legal request)\nEndpoint laptop | synced folders, browser sessions, credentials, RAM\nThe leaked files | the evidence\n\n**Why act quickly:** cloud data is difficult to control. It may be stored in another country, shared with other tenants, changed automatically or encrypted (slide 71), so the investigator must preserve it before it can be altered or deleted."
    },
    {
     "marks": 4,
     "q": "Which artifacts would you look for (timestamps, MAC address, USB history, files and a memory dump), where are they found, and how do FTK and EnCase reveal them?",
     "points": [
      "Timestamps: file metadata, cloud metadata",
      "MAC address and USB: Windows registry (slides 47–48)",
      "Files and deleted files: file system, carving",
      "Memory dump: capture and Volatility",
      "Workflow inside EnCase/FTK (slides 44–46)"
     ],
     "model": "An **artifact** is a trace left on a system by a user's activity. In an insider case, the investigator looks for artifacts that show what was accessed, copied and sent out, and when.\n\n| Artifact | Where it is found | What it proves | Slide |\n|---|---|---|---|\n| **Timestamps** (created, modified, accessed) | File-system metadata; cloud file metadata; logs | **When** a file was opened, copied or uploaded | 25, 40 |\n| **MAC address** | Windows **registry** network profiles; router logs | **Which device** was connected to the network | 48 |\n| **USB history** | Registry (**USBSTOR**): make, serial number, connection times | **Which USB drive** was plugged in, and when | 47 |\n| **Files and deleted files** | File system; unallocated space (carving) | Which documents were accessed, hidden or deleted | 40–41 |\n| **Memory dump** | RAM of the running laptop | Open documents, passwords, session keys, malware running in memory | 42 |\n| **Browser and webmail artifacts** | History, cache, cookies, webmail traces | That files were **sent out** by webmail | 49 |\n\n### How the tools reveal them\n**FTK Imager** creates the bit-for-bit image, verifies the hash and captures RAM (slides 37, 42). **EnCase** is used to analyse the image: the examiner loads the evidence, browses the folder tree, runs a **keyword search** for the confidential file names (slide 46), and opens the **registry** to read the USB history (slide 47) and the MAC address (slide 48). The **memory dump** is analysed with **Volatility** (slide 42), and browser evidence with **Magnet AXIOM**.\n\n[flow] Diagram to draw: the examiner's workflow in EnCase / FTK\nLoad image → Verify hash → Browse evidence tree → Keyword search → Registry (USB, MAC) → File metadata and timestamps → Memory (Volatility) → Bookmark findings → Report\n\n[trap] \"MAC\" has two meanings: the **MAC address** is the network card's identifier, while **MAC times** are the Modified, Accessed and Created timestamps of a file. Mentioning both shows depth."
    },
    {
     "marks": 3,
     "q": "Using the slide 58 case study, explain how the investigator establishes that the executive leaked the files.",
     "points": [
      "Slide 58 chain: FTK Imager → Autopsy → AXIOM → metadata and timeline",
      "Prove access, exfiltration, timing, attribution",
      "Timeline correlation (slide 54); independent sources agree",
      "Integrity: hashes, documentation"
     ],
     "model": "In the slide 58 case, the leak was established because **several tools produced independent evidence that pointed to the same conclusion**:\n\n1. **FTK Imager** was used to **clone the drive**, producing a verified copy for analysis.\n2. **Autopsy** revealed **suspicious access to the confidential documents**.\n3. **Magnet AXIOM** recovered **browser evidence showing that the files were sent through webmail**.\n4. **Metadata and timeline reconstruction** proved that **all of this happened after business hours**.\n\n[timeline] Diagram to draw: the reconstructed timeline (times illustrative)\n19:02 | Confidential files opened (Autopsy, file timestamps)\n19:10 | Files copied and compressed into an archive (file system)\n!19:16 | Archive attached and sent through personal webmail (AXIOM, browser history)\n19:25 | Laptop logged off; office closed since 18:00 (logs, timeline)\n\nTo establish an insider leak, the investigator must prove four things, each with its own evidence:\n\n| What must be proved | Evidence |\n|---|---|\n| **Access**: he opened the files | File-access timestamps (Autopsy, EnCase) |\n| **Exfiltration**: the files left the company | Webmail or cloud upload (AXIOM), USB in the registry |\n| **Timing**: outside normal behaviour | After-hours activity on the timeline (slide 54) |\n| **Attribution**: it was him | His login, his laptop's MAC address, his account |\n\nFinally, the **integrity** of the evidence is protected by hashes, documentation of every tool and step, and a clear report (slide 55). As slide 58 concludes, \"the tools worked together to build a solid case.\"\n\n[key] \"An insider leak is established when independent artifacts from different tools agree on one timeline that ties the files' exit to the suspect.\""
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
      "Data-volume crisis (slide 8)",
      "ML, DL, NLP (slide 11)",
      "Benefits: speed, scale, patterns, automation, early detection (slide 20)"
     ],
     "model": "Modern cyber investigations face a **data-volume crisis** (slide 8). A single case can involve terabytes or even petabytes of logs, backups and cloud data, and manual review of everything is practically impossible, causing delays and missed evidence. Investigators must therefore move from \"finding everything\" to **\"finding what matters\"**, and the scale of the data makes automated, intelligent analysis inevitable.\n\nArtificial intelligence uses three main techniques (slide 11):\n1. **Machine learning (ML)** analyses large datasets without explicit programming and learns from experience to recognise patterns and make predictions. In this case it can flag unusual transactions among thousands of normal ones.\n2. **Deep learning (DL)** is a subset of ML that uses multi-layered neural networks, modelled on the human brain. It can classify malware samples, images and video.\n3. **Natural language processing (NLP)** analyses and interprets human language. It can read thousands of emails and chats and identify phishing messages.\n\n[hub] Diagram to draw: benefits of AI (slide 20)\n= AI analysis\nSpeed | much faster than manual review\nScale | millions of records, logs and files\nPattern recognition | relationships humans miss\nAutomation | fewer repetitive tasks\nEarly detection | suspicious activity found sooner\nInvestigation support | organises evidence, generates leads"
    },
    {
     "marks": 4,
     "q": "Why is it difficult to identify and classify an attack carried out with AI? Using the slide 23 example, explain how AI-assisted analysis helps the investigators.",
     "points": [
      "AI attacks: polymorphic malware, AI phishing, deepfakes, adversarial AI",
      "Why hard to classify: no signature, mimics normal, scale (slides 25–26)",
      "Slide 23: analyse records, detect patterns, link accounts and devices, group events, timeline, flag files, visualise",
      "AI-assisted process (slide 21)"
     ],
     "model": "### Why AI-driven attacks are hard to classify\nWhen criminals use AI, the attack does not have a fixed, recognisable form. The **malware keeps rewriting its own code**, so it has no stable signature for antivirus tools to match. **AI-written phishing** is fluent and personalised, so it no longer contains the spelling mistakes that once exposed it. AI-generated activity can **imitate normal users and traffic**, and criminals may use **adversarial AI** to poison data or evade detection models (slide 26). **Deepfakes** make audio, images and video harder to authenticate (slide 25). The attacks also come at great speed and scale, producing more alerts than humans can review.\n\n### How AI-assisted analysis helps (slide 23)\nIn the slide 23 banking-fraud example, AI can:\n1. **Analyse the transaction records** at high speed.\n2. **Detect unusual transaction patterns** that indicate fraud.\n3. **Identify related accounts and devices** used by the fraudsters.\n4. **Group potentially connected events** into one campaign.\n5. **Build a timeline** of the activity.\n6. **Flag relevant communications or files** for human review.\n7. **Help investigators visualise** the network of links.\n\nAI also detects malware by its **behaviour rather than its signature** and classifies new samples by their similarity to known families (slides 9, 19).\n\n[flow] Diagram to draw: AI-assisted investigation process (slide 21)\nCyber incident → Evidence collection → Data processing → AI-assisted analysis → Pattern identification → Human investigation → Verification → Legal assessment"
    },
    {
     "marks": 3,
     "q": "How can AI predict future attacks and support threat intelligence? What are the limits of relying on AI?",
     "points": [
      "Proactive / predictive forensics (slide 27)",
      "Threat intelligence cycle; AI-driven threat detection (Gov slide 19)",
      "Limits: false positives, bias, black box, privacy, integrity, over-reliance (slides 24–26)",
      "Human role (slide 22)"
     ],
     "model": "### Prediction and threat intelligence\nAI makes investigation **proactive rather than reactive**. Slide 27 describes **proactive forensics**: using AI and machine learning for predictive analytics to anticipate and prevent attacks. By learning from past incidents and live data, AI can identify the indicators of a campaign (IP addresses, domains, file hashes, wallet addresses), recognise the attackers' patterns, and predict likely next targets, so that banks can block them in advance. Governments are also adopting AI-driven threat detection (Gov slide 19).\n\n[cycle] Diagram to draw: AI-driven threat-intelligence cycle\nCollect indicators → Correlate across sources → Identify patterns and campaigns → Predict likely targets → Share alerts and block\n= Proactive defence\n\n### Limits of AI (slides 24–26)\n1. **False positives and negatives**: AI may flag innocent activity or miss real evidence.\n2. **Bias**: skewed training data can produce unfair or unreliable results.\n3. **The black-box problem**: if a model cannot explain why it flagged something, its output is hard to defend in court; explainable AI (XAI) is needed.\n4. **Privacy**: processing personal data requires legal authority.\n5. **Evidence integrity**: AI analysis must not break the chain of custody.\n6. **Over-reliance**: an AI result is a lead, not proof, and must be corroborated.\n\n[key] Slide 22: \"AI finds patterns and assists analysis; investigators establish facts and make accountable decisions.\""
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
      "Strong encryption: Secure Enclave, Android encryption (slide 61)",
      "BFU vs AFU",
      "Wrong-attempt delays and wipes",
      "Device diversity, rapid updates, cloud integration (slide 61)"
     ],
     "model": "A locked smartphone is one of the biggest obstacles in mobile forensics, because the lock is tied to the encryption that protects the data. Slide 61 lists the main challenges:\n\n1. **Encryption.** Modern devices use strong encryption, such as the **iOS Secure Enclave** and **Android full-disk or file-based encryption**. Without the passcode, the data cannot be decrypted.\n2. **Lock state (BFU and AFU).** If the phone has been restarted and not unlocked since (**before first unlock, BFU**), most data stays encrypted. If it has stayed on since the owner last unlocked it (**after first unlock, AFU**), more data can be extracted. This is why the iPhone must not be switched off.\n3. **Protection against guessing.** After wrong attempts, the device imposes delays, and some devices **erase themselves** after too many failures.\n4. **Device diversity.** Many makers, chipsets and Android versions mean no single tool or method works on every device.\n5. **Rapid updates.** New operating-system versions close the weaknesses that forensic tools rely on, so tools must constantly adapt.\n6. **Cloud integration.** Much data is held in iCloud or Google accounts, which need credentials or legal access.\n\n[triangle] Diagram to draw: what protects a locked phone\nPasscode | known only to the owner\nEncryption | Secure Enclave / Android encryption\nWipe and delay protection | limits guessing\n= Locked data"
    },
    {
     "marks": 4,
     "q": "Name and explain the techniques used to unlock or bypass a locked device, and the tools and equipment used for each.",
     "points": [
      "Lawful access to the passcode",
      "Passcode recovery / brute force: GrayKey, Cellebrite Premium, XRY",
      "Lock-screen bypass using exploits",
      "Hardware: JTAG, ISP, chip-off (slide 65)",
      "Cloud acquisition (slide 65)"
     ],
     "model": "Investigators choose from several techniques, depending on the make, model, operating system and lock state of the device:\n\n**1. Lawful access to the passcode.** The simplest route is to obtain the passcode lawfully: by the suspect's consent, or by a court order requiring disclosure, or through biometric unlocking where the law allows it.\n\n**2. Passcode recovery (brute-force attack).** Specialised tools try passcodes automatically while working around the device's attempt limits. The main tools are **GrayKey** (mainly iPhones), **Cellebrite Premium** and **MSAB XRY**. Short numeric passcodes can be recovered quickly; long alphanumeric ones may take far longer.\n\n**3. Lock-screen bypass (exploit-based extraction).** Some tools use a software or hardware weakness in the phone, such as a bootloader flaw or the Qualcomm emergency download (EDL) mode on some Android phones, to bypass the lock and perform a full file-system extraction. Tools include **Cellebrite UFED**, **Oxygen Forensic Detective** and **XRY**. These methods stop working once the weakness is patched.\n\n**4. Hardware methods: JTAG, ISP and chip-off.** In **JTAG** and **ISP** (in-system programming), the examiner connects to test points or memory pins on the circuit board to read the memory directly. In **chip-off**, the memory chip is removed and read in a chip reader (slide 65). These methods need skill and specialised equipment, and on modern encrypted phones they recover encrypted data that still needs the key.\n\n**5. Cloud acquisition.** Even if the phone cannot be opened, synced backups, photos and messages may be obtained from iCloud or Google by legal request or saved tokens (slide 65), using tools such as Cellebrite Cloud.\n\n| Technique | Process name | Tools / equipment |\n|---|---|---|\n| Lawful access | Passcode disclosure / biometric unlock | Court order |\n| Passcode recovery | Brute-force attack | GrayKey, Cellebrite Premium, XRY |\n| Exploit-based bypass | Lock-screen bypass, full file-system extraction | Cellebrite UFED, Oxygen, XRY |\n| Board-level access | JTAG, ISP | JTAG/ISP boxes, soldering station |\n| Chip removal | Chip-off | Chip reader, rework station |\n| Cloud route | Cloud acquisition | Provider export, Cellebrite Cloud |"
    },
    {
     "marks": 3,
     "q": "How should the first responder preserve a locked device so that unlocking remains possible, and what safeguards must be followed?",
     "points": [
      "Keep ON and charged (AFU), Faraday bag (slides 23, 26, 28, 64)",
      "Do not touch screen or guess codes",
      "Legal authority, proportionality (slide 16)",
      "Document attempts; hash the extraction (slide 55)"
     ],
     "model": "The way a locked phone is handled at the scene decides whether it can be opened later.\n\n1. **Keep it switched on and charged.** A phone that stays on remains in the AFU state, in which more data can be extracted. Most devices need more than 50% charge before acquisition (slide 28), so the responder keeps it on a power bank.\n2. **Isolate it.** A Faraday bag or airplane mode blocks remote wiping or remote locking (slides 23, 26).\n3. **Do not interact with it.** The responder must not swipe, guess passcodes or restart the phone (slide 23), because wrong attempts can trigger delays or a wipe.\n4. **Record its state.** Note whether it is locked, its battery level, its make, model and IMEI, and photograph the screen (slides 27, 64).\n5. **Follow legal safeguards.** Unlocking requires proper legal authority, and only the data needed for the case should be examined (proportionality, slide 16).\n6. **Document every attempt.** Each unlocking method, tool, version, time and result is recorded, and the extraction is hashed, so that the defence cannot argue that the unlocking altered the evidence (slide 55).\n\n[flow] Diagram to draw: route for a locked phone\nSeize: keep ON + Faraday bag + power bank → Identify make, model, OS, lock state → Lawful passcode access → Software methods (brute force, bypass) → Hardware methods (JTAG, ISP, chip-off) → Cloud acquisition in parallel → Hash and document\n\n[key] \"A locked phone must be kept isolated, powered and untouched, and opened only by lawful, documented forensic methods.\""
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
      "Definitions (Gov slide 15; mid-term deck)",
      "Do's: verify, MFA, updates, antivirus, backups, strong passwords",
      "Don'ts: unknown links/attachments, sharing OTP/PIN, cracked software, unknown USBs",
      "Red flags: authority, urgency, reward or fear"
     ],
     "model": "**Malware** is malicious software, such as viruses, spyware and ransomware, which damages systems, steals data or locks files for ransom. **Phishing** is the sending of deceptive emails or messages that trick people into revealing sensitive information; it can lead to credential theft and malware installation and is often the **initial attack vector for larger breaches** (slide 15). **Social engineering** is the manipulation of people, rather than machines, by posing as someone trusted, such as IT support or a bank officer.\n\n| Threat | Do | Don't |\n|---|---|---|\n| **Malware** | Keep the operating system and apps updated; use antivirus; download only from official sources; keep offline backups | Open unexpected attachments; install cracked software; plug in unknown USB drives |\n| **Phishing** | Check the sender's real address and the real link; type web addresses yourself; turn on multi-factor authentication | Click links in unexpected emails or SMS; enter passwords on a page reached from a link |\n| **Social engineering** | Verify the caller through a known official number; take time; ask a colleague | Share an OTP, PIN or password with anyone; obey \"urgent\" requests without checking |\n\n[triangle] Diagram to draw: the three tricks attackers use\nAuthority | \"I am from IT / the bank\"\nUrgency | \"Your account closes in 10 minutes\"\nReward or fear | \"You have won\" / \"You will be fined\"\n= Stop and verify\n\n**Good personal habits** also include strong, unique passwords stored in a password manager, locking devices, keeping personal and work accounts separate, and limiting what is shared on social media."
    },
    {
     "marks": 3,
     "q": "What should a person do immediately after falling victim, for example after opening the malicious attachment or sharing a password?",
     "points": [
      "Disconnect; change passwords from a clean device; MFA",
      "Contact bank/MFS; scan or reset",
      "Preserve evidence; report (IT, police cyber unit)",
      "Don'ts after: pay ransom, delete evidence, stay silent"
     ],
     "model": "Speed matters, because stolen credentials and money are used within minutes. The victim should follow these steps:\n\n1. **Disconnect** the device from the internet to stop data leaving and malware spreading.\n2. **Change passwords** from a clean device, starting with email and banking, and turn on multi-factor authentication.\n3. **Call the bank or mobile-financial-service hotline** to block cards and accounts if financial details were shared.\n4. **Scan and clean** the device, or reset it after the evidence has been saved.\n5. **Preserve evidence**: screenshots of the email or message, the sender's address or number, the link, and the time.\n6. **Report** the incident to the IT department (slide 17 makes reporting suspicious incidents a duty of every employee) and to the police cyber unit (CID or CTTC).\n7. **Warn contacts** not to open messages sent from the compromised account.\n\n[flow] Diagram to draw: the first hour after an attack\nDisconnect → Change passwords + MFA → Call bank / MFS → Clean device → Save evidence → Report (IT, police) → Warn contacts\n\n| Don't after an attack | Why |\n|---|---|\n| Pay a ransom | It funds crime and does not guarantee recovery |\n| Delete the messages | They are evidence |\n| Stay silent out of embarrassment | Others may be attacked the same way |"
    },
    {
     "marks": 3,
     "q": "What measures should the organisation take to prevent insider threats before a problem occurs?",
     "points": [
      "Insider threat: current or former staff; intentional or accidental (slide 15)",
      "Least privilege, role-based access, MFA (slides 4, 18–19)",
      "Monitoring, DLP; training; reporting (slide 17)",
      "Revoke access when staff leave"
     ],
     "model": "An **insider threat** is a security breach caused by **current or former employees, contractors or partners**. It may be **intentional**, such as sabotage, or **accidental**, such as mishandling sensitive data, and it is often difficult to detect and prevent (slide 15). The former employee in this scenario is an example of the danger.\n\n1. **Least privilege and role-based access.** Each person can see only the records their job needs (slide 4), and administrative accounts are tightly controlled.\n2. **Strong authentication.** Multi-factor authentication and strict access controls protect sensitive systems (slides 18–19).\n3. **Monitoring and data-loss prevention.** Logs and alerts detect unusual activity, such as bulk downloads or access at night, and data-loss-prevention tools block files leaving by email, USB or cloud.\n4. **Training and a reporting culture.** Employees are trained to handle data properly and to report suspicious activity promptly (slide 17).\n5. **Policies.** Separation of duties, clear data-handling rules and regular security audits (slide 18).\n6. **Prompt offboarding.** Access is removed on the day an employee leaves, which would have prevented the risk in this scenario.\n\n[layers] Diagram to draw: layers of insider-threat prevention\nPeople | background checks, training, reporting culture\nPolicy | separation of duties, audits, data-handling rules\nAccess | least privilege, role-based access, MFA\nMonitoring | logs, alerts, data-loss prevention\nExit | revoke access when staff leave\nSensitive data | taxpayer records\n\n[key] \"Insider threats are prevented by giving people only the access they need, watching how that access is used, training them, and removing it the moment they leave.\""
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
      "(i) Routine activity theory: visibility, accessibility, guardianship",
      "(ii) Social learning / differential association",
      "(iii) Space transition theory: identity flexibility, anonymity (prop. 2)",
      "(iv) Rational choice: decisions vary by crime type; reward vs risk"
     ],
     "model": "**(i) Routine activity theory (Cohen and Felson, 1979).** The theory holds that crime occurs when a **motivated offender**, a **suitable target** and the **absence of a capable guardian** converge in time and space. A target's suitability depends on **VIVA**: value, inertia, visibility and accessibility. A student who adds strangers increases her **visibility and accessibility** to a motivated stalker, which is why this was the one online-proximity variable significantly related to victimisation (slides 120–125).\n\n**(ii) Social learning and differential association theory (Akers; Sutherland).** Criminal behaviour is **learned in interaction with others**, especially intimate peer groups, including both the techniques and the attitudes favourable to the crime. Morris and Higgins found differential association to be the single best predictor of self-reported software piracy, and Marcum et al. found that deviant peer association explained hacking by rural high-school students (slide 27).\n\n**(iii) Space transition theory (Jaishankar, 2008).** People behave differently when they move from physical space to cyberspace. Proposition 2 states that **identity flexibility, dissociative anonymity and a lack of deterrence** give offenders the choice to commit cybercrime. The fake matrimonial profile (\"fake avatar\") is the slide's own example (slides 96–97).\n\n**(iv) Rational choice theory (Cornish and Clarke, 1986).** Offenders weigh **rewards against risks**, and decision-making **varies by crime type**. Hackers in pursuit of financial information are therefore more likely to attack a bank than a college, because the expected reward is higher (slide 42).\n\n[triangle] Diagram to draw: routine activity theory, statement (i)\nMotivated offender | the cyberstalker\nSuitable target | a visible, accessible student\nAbsence of capable guardian | no privacy settings, no moderator\n= CRIME"
    },
    {
     "marks": 3,
     "q": "\"A security guard at a Dallas hospital, known online as 'Ghost Exodus', used his job to plant malicious code in the hospital's computers.\" (slides 55–56) Which perspectives explain this case? Justify with more than one theory.",
     "points": [
      "White-collar crime (Sutherland): at work, in his job role",
      "Labeling theory: the 'hacker' label and identity (Becker; Turgeman-Goldschmidt)",
      "Rational choice / routine activity: access and opportunity",
      "Space transition prop. 5: insider threat"
     ],
     "model": "This case can be explained by several perspectives at once:\n\n1. **White-collar crime (Sutherland).** The slides use this case to show that some cybercrime is white-collar crime, \"a crime committed by a person of respectability and high social status in the course of his occupation.\" It is white-collar because it was **committed at work** and **as part of his employment role** (slide 56).\n2. **Labeling theory (Becker, 1963).** The slides present the case in the labeling-theory section. The offender adopted the identity \"Ghost Exodus\", and Turgeman-Goldschmidt found that people labeled \"hackers\" may come to see themselves as different from mainstream users and act accordingly (slides 58–59).\n3. **Routine activity and rational choice.** His job gave him **access and opportunity**: a suitable target (hospital systems) with no capable guardian watching him, and a low perceived risk.\n4. **Space transition theory, proposition 5.** Jaishankar identifies the **insider threat**: an employee can harm an organisation by spying, sabotage or leaking information through cyberspace (slide 102).\n\n[hub] Diagram to draw: one case, several theories\n= Ghost Exodus case\nWhite-collar crime | at work, in his job role\nLabeling | the \"hacker\" identity\nRoutine activity / rational choice | access, opportunity, low risk\nSpace transition (prop. 5) | the insider in cyberspace"
    },
    {
     "marks": 3,
     "q": "Which theories have the strongest empirical support in explaining cybercrime, and what are the limitations of these theories?",
     "points": [
      "Slide 13: social learning, self-control, subcultural; RAT visibility",
      "Limits: RAT (motivated offender undefined), trait (skill), STT (hard to test), rational choice (bounded)",
      "Conclusion: combine theories"
     ],
     "model": "According to slide 13, **social learning theory, self-control theory and subcultural theories** have received the most empirical attention and support. A lack of moral qualms, association with deviant peers and neutralisations are consistently associated with a wide range of cyber-offending. From routine activity theory, **increased visibility** is associated with higher cyber-victimisation and offending.\n\nEach theory, however, has limits:\n\n| Theory | Limitation (slides) |\n|---|---|\n| **Routine activity** | Does not define who the \"motivated offender\" is or why some people are more motivated (slide 128) |\n| **Trait / self-control** | Sophisticated attacks need planning and technical skill, which does not fit purely impulsive explanations (slide 18) |\n| **Space transition** | Some propositions are difficult to test and may fit only certain cybercrimes (slide 88) |\n| **Rational choice** | Offenders act with bounded rationality and incomplete information (slide 41) |\n| **Labeling** | Explains continued offending, not the first act |\n\n[key] \"No single theory explains all cybercrime: routine activity explains the opportunity, social learning explains how the skills and attitudes are learned, and space transition explains why cyberspace changes behaviour.\""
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
   "scenario": "Malware injected into a Bangladeshi bank's SWIFT payment terminal sends fraudulent transfers to accounts in the Philippines, and part of the money is converted into cryptocurrency. The evidence points to a North Korean state-backed group, as in the 2016 Bangladesh Bank heist, which was attributed to the Lazarus Group.",
   "parts": [
    {
     "marks": 3,
     "q": "How would the attack be investigated locally, and which Bangladeshi bodies must work together?",
     "points": [
      "Contain and preserve: isolate terminals, capture RAM, image, hash, logs",
      "Stop payments with recipient and correspondent banks",
      "Bodies: bank SOC, Bangladesh Bank, BFIU, CID/CTTC, BGD e-GOV CIRT, NCSA, MoFA",
      "Bangladesh Bank framework (law deck slide 24)"
     ],
     "model": "The local investigation must **contain the attack, preserve the evidence and stop the money** at the same time.\n\n1. **Contain and preserve.** The SWIFT terminals and servers are isolated from the network; RAM is captured; the systems are imaged and hashed; and SWIFT, firewall and database logs are exported in their original format (Digital Forensics slides 21–22, 37–39).\n2. **Stop the payments.** The bank immediately asks the recipient banks and the correspondent bank to stop or recall the transfers.\n3. **Analyse.** The malware is analysed and a timeline of the intrusion is built.\n\n| Local body | Role |\n|---|---|\n| **The bank's security team (SOC)** | First response, containment, log preservation |\n| **Bangladesh Bank** | Regulator; enforces its cybersecurity framework for banks, based on NIST and ISO 27001 (law deck slide 24) |\n| **BFIU** | Traces and freezes the funds; contacts foreign financial intelligence units |\n| **CID Cyber Police Centre / DMP CTTC** | Criminal investigation and forensic laboratory |\n| **BGD e-GOV CIRT and NCSA** | Technical incident response and national coordination under the Cyber Security Act 2026 |\n| **Ministry of Foreign Affairs** | Diplomatic channel for a state-backed attack |\n\n[flow] Diagram to draw: local response\nIsolate terminals → Capture RAM and image → Preserve logs → Stop / recall payments → Analyse malware and timeline → Coordinate (Bangladesh Bank, BFIU, CID, CIRT)"
    },
    {
     "marks": 4,
     "q": "Which international partners and mechanisms would be used, and how?",
     "points": [
      "Interpol (NCB Dhaka; Collaborative Platform; IGCI; crypto tracing; operations)",
      "Foreign police (FBI), FIUs via Egmont, SWIFT, correspondent banks, crypto exchanges",
      "MLA; FIRST",
      "Treaties: UN Convention 2024; Budapest (not a party)"
     ],
     "model": "Because the money and the attackers are outside Bangladesh, the investigation depends on international cooperation (law deck slides 20–25).\n\n1. **Interpol**, through the **National Central Bureau in Dhaka**, provides police-to-police contact. Its restricted **Cybercrime Collaborative Platform** supports active investigations from the **Interpol Global Centre for Innovation in Singapore**, and it offers **blockchain analysis** to trace cryptocurrency (slides 22–23).\n2. **Foreign law-enforcement agencies**, such as the FBI, help with attribution and malware analysis.\n3. **Financial intelligence units**, through the **Egmont Group**, trace and freeze funds in the Philippines and elsewhere.\n4. **SWIFT and the correspondent bank** help stop, trace and recall the payment messages.\n5. **Cryptocurrency exchanges** provide customer (KYC) data and freeze wallets.\n6. **Computer security incident response teams**, through **FIRST**, share the malware's indicators (slide 21).\n7. **Mutual legal assistance (MLA)** requests obtain formal evidence that a Bangladeshi court will admit.\n\n[hub] Diagram to draw: international collaboration\n= Bangladesh investigation (CID)\nInterpol (NCB Dhaka) | platform, IGCI, crypto tracing\nForeign police (FBI) | attribution, malware analysis\nFIUs (Egmont) | trace and freeze funds\nSWIFT and correspondent bank | stop and recall payments\nCrypto exchanges | KYC data, wallet freezes\nCSIRTs (FIRST) | share indicators\n\n**Treaties:** the **UN Convention against Cybercrime (2024)** provides a framework for cooperation, **24/7 assistance** and cross-border sharing of electronic evidence. The **Budapest Convention (2001)** is the most influential cybercrime treaty, but **Bangladesh is not a party** to it (slide 20)."
    },
    {
     "marks": 3,
     "q": "What problems arise because the attackers are in North Korea, a country with no treaty or cooperation, and because the money moved through cryptocurrency? How can investigators respond?",
     "points": [
      "No MLA, no extradition, state protection",
      "Response: attribution with partners, UN sanctions reporting, focus on recovering money",
      "Crypto: mixers, chain-hopping → blockchain analysis, exchange freezes",
      "2016 heist lesson: partial recovery; prevention"
     ],
     "model": "**The problem of a no-treaty state.** Bangladesh has no mutual legal assistance or extradition arrangement with North Korea, and a state that backs the attackers will not cooperate. Arrest and trial of the attackers are therefore unrealistic.\n\n**The problem of cryptocurrency.** The money can be split across many wallets, passed through **mixers**, moved between different cryptocurrencies (\"chain-hopping\") and cashed out quickly through exchanges abroad.\n\n| Problem | Response |\n|---|---|\n| No treaty, no extradition | Work with partners that hold evidence (the FBI and other victim countries); publicly **attribute** the attack; report to UN sanctions bodies |\n| State-backed, skilled group | Share indicators with banks and CSIRTs; harden SWIFT systems |\n| Crypto laundering | **Blockchain analysis** (Interpol support); alert exchanges; **freeze funds at the point of cash-out** |\n| Speed of transfers | Pre-arranged contacts with SWIFT, correspondent banks and FIUs |\n\n**The 2016 lesson.** About US$81 million was sent through SWIFT to the Philippines. United States authorities later charged a North Korean programmer linked to the Lazarus Group, but **only part of the money was recovered**. This shows that where the attackers cannot be arrested, investigators must concentrate on **following the money** and on **prevention**.\n\n[key] \"Local agencies contain and preserve; international partners trace and freeze; where no treaty exists, attribution, sanctions and following the money are the remaining tools.\""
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
      "Gambling Prevention Act 2026: 24 categories; Cyber Tribunals; enforcement tools (law deck slides 15–16)",
      "Cyber Security Act 2026: June 2026 amendment removed the gambling offence",
      "MLPA 2012; Foreign Exchange Regulation Act 1947 (crypto)",
      "Telecommunication (Amendment) Act 2026"
     ],
     "model": "**1. The Gambling Prevention Act 2026** is the main law (law deck slide 15). It defines **24 categories** of gambling offences, including:\n• **operating, participating in or facilitating** online gambling platforms, virtual casinos and sports betting;\n• using or providing **VPNs, proxies, mirror sites**, cloud hosting or CDNs to bypass gambling blocks;\n• using **cryptocurrency, digital wallets, mobile financial services, ghost SIMs or false NID** data for gambling transactions;\n• match-fixing and spot-fixing;\n• producing or taking part in **promotions and advertisements**, including by celebrities, influencers and media houses.\n\n**Enforcement (slide 16):** online gambling offences are tried in the **Cyber Tribunals**. The authorities use AI-driven monitoring, a **National Digital Blacklist Database** and an integrated **NID–SIM–MFS linking system** to detect and freeze accounts and block sites. An Inter-Agency Task Force can cooperate internationally, for example with Interpol. Its power to search devices without a warrant on suspicion has drawn criticism from civil-liberties advocates.\n\n**2. The Cyber Security Act 2026.** A June 2026 amendment **removed the standalone online gambling offence** from this Act (slide 4), so gambling must be charged under the Gambling Prevention Act. The Cyber Security Act still covers related hacking, fraud and unauthorised e-transactions.\n\n**3. The Money Laundering Prevention Act 2012** applies to moving the betting money through agents, hundi and crypto.\n\n**4. The Foreign Exchange Regulation Act 1947** applies because Bangladesh Bank treats cryptocurrency dealings as unauthorised foreign-exchange transactions.\n\n**5. The Telecommunication (Amendment) Act 2026** supports blocking by BTRC and makes the misuse of SIM and device registration data an offence (slides 11–12).\n\n[layers] Diagram to draw: the legal framework for online gambling\nGambling Prevention Act 2026 | the gambling offences themselves (24 categories), tried in Cyber Tribunals\nMoney Laundering Prevention Act 2012 | moving the proceeds\nForeign Exchange Regulation Act 1947 | crypto as unauthorised foreign exchange\nTelecom (Amendment) Act 2026 | blocking, SIM and device data\nThe betting operation | operators, agents, promoters, players"
    },
    {
     "marks": 3,
     "q": "How would investigators trace the crypto transactions, and which laws apply to them?",
     "points": [
      "Seize phones: wallet apps and addresses",
      "Blockchain analysis → exchanges and P2P traders → KYC",
      "Freeze at cash-out via BFIU / Interpol",
      "Laws: GPA 2026 (crypto category), MLPA 2012, FERA 1947"
     ],
     "model": "Cryptocurrency appears anonymous, but every transaction is recorded on a **public blockchain**, so it can be traced.\n\n1. **Seize the phones** of players and agents and extract wallet apps, wallet addresses and chats.\n2. **Trace the transactions** on the blockchain using blockchain-analysis tools; Interpol supports member countries with this capability (law deck slide 23).\n3. **Identify the exchanges and peer-to-peer traders** where the crypto is converted into taka or dollars.\n4. **Request KYC records** from the exchanges, through BFIU or Interpol, to identify the people behind the wallets.\n5. **Freeze** the wallets and linked bKash or bank accounts at the point of cash-out.\n6. **Link** the wallets to the bKash agents using the **NID–SIM–MFS** data (slide 16).\n\n[flow] Diagram to draw: following the crypto money\nWallet address on phone → Blockchain analysis → Exchange or P2P trader → KYC request → Identity of the person → Freeze funds → Evidence for the Cyber Tribunal\n\n**Applicable law:** using cryptocurrency for gambling is itself one of the offence categories in the **Gambling Prevention Act 2026**; moving the proceeds is money laundering under the **MLPA 2012**; and dealing in crypto breaches the **Foreign Exchange Regulation Act 1947**."
    },
    {
     "marks": 3,
     "q": "What should be done about the local gamblers, the young players? Explain the legal position and the appropriate response.",
     "points": [
      "Participation is an offence under GPA 2026",
      "Distinguish organisers, agents, promoters, players",
      "Identify via NID–SIM–MFS; proportionate penalties",
      "Prevention, counselling, awareness; players as witnesses"
     ],
     "model": "**Legal position.** The Gambling Prevention Act 2026 makes not only operating and promoting but also **participating in** online gambling an offence (slide 15). The local players have therefore committed an offence, and they can be identified through the NID–SIM–MFS link and their seized phones.\n\n**Appropriate response.** The response should be **proportionate**, with the heaviest action against those who organise and profit from the operation:\n\n[layers] Diagram to draw: a proportionate response\nOperators | full prosecution in the Cyber Tribunal; asset freezing; Interpol for offshore operators\nAgents and promoters | prosecution for facilitation and advertising; freezing of MFS accounts\nPlayers | warnings, fines or prosecution as the Act allows; diversion for young first-time players\nPrevention | awareness, blocking, counselling for gambling addiction, family support\n\n1. **Identify** the players through the NID–SIM–MFS link, blocked-site data and seized devices.\n2. **Apply proportionate penalties**, taking into account that many players are young and some are addicted.\n3. **Offer counselling and treatment**, because gambling addiction drives repeat offending.\n4. **Use the players as witnesses**, because their evidence leads to the agents and operators.\n5. **Prevent** further gambling through awareness campaigns, blocking and the blacklist database.\n\n[key] \"The law punishes participation, but the strongest action belongs against the operators, agents and promoters, with proportionate penalties and rehabilitation for local players.\""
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
