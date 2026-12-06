"use strict";

const siteData = {

    // 1. Company recruiter account
    accounts: [
        {
            id: 1,
            name: "Sonatrach HR",
            address: "Djenane El Malik, Hydra, Algiers",
            email: "hr@sonatrach.dz",
            username: "sonatrach_hr",
            password: "DEMO_ONLY_Company123"
        }
    ],

    // 2. Company profile
    companies: [
        {
            id: 1,
            name: "Sonatrach",
            fullName: "Sonatrach (National Hydrocarbon Corporation)",
            industry: "Energy, Hydrocarbons & Industrial R&D",
            tagline: "Leading African Energy Group · Central Research & Development Division",
            website: "https://sonatrach.com",
            email: "recruitment.pfe@sonatrach.dz",
            phone: "+213 (0) 21 54 70 00",
            headquarters: "Djenane El Malik, Hydra, Algiers",
            operationalArea: "All 58 Wilayas",
            city: "Boumerdès",
            companySize: "50,000+ Employees",
            foundedYear: 1963,
            accreditation: "MESRS Official Corporate Partner Accreditation Validated",
            accreditationNumber: "DZ-ENT-2026-0042",
            verificationStatus: "Verified",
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
            title: "3D Seismic Interpretation using Graph Neural Networks",
            department: "Geophysics AI Lab",
            location: "Boumerdès",
            degree: "Master 2",
            specialty: "Artificial Intelligence / Geophysics",
            skills: "Python, PyTorch, Graph Neural Networks, CUDA",
            prerequisites: "Strong background in deep learning and volumetric data processing.",
            universities: "USTHB, ESI, ENSIA",
            mission: "Develop a 3D Graph Convolutional Network for automated subsurface fault detection on Algerian field cubes and benchmark against Petrel interpretation.",
            duration: "6 months",
            startDate: "2027-02-01",
            stipend: 45000,
            currency: "DZD",
            insurance: "Company-provided insurance",
            accommodation: "Provided",
            agreement: "Required",
            applicants: 0,
            shortlisted: 0,
            status: "Active",
            deadline: "2026-12-15"
        },
        {
            id: 2,
            title: "Physics-Informed Machine Learning for Reservoir Simulation",
            department: "Petroleum Engineering",
            location: "Hassi Messaoud",
            degree: "5th Year Engineering",
            specialty: "AI / Reservoir Engineering",
            skills: "Python, TensorFlow/PyTorch, Numerical Methods, PDEs",
            prerequisites: "Coursework in fluid mechanics, numerical modeling, and ML.",
            universities: "Univ. Ouargla, USTHB, UMBB Boumerdès",
            mission: "Build surrogate physics-informed neural models to accelerate multiphase flow simulation in mature Saharan reservoirs.",
            duration: "6 months",
            startDate: "2027-02-15",
            stipend: 45000,
            currency: "DZD",
            insurance: "Company-provided insurance",
            accommodation: "Provided",
            agreement: "Required",
            applicants: 0,
            shortlisted: 0,
            status: "Active",
            deadline: "2026-12-20"
        },
        {
            id: 3,
            title: "IoT-Based Pipeline Corrosion Monitoring",
            department: "Pipelines Division",
            location: "Arzew / Skikda",
            degree: "5th Year Engineering",
            specialty: "IoT / Industrial Engineering",
            skills: "Embedded C, MQTT, SCADA, Time-Series Anomaly Detection",
            prerequisites: "Experience with industrial sensors and edge microcontrollers.",
            universities: "ESI, Univ. Oran 1, Univ. Skikda, ENP",
            mission: "Design a predictive anomaly detection pipeline combining ultrasonic corrosion sensors with LoRaWAN telemetry for gas transport lines.",
            duration: "6 months",
            startDate: "2027-02-15",
            stipend: 42000,
            currency: "DZD",
            insurance: "Company-provided insurance",
            accommodation: "Subject to availability",
            agreement: "Required",
            applicants: 0,
            shortlisted: 0,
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

    // 6. Applicants (linked to offers)
    applicants: [
        {
            id: 1,
            offerId: 1,
            offerTitle: "3D Seismic Interpretation using Graph Neural Networks",
            name: "Yacine Benali",
            initials: "YB",
            email: "y.benali@usthb.dz",
            degree: "M2 Artificial Intelligence",
            specialty: "Artificial Intelligence & Data Science",
            institution: "USTHB (Algiers)",
            academicResult: "Rank 2/120 · GPA 16.85/20",
            skills: ["Python", "PyTorch", "Graph Neural Networks", "CUDA"],
            matchScore: 98,
            appliedDate: "2026-11-28",
            stage: "Convention Sealed",
            interviewDate: "Completed (Nov 2026)",
            agreementCode: "DZ-SH-2026-0812",
            stipend: "45,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "Master 2 AI & Data Science (USTHB Faculty of Computing) — In Progress",
                "Licence Computer Science (USTHB) — Mention Très Bien (16.40/20)",
                "Baccalauréat Mathématiques — Mention Très Bien (17.20/20)"
            ],
            evaluation: [
                { label: "PyTorch 3D Graph Convolutional Network Implementation", score: "98/100" },
                { label: "CUDA Volumetric Preprocessing Benchmark", score: "94/100" },
                { label: "Algerian Subsurface Geological Knowledge", score: "91/100" }
            ]
        },
        {
            id: 2,
            offerId: 3,
            offerTitle: "IoT-Based Pipeline Corrosion Monitoring",
            name: "Sarah Kaci",
            initials: "SK",
            email: "s_kaci@esi.dz",
            degree: "State Engineering in CS",
            specialty: "Embedded Systems & IoT",
            institution: "ESI (Oued Smar)",
            academicResult: "Mention TB · GPA 16.20/20",
            skills: ["Embedded C", "LoRaWAN", "MQTT", "Time-Series ML"],
            matchScore: 95,
            appliedDate: "2026-12-01",
            stage: "Interview Scheduled",
            interviewDate: "2026-12-10 · 10:30 AM",
            agreementCode: "DZ-SH-2026-0941",
            stipend: "42,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "5th Year Engineering Cycle — Embedded & Distributed Systems (ESI)",
                "Preparatory Classes (ESI Oued Smar) — Top 10%",
                "Baccalauréat Sciences Expérimentales — Mention Très Bien"
            ],
            evaluation: [
                { label: "Low-Power Sensor Firmware Architecture", score: "96/100" },
                { label: "Edge Anomaly Detection Benchmark", score: "94/100" },
                { label: "SCADA & Industrial Telemetry Protocol Design", score: "93/100" }
            ]
        },
        {
            id: 3,
            offerId: 2,
            offerTitle: "Physics-Informed Machine Learning for Reservoir Simulation",
            name: "Mehdi Boumediene",
            initials: "MB",
            email: "m.boumediene@univ-oran1.dz",
            degree: "M2 Petroleum Geology",
            specialty: "Reservoir Modeling & Computational Physics",
            institution: "Univ. Oran 1 (Ahmed Ben Bella)",
            academicResult: "Mention Bien · GPA 15.10/20",
            skills: ["Python", "SciPy", "Reservoir Simulation", "PINNs"],
            matchScore: 89,
            appliedDate: "2026-12-02",
            stage: "Under Review",
            interviewDate: "Not scheduled",
            agreementCode: "Pending Shortlist",
            stipend: "45,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "Master 2 Petroleum Geology & Reservoir Engineering (Univ. Oran 1)",
                "Licence Hydrocarbons & Modeling — Mention Bien (14.85/20)",
                "Baccalauréat Math-Techniques — Mention Bien"
            ],
            evaluation: [
                { label: "Numerical PDE & Porous Media Formulation", score: "91/100" },
                { label: "Python Scientific Computing Repository", score: "87/100" },
                { label: "Hassi Messaoud Field Case Study", score: "89/100" }
            ]
        },
        {
            id: 4,
            offerId: 3,
            offerTitle: "IoT-Based Pipeline Corrosion Monitoring",
            name: "Amina Zerrouki",
            initials: "AZ",
            email: "amina.zerrouki@univ-constantine2.dz",
            degree: "M2 Industrial Automation",
            specialty: "Industrial Automation & SCADA",
            institution: "Univ. Constantine 2",
            academicResult: "Rank 4/95 · GPA 15.90/20",
            skills: ["SCADA", "PLC", "Python", "Signal Processing"],
            matchScore: 92,
            appliedDate: "2026-12-04",
            stage: "Shortlisted",
            interviewDate: "Pending slot confirmation",
            agreementCode: "Drafting Convention",
            stipend: "42,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "Master 2 Industrial Automation & Supervision (Univ. Constantine 2)",
                "Licence Automatique — Mention Très Bien (15.65/20)",
                "Baccalauréat Mathématiques — Mention Bien"
            ],
            evaluation: [
                { label: "Ultrasonic Sensor Signal Denoising", score: "93/100" },
                { label: "Industrial SCADA Dashboard Prototype", score: "92/100" },
                { label: "Safety Instrumentation Standards", score: "90/100" }
            ]
        },
        {
            id: 5,
            offerId: 1,
            offerTitle: "3D Seismic Interpretation using Graph Neural Networks",
            name: "Karim Mansouri",
            initials: "KM",
            email: "karim.mansouri@ensia.edu.dz",
            degree: "2nd Year Engineering (AI)",
            specialty: "Computer Vision & Deep Learning",
            institution: "ENSIA (Sidi Abdellah)",
            academicResult: "Top 5% · GPA 16.50/20",
            skills: ["Python", "PyTorch", "3D CNN", "Docker"],
            matchScore: 94,
            appliedDate: "2026-12-03",
            stage: "Shortlisted",
            interviewDate: "Pending slot confirmation",
            agreementCode: "Drafting Convention",
            stipend: "45,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "Engineering Cycle in Artificial Intelligence (ENSIA) — In Progress",
                "Preparatory Cycle in Computer Science (ENSIA) — Top 5%",
                "Baccalauréat Mathématiques — Mention Très Bien (17.40/20)"
            ],
            evaluation: [
                { label: "3D Volumetric Segmentation Pipeline", score: "95/100" },
                { label: "PyTorch Geometric Graph Representation", score: "93/100" },
                { label: "Reproducible MLOps Packaging", score: "92/100" }
            ]
        },
        {
            id: 6,
            offerId: 1,
            offerTitle: "3D Seismic Interpretation using Graph Neural Networks",
            name: "Lina Boudiaf",
            initials: "LB",
            email: "l_boudiaf@esi.dz",
            degree: "5th Year Engineering (SIQ)",
            specialty: "Intelligent Systems & Data",
            institution: "ESI (Oued Smar)",
            academicResult: "Mention Bien · GPA 15.35/20",
            skills: ["Python", "PyTorch", "Linear Algebra", "SQL"],
            matchScore: 88,
            appliedDate: "2026-12-04",
            stage: "Under Review",
            interviewDate: "Not scheduled",
            agreementCode: "Pending Shortlist",
            stipend: "45,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "5th Year Intelligent Systems & Data (ESI Oued Smar)",
                "Preparatory Classes (ESI) — Mention Bien",
                "Baccalauréat Sciences Expérimentales — Mention Très Bien"
            ],
            evaluation: [
                { label: "Graph Neural Network Literature Benchmark", score: "89/100" },
                { label: "Data Pipeline & Preprocessing Quality", score: "88/100" },
                { label: "Technical Documentation", score: "87/100" }
            ]
        },
        {
            id: 7,
            offerId: 2,
            offerTitle: "Physics-Informed Machine Learning for Reservoir Simulation",
            name: "Rania Meziane",
            initials: "RM",
            email: "r.meziane@univ-boumerdes.dz",
            degree: "M2 Applied Mathematics & ML",
            specialty: "Scientific Computing & PDEs",
            institution: "UMBB (Boumerdès)",
            academicResult: "Rank 1/60 · GPA 16.40/20",
            skills: ["Python", "JAX", "PDE Solvers", "Reservoir Modeling"],
            matchScore: 93,
            appliedDate: "2026-12-03",
            stage: "Shortlisted",
            interviewDate: "Pending slot confirmation",
            agreementCode: "Drafting Convention",
            stipend: "45,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "Master 2 Applied Mathematics & Machine Learning (UMBB)",
                "Licence Mathematics — Mention Très Bien (16.10/20)",
                "Baccalauréat Mathématiques — Mention Très Bien"
            ],
            evaluation: [
                { label: "Physics-Informed Loss Formulation", score: "95/100" },
                { label: "Numerical Stability & Convergence Analysis", score: "93/100" },
                { label: "Scientific Python Implementation", score: "91/100" }
            ]
        },
        {
            id: 8,
            offerId: 3,
            offerTitle: "IoT-Based Pipeline Corrosion Monitoring",
            name: "Nabil Haddad",
            initials: "NH",
            email: "n.haddad@g.enp.edu.dz",
            degree: "5th Year Industrial Engineering",
            specialty: "Industrial Maintenance & Instrumentation",
            institution: "ENP (Algiers)",
            academicResult: "Mention Bien · GPA 14.95/20",
            skills: ["Industrial Sensors", "SCADA", "Python", "Reliability"],
            matchScore: 86,
            appliedDate: "2026-12-05",
            stage: "Under Review",
            interviewDate: "Not scheduled",
            agreementCode: "Pending Shortlist",
            stipend: "42,000 DZD / Month",
            duration: "6 Months (Feb - Jul 2027)",
            cursus: [
                "5th Year Industrial Engineering (École Nationale Polytechnique)",
                "Preparatory Classes (ENP) — Mention Bien",
                "Baccalauréat Math-Techniques — Mention Très Bien"
            ],
            evaluation: [
                { label: "Corrosion Risk & Sensor Placement Study", score: "88/100" },
                { label: "Predictive Maintenance KPI Design", score: "86/100" },
                { label: "Industrial Field Safety Awareness", score: "85/100" }
            ]
        }
    ],

    // 7. Agreements
    agreements: [
        {
            id: 1,
            applicantId: 1,
            agreementCode: "DZ-SH-2026-0812",
            status: "Ready for Electronic Signature",
            intern: "Yacine Benali",
            institution: "USTHB"
        },
        {
            id: 2,
            applicantId: 2,
            agreementCode: "DZ-SH-2026-0941",
            status: "Awaiting Rectorate Signature",
            intern: "Sarah Kaci",
            institution: "ESI"
        }
    ],

    // 8. Verification documents
    verificationDocuments: [
        {
            id: 1,
            name: "Commercial Registration",
            document: "CNRC_Extract_2026.pdf",
            auditDate: "2026-01-15",
            status: "Verified by Ministry",
            summary: "Official CNRC commercial register extract confirming active energy & R&D operations in Algeria."
        },
        {
            id: 2,
            name: "Tax Compliance Certificate",
            document: "Extrait_de_Role_NIF.pdf",
            auditDate: "2026-02-02",
            status: "Up to date (Clean)",
            summary: "Valid NIF tax compliance certificate issued by DGE Algiers with clean fiscal standing."
        },
        {
            id: 3,
            name: "Workplace Safety & Insurance",
            document: "CNAS_Attestation.pdf",
            auditDate: "2026-01-20",
            status: "All Trainees Insured",
            summary: "Active CNAS industrial coverage protecting university interns under Executive Decree No. 13-306."
        }
    ],

    // 9. Recruitment campaign
    campaign: [
        {
            id: 1,
            title: "2026–2027 PFE Recruitment Campaign",
            deadline: "2026-12-15",
            weeklyApplicationsIncrease: 5
        }
    ],

    // 10. Simulated conversations
    messages: [
        {
            id: 1,
            applicantId: 1,
            name: "Yacine Benali",
            initials: "YB",
            avatarColor: "bg-blue",
            role: "USTHB · PFE Trainee",
            roleColor: "text-coral",
            subtitle: "Master 2 AI · USTHB Class of 2026 · Dossier #48892",
            unread: false,
            thread: [
                {
                    sender: "in",
                    text: "Good morning Dr. Taleb. The USTHB Rectorate has approved and electronically sealed our tripartite convention agreement.",
                    time: "10:18 AM"
                },
                {
                    sender: "out",
                    text: "Confirmed Yacine. The seismic lab cluster credentials are active. We look forward to welcoming you to Boumerdès next week.",
                    time: "10:25 AM · Delivered ✓✓"
                }
            ]
        },
        {
            id: 2,
            applicantId: 2,
            name: "Sarah Kaci",
            initials: "SK",
            avatarColor: "bg-green",
            role: "ESI · Interview Scheduled",
            roleColor: "text-green",
            subtitle: "5th Year Engineering · ESI Oued Smar · Pipeline IoT Offer",
            unread: true,
            thread: [
                {
                    sender: "in",
                    text: "Hello Sonatrach HR team, I confirmed my availability for the technical interview on Dec 10 at 10:30 AM.",
                    time: "Yesterday · 04:12 PM"
                },
                {
                    sender: "out",
                    text: "Great Sarah! Our Pipelines Division lead will join the video session to review your LoRaWAN telemetry project.",
                    time: "Yesterday · 04:40 PM · Delivered ✓✓"
                },
                {
                    sender: "in",
                    text: "Ready for Thursday's defense and demo.",
                    time: "Today · 09:05 AM"
                }
            ]
        },
        {
            id: 3,
            applicantId: 4,
            name: "Amina Zerrouki",
            initials: "AZ",
            avatarColor: "bg-amber",
            role: "Constantine 2 · Shortlisted",
            roleColor: "text-amber",
            subtitle: "M2 Industrial Automation · Univ. Constantine 2",
            unread: true,
            thread: [
                {
                    sender: "in",
                    text: "Good afternoon, I attached my ultrasonic SCADA supervision capstone summary for your review.",
                    time: "2 days ago"
                }
            ]
        }
    ],

    // 11. Notifications feed
    notifications: [
        {
            id: 1,
            type: "convention",
            icon: "✓",
            iconBg: "bg-green",
            highlight: true,
            title: "USTHB Rectorate: Tripartite Convention #DZ-SH-2026-0812 Sealed",
            message: "Dean's office has counter-signed convention for trainee Yacine Benali. Trainee badge issued.",
            time: "Today at 10:45 AM",
            timeClass: "text-green",
            actionLabel: "View Candidate ↗",
            actionHref: "applicant-details.html?id=1",
            read: false
        },
        {
            id: 2,
            type: "application",
            icon: "👤",
            iconBg: "bg-blue",
            highlight: false,
            title: "New High-Match Applicant: Sarah Kaci (ESI Oued Smar)",
            message: "Applied for \"IoT-Based Pipeline Corrosion Monitoring\" · Match Score: 95%",
            time: "Yesterday at 03:20 PM",
            timeClass: "text-blue",
            actionLabel: "Review Profile ↗",
            actionHref: "applicant-details.html?id=2",
            read: false
        },
        {
            id: 3,
            type: "offer",
            icon: "⏰",
            iconBg: "bg-amber",
            highlight: false,
            title: "Upcoming Application Deadline: 3D Seismic Interpretation (Dec 15, 2026)",
            message: "3 candidates have applied and 2 are shortlisted or sealed. Review remaining dossiers before closing.",
            time: "2 days ago",
            timeClass: "text-amber",
            actionLabel: "Manage Offers ↗",
            actionHref: "offers.html",
            read: true
        }
    ]

};
