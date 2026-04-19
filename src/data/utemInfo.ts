export const UTEM_HANDBOOK = {
  faculty: "Faculty of Information and Communication Technology (FTMK)",
  vision: "To become a creative, innovative and world class centre of excellence in education, research and services of information and communication technology field.",
  mission: "To develop highly competent professionals with outstanding personalities through a world class technical education on the basis of application-oriented teaching, learning and research with smart partnership with industry and university.",
  academicSystem: {
    regularSemester: {
      totalWeeks: 18,
      breakdown: [
        { phase: "Lecture Part 1", duration: "7 weeks" },
        { phase: "Mid-Semester Break", duration: "1 week" },
        { phase: "Lecture Part 2", duration: "7 weeks" },
        { phase: "Revision", duration: "1 week" },
        { phase: "Final Examination", duration: "2 weeks" }
      ]
    },
    shortSemester: {
      totalWeeks: 8,
      breakdown: [
        { phase: "Lecture", duration: "7 weeks" },
        { phase: "Final Examination", duration: "1 week" }
      ]
    }
  },
  gradingSystem: [
    { grade: "A", range: "80-100", point: 4.00, status: "Excellent" },
    { grade: "A-", range: "75-79", point: 3.70, status: "Excellent" },
    { grade: "B+", range: "70-74", point: 3.30, status: "Very Good" },
    { grade: "B", range: "65-69", point: 3.00, status: "Very Good" },
    { grade: "B-", range: "60-64", point: 2.70, status: "Pass" },
    { grade: "C+", range: "55-59", point: 2.30, status: "Pass" },
    { grade: "C", range: "50-54", point: 2.00, status: "Pass" },
    { grade: "C-", range: "47-49", point: 1.70, status: "Marginal Pass" },
    { grade: "D+", range: "44-46", point: 1.30, status: "Marginal Pass" },
    { grade: "D", range: "40-43", point: 1.00, status: "Marginal Pass" },
    { grade: "E", range: "0-39", point: 0.00, status: "Fail" }
  ],
  academicStanding: [
    { code: "KB", name: "Good Standing (Kedudukan Baik)", criteria: "CGPA >= 2.00" },
    { code: "KS", name: "Conditional Status (Kedudukan Bersyarat)", criteria: "1.70 <= CGPA < 2.00" },
    { code: "KG", name: "Fail (Kedudukan Gagal)", criteria: "CGPA < 1.70" }
  ],
  deansList: "GPA >= 3.50",
  degreeClassification: [
    { class: "First-Class Honours", range: "3.70 - 4.00" },
    { class: "Upper Second-Class Honours", range: "3.00 - 3.69" },
    { class: "Lower Second-Class Honours", range: "2.00 - 2.99" }
  ],
  programs: [
    { code: "BITC", name: "Bachelor of Computer Science (Computer Networking) with Honours" },
    { code: "BITD", name: "Bachelor of Computer Science (Database Management) with Honours" },
    { code: "BITA", name: "Bachelor of Technology in Cloud Computing and Application with Honours" },
    { code: "BITM", name: "Bachelor of Computer Science (Interactive Media) with Honours" },
    { code: "BITS", name: "Bachelor of Computer Science (Software Development) with Honours" },
    { code: "BITE", name: "Bachelor of Information Technology (Game Technology) with Honours" },
    { code: "DCS", name: "Diploma in Computer Science" }
  ],
  clubs: [
    { name: "FICTS", description: "FTMK Student Club (Central Faculty Club)" },
    { name: "NETSA", description: "Network and Security Association (BITC focus)" },
    { name: "Software and Database Club", description: "Focus on BITS/BITD programs" },
    { name: "IMC", description: "Interactive Media Club (BITM focus)" },
    { name: "Diplomate", description: "Diploma focus club" }
  ],
  campusLife: {
    events: [
      { name: "FTMK Career Day", date: "May 12, 2026", type: "Professional" },
      { name: "Global Game Jam (UTeM Chapter)", date: "June 05, 2026", type: "Competition" },
      { name: "Sustainability & Green Tech Week", date: "June 15-20, 2026", type: "National" },
      { name: "Convocation Fair 2026", date: "July 01, 2026", type: "Celebration" }
    ]
  }
};

export const SCHOLARSHIP_INFO = {
  ptptn: {
    portal: "https://www.ptptn.gov.my/",
    app: "myPTPTN",
    keyPoints: [
      "Official mobile app: myPTPTN available on App Store/Google Play.",
      "Registration needs IC Number, valid email, and phone number.",
      "Supports Simpan SSPN (savings), repayment, and education loan applications."
    ]
  },
  jpa: {
    portal: "https://www.jpa.gov.my/",
    focus: "Public Service Department sponsorships for undergraduate studies.",
    commonPrograms: ["HES (Higher Education Sponsorship)", "PPN (Program Penajaan Nasional)"]
  }
};
