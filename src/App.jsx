
import { useState } from "react";
import "./App.css";

const courses = [
  {
    id: "ipo",
    number: "01",
    title: "IPO Basics",
    nepali: "आईपीओ आधारभूत ज्ञान",
    description: "Understand how companies raise money and enter the share market.",
    icon: "📄",
    lessons: [
      {
        title: "What is IPO?",
        ne: "IPO भनेको के हो?",
        body: "IPO stands for Initial Public Offering. It is the process through which a company offers its shares to the public for the first time. People who receive shares become shareholders of that company.",
        bodyNe: "IPO को पूरा रूप Initial Public Offering हो। कुनै कम्पनीले पहिलो पटक सर्वसाधारणलाई आफ्नो शेयर बिक्री गर्ने प्रक्रियालाई IPO भनिन्छ। शेयर प्राप्त गर्ने व्यक्ति उक्त कम्पनीको शेयरधनी बन्छ।",
        example: "Example: A company offers 100,000 shares to the public at Rs. 100 per share.",
        exampleNe: "उदाहरण: कुनै कम्पनीले प्रतिकित्ता रु. १०० का दरले १ लाख कित्ता शेयर सर्वसाधारणलाई बिक्री गर्छ।",
        questions: [
          q("What does IPO stand for?", "IPO को पूरा रूप के हो?", ["Initial Public Offering", "International Price Order", "Internal Public Office"], ["Initial Public Offering", "अन्तर्राष्ट्रिय मूल्य आदेश", "आन्तरिक सार्वजनिक कार्यालय"], 0, "IPO means Initial Public Offering.", "IPO को अर्थ Initial Public Offering हो।"),
          q("When does a company issue an IPO?", "कम्पनीले IPO कहिले जारी गर्छ?", ["For the first public share offering", "Every trading day", "Only after closing"], ["पहिलो पटक सर्वसाधारणलाई शेयर बिक्री गर्दा", "हरेक कारोबार दिन", "कम्पनी बन्द भएपछि मात्र"], 0, "An IPO is the first public offering of a company's shares.", "IPO भनेको कम्पनीले पहिलो पटक सार्वजनिक रूपमा शेयर बिक्री गर्नु हो।"),
          q("A person who owns company shares is called a:", "कम्पनीको शेयर भएको व्यक्तिलाई के भनिन्छ?", ["Shareholder", "Customer", "Employee"], ["शेयरधनी", "ग्राहक", "कर्मचारी"], 0, "A share owner is called a shareholder.", "शेयरको मालिकलाई शेयरधनी भनिन्छ।"),
          q("Does an IPO guarantee profit?", "के IPO ले नाफाको ग्यारेन्टी गर्छ?", ["Yes, always", "No, never guaranteed", "Only on the first day"], ["हो, सधैँ", "होइन, ग्यारेन्टी हुँदैन", "पहिलो दिन मात्र"], 1, "Share prices can rise or fall; profit is not guaranteed.", "शेयरको मूल्य बढ्न वा घट्न सक्छ; नाफाको ग्यारेन्टी हुँदैन।")
        ]
      },
      {
        title: "Why Companies Issue IPOs",
        ne: "कम्पनीले IPO किन जारी गर्छन्?",
        body: "Companies issue IPOs mainly to raise money from the public. They may use the money for business expansion, new projects, paying debts, or other approved purposes. The company must disclose important information to investors.",
        bodyNe: "कम्पनीहरूले मुख्य रूपमा सर्वसाधारणबाट पूँजी जुटाउन IPO जारी गर्छन्। प्राप्त रकम व्यवसाय विस्तार, नयाँ परियोजना, ऋण भुक्तानी वा स्वीकृत अन्य काममा प्रयोग हुन सक्छ। कम्पनीले लगानीकर्तालाई महत्त्वपूर्ण जानकारी दिनुपर्छ।",
        example: "Example: A company may raise capital to build a new factory.",
        exampleNe: "उदाहरण: कम्पनीले नयाँ कारखाना निर्माण गर्न पूँजी जुटाउन सक्छ।",
        questions: [
          q("What is a main reason for issuing an IPO?", "IPO जारी गर्नुको मुख्य कारण के हो?", ["To raise capital", "To stop business", "To close the company"], ["पूँजी जुटाउन", "व्यवसाय रोक्न", "कम्पनी बन्द गर्न"], 0, "Companies can raise funds through public share offerings.", "कम्पनीले सार्वजनिक शेयर बिक्रीबाट रकम जुटाउन सक्छ।"),
          q("Which may be a use of IPO funds?", "IPO बाट उठेको रकम कहाँ प्रयोग हुन सक्छ?", ["Business expansion", "Personal shopping by applicants", "Changing the calendar"], ["व्यवसाय विस्तार", "आवेदकको व्यक्तिगत किनमेल", "पात्रो परिवर्तन"], 0, "Funds may be used for approved business purposes.", "रकम स्वीकृत व्यावसायिक उद्देश्यमा प्रयोग हुन सक्छ।"),
          q("Should a company disclose important information?", "कम्पनीले महत्त्वपूर्ण जानकारी सार्वजनिक गर्नुपर्छ?", ["Yes", "No", "Only to friends"], ["पर्छ", "पर्दैन", "साथीलाई मात्र"], 0, "Disclosure helps the public understand the company and its offer.", "जानकारी सार्वजनिक गर्दा सर्वसाधारणले कम्पनी र शेयर निष्कासनबारे बुझ्न सक्छन्।"),
          q("Does raising money through an IPO mean the company has no risk?", "IPO बाट रकम उठाउँदैमा कम्पनी जोखिमरहित हुन्छ?", ["Yes", "No"], ["हो", "होइन"], 1, "A company can still face business and financial risks.", "कम्पनीले अझै पनि व्यवसायिक तथा वित्तीय जोखिम सामना गर्न सक्छ।")
        ]
      },
      {
        title: "How to Apply in Nepal",
        ne: "नेपालमा IPO कसरी आवेदन गर्ने?",
        body: "In Nepal, eligible applicants commonly use the Mero Share platform to apply for public issues. Applicants need the required DEMAT account, CRN and bank-related details. Always check the official issue notice, eligibility, closing date and instructions.",
        bodyNe: "नेपालमा योग्य आवेदकहरूले सार्वजनिक निष्कासनमा आवेदन दिन सामान्यतया Mero Share प्रयोग गर्छन्। आवेदनका लागि आवश्यक DEMAT खाता, CRN र बैंकसम्बन्धी विवरण चाहिन्छ। आधिकारिक निष्कासन सूचना, योग्यता, अन्तिम मिति र निर्देशन जाँच्नुपर्छ।",
        example: "Example: An applicant checks the issue details and follows the instructions shown in Mero Share.",
        exampleNe: "उदाहरण: आवेदकले निष्कासनको विवरण जाँच्छ र Mero Share मा दिइएका निर्देशन पालना गर्छ।",
        questions: [
          q("Which platform is commonly used to apply for IPOs in Nepal?", "नेपालमा IPO आवेदन गर्न सामान्यतया कुन प्लेटफर्म प्रयोग हुन्छ?", ["Mero Share", "YouTube", "Google Maps"], ["Mero Share", "YouTube", "Google Maps"], 0, "Mero Share is commonly used for IPO applications.", "IPO आवेदनका लागि Mero Share सामान्यतया प्रयोग गरिन्छ।"),
          q("What does DEMAT account hold?", "DEMAT खातामा के राखिन्छ?", ["Electronic securities", "Cash notes", "School certificates"], ["विद्युतीय धितोपत्र", "नगद नोट", "विद्यालय प्रमाणपत्र"], 0, "A DEMAT account holds securities in electronic form.", "DEMAT खातामा धितोपत्र विद्युतीय रूपमा राखिन्छ।"),
          q("Where should applicants check issue details?", "आवेदकले निष्कासनको विवरण कहाँ जाँच्नुपर्छ?", ["Official issue notice", "Random comments", "Unverified rumours"], ["आधिकारिक निष्कासन सूचना", "अनियमित कमेन्ट", "अपुष्ट हल्ला"], 0, "Official notices provide reliable issue information.", "आधिकारिक सूचनाले निष्कासनसम्बन्धी भरपर्दो जानकारी दिन्छ।"),
          q("Should an applicant check the closing date?", "आवेदकले अन्तिम मिति जाँच्नुपर्छ?", ["Yes", "No"], ["पर्छ", "पर्दैन"], 0, "The closing date determines the application deadline.", "अन्तिम मितिले आवेदन दिने समयसीमा निर्धारण गर्छ।")
        ]
      },
      {
        title: "IPO Allotment",
        ne: "IPO बाँडफाँड",
        body: "Allotment is the process of distributing available shares among valid applicants according to the approved rules. If applications exceed available shares, not everyone may receive shares. Allotment results are published through official channels.",
        bodyNe: "बाँडफाँड भनेको उपलब्ध शेयर स्वीकृत नियमअनुसार योग्य आवेदकहरूलाई वितरण गर्ने प्रक्रिया हो। आवेदन संख्या उपलब्ध शेयरभन्दा धेरै भए सबैले शेयर नपाउन सक्छन्। नतिजा आधिकारिक माध्यमबाट प्रकाशित गरिन्छ।",
        example: "Example: If many people apply for a limited number of shares, some applicants may not receive any.",
        exampleNe: "उदाहरण: सीमित कित्ता शेयरका लागि धेरै जनाले आवेदन दिएमा केही आवेदकले शेयर नपाउन सक्छन्।",
        questions: [
          q("What is IPO allotment?", "IPO बाँडफाँड भनेको के हो?", ["Distribution of shares", "Closing a bank account", "Changing a share price"], ["शेयर वितरण", "बैंक खाता बन्द", "शेयर मूल्य परिवर्तन"], 0, "Allotment means distributing shares to applicants.", "बाँडफाँड भनेको आवेदकलाई शेयर वितरण गर्नु हो।"),
          q("Can every applicant always receive shares?", "के सबै आवेदकले सधैँ शेयर पाउँछन्?", ["Yes", "No"], ["पाउँछन्", "पाउँदैनन्"], 1, "There may not be enough shares for every applicant.", "हरेक आवेदकलाई पुग्ने शेयर उपलब्ध नहुन सक्छ।"),
          q("Who should publish allotment results?", "बाँडफाँडको नतिजा कहाँबाट हेर्नुपर्छ?", ["Official channels", "Unverified social posts", "Rumours"], ["आधिकारिक माध्यम", "अपुष्ट सामाजिक सञ्जाल पोस्ट", "हल्ला"], 0, "Use official channels for accurate results.", "सही नतिजाका लागि आधिकारिक माध्यम प्रयोग गर्नुपर्छ।"),
          q("What happens when valid applications exceed available shares?", "योग्य आवेदन उपलब्ध शेयरभन्दा धेरै भए के हुन सक्छ?", ["Some applicants may not get shares", "Everyone gets unlimited shares", "The company gives every applicant a job"], ["केहीले शेयर नपाउन सक्छन्", "सबैले असीमित शेयर पाउँछन्", "सबैले जागिर पाउँछन्"], 0, "The available shares are limited.", "उपलब्ध शेयरको संख्या सीमित हुन्छ।")
        ]
      },
      {
        title: "IPO Listing",
        ne: "IPO सूचीकृत हुनु",
        body: "After the required process is completed, a company's shares may be listed on NEPSE. Listing allows eligible investors to trade those shares in the secondary market through the market's rules and licensed brokers. The market price can change.",
        bodyNe: "आवश्यक प्रक्रिया पूरा भएपछि कम्पनीको शेयर NEPSE मा सूचीकृत हुन सक्छ। सूचीकृत भएपछि योग्य लगानीकर्ताले बजारका नियम र इजाजतप्राप्त ब्रोकरमार्फत दोस्रो बजारमा कारोबार गर्न सक्छन्। बजार मूल्य परिवर्तन हुन सक्छ।",
        example: "Example: After listing, a share may trade at a market price different from its issue price.",
        exampleNe: "उदाहरण: सूचीकृत भएपछि शेयरको बजार मूल्य निष्कासन मूल्यभन्दा फरक हुन सक्छ।",
        questions: [
          q("What does listing allow?", "सूचीकृत भएपछि के सम्भव हुन्छ?", ["Trading in the secondary market", "Automatic profit", "Guaranteed dividends"], ["दोस्रो बजारमा कारोबार", "स्वतः नाफा", "लाभांशको ग्यारेन्टी"], 0, "Listing can make shares available for secondary-market trading.", "सूचीकृत भएपछि शेयर दोस्रो बजारमा कारोबारका लागि उपलब्ध हुन सक्छ।"),
          q("Where are listed shares in Nepal traded?", "नेपालमा सूचीकृत शेयर कहाँ कारोबार हुन्छ?", ["NEPSE", "A school library", "A bus station"], ["NEPSE", "विद्यालय पुस्तकालय", "बसपार्क"], 0, "NEPSE is Nepal's stock exchange.", "NEPSE नेपालको धितोपत्र बजार हो।"),
          q("Is the market price always equal to the IPO price?", "के बजार मूल्य सधैँ IPO मूल्य बराबर हुन्छ?", ["Yes", "No"], ["हो", "होइन"], 1, "Market prices change according to market activity.", "बजार गतिविधिअनुसार मूल्य परिवर्तन हुन्छ।"),
          q("Who helps investors access the secondary market?", "दोस्रो बजारमा कारोबार गर्न कसले सहयोग गर्छ?", ["Licensed broker", "Shopkeeper", "Teacher"], ["इजाजतप्राप्त ब्रोकर", "पसलधनी", "शिक्षक"], 0, "Investors access the market through licensed brokers.", "लगानीकर्ताले इजाजतप्राप्त ब्रोकरमार्फत बजारमा पहुँच पाउँछन्।")
        ]
      }
    ]
  },
  {
    id: "nepse",
    number: "02",
    title: "NEPSE Basics",
    nepali: "NEPSE आधारभूत ज्ञान",
    description: "Learn about Nepal's stock exchange and the secondary market.",
    icon: "🇳🇵",
    lessons: [
      {
        title: "What is NEPSE?",
        ne: "NEPSE भनेको के हो?",
        body: "NEPSE stands for Nepal Stock Exchange. It is the country's stock exchange where listed securities are traded under established rules. It provides a regulated marketplace for buyers and sellers.",
        bodyNe: "NEPSE को पूरा रूप Nepal Stock Exchange हो। यो नेपालमा सूचीकृत धितोपत्रको कारोबार हुने शेयर बजार हो। यसले खरिदकर्ता र बिक्रीकर्तालाई निर्धारित नियमभित्र बजार उपलब्ध गराउँछ।",
        example: "Example: Shares of a company listed on NEPSE can be traded through the exchange.",
        exampleNe: "उदाहरण: NEPSE मा सूचीकृत कम्पनीको शेयर एक्सचेन्जमार्फत कारोबार गर्न सकिन्छ।",
        questions: [
          q("What is the full form of NEPSE?", "NEPSE को पूरा रूप के हो?", ["Nepal Stock Exchange", "Nepal Share Education", "National Economy System"], ["नेपाल स्टक एक्सचेन्ज", "नेपाल शेयर शिक्षा", "राष्ट्रिय अर्थतन्त्र प्रणाली"], 0, "NEPSE means Nepal Stock Exchange.", "NEPSE को अर्थ Nepal Stock Exchange हो।"),
          q("What is traded on NEPSE?", "NEPSE मा के कारोबार हुन्छ?", ["Listed securities", "Vegetables", "School uniforms"], ["सूचीकृत धितोपत्र", "तरकारी", "विद्यालय पोशाक"], 0, "NEPSE is a securities market.", "NEPSE धितोपत्र बजार हो।"),
          q("Does NEPSE provide a marketplace for buyers and sellers?", "के NEPSE ले खरिदकर्ता र बिक्रीकर्तालाई बजार उपलब्ध गराउँछ?", ["Yes", "No"], ["हो", "होइन"], 0, "It provides an organized marketplace.", "यसले व्यवस्थित बजार उपलब्ध गराउँछ।"),
          q("Does a listed share price always stay the same?", "के सूचीकृत शेयरको मूल्य सधैँ एउटै रहन्छ?", ["Yes", "No"], ["हो", "होइन"], 1, "Prices may change with supply, demand and other factors.", "माग, आपूर्ति र अन्य कारणले मूल्य परिवर्तन हुन सक्छ।")
        ]
      },
      {
        title: "Primary vs Secondary Market",
        ne: "प्राथमिक र दोस्रो बजार",
        body: "In the primary market, securities are issued to investors for the first time, such as through an IPO. In the secondary market, investors trade securities that have already been issued and listed.",
        bodyNe: "प्राथमिक बजारमा IPO जस्ता माध्यमबाट धितोपत्र पहिलो पटक निष्कासन गरिन्छ। दोस्रो बजारमा पहिले नै निष्कासन तथा सूचीकृत भइसकेका धितोपत्र लगानीकर्ताबीच कारोबार हुन्छन्।",
        example: "Example: Applying for a new IPO is a primary-market activity; trading an already listed share is a secondary-market activity.",
        exampleNe: "उदाहरण: नयाँ IPO मा आवेदन दिनु प्राथमिक बजारको काम हो; पहिले नै सूचीकृत शेयर किनबेच गर्नु दोस्रो बजारको काम हो।",
        questions: [
          q("Where does an IPO belong?", "IPO कुन बजारमा पर्छ?", ["Primary market", "Secondary market", "Neither"], ["प्राथमिक बजार", "दोस्रो बजार", "कुनैमा पनि होइन"], 0, "An IPO is a first-time public issue.", "IPO पहिलो पटक सार्वजनिक निष्कासन हो।"),
          q("Where are already listed shares traded?", "पहिले नै सूचीकृत शेयर कहाँ कारोबार हुन्छन्?", ["Secondary market", "Primary market only", "School market"], ["दोस्रो बजार", "प्राथमिक बजार मात्र", "विद्यालय बजार"], 0, "Listed shares are traded in the secondary market.", "सूचीकृत शेयर दोस्रो बजारमा कारोबार हुन्छन्।"),
          q("Which market involves a company's first public issue?", "कम्पनीको पहिलो सार्वजनिक निष्कासन कुन बजारमा हुन्छ?", ["Primary", "Secondary"], ["प्राथमिक", "दोस्रो"], 0, "The primary market handles new issues.", "नयाँ निष्कासन प्राथमिक बजारमा हुन्छ।"),
          q("Does secondary-market trading mean the company issues new shares each time?", "दोस्रो बजारको हरेक कारोबारमा कम्पनीले नयाँ शेयर जारी गर्छ?", ["Yes", "No"], ["हो", "होइन"], 1, "Investors trade existing shares with one another.", "लगानीकर्ताले पहिले नै जारी भएका शेयर आपसमा कारोबार गर्छन्।")
        ]
      },
      {
        title: "What is a Broker?",
        ne: "ब्रोकर भनेको के हो?",
        body: "A stockbroker is a licensed intermediary that helps clients place buy and sell orders in the securities market. Brokers operate under regulatory requirements. Investors should verify a broker's licence and understand the fees and services.",
        bodyNe: "स्टक ब्रोकर भनेको ग्राहकको खरिद तथा बिक्री आदेश बजारमा पुर्‍याउन सहयोग गर्ने इजाजतप्राप्त मध्यस्थकर्ता हो। ब्रोकरले नियामकीय नियम पालना गर्नुपर्छ। इजाजतपत्र, शुल्क र सेवाबारे जानकारी लिनुपर्छ।",
        example: "Example: A client uses a broker's approved trading system to submit an order.",
        exampleNe: "उदाहरण: ग्राहकले ब्रोकरको स्वीकृत कारोबार प्रणालीबाट आदेश पठाउँछ।",
        questions: [
          q("What is a stockbroker?", "स्टक ब्रोकर भनेको के हो?", ["Licensed market intermediary", "A company auditor only", "A share certificate"], ["इजाजतप्राप्त बजार मध्यस्थकर्ता", "कम्पनीको लेखापरीक्षक मात्र", "शेयर प्रमाणपत्र"], 0, "A broker helps clients access the securities market.", "ब्रोकरले ग्राहकलाई धितोपत्र बजारमा पहुँच गर्न सहयोग गर्छ।"),
          q("What should a person verify about a broker?", "ब्रोकरबारे के जाँच्नुपर्छ?", ["Licence and fees", "Favourite colour", "Personal hobbies"], ["इजाजतपत्र र शुल्क", "मनपर्ने रङ", "व्यक्तिगत रुचि"], 0, "Licence and fees are important details.", "इजाजतपत्र र शुल्क महत्त्वपूर्ण विवरण हुन्।"),
          q("Does a broker act as an intermediary?", "के ब्रोकरले मध्यस्थकर्ताको काम गर्छ?", ["Yes", "No"], ["हो", "होइन"], 0, "A broker connects client orders with the market.", "ब्रोकरले ग्राहकको आदेशलाई बजारसँग जोड्छ।"),
          q("Does a broker guarantee profit?", "के ब्रोकरले नाफाको ग्यारेन्टी गर्छ?", ["Yes", "No"], ["हो", "होइन"], 1, "A broker facilitates orders but cannot guarantee market outcomes.", "ब्रोकरले आदेश सञ्चालनमा सहयोग गर्छ, बजारको नतिजा ग्यारेन्टी गर्न सक्दैन।")
        ]
      },
      {
        title: "DEMAT and Mero Share",
        ne: "DEMAT र Mero Share",
        body: "A DEMAT account stores securities electronically. Mero Share is an online service that allows users to view their holdings and use services such as applying for public issues, subject to eligibility and account setup.",
        bodyNe: "DEMAT खाताले धितोपत्रलाई विद्युतीय रूपमा सुरक्षित राख्छ। Mero Share अनलाइन सेवा हो, जसबाट प्रयोगकर्ताले आफ्नो शेयर विवरण हेर्न र योग्यता तथा खाता व्यवस्थाअनुसार सार्वजनिक निष्कासनमा आवेदन दिन सक्छन्।",
        example: "Example: A person can view securities held in their DEMAT account through the relevant online service.",
        exampleNe: "उदाहरण: व्यक्तिले सम्बन्धित अनलाइन सेवाबाट आफ्नो DEMAT खातामा भएका धितोपत्र हेर्न सक्छ।",
        questions: [
          q("What does a DEMAT account store?", "DEMAT खातामा के राखिन्छ?", ["Securities electronically", "Physical cash", "Emails"], ["धितोपत्र विद्युतीय रूपमा", "भौतिक नगद", "इमेल"], 0, "DEMAT accounts hold securities electronically.", "DEMAT खाताले धितोपत्र विद्युतीय रूपमा राख्छ।"),
          q("What is Mero Share?", "Mero Share के हो?", ["Online securities service", "A banknote", "A stock exchange"], ["अनलाइन धितोपत्र सेवा", "बैंक नोट", "शेयर एक्सचेन्ज"], 0, "Mero Share provides online services related to securities.", "Mero Share ले धितोपत्रसम्बन्धी अनलाइन सेवा दिन्छ।"),
          q("Can users view their holdings through relevant services?", "के प्रयोगकर्ताले सम्बन्धित सेवाबाट आफ्नो शेयर विवरण हेर्न सक्छन्?", ["Yes", "No"], ["सक्छन्", "सक्दैनन्"], 0, "Online services can show account holdings.", "अनलाइन सेवाबाट खातामा भएका शेयर हेर्न सकिन्छ।"),
          q("Should account credentials be shared with strangers?", "के खाताको पासवर्ड अपरिचित व्यक्तिलाई दिनुपर्छ?", ["Yes", "No"], ["दिनुपर्छ", "दिनुहुँदैन"], 1, "Keep account credentials private and secure.", "खाताको विवरण गोप्य र सुरक्षित राख्नुपर्छ।")
        ]
      },
      {
        title: "How Share Trading Works",
        ne: "शेयर कारोबार कसरी हुन्छ?",
        body: "In the secondary market, buyers and sellers submit orders through their brokers. Orders may match when their prices and quantities meet the exchange's matching rules. After a trade, clearing and settlement processes take place.",
        bodyNe: "दोस्रो बजारमा खरिदकर्ता र बिक्रीकर्ताले ब्रोकरमार्फत आदेश पठाउँछन्। मूल्य र कित्ता एक्सचेन्जको मिलान नियमअनुसार मिलेमा आदेश मिल्न सक्छ। कारोबारपछि क्लियरिङ र सेटलमेन्ट प्रक्रिया हुन्छ।",
        example: "Example: A buy order and a sell order may match when their price and quantity conditions are compatible.",
        exampleNe: "उदाहरण: खरिद र बिक्री आदेशको मूल्य तथा कित्ता मिल्ने अवस्थामा कारोबार हुन सक्छ।",
        questions: [
          q("Who submits client orders to the market?", "ग्राहकको आदेश बजारमा कसले पठाउँछ?", ["Broker", "School", "Hospital"], ["ब्रोकर", "विद्यालय", "अस्पताल"], 0, "Orders are submitted through brokers.", "आदेश ब्रोकरमार्फत पठाइन्छ।"),
          q("When can orders match?", "आदेश कहिले मिल्न सक्छन्?", ["When price and quantity conditions match", "When the weather changes", "When the market is closed"], ["मूल्य र कित्ता मिल्दा", "मौसम परिवर्तन हुँदा", "बजार बन्द हुँदा"], 0, "Matching depends on order conditions and exchange rules.", "आदेशको अवस्था र एक्सचेन्जका नियमअनुसार मिलान हुन्छ।"),
          q("What happens after a trade?", "कारोबार भएपछि के हुन्छ?", ["Clearing and settlement", "A new IPO automatically", "Nothing ever"], ["क्लियरिङ र सेटलमेन्ट", "स्वतः नयाँ IPO", "केही पनि हुँदैन"], 0, "Trades go through clearing and settlement.", "कारोबार क्लियरिङ र सेटलमेन्ट प्रक्रियाबाट जान्छ।"),
          q("Does every submitted order guarantee a trade?", "के पठाइएको हरेक आदेश कारोबारमा परिणत हुन्छ?", ["Yes", "No"], ["हुन्छ", "हुँदैन"], 1, "An order may remain unmatched.", "आदेश नमिलेमा कारोबार नहुन सक्छ।")
        ]
      }
    ]
  },
  {
    id: "technical",
    number: "03",
    title: "Technical Analysis",
    nepali: "प्राविधिक विश्लेषण",
    description: "Understand price charts, candlesticks and common chart concepts.",
    icon: "📈",
    lessons: [
      {
        title: "What are Candlesticks?",
        ne: "क्यान्डलस्टिक भनेको के हो?",
        body: "A candlestick is a chart symbol that shows price movement during a selected time period. It contains four key values: Open, High, Low and Close (OHLC). The body shows the open-to-close range, while the wicks show the high and low.",
        bodyNe: "क्यान्डलस्टिकले निश्चित समयभित्रको मूल्य परिवर्तन देखाउने चार्ट चिन्ह हो। यसमा Open, High, Low र Close (OHLC) गरी चार मुख्य मूल्य हुन्छन्। Body ले Open र Close बीचको भाग देखाउँछ भने wick ले High र Low देखाउँछ।",
        example: "Example: A daily candle summarizes the opening, highest, lowest and closing prices for that trading day.",
        exampleNe: "उदाहरण: दैनिक क्यान्डलले त्यस कारोबार दिनको सुरु, उच्च, न्यून र बन्द मूल्य देखाउँछ।",
        questions: [
          q("What does OHLC stand for?", "OHLC को अर्थ के हो?", ["Open, High, Low, Close", "Order, Hold, Limit, Cancel", "Only High, Low, Close"], ["Open, High, Low, Close", "Order, Hold, Limit, Cancel", "Only High, Low, Close"], 0, "OHLC represents four key prices.", "OHLC ले चार मुख्य मूल्य जनाउँछ।"),
          q("What does the candle body show?", "क्यान्डलको Body ले के देखाउँछ?", ["Open-to-close range", "Only the day's volume", "Company name"], ["Open र Close बीचको भाग", "दिनको कारोबार मात्रा मात्र", "कम्पनीको नाम"], 0, "The body represents the difference between open and close.", "Body ले Open र Close बीचको फरक देखाउँछ।"),
          q("What do the wicks show?", "Wick ले के देखाउँछ?", ["High and low", "Only opening price", "Dividend"], ["उच्च र न्यून मूल्य", "सुरुको मूल्य मात्र", "लाभांश"], 0, "Wicks show the high and low reached during the period.", "Wick ले त्यस अवधिमा पुगेको उच्च र न्यून मूल्य देखाउँछ।"),
          q("What does a daily candle represent?", "दैनिक क्यान्डलले के जनाउँछ?", ["One trading day", "One year always", "One company"], ["एक कारोबार दिन", "सधैँ एक वर्ष", "एक कम्पनी"], 0, "A daily candle summarizes one trading day.", "दैनिक क्यान्डलले एक कारोबार दिनको विवरण देखाउँछ।")
        ]
      },
      {
        title: "Green and Red Candles",
        ne: "हरियो र रातो क्यान्डल",
        body: "In a common chart colour scheme, a green candle means the closing price is higher than the opening price. A red candle means the closing price is lower than the opening price. Colours describe that period's price movement, not a guarantee of what happens next.",
        bodyNe: "सामान्य चार्ट रङ प्रणालीमा हरियो क्यान्डलको Close मूल्य Open भन्दा माथि हुन्छ। रातो क्यान्डलको Close मूल्य Open भन्दा तल हुन्छ। रङले त्यस अवधिको मूल्य परिवर्तन मात्र देखाउँछ, भविष्यको ग्यारेन्टी गर्दैन।",
        example: "Example: Open Rs. 500 and Close Rs. 520 gives a green candle in this colour scheme.",
        exampleNe: "उदाहरण: Open रु. ५०० र Close रु. ५२० भए यस रङ प्रणालीमा हरियो क्यान्डल बन्छ।",
        questions: [
          q("When is a candle green in the common colour scheme?", "सामान्य रङ प्रणालीमा क्यान्डल कहिले हरियो हुन्छ?", ["Close is above Open", "Close is below Open", "High equals Low"], ["Close, Open भन्दा माथि हुँदा", "Close, Open भन्दा तल हुँदा", "High र Low बराबर हुँदा"], 0, "A green candle closes above its open.", "हरियो क्यान्डलको Close मूल्य Open भन्दा माथि हुन्छ।"),
          q("When is a candle red?", "क्यान्डल कहिले रातो हुन्छ?", ["Close is below Open", "Close is above Open", "There is no trading"], ["Close, Open भन्दा तल हुँदा", "Close, Open भन्दा माथि हुँदा", "कारोबार नहुँदा"], 0, "A red candle closes below its open.", "रातो क्यान्डलको Close मूल्य Open भन्दा तल हुन्छ।"),
          q("Open is Rs. 100 and Close is Rs. 110. What is the candle?", "Open रु. १०० र Close रु. ११० भए कस्तो क्यान्डल हुन्छ?", ["Green", "Red"], ["हरियो", "रातो"], 0, "The close is higher than the open.", "Close मूल्य Open भन्दा माथि छ।"),
          q("Does one green candle guarantee future price increases?", "के एउटा हरियो क्यान्डलले भविष्यमा मूल्य बढ्ने ग्यारेन्टी गर्छ?", ["Yes", "No"], ["गर्छ", "गर्दैन"], 1, "A candle describes past price movement, not a guarantee.", "क्यान्डलले विगतको मूल्य परिवर्तन देखाउँछ, ग्यारेन्टी होइन।")
        ]
      },
      {
        title: "Support and Resistance",
        ne: "सपोर्ट र रेजिस्टेन्स",
        body: "Support is a price area where a falling price has previously found buying interest. Resistance is an area where a rising price has previously faced selling pressure. These are zones, not perfectly exact lines, and they can fail.",
        bodyNe: "Support भनेको घटिरहेको मूल्यले पहिले खरिद चासो पाएको मूल्य क्षेत्र हो। Resistance भनेको बढिरहेको मूल्यले पहिले बिक्री दबाब सामना गरेको क्षेत्र हो। यी ठ्याक्कै रेखा होइनन्, क्षेत्र हुन् र असफल पनि हुन सक्छन्।",
        example: "Example: If a share repeatedly struggles to move above a price area, that area may be observed as resistance.",
        exampleNe: "उदाहरण: कुनै शेयरको मूल्य बारम्बार एउटै क्षेत्रभन्दा माथि जान कठिन भए त्यो क्षेत्रलाई Resistance का रूपमा हेरिन्छ।",
        questions: [
          q("What is support?", "Support भनेको के हो?", ["An area where buying interest may appear", "A guaranteed lowest price", "A company office"], ["खरिद चासो देखिन सक्ने क्षेत्र", "ग्यारेन्टी भएको न्यून मूल्य", "कम्पनीको कार्यालय"], 0, "Support is an area where buying interest has appeared.", "Support खरिद चासो देखिएको मूल्य क्षेत्र हो।"),
          q("What is resistance?", "Resistance भनेको के हो?", ["An area where selling pressure may appear", "A guaranteed highest price", "A bank account"], ["बिक्री दबाब देखिन सक्ने क्षेत्र", "ग्यारेन्टी भएको उच्च मूल्य", "बैंक खाता"], 0, "Resistance is an area where selling pressure has appeared.", "Resistance बिक्री दबाब देखिएको मूल्य क्षेत्र हो।"),
          q("Are support and resistance always exact lines?", "के Support र Resistance सधैँ ठ्याक्कै रेखा हुन्छन्?", ["Yes", "No, they are often zones"], ["हो", "होइन, प्रायः क्षेत्र हुन्छन्"], 1, "They are often better understood as zones.", "यीलाई प्रायः मूल्य क्षेत्रका रूपमा बुझ्नु राम्रो हुन्छ।"),
          q("Can support or resistance fail?", "के Support वा Resistance असफल हुन सक्छ?", ["Yes", "No"], ["सक्छ", "सक्दैन"], 0, "Price can move through either zone.", "मूल्य यी क्षेत्र पार गरेर जान सक्छ।")
        ]
      },
      {
        title: "Breakout and Breakdown",
        ne: "ब्रेकआउट र ब्रेकडाउन",
        body: "A breakout occurs when price moves above a resistance area. A breakdown occurs when price moves below a support area. Traders and analysts often look for confirmation because a brief move can turn out to be a false breakout or breakdown.",
        bodyNe: "मूल्य Resistance क्षेत्रभन्दा माथि गएमा Breakout भनिन्छ। मूल्य Support क्षेत्रभन्दा तल गएमा Breakdown भनिन्छ। छोटो समयको चाल झूटो संकेत हुन सक्ने भएकाले विश्लेषकहरूले पुष्टि खोज्ने गर्छन्।",
        example: "Example: Moving above a resistance zone may be called a breakout; moving below a support zone may be called a breakdown.",
        exampleNe: "उदाहरण: Resistance क्षेत्रभन्दा माथि जानु Breakout र Support क्षेत्रभन्दा तल जानु Breakdown हो।",
        questions: [
          q("What is a breakout?", "Breakout भनेको के हो?", ["Price moves above resistance", "Price moves below support", "Price stays unchanged"], ["मूल्य Resistance भन्दा माथि जानु", "मूल्य Support भन्दा तल जानु", "मूल्य स्थिर रहनु"], 0, "A breakout is a move above resistance.", "Breakout भनेको Resistance भन्दा माथिको चाल हो।"),
          q("What is a breakdown?", "Breakdown भनेको के हो?", ["Price moves below support", "Price moves above resistance", "Price reaches its opening value"], ["मूल्य Support भन्दा तल जानु", "मूल्य Resistance भन्दा माथि जानु", "मूल्य सुरुवाती मूल्यमा पुग्नु"], 0, "A breakdown is a move below support.", "Breakdown भनेको Support भन्दा तलको चाल हो।"),
          q("A price moves above resistance. What is this called?", "मूल्य Resistance भन्दा माथि गयो भने के भनिन्छ?", ["Breakout", "Breakdown"], ["Breakout", "Breakdown"], 0, "Moving above resistance is a breakout.", "Resistance भन्दा माथि जानुलाई Breakout भनिन्छ।"),
          q("Why do analysts look for confirmation?", "विश्लेषकहरूले पुष्टि किन खोज्छन्?", ["To reduce false-signal confusion", "To guarantee profit", "To change company ownership"], ["झूटो संकेतको भ्रम कम गर्न", "नाफा ग्यारेन्टी गर्न", "कम्पनीको स्वामित्व बदल्न"], 0, "A brief move may not be a genuine breakout or breakdown.", "छोटो चाल वास्तविक Breakout वा Breakdown नहुन सक्छ।")
        ]
      },
      {
        title: "Basic Chart Patterns",
        ne: "आधारभूत चार्ट प्याटर्न",
        body: "Chart patterns are shapes formed by price movement over time. Examples include triangles, rectangles and double tops or bottoms. They help describe market behaviour, but patterns are not certain predictions and should be interpreted with context.",
        bodyNe: "चार्ट प्याटर्न भनेको समयसँगै मूल्यको चालले बनाउने आकृति हो। Triangle, Rectangle, Double Top र Double Bottom यसका उदाहरण हुन्। यी बजारको व्यवहार बुझ्न सहयोगी हुन्छन् तर निश्चित भविष्यवाणी होइनन्।",
        example: "Example: A rectangle pattern may form when price moves between a relatively stable upper and lower zone.",
        exampleNe: "उदाहरण: मूल्य केही समयसम्म माथिल्लो र तल्लो क्षेत्रबीच चल्दा Rectangle प्याटर्न बन्न सक्छ।",
        questions: [
          q("What is a chart pattern?", "चार्ट प्याटर्न भनेको के हो?", ["A shape formed by price movement", "A company logo", "A bank statement"], ["मूल्यको चालले बनाएको आकृति", "कम्पनीको लोगो", "बैंक विवरण"], 0, "Patterns are shapes created by price movements.", "मूल्यको चालबाट प्याटर्नका आकृति बन्छन्।"),
          q("Which is a chart pattern?", "तलका मध्ये कुन चार्ट प्याटर्न हो?", ["Triangle", "Passport", "Invoice"], ["Triangle", "राहदानी", "बिल"], 0, "Triangle is a commonly discussed chart pattern.", "Triangle सामान्य रूपमा अध्ययन गरिने चार्ट प्याटर्न हो।"),
          q("Do chart patterns guarantee future prices?", "के चार्ट प्याटर्नले भविष्यको मूल्य ग्यारेन्टी गर्छ?", ["Yes", "No"], ["गर्छ", "गर्दैन"], 1, "Patterns are not certain predictions.", "प्याटर्न निश्चित भविष्यवाणी होइनन्।"),
          q("What should be considered when reading a pattern?", "प्याटर्न बुझ्दा के विचार गर्नुपर्छ?", ["Market context", "Only its name", "The screen colour"], ["बजारको समग्र अवस्था", "नाम मात्र", "स्क्रिनको रङ"], 0, "Context matters when interpreting patterns.", "प्याटर्न व्याख्या गर्दा बजारको अवस्था महत्त्वपूर्ण हुन्छ।")
        ]
      }
    ]
  },
  {
    id: "risk",
    number: "04",
    title: "Risk Management",
    nepali: "जोखिम व्यवस्थापन",
    description: "Learn the basic concepts of risk, uncertainty and responsible decisions.",
    icon: "🛡️",
    lessons: [
      {
        title: "What is Risk Management?",
        ne: "जोखिम व्यवस्थापन भनेको के हो?",
        body: "Risk management is the process of identifying, understanding and managing possible losses or uncertainties. In financial education, it means recognising that outcomes are uncertain and understanding the risks before making decisions.",
        bodyNe: "जोखिम व्यवस्थापन भनेको सम्भावित नोक्सानी वा अनिश्चितता पहिचान गर्ने, बुझ्ने र व्यवस्थापन गर्ने प्रक्रिया हो। वित्तीय शिक्षामा निर्णय गर्नुअघि नतिजा निश्चित हुँदैन भन्ने कुरा बुझ्नु महत्त्वपूर्ण हुन्छ।",
        example: "Example: Learning about possible losses and checking reliable information are parts of understanding risk.",
        exampleNe: "उदाहरण: सम्भावित नोक्सानीबारे सिक्नु र भरपर्दो जानकारी जाँच्नु जोखिम बुझ्ने भाग हुन्।",
        questions: [
          q("What is risk management?", "जोखिम व्यवस्थापन भनेको के हो?", ["Understanding and managing uncertainty", "Guaranteeing profit", "Avoiding all information"], ["अनिश्चितता बुझ्ने र व्यवस्थापन गर्ने", "नाफा ग्यारेन्टी गर्ने", "सबै जानकारी बेवास्ता गर्ने"], 0, "Risk management focuses on identifying and managing risks.", "जोखिम व्यवस्थापनले जोखिम पहिचान र व्यवस्थापनमा ध्यान दिन्छ।"),
          q("Can every financial risk be removed?", "के सबै वित्तीय जोखिम हटाउन सकिन्छ?", ["Yes", "No"], ["सकिन्छ", "सकिँदैन"], 1, "Risk cannot always be eliminated.", "जोखिम सधैँ पूर्ण रूपमा हटाउन सकिँदैन।"),
          q("What should be understood before a financial decision?", "वित्तीय निर्णयअघि के बुझ्नुपर्छ?", ["Possible risks", "Only rumours", "Only advertisements"], ["सम्भावित जोखिम", "हल्ला मात्र", "विज्ञापन मात्र"], 0, "Understanding possible risks supports informed decisions.", "सम्भावित जोखिम बुझ्दा जानकारीमा आधारित निर्णय गर्न सहयोग हुन्छ।"),
          q("Does risk management guarantee a profit?", "के जोखिम व्यवस्थापनले नाफा ग्यारेन्टी गर्छ?", ["Yes", "No"], ["गर्छ", "गर्दैन"], 1, "It helps manage uncertainty, not guarantee returns.", "यसले अनिश्चितता व्यवस्थापन गर्न सहयोग गर्छ, प्रतिफल ग्यारेन्टी गर्दैन।")
        ]
      },
      {
        title: "Risk and Reward",
        ne: "जोखिम र प्रतिफल",
        body: "Risk refers to the possibility that an outcome may be different from what is expected, including a loss. Reward refers to a possible gain. Understanding the relationship between risk and reward helps explain why higher possible returns can also involve higher uncertainty.",
        bodyNe: "जोखिम भनेको अपेक्षा गरिएको भन्दा फरक नतिजा आउन सक्ने सम्भावना हो, जसमा नोक्सानी पनि पर्न सक्छ। प्रतिफल भनेको सम्भावित लाभ हो। सम्भावित प्रतिफल बढी हुँदा अनिश्चितता पनि बढी हुन सक्छ भन्ने कुरा बुझ्नुपर्छ।",
        example: "Example: Two choices may have different possible gains and different levels of uncertainty.",
        exampleNe: "उदाहरण: दुई विकल्पमा सम्भावित लाभ र अनिश्चितताको स्तर फरक हुन सक्छ।",
        questions: [
          q("What does risk describe?", "जोखिमले के जनाउँछ?", ["Possibility of an uncertain outcome", "Guaranteed income", "A fixed salary"], ["अनिश्चित नतिजाको सम्भावना", "ग्यारेन्टी आम्दानी", "निश्चित तलब"], 0, "Risk is about uncertainty and possible loss.", "जोखिम अनिश्चितता र सम्भावित नोक्सानीसँग सम्बन्धित हुन्छ।"),
          q("What does reward mean?", "Reward को अर्थ के हो?", ["Possible gain", "Certain loss", "Account password"], ["सम्भावित लाभ", "निश्चित नोक्सानी", "खाताको पासवर्ड"], 0, "Reward refers to a possible gain.", "Reward ले सम्भावित लाभ जनाउँछ।"),
          q("Can a higher possible return involve higher uncertainty?", "के बढी सम्भावित प्रतिफलसँग बढी अनिश्चितता हुन सक्छ?", ["Yes", "No"], ["हुन सक्छ", "हुँदैन"], 0, "Higher potential returns can involve higher risk.", "बढी सम्भावित प्रतिफलमा बढी जोखिम हुन सक्छ।"),
          q("Is a possible reward guaranteed?", "के सम्भावित प्रतिफल ग्यारेन्टी हुन्छ?", ["Yes", "No"], ["हुन्छ", "हुँदैन"], 1, "A possible reward is not a guaranteed outcome.", "सम्भावित प्रतिफल निश्चित नतिजा होइन।")
        ]
      },
      {
        title: "Stop Loss",
        ne: "स्टप लस",
        body: "A stop-loss is an order instruction designed to limit a potential loss by triggering an exit when a specified price condition is reached. It does not guarantee the exact execution price, especially in fast-moving or low-liquidity markets.",
        bodyNe: "Stop-loss भनेको तोकिएको मूल्य अवस्था पुगेपछि बाहिरिने आदेश सक्रिय गराएर सम्भावित नोक्सानी सीमित गर्ने उद्देश्य भएको निर्देशन हो। विशेषगरी छिटो परिवर्तन हुने वा कम कारोबार हुने बजारमा यसले ठ्याक्कै सोही मूल्यमा कारोबार हुने ग्यारेन्टी गर्दैन।",
        example: "Example: A hypothetical stop-loss instruction may be set at a pre-defined price, but the final execution price can differ.",
        exampleNe: "उदाहरण: काल्पनिक Stop-loss निर्देशन निश्चित मूल्यमा राखिएको हुन सक्छ, तर अन्तिम कारोबार मूल्य फरक हुन सक्छ।",
        questions: [
          q("What is the purpose of a stop-loss?", "Stop-loss को उद्देश्य के हो?", ["To help limit potential loss", "To guarantee profit", "To increase the share count"], ["सम्भावित नोक्सानी सीमित गर्न सहयोग गर्नु", "नाफा ग्यारेन्टी गर्नु", "शेयर संख्या बढाउनु"], 0, "A stop-loss is designed to limit potential loss.", "Stop-loss सम्भावित नोक्सानी सीमित गर्ने उद्देश्यले प्रयोग गरिन्छ।"),
          q("Does a stop-loss guarantee the exact execution price?", "के Stop-loss ले ठ्याक्कै सोही मूल्यमा कारोबार हुने ग्यारेन्टी गर्छ?", ["Yes", "No"], ["गर्छ", "गर्दैन"], 1, "Execution prices can differ in changing market conditions.", "बजारको अवस्था परिवर्तन हुँदा कारोबार मूल्य फरक हुन सक्छ।"),
          q("When may execution differ from the trigger price?", "कहिले कारोबार मूल्य निर्देशनको मूल्यभन्दा फरक हुन सक्छ?", ["Fast-moving market conditions", "When reading a book", "When saving a file"], ["बजार छिटो परिवर्तन हुँदा", "किताब पढ्दा", "फाइल सेभ गर्दा"], 0, "Rapid price movement can affect execution.", "मूल्य तीव्र रूपमा परिवर्तन हुँदा कारोबारमा असर पर्न सक्छ।"),
          q("Is stop-loss a guarantee against every loss?", "के Stop-loss ले हरेक नोक्सानी रोक्ने ग्यारेन्टी गर्छ?", ["Yes", "No"], ["गर्छ", "गर्दैन"], 1, "It cannot remove every market risk.", "यसले बजारका सबै जोखिम हटाउन सक्दैन।")
        ]
      },
      {
        title: "Capital Management",
        ne: "पूँजी व्यवस्थापन",
        body: "Capital management means understanding available financial resources, obligations and possible losses. It includes budgeting, keeping records and avoiding decisions based on money that is needed for essential expenses. This is a financial-literacy concept, not a recommendation to trade.",
        bodyNe: "पूँजी व्यवस्थापन भनेको उपलब्ध आर्थिक स्रोत, दायित्व र सम्भावित नोक्सानी बुझ्ने प्रक्रिया हो। यसमा बजेट बनाउने, अभिलेख राख्ने र आवश्यक खर्चका लागि चाहिने रकमबारे सावधानी अपनाउने कुरा पर्छ। यो वित्तीय साक्षरताको विषय हो, कारोबार गर्न दिएको सल्लाह होइन।",
        example: "Example: A household budget separates money for education, food, savings and other needs.",
        exampleNe: "उदाहरण: घरको बजेटमा शिक्षा, खाना, बचत र अन्य आवश्यकताका लागि रकम छुट्याइन्छ।",
        questions: [
          q("What is capital management?", "पूँजी व्यवस्थापन भनेको के हो?", ["Managing financial resources responsibly", "Spending without records", "Ignoring expenses"], ["आर्थिक स्रोत जिम्मेवारीपूर्वक व्यवस्थापन गर्नु", "अभिलेखबिना खर्च गर्नु", "खर्च बेवास्ता गर्नु"], 0, "Capital management involves understanding and organising resources.", "पूँजी व्यवस्थापनमा स्रोत बुझ्ने र व्यवस्थित गर्ने काम पर्छ।"),
          q("Why is a budget useful?", "बजेट किन उपयोगी हुन्छ?", ["It helps plan expenses", "It guarantees profit", "It removes all uncertainty"], ["खर्च योजना बनाउन", "नाफा ग्यारेन्टी गर्न", "सबै अनिश्चितता हटाउन"], 0, "A budget helps organise income and expenses.", "बजेटले आम्दानी र खर्च व्यवस्थित गर्न सहयोग गर्छ।"),
          q("Should essential expenses be considered?", "के आवश्यक खर्चलाई ध्यान दिनुपर्छ?", ["Yes", "No"], ["दिनुपर्छ", "दिनुपर्दैन"], 0, "Essential needs should be considered in financial planning.", "वित्तीय योजना बनाउँदा आवश्यक खर्चलाई ध्यान दिनुपर्छ।"),
          q("Does capital management remove all risk?", "के पूँजी व्यवस्थापनले सबै जोखिम हटाउँछ?", ["Yes", "No"], ["हटाउँछ", "हटाउँदैन"], 1, "It helps organise resources but cannot remove every risk.", "यसले स्रोत व्यवस्थित गर्छ तर सबै जोखिम हटाउँदैन।")
        ]
      },
      {
        title: "Trading Psychology",
        ne: "कारोबार मनोविज्ञान",
        body: "Trading psychology studies how emotions and behaviour can affect financial decisions. Fear, excitement, impatience and overconfidence can lead to poor judgement. Learning to pause, check facts and understand uncertainty is part of responsible financial education.",
        bodyNe: "कारोबार मनोविज्ञानले भावना र व्यवहारले वित्तीय निर्णयमा पार्ने प्रभावको अध्ययन गर्छ। डर, अत्यधिक उत्साह, अधैर्य र अति आत्मविश्वासले गलत निर्णय गराउन सक्छ। रोकिएर सोच्ने, तथ्य जाँच्ने र अनिश्चितता बुझ्ने बानी जिम्मेवार वित्तीय शिक्षाको भाग हो।",
        example: "Example: Making a decision only because of a social-media rumour is an example of emotional or impulsive behaviour.",
        exampleNe: "उदाहरण: सामाजिक सञ्जालको हल्लाका आधारमा मात्र निर्णय गर्नु आवेगपूर्ण व्यवहारको उदाहरण हो।",
        questions: [
          q("What does trading psychology study?", "कारोबार मनोविज्ञानले के अध्ययन गर्छ?", ["How emotions affect decisions", "How to print money", "How to design a logo"], ["भावनाले निर्णयमा पार्ने प्रभाव", "पैसा छाप्ने तरिका", "लोगो बनाउने तरिका"], 0, "It studies the effect of emotions and behaviour on decisions.", "यसले भावना र व्यवहारले निर्णयमा पार्ने प्रभाव अध्ययन गर्छ।"),
          q("Which can affect financial judgement?", "कुन कुराले वित्तीय निर्णयमा असर गर्न सक्छ?", ["Fear and overconfidence", "Only the calendar", "Screen brightness"], ["डर र अति आत्मविश्वास", "पात्रो मात्र", "स्क्रिनको उज्यालोपन"], 0, "Emotions such as fear and overconfidence can affect judgement.", "डर र अति आत्मविश्वासजस्ता भावनाले निर्णयमा असर गर्न सक्छन्।"),
          q("What is a responsible response to a rumour?", "हल्ला सुन्दा जिम्मेवार व्यवहार के हो?", ["Check reliable facts", "Share it immediately", "Believe it automatically"], ["भरपर्दो तथ्य जाँच्ने", "तुरुन्त फैलाउने", "स्वतः विश्वास गर्ने"], 0, "Reliable information should be checked before forming a view.", "धारणा बनाउनुअघि भरपर्दो जानकारी जाँच्नुपर्छ।"),
          q("Can emotions influence decisions?", "के भावनाले निर्णयमा प्रभाव पार्न सक्छ?", ["Yes", "No"], ["सक्छ", "सक्दैन"], 0, "Emotions can influence how people judge situations.", "भावनाले मानिसले अवस्था मूल्याङ्कन गर्ने तरिकामा असर गर्न सक्छ।")
        ]
      }
    ]
  }
];

function q(question, questionNe, options, optionsNe, answer, explanation, explanationNe) {
  return { question, questionNe, options, optionsNe, answer, explanation, explanationNe };
}

export default function App() {
  const [language, setLanguage] = useState("en");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const isNe = language === "ne";
  const course = courses.find((item) => item.id === selectedCourse);
  const lesson = course?.lessons[selectedLesson];

  function openCourse(courseId) {
    setSelectedCourse(courseId);
    setSelectedLesson(0);
    setAnswers({});
    setSubmitted(false);
  }

  function openLesson(index) {
    setSelectedLesson(index);
    setAnswers({});
    setSubmitted(false);
  }

  function goHome() {
    setSelectedCourse(null);
    setSelectedLesson(null);
    setAnswers({});
    setSubmitted(false);
  }

  function submitQuiz() {
    setSubmitted(true);
  }

  const score = lesson
    ? lesson.questions.reduce(
        (total, question, index) =>
          total + (answers[index] === question.answer ? 1 : 0),
        0
      )
    : 0;

  const allAnswered = lesson
    ? lesson.questions.every((_, index) => answers[index] !== undefined)
    : false;

  return (
    <div className="app-shell">
      <header className="navbar">
        <button className="brand" onClick={goHome}>
          <span className="brand-mark">N</span>
          <span>NEP<span className="brand-gold">TRADE</span></span>
        </button>

        <nav className="nav-links">
          <button onClick={goHome}>{isNe ? "गृहपृष्ठ" : "Home"}</button>
          <a href="#courses" onClick={goHome}>{isNe ? "कोर्सहरू" : "Courses"}</a>
          <a href="#about" onClick={goHome}>{isNe ? "हाम्रोबारे" : "About"}</a>
        </nav>

        <button
          className="language-button"
          onClick={() => setLanguage(isNe ? "en" : "ne")}
        >
          {isNe ? "EN English" : "नेपाली"}
        </button>
      </header>

      {!course && (
        <main>
          <section className="hero-section">
            <div className="hero-copy">
              <span className="eyebrow">TRADE · LEARN · GROW 🇳🇵</span>
              <h1>
                {isNe ? (
                  <>नेपालको शेयर बजार <span>सिक्नुहोस्।</span></>
                ) : (
                  <>Learn the Market.<br /><span>Build Your Knowledge.</span></>
                )}
              </h1>
              <p>
                {isNe
                  ? "नेपालको शेयर बजार, IPO, NEPSE र वित्तीय जोखिमबारे सरल र व्यवस्थित शिक्षा।"
                  : "Learn IPOs, NEPSE, chart concepts and financial risk through simple lessons made for Nepal."}
              </p>
              <a className="primary-button" href="#courses">
                {isNe ? "कोर्स सुरु गर्नुहोस्" : "Explore Courses"} <span>→</span>
              </a>
            </div>

            <div className="hero-visual" aria-label="Illustrative stock chart">
              <div className="chart-topline">
                <span>NEPSE LEARNING</span>
                <span className="chart-live-dot">●</span>
              </div>
              <div className="chart-graphic">
                <div className="chart-grid"></div>
                <svg viewBox="0 0 520 260" role="img" aria-label="Illustrative candlestick chart">
                  <path d="M20 210 L85 175 L145 190 L205 115 L265 140 L325 80 L385 100 L450 35 L500 50"
                    fill="none" stroke="#FBC02D" strokeWidth="3" />
                  {[70, 130, 190, 250, 310, 370, 430].map((x, i) => (
                    <g key={x}>
                      <line x1={x} x2={x} y1={70 + (i % 3) * 15} y2={210 - (i % 2) * 20}
                        stroke={i % 2 ? "#E76F65" : "#40C99A"} strokeWidth="3" />
                      <rect x={x - 10} y={110 + (i % 3) * 12} width="20" height="48"
                        rx="3" fill={i % 2 ? "#E76F65" : "#40C99A"} />
                    </g>
                  ))}
                  <circle cx="450" cy="35" r="6" fill="#FBC02D" />
                </svg>
              </div>
              <div className="chart-caption">
                <span>LEARN THE BASICS</span>
                <strong>One lesson at a time.</strong>
              </div>
            </div>
          </section>

          <section className="courses-section" id="courses">
            <div className="section-heading">
              <span className="eyebrow">{isNe ? "सिकाइ यात्रा" : "YOUR LEARNING JOURNEY"}</span>
              <h2>{isNe ? "हाम्रा कोर्सहरू" : "Explore Our Courses"}</h2>
              <p>
                {isNe
                  ? "आधारभूत ज्ञानदेखि चार्ट र जोखिम बुझ्नेसम्म।"
                  : "Four learning paths covering the essential concepts of Nepal's share market."}
              </p>
            </div>

            <div className="course-grid">
              {courses.map((item) => (
                <article className="course-card" key={item.id}>
                  <div className="course-card-top">
                    <span className="course-number">{item.number}</span>
                    <span className="course-icon">{item.icon}</span>
                  </div>
                  <h3>{isNe ? item.nepali : item.title}</h3>
                  <p>{isNe ? item.description : item.description}</p>
                  <div className="course-card-bottom">
                    <span>{item.lessons.length} {isNe ? "पाठ" : "Lessons"}</span>
                    <button onClick={() => openCourse(item.id)}>
                      {isNe ? "कोर्स हेर्नुहोस्" : "Explore Course"} <span>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section" id="about">
            <span className="eyebrow">MADE FOR NEPAL 🇳🇵</span>
            <h2>{isNe ? "ज्ञानबाट सुरु गर्नुहोस्।" : "Start with Knowledge."}</h2>
            <p>
              {isNe
                ? "NepTrade वित्तीय साक्षरता र शेयर बजारका आधारभूत कुरा सिक्ने शैक्षिक प्लेटफर्म हो।"
                : "NepTrade is an educational platform for understanding financial literacy and the basics of Nepal's share market."}
            </p>
          </section>
        </main>
      )}

      {course && lesson && (
        <main className="learning-layout">
          <aside className="lesson-sidebar">
            <button className="back-button" onClick={goHome}>← {isNe ? "सबै कोर्स" : "All Courses"}</button>
            <span className="eyebrow">{course.number} / COURSE</span>
            <h2>{isNe ? course.nepali : course.title}</h2>
            <div className="lesson-list">
              {course.lessons.map((item, index) => (
                <button
                  key={item.title}
                  className={`lesson-nav-item ${selectedLesson === index ? "active" : ""}`}
                  onClick={() => openLesson(index)}
                >
                  <span className="lesson-nav-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{isNe ? item.ne : item.title}</span>
                </button>
              ))}
            </div>
          </aside>

          <section className="lesson-content">
            <div className="lesson-meta">
              <span>{course.title}</span>
              <span>{isNe ? `पाठ ${selectedLesson + 1} / ५` : `LESSON ${selectedLesson + 1} OF 5`}</span>
            </div>

            <h1>{isNe ? lesson.ne : lesson.title}</h1>
            <p className="lesson-intro">{isNe ? lesson.bodyNe : lesson.body}</p>

            <div className="example-box">
              <span className="eyebrow">{isNe ? "उदाहरण" : "NEPAL-FOCUSED EXAMPLE"}</span>
              <p>{isNe ? lesson.exampleNe : lesson.example}</p>
            </div>

            {course.id === "technical" && selectedLesson <= 1 && (
              <div className="visual-learning-card">
                <h3>{isNe ? "क्यान्डलस्टिकका मुख्य भाग" : "Candlestick Basics"}</h3>
                <div className="candle-demo">
                  <div className="candle-column">
                    <span>{isNe ? "उच्च" : "HIGH"}</span>
                    <div className="candle-wick green-wick">
                      <div className="candle-body green-body"></div>
                    </div>
                    <span>{isNe ? "न्यून" : "LOW"}</span>
                    <strong>{isNe ? "हरियो" : "GREEN"}</strong>
                    <small>Close &gt; Open</small>
                  </div>
                  <div className="candle-column">
                    <span>{isNe ? "उच्च" : "HIGH"}</span>
                    <div className="candle-wick red-wick">
                      <div className="candle-body red-body"></div>
                    </div>
                    <span>{isNe ? "न्यून" : "LOW"}</span>
                    <strong>{isNe ? "रातो" : "RED"}</strong>
                    <small>Close &lt; Open</small>
                  </div>
                </div>
                <p>{isNe ? "यो सामान्य क्यान्डलस्टिकको शैक्षिक चित्र हो।" : "An educational illustration of two basic candlestick types."}</p>
              </div>
            )}

            <div className="quiz-section">
              <div className="quiz-heading">
                <span className="eyebrow">QUICK KNOWLEDGE CHECK</span>
                <h2>{isNe ? "आफ्नो ज्ञान जाँच्नुहोस्" : "Test Your Knowledge"}</h2>
                <p>{isNe ? "चारवटा प्रश्नको उत्तर दिनुहोस्।" : "Answer all four questions to see your result."}</p>
              </div>

              {lesson.questions.map((question, index) => (
                <div className="quiz-question" key={`${selectedCourse}-${selectedLesson}-${index}`}>
                  <h3>{index + 1}. {isNe ? question.questionNe : question.question}</h3>
                  <div className="quiz-options">
                    {(isNe ? question.optionsNe : question.options).map((option, optionIndex) => {
                      const isCorrect = submitted && optionIndex === question.answer;
                      const isWrong = submitted && answers[index] === optionIndex && optionIndex !== question.answer;
                      return (
                        <button
                          key={optionIndex}
                          disabled={submitted}
                          className={`quiz-option ${answers[index] === optionIndex ? "selected" : ""} ${isCorrect ? "correct" : ""} ${isWrong ? "incorrect" : ""}`}
                          onClick={() => setAnswers({ ...answers, [index]: optionIndex })}
                        >
                          <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                          {option}
                          {isCorrect && <span className="answer-mark">✓</span>}
                          {isWrong && <span className="answer-mark">×</span>}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="quiz-explanation">
                      {isNe ? question.explanationNe : question.explanation}
                    </p>
                  )}
                </div>
              ))}

              {!submitted ? (
                <button
                  className="primary-button quiz-submit"
                  disabled={!allAnswered}
                  onClick={submitQuiz}
                >
                  {isNe ? "नतिजा हेर्नुहोस्" : "Submit Quiz"} →
                </button>
              ) : (
                <div className="quiz-result">
                  <span className="eyebrow">{isNe ? "तपाईंको नतिजा" : "YOUR RESULT"}</span>
                  <strong>{score} / 4</strong>
                  <p>
                    {isNe
                      ? `तपाईंले ४ मध्ये ${score} सही उत्तर दिनुभयो।`
                      : `You answered ${score} out of 4 questions correctly.`}
                  </p>
                  <button
                    className="secondary-button"
                    onClick={() => {
                      setAnswers({});
                      setSubmitted(false);
                    }}
                  >
                    {isNe ? "फेरि प्रयास गर्नुहोस्" : "Try Again"}
                  </button>
                </div>
              )}
            </div>

            <div className="lesson-navigation">
              <button
                className="secondary-button"
                disabled={selectedLesson === 0}
                onClick={() => openLesson(selectedLesson - 1)}
              >
                ← {isNe ? "अघिल्लो पाठ" : "Previous"}
              </button>
              <button
                className="primary-button"
                disabled={selectedLesson === course.lessons.length - 1}
                onClick={() => openLesson(selectedLesson + 1)}
              >
                {isNe ? "अर्को पाठ" : "Next Lesson"} →
              </button>
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <span>NEP<span className="brand-gold">TRADE</span> 🇳🇵</span>
        <p>{isNe ? "सिक्नुहोस् · बुझ्नुहोस् · जिम्मेवार बन्नुहोस्" : "Learn · Understand · Be Responsible"}</p>
        <small>Educational content only. Not investment advice.</small>
      </footer>
    </div>
  );
}
