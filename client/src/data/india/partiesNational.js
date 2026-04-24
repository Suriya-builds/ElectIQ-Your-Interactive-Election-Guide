export const nationalParties = [
  {
    id: "inc", name: "Indian National Congress", shortName: "INC / Congress", symbol: "🖐️", color: "#138808", founded: 1885,
    ideology: "Centre-Left", type: "National", founder: "A.O. Hume", currentPresident: "Mallikarjun Kharge",
    alliance: "INDIA Alliance", activeStates: ["All India", "Karnataka", "Himachal Pradesh", "Telangana"],
    ideologyDetails: "The Indian National Congress follows a centre-left ideology rooted in social democracy, secularism, and welfare-state economics. The party's ideological foundation was laid by Jawaharlal Nehru, who championed democratic socialism, non-alignment in foreign policy, and a mixed economy with strong public sector presence. The party advocates for inclusive growth, minority rights protection under the constitutional framework, federalism with strong states, progressive taxation, and social justice through affirmative action. Over decades the party has shifted from Nehruvian socialism toward economic liberalism post-1991, embracing globalization while maintaining its commitment to welfare programs like NREGA and food security. The Congress positions itself as the guardian of India's secular constitution, opposing religious nationalism while promoting pluralism. Its economic vision blends market reforms with government intervention to reduce inequality. The party's 'Nyay' platform in 2019 proposed universal basic income, reflecting its continued welfare-oriented approach.",
    about: "India's oldest political party, founded in 1885 during British rule. The Congress led India's independence movement under Mahatma Gandhi, Jawaharlal Nehru, and Sardar Patel. Post-independence, it dominated Indian politics almost unchallenged for three decades under Nehru (1947-64) and Indira Gandhi (1966-77, 1980-84). The party created India's democratic institutions, built IITs, IIMs, AIIMS, established ISRO, and laid the foundation for India's industrial base through Five Year Plans.\n\nThe Nehru-Gandhi family has led the party for most of its post-independence history — Nehru, Indira, Rajiv, Sonia, and now Rahul Gandhi as Leader of Opposition. This dynastic leadership is both the party's greatest strength (brand recognition, loyalty) and its most criticized weakness. The party governed India for 54 of 77 years but has seen dramatic decline since 2014, winning just 44 seats (its worst ever) before recovering to 99 in 2024.\n\nThe Congress built modern India's economic and institutional framework — from the Planning Commission to nationalized banks, from the Green Revolution to nuclear capability. Under Manmohan Singh (2004-14), the UPA government passed landmark legislation including RTI, NREGA, Food Security Act, and Right to Education. However, corruption scandals (2G, Coalgate, CWG) in UPA-2 severely damaged the party's credibility and paved the way for BJP's rise.\n\nToday, Congress is the principal opposition party, leading the INDIA Alliance. Under Rahul Gandhi's 'Bharat Jodo Yatra' campaigns, the party has attempted reinvention, focusing on unemployment, inflation, and constitutional protection. The party faces existential challenges — organizational weakness, state-level leadership vacuum, and competition from regional parties for the anti-BJP space.",
    achievements: [
      { year: "1947", item: "Led India to independence. Nehru became first PM, established democratic institutions, judiciary independence, and parliamentary system." },
      { year: "1950s-60s", item: "Built IITs, IIMs, AIIMS, ISRO, DRDO, BARC. Launched Five Year Plans. Green Revolution made India food self-sufficient." },
      { year: "1971", item: "Indira Gandhi's leadership in 1971 war — created Bangladesh. Widely considered India's greatest military victory." },
      { year: "1974", item: "Pokhran-I nuclear test (Smiling Buddha) — India became the world's 6th nuclear power under Indira Gandhi." },
      { year: "1991", item: "Narasimha Rao and Manmohan Singh launched economic liberalization — dismantled License Raj, opened India to global markets, GDP growth surged." },
      { year: "2005", item: "RTI Act — revolutionized government transparency. NREGA — guaranteed 100 days of rural employment, lifted millions from poverty." },
      { year: "2009", item: "Aadhaar biometric ID initiated — became world's largest identity program serving 1.3 billion people." },
      { year: "2013", item: "Food Security Act — guaranteed subsidized food grains to 820 million Indians (67% of population)." },
      { year: "2024", item: "Recovered from 44 seats (2014) to 99 seats. Rahul Gandhi became Leader of Opposition — first in a decade." }
    ],
    controversies: [
      { year: "1975-77", item: "The Emergency — Indira Gandhi suspended fundamental rights, jailed opposition leaders including JP Narayan and Vajpayee, censored press, and authorized forced sterilizations. The darkest chapter in Indian democracy." },
      { year: "1984", item: "Anti-Sikh riots after Indira Gandhi's assassination — over 3,000 Sikhs killed in Delhi. Senior Congress leaders Sajjan Kumar and HKL Bhagat implicated. Sajjan Kumar convicted in 2018 (34 years later)." },
      { year: "1984", item: "Bhopal Gas Tragedy — Union Carbide disaster killed 15,000+. Rajiv Gandhi's government criticized for allowing chairman Warren Anderson to leave India." },
      { year: "1987", item: "Bofors Scandal — allegations of kickbacks in Swedish howitzer gun deal. Damaged Rajiv Gandhi's 'Mr. Clean' image." },
      { year: "1992", item: "Babri Masjid demolition under PM Narasimha Rao — critics say Centre deliberately failed to act despite intelligence warnings." },
      { year: "2008-12", item: "2G Spectrum (₹1.76 lakh crore estimated loss), Coalgate (₹1.86 lakh crore), Commonwealth Games corruption — multiple mega-scams defined UPA-2." },
      { year: "2013", item: "National Herald case — Sonia and Rahul Gandhi accused of misappropriating party newspaper assets. Case ongoing." }
    ],
    electionData: [
      { year: 1951, seats: 364 }, { year: 1957, seats: 371 }, { year: 1962, seats: 361 }, { year: 1967, seats: 283 },
      { year: 1971, seats: 352 }, { year: 1977, seats: 154 }, { year: 1980, seats: 353 }, { year: 1984, seats: 404 },
      { year: 1989, seats: 197 }, { year: 1991, seats: 244 }, { year: 1996, seats: 140 }, { year: 1998, seats: 141 },
      { year: 1999, seats: 114 }, { year: 2004, seats: 145 }, { year: 2009, seats: 206 }, { year: 2014, seats: 44 },
      { year: 2019, seats: 52 }, { year: 2024, seats: 99 }
    ]
  },
  {
    id: "bjp", name: "Bharatiya Janata Party", shortName: "BJP", symbol: "🪷", color: "#FF6600", founded: 1980,
    ideology: "Right", type: "National", founder: "Atal Bihari Vajpayee and L.K. Advani", currentPresident: "J.P. Nadda",
    alliance: "NDA", activeStates: ["All India", "UP", "MP", "Gujarat", "Rajasthan", "Karnataka", "Maharashtra", "Assam"],
    ideologyDetails: "The BJP's ideology is rooted in Hindutva (cultural nationalism) as articulated by V.D. Savarkar and the RSS (Rashtriya Swayamsevak Sangh), its ideological parent organization. The party advocates for a uniform civil code, abrogation of Article 370 (achieved in 2019), construction of Ram Temple at Ayodhya (achieved in 2024), and 'One Nation One Election'. Economically, the BJP has evolved from swadeshi (protectionist) economics under Vajpayee-era to aggressive economic nationalism under Modi — combining free-market reforms (GST, Make in India, PLI schemes) with massive welfare delivery (Jan Dhan, PM-KISAN, Ujjwala). The party promotes a strong centralized government, muscular national security posture (surgical strikes, Balakot), and positions India as a global power (Vishwaguru). On social issues, the BJP supports traditional values while pursuing technological modernization. The party's 'Sabka Saath Sabka Vikas' slogan emphasizes inclusive development, though critics accuse it of majoritarian politics. The RSS-BJP ecosystem includes student wing ABVP, labor wing BMS, farmer wing BKS, and religious wing VHP.",
    about: "India's current ruling party and the world's largest political party by membership (180 million+). The BJP emerged from the Jana Sangh (founded 1951 by Syama Prasad Mookerjee) and was formally established in 1980 by Atal Bihari Vajpayee and L.K. Advani. The party's dramatic rise from just 2 Lok Sabha seats in 1984 to 303 in 2019 is one of the most remarkable political ascents in democratic history.\n\nThe BJP's first breakthrough came through the Ram Janmabhoomi movement in the late 1980s-90s, led by L.K. Advani's Rath Yatra. Vajpayee became PM briefly in 1996 (13 days), then led the NDA government from 1998-2004, conducting nuclear tests (Pokhran-II), initiating the Golden Quadrilateral highway project, and managing the Kargil War. Vajpayee is remembered as a consensus-building, poetic statesman.\n\nThe Modi era (2014-present) transformed the BJP into a dominant-party system. Narendra Modi, as Gujarat CM for 13 years, built a development-oriented brand before sweeping to power nationally. His government has been defined by big-ticket reforms — demonetization, GST, Article 370 abrogation, Ram Temple, triple talaq ban — alongside massive welfare delivery reaching 800 million people through free rations, gas connections, housing, and toilets.\n\nThe BJP's organizational strength, powered by RSS cadre and a sophisticated IT/social media cell, makes it India's best-organized party. However, critics accuse it of undermining institutional independence, targeting minorities, and using central agencies against opposition leaders. The 2024 election saw the BJP lose its standalone majority for the first time since 2014, winning 240 seats and depending on allies.",
    achievements: [
      { year: "1998", item: "Pokhran-II nuclear tests under Vajpayee — India declared nuclear weapons state. Conducted despite US sanctions pressure." },
      { year: "1999", item: "Kargil War victory — Vajpayee rallied nation. Also launched Golden Quadrilateral (5,846 km highway connecting 4 metros)." },
      { year: "2014-24", item: "Jan Dhan Yojana — 500 million+ bank accounts opened. DBT (Direct Benefit Transfer) saved ₹2.7 lakh crore by eliminating middlemen." },
      { year: "2016", item: "Swachh Bharat — 110 million toilets built. Open defecation reduced from 550 million to near-zero in rural areas." },
      { year: "2017", item: "GST — India's biggest tax reform, unifying 17 taxes into one. 'One Nation One Tax' simplified business across states." },
      { year: "2019", item: "Article 370 abrogation — removed special status of J&K. Ram Temple construction began after Supreme Court verdict." },
      { year: "2020-24", item: "PM Awas Yojana (30M+ houses), Ujjwala (100M free LPG connections), PM-KISAN (₹6000/year to 110M farmers)." },
      { year: "2023", item: "UPI revolution — India processes more real-time digital payments than USA, UK, Germany, France combined. Chandrayaan-3 landed on Moon's south pole." },
      { year: "2024", item: "Ram Mandir inaugurated in Ayodhya — fulfilled core BJP promise after 30-year movement." }
    ],
    controversies: [
      { year: "1992", item: "Babri Masjid demolition — BJP leaders Advani, Joshi, Uma Bharti present at Ayodhya rally that preceded demolition of 16th century mosque." },
      { year: "2002", item: "Gujarat riots — 1,000+ killed in communal violence. Modi was CM. Supreme Court SIT gave clean chit but critics dispute adequacy of investigation." },
      { year: "2016", item: "Demonetization — sudden ban on ₹500/₹1000 notes. RBI data showed 99.3% returned — questioning the purpose. Over 100 deaths reported in queue-related incidents." },
      { year: "2019", item: "Electoral Bonds — anonymous political donations scheme. Supreme Court struck it down as unconstitutional in 2024. BJP received 55% of total bonds." },
      { year: "2020-21", item: "Farm Laws — three laws passed without adequate consultation caused India's largest protest. 700+ farmers died during year-long agitation. Laws repealed." },
      { year: "2021", item: "Pegasus spyware — allegations of government surveillance of journalists, opposition leaders, judges using Israeli spyware." },
      { year: "2024", item: "Opposition accuses BJP of using ED, CBI, IT against opposition leaders — multiple CMs and leaders arrested before elections." }
    ],
    electionData: [
      { year: 1984, seats: 2 }, { year: 1989, seats: 85 }, { year: 1991, seats: 120 }, { year: 1996, seats: 161 },
      { year: 1998, seats: 182 }, { year: 1999, seats: 182 }, { year: 2004, seats: 138 }, { year: 2009, seats: 116 },
      { year: 2014, seats: 282 }, { year: 2019, seats: 303 }, { year: 2024, seats: 240 }
    ]
  },
  {
    id: "aap", name: "Aam Aadmi Party", shortName: "AAP", symbol: "🧹", color: "#00B2E3", founded: 2012,
    ideology: "Centre-Left", type: "National", founder: "Arvind Kejriwal", currentPresident: "Arvind Kejriwal",
    alliance: "INDIA Alliance", activeStates: ["Delhi", "Punjab"],
    ideologyDetails: "AAP's ideology centers on anti-corruption, radical transparency, participatory democracy (mohalla sabhas), and universal free public services. The party emerged from the Anna Hazare anti-corruption movement demanding a Jan Lokpal Bill. AAP champions the 'Delhi Model' — free electricity up to 200 units, free water up to 20,000 liters, world-class government schools, mohalla clinics, and free bus rides for women. Economically progressive with focus on government service delivery rather than privatization.",
    about: "Born from the 2011 India Against Corruption movement led by Anna Hazare and Arvind Kejriwal. AAP stunned Indian politics by forming government in Delhi within a year of its founding. The party's 2015 Delhi victory (67/70 seats) was historic. Known for transforming Delhi's government schools, building 500+ mohalla clinics, and providing free electricity/water.\n\nExpanded to Punjab in 2022, winning 92/117 seats under Bhagwant Mann. However, the party faces serious legal challenges — Kejriwal, Manish Sisodia, and Sanjay Singh were arrested by ED over the Delhi liquor policy case. Kejriwal became the first sitting CM to be arrested. Recognized as national party in 2023.",
    achievements: [
      { year: "2015-25", item: "Delhi government schools transformation — new buildings, teacher training, happiness curriculum. Results improved dramatically." },
      { year: "2015-Present", item: "500+ Mohalla Clinics — free neighborhood healthcare for 5 million+ Delhi residents annually." },
      { year: "2020", item: "Free electricity up to 200 units, free water up to 20KL — benefiting millions of Delhi households." },
      { year: "2022", item: "Won Punjab with 92/117 seats. Bhagwant Mann became CM. Waived farmer debt, anti-corruption helpline." }
    ],
    controversies: [
      { year: "2023-24", item: "Delhi Excise Policy (liquor scam) — CBI/ED arrested Sisodia, Sanjay Singh, and Kejriwal himself over alleged corruption in liquor licensing." },
      { year: "2024", item: "Kejriwal arrested by ED — first sitting CM arrested. SC granted interim bail. Party alleges political vendetta." },
      { year: "Various", item: "Accused of 'freebie politics' — opposition says free services are fiscally unsustainable. Delhi's debt has risen significantly." }
    ],
    electionData: [{ year: 2014, seats: 4 }, { year: 2019, seats: 1 }, { year: 2024, seats: 3 }]
  },
  {
    id: "bsp", name: "Bahujan Samaj Party", shortName: "BSP", symbol: "🐘", color: "#1E88E5", founded: 1984,
    ideology: "Left", type: "National", founder: "Kanshi Ram", currentPresident: "Mayawati",
    alliance: "None", activeStates: ["Uttar Pradesh"],
    ideologyDetails: "BSP follows Ambedkarite ideology — championing Dalit rights, social justice, and Bahujan (SC/ST/OBC/minority) empowerment. Founded on the principle that India's oppressed majority (85%) must unite politically against upper-caste dominance. Advocates reservation expansion, land redistribution, and Buddhist-inspired social reform.",
    about: "Founded by Kanshi Ram on Dr. B.R. Ambedkar's ideology of Dalit empowerment. Mayawati became India's first Dalit woman Chief Minister of UP (4 times). In 2007, BSP won an outright majority in UP (206/403 seats) by building a Dalit-Brahmin alliance — a political masterstroke.\n\nHowever, BSP has dramatically declined since 2014 — winning zero LS seats in 2014 and 2024. Mayawati's refusal to build alliances, organizational stagnation, and BJP's successful OBC outreach have eroded BSP's base. Despite this, BSP gave 200 million Dalits unprecedented political representation and dignity.",
    achievements: [
      { year: "1993-2012", item: "Made Dalits a decisive political force in UP. Mayawati's 4 terms as CM gave Dalits administrative representation." },
      { year: "2007", item: "Won outright majority in UP with Dalit-Brahmin alliance — 206/403 seats. A political masterstroke studied worldwide." },
      { year: "Various", item: "Built Ambedkar memorial parks, promoted Dalit literature, and inspired Dalit political consciousness across India." }
    ],
    controversies: [
      { year: "Various", item: "Mayawati spent crores on Ambedkar/BSP memorial parks with her own statues — SC questioned the expenditure of public funds." },
      { year: "2008", item: "Taj Corridor case — CBI case against Mayawati for corruption. Case dropped but remains politically controversial." },
      { year: "2024", item: "Zero seats in 2024 LS elections. Accused of being BJP's 'B-team' by splitting anti-BJP votes." }
    ],
    electionData: [
      { year: 1991, seats: 3 }, { year: 1996, seats: 11 }, { year: 1999, seats: 14 }, { year: 2004, seats: 19 },
      { year: 2009, seats: 21 }, { year: 2014, seats: 0 }, { year: 2019, seats: 10 }, { year: 2024, seats: 0 }
    ]
  },
  {
    id: "cpim", name: "Communist Party of India (Marxist)", shortName: "CPI(M)", symbol: "⚒️", color: "#CC0000", founded: 1964,
    ideology: "Left", type: "National", founder: "E.M.S. Namboodiripad", currentPresident: "Sitaram Yechury (Gen Sec)",
    alliance: "INDIA Alliance", activeStates: ["Kerala", "West Bengal (historically)", "Tripura (historically)"],
    ideologyDetails: "CPI(M) follows Marxism-Leninism adapted to Indian conditions. Advocates public ownership of key industries, land reforms, workers' rights, secularism, and anti-imperialism. The 'Kerala Model' — high human development through public investment in health and education — is its governance showcase. Opposes privatization, supports strong labor laws, progressive taxation.",
    about: "India's dominant communist party. Split from CPI in 1964 over ideological differences (pro-Soviet vs pro-China). Governed West Bengal for 34 consecutive years (1977-2011) — the world's longest democratically elected communist government. Currently governs Kerala under Pinarayi Vijayan.\n\nThe CPI(M)'s Kerala governance is widely admired — 96%+ literacy, high life expectancy, low infant mortality, strong public health (handled COVID excellently). However, in West Bengal, 34 years of rule ended with accusations of political violence, industrial decline, and the Nandigram massacre (2007).",
    achievements: [
      { year: "1957", item: "First democratically elected communist government in the world — E.M.S. Namboodiripad in Kerala." },
      { year: "1977-2011", item: "34 years in West Bengal — land reforms (Operation Barga) gave rights to 1.5 million sharecroppers." },
      { year: "Kerala", item: "Kerala Model — 96%+ literacy, life expectancy comparable to developed nations, lowest infant mortality in India." },
      { year: "2020-21", item: "Kerala's COVID management praised globally — effective testing, treatment, and community engagement." }
    ],
    controversies: [
      { year: "1979", item: "Marichjhapi massacre — Bengali refugees killed in West Bengal. One of India's hidden political tragedies." },
      { year: "2007", item: "Nandigram — police firing killed 14 farmers protesting land acquisition for SEZ. Triggered TMC's rise and CPM's eventual fall." },
      { year: "2011-Present", item: "Political violence — CPM accused of systematic violence against opposition in both Kerala and West Bengal." }
    ],
    electionData: [
      { year: 1967, seats: 19 }, { year: 1971, seats: 25 }, { year: 1977, seats: 22 }, { year: 1980, seats: 37 },
      { year: 1984, seats: 22 }, { year: 1989, seats: 33 }, { year: 1991, seats: 35 }, { year: 1996, seats: 32 },
      { year: 1999, seats: 33 }, { year: 2004, seats: 43 }, { year: 2009, seats: 16 }, { year: 2014, seats: 9 },
      { year: 2019, seats: 3 }, { year: 2024, seats: 4 }
    ]
  },
  {
    id: "cpi", name: "Communist Party of India", shortName: "CPI", symbol: "🌾", color: "#FF0000", founded: 1925,
    ideology: "Left", type: "National", founder: "M.N. Roy and others", currentPresident: "D. Raja (Gen Sec)",
    alliance: "INDIA Alliance", activeStates: ["Kerala", "Tamil Nadu"],
    ideologyDetails: "India's oldest communist party. Follows Marxism, democratic socialism, secularism, workers' rights. More moderate than CPI(M). Part of Left Democratic Front in Kerala.",
    about: "Founded in 1925 in Kanpur — India's oldest communist party. The CPI was the parent party from which CPI(M) split in 1964 over the Sino-Soviet divide. Historically significant for organizing India's labor movement, peasant struggles, and Telangana armed struggle (1946-51). Now electorally marginal but remains part of Left coalitions in Kerala.",
    achievements: [
      { year: "1925-47", item: "Organized India's labor and peasant movements. Key role in Telangana armed struggle and Tebhaga movement." },
      { year: "1957", item: "Part of first communist government in Kerala — land reforms, education expansion." },
      { year: "Various", item: "Built India's trade union movement — AITUC is one of India's largest central trade unions." }
    ],
    controversies: [
      { year: "1962", item: "Supported China during India-China war — caused massive public backlash and led to CPI(M) split." }
    ],
    electionData: [
      { year: 1951, seats: 16 }, { year: 1957, seats: 27 }, { year: 1962, seats: 29 }, { year: 1967, seats: 23 },
      { year: 1980, seats: 11 }, { year: 1996, seats: 12 }, { year: 2004, seats: 10 }, { year: 2009, seats: 4 },
      { year: 2014, seats: 1 }, { year: 2019, seats: 2 }, { year: 2024, seats: 2 }
    ]
  },
  {
    id: "npp", name: "National People's Party", shortName: "NPP", symbol: "📖", color: "#FF4500", founded: 2013,
    ideology: "Centre-Right", type: "National", founder: "P.A. Sangma", currentPresident: "Conrad Sangma",
    alliance: "NDA", activeStates: ["Meghalaya", "Northeast"],
    ideologyDetails: "Northeast regionalism, tribal rights, development-focused governance. Only national party from Northeast India.",
    about: "The only recognized national party from Northeast India. Founded by late P.A. Sangma (former Lok Sabha Speaker). His son Conrad Sangma is CM of Meghalaya. Recognized as national party in 2019 after winning elections in multiple northeastern states.",
    achievements: [
      { year: "2018-Present", item: "Conrad Sangma's governance in Meghalaya — infrastructure development, education reforms, FOCUS Meghalaya initiative." }
    ],
    controversies: [
      { year: "Various", item: "Small electoral footprint outside Northeast despite national party status." }
    ],
    electionData: [{ year: 2014, seats: 1 }, { year: 2019, seats: 1 }, { year: 2024, seats: 1 }]
  }
];
