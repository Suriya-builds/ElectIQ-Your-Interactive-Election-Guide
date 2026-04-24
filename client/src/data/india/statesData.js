const statesData = {
  "Tamil Nadu": {
    capital: "Chennai", currentCM: "M.K. Stalin", cmParty: "DMK", currentGovernor: "R.N. Ravi",
    lokSabhaSeats: 39, vidhanSabhaSeats: 234, lastGeneralElectionYear: 2021,
    dominantParties: ["DMK", "AIADMK", "INC", "BJP"],
    assemblyHistory: [
      { year: 2021, winner: "DMK", seats: 133, cm: "M.K. Stalin" },
      { year: 2016, winner: "AIADMK", seats: 136, cm: "Edappadi K. Palaniswami" },
      { year: 2011, winner: "AIADMK", seats: 150, cm: "J. Jayalalithaa" },
      { year: 2006, winner: "DMK", seats: 96, cm: "M. Karunanidhi" },
      { year: 2001, winner: "AIADMK", seats: 132, cm: "J. Jayalalithaa" }
    ],
    notableLeaders: ["M. Karunanidhi", "J. Jayalalithaa", "M.K. Stalin", "C.N. Annadurai"],
    majorStateSchemes: ["Kalaignar Magalir Urimai Thogai", "Naan Mudhalvan", "Amma Canteens"],
    landmarkEvents: ["1965 Anti-Hindi agitation", "2016 AIADMK split after Jayalalithaa's death", "2021 DMK ended 10-year AIADMK rule"]
  },
  "Uttar Pradesh": {
    capital: "Lucknow", currentCM: "Yogi Adityanath", cmParty: "BJP", currentGovernor: "Anandiben Patel",
    lokSabhaSeats: 80, vidhanSabhaSeats: 403, lastGeneralElectionYear: 2022,
    dominantParties: ["BJP", "SP", "BSP", "INC"],
    assemblyHistory: [
      { year: 2022, winner: "BJP", seats: 255, cm: "Yogi Adityanath" },
      { year: 2017, winner: "BJP", seats: 312, cm: "Yogi Adityanath" },
      { year: 2012, winner: "SP", seats: 224, cm: "Akhilesh Yadav" },
      { year: 2007, winner: "BSP", seats: 206, cm: "Mayawati" },
      { year: 2002, winner: "SP", seats: 143, cm: "Mulayam Singh Yadav" }
    ],
    notableLeaders: ["Jawaharlal Nehru", "Indira Gandhi", "Vajpayee", "Mayawati", "Yogi Adityanath"],
    majorStateSchemes: ["Mission Shakti", "Free ration expansion", "Udyami Mitra MSME"],
    landmarkEvents: ["1992 Babri Masjid demolition", "2013 Muzaffarnagar riots", "2024 Ram Temple consecration"]
  },
  "Maharashtra": {
    capital: "Mumbai", currentCM: "Devendra Fadnavis", cmParty: "BJP", currentGovernor: "C.P. Radhakrishnan",
    lokSabhaSeats: 48, vidhanSabhaSeats: 288, lastGeneralElectionYear: 2024,
    dominantParties: ["BJP", "Shiv Sena (Shinde)", "NCP (Ajit)", "INC", "NCP (SP)", "SHS-UBT"],
    assemblyHistory: [
      { year: 2024, winner: "Mahayuti (BJP+)", seats: 230, cm: "Devendra Fadnavis" },
      { year: 2019, winner: "MVA/Shiv Sena", seats: 56, cm: "Uddhav Thackeray" },
      { year: 2014, winner: "BJP+Shiv Sena", seats: 122, cm: "Devendra Fadnavis" }
    ],
    notableLeaders: ["Bal Thackeray", "Sharad Pawar", "Devendra Fadnavis", "Uddhav Thackeray"],
    majorStateSchemes: ["Ladki Bahin Yojana", "Jalyukt Shivar (watershed)", "Mumbai Metro expansion"],
    landmarkEvents: ["2019 Shiv Sena-BJP split", "2022 Shinde rebellion", "2023 NCP split"]
  },
  "West Bengal": {
    capital: "Kolkata", currentCM: "Mamata Banerjee", cmParty: "TMC", currentGovernor: "C.V. Ananda Bose",
    lokSabhaSeats: 42, vidhanSabhaSeats: 294, lastGeneralElectionYear: 2021,
    dominantParties: ["TMC", "BJP", "INC", "CPI(M)"],
    assemblyHistory: [
      { year: 2021, winner: "TMC", seats: 213, cm: "Mamata Banerjee" },
      { year: 2016, winner: "TMC", seats: 211, cm: "Mamata Banerjee" },
      { year: 2011, winner: "TMC+INC", seats: 184, cm: "Mamata Banerjee" },
      { year: 2006, winner: "CPI(M)", seats: 176, cm: "Buddhadeb Bhattacharya" },
      { year: 2001, winner: "CPI(M)", seats: 143, cm: "Buddhadeb Bhattacharya" }
    ],
    notableLeaders: ["Jyoti Basu", "Mamata Banerjee", "Buddhadeb Bhattacharya"],
    majorStateSchemes: ["Kanyashree", "Duare Sarkar", "Swasthya Sathi health insurance"],
    landmarkEvents: ["1977–2011: 34 years of CPI(M) rule", "2007 Nandigram firing", "2021 post-election violence"]
  },
  "Gujarat": {
    capital: "Gandhinagar", currentCM: "Bhupendra Patel", cmParty: "BJP", currentGovernor: "Acharya Devvrat",
    lokSabhaSeats: 26, vidhanSabhaSeats: 182, lastGeneralElectionYear: 2022,
    dominantParties: ["BJP", "INC"],
    assemblyHistory: [
      { year: 2022, winner: "BJP", seats: 156, cm: "Bhupendra Patel" },
      { year: 2017, winner: "BJP", seats: 99, cm: "Vijay Rupani" },
      { year: 2012, winner: "BJP", seats: 115, cm: "Narendra Modi" }
    ],
    notableLeaders: ["Narendra Modi", "Amit Shah", "Bhupendra Patel"],
    majorStateSchemes: ["Mukhyamantri Yuva Swavalamban Yojana", "SAUNI irrigation project"],
    landmarkEvents: ["2002 Gujarat riots", "Gujarat as BJP's development laboratory"]
  },
  "Kerala": {
    capital: "Thiruvananthapuram", currentCM: "Pinarayi Vijayan", cmParty: "CPI(M)/LDF", currentGovernor: "Arif Mohammed Khan",
    lokSabhaSeats: 20, vidhanSabhaSeats: 140, lastGeneralElectionYear: 2021,
    dominantParties: ["CPI(M)/LDF", "INC/UDF", "BJP"],
    assemblyHistory: [
      { year: 2021, winner: "LDF", seats: 99, cm: "Pinarayi Vijayan" },
      { year: 2016, winner: "LDF", seats: 91, cm: "Pinarayi Vijayan" },
      { year: 2011, winner: "UDF", seats: 72, cm: "Oommen Chandy" }
    ],
    notableLeaders: ["E.M.S. Namboodiripad", "Pinarayi Vijayan", "Oommen Chandy"],
    majorStateSchemes: ["LIFE housing mission", "Kerala Fiber Optic Network (KFON)"],
    landmarkEvents: ["1957: First elected communist govt", "Kerala Model — 96% literacy", "2018 Kerala floods"]
  },
  "Karnataka": {
    capital: "Bengaluru", currentCM: "Siddaramaiah", cmParty: "INC", currentGovernor: "Thaawarchand Gehlot",
    lokSabhaSeats: 28, vidhanSabhaSeats: 224, lastGeneralElectionYear: 2023,
    dominantParties: ["INC", "BJP", "JD(S)"],
    assemblyHistory: [
      { year: 2023, winner: "INC", seats: 135, cm: "Siddaramaiah" },
      { year: 2018, winner: "BJP (plurality)", seats: 104, cm: "B.S. Yediyurappa" },
      { year: 2013, winner: "INC", seats: 122, cm: "Siddaramaiah" }
    ],
    notableLeaders: ["Siddaramaiah", "B.S. Yediyurappa", "H.D. Deve Gowda"],
    majorStateSchemes: ["Gruha Lakshmi (₹2000/month to women)", "Anna Bhagya (free rice)"],
    landmarkEvents: ["Bengaluru — India's Silicon Valley", "2008 BJP's first South India majority"]
  },
  "Delhi": {
    capital: "New Delhi (NCT)", currentCM: "Rekha Gupta", cmParty: "BJP", currentGovernor: "Lt. Governor V.K. Saxena",
    lokSabhaSeats: 7, vidhanSabhaSeats: 70, lastGeneralElectionYear: 2025,
    dominantParties: ["AAP", "BJP", "INC"],
    assemblyHistory: [
      { year: 2025, winner: "BJP", seats: 48, cm: "Rekha Gupta" },
      { year: 2020, winner: "AAP", seats: 62, cm: "Arvind Kejriwal" },
      { year: 2015, winner: "AAP", seats: 67, cm: "Arvind Kejriwal" }
    ],
    notableLeaders: ["Arvind Kejriwal", "Sheila Dikshit", "Manish Sisodia"],
    majorStateSchemes: ["Mohalla Clinics", "Free bus rides for women", "Delhi school transformation"],
    landmarkEvents: ["2015: AAP won 67/70 seats", "Kejriwal arrest 2024", "2025: BJP ends AAP's 10-year rule"]
  },
  "Punjab": {
    capital: "Chandigarh", currentCM: "Bhagwant Mann", cmParty: "AAP", currentGovernor: "Gulab Chand Kataria",
    lokSabhaSeats: 13, vidhanSabhaSeats: 117, lastGeneralElectionYear: 2022,
    dominantParties: ["AAP", "INC", "BJP", "Akali Dal"],
    assemblyHistory: [
      { year: 2022, winner: "AAP", seats: 92, cm: "Bhagwant Mann" },
      { year: 2017, winner: "INC", seats: 77, cm: "Amarinder Singh" },
      { year: 2012, winner: "Akali Dal+BJP", seats: 56, cm: "Parkash Singh Badal" }
    ],
    notableLeaders: ["Parkash Singh Badal", "Amarinder Singh", "Bhagwant Mann"],
    majorStateSchemes: ["Aam Aadmi Clinics", "Free electricity 300 units", "Anti-drug campaign"],
    landmarkEvents: ["1984 Operation Blue Star", "1984–95 Sikh militancy", "2022 AAP's historic sweep"]
  },
  "Rajasthan": {
    capital: "Jaipur", currentCM: "Bhajanlal Sharma", cmParty: "BJP", currentGovernor: "Haribhau Bagde",
    lokSabhaSeats: 25, vidhanSabhaSeats: 200, lastGeneralElectionYear: 2023,
    dominantParties: ["BJP", "INC"],
    assemblyHistory: [
      { year: 2023, winner: "BJP", seats: 115, cm: "Bhajanlal Sharma" },
      { year: 2018, winner: "INC", seats: 99, cm: "Ashok Gehlot" },
      { year: 2013, winner: "BJP", seats: 163, cm: "Vasundhara Raje" }
    ],
    notableLeaders: ["Vasundhara Raje", "Ashok Gehlot", "Sachin Pilot"],
    majorStateSchemes: ["Chiranjeevi health insurance", "Indira Gandhi smartphone scheme"],
    landmarkEvents: ["Anti-incumbency pattern — BJP/INC alternate every 5 years", "2020 Sachin Pilot rebellion"]
  }
};

export default statesData;
