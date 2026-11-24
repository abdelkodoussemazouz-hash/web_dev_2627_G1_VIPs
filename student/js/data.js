"use strict";

/**
 * finDZ — Central Site Data
 * -------------------------
 * All hard-coded content of the dynamic student pages lives here.
 * Load this file BEFORE any page script so that siteData is available globally.
 *
 * Keys are explained in README.md.
 */
const siteData = {

  /* ============================================================
     ACCOUNTS — Registered users of the platform.
     Used by: auth.js (login check), sign-up validation.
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
     Used by: internships.html, internship-details.html, saved.html.
     ============================================================ */
  internships: [
    {
      id:           1,
      company:      "Sonatrach Exploration & Production Division",
      avatar:       "SH",
      color:        "#2563EB",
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
      saved:        true,
      applied:      true
    },
    {
      id:           2,
      company:      "Biopharm R&D Division",
      avatar:       "BP",
      color:        "#059669",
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
      saved:        true,
      applied:      true
    },
    {
      id:           3,
      company:      "Djezzy (Optimum Telecom Algérie)",
      avatar:       "DJ",
      color:        "#E11D48",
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
      saved:        true,
      applied:      true
    },
    {
      id:           4,
      company:      "Sonelgaz Distribution & Grids",
      avatar:       "SG",
      color:        "#F59E0B",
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
      saved:        true,
      applied:      false
    },
    {
      id:           5,
      company:      "Algérie Télécom R&D",
      avatar:       "AT",
      color:        "#2563EB",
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
      saved:        false,
      applied:      true
    },
    {
      id:           6,
      company:      "Cevital Agro-Industrie & Supply",
      avatar:       "CV",
      color:        "#E23E18",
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
      saved:        false,
      applied:      true
    }
  ],

  /* ============================================================
     APPLICATIONS — The logged-in student's submitted applications.
     Used by: applications.html (Kanban pipeline).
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
      statusLabel:     "Dossier Validated",
      badgeClass:      "badge-green",
      dotClass:        "green",
      submittedDaysAgo:5
    },
    {
      id:              3,
      internshipId:    2,
      company:         "Biopharm R&D Lab",
      offer:           "Chemoinformatics PFE",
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
     PROFILE — The logged-in student's academic & personal info.
     Used by: profile.html, cv.html.
     ============================================================ */
  profile: {
    id:          1,
    name:        "Mazouz Abdelkodousse",
    avatar:      "MA",
    avatarColor: "#2563EB",
    degree:      "2nd Year Artificial Intelligence",
    university:  "ENSIA · Class of 2026",
    studentId:   "202131048892",
    email:       "abdelkodousse.mazouz@ensia.edu.dz",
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
      { name: "Arabic",  level: "Native Proficiency",        cssClass: "text-muted"    },
      { name: "English", level: "C1 Full Working Proficiency",cssClass: "text-green"    },
      { name: "French",  level: "C1 Fluent Technical",        cssClass: "text-lavender" }
    ]
  }
};
