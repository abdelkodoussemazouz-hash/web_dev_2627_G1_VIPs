"use strict";

/**
 * finDZ — Central Site Data
 * -------------------------
 * All hard-coded content of the dynamic student pages lives here.
 * Load this file BEFORE student.js so that siteData is available globally.
 *
 * Keys are explained in README.md.
 */
const siteData = {

  /* ============================================================
     ACCOUNTS — Registered users of the platform.
     ============================================================ */
  accounts: [
    {
      id:         1,
      name:       "Mazouz Abdelkodousse",
      address:    "Dhalaa, Oum El Bouaghi (Wilaya 04)",
      email:      "abdelkodousse.mazouz@ensia.edu.dz",
      username:   "mazouz.abdelkodousse",
      password:   "Ensia2026!",
      role:       "student",
      avatar:     "MA",
      avatarColor:"#2563EB",
      university: "ENSIA — The National Higher School of AI",
      year:       "2nd Year Artificial Intelligence"
    },
    {
      id:         2,
      name:       "Rania Benali",
      address:    "Algiers (Bab Ezzouar)",
      email:      "rania.benali@ensia.edu.dz",
      username:   "rania.benali",
      password:   "Rania2026#",
      role:       "student",
      avatar:     "RB",
      avatarColor:"#059669",
      university: "ENSIA — The National Higher School of AI",
      year:       "3rd Year Data Science"
    },
    {
      id:         3,
      name:       "Khaled Meziane",
      address:    "Constantine (Ali Mendjeli)",
      email:      "khaled.meziane@ensia.edu.dz",
      username:   "khaled.meziane",
      password:   "Khaled2026@",
      role:       "student",
      avatar:     "KM",
      avatarColor:"#E11D48",
      university: "ENSIA — The National Higher School of AI",
      year:       "2nd Year Computer Vision"
    },
    {
      id:         4,
      name:       "Dr. Amine Taleb",
      address:    "Boumerdès — Sonatrach Central Lab",
      email:      "a.taleb@sonatrach.dz",
      username:   "amine.taleb",
      password:   "Sonatrach2026!",
      role:       "company",
      avatar:     "AT",
      avatarColor:"#F59E0B",
      university: "",
      year:       ""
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
      lab:          "Central Geophysics & Reservoir AI Laboratory · Boumerdès",
      title:        "Deep Learning for 3D Seismic Fault Segmentation",
      location:     "Boumerdès (Central Lab)",
      wilaya:       "Boumerdès",
      duration:     6,
      level:        "Master 2 / Engineering",
      stipend:      45000,
      sector:       "Energy & Technology",
      skills:       ["AI & Data", "PyTorch", "Geophysics"],
      badgeClasses: ["badge-indigo", "badge-peach", "badge-green"],
      dotClasses:   ["indigo",       "peach",       "green"],
      deadline:     "2026-11-11",
      daysLeft:     3,
      convention:   "Tripartite Convention Guaranteed",
      matchScore:   98,
      description:  "The selected PFE engineering candidate will collaborate with senior geophysicists and data scientists to build an innovative 3D Graph Convolutional Network (GCN) targeting automated subsurface fault detection on Algerian field data.",
      deliverables: [
        "Ingest and preprocess volumetric SEG-Y seismic post-stack amplitude cubes.",
        "Implement graph topological extraction linking voxels across geological discontinuity planes.",
        "Benchmark model inferences against Petrel subsurface interpretation modules.",
        "Co-author an official scientific technical report submitted to Sonatrach Scientific Board."
      ],
      mentorName:     "Dr. Amine Taleb",
      mentorAvatar:   "AT",
      mentorRole:     "Lead Geophysics AI Researcher",
      mentorResponse: "Usually responds within 4 hours",
      saved:        true,
      applied:      true
    },
    {
      id:           2,
      company:      "Biopharm R&D Division",
      avatar:       "BP",
      color:        "#059669",
      lab:          "Chemoinformatics & Drug Discovery Unit · Oued Smar",
      title:        "Chemoinformatics & Molecular Dynamics Modeling",
      location:     "Algiers (Oued Smar)",
      wilaya:       "Algiers",
      duration:     6,
      level:        "Master 2 Biotech/AI",
      stipend:      38000,
      sector:       "Biotechnology",
      skills:       ["Biotech", "Python", "Pharma"],
      badgeClasses: ["badge-green", "badge-indigo", "badge-peach"],
      dotClasses:   ["green",       "indigo",       "peach"],
      deadline:     "2026-11-16",
      daysLeft:     8,
      convention:   "Tripartite Convention Guaranteed",
      matchScore:   94,
      description:  "Work alongside pharmaceutical researchers to apply Graph Neural Networks and molecular docking simulations for predicting active compound binding affinity.",
      deliverables: [
        "Curate and standardize SMILES molecular datasets using RDKit.",
        "Train message-passing neural networks for toxicity and solubility prediction.",
        "Visualize 3D ligand-protein interactions and prepare an R&D validation report."
      ],
      mentorName:     "Dr. Karima Saidi",
      mentorAvatar:   "KS",
      mentorRole:     "Head of Chemoinformatics",
      mentorResponse: "Usually responds within 1 day",
      saved:        true,
      applied:      true
    },
    {
      id:           3,
      company:      "Djezzy (Optimum Telecom Algérie)",
      avatar:       "DJ",
      color:        "#E11D48",
      lab:          "5G Core & Edge Intelligence Lab · Dar El Beïda",
      title:        "5G Autonomous Network Optimization & Edge AI",
      location:     "Algiers (Dar El Beïda)",
      wilaya:       "Algiers",
      duration:     5,
      level:        "Telecom / Computer Science",
      stipend:      40000,
      sector:       "Telecommunications",
      skills:       ["5G Core", "Edge Computing"],
      badgeClasses: ["badge-peach", "badge-indigo"],
      dotClasses:   ["peach",       "indigo"],
      deadline:     "2026-11-20",
      daysLeft:     12,
      convention:   "Corporate Shuttle Included",
      matchScore:   91,
      description:  "Design real-time anomaly detection and dynamic traffic routing models deployed on multi-access edge computing nodes across Djezzy's 5G testbed.",
      deliverables: [
        "Analyze anonymized base-station telemetry and KPI time-series streams.",
        "Build lightweight quantized inference models suitable for edge deployment.",
        "Present latency and throughput improvements to the Core Network team."
      ],
      mentorName:     "Youssef Khelifi",
      mentorAvatar:   "YK",
      mentorRole:     "5G Core Architecture Lead",
      mentorResponse: "Usually responds within 6 hours",
      saved:        true,
      applied:      true
    },
    {
      id:           4,
      company:      "Sonelgaz Distribution & Grids",
      avatar:       "SG",
      color:        "#F59E0B",
      lab:          "Smart Grid & SCADA Automation Center · Constantine",
      title:        "Smart Grid Automated Fault Detection & SCADA",
      location:     "Constantine (Ali Mendjeli)",
      wilaya:       "Constantine",
      duration:     6,
      level:        "Electrical Eng.",
      stipend:      38000,
      sector:       "Industrial Automation",
      skills:       ["Smart Grids", "IoT / SCADA"],
      badgeClasses: ["badge-amber", "badge-green"],
      dotClasses:   ["amber",       "green"],
      deadline:     "2026-11-23",
      daysLeft:     15,
      convention:   "Housing Allowance Included",
      matchScore:   89,
      description:  "Develop automated fault localization algorithms integrating SCADA telemetry and IoT substation sensors to reduce outage response times on regional medium-voltage grids.",
      deliverables: [
        "Model regional substation topology and historical fault logs.",
        "Implement real-time anomaly alerting integrated with SCADA dashboards.",
        "Validate accuracy on simulated grid disturbance scenarios."
      ],
      mentorName:     "Ing. Mourad Bencherif",
      mentorAvatar:   "MB",
      mentorRole:     "SCADA Systems Principal Engineer",
      mentorResponse: "Usually responds within 12 hours",
      saved:        true,
      applied:      false
    },
    {
      id:           5,
      company:      "Algérie Télécom R&D",
      avatar:       "AT",
      color:        "#2563EB",
      lab:          "National Backbone & SDN Lab · Oran",
      title:        "National Optical Fiber Network & Cloud SDN",
      location:     "Oran (Bir El Djir)",
      wilaya:       "Oran",
      duration:     5,
      level:        "Networks & Systems",
      stipend:      35000,
      sector:       "Telecommunications",
      skills:       ["Cloud SDN", "Fiber Optic"],
      badgeClasses: ["badge-indigo", "badge-green"],
      dotClasses:   ["indigo",       "green"],
      deadline:     "2026-11-28",
      daysLeft:     20,
      convention:   "Decree 13-306 Tripartite",
      matchScore:   86,
      description:  "Research Software-Defined Networking (SDN) controllers and automated failover policies for Algérie Télécom's national optical backbone.",
      deliverables: [
        "Simulate multi-region optical topology using Mininet and ONOS.",
        "Design automated link-failure rerouting policies.",
        "Document QoS benchmarks for enterprise cloud traffic."
      ],
      mentorName:     "Dr. Nabil Haddad",
      mentorAvatar:   "NH",
      mentorRole:     "Backbone R&D Director",
      mentorResponse: "Usually responds within 1 day",
      saved:        false,
      applied:      true
    },
    {
      id:           6,
      company:      "Cevital Agro-Industrie & Supply",
      avatar:       "CV",
      color:        "#E23E18",
      lab:          "Industrial IoT & Automation Unit · Béjaïa",
      title:        "Predictive Maintenance & Industrial IoT Automation",
      location:     "Béjaïa Port Complex",
      wilaya:       "Béjaïa",
      duration:     6,
      level:        "Automation / AI",
      stipend:      36000,
      sector:       "Industrial Automation",
      skills:       ["Industrial IoT", "Automation"],
      badgeClasses: ["badge-peach", "badge-amber"],
      dotClasses:   ["peach",       "amber"],
      deadline:     "2026-12-01",
      daysLeft:     23,
      convention:   "Corporate Cafeteria",
      matchScore:   88,
      description:  "Build vibration and thermal sensor predictive maintenance pipelines to detect early wear on high-throughput packaging and refining machinery.",
      deliverables: [
        "Stream PLC and vibration sensor data into PostgreSQL / TimescaleDB.",
        "Train Remaining Useful Life (RUL) forecasting models.",
        "Deliver an operator alert dashboard for the Béjaïa maintenance team."
      ],
      mentorName:     "Samir Boudjemaa",
      mentorAvatar:   "SB",
      mentorRole:     "Head of Industrial Automation",
      mentorResponse: "Usually responds within 1 day",
      saved:        false,
      applied:      true
    }
  ],

  /* ============================================================
     APPLICATIONS — The logged-in student's submitted applications.
     Used by: applications.html (Kanban pipeline), dashboard.html.
     ============================================================ */
  applications: [
    {
      id:              1,
      internshipId:    6,
      company:         "Cevital Agro-Industrie",
      offer:           "IoT Predictive Maintenance",
      location:        "Béjaïa Port",
      stipend:         36000,
      status:          "submitted",
      statusLabel:     "Under HR Review",
      badgeClass:      "badge-indigo",
      dotClass:        "indigo",
      submittedDaysAgo:3
    },
    {
      id:              2,
      internshipId:    5,
      company:         "Algérie Télécom R&D",
      offer:           "Cloud SDN & Optical Fiber",
      location:        "Oran",
      stipend:         35000,
      status:          "submitted",
      statusLabel:     "Technical Screening",
      badgeClass:      "badge-blue",
      dotClass:        "blue",
      submittedDaysAgo:5
    },
    {
      id:              3,
      internshipId:    2,
      company:         "Biopharm R&D",
      offer:           "Chemoinformatics & AI",
      location:        "Algiers",
      stipend:         38000,
      status:          "interviewing",
      interviewDate:   "Nov 12, 10:30 AM",
      submittedDaysAgo:10
    },
    {
      id:              4,
      internshipId:    3,
      company:         "Djezzy (OTA)",
      offer:           "5G Core Network AI",
      location:        "Algiers",
      stipend:         40000,
      status:          "interviewing",
      interviewDate:   "Nov 15, 02:00 PM",
      submittedDaysAgo:12
    },
    {
      id:              5,
      internshipId:    4,
      company:         "Sonelgaz Automation",
      offer:           "Smart Grid SCADA PFE",
      location:        "Constantine",
      stipend:         38000,
      status:          "offer",
      expiresInDays:   4,
      submittedDaysAgo:20
    },
    {
      id:              6,
      internshipId:    1,
      company:         "Sonatrach R&D",
      offer:           "Seismic 3D Deep Learning",
      location:        "Boumerdès",
      stipend:         45000,
      status:          "signed",
      conventionRef:   "DZ-SH-2026",
      submittedDaysAgo:30
    }
  ],

  /* ============================================================
     NOTIFICATIONS — System alerts for the logged-in student.
     Used by: notifications.html.
     ============================================================ */
  notifications: [
    {
      id:    1,
      type:  "convention",
      icon:  "✓",
      color: "#059669",
      title: "Sonatrach Tripartite Convention Certified by MESRS Rectorate",
      body:  "Dean's office has validated your graduation PFE convention. Your official PDF is ready.",
      time:  "Today at 09:15 AM",
      ref:   "Convention #DZ-SH-2026-0812",
      urgent:true,
      read:  false
    },
    {
      id:    2,
      type:  "interview",
      icon:  "📅",
      color: "#2563EB",
      title: "Interview Invitation: Biopharm R&D Chemoinformatics Team",
      body:  "Dr. Karima Saidi has invited you to a video interview on Thursday, Nov 12 at 10:30 AM.",
      time:  "Yesterday at 04:30 PM",
      ref:   "",
      urgent:false,
      read:  false
    },
    {
      id:    3,
      type:  "message",
      icon:  "💬",
      color: "#FF633E",
      title: "New Message from Dr. Amine Taleb (Sonatrach Research Lead)",
      body:  "\"Welcome to the laboratory Mazouz Abdelkodousse. Let's align on GPU cluster credentials...\"",
      time:  "2 days ago at 11:42 AM",
      ref:   "",
      urgent:false,
      read:  false
    },
    {
      id:    4,
      type:  "offer",
      icon:  "⚡",
      color: "#F59E0B",
      title: "Offer Received: Sonelgaz Distribution & Grids",
      body:  "Official internship offer published for Smart Grid SCADA PFE. Compensation: 38,000 DZD/month.",
      time:  "3 days ago at 02:15 PM",
      ref:   "Offer valid for 4 days",
      urgent:true,
      read:  false
    },
    {
      id:    5,
      type:  "academic",
      icon:  "🎓",
      color: "#4B51B5",
      title: "ENSIA (The National Higher School of AI): PFE Subject Approved",
      body:  "Prof. Karim Mansouri has accepted your thesis proposal on 3D Seismic Fault Segmentation.",
      time:  "5 days ago at 10:00 AM",
      ref:   "Academic Validation",
      urgent:false,
      read:  false
    }
  ],

  /* ============================================================
     CONVERSATIONS — Direct messages threads with mentors/recruiters.
     Used by: messages.html.
     ============================================================ */
  conversations: [
    {
      id:       1,
      name:     "Dr. Amine Taleb",
      avatar:   "AT",
      color:    "#2563EB",
      shortOrg: "Sonatrach R&D Lead",
      fullRole: "Head of Geophysics AI · Sonatrach Exploration & Production",
      badge:    "Convention #DZ-SH-2026",
      offerId:  1,
      time:     "10:45 AM",
      messages: [
        { sender: "mentor",  day: "YESTERDAY", text: "Assalam alaykum Mazouz Abdelkodousse. We reviewed your ENSIA (The National Higher School of AI) dossier and your 3D Computer Vision background is exactly what we need for the Boumerdès seismic fault project.", time: "03:15 PM" },
        { sender: "student", day: "YESTERDAY", text: "Wa alaykum assalam Dr. Taleb! Thank you for the opportunity. I have already started reading the SEG-Y volumetric format documentation and have verified my PROGRES registration.", time: "03:45 PM · Delivered ✓" },
        { sender: "mentor",  day: "TODAY",     text: "Excellent. The Dean's office at ENSIA (The National Higher School of AI) has ratified our tripartite convention. Our lab coordinator will grant you access to our A100 GPU computing cluster by Sunday.", time: "10:20 AM" },
        { sender: "student", day: "TODAY",     text: "Understood, thank you Dr. Taleb. I've prepared my PyTorch Geometric environment and will be ready for the orientation session.", time: "10:45 AM · Delivered ✓" }
      ]
    },
    {
      id:       2,
      name:     "Dr. Karima Saidi",
      avatar:   "KS",
      color:    "#059669",
      shortOrg: "Biopharm R&D Team",
      fullRole: "Head of Chemoinformatics · Biopharm R&D Division",
      badge:    "Interview · Nov 12",
      offerId:  2,
      time:     "Yesterday",
      messages: [
        { sender: "mentor",  day: "YESTERDAY", text: "Hello Mazouz Abdelkodousse, we enjoyed reviewing your Graph Neural Networks portfolio. Are you available Thursday, Nov 12 at 10:30 AM for a technical video interview?", time: "04:10 PM" },
        { sender: "student", day: "YESTERDAY", text: "Hello Dr. Saidi! Yes, Thursday at 10:30 AM works perfectly for me. Looking forward to discussing molecular dynamics modeling with your team.", time: "04:30 PM · Delivered ✓" }
      ]
    },
    {
      id:       3,
      name:     "Djezzy Talent Acquisition",
      avatar:   "DJ",
      color:    "#E11D48",
      shortOrg: "5G Core Team (OTA)",
      fullRole: "Recruitment & Campus Relations · Djezzy (OTA)",
      badge:    "Interview · Nov 15",
      offerId:  3,
      time:     "2d ago",
      messages: [
        { sender: "mentor",  day: "2 DAYS AGO", text: "Your video room link for the 5G Autonomous Network Optimization interview on Nov 15 at 02:00 PM has been generated.", time: "11:00 AM" }
      ]
    },
    {
      id:       4,
      name:     "Prof. Karim Mansouri",
      avatar:   "KM",
      color:    "#4B51B5",
      shortOrg: "ENSIA Academic Mentor",
      fullRole: "Associate Professor of AI · ENSIA (The National Higher School of AI)",
      badge:    "Academic Supervisor",
      offerId:  1,
      time:     "3d ago",
      messages: [
        { sender: "mentor",  day: "3 DAYS AGO", text: "I have reviewed and signed your rectorate thesis agreement form for the Sonatrach 3D Seismic Fault Segmentation topic. Good luck with the onboarding!", time: "02:20 PM" }
      ]
    }
  ],

  /* ============================================================
     PROFILE — The logged-in student's academic & personal info.
     Used by: profile.html, cv.html.
     ============================================================ */
  profile: {
    id:          1,
    name:        "Mazouz Abdelkodousse",
    avatar:      "MA",
    avatarColor: "#2563EB",
    degree:      "2nd Year Artificial Intelligence",
    headline:    "M2 Artificial Intelligence & Data Science Candidate",
    summary:     "Master candidate in AI at ENSIA (The National Higher School of AI) specializing in 3D computer vision and graph neural networks. Actively pursuing graduation PFE internship at Sonatrach R&D with full MESRS tripartite convention.",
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
      { name: "Arabic",  level: "Native Proficiency",                    cssClass: "text-muted"    },
      { name: "English", level: "C1 Full Working Proficiency (IELTS 8.0)",cssClass: "text-green"   },
      { name: "French",  level: "C1 Fluent Technical",                    cssClass: "text-lavender" }
    ]
  }
};
