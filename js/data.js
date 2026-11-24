
"use strict";

const siteData = {

    // 1. User accounts (demo records)
    accounts: [
        {
            id: 1,
            name: "Sonatrach HR",
            address: "Djenane El Malik, Hydra, Algiers",
            email: "hr@sonatrach.dz",
            username: "sonatrach_hr",
            password: "DEMO_ONLY_Company123"
        },
        {
            id: 2,
            name: "Admin Demo",
            address: "Algiers, Algeria",
            email: "admin@example.com",
            username: "admin_demo",
            password: "DEMO_ONLY_Admin123"
        },
        {
            id: 3,
            name: "Student Demo",
            address: "Algiers, Algeria",
            email: "student@example.com",
            username: "student_demo",
            password: "DEMO_ONLY_Student123"
        }
    ],

    // 2. Companies
    companies: [
        {
            id: 1,
            name: "Sonatrach",
            fullName: "Sonatrach (National Hydrocarbon Corporation)",
            tagline: "Leading African Energy Group · Central Research & Development Division",
            headquarters: "Djenane El Malik, Hydra, Algiers",
            operationalArea: "All 58 Wilayas",
            city: "Boumerdès",
            accreditation: "MESRS Official Corporate Partner Accreditation Validated",
            accreditationNumber: "DZ-ENT-2026-0042",
            commercialRegistry: "00B0012345",
            registryLocation: "Algiers Central Registry",
            taxIdentificationNumber: "000016001234567",
            conventionsIssued: 428,
            conventionsYear: 2026,
            annualTrainees: 1200,
            universities: 115
        }
    ],

    // 3. University contacts
    universityContacts: [
        {
            id: 1,
            name: "Nadia Benali",
            role: "Head of Academic Partnerships",
            email: "nadia.benali@sonatrach.dz",
            department: "Academic Partnerships"
        },
        {
            id: 2,
            name: "Dr. Amine Taleb",
            role: "R&D AI Lab Director",
            email: "amine.taleb@sonatrach.dz",
            department: "R&D AI Lab",
            location: "Boumerdès"
        }
    ],

    // 4. Published offers
    offers: [
        {
            id: 1,
            title: "3D Seismic Fault Segmentation with Graph Neural Networks",
            department: "Geophysics AI Lab",
            location: "Boumerdès",
            stipend: 45000,
            currency: "DZD",
            applicants: 42,
            shortlisted: 8,
            status: "Active",
            deadline: "2026-12-15"
        },
        {
            id: 2,
            title: "Reservoir Simulation Acceleration via Physics-Informed ML",
            department: "Petroleum Engineering",
            location: "Hassi Messaoud",
            stipend: 45000,
            currency: "DZD",
            applicants: 28,
            shortlisted: 4,
            status: "Active",
            deadline: "2026-12-20"
        },
        {
            id: 3,
            title: "Automated Natural Gas Pipeline Corrosion Detection (IoT)",
            department: "Pipelines Division",
            location: "Arzew / Skikda",
            stipend: 42000,
            currency: "DZD",
            applicants: 19,
            shortlisted: 3,
            status: "Active",
            deadline: "2027-01-05"
        }
    ],

    // 5. Create-offer form defaults
    offerFormDefaults: [
        {
            id: 1,
            title: "Deep Learning for 3D Seismic Fault Segmentation & Horizon Tracking",
            laboratory: "Central Geophysics & Reservoir AI Lab",
            wilaya: "35 - Boumerdès (Central Laboratory)",
            degree: "Master 2 or 5th Year Engineering (USTHB / ESI / EMP)",
            stipend: 45000,
            currency: "DZD",
            mission: "The candidate will develop a deep graph neural network architecture targeting automated fault detection in post-stack 3D seismic cubes. Deliverables include Python/PyTorch codebase, benchmark report against manual Petrel labeling, and a graduation thesis defended before the joint USTHB-Sonatrach academic jury."
        }
    ],

    // 6. Recent dashboard applications
    recentApplications: [
        {
            id: 1,
            studentName: "Yacine Benali",
            specialty: "Master 2 AI · 3D Seismic Vision Capstone",
            institution: "USTHB Algiers",
            matchScore: 98
        },
        {
            id: 2,
            studentName: "Sarah Kaci",
            specialty: "Embedded Systems Engineering",
            institution: "ESI Oued Smar",
            matchScore: 95
        },
        {
            id: 3,
            studentName: "Mehdi Boumediene",
            specialty: "Chemical & Petroleum Engineering",
            institution: "Univ. Oran 1",
            matchScore: 89
        },
        {
            id: 4,
            studentName: "Amina Zerrouki",
            specialty: "Industrial Automation & SCADA",
            institution: "Univ. Constantine 2",
            matchScore: 92
        }
    ],

    // 7. Applicants
    applicants: [
        {
            id: 1,
            name: "Yacine Benali",
            initials: "YB",
            degree: "M2 Artificial Intelligence",
            institution: "USTHB (Algiers)",
            academicResult: "Rank 2/120",
            matchScore: 98,
            stage: "Convention Sealed"
        },
        {
            id: 2,
            name: "Sarah Kaci",
            initials: "SK",
            degree: "State Engineering in CS",
            institution: "ESI (Oued Smar)",
            academicResult: "Mention TB",
            matchScore: 95,
            stage: "Interview Scheduled"
        },
        {
            id: 3,
            name: "Mehdi Boumediene",
            initials: "MB",
            degree: "M2 Petroleum Geology",
            institution: "Univ. Oran 1 (Ahmed Ben Bella)",
            academicResult: "",
            matchScore: 89,
            stage: "Under Review"
        }
    ],

    // 8. Agreements
    agreements: [
        {
            id: 1,
            agreementCode: "DZ-SH-2026-0812",
            status: "Ready for Electronic Signature",
            intern: "Yacine Benali",
            institution: "USTHB"
        },
        {
            id: 2,
            agreementCode: "DZ-SH-2026-0941",
            status: "Awaiting Rectorate Signature",
            intern: "Sarah Kaci",
            institution: "ESI"
        }
    ],

    // 9. Verification documents
    verificationDocuments: [
        {
            id: 1,
            name: "Commercial Registration",
            document: "CNRC_Extract_2026.pdf",
            auditDate: "2026-01-15",
            status: "Verified by Ministry"
        },
        {
            id: 2,
            name: "Tax Compliance Certificate",
            document: "Extrait_de_Role_NIF.pdf",
            auditDate: "2026-02-02",
            status: "Up to date (Clean)"
        },
        {
            id: 3,
            name: "Workplace Safety & Insurance",
            document: "CNAS_Attestation.pdf",
            auditDate: "2026-01-20",
            status: "All Trainees Insured"
        }
    ],

    // 10. Dashboard statistics
    dashboardStats: [
        {
            id: 1,
            activeOffers: 12,
            applications: 184,
            weeklyApplicationsIncrease: 32,
            interviews: 14,
            signedConventions: 28
        }
    ],

    // 11. Recruitment campaign
    campaign: [
        {
            id: 1,
            title: "2026 PFE Recruitment Campaign",
            deadline: "2026-12-15",
            message: "14 high-match shortlisted candidates from USTHB, ESI, and Annaba are awaiting your technical evaluation."
        }
    ],

    // 12. Applicants pipeline statistics
    applicantsStats: [
        {
            id: 1,
            total: 42,
            shortlisted: 8
        }
    ]

};
