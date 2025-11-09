type Locale = "en" | "zh";

type Translations = {
  [key: string]: {
    en: string;
    zh: string;
  };
};

const translations: Translations = {
  // Header
  home: { en: "Home", zh: "首页" },
  news: { en: "News", zh: "新闻" },
  howToJoin: { en: "How to Join", zh: "怎样加入" },
  classes: { en: "Classes", zh: "班级" },
  learningResources: { en: "Learning Resources", zh: "学习资源" },
  contactUs: { en: "Contact Us", zh: "联系我们" },

  // Sidebar
  term: { en: "Term", zh: "学期安排" },
  term2024: { en: "Term 2024", zh: "2024 学期" },
  termDates: {
    en: "Spring and Summer Term Dates:",
    zh: "春夏学期日期：",
  },
  contactUsDescription: {
    en: "Get in touch with us to learn more about our school and how to join.",
    zh: "与我们联系，了解更多关于我们学校的信息以及如何加入。",
  },

  // Term dates
  january: { en: "14th January, 21st January, 28th January", zh: "1月14日，1月21日，1月28日" },
  february1: { en: "4th February, 11th February", zh: "2月4日，2月11日" },
  february2: { en: "18th February", zh: "2月18日" },
  februaryHalfTerm: { en: "25th February (Closed for Half term)", zh: "2月25日（学期中休息）" },
  march: { en: "3rd March, 10th March, 17th March", zh: "3月3日，3月10日，3月17日" },
  march24: { en: "24th March", zh: "3月24日" },
  marchEaster: { en: "31st March (Closed for Easter)", zh: "3月31日（复活节休息）" },
  aprilEaster: { en: "7th April (Closed for Easter)", zh: "4月7日（复活节休息）" },
  april: { en: "14th April, 21st April, 28th April", zh: "4月14日，4月21日，4月28日" },
  may: { en: "5th May, 12th May, 19th May", zh: "5月5日，5月12日，5月19日" },
  may26: { en: "26th May (Closed for Half term)", zh: "5月26日（学期中休息）" },
  june2: { en: "2nd June (Closed for Half term)", zh: "6月2日（学期中休息）" },
  june: { en: "9th June, 16th June, 23rd June, 30th June", zh: "6月9日，6月16日，6月23日，6月30日" },
  july: { en: "7th July", zh: "7月7日" },

  // Home page - Meta
  siteTitle: { 
    en: "Leicester Chinese Sunday School (LCSS)", 
    zh: "莱斯特星期日中文学校" 
  },
  siteDescription: { 
    en: "Leicester Chinese Sunday School - Providing Chinese language (Mandarin) and culture education since 1996",
    zh: "莱斯特星期日中文学校 - 自1996年起提供中文（普通话）和文化教育"
  },

  // Home page - Content
  welcomeTitle: { 
    en: "Welcome to Leicester Chinese Sunday School", 
    zh: "欢迎来到莱斯特星期日中文学校" 
  },
  welcomeSubtitle: { 
    en: "莱斯特星期日中文学校", 
    zh: "Welcome to Leicester Chinese Sunday School" 
  },
  introParagraph1: {
    en: "Leicester Chinese Sunday School (LCSS) was founded in 1996 with the aim to provide a friendly and structured learning environment in Chinese language (Mandarin) and culture for the next generation of ethnic Chinese as well as non-Chinese community members in Leicestershire surrounding area.",
    zh: "莱斯特星期日中文学校（LCSS）成立于1996年，旨在为莱斯特郡及周边地区的华裔以及非华裔社区成员的下一代提供友好且结构化的中文（普通话）和文化学习环境。"
  },
  introParagraph2: {
    en: "Our school is nonprofit organization and run by a school committee which consists of four volunteers. LCSS has registered with Leicester Complimentary School Trust (LCST) and National Resource Centre (NRC). Our school has been awarded Quality Framework Bronze Award by NRC. Class teachers and parents also make significant contribution towards how LCSS should operate.",
    zh: "我们学校是一个非营利组织，由四名志愿者组成的学校委员会管理。LCSS已在莱斯特补充学校信托（LCST）和国家资源中心（NRC）注册。我们学校已获得NRC颁发的质量框架铜奖。课堂教师和家长也对LCSS的运营做出了重要贡献。"
  },
  introParagraph3: {
    en: "Currently we have 8 classes for students from Mandarin speaking families which ranges from preschool (4 years old) to GCSE level and beyond. Furthermore, there are another 2 classes for students with non-Chinese ethnic background, and an additional class for adult HSK leaners. The class sizes are kept small and usually around 5 to 15 students per class.",
    zh: "目前，我们为来自普通话家庭的学生开设了8个班级，年龄从学前班（4岁）到GCSE水平及以上。此外，还有2个专为非华裔学生开设的班级，以及一个成人HSK学习者班。班级规模保持较小，通常每班5到15名学生。"
  },
  introParagraph4: {
    en: "We welcome children from all backgrounds to join us. The students not only learn Mandarin and Chinese culture, but also have the opportunity to make friends and develop social skills.",
    zh: "我们欢迎所有背景的孩子加入我们。学生们不仅学习普通话和中国文化，还有机会结交朋友并发展社交技能。"
  },
  introParagraph5: {
    en: "In addition to Mandarin classes, we also provide additional maths classes from 12 noon to 12.30pm. These maths classes focus on tackling the UKMT Maths Challenge questions as well as general maths.",
    zh: "除了普通话课程外，我们还在中午12点到12点30分提供额外的数学课程。这些数学课程专注于解决UKMT数学挑战题以及一般数学问题。"
  },

  // News Page
  newsPageTitle: { en: "News - Leicester Chinese Sunday School", zh: "新闻 - 莱斯特星期日中文学校" },
  newsPageHeading: { en: "News", zh: "新闻" },
  newsletter2024: { en: "Newsletter 2024", zh: "2024年通讯" },
  downloadNewsletter: { en: "Download Newsletter January 2024", zh: "下载2024年1月通讯" },
  cnyTitle: { en: "LCSS-2024 Chinese New Year Celebration", zh: "LCSS-2024春节庆祝活动" },
  cnyCelebration: { en: "Chinese New Year Celebration", zh: "春节庆祝活动" },
  census2021: { en: "Census2021", zh: "2021年人口普查" },

  // How to Join Page
  howToJoinPageTitle: { en: "How to Join - Leicester Chinese Sunday School", zh: "如何加入 - 莱斯特星期日中文学校" },
  howToJoinHeading: { en: "How to Join", zh: "如何加入" },
  howToJoinIntro: {
    en: "We welcome anyone aged between 4 and 18, who is interested in learning Mandarin and exploring Chinese culture to join our school.",
    zh: "我们欢迎任何年龄在4到18岁之间、有兴趣学习普通话和探索中国文化的人加入我们的学校。"
  },
  step1Title: { en: "Step 1:", zh: "第一步：" },
  step1Content: {
    en: "First contact us, a trial two-hour session can be arranged at a charge of £7.00 before a formal registration, so that you could decide if our school is suitable for your needs. After brief introduction of our school, your child will be assigned to a class depending on his/her age and previous knowledge of Mandarin.",
    zh: "首先联系我们，在正式注册之前可以安排一次两小时的试课，费用为7英镑，以便您决定我们的学校是否适合您的需求。在简单介绍我们学校后，您的孩子将根据他/她的年龄和普通话基础被分配到一个班级。"
  },
  step2Title: { en: "Step 2:", zh: "第二步：" },
  step2Content: {
    en: "After the trial, if you would like to join our school, please then download the registration",
    zh: "试课后，如果您想加入我们的学校，请下载注册"
  },
  step2Form: { en: "Form", zh: "表格" },
  step2Return: { en: "and return it to school.", zh: "并将其交回学校。" },
  step3Title: { en: "Step 3:", zh: "第三步：" },
  step3Content: {
    en: "Start the school and the fee would be calculated according to how many sessions remain for the current term.",
    zh: "开始上课，费用将根据当前学期剩余的课程数量计算。"
  },
  feeNote: {
    en: "Note: our school currently charges £100 per term for Mandarin and £20 for maths. An administration fee of £10 is also required for new students.",
    zh: "注意：我们学校目前每学期收费100英镑学习普通话，20英镑学习数学。新生还需支付10英镑的管理费。"
  },
  enrollmentNote: {
    en: "Students can enroll throughout the year while school opens, but no refund will be given if you have withdrawn from the school half way through the term.",
    zh: "学生可以在学校开放期间全年报名，但如果您在学期中途退学，将不予退款。"
  },
  schoolTerm: { en: "School Term", zh: "学期安排" },
  schoolTermIntro: { en: "The school has two terms per year:", zh: "学校每年有两个学期：" },
  firstTerm: { en: "First Term: Sept-Dec.", zh: "第一学期：9月-12月" },
  secondTerm: { en: "Second Term: Jan-July.", zh: "第二学期：1月-7月" },
  schoolSchedule: {
    en: "The school opens from 10am to 12pm on every Sunday during school terms (excluding half terms) at Judgemeadow Community College, Leicester.",
    zh: "学校在学期期间（不包括学期中休息）每周日上午10点至中午12点在莱斯特的Judgemeadow社区学院开放。"
  },
  fees: { en: "Fees:", zh: "费用：" },
  registrationFee: { en: "Registration Fee: £20", zh: "注册费：£20" },
  mandarinFee: { en: "Fee for Mandarin class: £6.00 per 2 hour session", zh: "普通话课程费：每2小时课程£6.00" },
  mathFee: { en: "Fees for math class: £3.00 per 30min session, learning materials are provided", zh: "数学课程费：每30分钟课程£3.00，提供学习材料" },
  textbookNote: { en: "Textbook cost is excluded.", zh: "不包括教科书费用。" },
  feesPayable: { en: "Fees are payable twice a year at the beginning of each term.", zh: "费用在每学期开始时支付，每年两次。" },
  inquiries: { en: "Inquiries:", zh: "咨询：" },
  inquiriesContent: { en: "Please feel free to", zh: "如有任何疑问，请随时" },
  contactUsLink: { en: "contact us", zh: "联系我们" },
  inquiriesEnd: { en: "if you have any query.", zh: "。" },
  whereToFindUs: { en: "Where to Find Us", zh: "如何找到我们" },
  address: { en: "Address:", zh: "地址：" },

  // Contact Page
  contactPageTitle: { en: "Contact Us - Leicester Chinese Sunday School", zh: "联系我们 - 莱斯特星期日中文学校" },
  contactPageHeading: { en: "Contact Us", zh: "联系我们" },
  contactIntro: {
    en: "Please contact Dr. Jin Li if you have any query regarding LCSS.",
    zh: "如有任何关于LCSS的问题，请联系李进博士。"
  },
  schoolInfo: { en: "School Information", zh: "学校信息" },
  email: { en: "Email:", zh: "电子邮件：" },
  classTimes: { en: "Class Times:", zh: "上课时间：" },
  classTimesDetail: { 
    en: "Sundays, 10:00 AM - 12:00 PM", 
    zh: "星期日，上午10:00 - 中午12:00" 
  },
  mathsClasses: { 
    en: "Maths Classes: 12:00 PM - 12:30 PM", 
    zh: "数学课：中午12:00 - 12:30" 
  },
  location: { en: "Location:", zh: "地址：" },
  visitUs: { en: "Visit Us", zh: "访问我们" },
  visitUsContent: {
    en: "You're welcome to visit us during our Sunday sessions. Please contact us in advance to arrange a visit or trial class.",
    zh: "欢迎您在我们的星期日课程期间访问我们。请提前联系我们安排参观或试课。"
  },

  // Classes Page
  classesPageTitle: { en: "Classes - Leicester Chinese Sunday School", zh: "课程 - 莱斯特星期日中文学校" },
  classesPageHeading: { en: "Classes", zh: "课程" },
  classesIntro1: {
    en: "Currently we have 11 classes available, class sizes range from 8-15 students per class. We aim to keep our class sizes as minimal as possible, so that our students are able to benefit more.",
    zh: "目前我们有11个班级，每个班级的人数在8-15名学生之间。我们力求保持较小的班级规模，以便学生能够获得更多的益处。"
  },
  classesIntro2: {
    en: "In our school, we mainly use the textbook 《中文》(暨南出版社）for our Mandarin classes, although class teachers also have freedom to choose additional teaching materials to suit their classes. This could include Chinese nursery rhymes, stories, news etc.",
    zh: "在我们学校，我们主要使用《中文》（暨南出版社）教科书进行普通话课程，尽管班级教师也有自由选择额外的教学材料以适应他们的班级。这可能包括中文儿歌、故事、新闻等。"
  },
  classesTableTitle: { en: "Classes", zh: "班级" },
  mandarinClass: { en: "Mandarin Class", zh: "普通话班" },
  level: { en: "Level", zh: "级别" },
  time: { en: "Time", zh: "时间" },
  timeSlot: { en: "10am-12noon", zh: "上午10点-中午12点" },
  gcse: { en: "GCSE", zh: "GCSE" },
  year6Textbook6: { en: "Year 6, Textbook 6", zh: "六年级，教材6" },
  year5Textbook5: { en: "Year 5, Textbook 5", zh: "五年级，教材5" },
  year4Textbook4: { en: "Year 4, Textbook 4", zh: "四年级，教材4" },
  year3Textbook3: { en: "Year 3, Textbook 3", zh: "三年级，教材3" },
  year2Textbook2: { en: "Year 2, Textbook 2", zh: "二年级，教材2" },
  year1Textbook1: { en: "Year 1, Textbook 1", zh: "一年级，教材1" },
  preschoolReception: { en: "Preschool/Reception", zh: "学前班/接待班" },
  nonChineseBeginners: { en: "Non-Chinese Beginners", zh: "非华裔初学者" },
  nonChineseIntermediate: { en: "Non-Chinese Intermediate", zh: "非华裔中级" },
  hskAdults: { en: "HSK (Adults)", zh: "HSK（成人）" },
  textBooksPageHeading: { en: "Text Books", zh: "教科书" },
  textbooksPurchase: { en: "The textbooks can be purchased from school.", zh: "教科书可以从学校购买。" },
  exams: { en: "Exams", zh: "考试" },
  examsContent: {
    en: "We encourage our pupils to register for the GCSE Chinese exam through their own school when they are ready.",
    zh: "我们鼓励学生在准备好时通过自己的学校注册GCSE中文考试。"
  },

  // Learning Resources - Combined Page
  learningResourcesPageTitle: { en: "Learning Resources - Leicester Chinese Sunday School", zh: "学习资源 - 莱斯特星期日中文学校" },
  learningResourcesPageHeading: { en: "Learning Resources", zh: "学习资源" },
  learningResourcesIntro: {
    en: "In our school, we mainly use the textbook 《中文》(暨南出版社) for our Mandarin classes, although class teachers also have freedom to choose additional teaching materials to suit their classes. This could include Chinese nursery rhymes, stories, news etc.",
    zh: "在我们学校，我们主要使用《中文》（暨南出版社）教科书进行普通话课程，尽管班级教师也有自由选择额外的教学材料以适应他们的班级。这可能包括中文儿歌、故事、新闻等。"
  },
  learningResourcesConclusion: {
    en: "For more information about textbooks, writing practice, or other learning resources, please contact your class teacher or the school administration.",
    zh: "有关教科书、书写练习或其他学习资源的更多信息，请联系您的班级老师或学校管理部门。"
  },

  // Text Books Section
  textBooksHeading: { en: "Text Books", zh: "教科书" },
  textBooksDescription: {
    en: "The textbook 《中文》can be purchased from school at a cost of £10 per set, which consists of one textbook and two exercise books.",
    zh: "《中文》教科书可以从学校购买，每套10英镑，包括一本教科书和两本练习册。"
  },
  textBooksTableTitle: { en: "Available Textbooks", zh: "可用教科书" },
  download: { en: "Download", zh: "下载" },
  downloadHere: { en: "Download Here", zh: "点击下载" },
  textbook1: { en: "Textbook 1", zh: "教材1" },
  textbook2: { en: "Textbook 2", zh: "教材2" },
  textbook3: { en: "Textbook 3", zh: "教材3" },
  textbook4: { en: "Textbook 4", zh: "教材4" },
  textbook5: { en: "Textbook 5", zh: "教材5" },
  textbook6: { en: "Textbook 6", zh: "教材6" },
  textbook7: { en: "Textbook 7", zh: "教材7" },
  textbook8: { en: "Textbook 8", zh: "教材8" },
  textbook9: { en: "Textbook 9", zh: "教材9" },
  textbook10: { en: "Textbook 10", zh: "教材10" },
  textbook11: { en: "Textbook 11", zh: "教材11" },
  textbook12: { en: "Textbook 12", zh: "教材12" },
  textBooksPurchaseInfo: {
    en: "All textbooks can be purchased from the school. Please contact your class teacher for more information about which textbook is suitable for your child's level.",
    zh: "所有教科书都可以从学校购买。请联系您的班级老师了解更多关于适合您孩子水平的教科书的信息。"
  },

  // Writing Sheets Section
  writingSheetsHeading: { en: "Writing Sheets", zh: "书写练习纸" },
  writingSheetsDescription: {
    en: "Chinese writing paper is available for download. Practice makes perfect! We provide writing sheets to help students practice Chinese character writing.",
    zh: "中文书写练习纸可供下载。熟能生巧！我们提供书写练习纸来帮助学生练习汉字书写。"
  },
  fangge: { en: "Fangge (方格纸)", zh: "方格纸" },
  tianzige: { en: "TianZiGe (田字格)", zh: "田字格" },
  downloadPDF: { en: "Download PDF", zh: "下载PDF" },
  writingBenefitsTitle: { en: "Benefits of Writing Practice", zh: "书写练习的好处" },
  writingBenefit1: { en: "Learn correct stroke order", zh: "学习正确的笔画顺序" },
  writingBenefit2: { en: "Develop muscle memory for character writing", zh: "培养书写汉字的肌肉记忆" },
  writingBenefit3: { en: "Improve handwriting quality", zh: "提高书写质量" },
  writingBenefit4: { en: "Reinforce character recognition", zh: "加强汉字识别" },
  writingBenefit5: { en: "Practice at home between classes", zh: "在课间在家练习" },

  // Chinese Pinyin Section
  pinyinHeading: { en: "Chinese Pinyin", zh: "汉语拼音" },
  pinyinDescription: {
    en: "Pinyin is the Romanization system for Standard Chinese. It's an essential tool for learning Mandarin pronunciation and is used throughout our teaching materials.",
    zh: "拼音是标准中文的罗马化系统。它是学习普通话发音的重要工具，并在我们的教学材料中广泛使用。"
  },
  whatIsPinyin: { en: "What is Pinyin?", zh: "什么是拼音？" },
  whatIsPinyinContent: {
    en: "Pinyin uses the Roman alphabet to represent the sounds of Chinese characters. It includes tone marks to indicate the four tones (plus neutral tone) used in Mandarin Chinese.",
    zh: "拼音使用罗马字母来表示汉字的发音。它包括声调标记，以指示普通话中使用的四个声调（加上轻声）。"
  },
  fourTones: { en: "The Four Tones", zh: "四声" },
  firstTone: { en: "First tone (ā) - high and level", zh: "第一声（ā）- 高而平" },
  secondTone: { en: "Second tone (á) - rising", zh: "第二声（á）- 上升" },
  thirdTone: { en: "Third tone (ǎ) - falling then rising", zh: "第三声（ǎ）- 先降后升" },
  fourthTone: { en: "Fourth tone (à) - falling", zh: "第四声（à）- 下降" },
  neutralTone: { en: "Neutral tone (a) - light and quick", zh: "轻声（a）- 轻而快" },
  pinyinConclusion: {
    en: "Mastering pinyin is crucial for accurate pronunciation. Our classes include regular pinyin practice to ensure students develop correct pronunciation from the start.",
    zh: "掌握拼音对准确发音至关重要。我们的课程包括定期的拼音练习，以确保学生从一开始就养成正确的发音。"
  },
};

export function t(key: string, locale: Locale = "en"): string {
  return translations[key]?.[locale] || key;
}
