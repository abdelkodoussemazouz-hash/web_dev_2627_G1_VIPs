"use strict";

const siteData = {
  accounts: [
    {
      id: 1,
      name: "Yacine Djadoune",
      address: "Algiers",
      email: "yacine.djadoune@ensia.edu.dz",
      username: "yacine",
      password: "passwordyacine123",
      role: "student"
    },
    {
      id: 2,
      name: "Ziad Harbache",
      address: "Tizi ouzou",
      email: "zizou@techdz.com",
      username: "zizou123",
      password: "zizou123",
      role: "company"
    },
    {
      id: 3,
      name: "Aboud Mazouz",
      address: "Oum el Baouaki",
      email: "abdou.mazouz@dzbridge.gov.dz",
      username: "abdou123",
      password: "abdou123",
      role: "admin"
    }
  ],

  wilayas: [
    { id: 1, name: "Algiers", opportunities: 200, active: true },
    { id: 2, name: "Oran", opportunities: 100, active: false },
    { id: 3, name: "Constantine", opportunities: 50, active: false },
    { id: 4, name: "Boumerdes", opportunities: 25, active: false },
  ],

  universities: [
    { id: 1, name: "National School of Artificial Intelligence (ENSIA)", wilaya: "Algiers", students: 1200 },
    { id: 2, name: "University of Science and Technology Houari Boumediene (USTHB)", wilaya: "Algiers", students: 35000 },
    { id: 3, name: "University of Oran", wilaya: "Oran", students: 22000 },
    { id: 4, name: "University Boumerdes Ahmed Bougara", wilaya: "Boumerdes", students: 19000 }
  ],

  internships: [
    {
      id: 1,
      title: "Computer Vision & AI Researcher",
      company: "Sonatrach R&D Lab",
      wilaya: "Algiers",
      type: "PFE / End-of-Studies",
      stipend: 35000,
      spots: 3
    },
    {
      id: 2,
      title: "Fullstack Cloud Engineer",
      company: "Yassir Tech Hub",
      wilaya: "Algiers",
      type: "Pre-employment Internship",
      stipend: 45000,
      spots: 5
    },
    {
      id: 3,
      title: "Embedded Systems & IoT Specialist",
      company: "Condor Electronics R&D",
      wilaya: "Boumerdes",
      type: "Industrial PFE",
      stipend: 30000,
      spots: 2
    },
    {
      id: 4,
      title: "Cybersecurity & Network Analyst",
      company: "Algerie Telecom Data Center",
      wilaya: "Oran",
      type: "Graduation Internship",
      stipend: 28000,
      spots: 4
    }
  ]
};
