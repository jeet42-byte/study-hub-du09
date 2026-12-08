// Forensic Science (MCCJ 526) — final: the teacher's suggestion as 7 questions with model answers.
// Built from the CID lecture decks (Shampa Yeasmin); figures are slide images in resources/forensic-science/figs/.
HUB.add('quizzes', {
 "id": "forensic-final",
 "course": "forensic-science",
 "pdf": "resources/forensic-science/forensic-final-questions.pdf",
 "title": "Final — Forensic Science (teacher's suggestion)",
 "scope": "Final: the teacher's 8-question suggestion (Forensic_Final), set as 7 questions — suggestion Q6 (chain of custody and crime-scene photography) is answered inside question 3 (crime scene, evidence and tools). Every sub-question of the suggestion is a part, in the same order and wording.",
 "format": "Suggestion questions with model answers",
 "factors": {
  "S": "1 = the topic has its own slides in the decks.",
  "D": "1 = the slides give a definition, list or table to reproduce.",
  "E": "1 = a CID / Bangladesh case or fact is attached.",
  "F": "1 = asked word-for-word in the teacher's suggestion."
 },
 "probabilityNote": "All questions come straight from the teacher's final suggestion, so every topic is treated as near-certain. Slide references: DF = Digital Evidence & Digital Forensic deck, FP = Fingerprint, AFIS = AFIS deck, EQ = crime-scene evidence & equipment deck, QD = questioned documents / handwriting, AL = alcohol, CC = counterfeit currency, DNA = Forensic DNA deck, GL = CID DNA sample guideline. \"(DF 17)\" means Digital Forensic deck, slide 17. Points marked <i>not on slides</i> are standard textbook practice added to complete an answer.",
 "planMethod": [
  "<b>Take the teacher's suggestion as the syllabus</b>: 8 suggested questions, each with several sub-questions.",
  "<b>Set it as 7 questions</b>: suggestion Q6 (chain of custody + crime-scene photography) sits inside question 3, because both are about handling the crime scene. Questions 1–5 = suggestion 1–5; question 6 = suggestion 7 (banknotes); question 7 = suggestion 8 (DNA).",
  "<b>One part per sub-question</b>, in the suggestion's order, so you can find any sub-question quickly.",
  "<b>Every answer cites the slide</b> it comes from and adds the slide's own pictures (double helix, fingerprint types, packaging, banknote features)."
 ],
 "answerTips": [
  "<b>Define first</b>, in the slide's words (e.g. digital forensic = identification, recovery, preservation, analysis, presentation).",
  "<b>Draw one diagram per question</b>: phases flow, fingerprint patterns, DNA ladder, chain of custody, ADME flow.",
  "<b>Use the slide lists with numbers</b> — the 10 types of questioned documents, 15 handwriting characteristics, 12 banknote features, 7 AFIS activities.",
  "<b>Add a CID fact</b>: AFIS since 2010 (3,20,000 records), DNA lab since 2014, handwriting lab 1903, Cumilla deed case, Secretariat fire, Dhanmondi AFIS hit.",
  "<b>Quote the law</b>: Cyber Security Act 2026 s.2, Evidence Act ss.45 and 67, Penal Code s.29, ss.463–477A, ss.489A–489E, DNA Act 2014."
 ],
 "topics": [
  {
   "id": "t1",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Digital forensic, mobile extraction, digital evidence & seizure",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q1 — Digital Evidence & Digital Forensic deck (DF 2–39)."
  },
  {
   "id": "t2",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Fingerprint, types, lifting technique & AFIS",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q2 — Fingerprint, AFIS and equipment decks."
  },
  {
   "id": "t3",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Forensic science, labs in Bangladesh, evidence & tools",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q3 — equipment deck and the lab slides of every deck."
  },
  {
   "id": "t4",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Questioned documents & handwriting",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q4 — Questioned documents deck (QD 2–32)."
  },
  {
   "id": "t5",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Alcohol, its effects & types of drugs",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q5 — Alcohol deck (AL 3–47)."
  },
  {
   "id": "t6",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Chain of custody & crime-scene photography",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q6 — answered inside set question 3 (DF 15–16, AL 44, EQ 40–45)."
  },
  {
   "id": "t7",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "Banknote security, currency production & counterfeit elements",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q7 — Counterfeit currency deck (CC 4–52)."
  },
  {
   "id": "t8",
   "group": "Teacher's final suggestion (Forensic_Final)",
   "name": "DNA, double helix, biological evidence & paternity",
   "S": 1,
   "D": 1,
   "E": 1,
   "F": 1,
   "why": "Suggestion Q8 — Forensic DNA deck and CID DNA guideline."
  }
 ],
 "mcq": [],
 "essays": [
  {
   "id": "fs1",
   "rank": 1,
   "t": "t1",
   "covers": [
    "t1"
   ],
   "marks": 10,
   "q": "What is digital forensic? Types of digital forensic? Mobile forensic. Which software for digital forensic? Phases of digital forensic? Explain briefly about mobile phone data extraction elaborately (logical, physical, file system). What is digital evidence (IO must maintain chain of custody)? Digital evidence seizing procedure (before/during/after)? Mobile forensics and voice forensics?",
   "scenario": "Suggestion Q1. Every sub-question below is one part, in the same order as the suggestion. Source: Digital Evidence & Digital Forensic deck by Shampa Yeasmin, Addl. DIG, CID (DF).",
   "parts": [
    {
     "marks": 2,
     "q": "What is digital forensic? Types of digital forensic.",
     "points": [
      "Definition: identification, recovery, preservation, analysis, presentation (DF 17)",
      "Eight types: computer, mobile, network, data analysis, cloud, malware, audio, CCTV/video (DF 17–18)",
      "One example for each type"
     ],
     "model": "**Digital forensic** is the field of forensic science that involves the **identification, recovery, preservation, analysis and presentation of digital evidence** found on electronic devices such as computers, smartphones, storage drives, cloud servers and networks (DF 17).\n\n[key] Digital forensic = identify → recover → preserve → analyse → present digital evidence so that it is admissible in court (DF 17).\n\n### Types of digital forensic (DF 17–18)\n\n| # | Type | What it covers | Example from the slides |\n|---|---|---|---|\n| 1 | Computer forensics | Computers, laptops, storage devices | Deleted files, malware, unauthorized access |\n| 2 | Mobile device forensics | Smartphones, tablets | SMS, call logs, GPS, app usage |\n| 3 | Network forensics | Network traffic | DDoS attacks, unauthorized data transfers |\n| 4 | Forensic data analysis | Structured data in databases | Financial fraud, changed HR salary database |\n| 5 | Cloud forensics | Cloud-stored data (Google Drive, AWS) | Stolen company files uploaded to cloud |\n| 6 | Malware forensics | Malicious software | Identifying and dissecting malware |\n| 7 | Audio forensics | Voice and sound | Matching a criminal's voice with a sample voice |\n| 8 | CCTV & video forensics | Video footage | Is the video fake, edited, AI-generated or real? |\n\n[hub] Diagram to draw: the eight branches of digital forensic (DF 17–18)\n= Digital forensic\nComputer | HDD, SSD, laptop\nMobile | SMS, calls, GPS, apps\nNetwork | traffic, DDoS\nData analysis | databases, fraud\nCloud | Google Drive, AWS\nMalware | malicious code\nAudio | voice matching\nCCTV / video | fake, edited, AI"
    },
    {
     "marks": 1,
     "q": "Mobile forensic. Which software for digital forensic?",
     "points": [
      "Mobile forensic definition and three jobs (DF 26)",
      "Extractor device, dongle (DF 27–28)",
      "Software list by evidence type (DF 19, 35)"
     ],
     "model": "**Mobile forensic** is a special branch of digital forensics through which evidence is **retrieved and analysed from mobile phones or smartphones** for a criminal investigation, legal process or cybersecurity. It is the science of collecting data in a **forensically secure manner while maintaining the integrity of mobile data** (DF 26).\n\nWhat mobile forensics does (DF 26):\n• Recover hidden or deleted data — deleted messages, call records, photos and other files\n• Usage history analysis — web browsing history, app usage time, location tracking data\n• Evidence preservation — preserving recovered information under strict rules so it is admissible in court\n\nThe lab uses a **mobile phone extractor device** (DF 27) and the forensic software is protected by a **dongle**, a USB security key: the software detects the dongle, verifies the licence key and only then opens (DF 28).\n\n### Software used for digital forensic examination (DF 19, 35)\n\n| Evidence | Software (DF 19) |\n|---|---|\n| Computer hard disk, memory card, SSD (data recovery) | **Axiom, EnCase, Autopsy** |\n| Mobile phone data extraction and analysis | **MD-NEXT, MD-RED, Oxygen, Cellebrite** |\n| CCTV footage extraction and analysis | **VIP Salvation Data, Magnet Witness** |\n| Voice / sound analysis | **Batbox Audio Forensic, Phonexia** |\n| Video forensic | **Code Marshal, Amped 5** |\n\nMobile phone forensic software in CID (DF 35–37): **MD-NEXT (extractor) and MD-RED (analyser)** by GMDSOFT, South Korea; **Oxygen Forensics** (USA); **Magnet AXIOM** (Canada); **Autopsy** (open source, free). Collection tools named on the phases slide: EnCase, **FTK Imager**, Cellebrite (DF 21).\n\n[tip] Write the table: one software name per evidence type earns the marks quickly."
    },
    {
     "marks": 2,
     "q": "Phases of digital forensic.",
     "points": [
      "Six phases with one line each (DF 20–21)",
      "Faraday bag and write-blocker in preservation (DF 21, 23)",
      "Don'ts (DF 24)"
     ],
     "model": "The phases of digital forensic are shown on DF 20–21.\n\n[flow] Diagram to draw: phases of digital forensic (DF 21)\n1. Identification → 2. Preservation → 3. Collection → 4. Analysis → 5. Reporting → 6. Presentation\n\n[img] resources/forensic-science/figs/df-phases.jpg | Phases of Digital Forensics (DF slide 20)\n\n1. **Identification** — determining potential sources of digital evidence: hard drives, emails, logs, mobile devices (DF 21).\n2. **Preservation** — securing and protecting digital evidence from tampering or alteration, using **write-blockers and imaging tools** (DF 21). A phone is placed in a **Faraday bag**, which blocks cellular (2G–5G), Wi-Fi, Bluetooth and GPS signals so that incoming calls or messages cannot alter the data (DF 22–23).\n3. **Collection** — acquiring digital data with tools such as **EnCase, FTK Imager or Cellebrite** (DF 21).\n4. **Analysis** — examining and interpreting data for patterns, anomalies or evidence: file carving, keyword searches, timeline creation (DF 21).\n5. **Reporting** — summarising findings in a clear, concise and **legally admissible** format (DF 21).\n6. **Presentation** — delivering the evidence in court, often with **expert testimony** (DF 21).\n\n[trap] Don'ts (DF 24): never open closed digital devices at the scene; do not share content; do not delete data; do not enter any data into recovered devices — every action changes the created, modified and access dates."
    },
    {
     "marks": 2,
     "q": "Explain briefly about mobile phone data extraction elaborately (logical, file system, physical).",
     "points": [
      "Three levels: logical, file system, physical (DF 29)",
      "What each level gets (DF 30–32)",
      "Comparison: depth, deleted data (DF 33–34)"
     ],
     "model": "Mobile phone data extraction means acquiring **logical, file-system and physical information** from mobile devices such as cell phones, SIM cards, GPS devices and tablets. The data can be archived for safe storage or analysed to find out what the user did with the device and how information was exchanged (DF 29).\n\n[layers] Diagram to draw: three levels of extraction, from shallow to deep (DF 33–34)\nLogical extraction | basic access: contacts, calls, messages, accessible media\nFile system extraction | deeper: files, folders, databases, system information\nPhysical extraction | lowest level: raw storage data and recoverable deleted remnants\n\n### 1. Logical extraction (DF 30)\nCollects data **through the phone's operating system** or supported communication interfaces — it asks the OS for the data. It gets: contacts, SMS, location data, call logs, calendar, pictures, videos, email, web history and application data. It is fast and simple but **cannot recover deleted data**.\n\n### 2. File system extraction (DF 31)\nAcquires the **accessible files, folders and databases** of the phone's file system. It gets: **WhatsApp databases** (if accessible), application configuration files, system logs, browser databases, media files and app metadata. It is deeper than logical, because the databases can still hold some deleted records.\n\n### 3. Physical extraction (DF 32)\nAttempts to acquire the **raw data from the device's physical storage**, rather than only asking the operating system for files. It gets everything the logical level gets **plus deleted items**: contacts, SMS, MMS, call logs, pictures, videos and email (+deleted), user accounts, **passwords**, searched items, installed applications, the full file system and the **unallocated (deleted) space**.\n\n| Feature | Logical | File system | Physical |\n|---|---|---|---|\n| How | Through the OS | Copies the file system | Bit-level copy of storage |\n| Depth | Basic | Deeper | Deepest |\n| Deleted data | No | Partly (inside databases) | Yes (unallocated space) |\n| Passwords, accounts | No | Some | Yes |\n| Time / difficulty | Fast, easy | Medium | Slow, needs advanced tools |\n\n[img] resources/forensic-science/figs/df-extraction.jpg | Mobile phone data extraction compared (DF slide 33)\n\n[chart] How much of the phone each method can reach (illustrative)\nLogical | 35 | Basic\nFile system | 65 | Deeper\nPhysical | 100 | Full + deleted"
    },
    {
     "marks": 2,
     "q": "What is digital evidence (IO must maintain chain of custody)? Digital evidence seizing procedure (before / during / after).",
     "points": [
      "Definition, Cyber Security Act 2026 s.2 (DF 2)",
      "Examples of digital evidence (DF 4)",
      "Before seizure: six steps (DF 8)",
      "During: seven rules, computer and mobile details (DF 9, 11, 13)",
      "After: chain of custody, 5W+H+signature (DF 15–16); documents to lab (DF 39)"
     ],
     "model": "**Digital evidence** (Cyber Security Act 2026, s.2) means **information, data, pictures, audio, video or metadata stored, received or transmitted in an electronic device** — mobile, computer, laptop, pen drive, memory card, DVR — that may be relied on as evidence. It is used to identify a crime (murder or cyber crime), identify culprits, confirm statements and prove the authenticity of documents as scientific evidence (DF 2).\n\nExamples (DF 4): desktop, laptop, mobile phone, tablet, e-reader; storage (memory card, pen drive, HDD, SSD); DVR/NVR; input and output devices; CCTV footage; drone; digital camera; SIM; social-media data; GPS device; crypto-currency wallet.\n\n[timeline] Diagram to draw: seizing digital evidence — before, during, after\nBefore | photograph screen, airplane mode, check password, disconnect internet, screenshot open apps (DF 8)\nDuring | case no., date and time, exact place, witnesses, URL photos, device details in seizure list (DF 9, 11, 13)\n!After | Faraday bag / packaging, chain-of-custody form, documents to lab (DF 15–16, 23, 39)\n\n### Before seizing (DF 8)\n1. If a phone, tablet, laptop or PC is **switched on, photograph its screen first**.\n2. Put the mobile phone in **Airplane Mode**.\n3. Check whether the device is **password-protected**.\n4. If a password is present, obtain/remove it and take the **entire device** into custody.\n5. **Disconnect the device from the internet**.\n6. If Facebook, WhatsApp or Telegram is open, **take screenshots** and preserve them.\n\n### During seizure (DF 9, 11, 13)\n1. Write the **case reference (case number / GD number)** correctly.\n2. Record the **date and time** of seizure carefully.\n3. Describe the **place of seizure precisely** — avoid vague descriptions.\n4. Select **witnesses** carefully, especially when seizing Facebook IDs.\n5. If Facebook is open on a computer, **photograph it with the URL link**.\n6. At least **one police witness** must be present.\n7. With several accused, name **the person from whose possession** each item was recovered.\n• **Computer** (DF 11): manufacturer, model, HDD/SSD company, capacity, serial number, **MAC address**; collect the password or PIN.\n• **Mobile phone** (DF 13): manufacturer, model, **IMEI**, serial number, **SIM (MSISDN) number**.\n\n### After seizure — chain of custody (DF 15–16)\n**Chain of custody is a legal process.** After seizure, the IO must maintain the chain of custody following the chart (DF 15). Its main factors (DF 16):\n\n| Factor | Records |\n|---|---|\n| Who | who collected / received / handed over the exhibit |\n| What | which exhibit |\n| When | date and time |\n| Where | where it was collected, stored or transferred |\n| Why | purpose of the transfer |\n| How | how it was packed, sealed, preserved and carried |\n| Signature & documentation | signatures of everyone involved, full record |\n\nThen send to the lab with the **IO's application, the court authorization letter and the FIR copy** (DF 39).\n\n[key] A broken chain of custody lets the defence argue the evidence was altered, so the IO must record every hand-over (DF 15–16)."
    },
    {
     "marks": 1,
     "q": "Mobile forensics and voice forensics.",
     "points": [
      "Mobile forensics recap: what it recovers, tools (DF 26, 35)",
      "Voice (audio) forensic: matching voice, Batbox, Phonexia (DF 18–19)",
      "Use in Bangladesh cases"
     ],
     "model": "| | Mobile forensics | Voice (audio) forensics |\n|---|---|---|\n| Definition | Retrieving and analysing evidence from mobile phones in a forensically secure way (DF 26) | **Matching the voice of a criminal with a sample voice** (DF 18) |\n| Evidence | SMS, calls, contacts, photos, GPS, apps, WhatsApp databases, deleted data (DF 30–32) | Recorded calls, voice messages, audio clips, ransom or threat calls |\n| Tools | MD-NEXT, MD-RED, Oxygen, Cellebrite, AXIOM (DF 19, 35) | **Batbox Audio Forensic, Phonexia** (DF 19) |\n| Output | Extraction report linking the user to messages, places, contacts | Expert opinion: same / not the same speaker; edited or genuine |\n\n**Voice forensics** *(detail not on slides)*: the examiner takes a **specimen voice sample** from the suspect, reading the same words, then compares pitch, formants, accent, speaking rate and pronunciation, using spectrograms; the recording is also checked for **editing, splicing or AI-generated (deepfake) voice**, like the CCTV/video check for fake, edited or AI content (DF 18).\n\n[tip] Link the two: a phone extraction often gives the WhatsApp voice notes and call recordings, and voice forensics then proves who is speaking."
    }
   ]
  },
  {
   "id": "fs2",
   "rank": 2,
   "t": "t2",
   "covers": [
    "t2"
   ],
   "marks": 10,
   "q": "Definition of fingerprint, pattern of ridges, grooves and lines? Why fingerprint is unique? Types of fingerprints? How to extract fingerprint from white surface? Composite fingerprint? Describe the technique of extracting fingerprint. What is the type of impression? Importance of fingerprint. What is AFIS? Importance of AFIS?",
   "scenario": "Suggestion Q2. Sources: Fingerprint deck (FP), AFIS deck (AFIS) and the crime-scene equipment deck (EQ), all by Shampa Yeasmin, CID.",
   "parts": [
    {
     "marks": 2,
     "q": "Definition of fingerprint (pattern of ridges, grooves and lines). Why is a fingerprint unique?",
     "points": [
      "Definition (FP 2); friction skin (FP 42)",
      "Uniqueness: genetic + fetal environment + minutiae (FP 3, 6, 8, 10)",
      "Twins differ (FP 3); permanence (FP 9, 13)",
      "Two fundamental principles (FP 4)"
     ],
     "model": "**Fingerprint:** the **pattern of ridges, grooves and lines found on the skin of a person's fingertips** is known as a fingerprint. Fingerprints are generally **unique to each individual**, which makes them an important tool for personal identification (FP 2).\n\nFingerprint science rests on **friction skin**: the palms, fingers and soles are covered with raised lines called **papillary or friction ridges**, which carry sweat pores (FP 42). The low areas between ridges are the **grooves (furrows)**.\n\n### Why a fingerprint is unique (FP 3, 6–11)\n[triangle] Diagram to draw: three causes of uniqueness (FP 6–11)\nGenetic factors | genes set the general pattern: arch, loop or whorl (FP 6)\nFetal environment | pressure, fetal position, growth rate, weeks 10–16 (FP 8)\nMinutiae | the small ridge details are random (FP 10–11)\n= Unique print\n\n1. **Genetic factors** — genes decide the general pattern (arch, loop or whorl) but **not every tiny ridge detail** (FP 6).\n2. **Environmental factors in the womb** — ridges form between the **10th and 16th weeks of pregnancy**; pressure, fetal position, growth rate and surroundings differ slightly for every finger (FP 8).\n3. **Minutiae** — the arrangement of small ridge details (ridge ending, bifurcation, dot, island, lake, spur, bridge, delta, core, trifurcation) is never repeated (FP 10–11).\n4. **Even identical twins** with almost identical DNA have different fingerprints, because their growth and surroundings are not exactly the same (FP 3).\n\n**Permanence:** ridge patterns form before birth and remain unchanged for life; they grow larger but keep their arrangement; superficial damage heals with the same pattern, although deep scars can alter it (FP 9, 13).\n\n[img] resources/forensic-science/figs/fp-principles.jpg | Two fundamental principles: no two prints are identical; ridges are permanent (FP slide 4)\nresources/forensic-science/figs/fp-minutiae.jpg | Minutiae patterns (FP slide 10)\n\n[key] Two principles to write: (1) **individuality** — no two fingers have identical ridge characteristics; (2) **permanence** — ridges stay the same from cradle to grave (FP 4, 13)."
    },
    {
     "marks": 2,
     "q": "Types of fingerprints. Composite fingerprint.",
     "points": [
      "Loop (ulnar, radial), whorl (4 kinds), arch (plain, tented) (FP 22–25)",
      "Composite: two types combined, two deltas, two cores (FP 26)",
      "Frequency chart"
     ],
     "model": "In forensic science fingerprints are classified into **three basic types** by pattern (FP 22–24):\n\n| Type | Ridge flow | Deltas | Sub-types |\n|---|---|---|---|\n| **Loop** (most common) | Ridges enter from one side, curve round and **exit from the same side** (FP 22) | One | **Ulnar loop** — opens toward the little finger (ulna); **Radial loop** — opens toward the thumb (radius) (FP 23) |\n| **Whorl** | Circular, spiral or rounded ridges (FP 24) | **Two** (at least) | Plain whorl, central pocket loop whorl, double loop whorl, accidental whorl (FP 25) |\n| **Arch** | Ridges enter from one side and **exit from the opposite side**, rising in the middle (FP 24) | None | **Plain arch, tented arch** (FP 24) |\n\nWhorl sub-types (FP 25): **plain whorl** — a concentric circle with two deltas; **central pocket loop** — a loop with a whorl at its end; **double loop** — two loops forming an S shape; **accidental** — an irregular pattern combining types.\n\n[img] resources/forensic-science/figs/fp-types.jpg | Arch, loop and whorl with their sub-types (FP slide 28)\nresources/forensic-science/figs/fp-composite.jpg | Composite fingerprint (FP slide 26)\n\n### Composite fingerprint (FP 26)\nA **composite** pattern is a **combination of any two types, except the plain arch**, in one print. It has **at least two deltas and two cores**. The slide notes that composites and whorls together make up about **25%** of prints.\n\n[chart] Approximate share of the pattern types (loops most common: FP 22; whorls and composites ≈ 25%: FP 26; other figures are textbook values, not on slides)\nLoop | 65 | ≈ 60–65%\nWhorl + composite | 30 | ≈ 25–35%\nArch | 5 | ≈ 5%\n\n[tip] Draw three quick sketches — loop with one delta, whorl with two deltas, arch with none — and label core and delta."
    },
    {
     "marks": 2,
     "q": "How to extract a fingerprint from a white surface? Describe the technique of extracting fingerprint.",
     "points": [
      "Equipment: PPE, light sources, powder, brushes, tape, lifters, backing card (EQ 2–7, 15–22, 52–63; AFIS 10–22)",
      "Step-by-step lifting technique",
      "White surface: contrasting dark powder, transparent lift on a backing card (AFIS 20)",
      "Why lifting can fail (FP 49)"
     ],
     "model": "### Equipment (fingerprint kit, AFIS 10–22; EQ 52–63)\n• Search lights — **UV light, rechargeable light, LED light, heavy-duty torch, alternative light source** to find latent prints (AFIS 11–12, 28–29; EQ 17–22)\n• **Fingerprint developing powder** — black, white, grey and magnetic powders (AFIS 10, 14; EQ 52–53)\n• **Feather brush** and **retractable magnetic wand** (AFIS 15–16)\n• **Transparent lifting tape**, **scissors**, **hinged print lifters** (AFIS 17–19)\n• **Reversible latent print backing card** (black on one side, white on the other) (AFIS 20)\n• Fingerprint ink pad, magnifying glass, post-mortem record strip holder (AFIS 21–22, 25)\n• Camera and video camera to photograph the print before lifting (AFIS 27)\n\n### Technique of extracting (lifting) a latent fingerprint\n[flow] Diagram to draw: lifting a latent print (AFIS 10–27)\nWear gloves → Search with UV / oblique light → Photograph with scale → Dust powder with feather brush or magnetic wand → Photograph the developed print → Lift with transparent tape or hinged lifter → Mount on backing card → Label, seal, chain of custody\n\n1. **Protect** — wear gloves, mask and head cover so you do not leave your own prints (EQ 2–4).\n2. **Search** — use a UV light or an oblique torch beam to find invisible (latent) prints (AFIS 11–12).\n3. **Photograph** the area first, with a scale (EQ 43–45).\n4. **Develop** — dip the brush lightly in powder and dust gently along the ridge flow; on shiny surfaces use the magnetic wand, which leaves no brush marks (AFIS 14–16).\n5. **Photograph again** once the ridges appear.\n6. **Lift** — press transparent lifting tape (or a hinged lifter) over the print, smooth out bubbles and peel it off (AFIS 17–19).\n7. **Mount** on the backing card of contrasting colour (AFIS 20); write case no., place, date, collector.\n8. **Package** in a paper envelope, seal and record the chain of custody (AFIS 26).\n\n### On a white surface\nThe rule is **contrast**: on a **white or light-coloured surface use a dark (black or grey) powder**, so the ridges show black on white; then lift with transparent tape and mount on the **white side of the reversible backing card** (AFIS 20) *(contrast rule not written on slides)*. If the white surface is **porous paper**, powder works poorly; labs develop it chemically with **ninhydrin** (purple prints) *(not on slides)*.\n\n[trap] Why lifting fails (FP 49): specimens taken with stamp-pad ink that are partial, over-inked, blurred or smudged; too few ridge characteristics; mismatch between the forwarding letter and documents; no case number or signature on the forwarding letter."
    },
    {
     "marks": 2,
     "q": "What is the type of impression? Importance of fingerprint.",
     "points": [
      "Ten-print card: rolled and plain impressions (FP 35)",
      "Latent, patent, plastic prints (not on slides)",
      "Sources of fingerprints (FP 36)",
      "Ten importance points (FP 47–48)"
     ],
     "model": "### Types of impression\n**1. Ten-print impressions (FP 35)** — taken on a **ten-print card** (crime lab fingerprint card / applicant card):\n• **Rolled impressions** — each finger rolled nail to nail to record the whole pattern\n• **Plain (flat / slap) impressions** — the four fingers and thumbs pressed together, used to check the order of the rolled prints\n\n**2. Crime-scene impressions** *(classification not on slides)*:\n• **Latent** — invisible prints left by sweat and oil; need powder or light (the reason for the fingerprint kit)\n• **Patent (visible)** — made in blood, ink, paint or dust\n• **Plastic** — three-dimensional prints in soft material such as wax, soap or putty\n\n[img] resources/forensic-science/figs/fp-tencard.jpg | Fingerprint impression: ten-print cards (FP slide 35)\n\nSources of fingerprints (FP 36): crime scene, court, jail, hospital, accident place.\n\n### Importance of fingerprint (FP 47–48)\n1. **Personal identification** — identifies an individual accurately.\n2. **Uniqueness** — even identical twins differ.\n3. **Crime investigation** — prints at the scene give investigative leads.\n4. **Identification of suspects** — link a person to an object or crime.\n5. **Identification of dead bodies** and unknown persons.\n6. **Permanent characteristics** — unchanged for life.\n7. **Criminal record management** — fingerprint records of offenders.\n8. **Missing person identification.**\n9. **Personal verification** — passports, banking, security systems.\n10. **Court evidence** — properly collected prints are admissible.\n\nThe CID fingerprint lab compares disputed thumb impressions on documents with genuine prints using a scanner, CSI PIX and RASTER software and a ridge counter, and gives expert opinion to the IO or court; it also takes thumb impressions of migrants for 500 Taka (FP 38)."
    },
    {
     "marks": 2,
     "q": "What is AFIS? Importance of AFIS.",
     "points": [
      "Definition (AFIS 3)",
      "History in CID: May 2010, JDCF, 3,20,000 records (AFIS 4)",
      "Activities (AFIS 6) and importance (AFIS 7)",
      "Dhanmondi case (AFIS 5); VFAN (FP 46)"
     ],
     "model": "**AFIS (Automated Fingerprint Identification System)** is a **computerized system used to store, search, compare and identify the fingerprints** of a person for forensic and law-enforcement purposes. It identifies a person by comparing their fingerprints with those stored in a database; it is a **biometric solution based on electronic images of fingerprints and palm prints** (AFIS 3).\n\n**AFIS in CID** started in **May 2010** with support from the **Japan Debt Cancellation Fund (JDCF)**; by September 2026 it held about **3,20,000 records** (AFIS 4). CID bought **24 live-scan fingerprint workstations** to set up in courts (AFIS 8). **VFAN** verifies a fingerprint against both AFIS and the **NID database** (FP 46; AFIS 13).\n\n[flow] Diagram to draw: how AFIS gives a hit\nLatent print from scene → Scan / encode minutiae → Search the database → Candidate list → Expert verifies → Hit report (PC/PR) to IO\n\n### Activities of AFIS (AFIS 6)\n1. Prepares a **criminal database** with ten fingerprints and palm prints.\n2. Identifies **suspects from crime-scene prints**.\n3. Provides the suspect's previous conviction / previous record (**PC/PR**) through **hit reports**.\n4. Identifies **unidentified individuals**.\n5. Preserves fingerprints of **immigrant applicants**.\n6. Supplies information to any agency, including **NCB / Interpol**.\n7. Preserves fingerprints of citizens **repatriated from abroad**.\n\n### Importance of AFIS (AFIS 7)\n[hub] Diagram to draw: importance of AFIS (AFIS 7)\n= AFIS\nIdentifies criminals | from scene prints\nHelps investigation | gives leads\nFastest identification | minutes, not weeks\nUnknown dead bodies | and injured people\nLinks crimes | same print at many scenes\nLess workload | for investigators\nRecords | maintained centrally\n\n**Case (AFIS 5):** Dhanmondi Model PS case no. 20, 04/01/2026, sections 454/461/380 Penal Code — prints from the scene were matched to a suspect retrieved from the AFIS database."
    }
   ]
  },
  {
   "id": "fs3",
   "rank": 3,
   "t": "t3",
   "covers": [
    "t3",
    "t6"
   ],
   "marks": 10,
   "q": "Importance of forensic science? Types of forensic lab in BD? Importance of forensic lab? Describe any one forensic lab in BD (digital forensic lab, DNA forensic lab, fingerprint lab). Types of evidence in a crime scene? What are the tools needed to collect evidence? — together with suggestion Q6: Chain of custody steps? Importance of crime scene photography? Pattern of crime scene photography?",
   "scenario": "Suggestion Q3, with suggestion Q6 merged in (both are about handling a crime scene), so the 8 suggested questions fit a set of 7. Sources: equipment deck (EQ), lab slides in each deck.",
   "parts": [
    {
     "marks": 2,
     "q": "Importance of forensic science. Types of forensic lab in Bangladesh. Importance of forensic lab.",
     "points": [
      "Importance: identify, link, exclude, reconstruct, court",
      "CID Forensic Division labs: fingerprint, AFIS, handwriting, DNA, digital, chemical, crime scene (FP 17; AFIS 4; QD 23; DNA 18; DF 25, 47; AL 37)",
      "Importance of a lab"
     ],
     "model": "**Forensic science** is the application of science to law: it examines physical, biological, chemical and digital evidence so that courts can decide facts *(definition not on slides)*.\n\n### Importance of forensic science\n1. **Identifies** criminals, victims and dead bodies — fingerprints, DNA, AFIS (FP 47; DNA 16; AFIS 7).\n2. **Links** a suspect to the scene, victim or weapon (Locard's exchange principle: every contact leaves a trace *(not on slides)*).\n3. **Exonerates the innocent** — the first DNA case cleared an innocent suspect (DNA 11).\n4. **Reconstructs** what happened — e.g. CID's digital and chemical units proved the Secretariat fire (26/12/2024) started from an electrical spark (DF 47).\n5. Gives **objective scientific evidence** for court (Evidence Act s.45 expert opinion, QD 14) instead of relying only on witnesses and confessions.\n6. Settles **civil disputes** — paternity, land deeds, forged signatures (DNA 16; QD 19–21).\n\n### Forensic labs in Bangladesh (CID Forensic Division and others)\n| Lab | Since / fact | Slide |\n|---|---|---|\n| Fingerprint bureau / lab | 1903 (Henry system adopted in Bengal 1897) | FP 17, 38 |\n| AFIS | May 2010, JDCF; 3,20,000 records | AFIS 4 |\n| Handwriting / questioned document lab | 1903 | QD 23 |\n| Forensic DNA lab | case work since 2014 (JDCF); second DNA lab 2025 | DNA 18 |\n| Digital forensic lab / unit | mobile, computer, CCTV, audio | DF 25, 47 |\n| Chemical lab | alcohol, drugs, poisons (GC-MS) | AL 37 |\n| Crime scene unit | scene search and evidence | DF 47; DNA 14 |\n| Others *(not on slides)* | National Forensic DNA Profiling Lab (DMCH), ballistics, photography section (PRB 635(4), QD 14) | — |\n\n**Importance of a forensic lab:** a lab turns an exhibit into **admissible expert evidence**; it has the instruments (VSC 8000, GC-MS, PCR, AFIS), trained experts, standard procedures, quality control (AL 38) and secure custody that a police station cannot provide."
    },
    {
     "marks": 2,
     "q": "Describe any one forensic lab in Bangladesh (DNA forensic lab).",
     "points": [
      "CID DNA lab: JDCF, case work since 2014, international standard, DNA Act 2014 database (DNA 18)",
      "Sub-units and six stages (DNA 19–21)",
      "Success cases (DNA 46); submission rules (GL)"
     ],
     "model": "### The Forensic DNA Laboratory, CID (DNA 18–21, 46)\n• Set up under the Japanese Government's **JDCF (Japan Debt Cancellation Fund)** project; started case examination in **2014** (DNA 18).\n• Works to an **international standard** and keeps the **DNA database under the DNA Act 2014** (DNA 18).\n• Divided into sub-units: **screening lab, extraction lab, PCR lab, DNA profiling lab** (DNA 18).\n• A second DNA lab started in **2025**, after the Asia rape case (DNA 18).\n\n[flow] Diagram to draw: the six stages of a DNA profile in the lab (DNA 19–21)\nScreening (serology) → Extraction → Quantitation → PCR (amplification) → STR typing → Analysis & interpretation\n\n| Unit | Job (DNA 21) |\n|---|---|\n| Screening lab | finds whether DNA (blood, semen, saliva) is present |\n| Extraction lab | separates DNA from the biological material |\n| Quantitation | machine measures the amount of DNA |\n| PCR lab | copies (amplifies) specific DNA loci |\n| STR typing | GeneMapper software prepares the alleles |\n| Analysis | interprets mixtures, compares evidence with reference samples; profiles kept in **LIMS** |\n\n**Submission rules (GL 1–6):** reference samples from living people are taken **only at the CID DNA lab**, with the IO and two witnesses present; identity checked by NID and biometrics; packets sealed by a magistrate or forensic medical officer; with the IO's application, **court order**, FIR, seizure list and inquest report; report collected within 5 working days of the SMS.\n\n**Successes (DNA 46):** Asia rape case, Milestone accident, Lamia rape case, B.Baria murder, Netrokona child rape (Nov 2025).\n\n[tip] If you prefer the digital lab: CID digital forensic unit, extractor device + dongle software (MD-NEXT/MD-RED, Cellebrite, AXIOM), six phases, Secretariat fire case — 5 DVRs and 34 CCTV footages analysed (DF 25–28, 47)."
    },
    {
     "marks": 2,
     "q": "Types of evidence in a crime scene. What are the tools needed to collect evidence?",
     "points": [
      "Physical, biological, digital (EQ 50) plus impression, trace, documentary",
      "Tools by job: protect, secure, search, mark, document, collect, package (EQ 2–74)"
     ],
     "model": "### Types of evidence at a crime scene\n| Type | Examples | Packing (EQ 50) |\n|---|---|---|\n| **Physical** | knife, bullet, cartridge case, broken glass, tools, clothing | paper bag, cardboard box, plastic bag for small items |\n| **Biological** | blood, semen, saliva, hair, tissue, bones, teeth | paper bag (dry items), plastic bag (swabs), sterile tube (liquids) |\n| **Digital** | mobile, laptop, HDD, SSD, USB, memory card, CCTV DVR | anti-static bag, cushioned anti-static box |\n| **Impression** | fingerprints, footprints, tool marks (CC 49) | lifted on cards, casts |\n| **Trace** | fibres, dust, accelerants, paint (EQ 16) | folded paper, sealed containers |\n| **Documentary** | forged deeds, receipts, notebooks, bank records (CC 47) | paper envelope, no folding |\n\n### Tools needed (crime-scene equipment deck)\n[hub] Diagram to draw: crime-scene kit by job (EQ)\n= Crime-scene kit\nProtect | gloves, mask, head and shoe cover, Tyvek suit, eye glass (EQ 2–7)\nSecure | barrier tape, biohazard tape, tape stand (EQ 8–11)\nSearch | stepping pads, LED / UV / alternative light source, torch, magnet (EQ 12–24)\nMark | tented, pyramid, number and arrow markers, flags, chalk (EQ 31–39)\nDocument | camera, video, 360° camera, photo scale, measuring tape, sketch kit (EQ 40–48)\nCollect | swabs, tweezers, scraper, shovel, scissors, casting frame, fingerprint kit (EQ 25–30, 49, 52–67)\nPackage | paper bag, zipper bag, plastic, aluminium and glass containers, paper box, seals (EQ 68–74)\n\n[img] resources/forensic-science/figs/eq-packaging.jpg | Packaging of physical, biological and digital evidence (EQ slide 50)\n\n[trap] Never put wet biological evidence in plastic — it rots; air-dry it and use paper (AL 46: don't use plastic bags for wet evidence)."
    },
    {
     "marks": 2,
     "q": "Chain of custody steps (suggestion Q6).",
     "points": [
      "Definition: legal process (DF 15)",
      "Seven steps: collected, labelled, sealed, documented, stored, transported, received (AL 44)",
      "5W + H + signature (DF 16); record every transfer (CC 50)"
     ],
     "model": "**Chain of custody** is the **documented, unbroken record of who held an exhibit, when, where, why and how**, from the scene to the court. It is a **legal process** that the IO must maintain after seizure (DF 15).\n\n[flow] Diagram to draw: chain-of-custody steps (AL 44)\n1. Collected → 2. Identified & labelled → 3. Sealed → 4. Documented → 5. Stored → 6. Transported → 7. Received & analysed in the lab → 8. Produced in court\n\nEach step in detail:\n1. **Collection** — by an authorised person with gloves, noted in the seizure list with witnesses (DF 9).\n2. **Identification and labelling** — case no., item, description, date, time, collector's name, designation, ID and signature (GL 4; AL 36).\n3. **Sealing** — tamper-evident evidence seal; DNA packets sealed by a magistrate or forensic medical officer (EQ 74; GL 4).\n4. **Documentation** — chain-of-custody form: **who, what, when, where, why, how, signature** (DF 16).\n5. **Storage** — secure malkhana / evidence room, correct temperature, away from sunlight and moisture (AL 46).\n6. **Transport** — with a forwarding letter, carried by a named officer; delay must be explained (GL 6).\n7. **Receipt and analysis** — lab signs for it, checks seals, records results.\n8. **Return / court** — every later hand-over signed again (CC 50: record every transfer).\n\n[key] If any link is missing, the defence can claim the exhibit was swapped or tampered with, and the evidence can be rejected."
    },
    {
     "marks": 2,
     "q": "Importance of crime scene photography. Pattern of crime scene photography (suggestion Q6).",
     "points": [
      "Photography is the first step: screen photo before seizing (DF 8), Facebook with URL (DF 9)",
      "Equipment: camera, video, 360° camera, photographic scale (EQ 40–45)",
      "Pattern: overall → mid-range → close-up (with and without scale) — not on slides"
     ],
     "model": "### Importance of crime scene photography\n1. **Permanent record** of the scene exactly as found, before anything is moved — the scene cannot be preserved, but the photo can.\n2. **Captures fragile evidence** that changes: screens of running devices must be photographed first (DF 8); an open Facebook page is photographed **with its URL** (DF 9).\n3. **Supports the seizure list and sketch** — shows where each exhibit lay.\n4. **Shows size and detail** through a **photographic scale** for fingerprints, wounds, footprints (EQ 43–45).\n5. **Helps the lab and experts** — prints are photographed before lifting; the photography section enlarges documents (PRB 635(4), QD 14).\n6. **Court evidence** — lets the judge \"see\" the scene; supports the chain of custody.\n7. **Identification** — sample donors are photographed and the photo certified by the IO (GL 3).\n\n### Pattern (sequence) of crime scene photography *(standard practice, not on slides)*\n[flow] Diagram to draw: photograph from wide to close\n1. Overall (establishing) shots → 2. Mid-range shots → 3. Close-up without scale → 4. Close-up with scale → 5. 360° / video walk-through\n\n| Stage | What it shows |\n|---|---|\n| **Overall** | the whole scene from all four corners and the entrance; outside to inside |\n| **Mid-range** | an item and its relation to nearby fixed objects (door, bed) |\n| **Close-up** | the item itself, filling the frame, **first without and then with a scale** (EQ 43–45) |\n| **360° / video** | a **360-degree live scanning camera** and video camera record the whole scene (EQ 40–41) |\n\n[tip] Rules to add: photograph before touching; keep a photo log (number, time, direction); use evidence markers and numbers in the frame (EQ 31–37)."
    }
   ]
  },
  {
   "id": "fs4",
   "rank": 4,
   "t": "t4",
   "covers": [
    "t4"
   ],
   "marks": 10,
   "q": "Definition and types of question document (10 points and sections)? Objective of handwriting? Characteristics of individual handwriting? Which equipment is used to collect disguised handwriting? Forensic examination process by experts.",
   "scenario": "Suggestion Q4. Source: Questioned Documents & Handwriting deck (QD), Shampa Yeasmin, CID; case: Cumilla land-deed forgery (QD 19–21).",
   "parts": [
    {
     "marks": 3,
     "q": "Definition and types of questioned document (10 points) and the legal sections.",
     "points": [
      "Document: Penal Code s.29 (QD 2)",
      "Questioned document definition (QD 3)",
      "Ten types (QD 4–5)",
      "Sections: PRB 640, 294, 635(4); Evidence Act 45, 67; Penal Code 463–477A (QD 14)"
     ],
     "model": "**Document (Penal Code, section 29):** any matter expressed upon any substance by means of **letters, figures or marks**, or more than one of those means, intended to be or which may be used for the purpose of recording that matter (QD 2).\n\n**Questioned document:** any document whose **authenticity, origin or authorship is disputed** or needs verification — handwritten, typed, printed, altered or forged (QD 3). The examiner must first examine every element of the document patiently, then compare signatures and thumb impressions (QD 3).\n\n### Ten types of questioned documents (QD 4–5)\n1. **Handwritten documents** — letters, signatures, deeds, notes\n2. **Printed documents** — contracts, cheques, certificates\n3. **Altered or tampered documents** — erased, modified or obliterated writing\n4. **Forgery and counterfeit materials** — fake currency, fake NIDs\n5. **Anonymous writings** — ransom notes, threatening letters\n6. **Ink and paper of documents** — different ink or paper used to disguise authenticity or age\n7. **Typewritten and printed documents** — fonts, toner, printers\n8. **Digital document issues** — metadata, deepfakes, hacking, software edits\n9. **Obscured or damaged documents** — burned, water-damaged, partly destroyed\n10. **Forgery of land and bank cheque documents**\n\n### Legal sections (QD 14)\n| Section | Provision |\n|---|---|\n| **PRB 640** | appointment of a Government handwriting expert to give opinion and testify |\n| **PRB 294** | sending a suspicious / questioned document to a Government expert |\n| **PRB 635(4)** | photography section's duty to make enlargements |\n| **Evidence Act s.45** | opinion of experts on handwriting, fingerprints, science, art is relevant |\n| **Evidence Act s.67** | proof of signature and handwriting of the person alleged to have signed |\n| **Penal Code ss.463–477A** | forgery offences |\n\nAnalysis techniques (QD 6): handwriting analysis, ink and paper analysis, erasures and alterations (UV, imaging), indentation analysis, printing process analysis, age determination."
    },
    {
     "marks": 2,
     "q": "Objective of handwriting examination.",
     "points": [
      "Primary objective: authenticity and authorship (QD 11)",
      "Ten objectives (QD 11–12)",
      "Importance: cases (QD 13)"
     ],
     "model": "**Handwriting** is called **brain writing**: a neuro-muscular process controlled by signals from the nervous system, learned by long practice (QD 7).\n\nThe **primary objective** of handwriting examination is to **determine the authenticity and possible authorship** of questioned handwriting and signatures through systematic scientific comparison (QD 11).\n\n[cycle] Diagram to draw: objectives of handwriting examination (QD 11–12)\nIdentify the writer → Compare with standards → Detect forgery → Verify authenticity → Detect alterations → Spot disguise → Name anonymous authors\n= Who wrote it, and is it genuine?\n\n1. **Identification of the writer**\n2. **Comparison** of questioned with known (standard) samples\n3. **Detection of forgery** — simulated and traced signatures\n4. **Verification of authenticity** — genuine or fabricated\n5. **Detection of alterations** — additions, deletions, overwriting, erasures\n6. **Identification of disguised handwriting**\n7. **Determination of writing characteristics** — letter formation, slant, spacing\n8. **Examination of anonymous documents** — threat letters, ransom notes\n9. **Investigation of disputed documents** in criminal and civil cases\n10. **Assistance in criminal investigation** — link suspects to documents\n\nUsed in (QD 13): forgery and fraud, fake signatures on cheques, anonymous letters, suicide and ransom notes, disputed wills, bank fraud, identity crimes."
    },
    {
     "marks": 2,
     "q": "Characteristics of individual handwriting.",
     "points": [
      "Fifteen individual characteristics (QD 9–10)",
      "Principles: no two alike, natural variation (QD 18)",
      "Class vs individual characteristics"
     ],
     "model": "### Fifteen individual characteristics (QD 9–10)\n| # | Characteristic | Meaning |\n|---|---|---|\n| 1 | Size | large, medium or small letters |\n| 2 | Slant | right, left or vertical |\n| 3 | Spacing | between letters, words, lines |\n| 4 | Alignment | position relative to the baseline |\n| 5 | Pen pressure | light, medium, heavy, graduated |\n| 6 | Letter formation | the writer's own way of forming letters |\n| 7 | Connecting strokes | how letters join |\n| 8 | Speed | fast, medium, slow |\n| 9 | Rhythm | natural flow and smoothness |\n| 10 | Baseline habits | writing rises, falls or stays straight |\n| 11 | Pen lifts | where the pen leaves the paper |\n| 12 | Initial and terminal strokes | how letters and words start and end |\n| 13 | Letter proportion | relative height and width |\n| 14 | Writing movement | finger, hand, wrist, arm movement |\n| 15 | Individual habits | repeated personal features |\n\n### Principles behind them (QD 18)\n• **No two persons write exactly alike.**\n• **Natural variation** — nobody writes identically twice; a perfect match suggests tracing.\n• **Class characteristics** (cursive or print style, taught in a school) are shared by groups; **individual characteristics** above identify one writer.\n• Writing changes with **age, illness, injury, fatigue, emotion and position**.\n• **Disguise and simulation** — a writer may alter his own writing or copy someone else's.\n\n[key] Class characteristics narrow the group; individual characteristics identify the writer."
    },
    {
     "marks": 1,
     "q": "Which equipment is used to collect (and examine) disguised handwriting?",
     "points": [
      "Collect: questioned, standard, specimen signatures (QD 17)",
      "Instruments: magnifier, angle-poise lamp, divider, UV lamp, digital microscope, camera, VSC 8000 (QD 15–16)"
     ],
     "model": "**Collecting:** a disguised writing is exposed by comparing it with enough **known writing** (QD 17): **questioned** signature (the disputed one), **standard** (admitted) signatures written in the normal course of life, and **specimen** signatures written in front of the IO or court. *(Practice, not on slides: take specimens several times, dictated, at normal speed, with the same type of pen and paper — disguise cannot be kept up across many samples.)*\n\n**Instruments (QD 15–16):** open eye; **magnifier / loupe**; **angle-poise lamp** (oblique light shows pressure and indentations); **divider** (measures proportions); **UV ray lamp**; **high-intensity light**; **digital microscope**; **digital camera**; **VSC 8000 / 9000 HS (Video Spectral Comparator)** — works on reflection, absorption, fluorescence, infrared and ultraviolet examination to separate inks and reveal alterations."
    },
    {
     "marks": 2,
     "q": "Forensic examination process by experts (with the CID case).",
     "points": [
      "Case: Cumilla district court land deed, Dec 2025 (QD 19)",
      "Steps: visual, microscopic, IR/UV, comparison with VSC 8000 (QD 20)",
      "VSC workflow (QD 22); opinion and outcome (QD 21)"
     ],
     "model": "**Case (QD 19–21):** In **December 2025** in the **Cumilla district court**, Mr X produced a registered land deed bearing Mr Y's signature; Mr Y said he never sold the land and his signature was forged. The court sent the deed to the **CID Forensic Document Examination Lab**.\n\n[flow] Diagram to draw: the expert's examination process (QD 20–22)\nCase assigned by SS Forensic → Visual examination → Microscopic analysis → IR and UV examination → Comparison on VSC 8000 → Expert opinion → Report to court\n\n1. **Visual examination** — the disputed signature showed **unnatural tremors and hesitations**; pen pressure differed from admitted signatures.\n2. **Microscopic analysis** — under a stereomicroscope, **ink retouching** and missing smoothness showed a **traced or slowly written** forgery.\n3. **Infrared and UV examination** — no erasure, but different ink-flow characteristics confirmed forgery attempts.\n4. **Comparison with standard signatures** — the **VSC 8000** magnified and **overlaid** the questioned signature on genuine ones; differences in **stroke sequence, spacing and slant** were recorded (QD 20–21).\n5. **Expert opinion** — the signature did not match Mr Y's natural writing habits; it was **forged, most likely by tracing** (QD 21).\n6. **Outcome** — the deed was declared fraudulent and Mr X was charged (QD 21).\n\nVSC workflow (QD 22): place document → select light (visible, UV, IR, transmitted, oblique) → capture image → software analysis → compare → interpret and report.\n\n[tip] Care of documents (QD 29–30): handle softly, mark carefully, never repair, document instantly, pack safely, transport safely, unbox carefully — and never fold, staple or write on the questioned document."
    }
   ]
  },
  {
   "id": "fs5",
   "rank": 5,
   "t": "t5",
   "covers": [
    "t5"
   ],
   "marks": 10,
   "q": "Alcohol and sources of alcohol? Effect of alcohol on human body? Different types of drugs?",
   "scenario": "Suggestion Q5. Source: Alcohol, Intoxication & Effects on the Human Body deck (AL), Shampa Yeasmin, CID; drug classes also from the OC-5 Drug Trafficking deck (MCCJ 527).",
   "parts": [
    {
     "marks": 3,
     "q": "What is alcohol? Sources of alcohol.",
     "points": [
      "Definition: clear, flammable liquid; –OH group (AL 3)",
      "WHO definition: toxic, psychoactive, dependence-producing (AL 3–4)",
      "Four alcohols table (AL 5); ethanol properties (AL 7)",
      "Eight sources (AL 8)"
     ],
     "model": "**Alcohol** is a **clear, flammable liquid compound** which is the intoxicating agent in fermented and distilled drinks like beer and wine. Chemically, alcohols are organic compounds with one or more **hydroxyl (–OH) groups attached to a carbon atom** (AL 3).\n\n**WHO definition:** alcohol is a **\"toxic and psychoactive substance with dependence-producing properties\"** (AL 3). Key aspects (AL 4): **toxic** (harms the digestive and cardiovascular systems), **psychoactive** (changes brain function, mood and behaviour), **dependence-producing** (tolerance, misuse, dependence) and **carcinogenic**.\n\n| Alcohol | Formula | Toxicity (AL 5) |\n|---|---|---|\n| **Ethanol** | C₂H₅OH | beverage alcohol |\n| **Methanol** | CH₃OH | highly toxic (blindness, death — the cause of \"bhejal mod\" deaths *(not on slides)*) |\n| **Isopropanol** | C₃H₈O | toxic |\n| **Ethylene glycol** | C₂H₆O₂ | poison |\n\nEthanol (AL 7): colourless, volatile, flammable, characteristic odour, miscible with water, boiling point **78.37 °C**, density **0.789 g/mL** — its volatility is why **breath testing and headspace gas chromatography** work.\n\n### Sources of alcohol (AL 8)\n[hub] Diagram to draw: sources of alcohol (AL 8)\n= Alcohol\nNatural fermentation | sugar + yeast (toddy, tari)\nBeer | fermented grain\nWine | fermented fruit\nSpirits | distilled: whisky, vodka, rum\nIndustrial alcohol | solvents, fuel\nMedicinal alcohol | tinctures, syrups\nHand sanitizers | 60–80% alcohol\nIllicit alcohol | home-made, methanol risk"
    },
    {
     "marks": 4,
     "q": "Effect of alcohol on the human body.",
     "points": [
      "ADME pharmacokinetics (AL 9)",
      "Absorption 20% stomach / 80% small intestine, peak 30–90 min (AL 11)",
      "Distribution, metabolism ADH → acetaldehyde → ALDH → acetate (AL 12–13)",
      "BAC table (AL 15); brain effects (AL 18); organs (AL 19–20); signs (AL 21); poisoning (AL 26)"
     ],
     "model": "### How alcohol moves through the body — ADME (AL 9–13)\n[flow] Diagram to draw: pharmacokinetics of alcohol (AL 9)\nAbsorption (20% stomach, 80% small intestine) → Distribution (brain, heart, liver, placenta) → Metabolism (95% in liver) → Excretion (breath, urine, sweat)\n\n• **Absorption** (AL 11): **20% in the stomach, 80% in the small intestine**; peak blood level in **30–90 minutes**. Affected by food, gender, body weight, concentration and carbonated drinks.\n• **Distribution** (AL 12): spreads quickly to brain, heart, liver, kidney, lungs, muscles; **crosses the blood-brain barrier and the placenta**; not stored in fat.\n• **Metabolism** (AL 13): **95% in the liver**: ethanol → (alcohol dehydrogenase, ADH) → **acetaldehyde** → (aldehyde dehydrogenase, ALDH) → **acetate** → CO₂ + H₂O + energy. Elimination rate **0.015–0.020% BAC per hour**.\n\n[img] resources/forensic-science/figs/al-body.jpg | Effects of alcohol on the human body — ADME (AL slide 10)\n\n### Blood Alcohol Concentration (BAC) and its effect (AL 14–15)\n[chart] BAC and impairment (AL 15)\n0.02% | 2 | Mild effects\n0.05% | 5 | Noticeable impairment\n0.08% | 8 | Significant impairment\n0.20% | 20 | Severe intoxication\n\n### Effects on the brain (AL 18)\n| Early | Moderate | Severe |\n|---|---|---|\n| relaxation, reduced inhibition, impaired judgment, reduced attention | slurred speech, poor coordination, delayed reaction, blurred vision | confusion, loss of consciousness, respiratory depression, coma, death |\n\n### Effects on body systems (AL 19–20)\n[hub] Diagram to draw: organs damaged by alcohol (AL 19)\n= Chronic alcohol use\nLiver | fatty liver → hepatitis → cirrhosis\nHeart | hypertension, arrhythmia, cardiomyopathy, heart failure\nStomach & gut | gastritis, ulcers, pancreatitis\nKidneys | dehydration, electrolyte imbalance, damage\nBrain | dependence, memory loss\nFetus | crosses placenta (AL 12)\n\n[img] resources/forensic-science/figs/al-liver.jpg | Progression of liver damage to cirrhosis (AL slide 20)\n\n**Signs of intoxication (AL 21):** physical — alcohol odour, red eyes, flushed face, unsteady walk; neurological — slurred speech, delayed reactions, **nystagmus**, drowsiness; behavioural — aggression, emotional instability, poor judgment, risk-taking.\n\n**Alcohol poisoning (AL 26):** confusion, vomiting, slow or irregular breathing, cyanosis, hypothermia, seizures, unresponsiveness → call emergency services, keep the airway open; never assume the person will \"sleep it off\".\n\n[key] Crime link (AL 23–25): reduced inhibition, impaired judgment and impulsivity raise the risk of assault, domestic violence, sexual assault, robbery, homicide and drunken driving."
    },
    {
     "marks": 3,
     "q": "Different types of drugs.",
     "points": [
      "Drugs tested in a dope test (AL 41)",
      "Classes by effect: depressants, stimulants, hallucinogens, narcotics (not on slides)",
      "Bangladesh drugs: yaba, ice, phensedyl, heroin, ganja (OC-5)",
      "Screening vs confirmatory test (AL 42–43)"
     ],
     "model": "A **drug** is any substance that changes the body's or mind's functions; a **dope test** detects whether a person used certain drugs or their metabolites (AL 39).\n\n### Drugs commonly tested (AL 41)\n**Cannabis compounds, cocaine and its metabolites, opioids, amphetamine-type stimulants (ATS), benzodiazepines**, and other drugs in the test panel.\n\n### Types of drugs by effect *(classification not on slides; examples from AL 41 and OC-5)*\n| Type | Effect on the brain | Examples (Bangladesh in bold) |\n|---|---|---|\n| **Depressants** | slow the CNS | alcohol, **benzodiazepines** (sedative pills), barbiturates |\n| **Narcotics / opioids** | pain relief, euphoria, strong dependence | opium, morphine, **heroin**, **phensedyl** (codeine syrup), pethidine, fentanyl (OC-5) |\n| **Stimulants** | speed up the CNS | **yaba** (methamphetamine + caffeine), **ice / crystal meth**, cocaine, amphetamine (OC-5) |\n| **Cannabinoids** | mixed: relaxant + mild hallucinogen | **ganja**, hashish, bhang (OC-5) |\n| **Hallucinogens** | distort perception | LSD, magic mushrooms, new psychoactive substances |\n| **Inhalants** | quick intoxication | glue (dandi), solvents |\n\n[chart] Drug classes — strength of dependence (illustrative ranking, not on slides)\nOpioids (heroin) | 10 | Very high\nStimulants (yaba, ice) | 8 | High\nDepressants (alcohol, sedatives) | 7 | High\nCannabis | 4 | Moderate\nHallucinogens | 2 | Low\n\n### How drugs are proved in the lab (AL 40–45)\n[flow] Diagram to draw: dope test\nSample (urine, blood, saliva, hair, breath) → Screening test (negative / presumptive positive) → Confirmatory test (GC-MS, LC-MS/MS) → Report with chain of custody\n\n[trap] A positive dope test shows **exposure**, not addiction or impairment; interpretation depends on specimen, cut-off, timing and medical history (AL 45)."
    }
   ]
  },
  {
   "id": "fs6",
   "rank": 6,
   "t": "t7",
   "covers": [
    "t7"
   ],
   "marks": 10,
   "q": "Security features of banknotes? Production steps of govt currency? Elements of counterfeit currency?",
   "scenario": "Suggestion Q7. Source: Counterfeit Currency, Currency Security & Methods of Counterfeit Notes Detection deck (CC), Shampa Yeasmin, CID.",
   "parts": [
    {
     "marks": 4,
     "q": "Security features of banknotes.",
     "points": [
      "Twelve features (CC 9, 17–18)",
      "How to check each: look, feel, tilt, UV (CC 34–38)",
      "Lab examination: VSC 9000, microscopy, ink and fibre analysis (CC 39)"
     ],
     "model": "Genuine notes are engineered with **multiple, overlapping layers of protection** built in from the start (CC 9).\n\n[img] resources/forensic-science/figs/cc-features.jpg | Security features built in from the start (CC slide 9)\n\n### Twelve security features (CC 17–18)\n| # | Feature | What it is | How to check (CC 34–38) |\n|---|---|---|---|\n| 1 | **Watermark** | portrait or design inside the paper | hold to light: clear, multi-tonal |\n| 2 | **Security thread** | metallic / holographic thread embedded in paper | transmitted light; embedded, not printed |\n| 3 | **Colour-shifting ink** | numeral changes colour with angle | tilt the note |\n| 4 | **Micro-printing** | tiny text | magnifier |\n| 5 | **Intaglio (raised) printing** | raised ink on portrait and numerals | feel it |\n| 6 | **Serial numbers** | unique number on each note | spacing, font, no duplicates |\n| 7 | **UV features** | fluorescent fibres, numbers, patterns | UV lamp |\n| 8 | **Holograms** | images change when tilted | tilt; fakes are static |\n| 9 | **Colour and design consistency** | sharp, vivid, no blurring | compare with genuine |\n| 10 | **Size and paper quality** | cotton-polymer, crisp | feel and measure |\n| 11 | **Optically variable features** | 3D effects on tilting | tilt |\n| 12 | **Embedded fibres** | coloured / fluorescent fibres | magnifier, UV |\n\nAlso on CC 9: **latent image** (hidden image seen at an angle) *(explanation not on slides)*.\n\n[layers] Diagram to draw: five levels of detection (CC 33)\nVisual | print quality, portrait, spelling (CC 34)\nTactile | crisp paper, raised intaglio (CC 34)\nOptical | watermark, thread, colour shift, hologram, UV / IR (CC 35–37)\nChemical | ink (thin-layer chromatography), paper fibres (CC 39)\nInstrumental | VSC 9000, stereo microscope, UV detector, counting machines (CC 38–39)"
    },
    {
     "marks": 3,
     "q": "Production steps of government currency.",
     "points": [
      "Issuing authority: Bangladesh Bank; SPCBL prints (CC 7, 12)",
      "Six steps (CC 10–12)",
      "Life cycle (CC 14)"
     ],
     "model": "**Issuing authority:** a country's government or central bank — in Bangladesh, **Bangladesh Bank** — decides the need for new currency and the security specifications; the taka has been used since **4 March 1972** (CC 7). Notes are printed and coins minted by the **Security Printing Corporation (Bangladesh) Ltd (SPCBL)**, Gazipur, under Bangladesh Bank supervision (CC 12).\n\n[flow] Diagram to draw: production steps of government currency (CC 10–12)\n1. Design → 2. Materials (paper, ink) → 3. Printing → 4. Security features → 5. Quality control → 6. Packaging & distribution\n\n1. **Designing** — designers and engravers create the artwork: national themes, portraits, monuments, colours, plus watermarks, holograms and microprinting (CC 8, 10).\n2. **Selection of materials** — **cotton-based or polymer substrate**; special **UV-sensitive, colour-shifting and magnetic inks** (CC 10).\n3. **Printing technologies** (CC 10):\n• **Offset** — multi-colour background and fine detail\n• **Intaglio** — raised tactile texture\n• **Silkscreen** — UV-reactive and colour-shifting elements\n• **Letterpress** — serial numbers\n4. **Integration of security features** — watermark during paper making, holographic strips, micro-printing, security thread, colour-shifting ink, serial numbers (CC 11).\n5. **Quality control** — every note inspected; **defective notes destroyed immediately** (CC 12).\n6. **Packaging and distribution** — bundled, sealed, transported under high security to the central bank, then to commercial banks and ATMs (CC 12).\n\n[img] resources/forensic-science/figs/cc-lifecycle.jpg | The currency life cycle (CC slide 14)\n\nLife cycle (CC 14): design → security substrate → printing → security features → serial numbering → inspection → cutting → counting & packaging → secure storage → distribution."
    },
    {
     "marks": 3,
     "q": "Elements of counterfeit currency (with methods and the law).",
     "points": [
      "Definition (CC 4–5)",
      "Four elements (CC 5)",
      "Penal Code 489A–489E (CC 5)",
      "Methods (CC 23–26) and indicators (CC 27); investigation (CC 46–50)"
     ],
     "model": "**Counterfeit currency** is any banknote or coin **fraudulently manufactured, altered or reproduced without authorization** from the government or central bank (CC 4). Legal definition: *\"a forged or imitation currency note made to resemble genuine currency and intended to deceive people into accepting it as genuine\"* (CC 5).\n\n### The four key elements (CC 5)\n[cycle] Diagram to draw: four elements of counterfeit currency (CC 5)\n1. Unauthorized production → 2. Resemblance to genuine currency → 3. Intent to deceive → 4. Intended use as real money\n= Counterfeit currency\n\n1. **Unauthorized production** — made by someone with no authority from Bangladesh Bank.\n2. **Resemblance to genuine currency** — made to look like a real note.\n3. **Intent to deceive** — the maker means people to accept it as genuine.\n4. **Intended use as real money** — it is meant to circulate (a film prop note lacks this element).\n\n**Law:** **Penal Code 1860, ss.489A–489E** punish counterfeiting, using, possessing, making instruments for and distributing counterfeit notes; under **s.489A** the punishment is **imprisonment for life** or fine (CC 5).\n\n### Counterfeiting methods (CC 23–26)\n| Method | Quality |\n|---|---|\n| Photocopying | poor; no security features |\n| Inkjet / laser printing | better colour, no embedded features |\n| Digital scanning + image editing | adjusted colours, many copies |\n| **Offset printing** | high quality — used by organized groups |\n| **Bleached notes** | low notes bleached, higher value printed on genuine paper |\n| Forged serial numbers | many fakes share one number |\n| Block and tracing processes | hand-made with blocks or tracing paper |\n\n**Indicators (CC 27):** poor print, wrong colours, blurred text, repeated serials, no UV response, no raised print, fake watermark, poor paper, surface-printed thread, misaligned design.\n\n[tip] Investigation (CC 46–50): secure → search → document → collect (notes, printers, paper, ink, templates, computers, fingerprints, bank records) → send to SS Forensic, CID → keep the chain of custody."
    }
   ]
  },
  {
   "id": "fs7",
   "rank": 7,
   "t": "t8",
   "covers": [
    "t8"
   ],
   "marks": 10,
   "q": "What is DNA? Features of DNA. Double helix structure with pic. DNA related evidence in crime scene? DNA related and biological related evidence searching and packaging? Find out parental relation from DNA profile.",
   "scenario": "Suggestion Q8. Sources: Forensic DNA deck (DNA), CID DNA sample guideline (GL), DNA Act 2014.",
   "parts": [
    {
     "marks": 3,
     "q": "What is DNA? Features of DNA. Double helix structure with picture.",
     "points": [
      "Definition: hereditary molecule (DNA 2)",
      "Chromosomes 23 pairs (DNA 3); same in every cell (DNA 4)",
      "Features: double helix, nucleotides, sugar-phosphate-base, A-T G-C (DNA 6–7)",
      "Watson & Crick 1953; draw the ladder"
     ],
     "model": "**DNA (deoxyribonucleic acid)** is the **biochemical molecule that carries genetic information** in living organisms. It controls growth, development and characteristics; it is the **hereditary molecule** with a **unique genetic blueprint** (DNA 2).\n\n• DNA is packed into **chromosomes** in the nucleus: **23 pairs (46)** in humans — **22 pairs of autosomes and 1 pair of sex chromosomes (XX female, XY male)**; one of each pair comes from the father, the other from the mother (DNA 3).\n• **DNA is present in every cell and is identical in every cell** of a person (DNA 4) — so blood, saliva, semen, hair root, bone and tooth all give the same profile.\n\n### Features of DNA (DNA 6–7)\n1. **Double helix** — two long strands twisted round each other like a **twisted ladder**; discovered in **1953 by James Watson and Francis Crick**.\n2. **Nucleotides** — each strand is made of repeating units called nucleotides.\n3. **Three parts of a nucleotide** — **deoxyribose sugar, phosphate group, nitrogenous base**.\n4. **Four bases** — **Adenine (A), Thymine (T), Guanine (G), Cytosine (C)**.\n5. **Complementary base pairing** — **A pairs with T, G pairs with C**.\n6. **Repeats differ between people** — the number of short tandem repeats (e.g. GA repeated 8 vs 10 times) differs from person to person; this is what a DNA profile measures (DNA 9–10).\n\n[img] resources/forensic-science/figs/dna-helix.jpg | DNA double helix, nucleotides and base pairing (DNA slide 7)\nresources/forensic-science/figs/dna-structure.jpg | Structure of DNA: unwound ladder and double helix (DNA slide 8)\n\n### Drawing the ladder (draw this in the exam)\n| Strand 1 (sugar–phosphate backbone) | Base pair (rung) | Strand 2 (backbone) |\n|---|---|---|\n| S–P | **A ═ T** | P–S |\n| S–P | **G ≡ C** | P–S |\n| S–P | **T ═ A** | P–S |\n| S–P | **C ≡ G** | P–S |\n| S–P | **A ═ T** | P–S |\n\n[key] Sides of the ladder = sugar + phosphate; rungs = paired bases (A–T, G–C); the ladder is twisted into a double helix."
    },
    {
     "marks": 3,
     "q": "DNA related evidence at a crime scene. DNA and biological evidence: searching and packaging.",
     "points": [
      "Sources: victim, scene, away from scene (DNA 12)",
      "Biological evidence list (DNA 13) and crime-scene items table (DNA 24–26)",
      "Collection: cut, swab (DNA 31–32); dead bodies (DNA 33–38); rape cases (DNA 45)",
      "Packaging: paper bag, plastic bag for swabs, sterile tube (DNA 17; EQ 50); seal and label (GL 4)"
     ],
     "model": "### Sources of DNA evidence (DNA 12–13)\nSample from the **victim**; items **at the crime scene**; items **away from the scene**. Biological evidence: **blood, buccal swab, tooth, clothes with semen, cigarette filter, saliva** (DNA 13).\n\n| Evidence | Where on it | Possible DNA source (DNA 24–26) |\n|---|---|---|\n| Hat / mask | inside | sweat, dandruff |\n| Eye glasses | nose and ear pieces | sweat, skin |\n| Toothbrush, chewing gum | surface | saliva |\n| Cigarette butt | butt | saliva |\n| Envelope / stamp | gummed area | saliva |\n| Bottle, glass, can | mouthpiece | saliva, sweat |\n| Bed sheet, pillow, blanket | surface | hair, sweat, semen |\n| Fingernails | scrapings | cells, blood (of the attacker) |\n| Knife | handle, blade | blood, sweat, tissue |\n\n### Searching and collecting (DNA 31–45; EQ 15–22, 64–67)\n[flow] Diagram to draw: biological evidence from search to lab\nProtect (gloves, mask, Tyvek suit) → Search with LED / UV / alternative light → Photograph and mark → Collect (swab, cut, forceps) → Air-dry → Pack in paper / tube → Seal, label → Chain of custody → CID DNA lab\n\n• **Search** with an **alternative light source / UV**, which shows body fluids (urine, semen), bite marks and trace evidence up to **20 feet** away (EQ 16).\n• **PPE** prevents contamination by the officer's own DNA: mask, head cover, Tyvek suit (EQ 3–6).\n• If the stain cannot be picked off, **cut** the piece (carpet, mattress, car seat) (DNA 31); if the object is large or immovable (road, furniture, soil), **swab** it with a sterile swab moistened in sterile water (DNA 32; EQ 64–67).\n• **Dead bodies** (DNA 33–38): normal — buccal swab, nails, blood, muscle; decomposed — muscle, nail blood; skeleton — **teeth or long bones (humerus, femur)**; tissue 5–10 g, **refrigerated, never in formalin**; bone 3–4 inches, **never bleached**.\n• **Rape cases** (DNA 45): vaginal swab **before shower and within 72 hours**; garments not washed; fingernail scrapings; reference blood or buccal swab of victim and suspect.\n• **Reference samples** (DNA 41–44): blood in an **EDTA tube** or buccal swab (no food or drink 20 minutes before); taken **only at the CID DNA lab**, with the IO and two witnesses (GL 1–2).\n\n### Packaging (DNA 17; EQ 50; GL 4)\n| Item | Package |\n|---|---|\n| Dry blood- or semen-stained clothes | **paper bag** (lets it breathe) |\n| Swabs, hair, fibres | **plastic bag / swab tube** — keeps dry, prevents contamination |\n| Liquid blood, semen, urine | **sterile container / tube**, refrigerated |\n| Each item | **separate** sterile packet (GL 1) |\n\nLabel: name of sample, date, collector's name, designation, ID, signature; seal by a **magistrate or forensic medical officer** (GL 4).\n\n[img] resources/forensic-science/figs/dna-collectors.jpg | Who collects crime-scene and reference samples (DNA slide 14)\n\n[trap] Never pack wet biological items in plastic (mould destroys DNA); never mix items; never use formalin or bleach (DNA 37–38; AL 46)."
    },
    {
     "marks": 4,
     "q": "Find out the parental relation from a DNA profile.",
     "points": [
      "DNA profile definition (DNA 10)",
      "50% from father, 50% from mother (DNA 22)",
      "Work through the slide's paternity table locus by locus",
      "Inclusion vs exclusion; sex marker X/Y"
     ],
     "model": "A **DNA profile** is a set of numbers showing the repeat counts at specific DNA regions (STR loci); it is **different and unique for every person** (DNA 10). At each locus a person has **two numbers (alleles): one inherited from the biological father and one from the biological mother** — so **50% of the profile comes from each parent** (DNA 22).\n\n### Method\n[flow] Diagram to draw: paternity test logic (DNA 22)\nTake child's two alleles at a locus → Remove the allele that matches the mother → The other allele is the paternal allele → Check: does the alleged father have it? → Repeat at every locus → All match = father included; 2 or more mismatches = father excluded\n\n### Working the slide's case (DNA 22) — suspected father, mother, disputed child\n| Locus | Suspected father | Mother | Child | Child's allele from mother | From father | Father has it? |\n|---|---|---|---|---|---|---|\n| 1 | 15, 15 | 10, 16 | 10, **15** | 10 | 15 | ✔ |\n| 2 | 32.2, 33.2 | 29, 30 | 29, **32.2** | 29 | 32.2 | ✔ |\n| 3 | 11, 11 | 12, 12 | **11**, 12 | 12 | 11 | ✔ |\n| 4 | 11, 12 | 10, 11 | 10, **12** | 10 | 12 | ✔ |\n| 5 | 15, 17 | 16, 18 | **15**, 16 | 16 | 15 | ✔ |\n| 6 | 6, 9.3 | 9, 9.3 | **6**, 9 | 9 | 6 | ✔ |\n| 7 | 12, 12 | 9, 11 | 11, **12** | 11 | 12 | ✔ |\n| 8 | 12, 12 | 10, 11 | 11, **12** | 11 | 12 | ✔ |\n| 9 | 16, 20 | 21, 23 | **16**, 23 | 23 | 16 | ✔ |\n| 10 | 13, 13 | 14, 14 | **13**, 14 | 14 | 13 | ✔ |\n| 11 | 16, 17 | 17, 17 | **17**, 17 | 17 | 17 | ✔ |\n| 12 | 8, 8 | 8, 8 | **8**, 8 | 8 | 8 | ✔ |\n| 13 | 13, 14 | 14, 15 | **13**, 15 | 15 | 13 | ✔ |\n| 14 | 12, 13 | 11, 13 | **12**, 13 | 13 | 12 | ✔ |\n| 15 | 24, 24 | 20, 24 | 20, **24** | 20 | 24 | ✔ |\n| Sex (Amelogenin) | X, Y | X, X | **X**, X | X | X | ✔ — child is female |\n\n[img] resources/forensic-science/figs/dna-paternity.jpg | The paternity table on the slide: father's alleles in red (DNA slide 22)\n\n[chart] Loci where the child's paternal allele is found in the suspected father (DNA 22)\nMatching loci | 16 | 16 of 16\nNon-matching loci | 0.01 | 0\n\n**Conclusion:** at **every locus** the child carries one allele from the mother and the other from the suspected father, so the suspected father **cannot be excluded — he is the biological father** (the lab reports a paternity probability above 99.99% *(statistic not on slides)*).\n\n[key] **Exclusion rule** *(standard practice, not on slides)*: if the child's paternal allele is absent from the alleged father at **two or more loci**, he is excluded as the father; a match at all loci means inclusion.\n\nUses (DNA 16): paternity disputes, inheritance, immigration, identifying dead bodies (samples from father-mother, spouse-child, siblings: DNA 39), mass disasters, rape and murder."
    }
   ]
  }
 ],
 "examPattern": {
  "total": 70,
  "answer": 5,
  "of": [
   7
  ],
  "each": 10,
  "text": "Pattern not announced yet — set here as 7 questions of 10 marks, each made of the suggestion's own sub-questions.",
  "scope": "The exam pattern has not been announced. The suggestion has 8 questions; here they are set as 7 (suggestion Q6 inside question 3). Marks shown per part are a guide to length — 10 per question."
 }
});
