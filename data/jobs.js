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
   Kila kazi inapata ukurasa wake (files/kazi/...) kwa ajili ya Google. Ukibadilisha
   faili hili kwa mkono, endesha:  node "D:Kazi Links Websitezanajenga-kurasa.js"
   (au subiri: kagua.ps1 inafanya hivyo yenyewe kila saa na kupandisha online).
   ================================================================ */

window.KAZI_JOBS = [
  {
    title: "Digital & Creative Manager",
    org: "Main FM (Mainstream Group)",
    location: "Tanzania",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-12",
    link: "https://mainstreamgroup.co.tz/career/0V1PAePn5j",
    field: "Media & Digital Marketing",
    sector: ["media", "ict"],
    summary: "Lead the radio station's digital side: social media, graphics, video and online content, with the aim of growing the audience and earning revenue online.",
    requirements: [
      "Diploma or degree in graphic design, digital media, multimedia, communication, ICT or a related subject",
      "Work experience at a radio, TV or digital media house is an advantage",
      "Practical skills in design, video editing and running social media pages",
      "Understanding of digital marketing, SEO and online monetisation"
    ],
    howToApply: "Apply online on the Mainstream Group careers portal (use the link) and upload your CV as a PDF of no more than 2 MB before 12 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Manager",
    org: "NiLHA Microfinance Limited",
    location: "Tanzania",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-06",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Run the day-to-day work of a growing microfinance company that lends to women, youth and small businesses.",
    requirements: [
      "Diploma in business administration, marketing, banking and finance or accounting",
      "2 to 3 years of experience managing a microfinance institution"
    ],
    howToApply: "Email your application letter, updated CV and copies of academic certificates to director@nilhamicrofinance.co.tz (copy nasramrutu@gmail.com) before 6 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Loan Officer",
    org: "NiLHA Microfinance Limited",
    location: "Tanzania",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-06",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Give out and follow up small loans for a microfinance company serving women, youth and micro businesses.",
    requirements: [
      "Diploma or certificate in business administration, microfinance, accounting, banking or a related subject",
      "At least 1 year of relevant experience"
    ],
    howToApply: "Email your application letter, updated CV and copies of academic certificates to director@nilhamicrofinance.co.tz (copy nasramrutu@gmail.com) before 6 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accountant",
    org: "NiLHA Microfinance Limited",
    location: "Tanzania",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-06",
    link: "",
    field: "Accounting",
    sector: "banking",
    summary: "Keep the books and financial records of a growing microfinance company.",
    requirements: [
      "Diploma in accounting from a recognised institution",
      "At least 1 year of relevant experience"
    ],
    howToApply: "Email your application letter, updated CV and copies of academic certificates to director@nilhamicrofinance.co.tz (copy nasramrutu@gmail.com) before 6 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Daycare Teacher",
    org: "KwaBibi Kids' Care Grounds",
    location: "Mbeya",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-10",
    link: "",
    field: "Early Childhood Education",
    sector: "education",
    summary: "Care for and teach children aged 2 to 5 at a daycare in Mbeya city, running daily play and learning activities and keeping parents updated.",
    requirements: [
      "Certificate or diploma in early childhood education, or similar skills",
      "At least 1 year of experience working with young children",
      "Patience, love for children and good communication skills"
    ],
    howToApply: "Send your CV or call 0713 619 531, 0629 494 350 or 0734 043 042 before 10 January 2027. The daycare is at Shewa Relini Ivumwe, Mbeya city. Applying is free: never pay anyone for a job."
  },
  {
    title: "Chief Coordinator - CPA(T) Review Programme",
    org: "Golden Eagle Institute of Business and Technology (GEIBT)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-31",
    link: "",
    field: "Accounting / Education",
    sector: ["education", "banking"],
    summary: "Run the institute's CPA(T) review classes: guide students through NBAA registration and exams, manage tutors and timetables, and keep teaching quality high.",
    requirements: [
      "Bachelor's degree in Accounting, Finance or a related subject",
      "CPA(T) or an equivalent qualification recognised by NBAA",
      "At least 3 years of relevant work experience",
      "Good understanding of NBAA syllabuses and exam procedures",
      "Teaching or academic coordination experience is a plus"
    ],
    howToApply: "Email your application letter, CV and copies of academic and professional certificates to recruitment@goldeneagle.ac.tz with the subject \"Chief Coordinator - CPA Review\" before 31 January 2027. Phone: +255 756 145 576. Applying is free: never pay anyone for a job."
  },
  {
    title: "Site Engineer",
    org: "Nilric General Traders",
    location: "Dar es Salaam",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-07",
    link: "",
    field: "ICT & Telecommunications Engineering",
    sector: ["engineering", "ict"],
    summary: "Work on site as an engineer for a Dar es Salaam company, in a role open to fresh graduates in ICT, electronics or telecoms.",
    requirements: [
      "BSc in ICT, Electronics, Telecommunication Engineering or similar",
      "GPA of 3.0 or higher",
      "At least a B in Basic Mathematics (CSEE) and a C in ACSEE",
      "Good computer, communication and problem-solving skills",
      "Fresh graduates are welcome"
    ],
    howToApply: "Combine your application letter, CV, academic certificates and transcripts, CSEE and ACSEE certificates and National ID into one PDF and email it to recruitment@nilric.co.tz by 7 January 2027. Office: Samora Road, Plot No. 163/129, Dar es Salaam. Applying is free: never pay anyone for a job."
  },
  {
    title: "Regional Technical Officer, TB Services",
    org: "FHI 360",
    location: "Mbeya",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-14",
    link: "https://fhi.wd1.myworkdayjobs.com/fhi_360_external_career_portal/job/Tanzania-Any/Regional-Technical-Officer--TB-services-Mbeya_Requisition-2026201828",
    field: "Public Health",
    sector: ["health", "ngo"],
    summary: "Give technical support to health facilities, prisons, police clinics and communities in the Mbeya region so more people are screened, diagnosed and treated for TB, under the EpiC project.",
    requirements: [
      "Medical degree (MD) or nursing degree; a Master's in Public Health is a plus",
      "At least 4 years working on TB and TB/HIV programmes, ideally donor-funded",
      "Good knowledge of national TB guidelines and quality improvement",
      "Skilled in data review, mentoring and training health workers",
      "Fluent in English and Kiswahili; ready to travel within the region"
    ],
    howToApply: "Apply online on the FHI 360 Workday careers portal (use the link, requisition 2026201828) with your application letter, CV, copies of certificates and three referees before 14 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Hospital Administrator",
    org: "Alexia Hospital",
    location: "Dar es Salaam",
    type: "job",
    posted: "2027-01-01",
    deadline: "2027-01-10",
    link: "",
    field: "Hospital Administration",
    sector: ["health", "admin"],
    summary: "Run the daily administration of a Dar es Salaam hospital: staff, budgets, resources and compliance with health rules.",
    requirements: [
      "Degree or Master's in Hospital Administration, Healthcare Management, Business Administration or similar",
      "Work experience in hospital or healthcare administration",
      "Good understanding of health regulations and how a hospital runs",
      "Strong leadership, planning and problem-solving skills",
      "Clear communicator who makes sound decisions"
    ],
    howToApply: "Email your CV, application letter and academic certificates to recruitment@alexiamedical.co.tz on or before 10 January 2027. Website: www.alexiamedical.co.tz. Applying is free: never pay anyone for a job."
  },
  {
    title: "Policy and Regulation Officer (Grade P2)",
    org: "Pan African Postal Union (PAPU)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-25",
    link: "https://www.tcra.go.tz/careers",
    field: "Policy & Regulation",
    sector: ["legal", "admin"],
    gov: true,
    summary: "Work at the PAPU head office in Arusha on postal policy and regulation across African member states, analysing service quality data and acting as secretariat for postal regulator meetings.",
    requirements: [
      "Bachelor's degree in business, economics, public policy, regulation or a similar field",
      "At least 5 years of experience in postal or economic regulation",
      "Good analysis, negotiation, report writing and computer skills",
      "Fluent in English or French",
      "Tanzanian citizen aged 50 or below with no criminal record"
    ],
    howToApply: "TCRA is recruiting for this post on behalf of Tanzania. Get the required forms from the TCRA vacancies notice (use the link), then email your tailored CV, a one-page cover letter and supporting documents to vacancy@tcra.go.tz on or before 25 January 2027 (reference PAPU/GS/AF/H/049). Applying is free: never pay anyone for a job."
  },
  {
    title: "Audit Manager ICT",
    org: "NMB Bank Plc",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-15",
    link: "https://careers.nmbbank.co.tz/nmb_career/career.aspx",
    field: "ICT Audit & Cybersecurity",
    sector: ["banking", "ict"],
    summary: "Plan and lead ICT, cybersecurity and project audits in NMB's internal audit team, checking IT controls, security testing and supplier risk.",
    requirements: [
      "Degree in IT, computer science, cybersecurity or a related field",
      "At least 4 years in IT, IT audit, cybersecurity audit or IT risk",
      "Hands-on use of security monitoring and vulnerability scanning tools",
      "Good knowledge of frameworks such as COBIT, NIST and ISO 27001",
      "CISA, CISSP, CISM or similar certificates are an advantage"
    ],
    howToApply: "Apply online on the NMB Bank careers portal (use the link) with a short, up-to-date CV and a brief cover letter before 15 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Data Analyst",
    org: "NMB Bank Plc",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-15",
    link: "https://careers.nmbbank.co.tz/nmb_career/career.aspx",
    field: "Data Analytics",
    sector: ["banking", "ict"],
    summary: "Turn the bank's data into clear dashboards and insights that help the strategy team and other departments make business decisions.",
    requirements: [
      "Degree in statistics, economics, mathematics, data science, computer science or similar",
      "At least 2 years in data analysis or a similar role",
      "Strong SQL, Power BI and Excel skills",
      "Python or R for analysis and automation",
      "Able to explain findings clearly to non-technical colleagues"
    ],
    howToApply: "Apply online on the NMB Bank careers portal (use the link) with a 1-2 page CV and a short cover letter before 15 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Relationship Manager; Mass Affluent",
    org: "NMB Bank Plc",
    location: "Katoro, Geita",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-15",
    link: "https://careers.nmbbank.co.tz/nmb_career/career.aspx",
    field: "Banking & Finance",
    sector: ["banking", "sales"],
    summary: "Grow and look after a portfolio of higher-income clients at NMB in Katoro, selling loans, savings, investment and insurance products while keeping to KYC and AML rules.",
    requirements: [
      "Bachelor's degree in a business field",
      "At least 4 years serving private banking clients",
      "Experience in credit analysis and appraisal",
      "Good knowledge of banking products and regulations",
      "Strong communication, networking and problem-solving skills"
    ],
    howToApply: "Apply online on the NMB Bank careers portal (use the link) with an updated CV and a short cover letter before 15 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Administrative Support & Communications Officer",
    org: "Embassy of Belgium in Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-15",
    link: "",
    field: "Administration & Communications",
    sector: ["admin", "media"],
    summary: "Run the embassy's social media and public communications, organise meetings, events and official visits, and support the Head of Mission's office. One-year full-time contract starting around March 2027.",
    requirements: [
      "Short-cycle higher education or a bachelor's degree, with solid experience in communications and events",
      "Fluent English and Kiswahili; French or Dutch is a big plus",
      "Good with MS Office, social media and Canva or similar design tools",
      "Well organised, good writer and able to handle many tasks",
      "Non-Tanzanians need a Tanzanian work permit"
    ],
    howToApply: "Email an up-to-date CV, a short motivation letter in English and one proof of experience or reference to DarEsSalaam@diplobel.fed.be with the subject \"Application Admin Support & Communications Officer + First Name LAST NAME\" before 15 January 2027, 12:00 noon EAT. Late applications are not accepted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Programme Policy Officer (Food Systems & Market Access)",
    org: "World Food Programme (WFP)",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-14",
    link: "https://wd3.myworkdaysite.com/recruiting/wfp/job_openings/job/Dodoma-Tanzania-The-United-Rep/Programme-Policy-Officer--Food-Systems---Market-Access-_JR129698",
    field: "Agriculture & Food Systems",
    sector: ["ngo", "agriculture"],
    summary: "Help WFP Tanzania grow farmer productivity, reduce post-harvest losses and link smallholder farmers to buyers, finance and private-sector partners, on a 12-month service contract in Dodoma.",
    requirements: [
      "University degree in agricultural economics, agribusiness, agriculture, rural development, economics or a related field",
      "At least 6 years of growing experience in food systems, value chains, agribusiness or market systems",
      "Good knowledge of farming and agricultural markets in Tanzania",
      "Strong analysis, report writing and partner management skills, plus Microsoft Office",
      "Fluent in English and Kiswahili"
    ],
    howToApply: "Create a profile on the WFP Workday careers portal and apply online (job JR129698) with an up-to-date CV and cover letter before 14 January 2027, 23:59 EAT. CVs sent by email or LinkedIn are not accepted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Matron",
    org: "Macedonia Nursery and Primary School",
    location: "Tabata Segerea, Dar es Salaam",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-06",
    link: "",
    field: "Childcare & Pupil Welfare",
    sector: ["education", "health"],
    summary: "Look after the health, care and wellbeing of pupils at a day and boarding nursery and primary school in Tabata Segerea (Bonyokwa), Dar es Salaam.",
    requirements: [
      "Diploma or degree in nursing or basic healthcare, early childhood care, childcare and child protection, social work, or education and counselling",
      "At least 2 years of relevant experience",
      "Good communication skills"
    ],
    howToApply: "Email your CV, cover letter and academic certificates to info@macedoniaschools.ac.tz by 6 January 2027. For questions call 0677 047 699 or 0677 047 701. Applying is free: never pay anyone for a job."
  },
  {
    title: "Digital Marketing Officer (Internship)",
    org: "Lycus Technologies Inc.",
    location: "Tanzania",
    type: "internship",
    posted: "2026-12-31",
    deadline: "2027-01-09",
    link: "",
    field: "Digital Marketing",
    sector: ["ict", "media"],
    summary: "Internship helping a technology company plan and run its online marketing and social media campaigns.",
    requirements: [
      "At least a diploma in marketing or a related field",
      "Some experience in digital marketing",
      "Basic computer and technical skills"
    ],
    howToApply: "Send your CV and portfolio by email to hr@lycustechnologies.co.tz or on WhatsApp +255 675 898 156 by 9 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Graphics Designer Officer (Internship)",
    org: "Lycus Technologies Inc.",
    location: "Tanzania",
    type: "internship",
    posted: "2026-12-31",
    deadline: "2027-01-09",
    link: "",
    field: "Graphic Design",
    sector: ["ict", "media"],
    summary: "Internship creating visual designs and graphics for a technology company and its clients.",
    requirements: [
      "At least a diploma in graphic design or a related field",
      "Some experience in graphic design, with a portfolio",
      "Basic computer and technical skills"
    ],
    howToApply: "Send your CV and portfolio by email to hr@lycustechnologies.co.tz or on WhatsApp +255 675 898 156 by 9 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accountant Officer (Internship)",
    org: "Lycus Technologies Inc.",
    location: "Tanzania",
    type: "internship",
    posted: "2026-12-31",
    deadline: "2027-01-09",
    link: "",
    field: "Accounting & Finance",
    sector: ["ict", "banking"],
    summary: "Internship supporting the accounts and day-to-day finance work of a technology company.",
    requirements: [
      "At least a diploma in accounting or a related field",
      "Some experience in accounting work",
      "Basic computer and technical skills"
    ],
    howToApply: "Send your CV and portfolio by email to hr@lycustechnologies.co.tz or on WhatsApp +255 675 898 156 by 9 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Finance Officer (Transactional Accounting - Cash & Banking)",
    org: "Save the Children International Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-06",
    link: "https://hcri.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/18566",
    field: "Accounting & Finance",
    sector: ["ngo", "banking"],
    summary: "Process payments correctly, keep treasury records and internal controls strong, and keep cash and bank reconciliations up to date and ready for audit.",
    requirements: [
      "Background in accounting or finance",
      "Hands-on work with cash, banking and reconciliations",
      "Good knowledge of internal controls and statutory compliance",
      "NGO or donor-funded finance work is a plus",
      "Careful, accurate and organised"
    ],
    howToApply: "Apply online on the Save the Children careers portal (Job 18566) with your CV and a short cover letter before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Customer Success Engineer - Level 2 (Yas Fiber)",
    org: "Yas Tanzania (Axian Group)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-08",
    link: "https://axian-group.csod.com/ux/ats/careersite/1/home/requisition/6110?c=axian-group&referralToken=E5xIkhzBo0edROZbd3BhPw",
    field: "ICT",
    sector: "ict",
    summary: "Handle support requests from business fibre customers, fix network faults, watch alarms and pass harder problems to the right team.",
    requirements: [
      "Degree in telecoms, electronics, computer science, IT or similar",
      "3 years in ISP or telecom support or network operations",
      "At least 1 year fixing Level 2 business faults",
      "Practical work with GPON/FTTx and MikroTik, Cisco or Huawei kit",
      "CCNA or MTCNA certificate"
    ],
    howToApply: "Apply online on the Axian Group careers portal (Req 6110) before 8 January 2027. Only shortlisted people will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Retention & Onboarding Specialist (Yas Fiber)",
    org: "Yas Tanzania (Axian Group)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-08",
    link: "https://axian-group.csod.com/ux/ats/careersite/1/home/requisition/6109?c=axian-group&referralToken=E5xIkhzBo0edROZbd3BhPw",
    field: "Customer Success",
    sector: ["sales", "ict"],
    summary: "Guide new business fibre customers from signing to steady service, track how happy they are and work to keep them from leaving.",
    requirements: [
      "Degree in business, marketing, telecoms, IT or similar",
      "3 years in business customer success, account management or onboarding",
      "Careful, consistent use of a CRM",
      "NPS or customer satisfaction work is a plus"
    ],
    howToApply: "Apply online on the Axian Group careers portal (Req 6109) before 8 January 2027. Only shortlisted people will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Sales Area Manager - Fiber (Yas Fiber)",
    org: "Yas Tanzania (Axian Group)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-08",
    link: "https://axian-group.csod.com/ux/ats/careersite/1/home/requisition/6108?c=axian-group&referralToken=E5xIkhzBo0edROZbd3BhPw",
    field: "Sales",
    sector: ["sales", "ict"],
    summary: "Build and lead a regional team selling home and business fibre, hitting install and revenue targets and opening new areas.",
    requirements: [
      "Degree in business, commerce, telecoms engineering or similar",
      "At least 6 years in business or telecom/fibre sales",
      "Ready to live in or travel widely across the assigned region",
      "Valid driving licence",
      "Good knowledge of fibre products and customer processes"
    ],
    howToApply: "Apply online on the Axian Group careers portal (Req 6108) before 8 January 2027. Only shortlisted people will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Service Delivery Dispatcher (Yas Fiber)",
    org: "Yas Tanzania (Axian Group)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-08",
    link: "https://axian-group.csod.com/ux/ats/careersite/1/home/requisition/6111?c=axian-group&referralToken=E5xIkhzBo0edROZbd3BhPw",
    field: "Operations",
    sector: ["ict", "logistics"],
    summary: "Hand out fibre work orders to field teams and contractors, book customer visits on time and chase any delays.",
    requirements: [
      "Degree in business, commerce, telecoms engineering or similar",
      "1-2 years in dispatch, scheduling or customer service coordination",
      "Comfortable with ticketing or work order systems",
      "Basic understanding of service time targets (SLAs) and fibre services"
    ],
    howToApply: "Apply online on the Axian Group careers portal (Req 6111) before 8 January 2027. Only shortlisted people will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Senior Supply Chain Specialist",
    org: "Stellarix (Axian Group)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-11",
    link: "https://axian-group.csod.com/ux/ats/careersite/1/home/requisition/6094?c=axian-group&lq=Tanzania&pl=ChIJEaFpSDFRSxgRMMTBSzEXWog&referralToken=E5xIkhzBo0edROZbd3BhPw",
    field: "Procurement & Supply Chain",
    sector: "logistics",
    summary: "Run the full buying process, from purchase plans and supplier vetting to contracts, imports and warehouse records.",
    requirements: [
      "Degree in procurement, supply chain, logistics, business, engineering, finance or similar",
      "3-5 years in procurement, supply chain, logistics or contract work",
      "Hands-on tendering, purchase orders, contracts and ERP buying systems",
      "Strong negotiation, reporting and communication skills"
    ],
    howToApply: "Apply online on the Axian Group careers portal (Req 6094) before 11 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "National Consultant - Executive Assistant",
    org: "UN Women",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-12",
    link: "https://estm.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/38685",
    field: "Administration",
    sector: ["ngo", "admin"],
    summary: "A consultancy supporting the UN Women Country Representative in Dar es Salaam with diary, travel, meetings, correspondence and protocol for senior visitors.",
    requirements: [
      "Secondary education; a degree in business or public administration is a plus",
      "At least 6 years of admin, secretarial or programme work",
      "Strong skills in Microsoft Office and online office systems",
      "Fluent English and Swahili, spoken and written"
    ],
    howToApply: "Apply online on the UN Women careers portal (Job 38685) with a 1-2 page CV and a short cover letter before 12 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Human Resource Officer (2 posts)",
    org: "Bagamoyo African Institute of Science and Technology (BIST)",
    location: "Bagamoyo, Pwani",
    type: "job",
    posted: "2026-12-31",
    deadline: "2027-01-31",
    link: "",
    field: "Human Resources",
    sector: ["education", "admin"],
    summary: "Two openings to help a science and technology institute in Bagamoyo run its staff matters and day-to-day administration.",
    howToApply: "Email your application, addressed to the Deputy Principal - Planning, Finance and Administration, BIST, P.O. Box 72745, Dar es Salaam, to dp-pfa@bist.ac.tz by 31 January 2027. The advert does not list detailed qualifications; you can ask at the same email. Applying is free: never pay anyone for a job."
  },
  {
    title: "Endpoints Engineer / IT Deskside Support",
    org: "I&M Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-15",
    link: "",
    field: "ICT",
    sector: ["banking", "ict"],
    summary: "Keep the bank's computers, servers and virtual systems running safely, and give staff hands-on IT support.",
    requirements: [
      "Bachelor's degree in computer science or a related field",
      "4 to 6 years running IT infrastructure",
      "Experience managing endpoints and Windows or Linux servers",
      "Good knowledge of networks, hardware and system monitoring",
      "Certifications such as Microsoft Windows Server or Red Hat are a plus"
    ],
    howToApply: "Email your CV to Recruitment@imbank.co.tz before 15 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Finance Manager",
    org: "Habari Node Limited",
    location: "Arusha",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-15",
    link: "",
    field: "Accounting & Finance",
    sector: ["ict", "banking"],
    summary: "Run the finance team of an Arusha-based internet provider, covering budgets, cash flow forecasts, audits, tax compliance and management reports.",
    requirements: [
      "Bachelor's degree in finance, accounting or business, plus CPA or an equivalent",
      "At least 6 years in finance, 3 of them in a senior or controlling role",
      "Strong IFRS knowledge and month-end and year-end closing experience",
      "Good with ERP systems (such as SAP, Oracle or QuickBooks) and advanced Excel",
      "Able to lead a team and lead audits"
    ],
    howToApply: "Email your application letter, CV and certificates as one PDF named with your full name to applications@habari.co.tz by 15 January 2027. Address it to the People and Culture Business Partner, Habari Node Limited, P.O. Box 1215, Arusha. Applications delivered by hand are not accepted."
  },
  {
    title: "Export Declaration Officer",
    org: "Alistair Group",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-12",
    link: "https://ajc.applytojob.com/apply/qCBnSj0VEp/Export-Declaration-Officer",
    field: "Clearing & Forwarding",
    sector: "logistics",
    summary: "Prepare, check and lodge customs declarations for imports, exports and transit cargo, and follow each shipment until TRA releases it.",
    requirements: [
      "Diploma in clearing and forwarding, customs, logistics or a related subject",
      "At least 2 years of hands-on customs declaration work",
      "Experience with TANCIS and TRA rules",
      "Good Excel and Microsoft Office skills",
      "Careful with detail and good at managing time"
    ],
    howToApply: "Apply online on the Alistair Group portal (use the link) with an updated CV and a cover letter that mentions Job ID 157037 and your TANCIS experience, by 12 January 2027."
  },
  {
    title: "Auto Electrician",
    org: "Barrick Gold Corporation",
    location: "Tarime, Mara",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-12",
    link: "https://ehkn.fa.ca2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/243706",
    field: "Electrical Maintenance",
    sector: ["mining", "engineering"],
    summary: "Find and fix electrical, electronic and air-conditioning faults on mining machines and mobile equipment at the Tarime mine, and keep them running through planned maintenance.",
    requirements: [
      "Trade training such as FTC, VETA or an IMTT Trade Test (a diploma or degree in electrical or mechatronics is a bonus)",
      "At least 3 years of auto-electrical work on mine equipment",
      "Experience repairing vehicle air-conditioning systems",
      "Valid driving licence",
      "Good fault-finding skills and strong safety habits"
    ],
    howToApply: "Apply online on the Barrick careers portal (job 243706, use the link) with an updated CV and a short cover letter by 12 January 2027. Barrick does not charge any fee to apply."
  },
  {
    title: "Digital Sales Intern",
    org: "World Vision Tanzania / VisionFund Tanzania",
    location: "Arusha",
    type: "internship",
    posted: "2026-12-30",
    deadline: "2027-01-06",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational/job/Arusha-VF-Office-Tanzania/Digital-Sales-Intern_JR54927",
    field: "Sales",
    sector: ["sales", "banking"],
    summary: "Bring new savings groups and customers to VisionFund in Arusha and help them sign up for its mobile banking and group savings and loan services.",
    requirements: [
      "Open to local applicants only",
      "Comfortable working in the community and meeting customers",
      "Able to explain savings and loan products simply",
      "Pay is linked to results: check the stipend and commission terms on the Workday posting"
    ],
    howToApply: "Apply online through the World Vision Workday portal (job JR54927, use the link) with a 1-2 page CV, a short cover letter and copies of your certificates by 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Field Officer (20 Positions)",
    org: "World Vision Tanzania / VisionFund Tanzania",
    location: "Kasulu & Handeni",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-13",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational/job/Head-Office-VF-Office-Tanzania/Field-Officer-20_JR54928",
    field: "Microfinance",
    sector: ["banking", "ngo"],
    summary: "Work with village savings groups in Kasulu and Handeni, teach them money management and help them use VisionFund savings, loan and insurance services.",
    requirements: [
      "Open to local Tanzanian applicants only",
      "Able to train community groups on financial literacy",
      "Comfortable doing field work and following up on loan repayments",
      "See the full Workday posting for education and experience details"
    ],
    howToApply: "Apply online through the World Vision Workday portal (job JR54928) with your CV and a one-page cover letter before 13 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Barista",
    org: "Maisha Supermarket (Maisha Coffee Shop)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "",
    field: "Hospitality",
    sector: ["hospitality", "sales"],
    summary: "Prepare and serve a range of coffee drinks at the Maisha Coffee Shop and give customers friendly, quick service.",
    requirements: [
      "Past work as a barista or in coffee service",
      "Know how to make different kinds of coffee",
      "Good communication and customer care",
      "Honest, disciplined and willing to learn"
    ],
    howToApply: "Email your CV to hr@maishasupermarket.co.tz before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Cashier",
    org: "Maisha Supermarket",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "",
    field: "Sales & Customer Service",
    sector: "sales",
    summary: "Handle customer payments at the supermarket till using a POS system and keep cash records accurate.",
    requirements: [
      "Past work as a cashier or in customer service",
      "Able to use a POS (point of sale) system",
      "Honest, disciplined and responsible",
      "Good communication and teamwork"
    ],
    howToApply: "Email your CV to hr@maishasupermarket.co.tz before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Graduate Trainee",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "internship",
    posted: "2026-12-30",
    deadline: "2027-01-13",
    link: "https://eoin.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_3001/job/7055",
    field: "Banking & Finance",
    sector: "banking",
    summary: "A structured trainee role where fresh graduates learn branch banking by handling cash, transactions, compliance checks and customer questions under supervision.",
    requirements: [
      "A bachelor's degree in any field",
      "O-Level and A-Level certificates with at least a C in Mathematics and English",
      "A master's degree or professional qualification is a plus"
    ],
    howToApply: "Apply online on the KCB Group careers portal (use the link) with an updated CV and a short cover letter before 13 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Call Centre Agent (2 Posts)",
    org: "Simplepay Capital Financial Services Tanzania Ltd",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "",
    field: "Debt Collection",
    sector: ["banking", "sales"],
    summary: "An entry-level phone role following up customers with overdue loans, agreeing repayment plans and keeping clear records of every call.",
    requirements: [
      "Diploma or degree in business, finance or a similar field",
      "Previous debt collection experience is a must",
      "Fluent in Kiswahili and English",
      "Good negotiation skills and basic computer skills",
      "Able to meet daily targets under pressure"
    ],
    howToApply: "Email your CV and a one-page cover letter to recruitment.tz@simplepay.capital with the subject \"Job Application – Call Center Agent Position\" by 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Team Lead (Tanya YES! Program)",
    org: "EngenderHealth Tanzania",
    location: "Tanga",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "https://fs-3701.my.salesforce-sites.com/careers/fRecruit__ApplyJob?vacancyNo=VN779&portal=USA",
    field: "Public Health",
    sector: ["health", "ngo"],
    summary: "Leads a new GIZ-funded youth health and gender program in Tanga, managing the whole team, the budget and the main relationship with the donor.",
    requirements: [
      "Degree in medicine, nursing, public health or social science plus a postgraduate degree",
      "7+ years running large youth health programs",
      "5+ years in gender work and 5+ years managing staff and big budgets in an international organisation",
      "Very good English and Kiswahili",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Apply online on the EngenderHealth careers portal (use the link) with your CV and a short cover letter before 5 January 2027. The job starts around June 2027 if funding is approved. Applying is free: never pay anyone for a job."
  },
  {
    title: "SRHR Expert (Tanya YES! Program)",
    org: "EngenderHealth Tanzania",
    location: "Tanga",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "https://fs-3701.my.salesforce-sites.com/careers/fRecruit__ApplyJob?vacancyNo=VN780&portal=USA",
    field: "Public Health",
    sector: ["health", "ngo"],
    summary: "Runs reproductive health and life-skills activities in schools and youth clubs in Tanga, trains teachers and links young people to health services.",
    requirements: [
      "Master's degree in public health, medicine, nursing, education, social science or gender",
      "5+ years in adolescent or youth reproductive health programs",
      "Good knowledge of Tanzania's school health and youth-friendly service guidelines",
      "Very good English and Kiswahili",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Apply online on the EngenderHealth careers portal (use the link) with your CV, a short cover letter and certificates before 5 January 2027. The job starts around June 2027 if funding is approved. Applying is free: never pay anyone for a job."
  },
  {
    title: "Community Engagement and Gender Officer",
    org: "EngenderHealth Tanzania",
    location: "Tanga",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "https://fs-3701.my.salesforce-sites.com/careers/fRecruit__ApplyJob?vacancyNo=VN781&portal=USA",
    field: "Gender & Community Development",
    sector: ["ngo", "health"],
    summary: "Helps local civil society groups in Tanga grow their skills and manages a small-grants scheme within a youth health and gender program.",
    requirements: [
      "Degree in gender studies, social science, public health or development studies",
      "5+ years in community engagement or gender equality work",
      "3+ years with gender-transformative projects and 3+ years in an international organisation",
      "Very good English and Kiswahili",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Apply online on the EngenderHealth careers portal (use the link) before 5 January 2027. The job starts around June 2027 if funding is approved. Applying is free: never pay anyone for a job."
  },
  {
    title: "Youth Engagement Officer",
    org: "EngenderHealth Tanzania",
    location: "Tanga",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-05",
    link: "https://fs-3701.my.salesforce-sites.com/careers/fRecruit__ApplyJob?vacancyNo=VN782&portal=USA",
    field: "Youth Development",
    sector: ["ngo", "health"],
    summary: "Brings the voice of young people into a Tanga youth health program, helping with school and youth club activities and youth-friendly materials.",
    requirements: [
      "Form Six certificate (ACSEE)",
      "2+ years in youth clubs, community groups, advocacy or volunteering",
      "Experience making social media content on youth, health or gender topics",
      "Good English and fluent Kiswahili",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Apply online on the EngenderHealth careers portal (use the link) with a 1-2 page CV, a short cover letter and certificates before 5 January 2027. The job starts around June 2027 if funding is approved. Applying is free: never pay anyone for a job."
  },
  {
    title: "Process Plant Commissioning Trainer",
    org: "Perseus Mining (Tanzania) Limited",
    location: "Nyanzaga Mine Site, Mwanza",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-03",
    link: "https://perseusmining.com/process-plant-commissioning-trainer/",
    field: "Mineral Processing",
    sector: "mining",
    summary: "A three-month contract to coach plant operators and help bring the new Nyanzaga gold processing plant safely up to full production.",
    requirements: [
      "Around 10 years or more working in gold processing plants, including hands-on operator roles",
      "Experience commissioning, ramping up and stabilising a processing plant",
      "Practical knowledge of crushing, grinding, CIL/CIP leaching, elution and tailings",
      "Working knowledge of DCS/SCADA control systems",
      "Ready for call-outs, long shifts and pre-employment checks, including a medical"
    ],
    howToApply: "Apply online on the official Perseus Mining job page (use the link) before 3 January 2027. Other openings are listed at https://perseusmining.com/current-opportunities/. Never pay anyone to apply or get hired."
  },
  {
    title: "Industrial Practical Training (IPT) Student",
    org: "Barrick Gold Corporation (Bulyanhulu Gold Mine)",
    location: "Bulyanhulu, Shinyanga",
    type: "internship",
    posted: "2026-12-30",
    deadline: "2027-04-30",
    link: "https://ehkn.fa.ca2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/243735",
    field: "Field Attachment",
    sector: ["mining", "education"],
    summary: "An eight-week field attachment at Bulyanhulu Gold Mine in 2027 that gives continuing college and university students real hands-on industry experience.",
    requirements: [
      "Currently studying at a university or recognised college",
      "Not in your first or final year of study, and not yet a graduate",
      "Introduction letter from your institution with the IPT coordinator's phone number",
      "Examination results stamped by your institution",
      "Working phone number and email address"
    ],
    howToApply: "Apply online on the official Barrick portal (use the link) by 30 April 2027. Attach only your introduction letter and stamped exam results (no CV needed), name the file \"IPT - YOUR FULL NAME\" and write \"IPT STUDENT\" as the role. Hand-delivered applications are not accepted. Barrick does not charge any fee: never pay anyone for a placement."
  },
  {
    title: "Front Desk Receptionist",
    org: "Whistling Woods",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-02",
    link: "",
    field: "Hospitality",
    sector: "hospitality",
    summary: "Welcome and look after guests as the first contact at a serviced apartments and hotel company, giving every visitor a warm and professional stay.",
    requirements: [
      "Diploma or certificate in hotel management, tourism or a related field",
      "Earlier work at a front desk or in customer service",
      "Good spoken and written English and people skills",
      "Able to use a computer",
      "Neat, presentable and customer-minded; Ezee PMS or Oracle Cloud knowledge is a plus"
    ],
    howToApply: "Email your CV to hr@whistlingwoods.co.tz by 2 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Housekeeping Attendant",
    org: "Whistling Woods",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-02",
    link: "",
    field: "Hospitality",
    sector: "hospitality",
    summary: "Keep guest rooms and apartments clean, tidy and comfortable for a hospitality and serviced apartments company.",
    requirements: [
      "Certificate in housekeeping or a related field",
      "Earlier housekeeping work in a hotel or apartments",
      "Good communication and customer care",
      "Careful eye for cleanliness and detail",
      "Honest, hardworking and able to work with little supervision"
    ],
    howToApply: "Email your CV to hr@whistlingwoods.co.tz by 2 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Finance Officer",
    org: "Whistling Woods",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-30",
    deadline: "2026-12-30",
    link: "",
    field: "Accounting & Finance",
    sector: ["hospitality", "banking"],
    summary: "Handle daily bookkeeping, payments, reconciliations and monthly reports for a property and hospitality company.",
    requirements: [
      "Bachelor's degree in accounting, finance or a related field",
      "At least 2 years of work in finance or accounting",
      "Good grasp of bookkeeping, reconciliations and financial reports",
      "Strong Excel skills and a careful eye for detail",
      "CPA (T) and Oracle Cloud or Ezee PMS knowledge is a plus"
    ],
    howToApply: "Email your CV to hr@whistlingwoods.co.tz today, 30 December 2026 (last day). Applying is free: never pay anyone for a job."
  },
  {
    title: "Finance Officer",
    org: "Fountain Gate Academy",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-30",
    deadline: "2027-01-10",
    link: "",
    field: "Accounting & Finance",
    sector: ["education", "banking"],
    summary: "Keep the school's books in order, help with budgets and tax matters, and prepare accurate financial reports for management.",
    requirements: [
      "Bachelor's degree in accounting, finance, banking or a related business field",
      "3 to 5 years of hands-on finance and accounting work",
      "Good grasp of financial reporting, budgeting and tax",
      "Comfortable with Excel and accounting software",
      "Honest, careful and discreet; sports finance experience is a plus"
    ],
    howToApply: "Email your CV, cover letter and copies of your academic certificates to hr@fountaingateacademy.com, quoting Job ID 156952, by 10 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Nursing Officer (5 posts)",
    org: "Kitonka Medical Hospital",
    location: "Gongo la Mboto, Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2026-12-31",
    link: "",
    field: "Nursing",
    sector: "health",
    summary: "Plan and give daily nursing care to patients, handle medicines and emergencies, and guide other nurses on the ward at a hospital in Ukonga, Ilala.",
    requirements: [
      "Bachelor's degree in Nursing",
      "Registered with TNMC and holding a valid practising licence",
      "At least 2 years of work experience",
      "Good communication and teamwork"
    ],
    howToApply: "Address an application letter (naming the post) to The Human Resources Manager, Kitonka Medical Hospital, P.O. Box 46438, Dar es Salaam. Email it with your CV, copies of academic and professional certificates and your TNMC registration and licence to Kitonkamedicalhospital@gmail.com before 31 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Anesthesiology Doctor",
    org: "Kitonka Medical Hospital",
    location: "Gongo la Mboto, Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2026-12-31",
    link: "",
    field: "Anaesthesia & Critical Care",
    sector: "health",
    summary: "Assess patients before surgery, give safe anaesthesia and sedation, watch them through recovery and help in the ICU when needed.",
    requirements: [
      "Doctor of Medicine (MD) or equivalent; a postgraduate qualification in anaesthesia is a plus",
      "Registered with the Medical Council of Tanganyika (MCT) with a valid licence",
      "Clinical experience in anaesthesia, critical care and surgery support",
      "BLS or ACLS certificate is an advantage"
    ],
    howToApply: "Address an application letter (naming the post) to The Human Resources Manager, Kitonka Medical Hospital, P.O. Box 46438, Dar es Salaam. Email it with your CV, copies of academic and professional certificates and your MCT registration and licence to Kitonkamedicalhospital@gmail.com before 31 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Credit Analyst",
    org: "United Bank for Africa (UBA) Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Check loan requests at the bank's head office for policy and regulatory compliance before money is released, and prepare monthly credit review reports.",
    requirements: [
      "Bachelor's degree at minimum",
      "A relevant professional qualification is compulsory",
      "2 to 5 years of experience in banking",
      "Good at credit analysis, financial statements and risk assessment",
      "Strong report writing and able to work under pressure"
    ],
    howToApply: "Email a detailed CV, cover letter and copies of all academic certificates to recruitment.tanzania@ubagroup.com by 10 January 2027. Use the subject: Application for Credit Analyst. Applying is free: never pay anyone for a job."
  },
  {
    title: "Technical Assistant to MD/CEO",
    org: "United Bank for Africa (UBA) Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "",
    field: "Executive Support & Administration",
    sector: ["banking", "admin"],
    summary: "Run the bank chief executive's office: diary, visitors, letters, meeting minutes, English-Swahili translation and support for bank events and press work.",
    requirements: [
      "Bachelor's degree at minimum; a Master's or professional qualification is a plus",
      "At least 2 years of relevant work experience",
      "Fluent in both English and Swahili, spoken and written",
      "Advanced Microsoft Office skills and well organised with documents",
      "Able to keep confidential information private"
    ],
    howToApply: "Email a detailed CV, cover letter and copies of all academic certificates to recruitment.tanzania@ubagroup.com by 10 January 2027. Use the subject: Application for Technical Assistant to MD/CEO. Applying is free: never pay anyone for a job."
  },
  {
    title: "Team Lead, Internal Audit",
    org: "United Bank for Africa (UBA) Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "",
    field: "Internal Audit",
    sector: "banking",
    summary: "Plan and lead the bank's internal audits in Tanzania, check controls and KYC compliance, and investigate fraud and other irregularities.",
    requirements: [
      "Degree in Accounting, Banking & Finance or a related field",
      "Master's degree or a professional qualification such as ACCA, ACA or NBAA (CPA)",
      "At least 2 years of relevant audit experience",
      "Good knowledge of internal controls, risk and banking operations",
      "Strong data analysis and report writing"
    ],
    howToApply: "Email a detailed CV, cover letter and copies of all academic certificates to recruitment.tanzania@ubagroup.com by 10 January 2027. Use the subject: Application for Team Lead, Internal Audit. Applying is free: never pay anyone for a job."
  },
  {
    title: "IT Support Officer",
    org: "United Bank for Africa (UBA) Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "",
    field: "ICT",
    sector: ["banking", "ict"],
    summary: "Fix computers, printers, software and network problems for bank staff and help users with office and banking systems such as Finacle.",
    requirements: [
      "Degree (B.Sc or B.Eng) in Computer Science or Business Information Systems",
      "Microsoft and CCNA certifications",
      "At least 2 years of experience, with 1 year in a similar job",
      "Good with networks, Windows and MS Exchange",
      "Finacle experience is an advantage"
    ],
    howToApply: "Email a detailed CV, cover letter and copies of all academic certificates to recruitment.tanzania@ubagroup.com by 10 January 2027. Use the subject: Application for IT Support Officer. Applying is free: never pay anyone for a job."
  },
  {
    title: "Head Corporate Services",
    org: "United Bank for Africa (UBA) Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "",
    field: "Corporate Services & Procurement",
    sector: ["banking", "logistics"],
    summary: "Lead the bank's procurement, facilities, vehicles, travel and health and safety work across Tanzania, reporting to the chief executive.",
    requirements: [
      "Degree in any field",
      "A relevant professional certificate",
      "5 to 7 years of relevant work experience",
      "Strong in procurement, facilities management and health and safety",
      "Proven leader and good negotiator"
    ],
    howToApply: "Email a detailed CV, cover letter and copies of all academic certificates to recruitment.tanzania@ubagroup.com by 10 January 2027. Use the subject: Application for Head Corporate Services. Applying is free: never pay anyone for a job."
  },
  {
    title: "Assistant HR Officer",
    org: "Frostan Ltd",
    location: "Iringa",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-11",
    link: "",
    field: "Human Resources",
    sector: "admin",
    summary: "Help run day-to-day HR work in Iringa: staff records, employee relations and making sure the company follows Tanzania's labour laws.",
    requirements: [
      "Bachelor's degree in Human Resource Management or similar",
      "2 to 3 years of HR experience",
      "Good knowledge of Tanzania labour laws",
      "Good communication and people skills",
      "Knowing Odoo is a plus"
    ],
    howToApply: "Email your CV, showing your first and last name, to recruitment@frostan.co.tz by 11 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Mining Engineer Internship (3 posts)",
    org: "FEMA Mining and Drilling Limited",
    location: "Katoro, Geita",
    type: "internship",
    posted: "2026-12-29",
    deadline: "2027-01-21",
    link: "",
    field: "Mining Engineering",
    sector: "mining",
    summary: "A 6-month full-time internship giving hands-on practice in open-pit mining, drilling, blasting and site safety, with a certificate at the end.",
    requirements: [
      "Degree in Mining Engineering, Mineral Processing or similar (recent graduates or final-year students)",
      "Good grounding in mining methods, drilling, blasting and safety",
      "Comfortable with Excel, Word and PowerPoint",
      "Ready to work shifts at a remote mine site in Katoro",
      "Good English and Kiswahili and a valid national ID or passport"
    ],
    howToApply: "Email your CV, a one-page cover letter, copies of certificates and transcripts and a copy of your national ID or passport to hr@femamining.co.tz before 21 January 2027. Use the subject: Application for Mining Engineer Internship - Katoro (3 Positions). Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Sustainability Manager",
    org: "Diamond Trust Bank (DTB)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-06",
    link: "",
    field: "Sustainability & ESG",
    sector: ["banking", "other"],
    summary: "Lead the bank's sustainability plan: bring ESG rules into lending and daily work, track carbon emissions and green loans, and report to the Board and regulators.",
    requirements: [
      "Degree from a recognised university",
      "Environmental or GRI (Global Reporting Initiative) certification is required",
      "Experience working in a sustainability team",
      "Strong report writing, teamwork and problem-solving skills"
    ],
    howToApply: "Email a 1-2 page CV and a one-page cover letter to recruitment2026@diamondtrust.co.tz before 6 January 2027. Use the subject: Sustainability Manager at Diamond Trust Bank (DTB) December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "International Consultant - Displacement Management",
    org: "IOM Tanzania",
    location: "Kigoma",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "https://fa-evlj-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/24769",
    field: "Humanitarian & Disaster Management",
    sector: ["ngo", "admin"],
    summary: "A 9-month consultancy helping national and Kigoma authorities improve how they plan for, manage and respond to climate-related displacement and evacuations.",
    requirements: [
      "Master's in disaster risk, humanitarian, development or a related field with 5+ years' experience (or a Bachelor's with 7+ years)",
      "Hands-on field experience in camp or displacement management and evacuation planning",
      "Experience running capacity assessments, trainings and simulations",
      "Fluent English; working Swahili is a plus",
      "Own non-work medical insurance before starting"
    ],
    howToApply: "Apply online through the IOM e-Recruitment portal (link above) before 10 January 2027 with a 1-2 page CV, a short cover letter and copies of your certificates. Late applications are not accepted. IOM never charges any fee."
  },
  {
    title: "Executive Chef",
    org: "AKO Catering & Facilities Management (Ako Group Limited)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-15",
    link: "",
    field: "Catering & Hospitality",
    sector: "hospitality",
    summary: "Run the kitchens at assigned sites: plan menus, lead the cooking team, control food costs and stock, and keep hygiene standards high.",
    requirements: [
      "Diploma or degree in Culinary Arts, Catering, Hotel Management or a related field",
      "At least 5 years in professional kitchens, 3 of them as a senior or supervising chef",
      "Good command of local and international dishes and menu planning",
      "Skilled in food costing, stock control and food safety",
      "Large-scale or mining camp catering experience is a plus"
    ],
    howToApply: "Email a short CV, cover letter and copies of certificates to recruitment@akogroup.co.tz before 15 January 2027. Use the subject: Executive Chef at AKO Catering & Facilities Management December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Admin Officer (2 Posts)",
    org: "Zijin Mining",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2026-12-31",
    link: "",
    field: "Administration",
    sector: ["mining", "admin"],
    summary: "Keep office files and schedules in order, handle secretarial work, deal with government offices and process work permits and business visas.",
    requirements: [
      "Open to female Tanzanian citizens aged 33 or below",
      "Bachelor's degree in Law or Public Administration from UDSM or UDOM",
      "2-3 years of administrative work experience",
      "Experience dealing with government institutions",
      "Good communication skills and able to work with little supervision"
    ],
    howToApply: "Send your updated CV by email to josephat_joakim@zijinmining.com or by WhatsApp to 0628 841 921 before 31 December 2026. Salary: TSh 600,000 per month (gross). Applying is free: never pay anyone for a job."
  },
  {
    title: "Upper Primary Mathematics & Science Teacher",
    org: "Archer Pre & Primary School",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-05",
    link: "",
    field: "Teaching",
    sector: "education",
    summary: "Teach Mathematics and Science to upper primary classes, prepare pupils for mock and national exams and track their progress.",
    requirements: [
      "Diploma or degree in Education, majoring in Mathematics and/or Science",
      "At least 3 years of teaching, ideally in upper primary",
      "Solid subject knowledge and good classroom control",
      "Clear spoken and written English",
      "Reliable team player who values high standards"
    ],
    howToApply: "Send your CV, cover letter and relevant certificates by WhatsApp to +255 753 663 708 before 5 January 2027. The school is at Buyuni Taliani, Kigezi Road, Dar es Salaam. Applying is free: never pay anyone for a job."
  },
  {
    title: "Senior Finance Associate",
    org: "Sun King Tanzania",
    location: "Arusha",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-09",
    link: "https://sunking.pinpointhq.com/en/postings/f9437a0f-7833-4f88-a8ae-5159dac301d7",
    field: "Accounting & Finance",
    sector: ["banking", "mining"],
    summary: "Keep the books of a solar energy company accurate, lead month-end and year-end reporting and handle all TRA tax filings and audits.",
    requirements: [
      "Bachelor's degree in Accounting, Finance or similar",
      "CPA (T), ACCA or an equal professional qualification",
      "5 to 7 years in finance and accounting in Tanzania",
      "Knows IFRS and TFRS; has used an ERP such as SAP or Oracle",
      "Strong Excel and financial analysis skills"
    ],
    howToApply: "Apply online on the Sun King careers portal (link above), quoting Job ID 156754, by 9 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Data Officer",
    org: "Kilimanjaro Christian Medical Centre (KCMC)",
    location: "Moshi, Kilimanjaro",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-10",
    link: "",
    field: "Monitoring & Evaluation / Data",
    sector: ["health", "ict"],
    summary: "Run data collection, databases and reports for a one-year renewable eye health project in the Ophthalmology Department.",
    requirements: [
      "Diploma or degree in Statistics, Information Management, Public Health or similar",
      "2 to 3 years in data management or M&E",
      "Good with Excel, Access and SPSS, STATA or similar",
      "Clear report writer in English and Kiswahili",
      "Donor project or health data experience is a plus"
    ],
    howToApply: "Address your application to The Executive Director, KCMC, with a short CV, brief cover letter, certified certificates and referees' names and phone numbers. Email it to kcmcadmin@kcmc.ac.tz or hand it in at the KCMC Administration Office, Moshi, before 10 January 2027 at 3:30 PM. Applying is free: never pay anyone for a job."
  },
  {
    title: "Sales Channel Performance & Insights Analyst",
    org: "Halotel Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-01",
    link: "",
    field: "Sales Analysis & Research",
    sector: ["ict", "sales"],
    summary: "Study how Halotel's agents, dealers and other sales channels perform, track telecom policy changes and turn the data into reports for management.",
    requirements: [
      "Bachelor's degree in Business, Sales, Marketing, Economics or similar",
      "Experience in market research, sales channel or policy analysis",
      "Comfortable with large data sets and tools such as Excel or SPSS",
      "Strong reports and presentations in Word and PowerPoint",
      "Ready to travel to regions and branches"
    ],
    howToApply: "Email your CV to hr@halotel.co.tz and krisgamba@gmail.com before 1 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Civil Engineer",
    org: "Northern Engineering Works Limited (NEWL)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-05",
    link: "",
    field: "Civil Engineering",
    sector: "engineering",
    summary: "Design projects, inspect sites, prepare estimates and manage budgets and schedules in the company's Projects department.",
    requirements: [
      "Tanzanian citizen",
      "Diploma or degree in Civil Engineering",
      "Registered as a Professional Engineer with ERB",
      "Around 10 years of experience strongly preferred",
      "Uses AutoCAD Civil 3D, MicroStation or similar design software"
    ],
    howToApply: "Email an application letter addressed to the Managing Director, with your CV and copies of certificates, to hr@newl.co.tz before 5 January 2027. Postal address: Managing Director, P.O. Box 7026, Arusha. If you hear nothing within 5 days after the deadline, take it that you were not selected. Applying is free: never pay anyone for a job."
  },
  {
    title: "IT Officer",
    org: "BMG Group",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-03",
    link: "",
    field: "ICT",
    sector: "ict",
    summary: "Look after the company's computers, networks, servers and Microsoft 365, give user support and keep systems secure and backed up.",
    requirements: [
      "Tanzanian citizen",
      "Degree in IT, Computer Science, Information Systems or Computer Engineering",
      "At least 2 years in IT operations and support",
      "Hands-on with Windows, Microsoft 365 and network administration",
      "CCNA, CompTIA, Microsoft or ITIL certificates are a plus"
    ],
    howToApply: "Email your CV to recruitment@bmggroup.co.tz by 3 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "CFS Data Clerk",
    org: "Maersk Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-04",
    link: "https://maersk.wd3.myworkdayjobs.com/Maersk_Careers/job/Tanzania-Dar-Es-Salaam-80491/CFS-Data-Clerk_R206987-1",
    field: "Operations & Data Entry",
    sector: ["logistics", "admin"],
    summary: "Support daily container freight station and warehouse work by entering data, keeping records and preparing operations reports.",
    requirements: [
      "Accurate with data entry and record keeping",
      "Good at organising documents and reports",
      "Experience in admin or warehouse operations support is useful"
    ],
    howToApply: "Apply online on the Maersk careers portal (link above) with a tailored CV and a one-page cover letter before 4 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Coordinator of Development Partners Group (DPG) Secretariat",
    org: "UNDP Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-05",
    link: "https://estm.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/38830",
    field: "Development Cooperation",
    sector: "ngo",
    summary: "Run the secretariat that links development partners with the Government of Tanzania, advising on aid effectiveness and organising high-level meetings.",
    requirements: [
      "Master's degree in Social Sciences, Economics or International Development (or a Bachelor's plus 2 more years of experience)",
      "5 years of experience with a Master's, or 7 with a Bachelor's",
      "Has worked with donors and government, ideally Ministries of Finance",
      "Fluent in English and Swahili",
      "Open to internal and external applicants"
    ],
    howToApply: "Apply online on the UNDP careers portal (link above) with your CV or P11, a one-page cover letter and copies of certificates before 5 January 2027. UNDP never charges a fee at any stage."
  },
  {
    title: "Head Billing & Provisioning",
    org: "Airtel Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-31",
    link: "https://erey.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/972",
    field: "Telecom Operations",
    sector: ["ict", "admin"],
    summary: "Lead prepaid and post-paid line activation, enterprise billing and complaint handling, improving processes and controls across the business.",
    requirements: [
      "Degree or postgraduate degree in an operations field (MBA preferred)",
      "7 years of relevant experience",
      "At least 4 years in telecom or BPO (a must)"
    ],
    howToApply: "Apply online on the Airtel Tanzania careers portal (link above) with a CV and short cover letter before 31 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Head Distribution",
    org: "Airtel Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-29",
    deadline: "2027-01-31",
    link: "https://erey.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/967",
    field: "Sales & Distribution",
    sector: ["ict", "sales"],
    summary: "Plan and lead Airtel's nationwide distribution network, managing distributors and dealers, tracking sales KPIs and keeping the network compliant.",
    requirements: [
      "Bachelor's degree in Business Administration or Commerce",
      "10+ years in distribution, sales or channel management in FMCG, telecom or retail",
      "Proven team leader with strong business sense",
      "Strong analytical and relationship-building skills"
    ],
    howToApply: "Apply online on the Airtel Tanzania careers portal (link above) with a CV and short cover letter before 31 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "AI Creative & Visual Storyteller",
    org: "Promptly Innovations Ltd",
    location: "Kijitonyama, Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-31",
    link: "",
    field: "Creative & Digital Content",
    sector: ["media", "ict"],
    summary: "Create cinematic videos, digital campaigns and short documentaries for a creative agency using AI image and video tools.",
    requirements: [
      "Hands-on with AI creative tools such as Midjourney, Runway, Kling and ChatGPT",
      "Good at prompt writing, video editing and visual storytelling",
      "A portfolio of past work is a must"
    ],
    howToApply: "Email your application and portfolio to info@promptly.co.tz before 31 December 2026, writing \"AI Creative & Visual Storyteller\" in the subject line. Office: Gem Plaza, 1st Floor, Makumbusho, Kijitonyama. Applying is free: never pay anyone for a job."
  },
  {
    title: "Office & Client Relations Assistant",
    org: "Promptly Innovations Ltd",
    location: "Kijitonyama, Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-31",
    link: "",
    field: "Office Administration & Client Service",
    sector: ["admin", "media"],
    summary: "Run the agency's front office, look after clients and help manage its social media pages.",
    requirements: [
      "Open to women aged 26 or below",
      "Diploma or degree in Business Administration, Marketing, Communications or similar",
      "Fluent in English and Kiswahili and good with computers",
      "Keen interest in digital content"
    ],
    howToApply: "Email your application to info@promptly.co.tz before 31 December 2026, writing \"Office & Client Relations Assistant\" in the subject line. Office: Gem Plaza, 1st Floor, Makumbusho, Kijitonyama. Applying is free: never pay anyone for a job."
  },
  {
    title: "Information Officer - Volunteer (4 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam / Malya (Mwanza)",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Journalism & Public Relations",
    sector: "media",
    gov: true,
    summary: "A one-year renewable volunteer placement for young graduates in the Ministry's information and communication units, with a small transport and lunch allowance (not permanent employment).",
    requirements: [
      "Degree in Journalism, Mass Communication or Public Relations",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Assistant Information Officer II - Volunteer (3 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Journalism & Communication",
    sector: "media",
    gov: true,
    summary: "A one-year renewable volunteer placement for diploma holders in government communication and information work, with a small transport and lunch allowance.",
    requirements: [
      "Diploma in Journalism or Mass Communication",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Culture Officer II - Volunteer (2 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Culture & Heritage",
    sector: "other",
    gov: true,
    summary: "A one-year renewable volunteer placement at the African Liberation Heritage Centre, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Cultural Heritage Management, Cultural Tourism, Diplomatic and Military History, or Theatre and Film",
      "Film shooting and production skills are a plus",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Quantity Surveyor II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Quantity Surveying",
    sector: "engineering",
    gov: true,
    summary: "A one-year renewable volunteer placement in the Sports Development Division, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Quantity Surveying",
      "Registered as a graduate with the Architects and Quantity Surveyors Registration Board (AQRB)",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Economist II - Volunteer (4 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Economics, Planning and M&E",
    sector: "admin",
    gov: true,
    summary: "A one-year renewable volunteer placement in policy, planning and monitoring and evaluation, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Economics, Statistics, or Agricultural Economics and Agribusiness",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accounts Officer II - Volunteer (3 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Accounting",
    sector: "banking",
    gov: true,
    summary: "A one-year renewable volunteer placement in the finance unit and the Tanzania Culture and Arts Fund, with a small transport and lunch allowance.",
    requirements: [
      "Degree or Advanced Diploma in Accountancy, or NBAA Intermediate Certificate (Module D)",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Internal Audit Officer - Volunteer (2 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Internal Audit",
    sector: "banking",
    gov: true,
    summary: "A one-year renewable volunteer placement in internal audit, with a small transport and lunch allowance.",
    requirements: [
      "Degree or Advanced Diploma in Accountancy, or NBAA Intermediate Certificate (Module D)",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "ICT Officer II (Programmer) - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Software Development",
    sector: "ict",
    gov: true,
    summary: "A one-year renewable volunteer placement as a programmer in the Ministry's ICT unit, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Software Engineering, Software Development or Computer Science",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Foreign Service Officer II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "International Relations",
    sector: "admin",
    gov: true,
    summary: "A one-year renewable volunteer placement at the African Liberation Heritage Centre, with a small transport and lunch allowance.",
    requirements: [
      "Degree in International Relations",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Games and Sports Development Officer II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Malya, Kwimba (Mwanza)",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Physical Education & Sports",
    sector: "education",
    gov: true,
    summary: "A one-year renewable volunteer placement at Malya College of Sports Development, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Physical Education and Sports",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Trade Officer II - Volunteer (4 posts)",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam / Malya (Mwanza)",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Marketing, Business & Entrepreneurship",
    sector: "sales",
    gov: true,
    summary: "A one-year renewable volunteer placement in marketing, business development and arts loans, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Business Administration (Marketing, Entrepreneurship or Finance)",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Planning Officer II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Planning",
    sector: "admin",
    gov: true,
    summary: "A one-year renewable volunteer placement at the Tanzania Culture and Arts Fund, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Planning",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Office Management Officer - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Office Management & Secretarial",
    sector: "admin",
    gov: true,
    summary: "A one-year renewable volunteer placement running office work at the Tanzania Culture and Arts Fund, with a small transport and lunch allowance.",
    requirements: [
      "Degree in Secretarial Studies",
      "Shorthand in Kiswahili and English at 80 words per minute",
      "Computer skills: Word, Excel, PowerPoint, email and Publisher",
      "Tanzanian citizen aged 18 to 35, not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Records Management Assistant II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Records Management",
    sector: "admin",
    gov: true,
    summary: "A one-year renewable volunteer placement handling records at the Tanzania Culture and Arts Fund, with a small transport and lunch allowance.",
    requirements: [
      "Diploma (NTA Level 6) in Records Management",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Driver II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Driving",
    sector: "logistics",
    gov: true,
    summary: "A one-year renewable volunteer placement as a driver for the Tanzania Culture and Arts Fund, with a small transport and lunch allowance.",
    requirements: [
      "Form IV certificate",
      "Class C or E driving licence",
      "Basic Driving Course from VETA or NIT",
      "Tanzanian citizen aged 18 to 35, not employed by any public institution since leaving school",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Civil Engineer II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Civil Engineering",
    sector: "engineering",
    gov: true,
    summary: "A one-year renewable volunteer placement for a civil engineer in the Ministry's internal audit unit, with a small transport and lunch allowance.",
    requirements: [
      "BSc in Civil Engineering",
      "Registered with the Engineers Registration Board (ERB)",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since graduating",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Electrical Technician II - Volunteer",
    org: "Ministry of Information, Culture, Arts and Sports",
    location: "Dodoma / Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Electrical",
    sector: "engineering",
    gov: true,
    summary: "A one-year renewable volunteer placement looking after electrical work for the Administration and HR division, with a small transport and lunch allowance.",
    requirements: [
      "Ordinary Diploma in electrical work, Trade Test Grade I (Electrical), or Form IV/VI plus 3/2 years of electrical training",
      "Tanzanian citizen aged 18 to 35",
      "Not employed by any public institution since finishing studies",
      "Two guarantors who are public servants, plus three referees"
    ],
    howToApply: "Send an application letter and an up-to-date CV (postal address, email and phone) with three referees to the Permanent Secretary, Ministry of Information, Culture, Arts and Sports, by post or by email to barua@michezo.go.tz before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Regional Shop Manager",
    org: "Airtel Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-31",
    link: "https://erey.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/971",
    field: "Retail & Sales Management",
    sector: ["ict", "sales"],
    summary: "Lead Airtel shops and partner shops in a region, growing sales, keeping service standards high and coaching the shop teams.",
    requirements: [
      "Degree in Business Administration, Administration or Materials Management",
      "At least 5 years in retail",
      "At least 2 years in telecoms",
      "Proven management skills",
      "Strong IT and communication skills"
    ],
    howToApply: "Apply online on the Airtel Tanzania careers portal (link above) with your CV and a one-page cover letter by 31 January 2027."
  },
  {
    title: "Sales Executive Officer (Bancassurance)",
    org: "Jubilee Life Insurance (Jubilee Group)",
    location: "Mwanza",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Insurance Sales",
    sector: ["banking", "sales"],
    summary: "Sell Jubilee life insurance products to customers inside partner banks in Mwanza and reach monthly sales targets.",
    requirements: [
      "Diploma or degree in Sales, Marketing, Business Administration or similar",
      "Sales experience, ideally in insurance, banking or financial services",
      "Good at talking with customers and building lasting relationships",
      "Self-driven and focused on results",
      "Fluent in English and Swahili"
    ],
    howToApply: "Email your CV to elias.wilson@jubileelifeinsurance.co.tz by 6 January 2027. For more information call +255 755 309 788. Applying is free: never pay anyone for a job."
  },
  {
    title: "Graphic Designer, Photographer & Live Streaming Specialist (Internship)",
    org: "Dar es Salaam Stock Exchange (DSE)",
    location: "Dar es Salaam",
    type: "internship",
    posted: "2026-12-28",
    deadline: "2027-01-05",
    link: "",
    field: "Graphic Design & Media",
    sector: ["media", "banking"],
    summary: "Internship creating designs, photos and videos for DSE and running live streams of its events, AGMs and webinars.",
    requirements: [
      "Diploma or degree in Graphic Design, Photography, Multimedia, Mass Communication or similar",
      "Practical experience in graphic design and photography",
      "Able to run live streams with tools such as OBS, vMix or ATEM",
      "Good with Photoshop, Illustrator, InDesign, Lightroom and Premiere Pro",
      "A portfolio of your past work is a must"
    ],
    howToApply: "Email your CV, cover letter, portfolio and copies of academic and professional certificates to info@dse.co.tz by 5 January 2027."
  },
  {
    title: "Marketing Manager's Assistant",
    org: "Eternal Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-02",
    link: "",
    field: "Marketing",
    sector: ["media", "sales"],
    summary: "Support the marketing manager with daily work, promotions, sales support, market research and project follow-up.",
    requirements: [
      "Diploma or bachelor's degree, ideally in Business, Marketing or similar",
      "Good communication and coordination skills",
      "Comfortable with Microsoft Office, including Word and Excel",
      "Fluent in English; Swahili is a plus",
      "Responsible, proactive and works well in a team"
    ],
    howToApply: "Send your CV by WhatsApp to the hiring manager on +255 746 461 261 by 2 January 2027."
  },
  {
    title: "Graphic Designer & Digital Media Officer",
    org: "Jume & Company Ltd (for a livestock company)",
    location: "Mlandizi, Pwani",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Graphic Design & Digital Marketing",
    sector: ["media", "agriculture"],
    summary: "Create designs, photos, videos and social media content for a livestock company's NASSAD and CENTRAL CHICKS brands and keep the brand look consistent.",
    requirements: [
      "Diploma or degree in Graphic Design, Multimedia, Digital Marketing or similar",
      "At least 2 years of relevant work experience",
      "Good with Photoshop, Illustrator, InDesign and Premiere Pro or similar tools",
      "Experience running Facebook, Instagram, TikTok and YouTube pages",
      "A portfolio of design, photo and video work is required"
    ],
    howToApply: "Email your CV and portfolio to recruitment@jume.co.tz with the subject \"GRAPHIC DESIGNER & DIGITAL MEDIA OFFICER\" by 6 January 2027. Only shortlisted candidates will be contacted. Enquiries: +255 791 290 291."
  },
  {
    title: "Hotel Receptionist",
    org: "Rufiji Sharp Target Hotel",
    location: "Ikwiriri, Rufiji",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-30",
    link: "",
    field: "Hotel Front Office",
    sector: "hospitality",
    summary: "Welcome and serve guests at the front desk of a hotel in Ikwiriri, Rufiji.",
    requirements: [
      "Degree or diploma in Communication or Languages",
      "Very good spoken English",
      "Willing to live in Ikwiriri"
    ],
    howToApply: "Call the hotel's Human Resources Manager on +255 772 575 974 by 30 December 2026."
  },
  {
    title: "Chef",
    org: "Rufiji Sharp Target Hotel",
    location: "Ikwiriri, Rufiji",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-30",
    link: "",
    field: "Kitchen & Food Production",
    sector: "hospitality",
    summary: "Cook a wide range of dishes for guests in the kitchen of a hotel in Ikwiriri, Rufiji.",
    requirements: [
      "Experience cooking many different kinds of dishes",
      "Careful, professional and disciplined in the kitchen",
      "Willing to live in Ikwiriri"
    ],
    howToApply: "Call the hotel's Human Resources Manager on +255 772 575 974 by 30 December 2026."
  },
  {
    title: "Food and Beverage Services",
    org: "Rufiji Sharp Target Hotel",
    location: "Ikwiriri, Rufiji",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-30",
    link: "",
    field: "Food & Beverage Service",
    sector: "hospitality",
    summary: "Serve food and drinks to guests at a hotel in Ikwiriri, Rufiji.",
    requirements: [
      "Experience working in a 3-star to 5-star hotel",
      "Willing to live in Ikwiriri"
    ],
    howToApply: "Call the hotel's Human Resources Manager on +255 772 575 974 by 30 December 2026."
  },
  {
    title: "Housekeeping",
    org: "Rufiji Sharp Target Hotel",
    location: "Ikwiriri, Rufiji",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-30",
    link: "",
    field: "Housekeeping",
    sector: "hospitality",
    summary: "Keep guest rooms and hotel areas clean and ready at a hotel in Ikwiriri, Rufiji.",
    requirements: [
      "Hospitality training or hands-on hotel experience",
      "Experience in a 3-star to 5-star hotel is preferred",
      "Willing to live in Ikwiriri"
    ],
    howToApply: "Call the hotel's Human Resources Manager on +255 772 575 974 by 30 December 2026."
  },
  {
    title: "Regional Manager GS Network Operations",
    org: "Qatar Airways",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-10",
    link: "https://careers.qatarairways.com/global/JobDetail/Regional-Manager-GS-Network-Operations-Dar-Es-Salaam/68939",
    field: "Aviation & Airport Operations",
    sector: "logistics",
    summary: "Senior role based in Dar es Salaam leading the airline's airport ground services across East Africa, including safety, service quality, budgets and opening new stations.",
    requirements: [
      "Bachelor's degree and 8 years of relevant experience, or high school/vocational level and 9 years",
      "Strong background in airline and airport operations, including management",
      "Good knowledge of ground handling and airline service standards",
      "Proven skill in leading and coaching teams",
      "Excellent English, spoken and written"
    ],
    howToApply: "Apply online on the Qatar Airways careers portal (link above) by 10 January 2027 (reference 260000FJ)."
  },
  {
    title: "Communication Officer",
    org: "Hakizetu Women and Youth Organization",
    location: "Mwanza",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-10",
    link: "",
    field: "Communications & Media",
    sector: ["ngo", "media"],
    summary: "Tell the stories of a youth-led NGO in Nyasaka, Mwanza through video, photos, design, social media and its website.",
    requirements: [
      "Experience shooting and editing video",
      "Photography skills for events and field work",
      "Able to design posters, reports and social media graphics",
      "Experience planning and running social media pages",
      "Able to update and look after a website"
    ],
    howToApply: "Email your CV, cover letter and portfolio to procurement@hakizetu.org by 10 January 2027."
  },
  {
    title: "Agronomist",
    org: "Amis Fresh",
    location: "Njombe / Iringa",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-15",
    link: "",
    field: "Agronomy",
    sector: "agriculture",
    summary: "Look after avocado farms for a fresh-produce exporter in Njombe and Iringa, guiding field teams on crop care and sustainable production.",
    requirements: [
      "At least 3 years of hands-on avocado farming experience",
      "Good knowledge of crop care, pests and diseases",
      "Able to lead and organise field teams",
      "Good communication and problem-solving skills",
      "Women are strongly encouraged to apply"
    ],
    howToApply: "Email your updated CV and copies of all academic certificates to info@amisfresh.com by 15 January 2027."
  },
  {
    title: "Programme Operations Technical Advisor",
    org: "Frankfurt Zoological Society (FZS)",
    location: "Nyerere National Park, Morogoro",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-15",
    link: "https://zoologisch.jobs.personio.de/job/2952047?_pc=3489203",
    field: "Conservation Operations",
    sector: ["ngo", "admin"],
    summary: "Permanent role for Tanzanians running field camps, logistics, budgets and reports for a conservation programme in Nyerere National Park, working with TANAPA.",
    requirements: [
      "Degree in Natural Resources Management; a master's is preferred",
      "Experience running conservation work in large protected areas in Tanzania",
      "Fluent in English and Kiswahili, with good computer skills",
      "Valid driving licence and a clean driving record",
      "Ready to live and work in a remote area"
    ],
    howToApply: "Apply online on the FZS careers portal (link above) by 15 January 2027 with a cover letter, detailed CV and contacts of three references. Open to Tanzanian nationals."
  },
  {
    title: "Service Engineer (Electrical)",
    org: "Jume & Company Ltd (for a Cummins generator distributor)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Electrical Engineering",
    sector: "engineering",
    summary: "Find and fix electrical faults in Cummins generators and engines, do preventive maintenance and visit customer sites.",
    requirements: [
      "Bachelor's degree in Electrical Engineering",
      "At least 5 years in electrical maintenance and repair",
      "Able to read schematics and use diagnostic tools",
      "Cummins or generator experience is a plus",
      "Valid driving licence and willing to travel"
    ],
    howToApply: "Email your CV to recruitment@jume.co.tz with the subject \"Service Engineer\" by 6 January 2027. Only shortlisted candidates will be contacted."
  },
  {
    title: "Executive Assistant - Operations & Strategy",
    org: "Jume & Company Ltd (for a livestock company)",
    location: "Mlandizi, Pwani",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Executive Support & Business Analysis",
    sector: ["admin", "agriculture"],
    summary: "Support the General Manager and Managing Director by preparing reports and dashboards, tracking targets and following up on decisions and projects.",
    requirements: [
      "Bachelor's degree in Business Administration, Economics, Finance, Project Management or similar",
      "At least 3 years in executive support, operations or management reporting",
      "Strong Excel, report writing and presentation skills",
      "Fluent in English and Kiswahili",
      "Manufacturing, FMCG or agribusiness experience is a plus"
    ],
    howToApply: "Email your CV to recruitment@jume.co.tz with the subject \"Executive Assistant - Operations & Strategy\" by 6 January 2027. Only shortlisted candidates will be contacted."
  },
  {
    title: "Assistant Transport & Fleet Manager",
    org: "Jume & Company Ltd (for a livestock company)",
    location: "Mlandizi, Pwani",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-06",
    link: "",
    field: "Transport & Fleet Management",
    sector: ["logistics", "agriculture"],
    summary: "Help run a company vehicle fleet: deliveries, workshop repairs, fuel control, GPS tracking and fleet reports.",
    requirements: [
      "Diploma or degree in Automobile or Mechanical Engineering, Transport, Logistics or similar",
      "At least 3 years in fleet, transport or workshop management",
      "Good technical knowledge of commercial vehicles and diesel engines",
      "Experience with GPS fleet systems such as CARTRACK, WIALON or FLEETIO",
      "Good at analysing costs and writing reports"
    ],
    howToApply: "Email your CV to recruitment@jume.co.tz with the subject \"Assistant Transport & Fleet Manager\" by 6 January 2027."
  },
  {
    title: "Budget & Reporting Manager",
    org: "TotalEnergies Marketing Tanzania Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-04",
    link: "https://jobs.totalenergies.com/en_US/careers/JobDetail/BUDGET-REPORTING-MANAGER/88972",
    field: "Accounting & Finance",
    sector: ["mining", "banking"],
    summary: "Lead budgeting, monthly closing in SAP and financial reports to head office, and track costs, margins and investments for the fuel company.",
    requirements: [
      "Bachelor's degree in Accounting or Finance",
      "CPA or ACCA is required",
      "At least 5 to 6 years working in finance",
      "Hands-on with SAP (FI, MM, SD) and strong in Excel",
      "Good communication and people skills"
    ],
    howToApply: "Apply online on the TotalEnergies careers portal (link above) with your CV and a short cover letter by 4 January 2027."
  },
  {
    title: "Hub Manager",
    org: "Airtel Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-31",
    link: "https://erey.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/970",
    field: "Retail & Sales Management",
    sector: ["ict", "sales"],
    summary: "Manage a group of Airtel shops, leading supervisors to hit sales targets, keep customers happy and follow company rules.",
    requirements: [
      "Advanced diploma or degree in Accountancy, Materials Management or Business Administration",
      "At least 4 years in retail",
      "At least 2 years in telecoms",
      "Proven management skills",
      "Strong IT and communication skills"
    ],
    howToApply: "Apply online on the Airtel Tanzania careers portal (link above) with your CV and a short cover letter by 31 January 2027."
  },
  {
    title: "Business Development and Tender Officer (2 posts)",
    org: "SF Group of Companies Ltd",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-28",
    deadline: "2027-01-05",
    link: "",
    field: "Business Development & Tenders",
    sector: "sales",
    summary: "Win new business by preparing tender bids, checking pricing and risks, and building relationships with current and new clients.",
    requirements: [
      "Bachelor's degree in Accounting, Finance, Marketing or another business field",
      "At least 3 years of experience",
      "Able to handle complex projects and several tasks at once",
      "Strong communication and time management",
      "An MBA is a plus"
    ],
    howToApply: "Email your CV only to recruitment@sfgroup.co.tz by 5 January 2027. Only shortlisted candidates will be contacted."
  },
  {
    title: "Maintenance Manager",
    org: "Mapinga Premium Foods (MPF)",
    location: "Bagamoyo, Pwani",
    type: "job",
    posted: "2026-12-28",
    deadline: "2026-12-31",
    link: "",
    field: "Maintenance Engineering",
    sector: ["engineering", "other"],
    summary: "Lead the maintenance team at a food factory in Mapinga, keeping machines, utilities and refrigeration running reliably.",
    requirements: [
      "Bachelor's degree in Mechanical, Electrical or Mechatronics Engineering",
      "8 to 10 years in engineering, including 3 years as a manager",
      "Experience in food manufacturing, FMCG or industrial production",
      "Strong in preventive and predictive maintenance",
      "Knows CMMS, spare parts control and root cause analysis"
    ],
    howToApply: "Email your CV to careers@mapingapremiumfoods.com by 31 December 2026."
  },
  {
    title: "Senior Manager, Innovation",
    org: "Mwanga Hakika Bank",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2026-12-27",
    link: "https://www.careers-page.com/mwanga-hakika-bank/job/3W7V887V",
    field: "Digital Banking & Innovation",
    sector: ["banking", "ict"],
    summary: "Lead the bank's innovation team in turning ideas and partner needs into digital products, from pilot to full launch, reporting to the Head of Innovation and Business Development.",
    requirements: [
      "Bachelor's degree in Computer Science, IT, Engineering, Business or a related field",
      "5 to 7 years in digital banking, fintech, mobile money or payments, with 3 or more years leading a product team",
      "Has taken at least two digital financial products from idea to full scale",
      "Hands-on with API integrations, partner onboarding and channels such as USSD, cards and QR",
      "Knows Bank of Tanzania digital finance rules, AML/CFT and data protection law"
    ],
    howToApply: "Apply online on the Mwanga Hakika Bank careers page (link above) by 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Merchant Development Officer (4 posts)",
    org: "HaloPesa",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2026-12-27",
    link: "",
    field: "Sales & Business Development",
    sector: ["banking", "sales"],
    summary: "Grow the HaloPesa merchant network by signing up, activating and keeping businesses that accept mobile money payments, and help them do more transactions.",
    requirements: [
      "Bachelor's degree in Business, Marketing, Commerce, Economics, Finance or similar",
      "Experience in mobile money, fintech, banking or business development",
      "Has managed a merchant portfolio or digital payment products",
      "Understands how mobile money and payment systems work",
      "Good with Excel, PowerPoint and business reports"
    ],
    howToApply: "Email your CV to recruitment@halopesa.co.tz by 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Site Reliability Engineer - Observability",
    org: "HaloPesa",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2026-12-27",
    link: "",
    field: "ICT",
    sector: ["ict", "banking"],
    summary: "Build and automate the monitoring tools (metrics, logs and alerts) that keep HaloPesa's mobile money services running; open to interns and junior full-time engineers.",
    requirements: [
      "Diploma or degree in IT, Computer Science, Engineering or similar, or equal practical experience",
      "Basics of Linux, networking, Docker or Kubernetes, databases and Git",
      "Some Bash or Python scripting and exposure to a monitoring or logging tool",
      "Curious, careful and a good team player",
      "School, home lab or personal projects count as experience"
    ],
    howToApply: "Email your CV, with your projects and any GitHub or portfolio link, to recruitment@halopesa.co.tz by 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "ICT, Coding & Digital Learning Teacher",
    org: "Compass Schools",
    location: "Kigamboni, Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2026-12-31",
    link: "",
    field: "Teaching & ICT",
    sector: ["education", "ict"],
    summary: "Teach ICT, coding and digital skills to nursery and primary pupils at a school in Kigamboni (1 post).",
    requirements: [
      "Diploma or degree in ICT, Computer Science or similar, plus a teaching qualification",
      "Able to teach coding with Scratch and ScratchJr",
      "Good with computers, Microsoft Office and AI tools",
      "Can teach internet safety and responsible digital use",
      "Knows the MoEST/TIE curriculum and lesson planning"
    ],
    howToApply: "Email your application letter and CV to comnews77@gmail.com before 31 December 2026. For questions call 0769 600 806, 0746 101 124 or 0753 600 886. Applying is free: never pay anyone for a job."
  },
  {
    title: "Nursery Assistant Teacher (2 posts)",
    org: "Compass Schools",
    location: "Kigamboni, Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2026-12-31",
    link: "",
    field: "Early Childhood Education",
    sector: "education",
    summary: "Help run nursery classes at a school in Kigamboni, preparing learning materials and supporting play-based lessons for young children.",
    requirements: [
      "Certificate or diploma in Early Childhood Education, Nursery Teaching or Childcare",
      "Good spoken English",
      "Understands how young children learn through play",
      "Knows child safety and hygiene",
      "Montessori experience is a plus"
    ],
    howToApply: "Email your application letter and CV to comnews77@gmail.com before 31 December 2026. For questions call 0769 600 806, 0746 101 124 or 0753 600 886. Applying is free: never pay anyone for a job."
  },
  {
    title: "Chief Finance Officer",
    org: "Iringa Hope",
    location: "Iringa",
    type: "job",
    posted: "2026-12-27",
    deadline: "2027-01-07",
    link: "",
    field: "Accounting & Finance",
    sector: ["ngo", "banking"],
    summary: "Head the finances of an NGO that brings financial services, training and farm inputs to rural families in Iringa and Njombe, covering budgets, reports, audits and donor funds.",
    requirements: [
      "Degree in Accounting or Finance plus CPA (T) or an equal international qualification",
      "At least 5 years of relevant experience, 3 of them in senior finance leadership",
      "Experience with donor reporting and grants management",
      "Good knowledge of Tanzanian and international finance rules",
      "Fluent in English and Kiswahili and comfortable with financial technology"
    ],
    howToApply: "Email your CV and relevant certificates to careers@iringahope.org with the subject \"Chief Finance Officer (CFO)\" before 7 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Intern Accountant",
    org: "The Pink Box Initiative",
    location: "Karatu, Arusha",
    type: "internship",
    posted: "2026-12-27",
    deadline: "2026-12-31",
    link: "",
    field: "Accounting & Finance",
    sector: ["ngo", "banking"],
    summary: "Accounting internship at a youth-led organisation in Karatu, open only to people who already live in Karatu District.",
    requirements: [
      "Diploma or Bachelor's degree in Accounting, Finance or similar",
      "Must already live in Karatu District, Arusha",
      "Basic computer skills, especially Excel and Word",
      "Good with numbers, organised and a clear communicator",
      "Honest, careful and keen to learn"
    ],
    howToApply: "Email your CV and cover letter to recruitment@thepinkboxinitiative.or.tz by 31 December 2026. Website: www.thepinkboxinitiative.or.tz. Applying is free: never pay anyone for a job."
  },
  {
    title: "Librarian",
    org: "Macedonia Nursery and Primary School",
    location: "Tabata Segerea, Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2027-01-05",
    link: "",
    field: "Library & Information",
    sector: "education",
    summary: "Run the library of a nursery and primary school in Tabata Segerea (Bonyokwa), Dar es Salaam.",
    requirements: [
      "Bachelor's degree or diploma in Library and Information Studies, Library Science or Information Management",
      "At least 2 years working as a librarian"
    ],
    howToApply: "Email your CV, cover letter and academic certificates to info@macedoniaschools.ac.tz by 5 January 2027. For questions call 0677 047 699 or 0677 047 701. Applying is free: never pay anyone for a job."
  },
  {
    title: "Regional Operations Manager - Lake & Northern Zone",
    org: "Africa Healthcare Network (AHN)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-27",
    deadline: "2027-01-03",
    link: "",
    field: "Healthcare Management",
    sector: "health",
    summary: "Lead 3 to 7 dialysis centres in the Lake and Northern Zone, owning their profit and loss, quality of care, staff and growth, and reporting to the Country Director.",
    requirements: [
      "Bachelor's degree in a health-related field; a master's is preferred",
      "At least 5 years of relevant work experience",
      "Strong leader, communicator and problem solver",
      "Very good with MS Office",
      "Ready to travel 25% to 50% of the time within the zone"
    ],
    howToApply: "Email your CV and cover letter to hr.tanzania@ahn.africa with the subject \"Job Application: Regional Operations Manager - Lake & Northern Zone at AHN\" by 3 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Contract Specialist",
    org: "Karimjee Group",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2027-01-11",
    link: "",
    field: "Law / Legal",
    sector: "legal",
    summary: "Permanent full-time role drafting, reviewing and negotiating contracts across the Karimjee Group's businesses and advising teams on contract risks.",
    requirements: [
      "LL.B. degree and a registered Advocate with a valid practising certificate",
      "3 to 5 years drafting and negotiating contracts, including in-house work",
      "Experience with government tenders, FIDIC project contracts and logistics contracts",
      "Good knowledge of Tanzanian contract law, the Public Procurement Act and Incoterms",
      "Comfortable with contract management, e-signature and AI contracting tools"
    ],
    howToApply: "Email your application to recruitment@karimjee.com before 11 January 2027, 5:00 PM. Website: www.karimjee.com. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accounting Intern",
    org: "EITAN Business Solution Limited",
    location: "Kigamboni, Dar es Salaam",
    type: "internship",
    posted: "2026-12-27",
    deadline: "2027-01-02",
    link: "",
    field: "Accounting & Finance",
    sector: "banking",
    summary: "Six-month hands-on internship at a business and accounting consultancy in Kigamboni, keeping clients' books, filing records and doing bank reconciliations.",
    requirements: [
      "Certificate, diploma or bachelor's degree in Accounting",
      "Recent graduate at the start of your career",
      "Must live in Kigamboni, Dar es Salaam",
      "Good with Excel and accurate with numbers",
      "Can serve clients in both Kiswahili and English"
    ],
    howToApply: "Email your CV and copies of your academic certificates to info@eitan.co.tz by 2 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Graphic Designer & Digital Content Creator",
    org: "SkyConnect | SasaRide",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-27",
    deadline: "2027-01-02",
    link: "",
    field: "Graphic Design & Media",
    sector: ["media", "ict"],
    summary: "Full-time role designing social media, campaign, print and outdoor graphics and making reels and motion graphics for a tech and ride-hailing company.",
    requirements: [
      "Relevant diploma or degree",
      "Design experience with a portfolio of past work",
      "Skilled in Adobe creative tools, Canva Pro and CapCut",
      "AI tools, photography, video and advanced editing skills are a plus"
    ],
    howToApply: "Email your CV and portfolio (work samples and a short list of the design software you use) to career@skyconnect.co.tz by 2 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Group Finance Manager",
    org: "Favorite HR Services",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-30",
    link: "",
    field: "Accounting & Finance",
    sector: "banking",
    summary: "Lead the finance function of a group of companies, covering reporting, budgets, treasury, tax and financial controls across several business units.",
    requirements: [
      "Bachelor's degree in Accounting, Finance, Business Administration or a related field",
      "Professional qualification such as ACCA, CPA or CIMA; an MBA or finance master's is a plus",
      "8 to 10 years in finance and accounting, at least 5 of them in senior finance management",
      "Experience running finance across several subsidiaries or business units",
      "Strong skills in financial reporting, budgeting, treasury, tax and ERP systems"
    ],
    howToApply: "Email your application and CV to jobs@favoritegroup.co.tz before 30 December 2026. For more information call 0683 383 132, 0767 636 871, 0710 287 676 or 0750 048 993. International candidates may also apply. Applying is free: never pay anyone for a job."
  },
  {
    title: "Laboratory Technician",
    org: "Bright Future Schools",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-27",
    link: "",
    field: "Education & Laboratory",
    sector: "education",
    summary: "Run and look after the school science laboratory, preparing equipment and materials for practical lessons at the school in Msongola Ward, Ilala District.",
    requirements: [
      "Diploma in Laboratory Technology or an equivalent qualification from a recognised institution"
    ],
    howToApply: "Send your application letter, detailed CV and certified copies of academic certificates by WhatsApp to 0659 591 371 before 27 December 2026. Postal address: Bright Future Schools, P.O. Box 21691, Dar es Salaam. Applying is free: never pay anyone for a job."
  },
  {
    title: "Digital Media Coordinator - Radio Brands",
    org: "RJRGLEANER Communications Group",
    location: "Jamaica",
    type: "abroad",
    posted: "2026-12-24",
    deadline: "2027-01-06",
    link: "",
    field: "Digital Media & Communications",
    sector: "media",
    summary: "Run the online presence of the group's radio stations, producing posts, audio and video, engaging listeners online and handling the digital side of campaigns and events.",
    requirements: [
      "Associate or Bachelor's degree in Digital Media, Marketing, Communications, Journalism or a related field",
      "2 to 3 years of experience in content creation, social media or media production",
      "Skilled with tools such as Canva, CapCut, Adobe Premiere Pro or Adobe Audition",
      "Strong writing and editing skills and good knowledge of Jamaican culture and radio audiences",
      "Ready to work evenings, weekends and at events"
    ],
    howToApply: "Email your CV to recruitment@rjrgleaner.com before 6 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Senior Manager Enterprise Risk",
    org: "CRDB Bank PLC",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-07",
    link: "https://careers.crdbbank.co.tz/jobs",
    field: "Risk Management",
    sector: "banking",
    summary: "Head the bank's enterprise risk team, overseeing the group risk framework, risk appetite, stress testing, ICLAAP and risk reports to the Board.",
    requirements: [
      "Bachelor's degree in Finance, Economics, Accounting, Statistics, Risk Management or a related field",
      "At least 8 years in enterprise risk, risk reporting, audit or similar work, 3 of them as a manager",
      "Good knowledge of Bank of Tanzania rules, Basel, BCBS 239, ISO 31000 and COSO ERM",
      "Experience preparing Board-level risk reports and coordinating ICLAAP",
      "FRM, PRM, CIA, CFA, ACCA or CPA is an advantage"
    ],
    howToApply: "Apply online on the CRDB Bank careers portal with your CV, cover letter and certificates before 7 January 2027. CRDB does not charge any fee: never pay anyone for a job."
  },
  {
    title: "Senior Specialist Corporate Development & Strategy",
    org: "CRDB Bank PLC",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-06",
    link: "https://careers.crdbbank.co.tz/jobs",
    field: "Strategy & Business Development",
    sector: "banking",
    summary: "Help the bank's subsidiaries and affiliates plan and carry out their strategies, track their results and assess investment options through research and financial modelling.",
    requirements: [
      "Bachelor's degree in Finance, Economics, Business, Accounting, Banking or Strategic Management",
      "At least 4 years of experience in banking, finance, strategy or business development",
      "Experience working with many stakeholders and on cross-team projects",
      "Understanding of Bank of Tanzania rules, corporate governance and financial analysis",
      "A master's degree such as an MBA is an advantage"
    ],
    howToApply: "Apply online on the CRDB Bank careers portal with a short CV and cover letter before 6 January 2027. CRDB does not charge any fee: never pay anyone for a job."
  },
  {
    title: "Senior Specialist Process Design & Workflow Integration",
    org: "CRDB Bank PLC",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-06",
    link: "https://careers.crdbbank.co.tz/jobs",
    field: "Business Process & ICT",
    sector: ["banking", "ict"],
    summary: "Redesign the bank's business processes, connect them smoothly with its systems and lead the change work that gets staff to adopt them.",
    requirements: [
      "Bachelor's degree in IT, Computer Science, Data Science, Business Information Systems, Engineering or a related field",
      "At least 4 years in process improvement, change management or digital transformation",
      "Knowledge of workflow automation tools and business process management systems",
      "Experience in banking or telecoms is preferred",
      "Lean, Six Sigma or project management certification is an advantage"
    ],
    howToApply: "Apply online on the CRDB Bank careers portal with a short CV and a one-page cover letter before 6 January 2027. CRDB does not charge any fee: never pay anyone for a job."
  },
  {
    title: "Treasury Accountant",
    org: "TotalEnergies Marketing Tanzania Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-04",
    link: "https://jobs.totalenergies.com/en_US/careers/JobDetail/Treasury-Accountant/88902",
    field: "Accounting",
    sector: ["mining", "banking"],
    summary: "Handle the company's supplier and tax payments, letters of credit, foreign currency deals, bank reconciliations and monthly treasury reports.",
    requirements: [
      "Bachelor's degree in Accounting or Finance",
      "CPA or ACCA (required)",
      "At least 3 years of accounting experience",
      "Good with SAP and Microsoft Excel, Word, PowerPoint and Power BI",
      "Strong communication skills and close attention to detail"
    ],
    howToApply: "Apply online on the TotalEnergies careers portal with a short CV and a one-page cover letter before 4 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Branch Manager - Zanzibar Branch",
    org: "Diamond Trust Bank (DTB)",
    location: "Zanzibar",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-31",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Run the bank's Zanzibar branch, growing deposits, customers and fee income while leading the team and keeping operations within Bank of Tanzania rules.",
    requirements: [
      "Degree or advanced diploma in Business Administration, Banking, Finance or Marketing",
      "At least 5 years of relevant experience, 3 of them as a manager in sales or business development",
      "A master's degree in a related field is an advantage",
      "Good knowledge of branch operations, digital banking and AML rules",
      "Strong leadership, sales and communication skills"
    ],
    howToApply: "Email your application letter and CV to recruitment2026@diamondtrust.co.tz before 31 December 2026. Bank website: www.diamondtrust.co.tz. Applying is free: never pay anyone for a job."
  },
  {
    title: "Chief Accountant",
    org: "Shree Hindu Mandal Schools",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-04",
    link: "",
    field: "Accounting",
    sector: ["education", "banking"],
    summary: "Lead the schools' finance team, handling daily accounts, monthly reports, reconciliations, tax compliance, budgets and audit preparation.",
    requirements: [
      "Bachelor's degree in Accounting, Finance or a related field",
      "At least 4 years of accounting experience",
      "ACCA, CPA or a similar qualification (full or partial) is an advantage",
      "Good with accounting software and Microsoft Excel",
      "Practical knowledge of Tanzanian tax laws and TRA compliance"
    ],
    howToApply: "Email your application letter, updated CV and supporting documents to ceo@edu.shm.or.tz and schools@edu.shm.or.tz with the subject \"Application - Chief Accountant\" before 4 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Junior Assistant Accountant",
    org: "Shree Hindu Mandal Schools",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-05",
    link: "",
    field: "Accounting",
    sector: ["education", "banking"],
    summary: "Support the schools' finance office with records, payments, reconciliations, monthly reports and tax compliance, and help coordinate routine maintenance.",
    requirements: [
      "Diploma or Bachelor's degree in Accounting or Finance (CPA is an advantage)",
      "At least 2 years of accounting or finance experience",
      "Good bookkeeping and organisation skills",
      "Comfortable with accounting software, Excel and TRA procedures",
      "Experience in a school finance office is a plus"
    ],
    howToApply: "Email your application letter and supporting documents to ceo@edu.shm.or.tz, aakash.ladwa@edu.shm.or.tz and schools@edu.shm.or.tz with the subject \"Application - Junior Assistant Accountant\" before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Project Manager - DIGIVIBE Tanzania Project",
    org: "World Vision Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-08",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational",
    field: "Project Management",
    sector: ["ngo", "ict"],
    summary: "Lead an EU-funded digital inclusion and civic-tech project across three regions, managing partners, budgets, sub-grants, reporting and the project team.",
    requirements: [
      "Bachelor's degree in Development Studies, Project Management, Governance, ICT, Economics or a related field",
      "At least 7 years managing donor-funded projects, 3 of them in a management or consortium role",
      "Experience with EU or similar institutional grants: budgets, procurement, reporting and audits",
      "Background in digital inclusion, governance, civic participation or youth programmes",
      "Experience leading teams and working with government, civil society and private partners"
    ],
    howToApply: "Apply online on the World Vision careers portal (search for Project Manager - DIGIVIBE) before 8 January 2027. Local applicants only. Applying is free: never pay anyone for a job."
  },
  {
    title: "Project Officer - DIGIVIBE Project",
    org: "World Vision Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-08",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational/job/Dar-es-Salaam-Tanzania-United-Republic-Of/Project-Officer---DIGIVIBE-Project_JR54835",
    field: "Project Management",
    sector: ["ngo", "ict"],
    summary: "Lead day-to-day field work for an EU-funded digital inclusion project in three regions: setting up community digital hubs, mobilising communities, running citizen feedback activities and reporting results.",
    howToApply: "Apply online on the World Vision careers portal (job reference JR54835) with a CV tailored to the role, a brief cover letter and copies of your certificates, before 8 January 2027. Local applicants only. World Vision does not charge any fee at any stage. Applying is free: never pay anyone for a job."
  },
  {
    title: "Driver - DIGIVIBE Project",
    org: "World Vision Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-08",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational/job/Dar-es-Salaam-Tanzania-United-Republic-Of/Driver---DIGIVIBE-Project_JR54832-1",
    field: "Driving & Transport",
    sector: ["ngo", "logistics"],
    summary: "Drive project staff, visitors and supplies safely between Dar es Salaam, Mwanza and Tanga, keep the vehicle in good condition and keep trip and fuel records accurate.",
    requirements: [
      "Form Four certificate plus an NIT or VETA advanced driving certificate",
      "Valid Tanzanian Class C driving licence (C1, C2 or C3)",
      "At least 3 years of professional driving with a clean safety record, including long trips",
      "Basic vehicle mechanics and good record keeping for logbooks and fuel",
      "NGO experience, first aid or defensive driving training is a plus"
    ],
    howToApply: "Apply online on the World Vision careers portal (job reference JR54832) with a CV tailored to the role, a brief cover letter and copies of your certificates, before 8 January 2027. Local applicants only. World Vision does not charge any fee at any stage. Applying is free: never pay anyone for a job."
  },
  {
    title: "Legal Advisor",
    org: "iTrust Finance Ltd",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-30",
    link: "https://itrust.app.n8n.cloud/form/46cd9e8d-85af-4eb5-bb1d-7ae27ebd6514",
    field: "Law / Legal",
    sector: ["legal", "banking"],
    summary: "Give legal, governance and company secretary support to an investment and lending firm, working on capital markets deals, IPOs and fund matters and reporting to the CEO.",
    requirements: [
      "Bachelor of Laws (LL.B.) from a recognised institution",
      "Advocate of the High Court of Tanzania with a valid practising certificate",
      "At least 5 years of legal experience, ideally in financial services or a law firm",
      "Strong in contract drafting, due diligence and corporate and regulatory advice",
      "Knowledge of IPOs, securities or investment funds is an advantage"
    ],
    howToApply: "Apply online through the iTrust Finance application form (link above) before 30 December 2026. Company website: www.itrust.co.tz. Applying is free: never pay anyone for a job."
  },
  {
    title: "Apartment Manager and Coordinator",
    org: "BMG Group",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-28",
    link: "",
    field: "Hospitality Management",
    sector: "hospitality",
    summary: "Run the daily operations of serviced apartments in Dar es Salaam, leading the front office, housekeeping, food and maintenance teams while keeping guests happy and costs under control.",
    requirements: [
      "Diploma or degree in Hospitality Management, Business Administration or a similar field",
      "At least 3 years in hotel, serviced apartment or hospitality operations",
      "Good leadership, team management and problem-solving skills",
      "Knowledge of budgeting and cost control is an advantage",
      "Tanzanian citizen living in Dar es Salaam"
    ],
    howToApply: "Email your CV and cover letter combined in one PDF to dngalula@bmggroup.co.tz between 24 and 28 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Grant Finance Officer - DIGIVIBE Project",
    org: "World Vision Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-08",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational/job/Dar-es-Salaam-Tanzania-United-Republic-Of/Grant-Finance-Officer--DIGIVIBE-Project_JR54833",
    field: "Accounting & Finance",
    sector: ["ngo", "banking"],
    summary: "Look after the finances of an EU-funded digital project: project accounts, budgets and cash forecasts, donor financial reports, and checks on partner and sub-grant spending.",
    requirements: [
      "Bachelor's degree in Accounting, Finance, Commerce or a related field",
      "CPA(T), ACCA or similar, or working towards it",
      "At least 3 years in accounting or grants finance, ideally with an NGO or donor project",
      "Skilled in budgets, reconciliations, variance analysis and accounting systems",
      "Experience with EU-funded grants is an advantage"
    ],
    howToApply: "Apply online on the World Vision careers portal (job reference JR54833) with a CV tailored to the role and a one-page cover letter, before 8 January 2027. World Vision does not charge any fee at any stage. Applying is free: never pay anyone for a job."
  },
  {
    title: "Project MEAL Officer - DIGIVIBE Project",
    org: "World Vision Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-08",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=DIGIVIBE",
    field: "Monitoring & Evaluation",
    sector: "ngo",
    summary: "Set up and run the monitoring, evaluation, accountability and learning system for an EU-funded digital inclusion project, from data quality checks and surveys to results reports for the donor.",
    requirements: [
      "Bachelor's degree in M&E, Statistics, Economics, Social Sciences, Public Health or a related field",
      "At least 5 years in MEAL, research or results-based management",
      "Experience with indicator frameworks, baseline and endline surveys and data quality checks",
      "Comfortable with KoBo or ODK, Excel and dashboards",
      "A master's degree or EU project experience is an advantage"
    ],
    howToApply: "Search DIGIVIBE on the World Vision careers portal and apply online for the Project MEAL Officer role with a short CV and a brief cover letter, before 8 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Water Supply Engineer",
    org: "Sihotech Engineering Company Limited",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-27",
    link: "",
    field: "Civil Engineering",
    sector: "engineering",
    summary: "Plan and design water supply systems and supervise their building, testing and handover, from pipelines and pumps to storage tanks.",
    requirements: [
      "Bachelor's degree in Civil, Water Resources or Water Supply Engineering",
      "Registered Professional Engineer with ERB",
      "At least 13 years in water supply, hydraulic systems or infrastructure projects",
      "Experience with pipeline networks, pumping systems and site supervision",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Email your CV, copies of academic certificates and proof of ERB registration to recruitment@sihotech.co.tz before 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Youth Training Officer",
    org: "Swisscontact",
    location: "Morogoro",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-05",
    link: "",
    field: "Vocational Training",
    sector: ["ngo", "education"],
    summary: "Organise and follow up youth vocational training in Morogoro region, working with training providers, checking quality in the field and reporting on progress.",
    requirements: [
      "Bachelor's degree in Community Development, Vocational Education, Rural Development, Entrepreneurship or similar",
      "At least 4 years in vocational skills, youth employment or training programmes",
      "Experience managing training providers, contracts and field monitoring",
      "Good English and Swahili, spoken and written",
      "Strong MS Word, Excel and PowerPoint skills"
    ],
    howToApply: "Email a short CV (1-2 pages), a cover letter and copies of your certificates to recruitment.set@swisscontact.org with the subject \"Youth Training Officer\" before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Community of Practice (CoP) Officer",
    org: "Swisscontact",
    location: "Iringa",
    type: "job",
    posted: "2026-12-24",
    deadline: "2027-01-05",
    link: "",
    field: "Vocational Training",
    sector: ["ngo", "education"],
    summary: "Bring together vocational trainers in Iringa into learning groups, run their meetings and workshops, and record and share what they learn.",
    requirements: [
      "Bachelor's degree in Education, Social Sciences, Community Development, Vocational Education or similar",
      "At least 4 years in vocational skills, training support or community facilitation",
      "Experience organising workshops or learning networks",
      "Good English and Swahili, spoken and written",
      "Strong MS Word, Excel and PowerPoint skills"
    ],
    howToApply: "Email a short CV (1-2 pages), a one-page cover letter and copies of your certificates to recruitment.set@swisscontact.org with the subject \"Community of Practice (CoP) Officer\" before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Intern - Chinese Businesses",
    org: "Bank of Africa Tanzania",
    location: "Dar es Salaam",
    type: "internship",
    posted: "2026-12-24",
    deadline: "2026-12-30",
    link: "",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Help a relationship manager grow and look after the bank's Chinese-speaking business customers, preparing credit files and checking customer risk.",
    requirements: [
      "Interest in commercial banking and credit analysis",
      "Able to read and analyse financial statements",
      "Good customer care and follow-up skills"
    ],
    howToApply: "Email your application to Recruitment@boatanzania.co.tz before 30 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Site Engineer",
    org: "Sihotech Engineering Company Limited",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-27",
    link: "",
    field: "Civil Engineering",
    sector: "engineering",
    summary: "Run daily work on water supply construction sites, checking pipelines, pumping stations and tanks are built to the drawings and standards.",
    requirements: [
      "Bachelor's degree in Civil or Water Resources Engineering",
      "Registered Professional Engineer with ERB",
      "At least 8 years in civil works, water supply or pipeline projects",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Email your CV, copies of academic certificates and proof of ERB registration to recruitment@sihotech.co.tz before 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Project Manager",
    org: "Sihotech Engineering Company Limited",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-24",
    deadline: "2026-12-27",
    link: "",
    field: "Civil Engineering",
    sector: "engineering",
    summary: "Lead large water supply projects from planning to handover, managing budgets, schedules, teams and quality and safety standards.",
    requirements: [
      "Bachelor's degree in Civil or Water Resources Engineering",
      "Registered Professional Engineer with ERB",
      "At least 12 years in construction, water supply or irrigation projects",
      "Proven record delivering large infrastructure projects",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Email your CV, copies of academic certificates and proof of ERB registration to recruitment@sihotech.co.tz before 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accountant - Bank Reconciliations",
    org: "GSG Energies",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-30",
    link: "",
    field: "Accounting & Finance",
    sector: ["mining", "banking"],
    summary: "Make sure the fuel company's station sales, bank and mobile money collections all match up, chasing missing deposits and preparing reconciliation reports.",
    requirements: [
      "Degree in Accounting or Finance (CPA(T) is a plus)",
      "At least 3 years in accounting or bank reconciliation work",
      "Good with Excel and accounting software",
      "Oil and gas experience is an advantage"
    ],
    howToApply: "Email your CV only to recruitment.tz@gsgenergies.com with the subject \"Accountant - Bank Reconciliations\" by 30 December 2026. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Yard Procurement Officer",
    org: "GSG Energies",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-30",
    link: "",
    field: "Procurement & Supply Chain",
    sector: ["mining", "logistics"],
    summary: "Buy and keep stock of truck spares, tyres, lubricants and yard supplies for a fuel company's fleet, at good prices and without delays.",
    requirements: [
      "Diploma or degree in Procurement and Supply (PSPTB registration preferred)",
      "At least 2 years in procurement, ideally in transport",
      "Honest, organised and a good negotiator",
      "Oil and gas experience is an advantage"
    ],
    howToApply: "Email your CV only to recruitment.tz@gsgenergies.com with the subject \"Yard Procurement Officer\" by 30 December 2026. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accountant (5 positions)",
    org: "CPJ Group Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-18",
    link: "",
    field: "Accounting & Finance",
    sector: ["banking", "sales"],
    summary: "Full-time accountant role at a trading company in Dar es Salaam, handling tax compliance, financial reports and account reconciliations.",
    requirements: [
      "Diploma or bachelor's degree in Accounting, Finance or a related field",
      "1 to 2 years of accounting work, ideally in a trading company",
      "Good knowledge of tax and tax compliance",
      "Skilled in financial reporting and reconciling accounts"
    ],
    howToApply: "Email your updated CV to cpjgrouptz@gmail.com with the subject \"Accountant\" on or before 18 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Digital Marketing Officer",
    org: "CPJ Group Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-18",
    link: "",
    field: "Digital Marketing",
    sector: "media",
    summary: "Run the company's social media pages, create content, plan digital marketing and manage paid online adverts (1 full-time position).",
    requirements: [
      "Experience managing company social media pages",
      "Able to create engaging content for online audiences",
      "Can plan and carry out digital marketing strategies",
      "Experience running and tracking online advert campaigns"
    ],
    howToApply: "Email your updated CV to cpjgrouptz@gmail.com with the subject \"Digital Marketing Officer\" on or before 18 January 2027. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Accountant",
    org: "Koberg Construction Company Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-02",
    link: "",
    field: "Accounting & Finance",
    sector: ["engineering", "banking"],
    summary: "Accountant for a building, electrical and civil works contractor in Dar es Salaam (female applicants preferred).",
    requirements: [
      "Degree in Accountancy and Finance",
      "Age 27 to 35",
      "Able to use accounting software, ideally QuickBooks",
      "CPA is an advantage"
    ],
    howToApply: "Email your application to noreenleonard14@gmail.com by 2 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Sales & Business Development Manager",
    org: "AK Ventures",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-31",
    link: "",
    field: "Sales",
    sector: ["hospitality", "sales"],
    summary: "Full-time role growing a travel company's sales by finding new business, building partnerships, looking after customers and closing deals.",
    requirements: [
      "Passion for sales, customer relations and business growth",
      "Experience in sales, tourism, hospitality, retail or business development is an advantage"
    ],
    howToApply: "Email your application to akventurestz@gmail.com by 31 December 2026. For more information call +255 620 407 037. Applying is free: never pay anyone for a job."
  },
  {
    title: "Driver",
    org: "Africa Relief and Community Development (ARCD)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-06",
    link: "",
    field: "Driving & Administration",
    sector: ["ngo", "logistics"],
    summary: "Drive staff and guests to project sites, run office errands and help with simple admin work at the NGO's Tanzania regional office.",
    requirements: [
      "O-Level secondary education certificate",
      "Valid commercial driving licence (class B, D, C1 or E) and a defensive driving certificate",
      "3 years of work at a non-profit, with at least 2 years as a driver",
      "Good English and Swahili and knowledge of roads and map apps",
      "Age 25 to 40"
    ],
    howToApply: "Email a cover letter, CV and your salary expectations to tanzaniaoffice@africa-relief.org with the subject \"DRIVER POSITION - YourLastName\" by 6 January 2027. Incomplete applications will not be considered. Applying is free: never pay anyone for a job."
  },
  {
    title: "Nurse Warden",
    org: "Greenhill Schools",
    location: "Uganda",
    type: "abroad",
    posted: "2026-12-23",
    deadline: "2026-12-29",
    link: "",
    field: "Health",
    sector: ["health", "education"],
    summary: "Full-time nurse for the boarding section of Greenhill International School, caring for learners' health and keeping the boarding house safe and orderly.",
    requirements: [
      "Nursing qualification with a valid practising licence",
      "Able to give nursing care and first aid to learners",
      "Keeps accurate health records and reports",
      "Supports learners' welfare and boarding rules (being married is preferred)"
    ],
    howToApply: "Send ONE merged PDF with a detailed CV, copies of academic and professional certificates, your practising licence, a copy of your National ID and contacts of three professional referees (with emails), addressed to The Head of Human Capital, Greenhill Schools, to hr@greenhillacademy.ac.ug by 29 December 2026. Only online applications are accepted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Retail Manager (B2C - Liquid Home)",
    org: "Liquid Intelligent Technologies Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-31",
    link: "",
    field: "Sales",
    sector: ["ict", "sales"],
    summary: "Own the profit and loss of the company's home fibre internet business, growing subscribers and revenue, leading the direct sales agents and opening up new buildings and regions.",
    requirements: [
      "Bachelor's degree in business, marketing, commerce or similar (an MBA is a plus)",
      "At least 5 years in consumer sales or retail management with P&L responsibility",
      "Telecom or home fibre (FTTH) experience is strongly preferred",
      "Proven skill in coaching sales agent teams and using data to make decisions",
      "Fluent in English and Kiswahili"
    ],
    howToApply: "Email your updated CV to careers@liquidtech.co.tz with the subject \"Retail Manager\" before 31 December 2026. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Corporate Relationship Manager",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-29",
    link: "https://kcbgroup.com/careers",
    field: "Banking & Finance",
    sector: ["banking", "sales"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 29 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Branch Manager - Mbagala",
    org: "KCB Bank Tanzania",
    location: "Mbagala, Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "Banking & Finance",
    sector: "banking",
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Contact Centre Supervisor",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "Customer Service",
    sector: ["banking", "sales"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Business Analyst",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "Banking & Finance",
    sector: ["banking", "ict"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Manager iBank & Mobile Banking",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "Digital Banking",
    sector: ["banking", "ict"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Quality Assurance & Engineering",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "ICT",
    sector: ["banking", "ict"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Application Developer Lending",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "ICT",
    sector: ["banking", "ict"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Senior Manager - Digital Products & Transformation",
    org: "KCB Bank Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://kcbgroup.com/careers",
    field: "Digital Banking",
    sector: ["banking", "ict"],
    howToApply: "Apply online on the KCB Group careers page: kcbgroup.com/careers, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Nursery School Teacher",
    org: "Living Minds Pre & Primary School",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-25",
    link: "",
    field: "Teaching",
    sector: "education",
    summary: "Teach the youngest pupils at an English-medium Christian school in Goba, Ubungo, using play, songs and stories to build early reading, counting and social skills, from January 2027 (net pay TZS 450,000 to 500,000 a month).",
    requirements: [
      "Diploma in Early Childhood Education or Development, or similar",
      "At least 2 years teaching in early childhood education",
      "Good at play-based teaching and classroom management",
      "Good spoken and written English",
      "Shares the school's Christian values"
    ],
    howToApply: "Email your CV, a cover letter and copies of your certificates to livingminds2021@gmail.com with the subject \"Nursery School Teacher Application\" before 25 December 2026 at 11:00 PM. Applying is free: never pay anyone for a job."
  },
  {
    title: "French Teacher",
    org: "Living Minds Pre & Primary School",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-25",
    link: "",
    field: "Teaching",
    sector: "education",
    summary: "Teach French to primary pupils aged 6 to 12 at an English-medium Christian school in Goba, Ubungo, through games, songs and role-play, from January 2027 (net pay TZS 600,000 to 650,000 a month).",
    requirements: [
      "Bachelor's degree in Education with French, or similar",
      "Fluent in French, with good English",
      "At least 2 years teaching French in a primary school",
      "Teaching certificate is a plus"
    ],
    howToApply: "Email your CV, a cover letter and copies of your certificates to livingminds2021@gmail.com with the subject \"French Teacher Application\" before 25 December 2026 at 11:00 PM. Applying is free: never pay anyone for a job."
  },
  {
    title: "Mathematics and Science Teacher (Grades 4-7)",
    org: "Living Minds Pre & Primary School",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-25",
    link: "",
    field: "Teaching",
    sector: "education",
    summary: "Teach Maths and Science to upper primary classes at an English-medium Christian school in Goba, Ubungo, including practical experiments, tests and record keeping, from January 2027 (net pay TZS 600,000 to 650,000 a month).",
    requirements: [
      "Diploma or Bachelor's degree in Education with Maths and Science",
      "Good knowledge of the Tanzanian primary curriculum for Grades 4 to 7",
      "Good English for an English-medium school",
      "Experience in an English-medium primary school is a plus"
    ],
    howToApply: "Email your CV, a cover letter and copies of your certificates to livingminds2021@gmail.com with the subject \"Mathematics and Science Teacher Application\" before 25 December 2026 at 11:00 PM. Applying is free: never pay anyone for a job."
  },
  {
    title: "Chinese (Mandarin) Teacher",
    org: "Living Minds Pre & Primary School",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-25",
    link: "",
    field: "Teaching",
    sector: "education",
    summary: "Teach Mandarin and Chinese culture to primary pupils aged 6 to 12 at an English-medium Christian school in Goba, Ubungo, from January 2027 (net pay TZS 600,000 to 650,000 a month).",
    requirements: [
      "Bachelor's degree in Education or Languages, with Chinese training or certification",
      "Chinese level of at least HSK 4 (HSK 5 or higher preferred)",
      "Good English for an English-medium school",
      "At least 1 year teaching in a primary school"
    ],
    howToApply: "Email your CV, a cover letter and copies of your certificates to livingminds2021@gmail.com with the subject \"Chinese Teacher Application\" before 25 December 2026 at 11:00 PM. Applying is free: never pay anyone for a job."
  },
  {
    title: "Finance and Administration Officer",
    org: "Stromme Foundation",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-06",
    link: "",
    field: "Accounting & Finance",
    sector: ["ngo", "banking"],
    summary: "Keep the country office's books, payments, budgets and donor reports in order, and help partner organisations manage their money well, on a one-year renewable contract.",
    requirements: [
      "Bachelor's degree in accounting, finance or a similar subject (CPA is a plus)",
      "At least 3 years in accounting and financial management, ideally at an NGO",
      "Experience running donor-funded projects and meeting donor rules",
      "Good with accounting software (Unit 4 preferred) and advanced Excel",
      "Open to Tanzanian citizens only"
    ],
    howToApply: "Email your CV, a short cover letter and contacts of at least 3 referees (including your recent employer) to tanzania@stromme.org with the subject \"Finance and Administration Officer at Stromme Foundation December 2026\" before 6 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Natural Resources Management Officer",
    org: "Enabel - Belgian Development Agency",
    location: "Kigoma",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-10",
    link: "https://jobs.enabel.be/job/Kigoma-Natural-Resources-Management-Officer/1469012033/?feedId=null&utm_source=J2WRSS&utm_medium=rss&utm_campaign=J2W_RSS",
    field: "Environment & Natural Resources",
    sector: ["ngo", "agriculture"],
    summary: "Help communities around Lake Tanganyika protect land, water, forests and fisheries and cope with climate-related displacement, under an EU-funded project, on a contract of at least 3 years.",
    requirements: [
      "Master's degree in environment, natural resources management or a related subject",
      "At least 4 years of work in sustainable resource management",
      "Good grasp of disaster risk management and gender-inclusive approaches",
      "Knows how Tanzanian local government and public services work",
      "Tanzanian citizen with very good English (French is a plus)"
    ],
    howToApply: "Apply online on the Enabel careers portal with an application letter and an up-to-date CV before 10 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Secondary Teacher - Chemistry",
    org: "Braeburn Dar es Salaam International School",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-02-04",
    link: "",
    field: "Teaching",
    sector: "education",
    summary: "Teach chemistry, including A Level, at an international school following the English National Curriculum and Cambridge IGCSE, and take part in school activities outside class.",
    requirements: [
      "Bachelor's degree and a recognised teaching qualification",
      "At least 4 years teaching in an international school",
      "At least 2 years teaching A Level Chemistry",
      "Willing to go through child protection background checks"
    ],
    howToApply: "Email a cover letter, a 2-page CV, a recent passport photo and contacts of 3 professional referees (one must be your current head teacher) to enquiries.dar@braeburn.sc.tz with the subject \"Secondary Teacher - Chemistry\" before 4 February 2027. The school may hire before the closing date, so apply early. Applying is free: never pay anyone for a job."
  },
  {
    title: "Contact Centre Officer",
    org: "KCB Bank Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "https://eoin.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_3001/job/7034",
    field: "Customer Service",
    sector: ["banking", "sales"],
    summary: "Answer and solve customer questions and complaints by phone, email, SMS and social media at the bank's head office contact centre, working in shifts.",
    requirements: [
      "Diploma or bachelor's degree in any field (an MBA is a plus)",
      "A customer service certificate is a must",
      "At least 1 year of work serving customers directly",
      "Banking, credit or sales and marketing background is an advantage",
      "Able to stay calm and keep pace in a busy, high-volume environment"
    ],
    howToApply: "Apply online on the KCB Bank Tanzania careers portal with an up-to-date CV, a short cover letter and copies of your certificates before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Assistant Relationship Manager - Prestige Banking",
    org: "Diamond Trust Bank (DTB)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-29",
    link: "",
    field: "Banking & Finance",
    sector: ["banking", "sales"],
    summary: "Look after and grow a portfolio of high-value Prestige Banking clients, giving them fast personal service and finding new clients, based at Head Office or the Prestige Banking branch.",
    requirements: [
      "Bachelor's degree in business administration or a related field",
      "Able to speak Chinese (required)",
      "At least 3 years in bank sales or relationship management",
      "Excellent communication and strong customer service attitude",
      "Good judgement under pressure and good at building networks"
    ],
    howToApply: "Email your application letter and CV to recruitment2026@diamondtrust.co.tz by 29 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Head Mechanic",
    org: "Lemala Camps & Lodges",
    location: "Arusha",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "",
    field: "Motor Vehicle Mechanics",
    sector: ["hospitality", "engineering"],
    summary: "Lead the safari fleet workshop in Arusha, handling major repairs and servicing of 4x4 vehicles, training the mechanics and going out to help with breakdowns in the northern parks.",
    requirements: [
      "Diploma or advanced certificate in motor vehicle mechanics",
      "At least 5 years working on diesel 4x4 vehicles, including major overhauls",
      "Strong experience with Toyota Land Cruiser, Prado, HiAce and Alphard",
      "Skilled in electronic diagnostics and electrical fault finding",
      "Valid Tanzanian driving licence, good English and Swahili, and ready to travel to remote camps"
    ],
    howToApply: "Email your application to hr@lemalacamps.com by 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Creative & Digital Marketing Manager",
    org: "AK Ventures",
    location: "Mikocheni, Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2026-12-31",
    link: "",
    field: "Digital Marketing",
    sector: ["hospitality", "media"],
    summary: "Full-time role creating travel content for a tour company, including videos, photos and managing its social media pages.",
    requirements: [
      "Passion for travel content, video editing and photography",
      "Experience running social media pages",
      "Skills in CapCut, Canva and Adobe Creative Suite are an advantage"
    ],
    howToApply: "Email your application to akventurestz@gmail.com by 31 December 2026. For more information call +255 620 407 037. Applying is free: never pay anyone for a job."
  },
  {
    title: "Tour Guide & Travel Consultant Intern",
    org: "AK Ventures",
    location: "Mikocheni, Dar es Salaam",
    type: "internship",
    posted: "2026-12-23",
    deadline: "2026-12-31",
    link: "",
    field: "Tourism",
    sector: "hospitality",
    summary: "Internship at a tour company helping to guide travellers, plan trip itineraries and give clients a good travel experience.",
    requirements: [
      "Interest in tourism and guiding travellers",
      "Background in tourism, hospitality, tour guiding or customer service is an advantage"
    ],
    howToApply: "Email your application to akventurestz@gmail.com by 31 December 2026. For more information call +255 620 407 037. Applying is free: never pay anyone for a job."
  },
  {
    title: "Sales Manager",
    org: "Colorcrest Paints Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-05",
    link: "",
    field: "Sales",
    sector: "sales",
    summary: "Head the paint company's field sales team, grow its network of distributors and hardware shops around Tanzania, and make sure sales are paid for on time.",
    requirements: [
      "3 to 5 or more years selling paint, FMCG, building materials or hardware to businesses",
      "At least 2 years leading a field sales team",
      "A record of meeting sales and debt collection targets",
      "Good English and Swahili",
      "Ready to travel often to regions upcountry"
    ],
    howToApply: "Email your CV and a one-page cover letter showing your sales and team results to jannet@colorcrestpaints.com with the subject \"Sales Manager Application - Your Full Name\" before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Consultant: Communication and Knowledge Management Specialist",
    org: "Swiss Tropical and Public Health Institute (Swiss TPH)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-23",
    deadline: "2027-01-08",
    link: "",
    field: "Communications & Media",
    sector: ["health", "media"],
    summary: "Lead communication, storytelling, social media and knowledge sharing for a malaria elimination project in Tanzania Mainland and Zanzibar (3-month consultancy).",
    requirements: [
      "Bachelor's degree or higher in communications, journalism, PR, media or a related field",
      "Experience building communication strategies for health, research or development programmes",
      "Excellent writing and editing in both English and Swahili",
      "Able to take photos, edit videos and design infographics and factsheets",
      "Experience running an organisation's social media pages"
    ],
    howToApply: "Email your CV, motivation letter and supporting documents to admin.temt@netcell.org before 8 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Office Administrator",
    org: "Goodlife Property",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-22",
    deadline: "2026-12-30",
    link: "",
    field: "Office Administration",
    sector: ["admin", "other"],
    summary: "Run the day-to-day office work of a property company at the PSSSF Commercial Complex in Dar es Salaam (1 position, open to female applicants).",
    requirements: [
      "Diploma or degree in Public Administration",
      "1-2 years of experience in office administration",
      "Good with Microsoft Office and other common computer programs",
      "Strong organisation, admin and communication skills",
      "Professional, responsible and reliable"
    ],
    howToApply: "Email your CV to goodlifeproperty21@gmail.com between 23 and 30 December 2026. Office: PSSSF Commercial Complex, Ground Floor, Parking Tower, Sam Nujoma Road, Dar es Salaam. Phone: +255 740 034 374. Applying is free: never pay anyone for a job."
  },
  {
    title: "Marketing Officers",
    org: "Goodlife Property",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-22",
    deadline: "2026-12-30",
    link: "",
    field: "Marketing & Sales",
    sector: ["media", "sales"],
    summary: "Help clients find and buy property by promoting a real estate company's listings in Dar es Salaam (3 positions: 1 female and 2 male).",
    requirements: [
      "Diploma or degree in Marketing",
      "1-2 years of marketing experience is an advantage",
      "Strong communication, negotiation and people skills",
      "Creative, takes initiative and focused on results",
      "Able to work alone and in a team"
    ],
    howToApply: "Email your CV to goodlifeproperty21@gmail.com between 23 and 30 December 2026. Office: PSSSF Commercial Complex, Ground Floor, Parking Tower, Sam Nujoma Road, Dar es Salaam. Phone: +255 740 034 374. Applying is free: never pay anyone for a job."
  },
  {
    title: "PA to the Head Teacher",
    org: "Greenhill Schools",
    location: "Uganda",
    type: "abroad",
    posted: "2026-12-22",
    deadline: "2026-12-27",
    link: "",
    field: "Administration",
    sector: ["education", "admin"],
    summary: "Full-time personal assistant who supports the Head Teacher's office with letters, records, visitors and the planning of school activities.",
    requirements: [
      "Good at preparing letters and official documents to a high standard",
      "Able to keep school records and files up to date and confidential",
      "Polite and helpful with parents, visitors, staff and students",
      "Organised enough to coordinate documents and school events",
      "A valid practising licence where it applies"
    ],
    howToApply: "Send ONE merged PDF with a detailed CV, copies of academic and professional certificates, a practising licence (if applicable), a copy of your National ID and contacts of three professional referees (with emails), addressed to The Head of Human Capital, Greenhill Schools, to hr@greenhillacademy.ac.ug by 27 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Finance Manager - Tanzania",
    org: "Africa Healthcare Network (AHN)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-22",
    deadline: "2027-01-03",
    link: "",
    field: "Accounting & Finance",
    sector: ["health", "banking"],
    summary: "Head the country finance team of a kidney dialysis provider with 20 centres, owning budgets, cash flow, billing and collections, tax compliance, payroll and audits.",
    requirements: [
      "Bachelor's degree in accounting, finance, economics or similar (a master's is preferred)",
      "CPA(T), CPA, ACCA or an equal professional qualification is a must",
      "At least 10 years of experience, 5 or more of them in senior finance roles",
      "Practical knowledge of Tanzanian tax, statutory filings, IFRS and external audits",
      "Strong Excel and accounting software skills (Sage preferred); Kiswahili is a plus"
    ],
    howToApply: "Email a 1-2 page CV, a short cover letter and copies of your academic and professional certificates to hr.tanzania@ahna.africa with the subject \"Job Application: Finance Manager - Tanzania at AHN\" by 3 January 2027. Applications are reviewed as they arrive, so apply early. Applying is free: never pay anyone for a job."
  },
  {
    title: "IT Security Specialist",
    org: "KCB Bank Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-22",
    deadline: "2027-01-05",
    link: "https://eoin.fa.em3.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_3001/job/7020",
    field: "ICT & Cybersecurity",
    sector: ["banking", "ict"],
    summary: "Protect the bank's systems at Head Office by finding and fixing security weaknesses, reviewing user access, watching for attacks and responding to incidents.",
    requirements: [
      "Bachelor's degree in IT, Computer Science or a related field (a master's is a plus)",
      "At least one security certificate such as Security+, CEH, OSCP, CISA or SSCP",
      "At least 3 years of experience in total",
      "1 year in IT or cyber security and 2 years in systems, database or network administration",
      "Project work and user training experience is an advantage"
    ],
    howToApply: "Apply online on the KCB Bank Tanzania careers portal with an up-to-date CV and a short cover letter before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Lead Process Engineer",
    org: "Barrick Gold Corporation",
    location: "Tarime, Mara",
    type: "job",
    posted: "2026-12-22",
    deadline: "2027-01-03",
    link: "https://jobs.barrick.com",
    field: "Engineering & Metallurgy",
    sector: ["mining", "engineering"],
    summary: "Lead the process engineering and metallurgical side of Barrick's Tanzania project studies, from testwork and flowsheet choices through to project delivery and handover to operations.",
    requirements: [
      "Degree in chemical or metallurgical engineering, mineral processing or a close field",
      "Around 10 years or more in minerals processing, including major studies or projects",
      "Has led process engineering for pre-feasibility or feasibility studies",
      "Gold or copper processing experience is strongly preferred",
      "Strong technical writing and presentation skills; professional registration is a plus"
    ],
    howToApply: "Apply online on the Barrick jobs portal: jobs.barrick.com, then open this vacancy, before 3 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Director, Resilient Food and Water Systems - Africa Region",
    org: "The Nature Conservancy (TNC)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-22",
    deadline: "2027-01-20",
    link: "https://careers.nature.org",
    field: "Conservation & Programme Management",
    sector: ["ngo", "agriculture"],
    summary: "A senior leadership role that shapes and runs TNC's Africa strategy for healthy watersheds and nature-friendly food systems across several countries.",
    requirements: [
      "Advanced degree in conservation, water, agriculture, environment, economics, policy or similar (or equal experience)",
      "Long senior leadership experience on multi-country programmes in Africa",
      "Proven record in partnerships, donor relations and fundraising",
      "Experience leading mixed teams and building strategy",
      "Valid driving licence"
    ],
    howToApply: "Apply online on the The Nature Conservancy careers site: careers.nature.org, then open this vacancy, before 20 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Assistant Procurement Officer",
    org: "Mega Beverages Limited",
    location: "Arusha",
    type: "job",
    posted: "2026-12-21",
    deadline: "2026-12-31",
    link: "",
    field: "Procurement & Supply Chain",
    sector: ["logistics", "other"],
    summary: "Help run purchasing, supplier records, warehouse and logistics work so the drinks maker buys well and keeps costs down.",
    requirements: [
      "Bachelor's degree in procurement, supply chain, accounting, business or a similar field",
      "Registered with PSPTB",
      "At least 3 years in procurement, with some supervisory experience",
      "Good grasp of procurement processes, policies and systems",
      "Knowing procurement software helps; Sage ERP is a plus"
    ],
    howToApply: "Email your CV to jobs@megabeverages.net with the subject \"Assistant Procurement Officer\" by 31 December 2026. Office: Plot 408 & 462, Kirika B Street, Mbauda, Arusha (P.O. Box 14134). Recruitment is free."
  },
  {
    title: "National Finance Associate (G6)",
    org: "United Nations Population Fund (UNFPA)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-21",
    deadline: "2027-01-04",
    link: "https://estm.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/38735",
    field: "Accounting & Finance",
    sector: ["banking", "ngo"],
    summary: "Support budget control, financial monitoring and reporting for UNFPA's programmes at the Tanzania Country Office.",
    requirements: [
      "Secondary education; a bachelor's degree in finance, accounting or business is highly desirable",
      "At least 6 years of work in finance, administration or office management",
      "Comfortable with MS Office and ERP finance systems such as Oracle or Quantum",
      "Good at analysing and explaining financial data",
      "Good English and Kiswahili; UN or international NGO experience is a plus"
    ],
    howToApply: "Apply online on the UNFPA careers portal by 4 January 2027 with a 1-2 page CV, a short cover letter and copies of certificates. UNFPA does not charge any fee at any stage."
  },
  {
    title: "Statutory Accountant",
    org: "Sandvik Mining & Construction Tanzania Limited (SMCT)",
    location: "Mwanza",
    type: "job",
    posted: "2026-12-21",
    deadline: "2027-01-03",
    link: "https://sandvik.wd3.myworkdayjobs.com/sandvik-jobs/job/Tanzania-Mwanza/Statutory-Accountant_R0101002",
    field: "Accounting & Taxation",
    sector: ["mining", "banking"],
    summary: "Handle the company's tax returns, TRA audits, statutory filings and compliance reporting in line with Tanzanian law and Sandvik policy.",
    requirements: [
      "Bachelor's degree in accounting, finance, taxation or a related field",
      "5 to 10 years in tax and statutory compliance, ideally in mining, a multinational or a tax advisory firm",
      "Solid knowledge of Tanzania's Income Tax, VAT and Tax Administration laws",
      "CPA(T), ACCA or similar is an added advantage",
      "Careful, discreet and good at communicating in English"
    ],
    howToApply: "Apply online on the Sandvik careers portal by 3 January 2027 with a 1-2 page CV and a one-page cover letter. Applications are reviewed as they arrive, so apply early. Recruitment is free."
  },
  {
    title: "Human Resource Officer",
    org: "Fountain Gate Academy",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-21",
    deadline: "2027-01-02",
    link: "",
    field: "Human Resources",
    sector: ["education", "admin"],
    summary: "Run the school's day-to-day HR work, from staff matters to labour law and statutory compliance.",
    requirements: [
      "Bachelor's degree in human resource management or a related field",
      "Good knowledge of Tanzanian labour laws and employment rules",
      "Familiar with NSSF, WCF, TRA and other statutory duties",
      "Strong communication, leadership and people skills",
      "HR work experience is an advantage"
    ],
    howToApply: "Email your application to hr@fountaingateacademy.com or estermmasy999@gmail.com before 2 January 2027. For questions call 0756 325 102. Applying is free: never pay anyone for a job."
  },
  {
    title: "Lake Tanganyika Basin MEL Lead",
    org: "The Nature Conservancy (TNC)",
    location: "Kigoma",
    type: "job",
    posted: "2026-12-21",
    deadline: "2027-01-15",
    link: "https://careers.nature.org",
    field: "Monitoring & Evaluation",
    sector: ["ngo", "other"],
    summary: "Build and lead the monitoring, evaluation and learning system for TNC's conservation work across the Lake Tanganyika Basin in Tanzania, Zambia, DRC and Burundi.",
    requirements: [
      "Bachelor's degree in M&E, conservation, environmental or social science, statistics or a related field",
      "5 to 6 years of growing experience in MEL or programme performance work",
      "Strong skills in results frameworks, indicators, data quality and evaluation",
      "Experience coordinating programmes with many partners and good report writing",
      "A master's degree and tools like KoboToolbox, ArcGIS/QGIS or SMART are an advantage"
    ],
    howToApply: "Apply online on the The Nature Conservancy careers site: careers.nature.org, then open this vacancy (reference JR104219), before 15 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Account Developer",
    org: "Coca-Cola Kwanza Ltd (CCBA)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-21",
    deadline: "2026-12-26",
    link: "https://ccba.erecruit.co/candidateapp/Jobs/View/CCB261221-2",
    field: "Sales",
    sector: "sales",
    summary: "A field sales role that owns a territory, visits outlets daily, grows customer orders and wins new shops for Coca-Cola brands.",
    requirements: [
      "A degree in marketing, sales or a similar field is an advantage",
      "Good with numbers: orders, stock needs and simple percentages",
      "Comfortable using digital tools to take orders and track sales",
      "Strong selling, negotiation and problem-solving skills",
      "Enjoys field work and building lasting customer relationships"
    ],
    howToApply: "Apply online on the CCBA careers portal (use the link) with a short CV, a brief cover letter and copies of your certificates by 26 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Assistant Reservation Manager",
    org: "Amani Safari Company",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-21",
    deadline: "2026-12-25",
    link: "",
    field: "Hospitality & Tourism",
    sector: "hospitality",
    summary: "Help the reservations manager lead the bookings team, handle tour operator bookings and keep lodges, camps and guests informed.",
    requirements: [
      "Diploma or degree in tourism, hospitality or business administration",
      "3 to 4 years in hotel, lodge or safari reservations",
      "Able to use reservation systems and booking platforms",
      "Excellent written and spoken English",
      "Good knowledge of safari tourism and tour operator rates"
    ],
    howToApply: "Email your CV to hrm@amanisafarilodge.co.tz with the subject \"Assistant Reservation Manager\" on or before 25 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Treasury Sales Dealer",
    org: "Exim Bank Tanzania",
    location: "Zanzibar",
    type: "job",
    posted: "2026-12-21",
    deadline: "2026-12-28",
    link: "",
    field: "Banking & Finance",
    sector: ["banking", "sales"],
    summary: "Handle foreign exchange and money market deals for the bank's clients in Zanzibar, set competitive prices, manage market risk and grow treasury sales.",
    requirements: [
      "Bachelor's degree in finance, economics, banking, business or a related field",
      "3 to 5 years in treasury sales, financial markets or corporate banking",
      "Proven client relationship and sales experience with FX and money market products",
      "Good understanding of market risk and Bank of Tanzania rules",
      "A master's degree or a dealing certificate such as ACI, CFA or FRM is an advantage"
    ],
    howToApply: "Email your CV and cover letter to hrrecruit@eximbank.co.tz on or before 28 December 2026. Only shortlisted candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Business Center Manager",
    org: "VisionFund Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-21",
    deadline: "2026-12-31",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Business%20Center%20Manager",
    field: "Banking & Finance",
    sector: ["banking", "ngo"],
    summary: "Lead one of VisionFund Tanzania's business centers, the microfinance arm of World Vision.",
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Business%20Center%20Manager, before 31 December 2026. Only selected candidates will be contacted. Applying is free: never pay anyone for a job."
  },
  {
    title: "Project Manager",
    org: "Doctors with Africa CUAMM",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-21",
    deadline: "2027-01-08",
    link: "https://zinrec.intervieweb.it/app.php?opmode=guest&module=iframeAnnunci&act1=1&IdAnnuncio=164925&h=&d=doctorswithafrica.org&gim=fp&k=b40fc8101ec75862110bc9f5993fa97a&lang=en&back=0",
    field: "Project Management",
    sector: ["ngo", "health"],
    summary: "Run a one-year clean cooking project from Dodoma, with regular trips to Shinyanga, handling partners, the team, budgets, stove distribution and reports to the donor.",
    requirements: [
      "Bachelor's degree in social sciences, international relations, economics or a related field",
      "3 to 5 years managing projects in low-resource or fragile settings",
      "Experience with large projects that involve distributing goods is a plus",
      "Good English and Italian; Kiswahili is an advantage",
      "Strong communication skills and ability to work well with many partners"
    ],
    howToApply: "Apply online on the Doctors with Africa CUAMM careers portal, quoting Job ID 156017, on or before 8 January 2027. Only shortlisted candidates will be contacted."
  },
  {
    title: "Shift Supervisor - UG Mining",
    org: "Barrick Gold Corporation",
    location: "Tarime, Mara",
    type: "job",
    posted: "2026-12-20",
    deadline: "2027-01-01",
    link: "https://ehkn.fa.ca2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/243675",
    field: "Underground Mining",
    sector: "mining",
    summary: "Lead underground mining crews on each shift, keep work safe and within the Mines Act, and make sure staff and equipment are in place to hit shift targets.",
    requirements: [
      "At least 8 years in underground operations, including supervision at an underground mine",
      "Knowledge of underground track mining methods",
      "Able to read drawings and carry out hazard identification and risk assessment",
      "Computer skills (Excel, Word, Outlook) and an ERP system such as SAP or Oracle",
      "Strong safety record, able to drive and good English"
    ],
    howToApply: "Apply online on the Barrick careers portal (job reference 243675) with a 1-2 page CV and a one-page cover letter before 1 January 2027. Barrick does not charge any fee to apply."
  },
  {
    title: "Underground Mine Foreman",
    org: "Barrick Gold Corporation",
    location: "Tarime, Mara",
    type: "job",
    posted: "2026-12-20",
    deadline: "2027-01-01",
    link: "https://ehkn.fa.ca2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/243676",
    field: "Underground Mining",
    sector: "mining",
    summary: "Guide the underground production team and supervisors so the mine follows its daily, weekly and monthly plans while meeting safety and environmental rules.",
    requirements: [
      "At least 5 years supervising underground production",
      "Underground operations experience is a must",
      "Degree or diploma in Mining Engineering is an advantage",
      "Able to read mine plans and follow specifications",
      "Good leadership and communication skills"
    ],
    howToApply: "Apply online on the Barrick careers portal (job reference 243676) with an up-to-date CV and a one-page cover letter before 1 January 2027. Barrick does not charge any fee to apply."
  },
  {
    title: "Head of Department - Centre for Banking, Credit & Microfinance",
    org: "Golden Eagle Institute of Business and Technology (GEIBT)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-20",
    deadline: "2026-12-25",
    link: "",
    field: "Banking & Finance / Training",
    sector: ["education", "banking"],
    summary: "Lead the institute's banking, credit and microfinance centre, running its training and advisory programmes, team and budget, and growing its clients and partnerships.",
    requirements: [
      "Bachelor's degree in Banking, Finance, Accounting, Economics or similar (Master's is a plus)",
      "At least 3 years in banking, microfinance, credit, training or advisory work, with leadership experience",
      "Good knowledge of Tanzania's financial sector and its regulators",
      "Strong leadership, communication and analysis skills"
    ],
    howToApply: "Email your application letter, a detailed CV and certified copies of your academic and professional certificates to recruitment@goldeneagle.ac.tz before 25 December 2026."
  },
  {
    title: "Airworthiness Internship (10 positions)",
    org: "Tanzania Civil Aviation Authority (TCAA)",
    location: "Dar es Salaam",
    type: "internship",
    posted: "2026-12-20",
    deadline: "2027-01-03",
    link: "",
    field: "Aviation / Aircraft Maintenance",
    sector: ["engineering", "logistics"],
    gov: true,
    summary: "A one-year placement for recent graduates in the TCAA Airworthiness Section, giving hands-on experience in aviation safety oversight (it is not permanent employment).",
    requirements: [
      "Tanzanian citizen",
      "Bachelor's degree in Aircraft Maintenance or Aeronautical Engineering, completed between 2020 and 2026",
      "No work experience needed",
      "Foreign certificates must be verified by NECTA, TCU or NACTE"
    ],
    howToApply: "Email your CV, certified copies of certificates and transcripts, birth certificate, NIDA copy, contact details and two referees to internship@tcaa.go.tz, stating Airworthiness Internship. Address it to the Director General, TCAA, P.O. Box 2819, Dar es Salaam, before 3 January 2027."
  },
  {
    title: "Head of Business & Marketing",
    org: "Azam Football Club (Azam FC) / Said Salim Bakhresa & Co. Ltd",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-19",
    deadline: "2026-12-25",
    link: "",
    field: "Sports Business & Marketing",
    sector: ["media", "sales"],
    summary: "Lead the club's commercial and marketing work, reporting to the CEO: win sponsors, grow ticket, merchandise and membership income, and build the Azam FC brand.",
    requirements: [
      "Bachelor's degree in Business, Marketing, Sales, Economics, Sports Management or similar",
      "At least 5 years in commercial or marketing roles with proven revenue growth",
      "Experience running marketing campaigns; sports, entertainment or telecom background is a plus",
      "Good understanding of the Tanzanian market and strong negotiation and leadership skills",
      "Fluent in English and Swahili"
    ],
    howToApply: "Email your CV to recruitment@bakhresa.com on or before 25 December 2026. Only shortlisted candidates will be contacted. No fee is charged."
  },
  {
    title: "Sales and Marketing Officer",
    org: "Raddy Electronics Tanzania Limited",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-19",
    deadline: "2026-12-28",
    link: "",
    field: "Sales & Marketing",
    sector: "sales",
    summary: "Help an electronics company grow its sales, reach more customers and keep strong relationships with them.",
    requirements: [
      "Diploma or Bachelor's degree in Sales, Marketing, Business Administration, Commerce or similar",
      "Sales, marketing or business development experience is an advantage",
      "Good communication, negotiation and customer care skills"
    ],
    howToApply: "Email your CV and a short cover letter to hr@raddyelectronics.co.tz on or before 28 December 2026. No fee is charged."
  },
  {
    title: "Media Sales",
    org: "Showorld Optoelectronic Tanzania Co., Ltd",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-19",
    deadline: "2027-01-15",
    link: "",
    field: "Advertising Sales",
    sector: ["media", "sales"],
    summary: "Sell advertising space on LED big screens to businesses, supermarkets, brands and event companies, and handle the deal from quote to payment.",
    requirements: [
      "Diploma in E-commerce, Media Communication or similar",
      "At least 1 year of sales experience in advertising, outdoor media or event rentals",
      "Skills in online and social media marketing"
    ],
    howToApply: "Email your CV and a short cover letter to yang@showorldtz.com before 15 January 2027."
  },
  {
    title: "Sales Representative (LED Display Products)",
    org: "Showorld Optoelectronic Tanzania Co., Ltd",
    location: "Dar es Salaam, Arusha, Mwanza, Dodoma, Mbeya",
    type: "job",
    posted: "2026-12-19",
    deadline: "2027-01-15",
    link: "",
    field: "Sales",
    sector: ["sales", "ict"],
    summary: "Grow sales of LED display screens in your region by winning company and government clients and meeting sales targets.",
    requirements: [
      "Bachelor's degree in Business, Marketing, E-commerce, IT or similar",
      "At least 1 year of sales experience; IT, media, security or AV sales is a plus",
      "Existing business-to-business contacts",
      "Good digital marketing and social media skills"
    ],
    howToApply: "Email your CV and a short cover letter to yang@showorldtz.com before 15 January 2027."
  },
  {
    title: "Social Media Specialist",
    org: "Showorld Optoelectronic Tanzania Co., Ltd",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-19",
    deadline: "2027-01-15",
    link: "",
    field: "Social Media & Digital Marketing",
    sector: "media",
    summary: "Film, edit and post video content and grow the company's social media pages.",
    requirements: [
      "Diploma in E-commerce, Media Communication or similar",
      "At least 2 years managing social media accounts and online campaigns",
      "Good with Photoshop, Canva, Illustrator, Premiere Pro or similar tools"
    ],
    howToApply: "Email your CV and a short cover letter to yang@showorldtz.com before 15 January 2027."
  },
  {
    title: "Chief Executive Officer (CEO)",
    org: "Epvate & Fortune International Consulting (for a client in the sports industry)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-18",
    deadline: "2027-01-07",
    link: "",
    field: "Executive Leadership / Sports Management",
    sector: ["admin", "other"],
    summary: "Head a sports organisation: set its strategy, run daily operations, raise funds, build partnerships and grow Olympic-related sports programmes.",
    requirements: [
      "Bachelor's or Master's degree in Business, Management, Sports Management, Public Administration or similar",
      "At least 10 years of work experience with strong leadership and planning skills",
      "Experience in financial management and corporate governance",
      "Good knowledge of strategic management and organisational development"
    ],
    howToApply: "Email your CV and a cover letter, with the job title as the subject, to recruitment3@epvate-fortunetz.com before 7 January 2027. You may also apply through talenthub.co.tz."
  },
  {
    title: "Professors / Senior Lecturers and Affiliates (7 posts)",
    org: "University of Iringa (UoI)",
    location: "Iringa",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "",
    field: "Education / Lecturing",
    sector: "education",
    summary: "Teach and lead academic work at the University of Iringa as a professor, senior lecturer or affiliate.",
    howToApply: "Send an application letter, an updated CV and copies of your certificates and transcripts to: Vice Chancellor, University of Iringa, P.O. Box 200, Iringa, or by email to uoi@uoi.ac.tz, before 25 December 2026."
  },
  {
    title: "Assistant Lecturers (7 posts)",
    org: "University of Iringa (UoI)",
    location: "Iringa",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "",
    field: "Education / Lecturing",
    sector: "education",
    summary: "Join the University of Iringa teaching staff as an assistant lecturer.",
    howToApply: "Send an application letter, an updated CV and copies of your certificates and transcripts to: Vice Chancellor, University of Iringa, P.O. Box 200, Iringa, or by email to uoi@uoi.ac.tz, before 25 December 2026."
  },
  {
    title: "Head of Sales and Marketing - Petroleum and Lubricants",
    org: "Tabono Consult Limited (for a client in oil marketing)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-28",
    link: "https://apps.truebitstech.com/abantu/symfony/web/index.php/recruitmentApply/applyVacancy/id/132",
    field: "Sales & Marketing",
    sector: ["sales", "mining"],
    summary: "Lead the sales and marketing team of a fuel and lubricants company, growing volumes, market share, retail outlets and big business customers.",
    requirements: [
      "Bachelor's degree in Marketing, Business Administration, Sales Management or similar",
      "At least 8 years in sales and marketing, with senior leadership experience",
      "Work experience in an oil marketing company, especially lubricants",
      "Has led a sales team of more than 20 people, including regional managers",
      "Strong negotiation, business growth and sales planning skills"
    ],
    howToApply: "Apply online through the recruitment link, under the title \"Head of Sales and Marketing\", before 28 December 2026. Put your CV and all documents in one PDF file. No fee is charged."
  },
  {
    title: "Zonal Technical and Programming Manager - Faith and Community Initiative (6 posts)",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha, Dar es Salaam, Mbeya, Mwanza, Tabora, Zanzibar",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Zonal%20Technical%20and%20Programming%20Manager",
    field: "Programme Management / Health",
    sector: ["ngo", "health"],
    summary: "Lead a regional hub team that helps health facilities give joined-up HIV, TB, malaria, mother and child health and nutrition services, with better referrals and clinical mentoring.",
    requirements: [
      "Experience in health programme leadership",
      "Open to Tanzanian (local) applicants only"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Zonal%20Technical%20and%20Programming%20Manager, before 25 December 2026. depends on donor approval. Applying is free: never pay anyone for a job."
  },
  {
    title: "Senior Finance Grants Officer - Faith and Community Initiative (3 posts)",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha, Dar es Salaam, Mbeya, Mwanza, Tabora, Zanzibar",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Senior%20Finance%20Grants%20Officer",
    field: "Accounting & Finance",
    sector: ["ngo", "banking"],
    summary: "Handle budgets, forecasts, partner grant finances, audit readiness and financial controls for a health programme run through five regional hubs.",
    requirements: [
      "Open to Tanzanian (local) applicants only"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Senior%20Finance%20Grants%20Officer, before 25 December 2026. depends on donor approval. Applying is free: never pay anyone for a job."
  },
  {
    title: "Monitoring, Evaluation, Reporting and Learning (MERL) Officer - Hub Level (6 posts)",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha, Dar es Salaam, Mbeya, Mwanza, Tabora, Zanzibar",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Monitoring%2C%20Evaluation%2C%20Reporting%20and%20Learning%20Officer",
    field: "Monitoring & Evaluation",
    sector: ["ngo", "health"],
    summary: "Track programme indicators, check data quality against national health systems such as DHIS2 and monitor partner results at a regional hub.",
    requirements: [
      "Open to Tanzanian (local) applicants only"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Monitoring%2C%20Evaluation%2C%20Reporting%20and%20Learning%20Officer, before 25 December 2026. depends on donor approval. Applying is free: never pay anyone for a job."
  },
  {
    title: "Project Officer - Hub Level (6 posts)",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha, Dar es Salaam, Mbeya, Mwanza, Tabora, Zanzibar",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Project%20Officer",
    field: "Project Management",
    sector: ["ngo", "health"],
    summary: "Plan and follow up hub activities, coordinate faith-based partners and health facilities, and keep records and weekly progress reports for a health programme.",
    requirements: [
      "Open to Tanzanian (local) applicants only"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Project%20Officer, before 25 December 2026. depends on donor approval. Applying is free: never pay anyone for a job."
  },
  {
    title: "Logistics & Administrative Officer - Faith and Community Initiative (3 posts)",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha, Dar es Salaam, Mbeya, Mwanza, Tabora, Zanzibar",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Logistics%20%26%20Administrative%20Officer",
    field: "Logistics & Administration",
    sector: ["ngo", "logistics"],
    summary: "Organise procurement follow-up, travel, vehicles, events, assets and office support for a programme with five regional hubs.",
    requirements: [
      "Open to Tanzanian (local) applicants only"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Logistics%20%26%20Administrative%20Officer, before 25 December 2026. depends on donor approval. Applying is free: never pay anyone for a job."
  },
  {
    title: "Driver - Faith and Community Initiative (6 posts)",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha, Dar es Salaam, Mbeya, Mwanza, Tabora, Zanzibar",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-25",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Driver",
    field: "Driving & Transport",
    sector: ["ngo", "logistics"],
    summary: "Drive staff and goods safely, keep vehicles clean, serviced and properly documented, fill in the logbook and deliver documents.",
    requirements: [
      "Form IV education and a valid Class C driving licence",
      "At least 3 years of work in NGOs",
      "NIT or VETA advanced driving certificate is a plus",
      "Speaks English and good Kiswahili",
      "Must be a committed Christian"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=Driver, before 25 December 2026. depends on donor approval. Applying is free: never pay anyone for a job."
  },
  {
    title: "Driver",
    org: "Geofields Tanzania Limited (GTL)",
    location: "Geita",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-26",
    link: "",
    field: "Driving & Transport",
    sector: ["mining", "logistics"],
    summary: "Drive staff, equipment and supplies safely at Geita Gold Mine, check the vehicle every day and follow site traffic rules.",
    requirements: [
      "Form IV certificate",
      "At least 2 years as a driver, ideally in mining or heavy industry",
      "Experience driving Coaster buses or similar passenger vehicles",
      "Valid Tanzanian driving licence with the needed classes (C, D, E and others)",
      "First aid or advanced driving certificate is a plus"
    ],
    howToApply: "Email your CV, a cover letter and copies of your certificates to recruitment@geofields.co.tz with the subject \"Driver at Geofields Tanzania Limited (GTL) in Geita - December 2026\" before 26 December 2026 at 6:00 PM. Geofields does not take money for jobs."
  },
  {
    title: "Digital Sales Manager",
    org: "World Vision Tanzania (WVT)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-18",
    deadline: "2026-12-31",
    link: "https://worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=JR54742",
    field: "Sales & Digital Financial Services",
    sector: ["ngo", "sales"],
    summary: "Grow the use of digital banking services such as the mobile app, USSD, agents, digital payments and digital loans, and bring in new savers and savings groups.",
    requirements: [
      "Bachelor's degree in Business, Marketing, Finance, Economics, Banking, IT or similar",
      "At least 3 years in banking, microfinance, digital financial services or sales",
      "Proven record in sales management and winning new customers",
      "Good knowledge of mobile money, USSD, ATMs and agency banking",
      "Open to Tanzanian applicants only"
    ],
    howToApply: "Apply online on the World Vision careers site: worldvision.wd1.myworkdayjobs.com/WorldVisionInternational?q=JR54742 (reference JR54742), before 31 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Assistant to the Head of Mission",
    org: "Embassy of Switzerland in Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-18",
    deadline: "2027-01-25",
    link: "",
    field: "Administration / Executive Assistance",
    sector: "admin",
    summary: "Work as the senior secretary to the Swiss Ambassador: manage the diary and letters, plan official trips and events, and handle protocol with ministries and other missions.",
    requirements: [
      "Bachelor's degree in Business Administration or Social Sciences",
      "At least 5 years of office administration work, 2 of them as a senior secretary",
      "Must have worked for an international employer or a foreign mission",
      "Very good English and Kiswahili; French or German is a plus",
      "Strong skills in Outlook, Word, Excel and PowerPoint"
    ],
    howToApply: "Email daressalaam.jobapplication@eda.admin.ch to ask for the official application form, then fill it in and follow the embassy's instructions before 25 January 2027. Open to Tanzanians; only shortlisted candidates will be contacted."
  },
  {
    title: "IT Support Associate 1",
    org: "Grant Thornton Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2027-01-03",
    link: "",
    field: "ICT",
    sector: ["ict", "banking"],
    summary: "Keep the firm's computers, network and user accounts running well and give day-to-day technical help to staff in the Operations Department.",
    requirements: [
      "Degree in Computer Engineering, IT, Computer Science or a related field",
      "At least 2 years in a similar IT support role",
      "Hands-on skills with firewalls, IPsec VPN and virtual machines",
      "Experience with Office 365, Active Directory and antivirus tools",
      "Good knowledge of IT security, backups and disaster recovery"
    ],
    howToApply: "Email your CV to recruitment@tz.gt.com with the subject ITA/OPD/January/2027, on or before 3 January 2027. Only shortlisted candidates will be contacted."
  },
  {
    title: "Accountant",
    org: "Epvate & Fortune International Consulting (for a client in the sports industry)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-17",
    deadline: "2027-01-07",
    link: "",
    field: "Accounting & Finance",
    sector: ["banking", "other"],
    summary: "Lead the finances of a sports organisation: budgets, reporting, cash flow, audits and advice to its executive committee.",
    requirements: [
      "Bachelor's or Master's degree in Accounting, Finance, Economics or similar",
      "7 years of work experience, 3 of them in senior finance roles",
      "CPA(T), ACCA or an equal accounting qualification",
      "NBAA registration where it applies",
      "Good leadership, planning and governance skills"
    ],
    howToApply: "Email your CV and cover letter, with the job title as the subject, to recruitment3@epvate-fortunetz.com before 7 January 2027. You may also apply through talenthub.co.tz."
  },
  {
    title: "Customer Care Staff",
    org: "Ebrahim Haji Charitable Health Centre",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "",
    field: "Customer Service",
    sector: ["health", "sales"],
    summary: "Welcome and help patients and visitors at a charitable health centre on Asia Street, answering questions and guiding them through their visit.",
    requirements: [
      "Speaks English and Kiswahili clearly and confidently",
      "Can handle several tasks at the same time",
      "Past work in a hospital or health centre is a plus"
    ],
    howToApply: "Email your application to operations@ebrahimhaji.co.tz before 31 December 2026. Phone: +255 22 211 4996. Office: Asia Street, Dar es Salaam."
  },
  {
    title: "Senior Social Worker",
    org: "Kafika House",
    location: "Arusha",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "",
    field: "Social Work",
    sector: ["ngo", "health"],
    summary: "Lead the social work team at a children's care home for kids having surgery for treatable disabilities, handling difficult cases, supervising staff and keeping children safe.",
    requirements: [
      "Bachelor's degree in Social Work, Sociology, Community Development or similar",
      "At least 5 years in case management, counselling or community outreach",
      "1 to 2 years of supervising other staff",
      "Experience with children or people with disabilities is a big plus",
      "Fluent in Kiswahili and English; TASWO registration is a plus"
    ],
    howToApply: "Email a 1-2 page CV, a short cover letter and copies of your certificates to recruitment@kafikahouse.org with the subject \"Application for Senior Social Worker\" before 31 December 2026. Kafika House does not charge any fee."
  },
  {
    title: "Social Worker",
    org: "Kafika House",
    location: "Arusha",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "",
    field: "Social Work",
    sector: ["ngo", "health"],
    summary: "Give counselling and day-to-day support to children having surgery for treatable disabilities and to their families, from admission to discharge.",
    requirements: [
      "Bachelor's degree or Advanced Diploma in Social Work, Sociology, Community Development or similar",
      "At least 3 years in case management, counselling or community outreach",
      "Experience in a hospital, NGO or social welfare office is preferred",
      "Caring, reliable and able to keep patient information private",
      "Fluent in Kiswahili and English; TASWO registration is a plus"
    ],
    howToApply: "Email your CV, a one-page cover letter and copies of your certificates to recruitment@kafikahouse.org with the subject \"Application for Social Worker\" before 31 December 2026. Kafika House does not charge any fee."
  },
  {
    title: "Senior Research Scientist - Postdoc (Modelling)",
    org: "Ifakara Health Institute (IHI)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "https://recruitment.ihi.or.tz/ihicareers/Career.aspx",
    field: "Health Research",
    sector: "health",
    summary: "Build mathematical and map-based models that help national malaria programmes plan malaria control, and mentor young African modellers.",
    requirements: [
      "PhD in Biostatistics, Geostatistics, Mathematics, Disease Modelling, Climate Science or similar",
      "Strong skills in modelling infectious or mosquito-borne diseases",
      "Good at coding in R, Python or Stata, with clean, documented code",
      "Experience working with national disease programmes",
      "Able to lead research on your own and guide junior staff"
    ],
    howToApply: "Apply online on the IHI recruitment portal: recruitment.ihi.or.tz/ihicareers/Career.aspx, then open this vacancy, before 31 December 2026. does not charge any fee."
  },
  {
    title: "Research Scientist (PhD Student)",
    org: "Ifakara Health Institute (IHI)",
    location: "Dodoma",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "https://recruitment.ihi.or.tz/ihicareers/Career.aspx",
    field: "Health Research & AI",
    sector: ["health", "ict"],
    summary: "Research how safe and accurate AI chat models are when used in health care, design ways to test them and publish the results.",
    requirements: [
      "Master's degree in Computer Science, Public Health, Statistics, Data Science or similar",
      "Hands-on experience prompting, fine-tuning or testing large language models",
      "Strong research and data analysis skills",
      "Research publications or project management experience is a plus",
      "Very good English and Kiswahili, spoken and written"
    ],
    howToApply: "Apply online on the IHI recruitment portal: recruitment.ihi.or.tz/ihicareers/Career.aspx, then open this vacancy, before 31 December 2026. does not charge any fee."
  },
  {
    title: "Community Program Coordinator",
    org: "Plan International",
    location: "Geita",
    type: "job",
    posted: "2026-12-17",
    deadline: "2027-01-08",
    link: "https://jobs.plan-international.org",
    field: "Community Development",
    sector: "ngo",
    summary: "Run child sponsorship and grant-funded projects in a Geita programme area, manage budgets and supervise interns and data clerks.",
    requirements: [
      "Bachelor's degree in Social Work, Sociology, Development Studies or similar",
      "At least 5 years of work with an international NGO",
      "Experience running projects that cover several sectors",
      "Can ride a motorcycle and holds a motorcycle licence",
      "Good with Word, Excel, Outlook and PowerPoint"
    ],
    howToApply: "Apply online on the Plan International jobs portal: jobs.plan-international.org, then open this vacancy, before 8 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Driver & Operations Assistant",
    org: "Plan International",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2027-01-08",
    link: "https://jobs.plan-international.org/job/Dar-es-Salaam-Driver-&-Operations-Assistant/1467192533/",
    field: "Driving & Administration",
    sector: ["ngo", "logistics"],
    summary: "Drive staff and visitors safely, look after the office vehicle and its records, and help with office work, meetings and project events.",
    requirements: [
      "Diploma in Business Administration, Office Management, Logistics or similar",
      "At least 3 years as a professional driver with an NGO, government or big company",
      "Valid Class C driving licence or higher and a defensive driving certificate",
      "Clean driving record and basic vehicle maintenance skills",
      "Can use Word, Excel and Outlook"
    ],
    howToApply: "Apply online through the Plan International recruitment portal (use the link) with a short CV, a brief cover letter and copies of your certificates before 8 January 2027."
  },
  {
    title: "Senior Lead Technician",
    org: "Power Providers Company Limited",
    location: "Arusha",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-30",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSe8liK8IuDMEKo2_fJVZlYMTpWzjBlWdws7OdS1SGvnQoNGHg/viewform",
    field: "Solar & Renewable Energy",
    sector: ["engineering", "mining"],
    summary: "Lead a technical team that installs, starts up and maintains solar power systems, making sure site work is safe, well done and on time.",
    requirements: [
      "NTA Level 6 or higher in Electrical, Electronics, Renewable Energy or similar",
      "At least 5 years of work on solar or renewable energy systems",
      "Valid EWURA Class S3 or Class C licence",
      "Valid driving licence and real driving experience",
      "Experience leading technical teams"
    ],
    howToApply: "Do both steps before 30 December 2026: (1) email an application letter, CV, certificates, EWURA licence and driving licence to info@powerproviders.co.tz, and (2) fill in the company's screening questionnaire (use the link)."
  },
  {
    title: "Multi-Skilled Administrative Operative (Consular Section)",
    org: "Embassy of Belgium in Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-29",
    link: "",
    field: "Administration & Customer Service",
    sector: "admin",
    summary: "Help visitors and applicants at the embassy's consular desk, check their documents, answer emails and calls, and review consular invoices and receipts. One-year full-time contract.",
    requirements: [
      "Completed upper secondary school, or relevant work experience",
      "At least 2 years in consular work or customer service",
      "Good with Word, Excel, PowerPoint and Outlook",
      "Very good English, spoken and written",
      "Dutch, French or Kiswahili is a plus"
    ],
    howToApply: "Email a short motivation letter and an English CV with a photo to Mr. Pierre Bertels, Head of Administration, at pierre.bertels@diplobel.fed.be before 29 December 2026. Shortlisted candidates will be invited for an interview and a test."
  },
  {
    title: "Accounts Payable Technician (VAT and Admin)",
    org: "U.S. Embassy in Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2027-01-05",
    link: "https://tz.usembassy.gov/embassy/jobs/",
    field: "Accounting & Finance",
    sector: ["banking", "admin"],
    summary: "Handle payments to suppliers and staff and money owed to the Embassy's finance office, making sure every transaction is accurate and follows the rules.",
    requirements: [
      "At least 2 years of college or university study in Finance, Accounting, Business Administration or similar",
      "At least 2 years in accounts payable or receivable, disbursements or vouchering",
      "Good English and fluent Swahili (both may be tested)",
      "Good with Word, Excel, Outlook and PowerPoint",
      "Able to get security and medical clearance"
    ],
    howToApply: "Apply online on the U.S. Embassy Tanzania jobs page: tz.usembassy.gov/embassy/jobs/, then open this vacancy, before 5 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Audit Administrator",
    org: "RSM Tanzania",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "https://www.rsm.global/tanzania/auditadministrator",
    field: "Administration",
    sector: ["admin", "banking"],
    summary: "Support the audit team with office work: keep proposal and marketing records up to date, prepare and format reports, and follow up on timesheets and training.",
    requirements: [
      "Diploma or Advanced Diploma in Business Administration, Office Management, Accounting or similar",
      "2 to 3 years of office administration or coordination work",
      "Very good Word and Excel skills, especially formatting reports",
      "Well organised, able to meet deadlines and keep information confidential",
      "Experience in an audit or accounting firm is an advantage"
    ],
    howToApply: "Apply online on the RSM Tanzania recruitment page before 31 December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Sales Engineer - Mechanical",
    org: "Mizztech Tanzania Limited",
    location: "Mwanza",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-31",
    link: "",
    field: "Sales & Engineering",
    sector: ["sales", "mining"],
    summary: "A graduate role selling mining and industrial equipment in Mwanza: look after customers, help them choose the right products and find new business.",
    requirements: [
      "Bachelor's degree in Mechanical or Metallurgical Engineering",
      "Basic knowledge of bearings and pumps",
      "Good English and Swahili, spoken and written",
      "Must live in Mwanza or be ready to move there, and be ready to travel",
      "Tanzanian citizens only"
    ],
    howToApply: "Email your CV to charles.komen@mizztech.com or john.gittigan@mizztech.com before 31 December 2026 (reference MIZZ/HR/12/26)."
  },
  {
    title: "Technical Trainer - OHS",
    org: "Barrick Gold Corporation",
    location: "Tarime, Mara",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-29",
    link: "https://ehkn.fa.ca2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/243635",
    field: "Mining Safety & Training",
    sector: ["mining", "education"],
    summary: "Plan and run underground safety and technical training at the mine, check workers' skills, carry out inspections and help investigate incidents.",
    requirements: [
      "Secondary education plus a college qualification in training or a related field",
      "At least 5 years in underground mining safety and training, including supervision",
      "5 years or more operating heavy mobile equipment underground",
      "Level III First Aid certificate, blasting certificate and a light vehicle driving licence",
      "NOSHC I and II or Certificate IV in workplace training is an advantage"
    ],
    howToApply: "Apply online on the Barrick careers portal with an updated CV and your certificates before 29 December 2026. Barrick does not charge any fee to apply."
  },
  {
    title: "UG Mechanical Fitter",
    org: "Barrick Gold Corporation",
    location: "Tarime, Mara",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-29",
    link: "https://ehkn.fa.ca2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/243594",
    field: "Mechanical Engineering",
    sector: ["mining", "engineering"],
    summary: "Service, repair and inspect underground mining machines, plan maintenance work and keep equipment running safely with little downtime.",
    requirements: [
      "Trade qualification or technician certificate in mechanical engineering",
      "At least 5 years after apprenticeship working on underground mobile mining machines",
      "Experience with Sandvik and Caterpillar equipment is a strong plus",
      "Good fault-finding skills and a strong safety record",
      "Basic computer skills (Excel, Word, Outlook), good English and able to drive"
    ],
    howToApply: "Apply online on the Barrick careers portal (job reference 243594) with an updated CV before 29 December 2026. Barrick does not charge any fee to apply."
  },
  {
    title: "Manager Capital Expenditure (CAPEX)",
    org: "CRDB Bank PLC",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-30",
    link: "https://crdbbank.co.tz/careers",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Run the bank's budgeting and tracking of capital projects such as branches and technology, report on spending and find ways to cut costs.",
    requirements: [
      "Bachelor's degree in computer science, engineering, statistics, data science, project management or a related field",
      "At least 5 years in FP&A, budgeting, cost management, project finance or investment appraisal",
      "Skilled in financial modelling and investment appraisal (NPV, IRR, payback)",
      "Good with Power BI, Excel, SQL and ERP systems",
      "A Master's degree or CPA, ACCA, CFA or PMP is an advantage"
    ],
    howToApply: "Apply online on the CRDB Bank careers page: crdbbank.co.tz/careers, then open this vacancy, before 30 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Manager Operational Expenditure (OPEX)",
    org: "CRDB Bank PLC",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-17",
    deadline: "2026-12-30",
    link: "https://careers.crdbbank.co.tz/jobs",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Lead the planning and control of the bank's running costs, tracking spending against budget, reporting to management and finding ways to save money.",
    requirements: [
      "Bachelor's degree in Finance, Accounting, Economics, Business, Statistics or a similar field",
      "At least 5 years in budgeting, cost management, FP&A or management accounting",
      "Experience preparing budgets, analysing costs and writing management reports",
      "Good skills in Excel, Power BI and ERP systems",
      "CPA, ACCA, CFA, CIMA or a Master's degree is an advantage"
    ],
    howToApply: "Apply online on the CRDB Bank careers portal with an updated CV before 30 December 2026. CRDB does not charge any fee to apply."
  },
  {
    title: "Pilot - Aerial Monitoring and Technical Advisor Law Enforcement (2 Posts)",
    org: "Frankfurt Zoological Society (FZS)",
    location: "Lindi / Morogoro",
    type: "job",
    posted: "2026-12-16",
    deadline: "2027-01-11",
    link: "https://zoologisch.jobs.personio.de/job/2937257?_pc=3489203",
    field: "Aviation / Wildlife Conservation",
    sector: ["ngo", "other"],
    summary: "Fly and look after conservation aircraft in Selous Game Reserve or Nyerere National Park, carrying out anti-poaching patrols and wildlife counts with TAWA and TANAPA.",
    requirements: [
      "Experienced pilot, ideally around 2,000 flying hours",
      "Experience flying in remote field locations",
      "Background in law enforcement and aerial monitoring in protected areas",
      "Good knowledge of aircraft maintenance, safety rules and flight procedures",
      "Valid pilot licence"
    ],
    howToApply: "Apply online on the FZS careers portal (link above) by 11 January 2027. Combine your cover letter, detailed CV with references, and copies of certificates and pilot licences into one PDF file."
  },
  {
    title: "Technical Operator - Brewing",
    org: "East African Breweries PLC (EABL) - Diageo",
    location: "Mwanza",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-27",
    link: "https://diageo.wd3.myworkdayjobs.com/Diageo_Careers/job/Mwanza-Tanzania/Technical-Operator-Brewing_JR1133290",
    field: "Manufacturing / Brewing",
    sector: "engineering",
    summary: "Run and look after brewery production machines in Mwanza, keeping them safe, clean and producing beer to quality and food safety standards.",
    requirements: [
      "Diploma or degree in Food Science and Technology, or a degree in Chemical Engineering",
      "At least 3 years running machines and doing routine maintenance in a factory",
      "Able to spot and fix problems on the production line",
      "Careful about safety, hygiene and product quality"
    ],
    howToApply: "Apply online on the Diageo careers portal (job reference JR1133290) with a 1-2 page CV and a one-page cover letter before 27 December 2026. Diageo does not charge any fee."
  },
  {
    title: "Logistics and Transit Operations Officer",
    org: "People Project Co. Ltd (for a client company)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-30",
    link: "https://peopleproject-co-limited.careers-page.com/jobs/88f24e89-70ff-4258-853b-43193cfb5505",
    field: "Logistics & Transport",
    sector: "logistics",
    summary: "Track trucks and drivers day to day for a transport company, keep deliveries on time and handle delays, including some evening and weekend duty.",
    requirements: [
      "Diploma or degree in logistics, transport, supply chain, business or a similar field",
      "3 to 5 years in transport, logistics, fleet or transit work",
      "Experience following truck movements and coordinating drivers",
      "Comfortable with GPS tracking systems and Microsoft Office",
      "Ready for on-call duty outside normal office hours"
    ],
    howToApply: "Apply online through the People Project Co. Ltd recruitment portal before 30 December 2026."
  },
  {
    title: "Lecturer in ICT (5 posts)",
    org: "Ruaha Catholic University (RUCU)",
    location: "Iringa",
    type: "job",
    posted: "2026-12-16",
    deadline: "2027-01-15",
    link: "",
    field: "ICT / Teaching",
    sector: ["education", "ict"],
    summary: "Teach ICT courses to university students in Iringa as a full lecturer.",
    requirements: [
      "PhD in ICT or a related field"
    ],
    howToApply: "Send your application by email to dhrm@rucu.ac.tz before 15 January 2027. Phone: 0699 997 950."
  },
  {
    title: "Assistant Lecturer in ICT (6 posts)",
    org: "Ruaha Catholic University (RUCU)",
    location: "Iringa",
    type: "job",
    posted: "2026-12-16",
    deadline: "2027-01-15",
    link: "",
    field: "ICT / Teaching",
    sector: ["education", "ict"],
    summary: "Support teaching of ICT courses at the university as an assistant lecturer.",
    requirements: [
      "Master's degree in ICT or a related field",
      "GPA of at least 3.5"
    ],
    howToApply: "Send your application by email to dhrm@rucu.ac.tz before 15 January 2027. Phone: 0699 997 950."
  },
  {
    title: "Library Assistant",
    org: "Tanzanian Training Centre for International Health (TTCIH)",
    location: "Ifakara, Morogoro",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-25",
    link: "",
    field: "Library & Information Science",
    sector: ["education", "admin"],
    summary: "Run the daily library services at a health training college and help move it to a modern digital library.",
    requirements: [
      "Diploma in Library and Information Science, Records Management, IT or a related field",
      "2 years' work in a library or academic institution; fresh graduates with strong ICT skills may be considered",
      "Knows library systems, cataloguing and digital resources such as e-books and online databases",
      "Good with MS Office, email and online search",
      "Patient, organised and good with people"
    ],
    howToApply: "Email a signed application letter, CV with two referees, copies of certificates, any professional registration and a copy of your National ID or passport to info@ttcih.ac.tz with the subject \"Library Assistant\" before 25 December 2026 at 5:00 PM. No fee is charged."
  },
  {
    title: "Optometry Tutor (3 posts)",
    org: "Tanzanian Training Centre for International Health (TTCIH)",
    location: "Ifakara, Morogoro",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-25",
    link: "",
    field: "Health / Teaching",
    sector: ["education", "health"],
    summary: "Teach optometry students in class and in the clinic, supervise their practice and assess their progress.",
    requirements: [
      "Diploma or Bachelor's degree in Optometry",
      "Full registration with the Optometry Council of Tanzania and a valid practising licence",
      "At least 2 years of clinical optometry work",
      "Skilled in eye examinations, refraction and optometric equipment",
      "A teaching qualification is an advantage"
    ],
    howToApply: "Email a signed application letter, CV with two referees, copies of certificates, proof of registration, practising licence and a copy of your National ID or passport to info@ttcih.ac.tz with the subject \"Optometry Tutor\" before 25 December 2026 at 5:00 PM. No fee is charged."
  },
  {
    title: "Billing Officer",
    org: "Cerba Lancet Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-27",
    link: "",
    field: "Finance & Accounting",
    sector: ["health", "banking"],
    summary: "Prepare correct bills on time, allocate customer payments and handle cash for a medical laboratory, following finance and tax rules.",
    requirements: [
      "Bachelor's degree in Accounting, Finance or a business field",
      "2 years in accounts receivable or general accounting",
      "Knows accounting principles well",
      "Good with Excel and other Microsoft Office tools",
      "Strong with numbers, analysis and reconciliations"
    ],
    howToApply: "Email your CV, copies of certificates, contact details and references to career@lancet.co.tz before 27 December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Procurement Officer",
    org: "Cerba Lancet Tanzania",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-27",
    link: "",
    field: "Procurement & Supply Chain",
    sector: ["health", "logistics"],
    summary: "Run the buying of goods and services for a medical laboratory on time and at good prices, following company procurement rules.",
    requirements: [
      "Diploma or higher in Procurement, Supply Chain or Stores Management",
      "Procurement experience, ideally in a lab or health facility",
      "Professional membership such as KISM or CIPS is an advantage"
    ],
    howToApply: "Email your CV, copies of certificates, contact details and references to career@lancet.co.tz before 27 December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Finance Personnel",
    org: "Defreeh Logistics Company Ltd",
    location: "Dar es Salaam, Mwanza",
    type: "job",
    posted: "2026-12-16",
    deadline: "2026-12-25",
    link: "",
    field: "Accounting & Finance",
    sector: ["logistics", "banking"],
    summary: "Look after the finances and reports of a clearing and forwarding company, with posts in Dar es Salaam and Mwanza.",
    requirements: [
      "Bachelor's degree in finance, accounting or similar",
      "2 to 3 years at a logistics company, ideally in clearing and forwarding",
      "Good grasp of basic accounting and financial reporting",
      "Strong Excel and Word skills",
      "Honest, accurate and able to meet deadlines under pressure"
    ],
    howToApply: "Email your CV to hr@defreehlogistics.co.tz before 25 December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Hospital Receptionist / Patient Services Administrator",
    org: "Nulife Health Care Centre",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-25",
    link: "",
    field: "Health Administration",
    sector: ["health", "admin"],
    summary: "Run the front desk at a clinic in Masaki: welcome patients, book appointments, keep records and handle billing and insurance papers.",
    requirements: [
      "Diploma or certificate in business, health administration, secretarial studies or similar",
      "Experience in a hospital or clinic is preferred",
      "Good with Microsoft Office; hospital records systems are a plus",
      "Clear communication, well organised and able to keep patient details private"
    ],
    howToApply: "Email a detailed CV and a cover letter to yesuwangupekee@gmail.com before 25 December 2026. The employer says no payment is asked at any stage."
  },
  {
    title: "Graduate Trainee Program - Tanzania",
    org: "Bayer East Africa",
    location: "Mbeya",
    type: "internship",
    posted: "2026-12-15",
    deadline: "2027-01-06",
    link: "https://bayer.wd103.myworkdayjobs.com/Bayer_External_Career_Site/job/Mbeya/Graduate-Trainee-Program---Tanzania_JR10003948",
    field: "Agriculture & Supply Chain",
    sector: ["agriculture"],
    summary: "A two-year full-time training programme for recent graduates, rotating through areas like agronomy, production, quality and supply chain, with a chance of a full-time job at the end.",
    requirements: [
      "Bachelor's degree in agriculture, agronomy, electrical engineering, supply chain or similar, finished within two years before November 2026",
      "GPA of at least 3.0 or Upper Second class",
      "Living in Tanzania and allowed to work here",
      "Good English, written and spoken",
      "Internship or research experience is a plus"
    ],
    howToApply: "Apply online on the Bayer careers page before 6 January 2027 with a 1-2 page CV and a short cover letter. Bayer does not charge any fees."
  },
  {
    title: "Logistics Officer",
    org: "East, Central and Southern Africa Health Community (ECSA-HC)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-31",
    link: "https://ecsahc.org/opportunities/jobs",
    field: "Logistics",
    sector: ["health", "logistics"],
    summary: "Run logistics work for a regional health body based in Arusha, on a three-year contract that can be renewed.",
    requirements: [
      "At least 10 years of relevant work experience"
    ],
    howToApply: "Apply online on the ECSA-HC jobs page: ecsahc.org/opportunities/jobs, then open this vacancy, before 31 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Youth Leadership Program 2027 (Kagera, Mwanza, Geita, Mara)",
    org: "Digital Opportunity Trust (DOT) with HakiZetu",
    location: "Kagera, Mwanza, Geita, Mara",
    type: "internship",
    posted: "2026-12-15",
    deadline: "2026-12-31",
    link: "https://hakizetu.org/tz/call-for-application/",
    field: "Youth Leadership & Community Development",
    sector: ["ngo", "education"],
    summary: "A 2027 youth programme by DOT's Going Beyond project for recent graduates who want to build leadership skills and make a positive change in their communities.",
    requirements: [
      "Living in Kagera, Mwanza, Geita or Mara region",
      "Recent university or college graduate (TVET certificate accepted)",
      "Aged 18 to 35",
      "Basic computer skills",
      "No work experience needed; women and people with disabilities encouraged"
    ],
    howToApply: "Fill in and submit the online application form on the HakiZetu call-for-application page before 31 December 2026. Questions: +255 759 251 033 or +255 762 351 937."
  },
  {
    title: "Youth Leadership Program 2027 (Dar es Salaam, Tabora)",
    org: "Digital Opportunity Trust (DOT) with Her Initiative",
    location: "Dar es Salaam, Tabora",
    type: "internship",
    posted: "2026-12-15",
    deadline: "2026-12-31",
    link: "",
    field: "Youth Leadership & Community Development",
    sector: ["ngo", "education"],
    summary: "A 2027 youth programme by DOT's Going Beyond project, run with Her Initiative, for young people in Dar es Salaam and Tabora who want to grow as community leaders.",
    requirements: [
      "Living in Dar es Salaam or Tabora",
      "Aged 18 to 35",
      "Diploma, degree or TVET certificate",
      "Basic digital skills",
      "Women and people with disabilities encouraged to apply"
    ],
    howToApply: "Apply through the online form shared by Her Initiative (details at www.herinitiative.or.tz) before 31 December 2026."
  },
  {
    title: "Crop System Agronomist",
    org: "Bayer",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-15",
    deadline: "2027-01-15",
    link: "https://bayer.wd103.myworkdayjobs.com/en-US/Bayer_External_Career_Site/job/Remote-Workforce-in-United-Republic-of-Tanzania/Crop-System-Agronomist_JR10003055/apply",
    field: "Agriculture & Agronomy",
    sector: "agriculture",
    summary: "Fully remote role running field trials of seeds, crop protection and new farming technologies, and passing the results on to sales teams and farmers.",
    requirements: [
      "Bachelor's degree in a relevant field",
      "At least 5 years in agricultural research",
      "Able to plan and run quality field trials",
      "Good knowledge of the seed and crop protection business",
      "Fluent in English and Kiswahili"
    ],
    howToApply: "Apply online through the Bayer careers portal (job ID JR10003055) before 15 January 2027."
  },
  {
    title: "Aftersales Field Support Associate",
    org: "BURN Manufacturing (BURN)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-15",
    deadline: "2027-02-17",
    link: "https://burnmanufacturing.applytojob.com/apply/rrnO1tDAq3/Aftersales-Field-Support-Associate-Dar-Es-Salaam",
    field: "Customer Service & Technical Support",
    sector: ["sales", "engineering"],
    summary: "Handle warranty claims, cookstove swaps and repairs for customers at the Dar es Salaam service point, and keep case and stock records accurate.",
    requirements: [
      "Diploma in electrical, mechanical engineering, business or similar",
      "1 to 2 years in aftersales, customer service or technical support",
      "Able to use CRM or ticketing systems and Excel",
      "Fluent in English and Kiswahili",
      "Knows Dar es Salaam and nearby areas well"
    ],
    howToApply: "Apply online through the BURN careers portal with a short CV, a brief cover letter and copies of your certificates before 17 February 2027. BURN does not charge any fee."
  },
  {
    title: "WASH Technician",
    org: "Gadgetronix Technologies Ltd",
    location: "Arusha",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-25",
    link: "",
    field: "Water & Solar Technology",
    sector: "engineering",
    summary: "Install, service and repair water pumps, solar pumping systems and water treatment equipment for clients, with frequent travel to sites across Tanzania.",
    requirements: [
      "Diploma, FTC or similar in electrical, mechanical or renewable energy engineering",
      "At least 1 year working on water pumps, solar PV or RO systems",
      "Valid driving licence",
      "Able to read technical and electrical drawings",
      "Good English and Kiswahili"
    ],
    howToApply: "Email your CV, certificates and a short cover letter to recruitment@gadgetronix.net with the subject \"WASH Technician\" before 25 December 2026. Gadgetronix does not charge any fee."
  },
  {
    title: "Medical Doctor Intern",
    org: "Ifakara Health Institute (IHI)",
    location: "Dar es Salaam",
    type: "internship",
    posted: "2026-12-15",
    deadline: "2026-12-28",
    link: "https://recruitment.ihi.or.tz/ihicareers/Career.aspx?ext=7&cc=jDjnpaqYiKk%3d",
    field: "Health",
    sector: "health",
    summary: "Paid internship as the study doctor on a vaccine clinical trial, looking after the health and safety of participants from screening to follow-up.",
    requirements: [
      "Doctor of Medicine (MD) degree",
      "Registered with the Medical Council of Tanganyika",
      "Good at planning time and meeting project deadlines",
      "Able to lead meetings, settle conflicts and make decisions",
      "Fluent in both English and Kiswahili, spoken and written"
    ],
    howToApply: "Apply online through the IHI recruitment portal with a short CV, a brief cover letter and copies of your academic and professional certificates before 28 December 2026. IHI does not charge any fee at any stage."
  },
  {
    title: "Direct Sales Agents",
    org: "People Project Co. Ltd (for a client company)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-30",
    link: "https://peopleproject-co-limited.careers-page.com/jobs/7a8385cd-220a-4ca5-acd4-b737b35bc791",
    field: "Sales",
    sector: ["sales", "ict"],
    summary: "Win new home and small-business customers for an internet service provider by selling fibre internet packages door to door in assigned areas.",
    requirements: [
      "Certificate or diploma in sales, marketing, business or customer service is a plus",
      "1 to 3 years in field, door-to-door, retail or direct sales",
      "Able to use a smartphone and simple online reporting tools",
      "Good at talking to people, handling objections and meeting targets",
      "Fluent Kiswahili; working English preferred"
    ],
    howToApply: "Apply online through the People Project Co. Ltd recruitment portal before 30 December 2026."
  },
  {
    title: "Fiber-to-the-Home (FTTH) Technician",
    org: "People Project Co. Ltd (for a client company)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-30",
    link: "https://peopleproject-co-limited.careers-page.com/jobs/e0732f0b-8d46-472a-a6ab-7500eb023ce5",
    field: "Telecommunications",
    sector: ["ict", "engineering"],
    summary: "Install, splice, test and repair fibre internet connections for homes and businesses at an internet service provider.",
    requirements: [
      "Certificate or diploma in telecoms, electrical, electronics, ICT or a similar field",
      "1 to 3 years of hands-on work installing and maintaining fibre",
      "Practical skill with splicing machines, OTDR and optical power meters",
      "Basic understanding of IP networks, routers and switches",
      "Comfortable doing field work and dealing with customers"
    ],
    howToApply: "Apply online through the People Project Co. Ltd recruitment portal before 30 December 2026."
  },
  {
    title: "IP Engineer",
    org: "People Project Co. Ltd (for a client company)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-30",
    link: "https://peopleproject-co-limited.careers-page.com/jobs/24ffa397-d23f-4529-8da5-b4667e431fba",
    field: "ICT / Networking",
    sector: ["ict", "engineering"],
    summary: "Design, run and troubleshoot the IP network of an internet service provider so home and business customers stay connected.",
    requirements: [
      "Bachelor's degree in telecoms, computer engineering, IT or a similar field",
      "1 to 3 years of practical work on IP and ISP networks",
      "Hands-on with routers, switches and firewalls (MikroTik, Cisco, Huawei or similar)",
      "Good knowledge of BGP, OSPF, VLANs and IP addressing",
      "CCNA, CCNP, MTCNA or a similar certificate is a plus"
    ],
    howToApply: "Apply online through the People Project Co. Ltd recruitment portal before 30 December 2026."
  },
  {
    title: "Field Officer Intern",
    org: "Ifakara Health Institute (IHI)",
    location: "Dar es Salaam",
    type: "internship",
    posted: "2026-12-15",
    deadline: "2026-12-28",
    link: "https://recruitment.ihi.or.tz/ihicareers/Career.aspx?ext=7&cc=jDjnpaqYiKk%3d",
    field: "Health Research",
    sector: "health",
    summary: "Paid internship on a vaccine research project, helping with community awareness, recruiting study participants, collecting field data and tracking mosquitoes.",
    requirements: [
      "Bachelor's degree in Social Sciences or a related field",
      "Good at managing time and meeting project deadlines",
      "Able to coordinate meetings, solve conflicts and make decisions",
      "Strong people skills and a hard-working attitude",
      "Fluent in both English and Kiswahili, spoken and written"
    ],
    howToApply: "Apply online through the IHI careers portal with an updated CV and a short cover letter before 28 December 2026. IHI does not charge any fee at any stage."
  },
  {
    title: "Assistant Field Officer Intern",
    org: "Ifakara Health Institute (IHI)",
    location: "Dar es Salaam",
    type: "internship",
    posted: "2026-12-15",
    deadline: "2026-12-28",
    link: "https://recruitment.ihi.or.tz/ihicareers/Career.aspx?ext=7&cc=jDjnpaqYiKk%3d",
    field: "Health Research",
    sector: "health",
    summary: "Paid internship supporting field work on a vaccine research project, from community outreach and participant recruitment to data collection and mosquito surveillance.",
    requirements: [
      "Diploma in Animal Health or a related field",
      "Good at managing time and meeting project deadlines",
      "Able to coordinate meetings, solve conflicts and make decisions",
      "Strong people skills and a hard-working attitude",
      "Fluent in both English and Kiswahili, spoken and written"
    ],
    howToApply: "Apply online through the IHI recruitment portal with an updated CV, a short cover letter and copies of your academic certificates before 28 December 2026. IHI does not charge any fee at any stage."
  },
  {
    title: "Assistant Manager - IT Audit",
    org: "Diamond Trust Bank (DTB)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-29",
    link: "",
    field: "IT Audit",
    sector: ["banking", "ict"],
    summary: "Plan and lead audits of the bank's IT systems and applications and give independent assurance that IT and cybersecurity controls work.",
    requirements: [
      "Bachelor's degree in Computer Science or a related field",
      "CISA certification (an MBA is an advantage)",
      "5 to 10 years of audit experience, 5 of them at senior level in banking or a large organisation",
      "ISACA or similar professional membership preferred",
      "Strong evaluation, communication and reporting skills"
    ],
    howToApply: "Email your application letter and CV to recruitment2026@diamondtrust.co.tz before 29 December 2026."
  },
  {
    title: "Youth Engagement Specialist: Gender Justice and Feminist Leadership",
    org: "MS TCDC (ActionAid Denmark)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-15",
    deadline: "2027-01-03",
    link: "",
    field: "Gender & Youth Development",
    sector: "ngo",
    summary: "Help country teams and youth networks build gender-transformative and feminist leadership approaches into their programmes, training and learning.",
    requirements: [
      "Degree in Gender Studies, Development, Social Sciences, Human Rights, Education or a related field",
      "At least 5 years of experience in gender justice, women's rights or youth work",
      "Experience designing and running participatory learning for youth-led groups",
      "Good understanding of social norms change and positive masculinities",
      "Fluent English and strong facilitation skills"
    ],
    howToApply: "Apply online through the MS TCDC jobs page at www.mstcdc.or.tz/jobs before 3 January 2027."
  },
  {
    title: "Youth Engagement Specialist: Young People's Leadership in Humanitarian Action",
    org: "MS TCDC (ActionAid Denmark)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-15",
    deadline: "2027-01-03",
    link: "",
    field: "Humanitarian & Youth Development",
    sector: "ngo",
    summary: "One post supporting young people to lead in humanitarian action; the full job description is on the MS TCDC jobs page.",
    howToApply: "Apply online through the MS TCDC jobs page at www.mstcdc.or.tz/jobs before 3 January 2027."
  },
  {
    title: "LV Fitter",
    org: "Geofields Tanzania Limited (GTL)",
    location: "Geita",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-26",
    link: "",
    field: "Mechanical Maintenance",
    sector: ["mining", "engineering"],
    summary: "Find and fix faults in light vehicles used underground at Geita Gold Mine, do breakdown repairs and scheduled servicing, and keep safety rules.",
    requirements: [
      "Relevant trade qualification and secondary school education",
      "At least 2 years of experience after apprenticeship",
      "Experience with underground mining vehicles, especially Toyota",
      "Skilled in auto electrics and diesel engines",
      "Valid Tanzanian driving licence and basic first aid"
    ],
    howToApply: "Email a CV of 1 to 2 pages and a one-page cover letter to recruitment@geofields.co.tz with the subject \"LV Fitter job at Geofields Tanzania Limited - December 2026\" before 26 December 2026, 18:00. Geofields does not take money for jobs."
  },
  {
    title: "Maintenance Fitter",
    org: "Geofields Tanzania Limited (GTL)",
    location: "Geita",
    type: "job",
    posted: "2026-12-15",
    deadline: "2026-12-26",
    link: "",
    field: "Mechanical Maintenance",
    sector: ["mining", "engineering"],
    summary: "Diagnose, repair and service heavy underground mining machines such as loaders and trucks at Geita Gold Mine.",
    requirements: [
      "Relevant trade qualification and secondary school education",
      "At least 2 years of experience after apprenticeship in underground mining",
      "Experience with machines from Caterpillar, Sandvik, Normet, Volvo or similar",
      "Skilled in auto electrics, hydraulics and diesel engines",
      "Valid Tanzanian driving licence and basic first aid"
    ],
    howToApply: "Email a CV of 1 to 2 pages and a one-page cover letter to recruitment@geofields.co.tz with the subject \"Maintenance Fitter job at Geofields Tanzania Limited - December 2026\" before 26 December 2026, 18:00. Geofields does not take money for jobs."
  },
  {
    title: "Sales and Marketing Manager",
    org: "Gaini Company Ltd",
    location: "Pwani",
    type: "job",
    posted: "2026-12-14",
    deadline: "2026-12-30",
    link: "",
    field: "Sales & Marketing",
    sector: ["engineering", "sales"],
    summary: "Lead the sales and marketing team of a construction company, set targets, win new customers and report on results.",
    requirements: [
      "Bachelor's degree in Marketing, Business Administration, Sales Management or a related field",
      "At least 5 years of experience in sales and marketing management",
      "Strong leadership, negotiation and communication skills",
      "Good analytical and planning skills"
    ],
    howToApply: "Email your updated CV, academic certificates and a cover letter to gainicompany2018@gmail.com with the subject \"Application for Sales and Marketing Manager\" before 30 December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Safety Officer",
    org: "Gaini Company Ltd",
    location: "Pwani",
    type: "job",
    posted: "2026-12-14",
    deadline: "2026-12-30",
    link: "",
    field: "Occupational Health & Safety",
    sector: "engineering",
    summary: "Run health and safety at a construction company: inspections, risk assessments, safety training, PPE checks and accident investigations.",
    requirements: [
      "Diploma or Bachelor's degree in Occupational Health and Safety, Environmental Health or a related field",
      "At least 5 years of experience in a similar role",
      "Good knowledge of safety standards and regulations",
      "Strong communication and inspection skills"
    ],
    howToApply: "Email your updated CV, academic certificates and a cover letter to gainicompany2018@gmail.com with the subject \"Application for Safety Officer\" before 30 December 2026. Only shortlisted candidates will be contacted."
  },
  {
    title: "Italian & French Sales Experts",
    org: "African Scenic Safaris",
    location: "Moshi",
    type: "job",
    posted: "2026-12-14",
    deadline: "2027-01-07",
    link: "",
    field: "Tourism Sales",
    sector: ["hospitality", "sales"],
    summary: "Two-year contract designing safari and trekking trips for Italian and French speaking clients, handling bookings, quotations and travel arrangements.",
    requirements: [
      "Fluent in Italian or French",
      "Able to design tailor-made safari and trekking itineraries",
      "Good at advising clients, managing bookings and preparing quotations",
      "Strong customer service skills"
    ],
    howToApply: "Email your application to hr@africanscenicsafaris.com before 7 January 2027."
  },
  {
    title: "HOPAC Merit Scholarship (AS and A Level)",
    org: "Haven of Peace Academy (HOPAC)",
    location: "Tanzania",
    type: "scholarship",
    posted: "2026-12-14",
    deadline: "2027-02-26",
    link: "",
    field: "Secondary Education",
    sector: "education",
    summary: "Scholarship covering up to 100% of tuition fees for the school's AS and A Level programme, for bright Tanzanian students with real financial need.",
    requirements: [
      "Tanzanian citizen",
      "Aged 16 to 18 years by August 2027",
      "Finished Form Four or its equivalent",
      "Outstanding academic record and genuine financial need"
    ],
    howToApply: "Get the application packet from www.hopac.sc.tz and apply before 26 February 2027."
  },
  {
    title: "Security Operations Officer",
    org: "PrimeVista Limited",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-14",
    deadline: "2026-12-31",
    link: "",
    field: "Security",
    sector: "other",
    summary: "Full-time role leading daily security operations: recruiting, training and deploying guards, inspecting sites day and night, and winning new clients.",
    requirements: [
      "Proven experience in private security operations and supervision (mandatory)",
      "Strong leadership, communication and organisational skills",
      "Honest, disciplined and able to make sound decisions on your own",
      "Flexible to respond to emergencies",
      "Business development experience is an advantage"
    ],
    howToApply: "Email your CV and cover letter to info@primevista.co.tz with the subject \"Security Operations Officer\" before 31 December 2026."
  },
  {
    title: "Attachment Programme, Cohort 1 2027",
    org: "Swahilipot Hub",
    location: "Kenya",
    type: "internship",
    posted: "2026-12-14",
    deadline: "2026-12-31",
    link: "https://bit.ly/swahilipotattachmentcohortone",
    field: "Attachment (various departments)",
    sector: ["ngo", "ict"],
    summary: "Hands-on attachment at a youth innovation hub in Kenya, starting 14 January 2027, in departments such as Technology, HR, Administration, Procurement, Communication, Monitoring and Evaluation, Creative Arts and Entrepreneurship.",
    howToApply: "Apply online at https://bit.ly/swahilipotattachmentcohortone before 31 December 2026."
  },
  {
    title: "Direct Sales Agent (100 posts)",
    org: "National Bank of Commerce (NBC)",
    location: "Dar es Salaam",
    type: "job",
    posted: "2026-12-14",
    deadline: "2027-01-14",
    link: "",
    field: "Banking Sales",
    sector: ["banking", "sales"],
    summary: "12-month contract selling the bank's products and services for the NBC Mnazi Mmoja branch in Dar es Salaam.",
    requirements: [
      "Form Four education or higher",
      "CV, academic certificates and NIDA ID",
      "TIN number",
      "Introduction letter from your Ward Executive Officer"
    ],
    howToApply: "Take your CV, academic certificates, NIDA ID, TIN number and a letter from your Ward Executive Officer in person to NBC Mnazi Mmoja Branch, Dar es Salaam, before 14 January 2027. Contact Mzakilu Majid (Team Leader) on 0760 617 881. NBC does not charge any fee for recruitment."
  },
  {
    title: "Credit Analyst",
    org: "Equity Bank",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-11",
    deadline: "2026-12-26",
    link: "https://equitygroupholdings.com/tz/careers",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Analyse loan applications and customer credit for the bank as it grows.",
    howToApply: "Apply online on the Equity Bank Tanzania careers page: equitygroupholdings.com/tz/careers, then open this vacancy, before 26 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Relationship Officer - Early Arrears",
    org: "Equity Bank",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-11",
    deadline: "2026-12-26",
    link: "https://equitygroupholdings.com/tz/careers",
    field: "Banking & Finance",
    sector: "banking",
    summary: "Follow up with customers whose loan repayments have recently fallen behind.",
    howToApply: "Apply online on the Equity Bank Tanzania careers page: equitygroupholdings.com/tz/careers, then open this vacancy, before 26 December 2026. Applying is free: never pay anyone for a job."
  },
  {
    title: "Business Manager",
    org: "Mwananchi Communications Ltd (MCL)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-10",
    deadline: "2026-12-31",
    link: "https://careers.mcl.co.tz",
    field: "Business Development & Sales",
    sector: ["media", "sales"],
    summary: "Drive business growth and revenue for a major newspaper and media company by building strong client relationships.",
    requirements: [
      "Bachelor's degree in Business Administration, Marketing, Sales or a related field",
      "Proven experience in business development, sales or commercial management",
      "Strong record of growing revenue and meeting business targets",
      "Excellent relationship management, negotiation and communication skills"
    ],
    howToApply: "Apply online at https://careers.mcl.co.tz or email hrm@tz.nationmedia.com before 31 December 2026."
  },
  {
    title: "Administrative Assistant",
    org: "East, Central and Southern Africa Health Community (ECSA-HC)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-10",
    deadline: "2027-01-29",
    link: "https://ecsahc.org/opportunities/jobs",
    field: "Administration",
    sector: ["health", "admin"],
    summary: "Give administrative and communication support to the ECSA College of Obstetrics and Gynaecology (ECSACOG), handling records, letters and meetings.",
    requirements: [
      "Aged 18 years or above",
      "Good at managing records, correspondence and meetings",
      "Able to help coordinate college activities"
    ],
    howToApply: "Apply online on the ECSA-HC jobs page: ecsahc.org/opportunities/jobs, then open this vacancy, before 29 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Training and Examination Assistant",
    org: "East, Central and Southern Africa Health Community (ECSA-HC)",
    location: "Arusha",
    type: "job",
    posted: "2026-12-10",
    deadline: "2027-01-29",
    link: "https://ecsahc.org/opportunities/jobs",
    field: "Training & Education",
    sector: ["health", "education"],
    summary: "Support trainee registration, programme management, e-learning platforms and exams at the ECSA College of Obstetrics and Gynaecology (ECSACOG).",
    requirements: [
      "Aged 18 years or above",
      "Able to run e-learning platforms and exams",
      "Able to give logistical and technical support for training"
    ],
    howToApply: "Apply online on the ECSA-HC jobs page: ecsahc.org/opportunities/jobs, then open this vacancy, before 29 January 2027. Applying is free: never pay anyone for a job."
  },
  {
    title: "Site Operations Manager",
    org: "Niajiri (for a client company)",
    location: "Simiyu",
    type: "job",
    posted: "2026-12-10",
    deadline: "2027-01-13",
    link: "https://match.niajiri.africa/",
    field: "Engineering",
    sector: ["engineering", "mining"],
    summary: "Lead all site work full-time, turning project plans into safe, on-time delivery and managing staff, materials and equipment.",
    requirements: [
      "Degree or diploma in Civil, Electrical or Mechanical Engineering",
      "ERB registration",
      "At least 7 years of experience on REA projects",
      "Experience managing large multi-disciplinary site teams"
    ],
    howToApply: "Apply online through Niajiri at https://match.niajiri.africa/ before 13 January 2027."
  },
  {
    title: "Business Studies Teacher",
    org: "Istiqaama Tanga Islamic Secondary School",
    location: "Tanga",
    type: "job",
    posted: "2026-12-09",
    deadline: "2026-12-30",
    link: "https://www.istiqaamatz.org",
    field: "Teaching",
    sector: "education",
    summary: "Full-time teacher of Business Studies for O-Level students at an Islamic secondary school in Tanga.",
    requirements: [
      "Bachelor's degree or higher",
      "At least three years of teaching experience, able to teach O-Level",
      "Muslim with good moral values",
      "Aged 25 to 40 years",
      "Ready to work full time"
    ],
    howToApply: "Send your application by WhatsApp to +255 771 434 949 before 30 December 2026."
  },
  {
    title: "Software Developer",
    org: "Net Solutions Limited (NESO)",
    location: "Tanzania",
    type: "job",
    posted: "2026-12-09",
    deadline: "2027-01-10",
    link: "",
    field: "ICT",
    sector: "ict",
    summary: "Join NESO's technology team to build and run software systems.",
    requirements: [
      "2+ years' experience (fresh graduates are also encouraged to apply)",
      "Skills in Golang, PHP, Java Spring Boot or JavaScript",
      "React and Next.js preferred",
      "DevOps pipelines and container orchestration",
      "Technical documentation and Agile ways of working"
    ],
    howToApply: "Email your resume to recruitment@neso.co.tz with the subject \"<your name> Software developer role application\" before 10 January 2027."
  }
];
