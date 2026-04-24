export const northParties = [
  {
    id: "sp", name: "Samajwadi Party", shortName: "SP", symbol: "🚲", color: "#E73C3C", founded: 1992,
    ideology: "Centre-Left", type: "State", founder: "Mulayam Singh Yadav", currentPresident: "Akhilesh Yadav",
    alliance: "INDIA Alliance", activeStates: ["Uttar Pradesh"],
    ideologyDetails: "Democratic socialism, secularism, social justice, OBC empowerment (especially Yadav community), Muslim minority rights. Opposes Hindutva politics. Advocates for reservation, farmer rights, and decentralized governance. The party's base is built on the Mandal politics of OBC assertion against upper-caste dominance.",
    about: "Dominant party in Uttar Pradesh representing OBC (especially Yadav) and Muslim communities. Founded by Mulayam Singh Yadav, a wrestler-turned-politician who served as UP CM three times and Defence Minister. Akhilesh Yadav modernized the party's image, winning UP in 2012 with 224/403 seats and building the Agra-Lucknow Expressway and Lucknow Metro.\n\nThe SP made a dramatic comeback in 2024 Lok Sabha, winning 37 seats (from 5 in 2019) by building a strong PDA (Pichda, Dalit, Alpsankhyak) narrative and alliance with Congress. The party's 'Khet Mazdoor, not Desh Bhakt' slogan resonated with rural UP.",
    achievements: [
      { year: "2012-17", item: "Akhilesh as youngest UP CM — Lucknow Metro, Agra-Lucknow Expressway, free laptop scheme for students, Dial 100 police helpline." },
      { year: "2024", item: "Won 37 LS seats from just 5 in 2019 — biggest comeback in UP. PDA alliance strategy worked." },
      { year: "Various", item: "Championed OBC reservation, Mandal Commission implementation, farmer loan waivers." }
    ],
    controversies: [
      { year: "2012-17", item: "Law and order crisis — multiple communal riots including Muzaffarnagar (2013, 60+ dead). 'Goonda Raj' accusations." },
      { year: "2016-17", item: "Yadav family feud — public fight between Mulayam, Akhilesh, and Shivpal split the party before 2017 elections." },
      { year: "Various", item: "Accused of appeasement politics and caste-based patronage. Mining mafia allegations." }
    ],
    electionData: [
      { year: 1996, seats: 17 }, { year: 1999, seats: 26 }, { year: 2004, seats: 36 }, { year: 2009, seats: 23 },
      { year: 2014, seats: 5 }, { year: 2019, seats: 5 }, { year: 2024, seats: 37 }
    ]
  },
  {
    id: "jdu", name: "Janata Dal (United)", shortName: "JD(U)", symbol: "🏹", color: "#006633", founded: 1999,
    ideology: "Centre", type: "State", founder: "Merged from Janata Dal factions", currentPresident: "Nitish Kumar",
    alliance: "NDA", activeStates: ["Bihar"],
    ideologyDetails: "Social justice, secularism, development-focused governance, prohibition, women's empowerment. Nitish Kumar's 'Sushasan' (good governance) model focuses on infrastructure, education for girls, and alcohol prohibition.",
    about: "Bihar's dominant party under Nitish Kumar, who has served as CM for most of the period since 2005. Nitish transformed Bihar from 'BIMARU' state to a development story — roads, bridges, school enrollment, and women's safety improved dramatically. However, he is infamous for switching alliances — joining and leaving BJP and RJD multiple times, earning the 'Paltu Ram' label.\n\nJD(U) won 12 LS seats in 2024 as part of NDA, making Nitish a kingmaker in Modi's coalition government.",
    achievements: [
      { year: "2005-Present", item: "Bihar transformation — 15,000+ km roads built, 200+ bridges, crime rate reduced. Bihar went from India's most lawless to one of the safer states." },
      { year: "Various", item: "Mukhyamantri Kanya Utthan — ₹50,000 for girls completing graduation. Bicycle scheme for schoolgirls increased female enrollment." },
      { year: "2016", item: "Complete alcohol prohibition in Bihar — controversial but reduced domestic violence." }
    ],
    controversies: [
      { year: "Various", item: "Nitish Kumar switched alliances 7+ times between BJP and RJD — critics call him India's most unreliable ally." },
      { year: "2024", item: "Left INDIA Alliance to rejoin NDA just months before elections — betrayed opposition partners." }
    ],
    electionData: [
      { year: 1999, seats: 12 }, { year: 2004, seats: 8 }, { year: 2009, seats: 20 }, { year: 2014, seats: 2 },
      { year: 2019, seats: 16 }, { year: 2024, seats: 12 }
    ]
  },
  {
    id: "rjd", name: "Rashtriya Janata Dal", shortName: "RJD", symbol: "🏮", color: "#006B3F", founded: 1997,
    ideology: "Centre-Left", type: "State", founder: "Lalu Prasad Yadav", currentPresident: "Lalu Prasad Yadav",
    alliance: "INDIA Alliance", activeStates: ["Bihar"],
    ideologyDetails: "Social justice, OBC-Muslim alliance politics, secularism, anti-upper-caste hegemony. Lalu's politics centered on Mandal identity — giving backward castes dignity and power.",
    about: "Founded by Lalu Prasad Yadav, one of India's most charismatic politicians. Lalu dominated Bihar in the 1990s-2000s through OBC-Muslim consolidation. His tenure as Railway Minister (2004-09) was praised — he turned Indian Railways profitable with innovative low-cost strategies. However, his CM tenure was marked by 'Jungle Raj' — lawlessness, kidnappings, and crumbling infrastructure. Convicted in the ₹950 crore Fodder Scam in 2017. His son Tejashwi Yadav now leads the party.",
    achievements: [
      { year: "2004-09", item: "Lalu as Railway Minister — turned Railways profitable. Harvard Business School case study on his management." },
      { year: "1990s", item: "Gave OBC communities (Yadavs, Kurmis) political voice and dignity for the first time in Bihar." },
      { year: "2020", item: "Tejashwi's 'Rozgar Do' campaign nearly won Bihar — RJD became single-largest party with 75/243 seats." }
    ],
    controversies: [
      { year: "1996", item: "Fodder Scam — ₹950 crore embezzlement from animal husbandry. Lalu convicted in 2017, sentenced to 14 years." },
      { year: "1990-2005", item: "'Jungle Raj' — Bihar became India's most lawless state. Kidnapping industry, zero development, roads destroyed." },
      { year: "Various", item: "Dynasty politics — wife Rabri Devi made CM as proxy, sons Tejashwi and Tej Pratap given tickets." }
    ],
    electionData: [
      { year: 1999, seats: 7 }, { year: 2004, seats: 24 }, { year: 2009, seats: 4 }, { year: 2014, seats: 4 },
      { year: 2019, seats: 0 }, { year: 2024, seats: 4 }
    ]
  },
  {
    id: "ljp", name: "Lok Janshakti Party (Ram Vilas)", shortName: "LJP(RV)", symbol: "🏠", color: "#0000CD", founded: 2000,
    ideology: "Centre", type: "State", founder: "Ram Vilas Paswan", currentPresident: "Chirag Paswan",
    alliance: "NDA", activeStates: ["Bihar"],
    ideologyDetails: "Dalit empowerment (Paswan community), social justice with Hindutva alignment. Key NDA micro-ally in Bihar representing Scheduled Caste interests.",
    about: "Founded by Ram Vilas Paswan, a Dalit icon who held the record for largest victory margin in Indian elections (4.24 lakh votes, 1977). After his death in 2020, son Chirag Paswan fought uncle Pashupati Paras for party control. Chirag won the political battle, becoming Union Minister after LJP(RV) won all 5 seats in 2024.",
    achievements: [
      { year: "2024", item: "Chirag won all 5 seats contested — 100% strike rate. Became youngest Union Cabinet Minister from Bihar." },
      { year: "Various", item: "Ram Vilas Paswan championed SC/ST rights for decades as Union Minister in multiple governments." }
    ],
    controversies: [
      { year: "2020-21", item: "Family feud — uncle Pashupati Paras split the party. ECI recognized Paras faction initially, later reversed." }
    ],
    electionData: [{ year: 2004, seats: 4 }, { year: 2009, seats: 0 }, { year: 2014, seats: 6 }, { year: 2019, seats: 6 }, { year: 2024, seats: 5 }]
  },
  {
    id: "sad", name: "Shiromani Akali Dal", shortName: "SAD", symbol: "⚖️", color: "#003399", founded: 1920,
    ideology: "Centre-Right", type: "State", founder: "Founded by Sikh leaders", currentPresident: "Sukhbir Singh Badal",
    alliance: "None (former NDA)", activeStates: ["Punjab"],
    ideologyDetails: "Sikh religious politics, Punjabi regionalism, agrarian focus, Panthic (Sikh community) interests. India's oldest regional party (est. 1920). Built on Gurdwara Reform Movement.",
    about: "India's oldest regional party, representing Sikh political interests for over 100 years. The Akali Dal played a key role in Punjab's politics — from the Gurdwara Reform Movement to the Punjabi Suba movement to the dark years of militancy. The Badal family (Parkash Singh Badal and son Sukhbir) dominated the party. Left NDA in 2020 over farm laws. Decimated in 2022 Punjab elections (3/117 seats). Currently facing an existential crisis.",
    achievements: [
      { year: "1920-66", item: "Gurdwara Reform Movement, Punjabi Suba movement — created Punjab as a Punjabi-speaking state." },
      { year: "1997-2017", item: "Governed Punjab in SAD-BJP alliance. Badal known as 'Fauladi Fakeer' for political resilience." }
    ],
    controversies: [
      { year: "2015", item: "Sacrilege of Guru Granth Sahib incidents and police firing at Behbal Kalan devastated SAD's Sikh voter base." },
      { year: "2012-17", item: "Drug crisis — Punjab's drug epidemic worsened during SAD-BJP rule. Major election issue." }
    ],
    electionData: [{ year: 1996, seats: 8 }, { year: 1999, seats: 2 }, { year: 2004, seats: 8 }, { year: 2009, seats: 4 }, { year: 2014, seats: 4 }, { year: 2019, seats: 2 }, { year: 2024, seats: 1 }]
  },
  {
    id: "inld", name: "Indian National Lok Dal", shortName: "INLD", symbol: "📜", color: "#228B22", founded: 1999,
    ideology: "Centre", type: "State", founder: "Om Prakash Chautala", currentPresident: "Om Prakash Chautala",
    alliance: "None", activeStates: ["Haryana"],
    ideologyDetails: "Jat community politics, agrarian issues, Haryana regionalism. Legacy of Chaudhary Devi Lal.",
    about: "Haryana-based party with strong Jat support. Founded by Om Prakash Chautala, grandson of former Deputy PM Devi Lal. Split in 2018 when grandson Dushyant Chautala formed JJP. Chautala convicted in teacher recruitment scam (2013). Party has been marginalized since.",
    achievements: [{ year: "1999-2005", item: "Chautala government — rural road network, farmer welfare in Haryana." }],
    controversies: [{ year: "2013", item: "Om Prakash Chautala convicted — sentenced to 10 years for corruption in teacher recruitments." }],
    electionData: [{ year: 1999, seats: 5 }, { year: 2004, seats: 0 }, { year: 2009, seats: 4 }, { year: 2014, seats: 2 }, { year: 2019, seats: 0 }, { year: 2024, seats: 0 }]
  },
  {
    id: "jjp", name: "Jannayak Janta Party", shortName: "JJP", symbol: "🔑", color: "#4169E1", founded: 2018,
    ideology: "Centre", type: "State", founder: "Dushyant Chautala", currentPresident: "Dushyant Chautala",
    alliance: "None", activeStates: ["Haryana"],
    ideologyDetails: "Jat community, farmer rights, youth empowerment. Split from INLD.",
    about: "Formed after split from INLD. Dushyant became Deputy CM of Haryana in BJP-JJP coalition (2019-24). Alliance broke before 2024 elections. Party marginalized after BJP won Haryana alone.",
    achievements: [{ year: "2019-24", item: "Dushyant as Haryana Dy CM — MSP purchases, canal projects." }],
    controversies: [{ year: "2024", item: "Dumped by BJP. Failed to win any seats." }],
    electionData: [{ year: 2019, seats: 0 }, { year: 2024, seats: 0 }]
  },
  {
    id: "apnadal", name: "Apna Dal (Sonelal)", shortName: "AD(S)", symbol: "🏠", color: "#FF69B4", founded: 1995,
    ideology: "Centre-Right", type: "State", founder: "Sonelal Patel", currentPresident: "Anupriya Patel",
    alliance: "NDA", activeStates: ["Uttar Pradesh"],
    ideologyDetails: "Kurmi OBC community rights. Key NDA micro-ally in UP.",
    about: "Small UP party representing Kurmi OBC community. Anupriya Patel is Union Minister. Key NDA ally for Kurmi votes in eastern UP.",
    achievements: [{ year: "2014-Present", item: "Anupriya Patel served as Union Minister — represented OBC interests in government." }],
    controversies: [{ year: "Various", item: "Criticized as BJP's token ally with minimal independent influence." }],
    electionData: [{ year: 2014, seats: 2 }, { year: 2019, seats: 2 }, { year: 2024, seats: 1 }]
  },
  {
    id: "rlp", name: "Rashtriya Loktantrik Party", shortName: "RLP", symbol: "🔔", color: "#FF8C00", founded: 2018,
    ideology: "Centre", type: "State", founder: "Hanuman Beniwal", currentPresident: "Hanuman Beniwal",
    alliance: "None", activeStates: ["Rajasthan"],
    ideologyDetails: "Jat community politics, Rajasthan regionalism, farmer rights.",
    about: "Rajasthan-based party founded by Hanuman Beniwal representing Jat community interests. Won 1 LS seat in 2019. Briefly allied with NDA, then left. Has limited but focused voter base in Nagaur region.",
    achievements: [{ year: "2019", item: "Won Nagaur LS seat in debut election." }],
    controversies: [{ year: "Various", item: "Frequent alliance switches between NDA and opposition." }],
    electionData: [{ year: 2019, seats: 1 }, { year: 2024, seats: 0 }]
  },
  {
    id: "sbsp", name: "Suheldev Bharatiya Samaj Party", shortName: "SBSP", symbol: "🐝", color: "#DAA520", founded: 2002,
    ideology: "Centre", type: "State", founder: "Om Prakash Rajbhar", currentPresident: "Om Prakash Rajbhar",
    alliance: "NDA", activeStates: ["Uttar Pradesh"],
    ideologyDetails: "Rajbhar OBC community empowerment, social justice, backward class representation.",
    about: "UP-based party representing Rajbhar and other extremely backward castes. OP Rajbhar has been a minister in both BJP and SP governments. Switches alliances frequently.",
    achievements: [{ year: "Various", item: "Gave political voice to EBC (Extremely Backward Classes) in eastern UP." }],
    controversies: [{ year: "Various", item: "Alliance switches — has been with BJP, SP, and BSP at different times." }],
    electionData: [{ year: 2019, seats: 0 }, { year: 2024, seats: 1 }]
  },
  {
    id: "ham", name: "Hindustani Awam Morcha", shortName: "HAM", symbol: "🔔", color: "#006400", founded: 2015,
    ideology: "Centre", type: "State", founder: "Jitan Ram Manjhi", currentPresident: "Jitan Ram Manjhi",
    alliance: "NDA", activeStates: ["Bihar"],
    ideologyDetails: "Musahar/Mahadalit community empowerment, social justice.",
    about: "Founded by Jitan Ram Manjhi, Bihar's first Musahar (Mahadalit) CM. Manjhi briefly served as CM (2014-15) when Nitish Kumar resigned, but was removed when Nitish returned. Now NDA ally in Bihar. Manjhi became Union Minister in 2024.",
    achievements: [{ year: "2014", item: "Manjhi became first Musahar CM — symbolic victory for India's most marginalized community." }],
    controversies: [{ year: "2015", item: "Removed as CM by Nitish Kumar — Manjhi alleged upper-caste conspiracy against Dalit leader." }],
    electionData: [{ year: 2019, seats: 1 }, { year: 2024, seats: 1 }]
  },
  {
    id: "nc", name: "Jammu & Kashmir National Conference", shortName: "JKNC", symbol: "🌿", color: "#C41E3A", founded: 1932,
    ideology: "Centre", type: "State", founder: "Sheikh Abdullah", currentPresident: "Farooq Abdullah",
    alliance: "INDIA Alliance", activeStates: ["Jammu & Kashmir"],
    ideologyDetails: "Kashmiri autonomy, secularism, regional self-governance, restoration of statehood. Seeks restoration of special status within Indian constitutional framework.",
    about: "Kashmir's oldest party. Sheikh Abdullah ('Sher-e-Kashmir') founded it. Abdullah family has dominated J&K politics — Farooq Abdullah and Omar Abdullah have both been CMs. Won first J&K UT elections after Article 370 abrogation in 2024. Omar became CM again, demanding restoration of statehood.",
    achievements: [
      { year: "1947-53", item: "Sheikh Abdullah led J&K's accession to India. Built democratic institutions in the state." },
      { year: "2024", item: "Omar Abdullah became first CM of J&K UT — won post-Art 370 elections, demanding statehood restoration." }
    ],
    controversies: [{ year: "Various", item: "Dynasty politics across 3 generations. Accused of failing to prevent militancy in 1990s." }],
    electionData: [{ year: 1996, seats: 2 }, { year: 1999, seats: 4 }, { year: 2004, seats: 2 }, { year: 2009, seats: 3 }, { year: 2014, seats: 3 }, { year: 2019, seats: 3 }, { year: 2024, seats: 2 }]
  },
  {
    id: "pdp", name: "Peoples Democratic Party", shortName: "PDP", symbol: "✏️", color: "#006400", founded: 1999,
    ideology: "Centre", type: "State", founder: "Mufti Mohammad Sayeed", currentPresident: "Mehbooba Mufti",
    alliance: "None", activeStates: ["Jammu & Kashmir"],
    ideologyDetails: "Kashmiri self-rule, dialogue, soft separatism. Alternative to NC in Valley politics.",
    about: "Founded as alternative to NC. Mufti Sayeed's 'healing touch' policy reduced militancy. Mehbooba Mufti became J&K's first woman CM in PDP-BJP coalition (2015-18) — an unlikely alliance that collapsed. Party has declined post-Article 370.",
    achievements: [{ year: "2002-05", item: "Mufti Sayeed's healing touch — reduced militancy, opened dialogue channels." }],
    controversies: [{ year: "2015-18", item: "PDP-BJP alliance deeply controversial — seen as contradictory. Collapsed in 2018." }],
    electionData: [{ year: 2004, seats: 1 }, { year: 2009, seats: 0 }, { year: 2014, seats: 3 }, { year: 2019, seats: 0 }, { year: 2024, seats: 0 }]
  }
];
