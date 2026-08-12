// Carmel School — static demo with language switch
(function () {
  "use strict";

  var translations = {
    en: {
      "site.name": "Carmel Schools",
      "site.fullName": "Carmel Pre and Primary School",
      "site.tagline": "Dedicated to nurturing academic excellence and foundational character in a supportive environment.",
      "nav.home": "Home",
      "nav.about": "About Us",
      "nav.academics": "Academics",
      "nav.elearning": "e-Learning",
      "nav.admissions": "Admissions",
      "nav.gallery": "Gallery",
      "nav.contact": "Contact",
      "nav.portal": "Academician Portal",
      "crumb.home": "Home",
      "crumb.about": "About Us",
      "crumb.academics": "Academics",
      "crumb.gallery": "Gallery",
      "crumb.results": "Examination Results",
      "crumb.contact": "Contact",
      "crumb.admissions": "Admissions",
      "footer.accreditations": "Accreditations",
      "footer.contact": "Contact",
      "home.hero.title": "Nurturing Academic\nExcellence in Mbeya",
      "home.hero.lead": "Welcome to Carmel Pre and Primary School. We provide a foundational educational experience rooted in tradition, discipline, and modern academic rigor, ensuring every child reaches their full potential.",
      "home.hero.apply": "Apply Now →",
      "home.hero.contact": "Contact Us",
      "home.why.title": "Why Choose Carmel",
      "home.why.subtitle": "Our commitment to foundational education sets us apart.",
      "home.pillars.trust": "Institutional Trust",
      "home.pillars.trust.text": "Decades of proven academic success and community reliability.",
      "home.pillars.disciplined": "Disciplined Environment",
      "home.pillars.disciplined.text": "Fostering character, respect, and focused learning habits.",
      "home.pillars.safe": "Secure Campus",
      "home.pillars.safe.text": "A safe, enclosed environment prioritising student wellbeing.",
      "home.pillars.staff": "Professional Staff",
      "home.pillars.staff.text": "Highly qualified educators dedicated to academic rigor.",
      "home.process.title": "Admission Process",
      "home.process.subtitle": "A straightforward path to joining the Carmel family.",
      "home.process.step1.title": "Application Form",
      "home.process.step1.text": "Submit online or in person.",
      "home.process.step2.title": "Entrance Assessment",
      "home.process.step2.text": "Evaluation of foundational skills.",
      "home.process.step3.title": "Interview",
      "home.process.step3.text": "Meeting with parents and student.",
      "home.process.step4.title": "Enrollment",
      "home.process.step4.text": "Finalizing documentation and fees.",
      "home.process.link": "View detailed requirements →",
      "home.facilities.title": "Campus Facilities",
      "home.facilities.subtitle": "Purpose built environments for optimal learning.",
      "home.facilities.learning": "Learning Spaces",
      "home.facilities.modern": "Modern Classrooms",
      "home.facilities.modern.text": "Spacious, well ventilated rooms designed for focused study and interactive learning sessions.",
      "home.facilities.resource": "Resource Center",
      "home.facilities.resource.text": "Extensive collection supporting our curriculum.",
      "home.facilities.assembly": "Assembly Grounds",
      "home.facilities.assembly.text": "Daily gatherings that build discipline and community.",
      "home.gallery.title": "Campus Life in Pictures",
      "home.gallery.subtitle": "A glimpse into the daily environment at Carmel.",
      "home.gallery.link": "View Full Gallery",
      "gallery.caption.main": "Main Academic Block",
      "gallery.caption.modern": "Modern Classrooms",
      "gallery.caption.admin": "Administration Wing",
      "gallery.caption.assembly": "Morning Assembly",
      "about.hero.title": "Built on Tradition and Discipline",
      "about.hero.lead": "Carmel Pre and Primary School has served the Mbeya community with an unwavering focus on foundational learning, character formation and institutional integrity.",
      "about.story.label": "Our Story",
      "about.story.title": "A Foundation for Future Excellence",
      "about.story.text1": "From a modest beginning, the school has grown into a purpose built campus serving pre-school through Grade 7. Every decision — from classroom design to staffing — is measured against a single question: does it help a child learn well?",
      "about.story.text2": "We combine the Tanzanian national curriculum with structured reading, numeracy and character programmes, preparing pupils for national examinations and for life beyond them.",
      "about.mission.title": "Our Mission",
      "about.mission.text": "To deliver a rigorous foundational education in a safe, disciplined and nurturing environment.",
      "about.vision.title": "Our Vision",
      "about.vision.text": "To be the most trusted primary institution in the Mbeya Region for academic and character outcomes.",
      "about.values.title": "Our Values",
      "about.values.text": "Integrity, respect, diligence and service — practised daily by pupils and staff alike.",
      "about.numbers.title": "By the Numbers",
      "about.numbers.subtitle": "A snapshot of the Carmel community.",
      "about.numbers.850": "850+",
      "about.numbers.850.label": "Pupils enrolled",
      "about.numbers.45": "45",
      "about.numbers.45.label": "Qualified teachers",
      "about.numbers.ratio": "1:19",
      "about.numbers.ratio.label": "Teacher to pupil ratio",
      "about.numbers.pass": "98%",
      "about.numbers.pass.label": "Grade 7 pass rate",
      "academics.hero.title": "Academic Programmes",
      "academics.hero.lead": "A structured progression from early years play-based learning to examination-ready primary study.",
      "academics.level.age1": "Ages 3–5",
      "academics.level.age2": "Grade 1–3",
      "academics.level.age3": "Grade 4–7",
      "academics.level.pre": "Pre-School",
      "academics.level.pre.text": "Play based literacy, numeracy and social development delivered in small groups.",
      "academics.level.lower": "Lower Primary",
      "academics.level.lower.text": "Core reading, writing and arithmetic with structured daily practice.",
      "academics.level.upper": "Upper Primary",
      "academics.level.upper.text": "Subject specialisation, revision programmes and national examination preparation.",
      "academics.subjects.title": "Curriculum Subjects",
      "academics.subjects.subtitle": "Aligned with the Tanzanian national curriculum.",
      "academics.subject.maths": "Mathematics",
      "academics.subject.english": "English",
      "academics.subject.swahili": "Kiswahili",
      "academics.subject.science": "Science & Technology",
      "academics.subject.social": "Social Studies",
      "academics.subject.civics": "Civics & Moral",
      "academics.subject.vocational": "Vocational Skills",
      "academics.subject.computer": "Information & Computer Studies",
      "academics.results.title": "Examination Results",
      "academics.results.subtitle": "Securely access and download official academic performance records.",
      "academics.results.link": "Open Results Portal",
      "admissions.hero.title": "Join Our Academic Community",
      "admissions.hero.lead": "Discover a nurturing environment where academic excellence meets foundational character development. We welcome applications for the upcoming academic year.",
      "admissions.overview.title": "Admissions Overview",
      "admissions.overview.text": "Carmel Pre and Primary School offers a comprehensive educational journey. We seek students who are eager to learn, demonstrate good character, and whose families align with our educational philosophy. Admission is competitive and based on assessment results and available capacity.",
      "admissions.eligibility.title": "Eligibility Criteria",
      "admissions.eligibility.preschool": "Pre-School:",
      "admissions.eligibility.preschool.text": "Must be 3–5 years old by January 1st.",
      "admissions.eligibility.primary": "Primary:",
      "admissions.eligibility.primary.text": "Successful completion of the previous grade level.",
      "admissions.eligibility.assessment": "Pass the internal entrance assessment.",
      "admissions.process.title": "Admission Process",
      "admissions.process.step1.title": "Application Submission",
      "admissions.process.step1.text": "Complete the online form or submit the downloaded PDF with required documents.",
      "admissions.process.step2.title": "Entrance Assessment",
      "admissions.process.step2.text": "Applicants will be scheduled for a written and oral assessment to determine placement.",
      "admissions.process.step3.title": "Interview",
      "admissions.process.step3.text": "A brief meeting with parents/guardians and the school administration.",
      "admissions.process.step4.title": "Offer & Enrollment",
      "admissions.process.step4.text": "Successful candidates receive an offer letter. Enrollment is finalized upon fee payment.",
      "admissions.paper.title": "Prefer Paper?",
      "admissions.paper.text": "Download the application form to fill out manually.",
      "admissions.paper.link": "Download Admission Form (PDF)",
      "admissions.form.title": "Online Application Inquiry",
      "admissions.form.subtitle": "Fill out the form below and our admissions team will contact you shortly.",
      "admissions.form.success": "Thank you. Your inquiry has been received — our admissions team will be in touch.",
      "admissions.form.student": "Student Full Name",
      "admissions.form.contact": "Parent/Guardian Contact (Phone or Email)",
      "admissions.form.grade": "Applying For Grade Level",
      "admissions.form.select": "Select Grade",
      "admissions.grade.preschool": "Pre-School",
      "admissions.grade.kindergarten": "Kindergarten",
      "admissions.grade.grade1": "Grade 1",
      "admissions.grade.grade2": "Grade 2",
      "admissions.grade.grade3": "Grade 3",
      "admissions.grade.grade4": "Grade 4",
      "admissions.grade.grade5": "Grade 5",
      "admissions.grade.grade6": "Grade 6",
      "admissions.grade.grade7": "Grade 7",
      "admissions.form.message": "Additional Message (Optional)",
      "admissions.form.submit": "Submit Inquiry →",
      "admissions.faq.title": "Frequently Asked Questions",
      "admissions.faq.subtitle": "Common questions about the admissions process.",
      "admissions.faq.q1": "What are the school fees for the upcoming year?",
      "admissions.faq.a1": "Fee structures vary by level and are reviewed annually. Contact the bursar's office for the current schedule and payment plans.",
      "admissions.faq.q2": "Is transport provided by the school?",
      "admissions.faq.a2": "Yes. School buses serve the main routes across the Mbeya Region. Routes and pick-up points are confirmed at enrollment.",
      "admissions.faq.q3": "When is the deadline for applications?",
      "admissions.faq.a3": "Applications close six weeks before the start of the academic year, or earlier once capacity is reached.",
      "contact.hero.title": "Get in Touch",
      "contact.hero.lead": "Our administration office is open Monday to Friday, 07:30 – 16:30.",
      "contact.info.address": "Address",
      "contact.info.email": "Email",
      "contact.info.phone": "Phone",
      "contact.form.title": "Send a Message",
      "contact.form.success": "Thank you — your message has been sent.",
      "contact.form.name": "Full Name",
      "contact.form.email": "Email Address",
      "contact.form.message": "Message",
      "contact.form.submit": "Send Message",
      "elearning.title": "Student Login",
      "elearning.subtitle": "Access your e-Learning dashboard and materials.",
      "elearning.username": "Username",
      "elearning.pin": "PIN",
      "elearning.forgot": "Forgot PIN?",
      "elearning.login": "Login →",
      "elearning.help": "Need help accessing your account?",
      "elearning.support": "Contact Technical Support",
      "portal.subtitle": "Academician Portal Access",
      "portal.title": "Staff Login",
      "portal.username": "Username or Staff ID",
      "portal.password": "Password",
      "portal.forgot": "Forgot Password?",
      "portal.login": "Login →",
      "portal.note": "Secure Institutional Portal. Authorized personnel only.",
      "portal.back": "← Back to Website",
      "results.title": "Examination Results",
      "results.lead": "Securely access and download official academic performance records. Please use the provided filters to locate specific result documents.",
      "results.filter.year": "Academic Year",
      "results.filter.selectYear": "Select Year",
      "results.filter.class": "Class",
      "results.filter.selectClass": "Select Class",
      "results.filter.type": "Exam Type",
      "results.filter.selectType": "Select Type",
      "results.filter.search": "Search",
      "results.filter.clear": "Clear",
      "results.table.student": "Student ID",
      "results.table.class": "Class",
      "results.table.type": "Exam Term / Type",
      "results.table.action": "Action",
      "results.notice.title": "Official Document Verification",
      "results.notice.text": "Digital copies downloaded from this portal are officially recognised by Carmel Pre and Primary School for internal records. For certified hard copies requiring the school stamp, please present the printed PDF to the Academic Registrar's office during working hours.",
      "gallery.hero.title": "Campus Life in Pictures",
      "gallery.hero.lead": "Authentic photography of our facilities, classrooms and daily school routine.",
      "gallery.title": "Campus Life in Pictures"
    },
    sw: {
      "site.name": "Shule ya Carmel",
      "site.fullName": "Shule ya Awali na Msingi ya Carmel",
      "site.tagline": "Inakusudia kukuza umahiri wa kitaaluma na tabia nzuri katika mazingira ya kukua.",
      "nav.home": "Nyumbani",
      "nav.about": "Kuhusu Sisi",
      "nav.academics": "Mafunzo",
      "nav.elearning": "e-Learning",
      "nav.admissions": "Usajili",
      "nav.gallery": "Picha",
      "nav.contact": "Wasiliana",
      "nav.portal": "Mlango wa Wafanyakazi",
      "crumb.home": "Nyumbani",
      "crumb.about": "Kuhusu Sisi",
      "crumb.academics": "Mafunzo",
      "crumb.gallery": "Picha",
      "crumb.results": "Matokeo ya Mitihani",
      "crumb.contact": "Wasiliana",
      "crumb.admissions": "Usajili",
      "footer.accreditations": "Vifungashio",
      "footer.contact": "Wasiliana",
      "home.hero.title": "Kukuza Ustadi wa\nKitaaluma Mbeya",
      "home.hero.lead": "Karibu kwenye Shule ya Awali na Msingi ya Carmel. Tunatoa elimu ya msingi yenye msingi wa mila, nidhamu na ujuzi wa kisasa, tukihakikisha kila mtoto anafikia uwezo wake kamili.",
      "home.hero.apply": "Tuma Maombi →",
      "home.hero.contact": "Tuwasiliane",
      "home.why.title": "Kwa nini Carmel?",
      "home.why.subtitle": "Ahadi yetu ya elimu ya msingi inatofautisha.",
      "home.pillars.trust": "Uaminifu wa Taasisi",
      "home.pillars.trust.text": "Miaka ya mafanikio ya kitaaluma na uaminifu wa jamii.",
      "home.pillars.disciplined": "Mazingira ya Nidhamu",
      "home.pillars.disciplined.text": "Kukuza tabia, heshima na tabia za kujifunza kwa makini.",
      "home.pillars.safe": "Kampasi Salama",
      "home.pillars.safe.text": "Mazingira salama na yaliyolindwa yanayoweka ustawi wa mwanafunzi mbele.",
      "home.pillars.staff": "Wafundishaji Wastadi",
      "home.pillars.staff.text": "Walimu wenye sifa kubwa wanaojitolea kwa elimu ya kina.",
      "home.process.title": "Mchakato wa Usajili",
      "home.process.subtitle": "Njia ya moja kwa moja ya kujiunga na familia ya Carmel.",
      "home.process.step1.title": "Fomu ya Maombi",
      "home.process.step1.text": "Wasilisha mtandaoni au kwa mikono.",
      "home.process.step2.title": "Tathmini ya Kuingia",
      "home.process.step2.text": "Tathmini ya ujuzi wa msingi.",
      "home.process.step3.title": "Mahojiano",
      "home.process.step3.text": "Kukutana na wazazi na mwanafunzi.",
      "home.process.step4.title": "Kusajili",
      "home.process.step4.text": "Kukamilisha nyaraka na ada.",
      "home.process.link": "Tazama mahitaji ya kina →",
      "home.facilities.title": "Vifaa vya Kampasi",
      "home.facilities.subtitle": "Mazingira yaliyotengenezwa kwa elimu bora.",
      "home.facilities.learning": "Maeneo ya Kujifunza",
      "home.facilities.modern": "Darasa la Kisasa",
      "home.facilities.modern.text": "Vyumba vipana vya hewa vizuri vilivyobuniwa kwa masomo ya makini na mwingiliano.",
      "home.facilities.resource": "Kituo cha Rasilimali",
      "home.facilities.resource.text": "Mkusanyiko mpana unaounganisha mitaala yetu.",
      "home.facilities.assembly": "Uwanja wa Kusanyiko",
      "home.facilities.assembly.text": "Makusanyiko ya kila siku yanayojenga nidhamu na jamii.",
      "home.gallery.title": "Maisha ya Kampasi kwa Picha",
      "home.gallery.subtitle": "Mwangalizi wa mazingira ya kila siku ya Carmel.",
      "home.gallery.link": "Tazama Picha Zote",
      "gallery.caption.main": "Jengo Kuu la Kisomo",
      "gallery.caption.modern": "Darasa la Kisasa",
      "gallery.caption.admin": "Ofisi ya Usimamizi",
      "gallery.caption.assembly": "Mkutano wa Asubuhi",
      "about.hero.title": "Imetengenezwa kwa Mila na Nidhamu",
      "about.hero.lead": "Shule ya Awali na Msingi ya Carmel imetumikia jamii ya Mbeya kwa kujitolea kwa kujenga elimu ya msingi, tabia na uadilifu wa taasisi.",
      "about.story.label": "Hadithi Yetu",
      "about.story.title": "Msingi wa Umahiri wa Baadaye",
      "about.story.text1": "Kutoka mwanzo mdogo, shule imekua kuwa kampasi yenye lengo la kuhudumia shule ya awali hadi Darasa la 7. Kila uamuzi — kutoka kubuni darasa hadi kuajiri wafundishaji — hupimwa kwa swali moja: je, husaidia mtoto kujifunza vizuri?",
      "about.story.text2": "Tunachanganya mtaala wa Tanzania na mipango ya kusoma, hesabu na tabia, tukitayarisha wanafunzi kwa mitihani ya taifa na maisha ya baada ya hiyo.",
      "about.mission.title": "Misioni Yetu",
      "about.mission.text": "Kutoa elimu ya msingi yenye ubora katika mazingira salama, yenye nidhamu na yenye kuhimiza.",
      "about.vision.title": "Maono Yetu",
      "about.vision.text": "Kuwa taasisi ya msingi inayokubalika zaidi katika Mkoa wa Mbeya kwa matokeo ya kitaaluma na maadili.",
      "about.values.title": "Maadili Yetu",
      "about.values.text": "Uadilifu, heshima, bidii na huduma — zinazo practised kila siku na wanafunzi na wafanyakazi.",
      "about.numbers.title": "Kwa Namba",
      "about.numbers.subtitle": "Picha ya jamii ya Carmel.",
      "about.numbers.850": "850+",
      "about.numbers.850.label": "Wanafunzi waliojiandikisha",
      "about.numbers.45": "45",
      "about.numbers.45.label": "Walimu wenye sifa",
      "about.numbers.ratio": "1:19",
      "about.numbers.ratio.label": "Uwiano wa walimu kwa wanafunzi",
      "about.numbers.pass": "98%",
      "about.numbers.pass.label": "Kiwango cha kufaulu Darasa la 7",
      "academics.hero.title": "Mipango ya Kitaaluma",
      "academics.hero.lead": "Kukua kwa hatua kutoka elimu ya awali ya michezo hadi masomo yanayokaribia mitihani ya msingi.",
      "academics.level.age1": "Miaka 3–5",
      "academics.level.age2": "Darasa 1–3",
      "academics.level.age3": "Darasa 4–7",
      "academics.level.pre": "Shule ya Awali",
      "academics.level.pre.text": "Kusoma, hesabu na maendeleo ya kijamii yanayoendeshwa katika vikundi vidogo.",
      "academics.level.lower": "Msingi wa Chini",
      "academics.level.lower.text": "Kusoma, kuandika na hesabu kwa mazoea ya kila siku.",
      "academics.level.upper": "Msingi wa Juu",
      "academics.level.upper.text": "Umaalumu wa somo, mipango ya marudio na maandalizi ya mitihani ya taifa.",
      "academics.subjects.title": "Mada za Mtaala",
      "academics.subjects.subtitle": "Inalingana na mtaala wa taifa wa Tanzania.",
      "academics.subject.maths": "Hisabati",
      "academics.subject.english": "Kiingereza",
      "academics.subject.swahili": "Kiswahili",
      "academics.subject.science": "Sayansi & Teknolojia",
      "academics.subject.social": "Elimu ya Jamii",
      "academics.subject.civics": "Urra na Maadili",
      "academics.subject.vocational": "Ujuzi wa Kazi",
      "academics.subject.computer": "Taarifa & Kompyuta",
      "academics.results.title": "Matokeo ya Mitihani",
      "academics.results.subtitle": "Pata na pakua kumbukumbu rasmi za kibinafsi kwa usalama.",
      "academics.results.link": "Fungua Mlango wa Matokeo",
      "admissions.hero.title": "Jiunge na Jamii Yetu ya Kitaaluma",
      "admissions.hero.lead": "Gundua mazingira yanayowalinda ambapo ubora wa elimu unakutana na maendeleo ya maadili. Tunakaribisha maombi kwa mwaka wa masomo ujao.",
      "admissions.overview.title": "Muhtasari wa Usajili",
      "admissions.overview.text": "Shule ya Awali na Msingi ya Carmel inatoa safari ya elimu ya kina. Tunatafuta wanafunzi wanaopenda kujifunza, kuonyesha tabia nzuri, na familia zinazokubaliana na falsafa yetu ya elimu. Usajili ni wa ushindani na unatokana na matokeo ya tathmini na uwezo wa nafasi.",
      "admissions.eligibility.title": "Vigezo vya Ustahiki",
      "admissions.eligibility.preschool": "Shule ya Awali:",
      "admissions.eligibility.preschool.text": "Lazima awe miaka 3–5 kufikia Januari 1.",
      "admissions.eligibility.primary": "Msingi:",
      "admissions.eligibility.primary.text": "Kumaliza kwa mafanikio darasa lililotangulia.",
      "admissions.eligibility.assessment": "Pita tathmini ya kuingia ya ndani.",
      "admissions.process.title": "Mchakato wa Usajili",
      "admissions.process.step1.title": "Kuwasilisha Maombi",
      "admissions.process.step1.text": "Jaza fomu ya mtandaoni au wasilisha PDF iliyopakuliwa na nyaraka zinazohitajika.",
      "admissions.process.step2.title": "Tathmini ya Kuingia",
      "admissions.process.step2.text": "Wanaotuma maombi watapangwa kwa tathmini ya maandishi na ya mdomo ili kubaini mahali pa kuwekwa.",
      "admissions.process.step3.title": "Mahojiano",
      "admissions.process.step3.text": "Mkutano mfupi na wazazi/mlezi na usimamizi wa shule.",
      "admissions.process.step4.title": "Toleo & Kusajili",
      "admissions.process.step4.text": "Wageni wa mafanikio hupokea barua ya ofa. Kusajili hukamilika baada ya kulipa ada.",
      "admissions.paper.title": "Unapenda Karatasi?",
      "admissions.paper.text": "Pakua fomu ya maombi ili ijazwe kwa mikono.",
      "admissions.paper.link": "Pakua Fomu ya Usajili (PDF)",
      "admissions.form.title": "Uchunguzi wa Maombi ya Mtandaoni",
      "admissions.form.subtitle": "Jaza fomu hapa chini na timu ya usajili itawasiliana nawe hivi karibuni.",
      "admissions.form.success": "Asante. Utaarifa wako umepokelewa — timu yetu ya usajili itawasiliana nawe.",
      "admissions.form.student": "Jina Kamili la Mwanafunzi",
      "admissions.form.contact": "Mawasiliano ya Mzazi/Mlezi (Simu au Barua pepe)",
      "admissions.form.grade": "Inataka Darasa La Kipi",
      "admissions.form.select": "Chagua Darasa",
      "admissions.grade.preschool": "Shule ya Awali",
      "admissions.grade.kindergarten": "Kindergarten",
      "admissions.grade.grade1": "Darasa 1",
      "admissions.grade.grade2": "Darasa 2",
      "admissions.grade.grade3": "Darasa 3",
      "admissions.grade.grade4": "Darasa 4",
      "admissions.grade.grade5": "Darasa 5",
      "admissions.grade.grade6": "Darasa 6",
      "admissions.grade.grade7": "Darasa 7",
      "admissions.form.message": "Ujumbe wa Ziada (Hiari)",
      "admissions.form.submit": "Wasilisha Utaarifa →",
      "admissions.faq.title": "Maswali Yanayoulizwa Mara kwa Mara",
      "admissions.faq.subtitle": "Maswali ya kawaida kuhusu mchakato wa usajili.",
      "admissions.faq.q1": "Ada za shule kwa mwaka ujao ni zipi?",
      "admissions.faq.a1": "Miundo ya ada hutofautiana kulingana na kiwango na hujibiwa kila mwaka. Wasiliana na ofisi ya bursar kwa ratiba ya sasa na mipango ya malipo.",
      "admissions.faq.q2": "Je, shule inatoa usafiri?",
      "admissions.faq.a2": "Ndiyo. Mabasi ya shule hutumikia njia kuu za Mkoa wa Mbeya. Njia na pointi za kukokota zinarithishwa kwenye usajili.",
      "admissions.faq.q3": "Muda wa maombi unafikia lini?",
      "admissions.faq.a3": "Maombi hufungwa wiki sita kabla ya kuanza kwa mwaka wa masomo, au mapema zaidi ukikamilika uwezo.",
      "contact.hero.title": "Wasiliana Nasi",
      "contact.hero.lead": "Ofisi yetu ya usimamizi inafunguliwa Jumatatu hadi Ijumaa, 07:30 – 16:30.",
      "contact.info.address": "Anwani",
      "contact.info.email": "Barua pepe",
      "contact.info.phone": "Simu",
      "contact.form.title": "Tuma Ujumbe",
      "contact.form.success": "Asante — ujumbe wako umetumwa.",
      "contact.form.name": "Jina Kamili",
      "contact.form.email": "Anwani ya Barua pepe",
      "contact.form.message": "Ujumbe",
      "contact.form.submit": "Tuma Ujumbe",
      "elearning.title": "Kuingia kwa Mwanafunzi",
      "elearning.subtitle": "Fikia dashboardi yako ya e-Learning na nyenzo.",
      "elearning.username": "Jina la mtumiaji",
      "elearning.pin": "PIN",
      "elearning.forgot": "Umesahau PIN?",
      "elearning.login": "Ingia →",
      "elearning.help": "Unahitaji msaada wa kufikia akaunti yako?",
      "elearning.support": "Wasiliana na Usaidizi wa Kiufundi",
      "portal.subtitle": "Upatikanaji wa Mlango wa Wafanyakazi",
      "portal.title": "Kuingia kwa Wafanyakazi",
      "portal.username": "Jina la mtumiaji au Kitambulisho cha Mfanyakazi",
      "portal.password": "Nenosiri",
      "portal.forgot": "Umesahau Nenosiri?",
      "portal.login": "Ingia →",
      "portal.note": "Mlango Salama wa Taasisi. Viongozi walioidhinishwa tu.",
      "portal.back": "← Rudi kwenye Tovuti",
      "results.title": "Matokeo ya Mitihani",
      "results.lead": "Pata kwa usalama na upakue rekodi rasmi za kibinafsi za kitaaluma. Tafadhali tumia vichujio vilivyotolewa ili kupata nyaraka za matokeo mahususi.",
      "results.filter.year": "Mwaka wa Masomo",
      "results.filter.selectYear": "Chagua Mwaka",
      "results.filter.class": "Darasa",
      "results.filter.selectClass": "Chagua Darasa",
      "results.filter.type": "Aina ya Mtihani",
      "results.filter.selectType": "Chagua Aina",
      "results.filter.search": "Tafuta",
      "results.filter.clear": "Futa",
      "results.table.student": "Kitambulisho cha Mwanafunzi",
      "results.table.class": "Darasa",
      "results.table.type": "Muda/Aina ya Mtihani",
      "results.table.action": "Kitendo",
      "results.notice.title": "Uthibitisho wa Hati Rasmi",
      "results.notice.text": "Nakala za dijitali zilizopakuliwa kutoka kwa huduma hii zinatambuliwa rasmi na Shule ya Awali na Msingi ya Carmel kwa rekodi za ndani. Kwa nakala za halisi zinazohitaji muhuri wa shule, tafadhali wasilisha PDF iliyochapishwa kwenye ofisi ya Registrar wa Kitaaluma kwa saa za kazi.",
      "gallery.hero.title": "Maisha ya Kampasi kwa Picha",
      "gallery.hero.lead": "Picha halisi za vifaa vyetu, madarasa na utaratibu wa kila siku wa shule.",
      "gallery.title": "Maisha ya Kampasi kwa Picha"
    }
  };

  function setTextContent(node, text) {
    if (!node) return;
    node.textContent = text;
  }

  function applyLanguage(lang) {
    var selected = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (selected[key]) {
        node.textContent = selected[key];
      }
    });

    var toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) {
      toggle.textContent = lang === "en" ? "SW" : "EN";
      toggle.setAttribute("aria-label", lang === "en" ? "Switch to Kiswahili" : "Switch to English");
    }

    document.querySelectorAll("#current-year").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });

    localStorage.setItem("carmel-lang", lang);
  }

  function initLanguage() {
    var saved = localStorage.getItem("carmel-lang");
    var lang = saved === "sw" ? "sw" : "en";
    applyLanguage(lang);
  }

  var toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = document.documentElement.lang === "sw" ? "sw" : "en";
      var next = current === "en" ? "sw" : "en";
      applyLanguage(next);
    });
  }

  initLanguage();

  // Mobile navigation
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      var invalid = false;
      form.querySelectorAll("[required]").forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = "#ba1a1a";
          invalid = true;
        } else {
          field.style.borderColor = "";
        }
      });

      if (invalid) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      var successNode = form.parentElement.querySelector("[data-success-message]");
      if (successNode) {
        successNode.style.display = "block";
      }
      form.reset();
    });
  });

  var resultsTable = document.getElementById("results-table");
  if (resultsTable) {
    var year = document.getElementById("filter-year");
    var klass = document.getElementById("filter-class");
    var type = document.getElementById("filter-type");
    var count = document.getElementById("results-count");
    var clear = document.getElementById("filter-clear");

    function applyResultsFilter(event) {
      if (event) event.preventDefault();
      var rows = resultsTable.querySelectorAll("tbody tr");
      var shown = 0;
      rows.forEach(function (row) {
        var ok =
          (!year || !year.value || row.dataset.year === year.value) &&
          (!klass || !klass.value || row.dataset.class === klass.value) &&
          (!type || !type.value || row.dataset.type === type.value);
        row.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = "Showing " + shown + " of " + rows.length + " results";
    }

    [year, klass, type].forEach(function (field) {
      if (field) field.addEventListener("change", applyResultsFilter);
    });

    var form = document.getElementById("filter-form");
    if (form) form.addEventListener("submit", applyResultsFilter);

    if (clear) {
      clear.addEventListener("click", function () {
        [year, klass, type].forEach(function (field) { if (field) field.value = ""; });
        applyResultsFilter();
      });
    }
  }
})();
