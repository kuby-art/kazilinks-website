/* ================================================================
   KAZILINKS: RECENT JOBS & SCHOLARSHIPS
   ----------------------------------------------------------------
   Hii ndiyo faili pekee ya kubadilisha kila siku.
   - Ongeza tangazo jipya JUU ya orodha (nakili tangazo moja, kisha
     badilisha maandishi yake).
   - Tangazo ambalo deadline yake imepita linajificha lenyewe.
   - Kila tangazo lina sehemu hizi:
       title     Jina la nafasi
       org       Mwajiri au taasisi
       location  Mahali, mf. "Dar es Salaam" au "Germany"
       type      "job"  | "abroad" | "scholarship" | "internship"
       posted    Tarehe lilipotangazwa, "YYYY-MM-DD"
       deadline  Mwisho wa kutuma maombi, "YYYY-MM-DD"
       link      Link ya tangazo rasmi (acha "" kama haipo)
       sample    true = huu ni mfano tu (unaonyesha alama "Sample")

       sector    Sekta (moja au zaidi), kutoka orodha hii TU:
                 "health" Afya          "banking" Benki na fedha
                 "education" Elimu      "ngo" NGO na mashirika
                 "ict" ICT na tech      "sales" Mauzo na huduma kwa wateja
                 "media" Masoko, media na PR
                 "engineering" Uhandisi na ujenzi
                 "hospitality" Hoteli na utalii
                 "agriculture" Kilimo   "admin" Utawala, HR na ofisi
                 "logistics" Usafirishaji na manunuzi
                 "mining" Madini, mafuta na nishati
                 "legal" Sheria         "other" Nyinginezo
                 Mfano: sector: "health"  au  sector: ["banking", "ict"]
                 (Kazi zenye gov: true zinaonekana pia chini ya "Serikali".)

     Sehemu za hiari (zinaonekana ukibonyeza "Details"):
       field         Fani, mf. "Accounting", "ICT", "Health"
       summary       Sentensi 1-2: kazi inahusu nini
       requirements  Orodha ya sifa, mf. ["Degree in ...", "2 years ..."]
       howToApply    Jinsi ya kuomba, mf. "Email CV to ... before ..."
       gov           true = kazi ya serikali au halmashauri (alama "GOV")
       featured      true = tangazo la kulipiwa na mwajiri, linakaa juu
       logo          Njia ya picha ya nembo, mf. "assets/logos/nbc.png"
                     (bila logo, herufi ya kwanza ya mwajiri inaonyeshwa)

   Matangazo ya mfano yameondolewa (9 Dec 2026). Haya ni matangazo halisi.
   Futa tangazo likishapita deadline, au liache: linajificha lenyewe.
   ================================================================ */

window.KAZI_JOBS = [
  {
    title: "Reconciliation Officer",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-16",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    howToApply: "Apply through the link in KCB Bank Tanzania's official Instagram bio before 16 December 2026."
  },
  {
    title: "Transaction Monitoring and Dispute Management Executive",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-16",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    howToApply: "Apply through the link in KCB Bank Tanzania's official Instagram bio before 16 December 2026."
  },
  {
    title: "DFS Support Manager, Digital Products & IMT",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-16",
    link: "",
    field: "Digital Banking",
    sector: ["banking", "ict"],
    howToApply: "Apply through the link in KCB Bank Tanzania's official Instagram bio before 16 December 2026."
  },
  {
    title: "Assistant Manager, Treasury FX Trader",
    org: "Diamond Trust Bank (DTB)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-12",
    link: "https://www.diamondtrust.co.tz",
    field: "Treasury & Finance",
    sector: "banking",
    summary: "Trade FX spot, forwards and derivatives in the interbank market, manage FX risk and grow the desk's income.",
    requirements: [
      "Bachelor's degree in Economics, Commerce, Banking and Finance or a related field",
      "ACI Dealing Certificate",
      "At least 4 years as a senior dealer in foreign exchange or money markets"
    ],
    howToApply: "Email your application letter and CV to recruitment2026@diamondtrust.co.tz before 12 December 2026."
  },
  {
    title: "Treasury FI & MM Dealer",
    org: "Diamond Trust Bank (DTB)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-12",
    link: "https://www.diamondtrust.co.tz",
    field: "Treasury & Finance",
    sector: "banking",
    summary: "Manage the bank's money market, fixed income and liquidity: daily cash flows, funding and investments.",
    requirements: [
      "Bachelor's degree in Economics, Commerce, Banking and Finance or a related field",
      "ACI Dealing Certificate",
      "1 to 3 years' experience in treasury, FX trading or money markets",
      "Good computer skills"
    ],
    howToApply: "Email your application letter and CV to recruitment2026@diamondtrust.co.tz before 12 December 2026."
  },
  {
    title: "WASH Finance Project Manager",
    org: "VisionFund Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-18",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational",
    field: "Project Management",
    sector: ["ngo", "banking"],
    summary: "Lead VisionFund Tanzania's water, sanitation and hygiene (WASH) finance project.",
    howToApply: "Apply online on the World Vision careers site (search for the WASH Finance Project Manager role) before 18 December 2026."
  },
  {
    title: "Sales Attendant",
    org: "AS Recruit (for a glass products company)",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-12",
    link: "",
    field: "Sales",
    sector: "sales",
    requirements: [
      "Experience in retail sales and customer service",
      "Able to explain glass products and prepare quotations"
    ],
    howToApply: "Send your CV to hr@asrecruit.co.tz before 12 December 2026."
  },
  {
    title: "Marketing Manager",
    org: "AS Recruit (for a glass products company)",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-12",
    link: "",
    field: "Sales & Marketing",
    sector: ["sales", "media"],
    requirements: [
      "Experience planning campaigns and developing business accounts",
      "Knowledge of glass or building materials is an advantage"
    ],
    howToApply: "Send your CV to hr@asrecruit.co.tz before 12 December 2026."
  },
  {
    title: "Digital Content Officer",
    org: "DCB Commercial Bank",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-21",
    link: "https://www.dcb.co.tz/careers",
    field: "Marketing & Communications",
    sector: ["banking", "media"],
    summary: "Create and manage the bank's digital content across social media and online channels.",
    howToApply: "Email a detailed CV, copies of academic certificates and three referees with contacts to recruitment@dcb.co.tz. Write reference DCB/M/DCO-12/2026 in the email subject."
  },
  {
    title: "Public Relations & Corporate Affairs Officer",
    org: "Amacha Credit",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-18",
    link: "https://www.amachacredit.co.tz/career",
    field: "Public Relations",
    sector: ["banking", "media"],
    summary: "Coordinate the company's public relations, corporate communication, stakeholder relations and events, based at head office.",
    requirements: [
      "Diploma or Bachelor's degree in Public Relations, Communication, Journalism, Marketing, Business Administration or a related field",
      "At least 3 years' experience in public relations, corporate affairs or corporate communication",
      "Experience planning and running communication or PR projects",
      "Excellent written, spoken and presentation skills",
      "Shortlisted candidates will present projects they have worked on"
    ],
    howToApply: "Fill the application form at amachacredit.co.tz/career and send certified copies of your academic certificates to hr@amachagroup.com. Only shortlisted candidates will be contacted."
  },
  {
    title: "Relationship Manager, Trade Finance",
    org: "DCB Commercial Bank",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-15",
    link: "https://www.dcb.co.tz/careers",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Manage trade finance customers and products such as letters of credit.",
    howToApply: "Email a detailed CV, copies of academic certificates and three referees with contacts to recruitment@dcb.co.tz. Write reference DCB/RB/RMTF-12/2026 in the email subject."
  },
  {
    title: "Relationship Manager, Business Banking",
    org: "DCB Commercial Bank",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-15",
    link: "https://www.dcb.co.tz/careers",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Grow and look after a portfolio of business banking customers.",
    howToApply: "Email a detailed CV, copies of academic certificates and three referees with contacts to recruitment@dcb.co.tz. Write reference DCB/RB/RM-12/2026 in the email subject."
  },
  {
    title: "Customer Service Supervisor",
    org: "DCB Commercial Bank",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-15",
    link: "https://www.dcb.co.tz/careers",
    field: "Customer Service",
    sector: ["banking", "sales"],
    summary: "Supervise the customer service team and make sure customers are served well.",
    howToApply: "Email a detailed CV, copies of academic certificates and three referees with contacts to recruitment@dcb.co.tz. Write reference DCB/RB/CSS-12/2026 in the email subject."
  }
];
