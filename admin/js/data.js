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
      avatarTone: ""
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
      avatarTone: "peach"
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
      avatarTone: "green"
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
      avatarTone: ""
    },
    {
      id: 5,
      name: "Dr. Amine Taleb",
      role: "dean",
      identifier: "ID: DEAN-16-0042",
      affiliation: "USTHB Faculty of Computing — Dean",
      wilaya: "16 - Algiers",
      status: "Certified Active",
      statusTone: "green",
      initials: "AT",
      avatarTone: "peach"
    },
    {
      id: 6,
      name: "Pr. Karim Meziane",
      role: "dean",
      identifier: "ID: DEAN-25-0011",
      affiliation: "University of Constantine 1 — Dean",
      wilaya: "25 - Constantine",
      status: "Certified Active",
      statusTone: "green",
      initials: "KM",
      avatarTone: ""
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
      avatarTone: "green"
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
      status: "pending"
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
      status: "pending"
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
      status: "pending"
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
      status: "pending"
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
      status: "pending"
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
      status: "pending"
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
      status: "pending"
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
      status: "pending"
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
      compliance: 100
    },
    {
      id: 2,
      code: "31",
      name: "Oran (Western Hub)",
      universities: "4 Universities (USTO-MB, Univ Oran 1, 2, ENPO)",
      conventions: 4120,
      compliance: 99.2
    },
    {
      id: 3,
      code: "25",
      name: "Constantine (Eastern Hub)",
      universities: "3 Universities (Mentouri, Abdelhamid Mehri, Salah Boubnider)",
      conventions: 3280,
      compliance: 99.6
    },
    {
      id: 4,
      code: "09",
      name: "Blida",
      universities: "2 Universities (USDB, ENS)",
      conventions: 2140,
      compliance: 99.0
    },
    {
      id: 5,
      code: "19",
      name: "Sétif",
      universities: "2 Universities (UFAS, ENSAM)",
      conventions: 1890,
      compliance: 99.4
    },
    {
      id: 6,
      code: "06",
      name: "Béjaïa",
      universities: "2 Universities (Univ Béjaïa, ENSAM)",
      conventions: 1520,
      compliance: 99.8
    },
    {
      id: 7,
      code: "15",
      name: "Tlemcen",
      universities: "2 Universities (Univ Tlemcen, ESSAIA)",
      conventions: 1200,
      compliance: 98.9
    },
    {
      id: 8,
      code: "23",
      name: "Annaba",
      universities: "2 Universities (Univ Annaba, ENSM)",
      conventions: 1180,
      compliance: 99.1
    },
    {
      id: 9,
      code: "05",
      name: "Batna",
      universities: "2 Universities (Univ Batna 1, 2)",
      conventions: 1100,
      compliance: 99.6
    }
  ]
};
