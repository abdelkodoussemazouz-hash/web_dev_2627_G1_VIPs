"use strict";

/**
 * finDZ — Central Site Data
 * -------------------------
 * All hard-coded content of the dynamic student pages lives here.
 * Load this file BEFORE student.js so that siteData is available globally.
 */
const siteData = {

  /* ============================================================
     ACCOUNTS — Registered users of the platform.
     ============================================================ */
  accounts: [
    {
      id:          1,
      name:        "Mazouz Abdelkodousse",
      address:     "Dhalaa, Oum El Bouaghi (Wilaya 04)",
      email:       "abdelkodousse.mazouz@ensia.edu.dz",
      username:    "mazouz.abdelkodousse",
      password:    "Ensia2026!",
      role:        "student",
      avatar:      "MA",
      avatarColor: "#2563EB",
      university:  "ENSIA — The National Higher School of AI",
      year:        "2nd Year Artificial Intelligence"
    },
    {
      id:          2,
      name:        "Rania Benali",
      address:     "Algiers (Bab Ezzouar)",
      email:       "rania.benali@ensia.edu.dz",
      username:    "rania.benali",
      password:    "Rania2026#",
      role:        "student",
      avatar:      "RB",
      avatarColor: "#059669",
      university:  "ENSIA — The National Higher School of AI",
      year:        "3rd Year Data Science"
    },
    {
      id:          3,
      name:        "Khaled Meziane",
      address:     "Constantine (Ali Mendjeli)",
      email:       "khaled.meziane@ensia.edu.dz",
      username:    "khaled.meziane",
      password:    "Khaled2026@",
      role:        "student",
      avatar:      "KM",
      avatarColor: "#E11D48",
      university:  "ENSIA — The National Higher School of AI",
      year:        "2nd Year Computer Vision"
    },
    {
      id:          4,
      name:        "Dr. Amine Taleb",
      address:     "Boumerdès — Sonatrach Central Lab",
      email:       "a.taleb@sonatrach.dz",
      username:    "amine.taleb",
      password:    "Sonatrach2026!",
      role:        "company",
      avatar:      "AT",
      avatarColor: "#F59E0B",
      university:  "",
      year:        ""
    }
  ],

  /* ============================================================
     INTERNSHIPS — Available internship offers on the platform.
     Used by: internships.html, internship-details.html, saved.html, dashboard.html.
     ============================================================ */
  internships: [
    {
      id:           1,
      company:      "Sonatrach Exploration & Production Division",
      avatar:       "SH",
      color:        "#2563EB",
      department:   "Central Geophysics & Reservoir AI Laboratory",
      title:        "Deep Learning for 3D Seismic Fault Segmentation",
      location:     "Boumerdès (Central Lab)",
      wilaya:       "Boumerdès",
      duration:     6,
      level:        "Master 2 / Engineering",
      stipend:      45000,
      sector:       "Energy & Technology",
      skills:       ["Python / PyTorch", "Graph Neural Networks", "3D Computer Vision"],
      badgeClasses: ["badge-indigo", "badge-peach", "badge-green"],
      dotClasses:   ["indigo",       "peach",       "green"],
      deadline:     "2026-12-28",
      convention:   "Tripartite Convention Guaranteed",
      description:  "Collaborate with senior geophysicists and data scientists to build an automated 3D Graph Convolutional Network (GCN) for subsurface fault detection on Algerian field surveys.",
      deliverables: [
        "Ingest and preprocess volumetric SEG-Y seismic post-stack amplitude cubes.",
        "Implement graph topological extraction linking voxels across geological discontinuity planes.",
        "Benchmark model inferences against subsurface interpretation modules.",
        "Co-author a technical report for the Sonatrach Scientific Board."
      ],
      whatYouWillLearn: [
        "Processing large-scale 3D volumetric datasets (SEG-Y) in Python & PyTorch.",
        "Designing and training Graph Neural Networks for scientific spatial data.",
        "Deploying reproducible ML experiments in an enterprise GPU lab."
      ],
      benefits: [
        "Executive Decree No. 13-306 tripartite convention & workplace insurance.",
        "Monthly internship stipend of 45,000 DZD.",
        "Access to on-site GPU cluster and engineering mentorship."
      ],
      mentorName:   "Dr. Amine Taleb",
      mentorAvatar: "AT",
      mentorRole:   "Lead Geophysics AI Researcher",
      mentorEmail:  "a.taleb@sonatrach.dz",
      saved:        true,
      applied:      true
    },
    {
      id:           2,
      company:      "Biopharm R&D Division",
      avatar:       "BP",
      color:        "#059669",
      department:   "Chemoinformatics & Drug Discovery Unit",
      title:        "Chemoinformatics & Molecular Dynamics Modeling",
      location:     "Algiers (Oued Smar)",
      wilaya:       "Algiers",
      duration:     6,
      level:        "Master 2 Biotech/AI",
      stipend:      38000,
      sector:       "Biotechnology",
      skills:       ["Python / PyTorch", "Graph Neural Networks", "PostgreSQL / SQL"],
      badgeClasses: ["badge-green", "badge-indigo", "badge-peach"],
      dotClasses:   ["green",       "indigo",       "peach"],
      deadline:     "2027-01-05",
      convention:   "Tripartite Convention Guaranteed",
      description:  "Work alongside pharmaceutical researchers to apply Graph Neural Networks and molecular docking simulations for predicting active compound binding affinity.",
      deliverables: [
        "Curate and standardize SMILES molecular datasets using RDKit.",
        "Train message-passing neural networks for toxicity and solubility prediction.",
        "Visualize 3D ligand-protein interactions and prepare an R&D validation report."
      ],
      whatYouWillLearn: [
        "Molecular representation learning with RDKit and PyTorch Geometric.",
        "Evaluating predictive models on real pharmaceutical R&D benchmarks.",
        "Collaborating in a multidisciplinary AI + biology research team."
      ],
      benefits: [
        "MESRS tripartite convention and full medical/accident coverage.",
        "Monthly stipend of 38,000 DZD.",
        "On-site laboratory access in Oued Smar, Algiers."
      ],
      mentorName:   "Dr. Karima Saidi",
      mentorAvatar: "KS",
      mentorRole:   "Head of Chemoinformatics",
      mentorEmail:  "k.saidi@biopharm.dz",
      saved:        true,
      applied:      true
    },
    {
      id:           3,
      company:      "Djezzy (Optimum Telecom Algérie)",
      avatar:       "DJ",
      color:        "#E11D48",
      department:   "5G Core & Edge Intelligence Lab",
      title:        "5G Autonomous Network Optimization & Edge AI",
      location:     "Algiers (Dar El Beïda)",
      wilaya:       "Algiers",
      duration:     5,
      level:        "Telecom / Computer Science",
      stipend:      40000,
      sector:       "Telecommunications",
      skills:       ["Python / PyTorch", "Docker & MLOps", "C++ / CUDA"],
      badgeClasses: ["badge-peach", "badge-indigo", "badge-green"],
      dotClasses:   ["peach",       "indigo",       "green"],
      deadline:     "2027-01-10",
      convention:   "Corporate Shuttle Included",
      description:  "Design real-time anomaly detection and dynamic traffic routing models deployed on multi-access edge computing nodes across Djezzy's 5G testbed.",
      deliverables: [
        "Analyze anonymized base-station telemetry and KPI time-series streams.",
        "Build lightweight quantized inference models suitable for edge deployment.",
        "Present latency and throughput improvements to the Core Network team."
      ],
      whatYouWillLearn: [
        "Time-series anomaly detection on live telecom telemetry.",
        "Containerizing edge AI inference pipelines with Docker.",
        "Optimizing model latency for real-time network workloads."
      ],
      benefits: [
        "Monthly stipend of 40,000 DZD + corporate shuttle.",
        "Tripartite convention coverage under Decree 13-306.",
        "Hands-on exposure to 5G Core infrastructure."
      ],
      mentorName:   "Youssef Khelifi",
      mentorAvatar: "YK",
      mentorRole:   "5G Core Architecture Lead",
      mentorEmail:  "y.khelifi@djezzy.dz",
      saved:        true,
      applied:      true
    },
    {
      id:           4,
      company:      "Sonelgaz Distribution & Grids",
      avatar:       "SG",
      color:        "#F59E0B",
      department:   "Smart Grid & SCADA Automation Center",
      title:        "Smart Grid Automated Fault Detection & SCADA",
      location:     "Constantine (Ali Mendjeli)",
      wilaya:       "Constantine",
      duration:     6,
      level:        "Electrical Eng.",
      stipend:      38000,
      sector:       "Industrial Automation",
      skills:       ["Python / PyTorch", "PostgreSQL / SQL", "Docker & MLOps"],
      badgeClasses: ["badge-amber", "badge-green", "badge-peach"],
      dotClasses:   ["amber",       "green",       "peach"],
      deadline:     "2027-01-15",
      convention:   "Housing Allowance Included",
      description:  "Develop automated fault localization algorithms integrating SCADA telemetry and IoT substation sensors to reduce outage response times on regional medium-voltage grids.",
      deliverables: [
        "Model regional substation topology and historical fault logs.",
        "Implement real-time anomaly alerting integrated with SCADA dashboards.",
        "Validate accuracy on simulated grid disturbance scenarios."
      ],
      whatYouWillLearn: [
        "Industrial SCADA telemetry ingestion and SQL time-series querying.",
        "Fault detection modeling for critical national energy infrastructure.",
        "Building alert pipelines ready for control-room operators."
      ],
      benefits: [
        "Monthly stipend of 38,000 DZD + housing allowance.",
        "Official MESRS tripartite convention.",
        "Direct supervision by senior grid automation engineers."
      ],
      mentorName:   "Ing. Mourad Bencherif",
      mentorAvatar: "MB",
      mentorRole:   "SCADA Systems Principal Engineer",
      mentorEmail:  "m.bencherif@sonelgaz.dz",
      saved:        true,
      applied:      false
    },
    {
      id:           5,
      company:      "Algérie Télécom R&D",
      avatar:       "AT",
      color:        "#2563EB",
      department:   "National Backbone & SDN Lab",
      title:        "National Optical Fiber Network & Cloud SDN",
      location:     "Oran (Bir El Djir)",
      wilaya:       "Oran",
      duration:     5,
      level:        "Networks & Systems",
      stipend:      35000,
      sector:       "Telecommunications",
      skills:       ["Docker & MLOps", "C++ / CUDA", "PostgreSQL / SQL"],
      badgeClasses: ["badge-indigo", "badge-green", "badge-amber"],
      dotClasses:   ["indigo",       "green",       "amber"],
      deadline:     "2027-01-20",
      convention:   "Decree 13-306 Tripartite",
      description:  "Research Software-Defined Networking (SDN) controllers and automated failover policies for Algérie Télécom's national optical backbone.",
      deliverables: [
        "Simulate multi-region optical topology using Mininet and ONOS.",
        "Design automated link-failure rerouting policies.",
        "Document QoS benchmarks for enterprise cloud traffic."
      ],
      whatYouWillLearn: [
        "SDN controller programming and network topology simulation.",
        "Automated failover testing and QoS measurement.",
        "Enterprise cloud backbone operations."
      ],
      benefits: [
        "Monthly stipend of 35,000 DZD.",
        "Decree 13-306 tripartite convention.",
        "Access to national backbone R&D testbed."
      ],
      mentorName:   "Dr. Nabil Haddad",
      mentorAvatar: "NH",
      mentorRole:   "Backbone R&D Director",
      mentorEmail:  "n.haddad@algerietelecom.dz",
      saved:        false,
      applied:      true
    },
    {
      id:           6,
      company:      "Cevital Agro-Industrie & Supply",
      avatar:       "CV",
      color:        "#E23E18",
      department:   "Industrial IoT & Automation Unit",
      title:        "Predictive Maintenance & Industrial IoT Automation",
      location:     "Béjaïa Port Complex",
      wilaya:       "Béjaïa",
      duration:     6,
      level:        "Automation / AI",
      stipend:      36000,
      sector:       "Industrial Automation",
      skills:       ["Python / PyTorch", "PostgreSQL / SQL"],
      badgeClasses: ["badge-peach", "badge-amber"],
      dotClasses:   ["peach",       "amber"],
      deadline:     "2026-11-25",
      convention:   "Corporate Cafeteria",
      description:  "Build vibration and thermal sensor predictive maintenance pipelines to detect early wear on high-throughput packaging and refining machinery.",
      deliverables: [
        "Stream PLC and vibration sensor data into PostgreSQL / TimescaleDB.",
        "Train Remaining Useful Life (RUL) forecasting models.",
        "Deliver an operator alert dashboard for the Béjaïa maintenance team."
      ],
      whatYouWillLearn: [
        "Industrial sensor data cleaning and TimescaleDB storage.",
        "Predictive maintenance modeling in production environments."
      ],
      benefits: [
        "Monthly stipend of 36,000 DZD + corporate cafeteria.",
        "Tripartite convention coverage."
      ],
      mentorName:   "Samir Boudjemaa",
      mentorAvatar: "SB",
      mentorRole:   "Head of Industrial Automation",
      mentorEmail:  "s.boudjemaa@cevital.com",
      saved:        false,
      applied:      false
    },
    {
      id:           7,
      company:      "Yassir Engineering & AI",
      avatar:       "YS",
      color:        "#7C3AED",
      department:   "Data Science & Dispatch Optimization",
      title:        "ETA Forecasting & Geospatial Routing ML",
      location:     "Algiers (Hydra)",
      wilaya:       "Algiers",
      duration:     6,
      level:        "Master 2 / Engineering",
      stipend:      42000,
      sector:       "Energy & Technology",
      skills:       ["Python / PyTorch", "PostgreSQL / SQL", "Docker & MLOps"],
      badgeClasses: ["badge-indigo", "badge-amber", "badge-peach"],
      dotClasses:   ["indigo",       "amber",       "peach"],
      deadline:     "2027-01-25",
      convention:   "Tripartite Convention Guaranteed",
      description:  "Improve real-time arrival time predictions and driver dispatch efficiency across major Algerian cities using spatial-temporal machine learning.",
      deliverables: [
        "Process GPS trajectory logs and build spatial features in PostgreSQL/PostGIS.",
        "Train gradient boosting and neural ETA prediction models.",
        "Package scoring services inside Docker containers for staging evaluation."
      ],
      whatYouWillLearn: [
        "Geospatial feature engineering on live mobility datasets.",
        "Production ML model packaging with Docker & MLOps."
      ],
      benefits: [
        "Monthly stipend of 42,000 DZD.",
        "Tripartite convention coverage under Decree 13-306."
      ],
      mentorName:   "Lina Kaci",
      mentorAvatar: "LK",
      mentorRole:   "Senior Applied ML Lead",
      mentorEmail:  "l.kaci@yassir.com",
      saved:        false,
      applied:      true
    }
  ],

  /* ============================================================
     APPLICATIONS — Student's applications (no interviews).
     Workflow columns:
       1. "submitted"              (substatuses: Received, Under HR Review, Technical Screening, Shortlisted)
       2. "offer"                  (Offer Received)
       3. "convention_in_progress" (Accepted offer, awaiting convention validation)
       4. "confirmed"              (Offer accepted AND convention validated)
     Plus closed statuses: "rejected", "withdrawn", "expired"
     ============================================================ */
  applications: [
    {
      id:               1,
      internshipId:     5,
      company:          "Algérie Télécom R&D",
      avatar:           "AT",
      color:            "#2563EB",
      offer:            "National Optical Fiber Network & Cloud SDN",
      location:         "Oran (Bir El Djir)",
      stipend:          35000,
      status:           "submitted",
      substatus:        "Technical Screening",
      badgeClass:       "badge-blue",
      dotClass:         "blue",
      submittedDate:    "2026-11-28",
      deadline:         "2027-01-20",
      cvVersion:        "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
      nextStep:         "Your technical dossier is being evaluated by the SDN R&D team. No action required right now.",
      timeline: [
        { date: "2026-11-28", label: "Application Submitted (Received)" },
        { date: "2026-11-30", label: "Passed Initial HR Review" },
        { date: "2026-12-03", label: "Moved to Technical Screening" }
      ]
    },
    {
      id:               2,
      internshipId:     2,
      company:          "Biopharm R&D Division",
      avatar:           "BP",
      color:            "#059669",
      offer:            "Chemoinformatics & Molecular Dynamics Modeling",
      location:         "Algiers (Oued Smar)",
      stipend:          38000,
      status:           "submitted",
      substatus:        "Shortlisted",
      badgeClass:       "badge-indigo",
      dotClass:         "indigo",
      submittedDate:    "2026-11-24",
      deadline:         "2027-01-05",
      cvVersion:        "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
      nextStep:         "You have been shortlisted! Keep your profile and contact details updated for final selection.",
      timeline: [
        { date: "2026-11-24", label: "Application Submitted (Received)" },
        { date: "2026-11-26", label: "Under HR Review" },
        { date: "2026-12-01", label: "Shortlisted by Chemoinformatics Unit" }
      ]
    },
    {
      id:               3,
      internshipId:     3,
      company:          "Djezzy (Optimum Telecom Algérie)",
      avatar:           "DJ",
      color:            "#E11D48",
      offer:            "5G Autonomous Network Optimization & Edge AI",
      location:         "Algiers (Dar El Beïda)",
      stipend:          40000,
      status:           "offer",
      substatus:        "Official Offer",
      badgeClass:       "badge-amber",
      dotClass:         "amber",
      submittedDate:    "2026-11-18",
      deadline:         "2026-12-18",
      cvVersion:        "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
      nextStep:         "Review the official offer terms and either Accept Offer (to start convention processing) or Decline before the deadline.",
      timeline: [
        { date: "2026-11-18", label: "Application Submitted (Received)" },
        { date: "2026-11-22", label: "Shortlisted by 5G Core Lab" },
        { date: "2026-12-02", label: "Official Internship Offer Issued" }
      ]
    },
    {
      id:               4,
      internshipId:     1,
      company:          "Sonatrach Exploration & Production Division",
      avatar:           "SH",
      color:            "#2563EB",
      offer:            "Deep Learning for 3D Seismic Fault Segmentation",
      location:         "Boumerdès (Central Lab)",
      stipend:          45000,
      status:           "confirmed",
      substatus:        "Convention Validated",
      badgeClass:       "badge-green",
      dotClass:         "green",
      submittedDate:    "2026-11-05",
      deadline:         "2026-12-28",
      conventionRef:    "DZ-SH-2026-0812",
      conventionStatus: "Validated by ENSIA Rectorate & Sonatrach HR",
      conventionDoc:    "Convention_DZ-SH-2026-0812.pdf",
      cvVersion:        "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
      nextStep:         "Your internship is confirmed! Download your validated convention PDF and report to Boumerdès Central Lab on the start date.",
      timeline: [
        { date: "2026-11-05", label: "Application Submitted (Received)" },
        { date: "2026-11-12", label: "Official Offer Received" },
        { date: "2026-11-14", label: "Offer Accepted by Student" },
        { date: "2026-11-25", label: "Tripartite Convention Validated (#DZ-SH-2026-0812)" }
      ]
    },
    {
      id:               5,
      internshipId:     7,
      company:          "Yassir Engineering & AI",
      avatar:           "YS",
      color:            "#7C3AED",
      offer:            "ETA Forecasting & Geospatial Routing ML",
      location:         "Algiers (Hydra)",
      stipend:          42000,
      status:           "confirmed",
      substatus:        "Offer Accepted",
      badgeClass:       "badge-green",
      dotClass:         "green",
      submittedDate:    "2026-11-12",
      deadline:         "2027-01-25",
      conventionRef:    "DZ-YS-2026-0419",
      conventionStatus: "Awaiting Convention PDF Upload",
      cvVersion:        "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
      nextStep:         "You accepted this offer. Your tripartite convention PDF will appear for download once uploaded by ENSIA Rectorate & Yassir HR.",
      timeline: [
        { date: "2026-11-12", label: "Application Submitted (Received)" },
        { date: "2026-11-20", label: "Official Offer Received" },
        { date: "2026-11-22", label: "Offer Accepted & Confirmed" }
      ]
    },
    {
      id:               6,
      internshipId:     6,
      company:          "Cevital Agro-Industrie & Supply",
      avatar:           "CV",
      color:            "#E23E18",
      offer:            "Predictive Maintenance & Industrial IoT Automation",
      location:         "Béjaïa Port Complex",
      stipend:          36000,
      status:           "expired",
      substatus:        "Expired",
      badgeClass:       "badge-peach",
      dotClass:         "peach",
      submittedDate:    "2026-10-20",
      deadline:         "2026-11-25",
      cvVersion:        "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
      nextStep:         "This offer's deadline has passed. Explore other open Industrial Automation internships.",
      timeline: [
        { date: "2026-10-20", label: "Application Submitted (Received)" },
        { date: "2026-11-25", label: "Offer Deadline Expired" }
      ]
    }
  ],

  /* ============================================================
     NOTIFICATIONS — System alerts for the logged-in student.
     Used by: notifications.html.
     ============================================================ */
  notifications: [
    {
      id:     1,
      type:   "offer",
      icon:   "⚡",
      color:  "#F59E0B",
      title:  "Offer Received: Djezzy (Optimum Telecom Algérie)",
      body:   "Official internship offer published for 5G Autonomous Network Optimization & Edge AI. Compensation: 40,000 DZD/month.",
      time:   "Yesterday at 02:15 PM",
      ref:    "Respond by Dec 18, 2026",
      urgent: true,
      read:   false
    },
    {
      id:     2,
      type:   "application",
      icon:   "✓",
      color:  "#059669",
      title:  "Internship Confirmed: Sonatrach Exploration & Production",
      body:   "Your internship placement in Deep Learning for 3D Seismic Fault Segmentation is confirmed.",
      time:   "2 days ago at 09:15 AM",
      ref:    "Status: Confirmed",
      urgent: false,
      read:   false
    },
    {
      id:     3,
      type:   "application",
      icon:   "📄",
      color:  "#2563EB",
      title:  "Application Shortlisted: Biopharm R&D Division",
      body:   "Your application for Chemoinformatics & Molecular Dynamics Modeling has been shortlisted for final review.",
      time:   "4 days ago at 04:30 PM",
      ref:    "Status: Shortlisted",
      urgent: false,
      read:   false
    },
    {
      id:     4,
      type:   "application",
      icon:   "🔍",
      color:  "#4B51B5",
      title:  "Technical Screening: Algérie Télécom R&D",
      body:   "Your application for National Optical Fiber Network & Cloud SDN moved to Technical Screening.",
      time:   "5 days ago at 11:00 AM",
      ref:    "Status: Technical Screening",
      urgent: false,
      read:   false
    }
  ],

  /* ============================================================
     PROFILE — The logged-in student's academic & personal info.
     Used by: profile.html, cv.html, internship-details.html (skill match).
     ============================================================ */
  profile: {
    id:          1,
    name:        "Mazouz Abdelkodousse",
    avatar:      "MA",
    avatarColor: "#2563EB",
    degree:      "2nd Year Artificial Intelligence",
    headline:    "M2 Artificial Intelligence & Data Science Candidate",
    summary:     "Artificial Intelligence student at ENSIA (The National Higher School of AI) specializing in computer vision, graph neural networks, and scalable ML systems.",
    university:  "ENSIA · Class of 2026",
    institution: "ENSIA (The National Higher School of AI, Algiers)",
    studentId:   "202131048892",
    email:       "abdelkodousse.mazouz@ensia.edu.dz",
    phone:       "+213 (0) 550 12 34 56",
    location:    "Dhalaa, Oum El Bouaghi (Wilaya 04)",
    github:      "https://github.com/mazouz-abdelkodousse",
    skills: [
      { name: "Python / PyTorch",      badge: "badge-green",  dot: "green"  },
      { name: "Graph Neural Networks", badge: "badge-indigo", dot: "indigo" },
      { name: "3D Computer Vision",    badge: "badge-indigo", dot: "indigo" },
      { name: "Docker & MLOps",        badge: "badge-peach",  dot: "peach"  },
      { name: "C++ / CUDA",            badge: "badge-green",  dot: "green"  },
      { name: "PostgreSQL / SQL",      badge: "badge-amber",  dot: "amber"  }
    ],
    languages: [
      { name: "Arabic",  level: "Native Proficiency",                     cssClass: "text-muted"    },
      { name: "English", level: "C1 Full Working Proficiency (IELTS 8.0)",cssClass: "text-green"    },
      { name: "French",  level: "C1 Fluent Technical",                    cssClass: "text-lavender" }
    ]
  }
};
