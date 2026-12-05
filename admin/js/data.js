"use strict";

/**
 * FinDZ Admin — central data (Lab 6, Task 2)
 * ------------------------------------------
 * One object holds all the hard-coded data of the admin pages.
 * Every dynamic list is an array of objects, and every object has an `id`.
 * Numbers are real numbers (so we can calculate with them).
 *
 * Load this file BEFORE any page script:
 *   <script src="js/data.js" defer></script>
 *   <script src="js/users.js" defer></script>
 *
 * The keys are explained in README.md.
 * Passwords are visible in View Source: this is a login simulation only.
 */
const siteData = {

  /* Admin supervisors allowed to sign in (Task 5). */
  accounts: [
    {
      id: 1,
      name: "Yacine Benali",
      address: "MESRS Central Office, Algiers",
      email: "yacine.benali@mesrs.dz",
      username: "yacine",
      password: "Admin2026!"
    },
    {
      id: 2,
      name: "Nadia Cherif",
      address: "MESRS Regional Office, Oran",
      email: "nadia.cherif@mesrs.dz",
      username: "nadia",
      password: "Mesrs2026#"
    },
    {
      id: 3,
      name: "Omar Rahmani",
      address: "MESRS Regional Office, Constantine",
      email: "omar.rahmani@mesrs.dz",
      username: "omar",
      password: "AdminDZ26@"
    }
  ],

  /* National directory of users (users.html). */
  users: [
    {
      id: 1,
      name: "Yacine Benali",
      role: "student",
      identifier: "ID: 202131048892 (PROGRES)",
      affiliation: "USTHB Faculty of Computing",
      wilaya: "16 - Algiers",
      status: "Certified Active",
      statusTone: "green",
      initials: "YB",
      avatarTone: "",
      email: "yacine.benali@usthb.dz",
      phone: "+213 555 24 18 90",
      address: "Bab Ezzouar, Algiers (Wilaya 16)",
      degree: "Master 2 in Artificial Intelligence & Data Science",
      graduationYear: "Class of 2026",
      joinedDate: "2025-09-14",
      skills: [
        "Python / PyTorch",
        "Graph Neural Networks",
        "Computer Vision",
        "Docker & MLOps",
        "PostgreSQL / SQL"
      ],
      languages: [
        "Arabic — Native Proficiency",
        "English — C1 Full Working Proficiency",
        "French — C1 Fluent Technical"
      ],
      education: [
        {
          degree: "Master in Artificial Intelligence & Data Science (2024 – 2026)",
          school: "USTHB — Faculty of Computing",
          detail: "Deep Learning, Graph Neural Nets, High Performance Computing"
        },
        {
          degree: "Licence in Computer Science (2021 – 2024)",
          school: "USTHB — Faculty of Computing",
          detail: "Graduation Mention: Très Bien (16.40/20)"
        }
      ],
      thesis: {
        title: "Automated Fault Detection in Subsurface Seismic Cubes Using 3D Graph Convolutional Networks",
        abstract: "End-to-end deep learning pipeline for automated fault detection in 3D seismic volumes, reducing manual geological labeling effort across Algerian basin datasets.",
        academicMentor: "Prof. Karim Mansouri (USTHB)",
        industrialMentor: "Dr. Amine Taleb (Sonatrach R&D)",
        conventionRef: "Tripartite Convention No. MESRS-SH-2026-0812"
      }
    },
    {
      id: 2,
      name: "Sonatrach Corporate R&D",
      role: "enterprise",
      identifier: "NIF: 000016001234567",
      affiliation: "National Energy Group",
      wilaya: "35 - Boumerdès",
      status: "Accredited Tier A",
      statusTone: "lavender",
      initials: "SH",
      avatarTone: "peach",
      fullName: "Sonatrach (National Hydrocarbon Corporation)",
      tagline: "Leading African Energy Group · Central Research & Development Division",
      email: "university-relations@sonatrach.dz",
      phone: "+213 21 54 70 00",
      headquarters: "Djenane El Malik, Hydra, Algiers",
      operationalArea: "All 58 Wilayas",
      cnrc: "35B0012456",
      registryLocation: "Boumerdès / Algiers Central Registry",
      nif: "000016001234567",
      accreditation: "National Corporate Tier A (MESRS Certified)",
      accreditationNumber: "DZ-ENT-2026-0042",
      licenseValid: "December 2028",
      conventionsIssued: 428,
      annualTrainees: 1200,
      partnerUniversities: 115,
      policy: "Annual hosting of over 1,200 trainees from 115 Algerian higher education institutions with full catering, base accommodation, health insurance, and joint academic mentorship compliant with Executive Decree No. 13-306.",
      leads: [
        {
          name: "Nadia Benali",
          role: "Head of Academic Partnerships",
          email: "nadia.benali@sonatrach.dz",
          department: "Academic Partnerships"
        },
        {
          name: "Dr. Amine Taleb",
          role: "R&D AI Lab Director",
          email: "amine.taleb@sonatrach.dz",
          department: "R&D AI Lab"
        }
      ],
      checks: [
        {
          label: "Commercial Registration",
          document: "CNRC_Extract_2026.pdf",
          auditDate: "Jan 15, 2026",
          status: "Verified by Ministry"
        },
        {
          label: "Tax Compliance Certificate",
          document: "Extrait_de_Role_NIF.pdf",
          auditDate: "Feb 02, 2026",
          status: "Up to date (Clean)"
        },
        {
          label: "Workplace Safety & Insurance",
          document: "CNAS_Attestation.pdf",
          auditDate: "Jan 20, 2026",
          status: "All Trainees Insured"
        }
      ]
    },
    {
      id: 3,
      name: "Rania Benali",
      role: "student",
      identifier: "ID: 202233047781 (PROGRES)",
      affiliation: "University of Oran 1 — Computer Science",
      wilaya: "31 - Oran",
      status: "Certified Active",
      statusTone: "green",
      initials: "RB",
      avatarTone: "green",
      email: "rania.benali@univ-oran1.dz",
      phone: "+213 661 82 40 15",
      address: "Bir El Djir, Oran (Wilaya 31)",
      degree: "3rd Year Data Science & Analytics",
      graduationYear: "Class of 2026",
      joinedDate: "2025-10-02",
      skills: [
        "Python / Pandas",
        "Time-Series Forecasting",
        "SQL & Data Warehousing",
        "Power BI",
        "Scikit-Learn"
      ],
      languages: [
        "Arabic — Native Proficiency",
        "French — C1 Fluent Technical",
        "English — B2 Professional Working"
      ],
      education: [
        {
          degree: "Engineering Cycle in Data Science (2023 – 2026)",
          school: "University of Oran 1 — Ahmed Ben Bella",
          detail: "Statistical Learning, Big Data Pipelines, Network Analytics"
        },
        {
          degree: "Preparatory Classes in Science & Tech (2021 – 2023)",
          school: "University of Oran 1",
          detail: "Mention Bien (15.20/20)"
        }
      ],
      thesis: {
        title: "Predictive KPI Anomaly Detection for 5G Core Radio Networks",
        abstract: "Designing real-time streaming anomaly detectors for telecom cell towers to minimize congestion and latency spikes in western regional clusters.",
        academicMentor: "Dr. Samir Boudjemaa (Univ. Oran 1)",
        industrialMentor: "Ing. Samir Kaci (Djezzy)",
        conventionRef: "Tripartite Convention No. MESRS-DJ-2026-0319"
      }
    },
    {
      id: 4,
      name: "Djezzy (Optimum Telecom Algérie)",
      role: "enterprise",
      identifier: "NIF: 000116087612345",
      affiliation: "Telecommunications",
      wilaya: "16 - Algiers",
      status: "Accredited Tier B",
      statusTone: "lavender",
      initials: "DJ",
      avatarTone: "",
      fullName: "Optimum Telecom Algérie S.p.A. (Djezzy)",
      tagline: "National Mobile & Digital Telecommunications Operator · Network Engineering & AI",
      email: "campus-talents@djezzy.dz",
      phone: "+213 770 11 22 00",
      headquarters: "Route de Wilaya, Dar El Beïda, Algiers",
      operationalArea: "All 58 Wilayas",
      cnrc: "01B0087612",
      registryLocation: "Algiers Central Registry",
      nif: "000116087612345",
      accreditation: "National Corporate Tier B (MESRS Certified)",
      accreditationNumber: "DZ-ENT-2026-0118",
      licenseValid: "June 2028",
      conventionsIssued: 150,
      annualTrainees: 220,
      partnerUniversities: 48,
      policy: "Structured 6-month PFE and engineering internships across 5G Radio Access, Cloud Core, and Business Intelligence teams with monthly stipend and CNAS trainee coverage.",
      leads: [
        {
          name: "Ing. Samir Kaci",
          role: "5G Network Performance Lead",
          email: "samir.kaci@djezzy.dz",
          department: "Network Analytics"
        },
        {
          name: "Meriem Mansouri",
          role: "Campus Recruitment Coordinator",
          email: "meriem.mansouri@djezzy.dz",
          department: "Human Resources"
        }
      ],
      checks: [
        {
          label: "Commercial Registration",
          document: "CNRC_Djezzy_2026.pdf",
          auditDate: "Jan 18, 2026",
          status: "Verified by Ministry"
        },
        {
          label: "Tax Compliance Certificate",
          document: "NIF_Clearance_2026.pdf",
          auditDate: "Feb 04, 2026",
          status: "Up to date (Clean)"
        },
        {
          label: "Workplace Safety & Insurance",
          document: "CNAS_Trainee_Policy.pdf",
          auditDate: "Jan 22, 2026",
          status: "All Trainees Insured"
        }
      ]
    },
    {
      id: 7,
      name: "Lila Haddad",
      role: "student",
      identifier: "ID: 202331055104 (PROGRES)",
      affiliation: "University of Constantine 1 — Software Engineering",
      wilaya: "25 - Constantine",
      status: "Pending Review",
      statusTone: "amber",
      initials: "LH",
      avatarTone: "green",
      email: "lila.haddad@umc.edu.dz",
      phone: "+213 550 93 17 64",
      address: "Ali Mendjeli, Constantine (Wilaya 25)",
      degree: "Master 1 in Software Engineering",
      graduationYear: "Class of 2027",
      joinedDate: "2026-01-19",
      skills: [
        "JavaScript / TypeScript",
        "Java / Spring Boot",
        "PostgreSQL",
        "REST APIs",
        "Automated Testing"
      ],
      languages: [
        "Arabic — Native Proficiency",
        "French — B2 Upper Intermediate",
        "English — B2 Professional Working"
      ],
      education: [
        {
          degree: "Master in Software Engineering (2025 – 2027)",
          school: "University of Constantine 1 — Frères Mentouri",
          detail: "Distributed Systems, Software Quality, Cloud Architecture"
        },
        {
          degree: "Licence in Information Systems (2022 – 2025)",
          school: "University of Constantine 1",
          detail: "Mention Bien (14.85/20)"
        }
      ],
      thesis: {
        title: "Clinical Laboratory Workflow Automation & Data Cleaning Portal",
        abstract: "Pending final supervisor validation: streamlining clinical trial data validation and export pipelines for pharmaceutical R&D teams.",
        academicMentor: "Dr. Farid Boukhris (Univ. Constantine 1)",
        industrialMentor: "Awaiting host assignment",
        conventionRef: "Draft Convention Pending MESRS Review"
      }
    }
  ],

  /* Enterprises waiting for accreditation (verifications.html). */
  companies: [
    {
      id: 1,
      name: "Biopharm R&D Division",
      wilaya: "Algiers",
      cnrc: "16B0098234",
      nif: "001616098234001",
      details: "Full Trainee Insurance Provided",
      initials: "BP",
      tone: "green",
      audit: 100,
      status: "pending",
      fullName: "Biopharm Industrie — R&D & Chemoinformatics Division",
      tagline: "Algerian Pharmaceutical Manufacturing & Clinical Research Group",
      email: "rd-internships@biopharmdz.com",
      phone: "+213 23 93 04 10",
      headquarters: "Zone Industrielle Oued Smar, Algiers",
      operationalArea: "Algiers, Blida & National Distribution",
      registryLocation: "Algiers Central Registry",
      accreditation: "Accreditation Application — Tier A Candidate",
      accreditationNumber: "DZ-ENT-2026-0194 (Pending)",
      licenseValid: "Pending Approval",
      conventionsIssued: 54,
      annualTrainees: 60,
      partnerUniversities: 18,
      policy: "Hosts pharmacy, biotechnology, and data science trainees in Oued Smar R&D laboratories with full CNAS insurance, lab safety onboarding, and dedicated research mentors.",
      leads: [
        {
          name: "Dr. Lina Saadi",
          role: "Head of Clinical Data Science",
          email: "lina.saadi@biopharmdz.com",
          department: "Clinical Data & Biostatistics"
        }
      ],
      checks: [
        {
          label: "Commercial Registration",
          document: "CNRC_Biopharm_2026.pdf",
          auditDate: "Feb 01, 2026",
          status: "Verified by Ministry"
        },
        {
          label: "Tax Compliance Certificate",
          document: "NIF_Biopharm_2026.pdf",
          auditDate: "Feb 03, 2026",
          status: "Up to date (Clean)"
        },
        {
          label: "Workplace Safety & Insurance",
          document: "CNAS_Lab_Coverage.pdf",
          auditDate: "Feb 05, 2026",
          status: "All Trainees Insured"
        }
      ]
    },
    {
      id: 2,
      name: "Djezzy (Optimum Telecom Algérie)",
      wilaya: "Algiers",
      cnrc: "01B0087612",
      nif: "000116087612345",
      details: "Annual Convention Target: 150 Interns",
      initials: "DJ",
      tone: "",
      audit: 100,
      status: "pending",
      fullName: "Optimum Telecom Algérie S.p.A. (Djezzy)",
      tagline: "National Mobile & Digital Telecommunications Operator · Network Engineering & AI",
      email: "campus-talents@djezzy.dz",
      phone: "+213 770 11 22 00",
      headquarters: "Route de Wilaya, Dar El Beïda, Algiers",
      operationalArea: "All 58 Wilayas",
      registryLocation: "Algiers Central Registry",
      accreditation: "Annual Renewal — Tier B Corporate Partner",
      accreditationNumber: "DZ-ENT-2026-0118",
      licenseValid: "Pending 2026 Renewal",
      conventionsIssued: 150,
      annualTrainees: 220,
      partnerUniversities: 48,
      policy: "Structured 6-month PFE and engineering internships across 5G Radio Access, Cloud Core, and Business Intelligence teams with monthly stipend and CNAS trainee coverage.",
      leads: [
        {
          name: "Ing. Samir Kaci",
          role: "5G Network Performance Lead",
          email: "samir.kaci@djezzy.dz",
          department: "Network Analytics"
        },
        {
          name: "Meriem Mansouri",
          role: "Campus Recruitment Coordinator",
          email: "meriem.mansouri@djezzy.dz",
          department: "Human Resources"
        }
      ],
      checks: [
        {
          label: "Commercial Registration",
          document: "CNRC_Djezzy_2026.pdf",
          auditDate: "Jan 18, 2026",
          status: "Verified by Ministry"
        },
        {
          label: "Tax Compliance Certificate",
          document: "NIF_Clearance_2026.pdf",
          auditDate: "Feb 04, 2026",
          status: "Up to date (Clean)"
        },
        {
          label: "Workplace Safety & Insurance",
          document: "CNAS_Trainee_Policy.pdf",
          auditDate: "Jan 22, 2026",
          status: "All Trainees Insured"
        }
      ]
    },
    {
      id: 3,
      name: "Sonatrach Corporate R&D",
      wilaya: "Boumerdès",
      cnrc: "35B0012456",
      nif: "000016001234567",
      details: "Tripartite Convention Active · 142 Completed Internships",
      initials: "SN",
      tone: "peach",
      audit: 98,
      status: "pending",
      fullName: "Sonatrach (National Hydrocarbon Corporation)",
      tagline: "Leading African Energy Group · Central Research & Development Division",
      email: "university-relations@sonatrach.dz",
      phone: "+213 21 54 70 00",
      headquarters: "Djenane El Malik, Hydra, Algiers",
      operationalArea: "All 58 Wilayas",
      registryLocation: "Boumerdès / Algiers Central Registry",
      accreditation: "Renewal Review — National Corporate Tier A",
      accreditationNumber: "DZ-ENT-2026-0042",
      licenseValid: "December 2028",
      conventionsIssued: 428,
      annualTrainees: 1200,
      partnerUniversities: 115,
      policy: "Annual hosting of over 1,200 trainees from 115 Algerian higher education institutions with full catering, base accommodation, health insurance, and joint academic mentorship compliant with Executive Decree No. 13-306.",
      leads: [
        {
          name: "Nadia Benali",
          role: "Head of Academic Partnerships",
          email: "nadia.benali@sonatrach.dz",
          department: "Academic Partnerships"
        },
        {
          name: "Dr. Amine Taleb",
          role: "R&D AI Lab Director",
          email: "amine.taleb@sonatrach.dz",
          department: "R&D AI Lab"
        }
      ],
      checks: [
        {
          label: "Commercial Registration",
          document: "CNRC_Extract_2026.pdf",
          auditDate: "Jan 15, 2026",
          status: "Verified by Ministry"
        },
        {
          label: "Tax Compliance Certificate",
          document: "Extrait_de_Role_NIF.pdf",
          auditDate: "Feb 02, 2026",
          status: "Up to date (Clean)"
        },
        {
          label: "Workplace Safety & Insurance",
          document: "CNAS_Attestation.pdf",
          auditDate: "Jan 20, 2026",
          status: "All Trainees Insured"
        }
      ]
    },
    {
      id: 4,
      name: "Cevital Agri-Food Group",
      wilaya: "Béjaïa",
      cnrc: "06B0045123",
      nif: "000106045123789",
      details: "Awaiting updated insurance certificate",
      initials: "CV",
      tone: "rose",
      audit: 82,
      status: "pending",
      fullName: "Cevital Agro-Industrie S.p.A.",
      tagline: "Agri-Food, Logistics & Industrial Operations · Supply Chain Analytics",
      email: "stages@cevital.com",
      phone: "+213 34 20 12 00",
      headquarters: "Nouveau Quai, Port de Béjaïa, Béjaïa",
      operationalArea: "Béjaïa, Bouira & Algiers",
      registryLocation: "Béjaïa Wilaya Registry",
      accreditation: "Conditional Review — Insurance Update Needed",
      accreditationNumber: "DZ-ENT-2026-0211 (On Hold)",
      licenseValid: "Awaiting CNAS Renewal",
      conventionsIssued: 38,
      annualTrainees: 75,
      partnerUniversities: 22,
      policy: "Hosts industrial engineering, logistics, and BI trainees at Béjaïa industrial complex under tripartite conventions once updated CNAS insurance is validated.",
      leads: [
        {
          name: "Mme. Sara Boudiaf",
          role: "Supply Chain BI Manager",
          email: "sara.boudiaf@cevital.com",
          department: "Logistics & Analytics"
        }
      ],
      checks: [
        {
          label: "Commercial Registration",
          document: "CNRC_Cevital_2026.pdf",
          auditDate: "Jan 10, 2026",
          status: "Verified by Ministry"
        },
        {
          label: "Tax Compliance Certificate",
          document: "NIF_Cevital_2026.pdf",
          auditDate: "Jan 14, 2026",
          status: "Up to date (Clean)"
        },
        {
          label: "Workplace Safety & Insurance",
          document: "CNAS_Attestation_2025.pdf",
          auditDate: "Nov 30, 2026",
          status: "Update Requested"
        }
      ]
    }
  ],

  /* Internship offers waiting for moderation (offers.html). */
  offers: [
    {
      id: 1,
      company: "Sonatrach",
      title: "3D Seismic Fault Segmentation with Graph Neural Networks",
      stipend: 45000,
      mentor: "Dr. Amine Taleb",
      wilaya: "Boumerdès",
      initials: "SN",
      tone: "peach",
      note: "Tripartite Guarantee: Full MESRS Civil Liability & Insurance Active",
      noteTone: "",
      status: "pending",
      department: "Central Geophysics & Reservoir AI Laboratory",
      duration: "6 Months",
      level: "Master 2 / Engineering",
      sector: "Energy & Technology",
      deadline: "2026-11-11",
      mentorRole: "Lead Geophysics AI Researcher",
      skills: ["AI & Data", "PyTorch", "Graph Neural Networks", "Geophysics"],
      description: "Collaborate with senior geophysicists and data scientists to build a 3D Graph Convolutional Network targeting automated subsurface fault detection on Algerian field data.",
      deliverables: [
        "Ingest and preprocess volumetric SEG-Y seismic post-stack amplitude cubes.",
        "Implement graph topological extraction linking voxels across fault planes.",
        "Benchmark model inferences against subsurface interpretation modules."
      ]
    },
    {
      id: 2,
      company: "Djezzy",
      title: "5G Network Performance Analytics Internship",
      stipend: 38000,
      mentor: "Ing. Samir Kaci",
      wilaya: "Algiers",
      initials: "DJ",
      tone: "",
      note: "Tripartite Guarantee: Full MESRS Civil Liability & Insurance Active",
      noteTone: "",
      status: "pending",
      department: "Radio Access & Core Analytics Division",
      duration: "6 Months",
      level: "Master 2 / Engineering",
      sector: "Telecommunications",
      deadline: "2026-11-20",
      mentorRole: "5G Network Performance Lead",
      skills: ["Python", "Time-Series", "SQL", "Telecom KPIs"],
      description: "Analyze real-time radio network telemetry across high-density urban cells to predict throughput bottlenecks and automate anomaly alerts.",
      deliverables: [
        "Build automated ETL pipelines for hourly cell-site KPI logs.",
        "Train anomaly detection models for latency and packet-loss spikes.",
        "Deliver an operational monitoring brief for regional engineers."
      ]
    },
    {
      id: 3,
      company: "Biopharm",
      title: "Clinical Data Cleaning with Python",
      stipend: 32000,
      mentor: "Dr. Lina Saadi",
      wilaya: "Algiers",
      initials: "BP",
      tone: "green",
      note: "Tripartite Guarantee: Full MESRS Civil Liability & Insurance Active",
      noteTone: "",
      status: "pending",
      department: "Clinical Data & Biostatistics Unit (Oued Smar)",
      duration: "5 Months",
      level: "Master 1 / Master 2",
      sector: "Pharmaceuticals & Biotech",
      deadline: "2026-11-25",
      mentorRole: "Head of Clinical Data Science",
      skills: ["Python", "Pandas", "Data Validation", "Biostatistics"],
      description: "Standardize and validate clinical study datasets using reproducible Python quality rules prior to regulatory reporting.",
      deliverables: [
        "Implement schema and range validation checks for trial submissions.",
        "Automate discrepancy reports for clinical monitors.",
        "Document data transformation audit trails."
      ]
    },
    {
      id: 4,
      company: "Cevital",
      title: "Supply Chain Dashboard with Power BI",
      stipend: 28000,
      mentor: "Mme. Sara Boudiaf",
      wilaya: "Béjaïa",
      initials: "CV",
      tone: "rose",
      note: "Insurance certificate expired on 30/11/2026 · Validation on hold",
      noteTone: "rose",
      status: "pending",
      department: "Port Logistics & Distribution Analytics",
      duration: "4 Months",
      level: "Licence 3 / Master 1",
      sector: "Agri-Food & Logistics",
      deadline: "2026-12-05",
      mentorRole: "Supply Chain BI Manager",
      skills: ["Power BI", "SQL", "Excel", "Supply Chain"],
      description: "Design executive logistics dashboards tracking warehouse stock turnover, fleet dispatch lead times, and regional distribution KPIs.",
      deliverables: [
        "Consolidate warehouse and fleet dispatch exports into a star schema.",
        "Build interactive Power BI views for regional stock alerts."
      ]
    }
  ],

  /* Grievance and mediation cases (reports.html). */
  reports: [
    {
      id: 1,
      reference: "DZ-MESRS-2026-0038",
      title: "Stipend Disbursement Delay",
      summary: "University of Constantine 1 trainee payment reconciled via the central FinDZ tripartite account.",
      note: "Resolved within 48 hours · Trainee Confirmed Receipt",
      initials: "✓",
      tone: "green",
      status: "resolved"
    },
    {
      id: 2,
      reference: "DZ-MESRS-2026-0041",
      title: "Unpaid Internship Overtime Claim",
      summary: "Trainee at a private tech startup in Sétif reports unpaid overtime during a 6-month PFE.",
      note: "Mediation opened 3 days ago · Employer response pending",
      initials: "!",
      tone: "rose",
      status: "open"
    },
    {
      id: 3,
      reference: "DZ-MESRS-2026-0042",
      title: "Missing Civil Liability Insurance",
      summary: "Company registry shows an expired insurance certificate for a trainee placed in Oran.",
      note: "Awaiting updated certificate from employer",
      initials: "!",
      tone: "rose",
      status: "open"
    }
  ],

  /* Quality ratings after the PFE defence (feedback.html). */
  feedback: [
    {
      id: 1,
      company: "Sonatrach R&D Division (Boumerdès)",
      completed: 142,
      recommended: 96,
      satisfaction: 98.4,
      score: 4.9,
      initials: "SN",
      tone: "peach",
      status: "new"
    },
    {
      id: 2,
      company: "Djezzy (Algiers)",
      completed: 87,
      recommended: 91,
      satisfaction: 94.2,
      score: 4.5,
      initials: "DJ",
      tone: "",
      status: "new"
    },
    {
      id: 3,
      company: "Biopharm R&D Division (Algiers)",
      completed: 54,
      recommended: 88,
      satisfaction: 91.7,
      score: 4.2,
      initials: "BP",
      tone: "green",
      status: "new"
    },
    {
      id: 4,
      company: "Cevital Agri-Food Group (Béjaïa)",
      completed: 38,
      recommended: 73,
      satisfaction: 78.5,
      score: 3.6,
      initials: "CV",
      tone: "rose",
      status: "new"
    }
  ],

  /* National table of conventions by wilaya (dashboard.html). */
  wilayas: [
    {
      id: 1,
      code: "16",
      name: "Algiers (Capital Hub)",
      universities: "8 Universities (USTHB, Univ Alger 1, 2, 3, ESI, EPAU...)",
      conventions: 8420,
      compliance: 100,
      coordinator: "MESRS Central Directorate — Algiers",
      email: "wilaya16-stages@mesrs.dz",
      phone: "+213 21 91 23 00",
      activeCompanies: 1180,
      completedPfe: 6940,
      averageStipend: 36000,
      institutions: [
        "USTHB — University of Science and Technology Houari Boumediene",
        "ESI — Higher National School of Computer Science",
        "University of Algiers 1, 2, and 3",
        "EPAU & ENP (Polytechnic School of Architecture and Engineering)"
      ],
      featuredCompanies: [
        "Djezzy (Optimum Telecom Algérie)",
        "Biopharm R&D Division",
        "Algérie Télécom Corporate Lab",
        "CPA & BNA FinTech Units"
      ],
      topSectors: ["Telecommunications", "AI & Software", "Pharmaceuticals", "Banking & FinTech"],
      complianceNotes: "100% tripartite convention coverage under Executive Decree No. 13-306 with full CNAS trainee insurance active across all 8 partner institutions."
    },
    {
      id: 2,
      code: "31",
      name: "Oran (Western Hub)",
      universities: "4 Universities (USTO-MB, Univ Oran 1, 2, ENPO)",
      conventions: 4120,
      compliance: 99.2,
      coordinator: "Western Regional Conference (CRUO) — Oran",
      email: "wilaya31-stages@mesrs.dz",
      phone: "+213 41 56 44 10",
      activeCompanies: 540,
      completedPfe: 3410,
      averageStipend: 33000,
      institutions: [
        "University of Oran 1 — Ahmed Ben Bella",
        "USTO-MB — University of Science and Technology of Oran",
        "University of Oran 2 — Mohamed Ben Ahmed",
        "ENPO — National Polytechnic School of Oran"
      ],
      featuredCompanies: [
        "Sonatrach Downstream & Arzew LNG",
        "Tosyali Algeria Industrial",
        "Djezzy Western Operations",
        "Oran Digital Port Hub"
      ],
      topSectors: ["Energy & Petrochemicals", "Data Science", "Industrial Engineering", "Logistics"],
      complianceNotes: "99.2% compliance across western host sites; 3 industrial safety renewals are scheduled for final audit this month."
    },
    {
      id: 3,
      code: "25",
      name: "Constantine (Eastern Hub)",
      universities: "3 Universities (Mentouri, Abdelhamid Mehri, Salah Boubnider)",
      conventions: 3280,
      compliance: 99.6,
      coordinator: "Eastern Regional Conference (CRUEst) — Constantine",
      email: "wilaya25-stages@mesrs.dz",
      phone: "+213 31 81 12 40",
      activeCompanies: 430,
      completedPfe: 2790,
      averageStipend: 31000,
      institutions: [
        "University of Constantine 1 — Frères Mentouri",
        "University of Constantine 2 — Abdelhamid Mehri",
        "University of Constantine 3 — Salah Boubnider"
      ],
      featuredCompanies: [
        "Saidal Pharmaceutical Group",
        "Constantine Software & Cloud Hub",
        "ENMTP Heavy Machinery",
        "Sonelgaz Eastern Grid"
      ],
      topSectors: ["Software Engineering", "Biotechnology", "Mechanical Systems", "Smart Grid"],
      complianceNotes: "99.6% tripartite compliance verified; university career centers reconcile stipend disbursements monthly."
    },
    {
      id: 4,
      code: "09",
      name: "Blida",
      universities: "2 Universities (USDB, ENS)",
      conventions: 2140,
      compliance: 99.0,
      coordinator: "MESRS Mitidja Coordination Office — Blida",
      email: "wilaya09-stages@mesrs.dz",
      phone: "+213 25 27 18 55",
      activeCompanies: 310,
      completedPfe: 1780,
      averageStipend: 30000,
      institutions: [
        "USDB — University of Blida 1 (Saad Dahlab)",
        "University of Blida 2 — Lounici Ali"
      ],
      featuredCompanies: [
        "Sim Agro-Industrial Group",
        "Mitidja Aeronautics & Maintenance",
        "Biopharm Blida Plant"
      ],
      topSectors: ["Agri-Tech", "Aeronautics", "Embedded Systems", "Biotech"],
      complianceNotes: "99.0% compliance rate; standard civil liability and workplace safety attestations verified for 2026 cohorts."
    },
    {
      id: 5,
      code: "19",
      name: "Sétif",
      universities: "2 Universities (UFAS, ENSAM)",
      conventions: 1890,
      compliance: 99.4,
      coordinator: "MESRS High Plateaus Office — Sétif",
      email: "wilaya19-stages@mesrs.dz",
      phone: "+213 36 62 11 08",
      activeCompanies: 275,
      completedPfe: 1590,
      averageStipend: 29500,
      institutions: [
        "UFAS — Ferhat Abbas University Sétif 1",
        "University of Sétif 2 & High Plateaus Engineering Schools"
      ],
      featuredCompanies: [
        "Iris Electronics & Appliances",
        "BCR Industrial Manufacturing",
        "Sétif Tech Innovation Startups"
      ],
      topSectors: ["Electronics", "Industrial Automation", "Software QA", "Supply Chain"],
      complianceNotes: "99.4% compliance rate; active mediation follow-up underway for one startup overtime grievance."
    },
    {
      id: 6,
      code: "06",
      name: "Béjaïa",
      universities: "2 Universities (Univ Béjaïa, ENSAM)",
      conventions: 1520,
      compliance: 99.8,
      coordinator: "MESRS Soummam Coordination Unit — Béjaïa",
      email: "wilaya06-stages@mesrs.dz",
      phone: "+213 34 21 55 90",
      activeCompanies: 215,
      completedPfe: 1290,
      averageStipend: 30500,
      institutions: [
        "University of Béjaïa — Abderrahmane Mira",
        "Béjaïa Port & Maritime Logistics Institute"
      ],
      featuredCompanies: [
        "Cevital Agri-Food Group",
        "Soummam Dairy & Cold Chain",
        "Béjaïa Port Authority (EPB)"
      ],
      topSectors: ["Supply Chain & BI", "Food Processing", "Maritime Logistics", "Automation"],
      complianceNotes: "99.8% compliance rate; one host company insurance certificate renewal is currently queued for validation."
    },
    {
      id: 7,
      code: "15",
      name: "Tlemcen",
      universities: "2 Universities (Univ Tlemcen, ESSAIA)",
      conventions: 1200,
      compliance: 98.9,
      coordinator: "MESRS Tlemcen Academic Office — Tlemcen",
      email: "wilaya15-stages@mesrs.dz",
      phone: "+213 43 28 70 12",
      activeCompanies: 185,
      completedPfe: 1010,
      averageStipend: 28000,
      institutions: [
        "University of Tlemcen — Abou Bekr Belkaïd",
        "ESSAIA — Higher School of Applied Sciences Tlemcen"
      ],
      featuredCompanies: [
        "Tlemcen Textile & Tech Cluster",
        "Maghreb Telecom Services",
        "West Algeria Water & Energy"
      ],
      topSectors: ["Applied Sciences", "Renewable Energy", "Telecom", "Data Analytics"],
      complianceNotes: "98.9% compliance rate; regional inspection team is completing Q4 site visits for newly accredited SMEs."
    },
    {
      id: 8,
      code: "23",
      name: "Annaba",
      universities: "2 Universities (Univ Annaba, ENSM)",
      conventions: 1180,
      compliance: 99.1,
      coordinator: "MESRS Coastal East Office — Annaba",
      email: "wilaya23-stages@mesrs.dz",
      phone: "+213 38 87 40 25",
      activeCompanies: 170,
      completedPfe: 985,
      averageStipend: 31000,
      institutions: [
        "Badji Mokhtar University — Annaba",
        "ENSM — Higher National School of Mines and Metallurgy"
      ],
      featuredCompanies: [
        "Sider El Hadjar Steel Complex",
        "Asmidal Chemical Group",
        "Annaba Port Logistics"
      ],
      topSectors: ["Metallurgy & Mining", "Chemical Engineering", "Industrial IoT", "Logistics"],
      complianceNotes: "99.1% compliance rate; full heavy-industry PPE and CNAS coverage verified for all active trainees."
    },
    {
      id: 9,
      code: "05",
      name: "Batna",
      universities: "2 Universities (Univ Batna 1, 2)",
      conventions: 1100,
      compliance: 99.6,
      coordinator: "MESRS Aurès Academic Office — Batna",
      email: "wilaya05-stages@mesrs.dz",
      phone: "+213 33 80 14 77",
      activeCompanies: 160,
      completedPfe: 920,
      averageStipend: 29000,
      institutions: [
        "University of Batna 1 — Hadj Lakhdar",
        "University of Batna 2 — Mostefa Ben Boulaïd"
      ],
      featuredCompanies: [
        "Aurès Solar & Power Engineering",
        "Condor Regional Assembly",
        "Batna Digital Services"
      ],
      topSectors: ["Renewable Energy", "Mechatronics", "Software Systems", "Civil Engineering"],
      complianceNotes: "99.6% compliance rate; digital convention turnaround averages under 48 hours across both universities."
    }
  ]
};
