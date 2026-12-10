
import React, { useState } from "react";
import "./App.css";

function NepTradeLogo({ tagline }) {
  return (
    <span className="nt-logo-lockup">
      <svg
        className="nt-logo-svg"
        viewBox="0 0 84 56"
        width="56"
        height="38"
        aria-hidden="true"
      >
        <polygon points="8,44 26,18 42,44" fill="#1e3a6e" />
        <polygon points="28,44 46,14 66,44" fill="#274c8f" />
        <path
          d="M11 42 H25 M13 36 H23 L21 31 H15 Z M15 31 H21 L19.5 26 H16.5 Z M18 22 V26"
          stroke="#f8fafc"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M27 42 V20 L43 38 V20"
          stroke="#f8fafc"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M43 38 L60 15 M51 15 H60 V24"
          stroke="#f59e0b"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="66" y1="22" x2="66" y2="42" stroke="#22c55e" strokeWidth="1.6" />
        <rect x="63.5" y="26" width="5" height="10" rx="1" fill="#22c55e" />
        <line x1="74" y1="18" x2="74" y2="39" stroke="#ef4444" strokeWidth="1.6" />
        <rect x="71.5" y="22" width="5" height="11" rx="1" fill="#ef4444" />
      </svg>
      <span className="nt-brand-text">
        <span className="nt-wordmark">
          <span className="nt-word-nep">Nep</span>
          <span className="nt-word-trade">Trade</span>
        </span>
        <small>{tagline}</small>
      </span>
    </span>
  );
}
const COURSES = [
  {
    id: "ipo-basics",
    num: "01",
    title: { en: "IPO Basics & How to Apply", ne: "आईपीओ बेसिक्स र भर्ने तरिका" },
    desc: {
      en: "Step-by-step guide to applying for IPOs in Nepal, bank selection, allotment, and listing.",
      ne: "नेपालमा आईपीओ भर्ने चरणबद्ध तरिका, बैंक छनोट, बाँडफाँट र सूचीकरणपछिको बुझाइ।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "DEMAT + Bank + MeroShare → Apply → Allotment → Listing",
      ne: "डिम्याट + बैंक + मेरोसेयर → आवेदन → बाँडफाँट → सूचीकरण"
    },
    lessons: [
      {
        title: {
          en: "How to Apply for an IPO Step by Step",
          ne: "आईपीओ कसरी भर्ने? (चरणबद्ध तरिका)"
        },
        body: {
          en: "Before applying for an IPO in Nepal, you must complete three basic requirements: first, open a bank account; second, open a DEMAT account through a licensed DP (Depository Participant) or bank and get MeroShare login credentials; and third, visit your bank branch (or apply online if supported) to get a C-ASBA Registration Number (CRN). Once everything is ready, follow these steps when an IPO opens:\n1. Open the MeroShare website or mobile app and log in using your DP, Username, and Password.\n2. From the left menu, click on 'My ASBA'.\n3. Inside 'Current Issue', find the company whose IPO is open for the general public and click the 'Apply' button.\n4. Select your bank account from the dropdown list, enter the number of kitta you want to apply for (usually minimum 10 kitta), enter your CRN number, and tick the declaration box.\n5. Finally, enter your 4-digit Transaction PIN and click 'Apply' to submit your application.",
          ne: "नेपालमा आईपीओ भर्नको लागि सबैभन्दा पहिले तीनवटा आधारभूत तयारी पूरा गर्नुपर्छ: पहिलो, कुनै पनि वाणिज्य वा विकास बैंकमा बचत खाता खोल्ने; दोस्रो, बैंक वा ब्रोकर (DP) मार्फत डिम्याट (DEMAT) खाता खोलेर मेरोसेयर (MeroShare) को लगइन आईडी र पासवर्ड लिने; र तेस्रो, आफ्नो बैंकमा गएर C-ASBA फारम भरी CRN (C-ASBA Registration Number) लिने। यी सबै तयार भएपछि आईपीओ खुलेको बेला तलका चरणहरू पालना गर्नुहोस्:\n१. मोबाइल वा कम्प्युटरमा MeroShare एप वा वेबसाइट खोल्नुहोस् र आफ्नो DP, युजरनेम र पासवर्ड हालेर लगइन गर्नुहोस्।\n२. बायाँपट्टि रहेको मेनुमा 'My ASBA' मा क्लिक गर्नुहोस्।\n३. 'Current Issue' भित्र हाल सर्वसाधारणका लागि खुलेको कम्पनीको नाम देखिनेछ, त्यसको छेउमा रहेको 'Apply' बटन थिच्नुहोस्।\n४. अब आफ्नो बैंक छान्नुहोस्, कति कित्ता (Kitta) भर्ने हो त्यो संख्या लेख्नुहोस् (सामान्यतया न्यूनतम १० कित्ता भर्नुपर्छ), आफ्नो CRN नम्बर राख्नुहोस् र तलको सर्त मञ्जुरी बक्समा टिक लगाउनुहोस्।\n५. अन्त्यमा आफ्नो ४ अंकको Transaction PIN हालेर 'Apply' थिच्नुहोस्। यति गरेपछि तपाईंको आईपीओ आवेदन सफल हुन्छ।"
        },
        example: {
          en: "Suppose ABC Hydropower opens an IPO at a face value of Rs. 100 per share. If you apply for 10 kitta, you need at least Rs. 1,000 in your bank account. When you submit the application, the bank temporarily blocks (freezes) Rs. 1,000 in your account. You cannot withdraw or spend that Rs. 1,000 until the allotment result is published. (Note: Some banks also charge a small C-ASBA fee of Rs. 0 to Rs. 5 per application).",
          ne: "मानौँ कुनै 'एबीसी हाइड्रोपावर' कम्पनीले प्रतिसेयर रु. १०० अंकित मूल्यमा आईपीओ निष्कासन गर्‍यो। यदि तपाईंले १० कित्ताका लागि आवेदन दिनुभयो भने तपाईंको बैंक खातामा कम्तीमा रु. १,००० ब्यालेन्स हुनुपर्छ। आवेदन बुझाउने बित्तिकै बैंकले तपाईंको खाताबाट रु. १,००० रोक्का (Block) गर्छ। बाँडफाँटको नतिजा नआउन्जेल त्यो रु. १,००० झिक्न वा खर्च गर्न मिल्दैन। (नोट: बैंक अनुसार प्रतिआवेदन रु. ० देखि रु. ५ सम्म C-ASBA शुल्क लाग्न सक्छ)।"
        }
      },
      {
        title: {
          en: "What Happens After Applying? (CRN Block & Allotment)",
          ne: "आवेदन दिएपछि के हुन्छ? (रकम रोक्का र बाँडफाँट)"
        },
        body: {
          en: "Right after you click Apply, go to 'Application Report' inside My ASBA to confirm that your status says 'Unverified' or 'Verified'. Within 1–2 working days, your bank verifies the balance and blocks the application amount. Once the IPO closing date passes, the issue manager (Merchant Bank) collects all valid applications and conducts the allotment—usually within 7 to 15 days. Because demand in Nepal is usually much higher than the available shares (oversubscription), shares are distributed via a transparent computer lottery system where lucky winners receive 10 kitta each. If you are allotted shares, the blocked money is permanently deducted from your bank. If you are not allotted, the bank automatically unblocks (releases) your money back into your usable balance.",
          ne: "आवेदन बुझाएपछि तुरुन्तै My ASBA भित्रको 'Application Report' मा गएर आफ्नो स्टाटस 'Unverified' वा 'Verified' देखिएको छ कि छैन पक्का गर्नुहोस्। १-२ कार्यदिनभित्र बैंकले खाताको रकम जाँच गरी रुजु (Verify) गर्छ। आईपीओ भर्ने म्याद सकिएपछि बिक्री प्रबन्धक (Issue Manager) ले सबै योग्य आवेदन संकलन गर्छ र सामान्यतया ७ देखि १५ दिनभित्र बाँडफाँट (Allotment) गर्छ। नेपालमा निष्कासन हुने सेयरभन्दा आवेदन धेरै पर्ने (Oversubscription) भएकाले कम्प्युटर गोलाप्रथा (Lottery) प्रणालीबाट भाग्यमानी आवेदकलाई १०-१० कित्ताका दरले सेयर बाँडिन्छ। सेयर परेमा रोक्का भएको रकम बैंकबाट काटिन्छ, र नपरेमा रोक्का रकम स्वतः फुकुवा (Release) भएर फेरि चलाउन मिल्ने हुन्छ।"
        },
        example: {
          en: "Imagine a company issues 2,20,000 shares (which equals 22,000 lots of 10 kitta) to the general public, and 18,00,000 people apply. Through the lottery system, 22,000 applicants will get 10 kitta each (Rs. 1,000 deducted), while the remaining 17,78,000 applicants will get 0 kitta and their blocked Rs. 1,000 will be released back into their bank accounts within 1–2 days of allotment.",
          ne: "कल्पना गर्नुहोस्, एउटा कम्पनीले सर्वसाधारणका लागि २,२०,००० कित्ता (अर्थात् १० कित्ताका दरले २२,००० जनालाई पुग्ने) सेयर निष्कासन गर्‍यो, तर १८,००,००० जनाले आवेदन दिए। यस्तो अवस्थामा गोलाप्रथाबाट २२,००० जना भाग्यमानी आवेदकले १०-१० कित्ता सेयर पाउँछन् (र उनीहरूको रु. १,००० काटिन्छ), भने बाँकी १७,७८,००० जनालाई सेयर पर्दैन र बाँडफाँट भएको १-२ दिनभित्रै उनीहरूको रोक्का रहेको रु. १,००० खातामै फुकुवा हुन्छ।"
        }
      },
      {
        title: {
          en: "Checking Allotment & DEMAT Credit",
          ne: "नतिजा हेर्ने र डिम्याटमा सेयर आउने प्रक्रिया"
        },
        body: {
          en: "Once the allotment is completed, you can check whether you won shares through three official ways: inside MeroShare ('My ASBA' → 'Application Report' → click 'Report' next to the company), on the official CDSC website (iporesult.cdsc.com.np) by entering your 16-digit BOID number, or on the Issue Manager's website. Winning the IPO does not mean you can sell it the very next minute. First, the company registers the shares with CDSC and lists them on NEPSE. Once that legal process finishes (usually 1 to 3 weeks after allotment), the allotted kitta will appear inside 'My Portfolio' and 'My Shares' in your MeroShare account.",
          ne: "बाँडफाँट सकिएपछि तपाईंलाई सेयर पर्‍यो कि परेन भनेर तीनवटा आधिकारिक माध्यमबाट हेर्न सकिन्छ: मेरोसेयरको 'My ASBA' भित्र 'Application Report' मा गएर कम्पनीको छेउमा रहेको 'Report' थिचेर; CDSC को आधिकारिक वेबसाइट (iporesult.cdsc.com.np) मा आफ्नो १६ अंकको BOID नम्बर हालेर; वा बिक्री प्रबन्धकको वेबसाइटमा गएर। आईपीओ पर्ने बित्तिकै भोलिपल्टै बेच्न मिल्दैन। पहिले कम्पनीले ती सेयर CDSC मा दर्ता गरी नेप्से (NEPSE) मा सूचीकरण (Listing) गराउँछ। बाँडफाँट भएको सामान्यतया १ देखि ३ हप्ताभित्र यो प्रक्रिया पूरा भएपछि सेयर तपाईंको मेरोसेयरको 'My Shares' र 'My Portfolio' मा जम्मा भएर देखिन्छ।"
        },
        example: {
          en: "If your BOID is 1301060001234567 and the result shows 'Allotted Quantity: 10', wait until those 10 units visibly show up under 'My Shares' in MeroShare. Only after DEMAT credit and NEPSE listing can you place a sell order in your broker TMS account.",
          ne: "यदि तपाईंको BOID नम्बरमा नतिजा हेर्दा 'Allotted Quantity: 10' देखायो भने मेरोसेयरको 'My Shares' मा ती १० कित्ता सेयर नदेखिएसम्म पर्खनुहोस्। डिम्याट खातामा सेयर जम्मा भई नेप्सेमा सूचीकरण भएपछि मात्र ब्रोकरको TMS बाट बिक्री अर्डर राख्न सकिन्छ।"
        }
      },
      {
        title: {
          en: "Listing Day & Secondary Market Trading",
          ne: "सूचीकरणको दिन र दोस्रो बजारमा कारोबार"
        },
        body: {
          en: "When a newly allotted company is officially listed on NEPSE, trading starts on the next market day. For the very first trade in the Special Pre-Open Session (10:30 AM – 10:45 AM), NEPSE sets an opening price range—usually from 1x to 3x of the company's Net Worth per share. Once the first trade executes within that range, the stock enters regular trading hours (11:00 AM – 3:00 PM) with a daily circuit limit of ±10%. At this point, you have two choices: hold the shares as a long-term investor to earn future bonus/cash dividends, or sell them through your broker's TMS (Trade Management System) account to book profits. Remember, if you sell shares, you must transfer them via EDIS in MeroShare within T+1 (the next working day).",
          ne: "नयाँ कम्पनी नेप्सेमा सूचीकृत (Listing) भएपछि त्यसको भोलिपल्टबाट दोस्रो बजारमा कारोबार सुरु हुन्छ। पहिलो दिन बिहान १०:३० देखि १०:४५ सम्म चल्ने 'Special Pre-Open Session' मा नेप्सेले कम्पनीको प्रतिसेयर नेटवर्थ (Net Worth) को १ गुणादेखि ३ गुणासम्मको सुरुवाती मूल्य सीमा (Opening Range) तोकिदिन्छ। उक्त सीमाभित्र पहिलो कारोबार म्याच भएपछि ११:०० बजेदेखि ३:०० बजेसम्म नियमित बजारमा दैनिक ±१०% सर्किट सीमाभित्र किनबेच चल्छ। अब तपाईंसँग दुई विकल्प हुन्छन्: भविष्यमा बोनस र नगद लाभांश खान लामो समय सेयर होल्ड गर्ने, वा आफ्नो ब्रोकरको TMS खाताबाट सेयर बेचेर नाफा बुक गर्ने। सेयर बेचेमा भोलिपल्ट (T+1) भित्र मेरोसेयरमा गई EDIS मार्फत सेयर हस्तान्तरण गर्न अनिवार्य हुन्छ।"
        },
        example: {
          en: "Suppose a company's Net Worth per share is Rs. 110. On listing day, its opening range will be Rs. 110 to Rs. 330. If it opens at Rs. 300 and hits a +10% positive circuit, the price reaches Rs. 330 on Day 1. Many beginners panic and sell too early or buy blindly at the peak—always decide your target price calmly beforehand.",
          ne: "मानौँ कुनै कम्पनीको प्रतिसेयर नेटवर्थ रु. ११० छ भने सूचीकरणको दिन यसको ओपनिङ रेन्ज रु. ११० देखि रु. ३३० सम्म हुन्छ। यदि बिहान रु. ३०० मा पहिलो कारोबार भई +१०% पोजेटिभ सर्किट लाग्यो भने पहिलो दिनमै मूल्य रु. ३३० पुग्छ। धेरै नयाँ लगानीकर्ता हल्लाको पछि लागेर हतारमा बेच्ने वा महँगोमा किन्ने गर्छन्—त्यसैले पहिले नै शान्त भएर आफ्नो लक्ष्य तय गर्नुहोस्।"
        }
      },
      {
        title: {
          en: "Reading Prospectus Before Investing",
          ne: "लगानीअघि विवरणपत्र (Prospectus) बुझ्ने तरिका"
        },
        body: {
          en: "Before any company issues an IPO, it must publish an official document called a Prospectus (विवरणपत्र) or Offer Letter (आह्वानपत्र). Instead of applying blindly just because everyone else is applying, spend 5 minutes checking four critical things in the prospectus: (1) Credit Rating—check the grade given by rating agencies like ICRA Nepal or CARE Ratings (Grade 1 or 2 is strong, Grade 4 or 5 indicates high risk); (2) Use of Proceeds—where will the company spend the collected IPO money (building a new project or paying off old debt)?; (3) Financial Projection—look at current EPS, Net Worth per share, and projected profit for the next 3 years; and (4) Lock-in Period—know when promoter and local shares unlock (usually 3 years after allotment).",
          ne: "कुनै पनि कम्पनीले आईपीओ जारी गर्नुअघि आधिकारिक रूपमा विवरणपत्र (Prospectus) र आह्वानपत्र (Offer Letter) सार्वजनिक गर्छ। अरूले भरेको देखेर आँखा चिम्लेर आवेदन दिनुभन्दा विवरणपत्रमा ४ वटा मुख्य कुरा ५ मिनेट समय दिएर हेर्नुहोस्: (१) क्रेडिट रेटिङ (Credit Rating)—ICRA Nepal वा CARE Ratings ले दिएको ग्रेड हेर्नुहोस् (ग्रेड १ वा २ बलियो मानिन्छ भने ग्रेड ४ वा ५ ले उच्च जोखिम देखाउँछ); (२) पुँजीको उपयोग—आईपीओबाट उठेको पैसा कम्पनीले नयाँ आयोजना बनाउन लगाउँदैछ कि पुरानो ऋण तिर्न?; (३) वित्तीय प्रक्षेपण—हालको प्रतिसेयर आम्दानी (EPS), प्रतिसेयर नेटवर्थ र आगामी ३ वर्षको नाफा अनुमान कस्तो छ?; र (४) लकिङ पिरियड (Lock-in Period)—संस्थापक र स्थानीयको सेयर कहिले खुल्छ (सामान्यतया बाँडफाँट भएको ३ वर्षपछि खुल्छ)।"
        },
        example: {
          en: "Compare two hydropower IPOs: Company A has a Grade 2 rating, Net Worth of Rs. 115, and has already completed 90% of dam construction. Company B has a Grade 5 rating, Net Worth of Rs. 72 (in loss), and high bank loan interest. Reading the prospectus immediately tells you Company A is fundamentally safer to hold long-term.",
          ne: "दुईवटा हाइड्रोपावर आईपीओ तुलना गरौँ: कम्पनी 'क' को रेटिङ ग्रेड २ छ, नेटवर्थ रु. ११५ छ र आयोजनाको ९०% निर्माण पूरा भइसकेको छ। कम्पनी 'ख' को रेटिङ ग्रेड ५ छ, नेटवर्थ रु. ७२ (घाटामा) छ र बैंकको ब्याज भार धेरै छ। विवरणपत्र पढेमा कम्पनी 'क' लामो समय होल्ड गर्न सुरक्षित छ भन्ने कुरा तुरुन्तै थाहा हुन्छ।"
        }
      }
    ]
  },
  {
    id: "nepse-basics",
    num: "02",
    title: { en: "NEPSE Basics & TMS", ne: "नेप्से बेसिक्स र TMS" },
    desc: {
      en: "Understand NEPSE market flow, DEMAT, MeroShare, EDIS, TMS orders, and fees.",
      ne: "नेप्से बजारको चाल, डिम्याट, मेरोसेयर, EDIS, TMS अर्डर र शुल्क प्रणाली बुझ्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "Buy/Sell Order in TMS → Settlement → DEMAT / EDIS → Net Profit",
      ne: "TMS मा अर्डर → राफसाफ → डिम्याट / EDIS → खुद नाफा"
    },
    lessons: [
      {
        title: { en: "How NEPSE Secondary Market Works", ne: "नेप्से दोस्रो बजार कसरी चल्छ?" },
        body: {
          en: "While the primary market (IPO) is where companies sell new shares directly to the public, the secondary market (NEPSE - Nepal Stock Exchange) is where investors buy and sell already-listed shares among themselves. To trade in NEPSE, you cannot buy directly on your own; you must open a trading account with a SEBON-licensed stock broker, which gives you access to TMS (Trade Management System). Regular trading runs Sunday to Thursday from 11:00 AM to 3:00 PM (with a Pre-Open session from 10:30 AM to 10:45 AM). Prices move purely based on supply and demand: when buyers outnumber sellers at a given price, the stock rises; when sellers rush to exit, the price drops.",
          ne: "प्राथमिक बजार (IPO) मा कम्पनीले सिधै सर्वसाधारणलाई नयाँ सेयर बेच्छ भने दोस्रो बजार (NEPSE - नेपाल स्टक एक्सचेन्ज) मा पहिले नै सूचीकृत भइसकेका सेयरहरू लगानीकर्ताबीच आपसमा किनबेच हुन्छन्। नेप्सेमा कारोबार गर्न आफैँ सिधै मिल्दैन; यसका लागि धितोपत्र बोर्ड (SEBON) बाट लाइसेन्सप्राप्त ब्रोकरकहाँ कारोबार खाता खोलेर TMS (Trade Management System) लिनुपर्छ। नियमित कारोबार आइतबारदेखि बिहीबारसम्म बिहान ११:०० बजेदेखि दिउँसो ३:०० बजेसम्म चल्छ (बिहान १०:३० देखि १०:४५ सम्म Pre-Open सेसन हुन्छ)। यहाँ मूल्य पूर्ण रूपमा माग (Demand) र आपूर्ति (Supply) का आधारमा चल्छ: किन्नेको चाप बढे मूल्य माथि जान्छ भने बेच्नेको चाप बढे मूल्य तल झर्छ।"
        },
        example: {
          en: "Suppose NABIL Bank is trading at Rs. 520. If positive quarterly profit news comes out, 500 buyers place orders at Rs. 522–525 while only 100 sellers are available—the price quickly climbs upward. Conversely, if big investors start selling 50,000 kitta while buyers are few, the price drops to Rs. 510.",
          ne: "मानौँ नबिल बैंकको सेयर रु. ५२० मा कारोबार भइरहेको छ। यदि राम्रो त्रैमासिक नाफाको खबर आयो र बेच्ने १०० कित्ता मात्र हुँदा ५०० कित्ता किन्ने अर्डर आयो भने मूल्य तुरुन्तै बढेर रु. ५२२-५२५ पुग्छ। उल्टो, किन्ने कम हुँदा ठूला लगानीकर्ताले ५०,००० कित्ता बेच्न थाले भने मूल्य घटेर रु. ५१० मा झर्छ।"
        }
      },
      {
        title: { en: "TMS Orders, Limit Price & EDIS", ne: "TMS अर्डर, लिमिट मूल्य र EDIS" },
        body: {
          en: "Inside TMS ('Order Management' → 'Buy/Sell'), you place trades using specific order types. The most common is a 'Limit Order', where you enter the exact company symbol, quantity (kitta), and the maximum price you are willing to pay (for Buy) or minimum price you accept (for Sell). To place a buy order, you must first load collateral (cash) into TMS via ConnectIPS, eSewa, Khalti, or bank transfer. When you sell shares, your responsibility is not over after the order matches! Under NEPSE's T+2 settlement cycle, you must log in to MeroShare ('My EDIS' → 'Transfer Shares') by the next working day (T+1) to electronically authorize transferring those shares from your DEMAT to the buyer. Failing to do EDIS on time attracts a heavy 20% close-out penalty.",
          ne: "TMS भित्र ('Order Management' → 'Buy/Sell') गएर अर्डर राख्दा सबैभन्दा सुरक्षित र प्रचलित तरिका 'Limit Order' हो। यसमा तपाईंले कम्पनीको संकेत (Symbol), कित्ता संख्या र आफूले किन्न चाहेको अधिकतम मूल्य (Buy गर्दा) वा बेच्न चाहेको न्यूनतम मूल्य (Sell गर्दा) तोक्न सक्नुहुन्छ। सेयर किन्नको लागि पहिले ConnectIPS, eSewa, Khalti वा बैंकबाट TMS मा कोल्याटरल (Collateral) रकम लोड गर्नुपर्छ। त्यस्तै, सेयर बेचिसकेपछि अर्डर म्याच हुँदैमा काम सकिँदैन! नेप्सेको T+2 राफसाफ नियमअनुसार सेयर बेचेको भोलिपल्ट (T+1 भित्र) मेरोसेयरको 'My EDIS' → 'Transfer Shares' मा गएर आफ्नो डिम्याटबाट सेयर हस्तान्तरण (EDIS) गर्नुपर्छ। समयमै EDIS नगरेमा बिक्री रकमको २०% भारी जरिवाना (Close-out penalty) लाग्छ।"
        },
        example: {
          en: "Suppose SHIVM is fluctuating between Rs. 545 and Rs. 555. Instead of buying blindly at Rs. 555, you place a Limit Buy order for 50 kitta at Rs. 546—your order only executes if the price comes down to Rs. 546 or lower. Later, if you sell those 50 kitta on Sunday, you must complete EDIS in MeroShare before Monday evening so you receive your cash on Tuesday without any 20% fine.",
          ne: "मानौँ SHIVM को मूल्य रु. ५४५ देखि रु. ५५५ को बीचमा चलिरहेको छ। हतारमा रु. ५५५ मा किन्नुको सट्टा तपाईंले रु. ५४६ मा ५० कित्ताको Limit Buy अर्डर राख्नुभयो भने मूल्य रु. ५४६ वा सोभन्दा तल झरे मात्र सेयर किनिन्छ। पछि आइतबार ती ५० कित्ता बेच्नुभयो भने सोमबार बेलुकाभित्र मेरोसेयरमा EDIS पूरा गर्नुपर्छ, जसले गर्दा मंगलबार २०% जरिवानाबिना नै बैंक खातामा पैसा आउँछ।"
        }
      },
      {
        title: { en: "Broker Commission, Fees & Capital Gains Tax", ne: "ब्रोकर कमिसन, शुल्क र पुँजीगत लाभकर" },
        body: {
          en: "Every buy and sell transaction in NEPSE includes mandatory charges that affect your actual breakeven price. Both buyers and sellers pay: (1) Broker Commission—tiered between 0.24% to 0.36% depending on the total transaction amount (plus a minimum Rs. 10 for tiny trades); (2) SEBON Fee—0.015% of the transaction amount; and (3) DP Charge—a flat Rs. 25 per company per day for DEMAT transfer. In addition, when you sell shares at a net profit, the government deducts Capital Gains Tax (CGT) directly from your payout: 7.5% tax for individual short-term trades (held less than 365 days) and 5% tax for individual long-term investments (held more than 365 days).",
          ne: "नेप्सेमा हरेक पटक सेयर किन्दा र बेच्दा केही अनिवार्य शुल्कहरू लाग्छन्, जसले तपाईंको वास्तविक लागत (Breakeven price) निर्धारण गर्छ। किन्ने र बेच्ने दुवै पक्षले तिर्नुपर्ने शुल्कहरू हुन्: (१) ब्रोकर कमिसन—कारोबार रकम अनुसार ०.२४% देखि ०.३६% सम्म (र साना कारोबारमा न्यूनतम रु. १०); (२) धितोपत्र बोर्ड (SEBON) शुल्क—कारोबार रकमको ०.०१५%; र (३) DP शुल्क—प्रतिकम्पनी प्रतिदिन रु. २५। यसका अतिरिक्त, नाफामा सेयर बेच्दा सरकारले पुँजीगत लाभकर (Capital Gains Tax - CGT) काट्छ: व्यक्तिगत लगानीकर्ताले ३६५ दिनभन्दा कम समय होल्ड गरेर बेचेमा नाफाको ७.५% कर लाग्छ भने ३६५ दिनभन्दा बढी होल्ड गरेर बेचेमा ५% मात्र कर लाग्छ।"
        },
        example: {
          en: "If you buy 100 kitta at Rs. 500 (Rs. 50,000), after adding ~0.38% fees + Rs. 25 DP fee, your actual WACC becomes ~Rs. 502.15 per share. If you sell at Rs. 502, you actually make a small loss after selling fees! If you sell at Rs. 600 within 2 months, selling fees are deducted first, and then 7.5% CGT is deducted from your net profit before the broker sends the money to your bank.",
          ne: "यदि तपाईंले रु. ५०० का दरले १०० कित्ता (रु. ५०,०००) सेयर किन्नुभयो भने करिब ०.३८% शुल्क र रु. २५ DP शुल्क जोडिँदा तपाईंको वास्तविक लागत (WACC) प्रतिसेयर करिब रु. ५०२.१५ पर्न जान्छ। यदि रु. ५०२ मै बेच्नुभयो भने बिक्री शुल्क कटाउँदा उल्टै सानो घाटा हुन्छ! यदि २ महिनाभित्र रु. ६०० मा बेच्नुभयो भने पहिले बिक्री शुल्क घट्छ, अनि बाँकी खुद नाफाबाट ७.५% पुँजीगत लाभकर कटाएर ब्रोकरले तपाईंको बैंकमा पैसा पठाइदिन्छ।"
        }
      },
      {
        title: { en: "Circuit Limits & Volatility", ne: "सर्किट सीमा र मूल्य उतारचढाव" },
        body: {
          en: "To protect investors from extreme panic or manipulation in a single day, NEPSE enforces two types of circuit breakers. First, Individual Stock Circuit Limit: any listed company's share price can rise or fall by a maximum of 10% from its previous closing price in one day (and max ±2% per order during Pre-Open). Once a stock hits +10% (Positive Circuit), no orders can be placed above that price; if it hits -10% (Negative Circuit), no orders can be placed below it. Second, NEPSE Index Circuit Breaker: if the overall NEPSE index rises or falls by 4% within the first hour, trading halts for 20 minutes; a 5% move within two hours halts the market for 40 minutes; and a 6% move halts trading for the entire day.",
          ne: "एकै दिनमा हुने अत्यधिक अस्वाभाविक उछाल वा प्यानिक गिरावटबाट लगानीकर्तालाई जोगाउन नेप्सेले दुई प्रकारका सर्किट नियम लागू गरेको छ। पहिलो, व्यक्तिगत कम्पनीको सर्किट सीमा: कुनै पनि सूचीकृत कम्पनीको मूल्य अघिल्लो दिनको क्लोजिङ मूल्यभन्दा एकै दिनमा अधिकतम +१०% सम्म मात्र बढ्न वा -१०% सम्म मात्र घट्न सक्छ (Pre-Open सेसनमा अधिकतम ±२%)। +१०% (पोजेटिभ सर्किट) लागेपछि त्योभन्दा माथि अर्डर राख्न मिल्दैन र -१०% (नेगेटिभ सर्किट) लागेपछि त्योभन्दा तल अर्डर मिल्दैन। दोस्रो, समग्र नेप्से परिसूचक (Index) सर्किट: कारोबार सुरु भएको पहिलो घण्टामा नेप्से ४% ले घटे वा बढे २० मिनेट, दुई घण्टाभित्र ५% ले घटे वा बढे ४० मिनेट र समग्रमा ६% ले घटे वा बढे दिनभरिकै लागि कारोबार स्थगित हुन्छ।"
        },
        example: {
          en: "Suppose a stock closed at Rs. 400 yesterday. Today, its upper circuit ceiling is Rs. 440 (+10%) and its lower circuit floor is Rs. 360 (-10%). If huge positive news hits and 2,00,000 shares are queued on the buy side at Rs. 440 with zero sellers, the stock is locked in a positive circuit. Beginners should avoid placing reckless market-chasing orders without checking if liquidity will trap them later.",
          ne: "मानौँ हिजो कुनै सेयर रु. ४०० मा बन्द (Close) भएको थियो। आज यसको माथिल्लो सर्किट सीमा रु. ४४० (+१०%) र तल्लो सर्किट सीमा रु. ३६० (-१०%) हुन्छ। यदि राम्रो खबर आएर रु. ४४० मा २,००,००० कित्ता किन्ने अर्डर लाइनमा बस्यो तर बेच्ने कोही भएन भने पोजेटिभ सर्किट लक हुन्छ। भोलिपल्ट बेच्न नपाएर फसिने जोखिम हुने भएकाले नयाँ लगानीकर्ताले सर्किटको पछि अन्धाधुन्ध दौडिनु हुँदैन।"
        }
      },
      {
        title: { en: "Staying Safe From Social Media Tips", ne: "सामाजिक सञ्जालका हल्लाबाट सुरक्षित रहने तरिका" },
        body: {
          en: "In the Nepali stock market, Facebook groups, Viber/Telegram channels, Clubhouses, and TikTok videos are flooded with 'inside news', 'cornering rumors', and 'sure-shot targets'. Understand how this trap works: operators or early buyers accumulate shares quietly at low prices, then spread bullish rumors on social media so retail beginners rush in to buy—allowing those early players to dump their shares onto you at the top. Never invest your hard-earned money based on someone else's screenshot or tip. Before buying any stock, always verify official notices on NEPSE's website, check the company's quarterly financial report, inspect the chart structure, and decide how much loss you can afford if the trade goes wrong.",
          ne: "नेपाली सेयर बजारमा फेसबुक ग्रुप, भाइबर/टेलिग्राम च्यानल र टिकटकतिर 'भित्री सूचना', 'कर्नरिङ हुँदैछ' वा 'टार्गेट यति पुग्छ' भन्ने हल्लाहरू निकै फैलिन्छन्। यो जालो कसरी चल्छ बुझ्नुहोस्: ठूला खेलाडी वा चलाख समूहले सस्तो मूल्यमा पहिले नै सेयर जम्मा गरिसकेका हुन्छन्, अनि सामाजिक सञ्जालमा हल्ला फैलाएर सोझा साना लगानीकर्तालाई महँगोमा किन्न उक्साउँछन् र माथिल्लो मूल्यमा आफ्नो सेयर भिडाएर बाहिरिन्छन्। कसैको स्क्रिनसट वा टिप्सको भरमा आफ्नो मिहिनेतको कमाइ नलगाउनुहोस्। कुनै पनि सेयर किन्नुअघि नेप्सेको आधिकारिक वेबसाइटमा सूचना जाँच्नुहोस्, त्रैमासिक वित्तीय विवरण र चार्ट संरचना हेर्नुहोस्, र गलत भएमा कति घाटा सहन सकिन्छ भन्ने योजना बनाउनुहोस्।"
        },
        example: {
          en: "Suppose a low-cap finance stock already jumped from Rs. 350 to Rs. 680 in two weeks, and suddenly TikTok videos claim 'It is going to Rs. 1,200!'. If you buy at Rs. 680 without checking that the company is actually in loss, early buyers may dump shares the very next day, leaving you stuck at -30% loss. Always ask: 'Why is this person telling me to buy for free?'",
          ne: "मानौँ एउटा सानो पुँजी भएको फाइनान्स कम्पनीको सेयर दुई हप्तामै रु. ३५० बाट बढेर रु. ६८० पुगिसक्यो, अनि एक्कासि टिकटक र ग्रुपतिर 'अब रु. १२०० पुग्छ!' भन्ने हल्ला चल्यो। कम्पनी घाटामा छ कि नाफामा छ भन्ने नहेरी रु. ६८० मा किन्नुभयो भने पहिले किनेकाहरूले भोलिपल्टै सेयर बेचिदिन्छन् र तपाईं ३०% घाटामा फस्न सक्नुहुन्छ। सधैँ सोच्नुहोस्: 'कसैले मलाई सित्तैमा नाफा कमाउने टिप्स किन दिँदैछ?'"
        }
      }
    ]
  },
  {
    id: "fundamental-analysis",
    num: "03",
    title: { en: "Fundamental Analysis", ne: "फन्डामेन्टल एनालाइसिस" },
    desc: {
      en: "Analyze earnings, EPS, P/E ratio, reserves, debt, and bonus/cash dividends.",
      ne: "कम्पनीको आम्दानी, EPS, P/E अनुपात, जगेडा कोष, ऋण र बोनस/नगद लाभांश बुझ्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "Business Revenue & Profit → EPS & P/E → Balance Sheet & Dividends",
      ne: "व्यवसायको आम्दानी र नाफा → EPS र P/E → वासलात र लाभांश"
    },
    lessons: [
      {
        title: { en: "Understanding the Business Behind the Ticker", ne: "सेयर संकेत पछाडिको व्यवसाय बुझ्ने तरिका" },
        body: {
          en: "Many beginners treat stock symbols like NICA, NTC, or CHCL as mere lottery numbers moving up and down on a screen. In reality, buying a share means becoming a legal part-owner of a real business. Fundamental analysis starts with understanding how that business actually makes money, who its customers are, and what drives its sector. In NEPSE, every sector works differently: Commercial Banks earn primarily from the interest spread between deposits and loans (watch their NPL or Non-Performing Loan ratio); Hydropower companies depend on river water flow, PPA (Power Purchase Agreement) rates, and debt repayment; Insurance companies rely on premium collection and investment returns; and Manufacturing companies depend on product demand and raw material costs.",
          ne: "धेरै नयाँ लगानीकर्ताले NICA, NTC वा CHCL जस्ता सेयर संकेत (Ticker) लाई स्क्रिनमा तलमाथि गर्ने अंक मात्र ठान्छन्। तर वास्तविकतामा सेयर किन्नु भनेको एउटा वास्तविक व्यवसायको कानुनी हिस्सेदार (मालिक) बन्नु हो। फन्डामेन्टल एनालाइसिसको सुरुवात त्यो व्यवसायले कसरी पैसा कमाउँछ, ग्राहक को हुन् र त्यो क्षेत्रको अवस्था कस्तो छ भन्ने बुझाइबाट हुन्छ। नेप्सेमा हरेक क्षेत्रको कमाइ फरक हुन्छ: वाणिज्य बैंकले निक्षेप र कर्जाको ब्याज अन्तर (Spread) बाट कमाउँछन् (यहाँ खराब कर्जा अर्थात् NPL हेर्नुपर्छ); जलविद्युत कम्पनी नदीको पानी बहाव, PPA दर र ऋण तिर्ने क्षमतामा निर्भर हुन्छन्; बीमा कम्पनी प्रिमियम संकलनमा र उत्पादनमूलक कम्पनी सामान बिक्रीमा निर्भर हुन्छन्।"
        },
        example: {
          en: "Suppose you want to invest in a Commercial Bank. Checking its quarterly report shows its business grew by 12%, but its Non-Performing Loan (NPL) jumped from 1.5% to 4.8%. Because bad loans force banks to set aside money as provisioning, its net profit will drop. Understanding the business model immediately warns you before buying.",
          ne: "मानौँ तपाईं कुनै वाणिज्य बैंकमा लगानी गर्न चाहनुहुन्छ। त्रैमासिक रिपोर्ट हेर्दा बैंकको व्यवसाय १२% बढेको देखियो, तर खराब कर्जा (NPL) १.५% बाट बढेर ४.८% पुगेको रहेछ। खराब कर्जा बढ्दा बैंकले नाफाबाट ठूलो रकम जोखिम कोष (Provisioning) मा छुट्याउनुपर्छ, जसले खुद नाफा घटाउँछ। व्यवसायको प्रकृति बुझ्दा किन्नुअघि नै यो जोखिम थाहा हुन्छ।"
        }
      },
      {
        title: { en: "EPS & Quarterly Earnings Quality", ne: "EPS र त्रैमासिक आम्दानीको गुणस्तर" },
        body: {
          en: "Earnings Per Share (EPS - प्रतिसेयर आम्दानी) is one of the most important numbers in a financial report. It is calculated by dividing the company's total Net Profit by its total number of listed shares. A higher and steadily growing EPS means the company is generating more profit for every single share you own. However, smart investors always check 'earnings quality': did the profit come from regular core business operations (like selling electricity or interest income), or did it jump temporarily because the company sold a piece of land or shares of another company? Core operational profit is sustainable year after year, whereas one-off gains may not repeat next quarter.",
          ne: "प्रतिसेयर आम्दानी (EPS - Earnings Per Share) वित्तीय विवरणको सबैभन्दा महत्त्वपूर्ण सूचक हो। कम्पनीको कुल खुद नाफा (Net Profit) लाई कुल सेयर संख्याले भाग गरेर EPS निकालिन्छ। उच्च र निरन्तर बढ्दो EPS ले कम्पनीले तपाईंको प्रत्येक सेयर बराबर राम्रो नाफा कमाइरहेको छ भन्ने देखाउँछ। तर चतुर लगानीकर्ताले सधैँ 'आम्दानीको गुणस्तर' जाँच्छन्: नाफा नियमित मुख्य व्यवसाय (जस्तै बिजुली बिक्री वा ब्याज आम्दानी) बाट आएको हो कि जग्गा वा अरू कम्पनीको सेयर बेचेर एकपटक मात्र आएको हो? नियमित व्यवसायबाट आउने नाफा दिगो हुन्छ भने एकपटकको आम्दानी अर्को त्रैमासमा नदोहोरिन सक्छ।"
        },
        example: {
          en: "Suppose Company X has 1 crore shares and earns Rs. 25 crore in net profit—its EPS is Rs. 25. Last year its EPS was Rs. 18, and the year before it was Rs. 14. This steady upward trend (14 → 18 → 25) from core sales shows a healthy, growing business worth tracking.",
          ne: "मानौँ कम्पनी 'X' को १ करोड कित्ता सेयर छ र यसले रु. २५ करोड खुद नाफा कमायो भने यसको EPS रु. २५ हुन्छ। गत वर्ष यसको EPS रु. १८ थियो र अघिल्लो वर्ष रु. १४ थियो। मुख्य व्यवसायबाटै यसरी लगातार बढेको EPS (१४ → १८ → २५) ले कम्पनी स्वस्थ र प्रगतिशील छ भन्ने प्रमाणित गर्छ।"
        }
      },
      {
        title: { en: "P/E Ratio in Context", ne: "सन्दर्भसहित P/E अनुपात बुझ्ने तरिका" },
        body: {
          en: "The Price-to-Earnings (P/E) Ratio tells you how expensive or cheap a stock is relative to its profit. It is calculated by dividing the current Market Price per Share by the annualized EPS (P/E = Share Price ÷ EPS). Simply put, a P/E of 15 means investors are willing to pay Rs. 15 for every Rs. 1 of annual profit the company earns. Never judge a P/E ratio in isolation—always compare it with other companies in the exact same sector! In NEPSE, Commercial Banks generally trade at lower P/E ratios (e.g., 12–20), while Microfinance, Life Insurance, or high-growth Hydropower companies often trade at higher P/E ratios (e.g., 25–45). Also watch out for negative P/E, which means the company is currently in net loss.",
          ne: "P/E अनुपात (Price-to-Earnings Ratio) ले कम्पनीको नाफाको तुलनामा सेयर मूल्य सस्तो छ कि महँगो छ भन्ने देखाउँछ। हालको बजार मूल्यलाई वार्षिक EPS ले भाग गरेर P/E निकालिन्छ (P/E = सेयर मूल्य ÷ EPS)। सरल भाषामा, P/E १५ हुनुको अर्थ कम्पनीले कमाउने प्रति रु. १ नाफाका लागि लगानीकर्ता रु. १५ तिर्न तयार छन् भन्ने हो। P/E लाई कहिल्यै एक्लै नहेर्नुहोस्—सधैँ उही क्षेत्रका अरू कम्पनीसँग दाँजेर हेर्नुहोस्! नेप्सेमा वाणिज्य बैंकको P/E प्रायः कम (१२–२० को हाराहारी) हुन्छ भने लघुवित्त, जीवन बीमा वा उच्च वृद्धिदर भएका जलविद्युतको P/E अलि बढी (२५–४५) हुन सक्छ। यदि P/E ऋणात्मक (Negative) छ भने कम्पनी घाटामा छ भन्ने बुझ्नुपर्छ।"
        },
        example: {
          en: "Bank A trades at Rs. 400 with an EPS of Rs. 25, so its P/E is 16 (400 ÷ 25). Bank B trades at Rs. 360 with an EPS of Rs. 12, so its P/E is 30 (360 ÷ 12). Even though Bank B's share price looks cheaper (Rs. 360 vs Rs. 400), Bank A is actually much better valued because it earns more than double the profit per share.",
          ne: "बैंक 'क' को सेयर मूल्य रु. ४०० छ र EPS रु. २५ छ भने यसको P/E १६ (४०० ÷ २५) हुन्छ। बैंक 'ख' को सेयर मूल्य रु. ३६० छ तर EPS रु. १२ मात्र छ भने यसको P/E ३० (३६० ÷ १२) हुन्छ। हेर्दा बैंक 'ख' को मूल्य सस्तो (रु. ३६०) देखिए पनि वास्तविक मूल्याङ्कनमा बैंक 'क' धेरै सस्तो र बलियो छ किनकि यसले प्रतिसेयर दोब्बरभन्दा बढी नाफा कमाइरहेको छ।"
        }
      },
      {
        title: { en: "Reserves, Debt & Financial Cushion", ne: "जगेडा कोष, ऋण र वित्तीय सुरक्षा" },
        body: {
          en: "Profit alone does not tell the whole story; you must also inspect the Balance Sheet—specifically Reserves & Surplus (जगेडा कोष) and Long-Term Debt (दीर्घकालीन ऋण). Reserves are the accumulated profits the company has saved over the years instead of spending everything. A large reserve fund increases the company's Net Worth per share, protects it during economic downturns, and gives it the capacity to distribute generous bonus shares in the future. On the other hand, check how much debt the company carries. If a company has massive bank loans and interest rates rise, a huge portion of its operating profit goes straight into paying bank interest, leaving very little net profit for shareholders.",
          ne: "नाफा मात्र हेरेर कम्पनीको पूरा अवस्था थाहा हुँदैन; यसका लागि वासलात (Balance Sheet) मा रहेको जगेडा कोष (Reserves & Surplus) र दीर्घकालीन ऋण (Debt) पनि जाँच्नुपर्छ। जगेडा कोष भनेको कम्पनीले विगतका वर्षहरूमा कमाएर खर्च नगरी बचाएर राखेको सञ्चित नाफा हो। ठूलो जगेडा कोष हुँदा प्रतिसेयर नेटवर्थ बलियो हुन्छ, आर्थिक मन्दीमा कम्पनी टिक्न सक्छ र भविष्यमा राम्रो बोनस सेयर दिने क्षमता बढ्छ। अर्कोतर्फ, कम्पनीको ऋण कति छ हेर्नुहोस्। यदि कम्पनीमा अत्यधिक बैंक ऋण छ भने कमाएको सञ्चालन नाफाको ठूलो हिस्सा बैंकको ब्याज तिर्दैमा सकिन्छ, जसले गर्दा सेयरधनीका लागि खुद नाफा निकै कम बच्छ।"
        },
        example: {
          en: "Suppose a hydropower company has a paid-up capital of Rs. 100 crore and a Reserve fund of Rs. 80 crore—its Net Worth per share is Rs. 180, showing strong financial health and bonus capacity. Conversely, if a company has Rs. 100 crore capital, negative reserves of -Rs. 30 crore (Net Worth Rs. 70), and heavy unpaid loan interest, it cannot declare dividends until it first covers all past losses.",
          ne: "मानौँ एउटा जलविद्युत कम्पनीको चुक्ता पुँजी रु. १०० करोड छ र जगेडा कोषमा रु. ८० करोड जम्मा छ भने यसको प्रतिसेयर नेटवर्थ रु. १८० हुन्छ, जसले बलियो वित्तीय अवस्था र बोनस दिन सक्ने क्षमता देखाउँछ। उल्टो, चुक्ता पुँजी रु. १०० करोड तर जगेडा कोष -रु. ३० करोड (नेटवर्थ रु. ७०) र भारी ऋण ब्याज छ भने पुरानो घाटा पूर्ति नभएसम्म कम्पनीले लाभांश दिन सक्दैन।"
        }
      },
      {
        title: { en: "Bonus Shares, Cash Dividend & WACC", ne: "बोनस सेयर, नगद लाभांश र WACC" },
        body: {
          en: "When a profitable company rewards its shareholders at the end of the fiscal year, it announces dividends—usually in two forms: Bonus Shares (बोनस सेयर) and Cash Dividend (नगद लाभांश). Bonus shares give you extra kitta of the same company for free, increasing your total share count, while cash dividend deposits money directly into your bank account (after a 5% dividend tax). Important rule: on the 'Book Closure Date', NEPSE automatically adjusts the share price downward in proportion to the bonus percentage. Also, whenever you receive bonus shares, you must update your WACC (Weighted Average Cost of Capital) inside MeroShare ('My Purchase Source'), because bonus shares have a base cost of Rs. 100 per share, which lowers your average buying cost.",
          ne: "नाफामा रहेको कम्पनीले आर्थिक वर्षको अन्त्यमा सेयरधनीलाई प्रतिफल स्वरूप लाभांश (Dividend) घोषणा गर्छ, जुन मुख्यतः दुई प्रकारको हुन्छ: बोनस सेयर (Bonus Share) र नगद लाभांश (Cash Dividend)। बोनस सेयरले तपाईंको डिम्याट खातामा सोही कम्पनीको थप कित्ता सेयर सित्तैमा थपिदिन्छ भने नगद लाभांशमा ५% लाभांश कर कटाएर सिधै बैंक खातामा पैसा आउँछ। महत्त्वपूर्ण नियम: 'बुक क्लोज' (Book Closure) को दिन नेप्सेले बोनस प्रतिशतको अनुपातमा सेयर मूल्य स्वतः समायोजन (Price Adjustment) गरेर घटाउँछ। साथै, बोनस सेयर प्राप्त भएपछि मेरोसेयरको 'My Purchase Source' मा गएर आफ्नो WACC (औसत लागत) अद्यावधिक गर्नुपर्छ, किनकि बोनस सेयरको लागत रु. १०० गणना हुँदा तपाईंको औसत खरिद मूल्य घट्छ।"
        },
        example: {
          en: "Suppose you bought 100 kitta at Rs. 500 (total cost Rs. 50,000), and the company gives a 20% bonus share (20 extra kitta). Now you own 120 kitta total! Since the 20 bonus kitta are valued at Rs. 100 face value (Rs. 2,000), your new total cost is Rs. 52,000 across 120 kitta, lowering your WACC per share from Rs. 500 down to Rs. 433.33.",
          ne: "मानौँ तपाईंले रु. ५०० का दरले १०० कित्ता सेयर (कुल लागत रु. ५०,०००) किन्नुभएको थियो, र कम्पनीले २०% बोनस सेयर (थप २० कित्ता) दियो। अब तपाईंसँग कुल १२० कित्ता सेयर हुन्छ! बोनस २० कित्ताको अंकित मूल्य रु. १०० का दरले रु. २,००० जोडिँदा कुल लागत रु. ५२,००० हुन्छ र १२० कित्ताले भाग गर्दा तपाईंको प्रतिसेयर औसत लागत (WACC) रु. ५०० बाट घटेर रु. ४३३.३३ मा झर्छ।"
        }
      }
    ]
  },
  {
    id: "technical-analysis",
    num: "04",
    title: { en: "Technical Analysis", ne: "टेक्निकल एनालाइसिस" },
    desc: {
      en: "Read trend structure, volume, moving averages, and RSI with clear trade planning.",
      ne: "स्पष्ट योजनाका साथ ट्रेन्ड संरचना, भोल्युम, मुभिङ एभरेज र RSI बुझ्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "Higher Highs & Higher Lows + Volume Confirmation + Clear Stop-Loss",
      ne: "माथिल्ला उच्च र तल्ला उच्च + भोल्युम पुष्टीकरण + स्पष्ट स्टप-लस"
    },
    lessons: [
      {
        title: { en: "Trend Structure: HH/HL vs LH/LL", ne: "ट्रेन्ड संरचना: HH/HL र LH/LL" },
        visualDiagram: `UPTREND (HH / HL)                 DOWNTREND (LH / LL)
          HH (2740)                  High (2740)
             /\\                          \\
   HH (2650)/  \\                          \\   LH (2660)
      /\\   /    \\                          \\    /\\
     /  \\ /      \\                          \\  /  \\
    /    HL       \\                          \\/    \\   LH (2570)
   /   (2580)      \\                     LL (2600)  \\    /\\
Start               \\                                \\  /  \\
(2500)               ...                              \\/    \\
                                                  LL (2510)  LL (2450)`,
        body: {
          en: "Stock prices never move in a straight vertical line; they move in zig-zag waves. Reading 'Trend Structure' means observing the peaks (Highs) and valleys (Lows) of those waves to see whether buyers or sellers are in control:\n\nUPTREND (HH / HL)                 DOWNTREND (LH / LL)\n          HH (2740)                  High (2740)\n             /\\                          \\\n   HH (2650)/  \\                          \\   LH (2660)\n      /\\   /    \\                          \\    /\\\n     /  \\ /      \\                          \\  /  \\\n    /    HL       \\                          \\/    \\   LH (2570)\n   /   (2580)      \\                     LL (2600)  \\    /\\\nStart               \\                                \\  /  \\\n(2500)               ...                              \\/    \\\n                                                  LL (2510)  LL (2450)\n\n• Uptrend (HH / HL): When each new rally reaches a higher peak than the previous one (Higher High - HH) and each pullback stops at a higher bottom than the previous dip (Higher Low - HL), the market is in a confirmed uptrend.\n• Downtrend (LH / LL): When each bounce fails to reach the previous peak (Lower High - LH) and each drop breaks below the previous bottom (Lower Low - LL), sellers are dominating.\n• Sideways / Range: When highs and lows stay roughly equal horizontally, the market is consolidating before its next big move.",
          ne: "सेयरको मूल्य कहिल्यै सिधा रेखामा माथि वा तल जाँदैन; यो छाल (Wave) जस्तै तलमाथि हुँदै चल्छ। 'ट्रेन्ड संरचना' (Trend Structure) बुझ्नु भनेको ती छालका चुचुरा (Highs) र पिँध (Lows) हेरेर बजारमा किन्नेको नियन्त्रण छ कि बेच्नेको भन्ने पत्ता लगाउनु हो:\n\nUPTREND (HH / HL)                 DOWNTREND (LH / LL)\n          HH (2740)                  High (2740)\n             /\\                          \\\n   HH (2650)/  \\                          \\   LH (2660)\n      /\\   /    \\                          \\    /\\\n     /  \\ /      \\                          \\  /  \\\n    /    HL       \\                          \\/    \\   LH (2570)\n   /   (2580)      \\                     LL (2600)  \\    /\\\nStart               \\                                \\  /  \\\n(2500)               ...                              \\/    \\\n                                                  LL (2510)  LL (2450)\n\n• अपट्रेन्ड (Uptrend - HH / HL): जब मूल्यको हरेक नयाँ उछाल अघिल्लो चुचुरोभन्दा माथि पुग्छ (Higher High - HH) र घट्दा पनि अघिल्लो पिँधभन्दा माथि नै अडिन्छ (Higher Low - HL), तब बजार बलियो अपट्रेन्डमा छ भन्ने बुझिन्छ।\n• डाउनट्रेन्ड (Downtrend - LH / LL): जब मूल्य बढ्दा अघिल्लो चुचुरोसम्म पुग्न सक्दैन (Lower High - LH) र घट्दा अघिल्लो पिँधलाई पनि तोडेर अझ तल झर्छ (Lower Low - LL), तब बजार डाउनट्रेन्डमा हुन्छ।\n• साइडवेज (Sideways): जब चुचुरा र पिँध एउटै तेर्सो दायराभित्र सीमित रहन्छन्, बजारले अर्को ठूलो चालको तयारी गरिरहेको हुन्छ।"
        },
        example: {
          en: "Imagine NEPSE climbs from 2,500 to 2,650 (High), pulls back to 2,580 (Higher Low—staying well above 2,500), and then rallies to 2,740 (Higher High—breaking above 2,650). This HH/HL staircase confirms an uptrend. However, if it later fails at 2,700 (Lower High) and breaks below 2,580 (Lower Low), the uptrend structure has broken down.",
          ne: "कल्पना गर्नुहोस् नेप्से २,५०० बाट बढेर २,६५० (High) पुग्यो, त्यसपछि घटेर २,५८० मा अडियो (Higher Low — जुन २,५०० भन्दा माथि नै छ), र फेरि बढेर २,७४० (Higher High — जुन २,६५० भन्दा माथि छ) पुग्यो। यो भर्याङ जस्तो संरचनाले अपट्रेन्ड पुष्टि गर्छ। तर पछि २,७०० बाटै फर्किएर (Lower High) २,५८० भन्दा तल झर्‍यो (Lower Low) भने अपट्रेन्ड भत्किएको संकेत मिल्छ।"
        }
      },
      {
        title: { en: "Volume: Measuring Conviction", ne: "भोल्युम: सहभागिता र बल जाँच्ने तरिका" },
        visualDiagram: `PRICE:   ---[Resistance Rs. 400]---  /‾‾‾ (Breakout!)
               /\\      /\\           /
              /  \\    /  \\         /
             /    \\  /    \\       /
                   \\/      \\_____/

VOLUME:     |      |               |||  <-- High Volume Surge!
           |||    ||      |       |||||
          |||||  ||||    ||      |||||||`,
        body: {
          en: "If price shows you *where* the market is moving, Volume shows you *how much real money and conviction* is behind that move. Volume measures the total number of shares (or total turnover amount) traded during a specific time period.\n\nPRICE:   ---[Resistance Rs. 400]---  /‾‾‾ (Breakout!)\n               /\\      /\\           /\n              /  \\    /  \\         /\n             /    \\  /    \\       /\n                   \\/      \\_____/\n\nVOLUME:     |      |               |||  <-- High Volume Surge!\n           |||    ||      |       |||||\n          |||||  ||||    ||      |||||||\n\n• Strong Breakout: A price breakout accompanied by high, expanding volume means big institutions and broad market participants are actively buying—making the move reliable.\n• Weak Rally: If a stock rises slowly on very low, shrinking volume, it lacks strong buyer participation and can easily reverse.\n• Healthy Pullback: During a dip in an uptrend, volume should shrink (showing sellers are weak), and then spike again when buyers push the price back up.",
          ne: "मूल्य (Price) ले बजार *कता* गइरहेको छ देखाउँछ भने भोल्युम (Volume) ले त्यो चालको पछाडि *कति वास्तविक पैसा र बल* छ भन्ने प्रमाणित गर्छ। भोल्युमले निश्चित समयमा कारोबार भएको कुल सेयर संख्या (वा कुल कारोबार रकम) नाप्छ।\n\nPRICE:   ---[Resistance Rs. 400]---  /‾‾‾ (Breakout!)\n               /\\      /\\           /\n              /  \\    /  \\         /\n             /    \\  /    \\       /\n                   \\/      \\_____/\n\nVOLUME:     |      |               |||  <-- उच्च भोल्युम!\n           |||    ||      |       |||||\n          |||||  ||||    ||      |||||||\n\n• बलियो ब्रेकआउट: यदि कुनै सेयरको मूल्य बढ्दा भोल्युम पनि निकै बढेको छ भने ठूला लगानीकर्ता र धेरै सहभागीहरूले सक्रिय रूपमा किनिरहेका छन् भन्ने बुझिन्छ, जुन भरपर्दो हुन्छ।\n• कमजोर बढाइ: एकदमै कम भोल्युममा मूल्य बिस्तारै बढेको छ भने त्यो कमजोर चाल हो र छिट्टै तल खस्न सक्छ।\n• स्वस्थ करेक्सन: अपट्रेन्डमा मूल्य अलिकति घट्दा (Pullback) भोल्युम घट्नु र फेरि बढ्दा भोल्युम ह्वात्तै बढ्नु सबैभन्दा स्वस्थ संकेत मानिन्छ।"
        },
        example: {
          en: "Suppose a hydropower stock has been stuck below Rs. 400 for months with an average daily volume of 40,000 kitta. Suddenly, one day it breaks above Rs. 405 with 3,50,000 kitta traded! That nearly 9x volume surge proves real demand has entered, making the breakout far more trustworthy than a move on 25,000 kitta.",
          ne: "मानौँ एउटा जलविद्युत कम्पनीको सेयर महिनौँदेखि रु. ४०० मुनि अड्किएको थियो र दैनिक औसत भोल्युम ४०,००० कित्ता मात्र थियो। अचानक एक दिन ३,५०,००० कित्ताको भोल्युमसहित मूल्य रु. ४०५ नाघ्यो! करिब ९ गुणा बढेको यो भोल्युमले बजारमा वास्तविक खरिद माग पसेको पुष्टि गर्छ, जुन २५,००० कित्ताको भोल्युममा भएको बढाइभन्दा धेरै विश्वसनीय हुन्छ।"
        }
      },
      {
        title: { en: "Moving Averages for Trend Clarity", ne: "ट्रेन्ड स्पष्ट पार्न मुभिङ एभरेज" },
        visualDiagram: `BULLISH (Price Above MA)         BEARISH (Price Below MA)
                 /\\  <-- Price                \\
         /\\     /  \\                           \\    /\\  <-- Rejection
        /  \\   /    \\                           \\  /  \\
   ----/----\\-/------\\--- (20/50 MA)     --------\\/----\\------ (20/50 MA)
  /          \\/ <-- Bounce Support                      \\  <-- Price`,
        body: {
          en: "A Moving Average (MA) is a smooth curved line plotted on a chart that calculates the average closing price of a stock over a chosen number of past days (for example, 20-day, 50-day, or 200-day MA). Daily stock prices jump up and down erratically due to minor news or emotion, which confuses beginners. A Moving Average filters out that daily noise so you can clearly see the true direction of the trend:\n\nBULLISH (Price Above MA)         BEARISH (Price Below MA)\n                 /\\  <-- Price                \\\n         /\\     /  \\                           \\    /\\  <-- Rejection\n        /  \\   /    \\                           \\  /  \\\n   ----/----\\-/------\\--- (20/50 MA)     --------\\/----\\------ (20/50 MA)\n  /          \\/ <-- Bounce Support                      \\  <-- Price\n\n• When price stays consistently ABOVE a rising Moving Average (like the 20 EMA or 50 SMA), the trend is bullish and the line often acts as dynamic support where buyers step in during dips.\n• When price stays BELOW a falling Moving Average, the trend is bearish and the line acts as overhead resistance.\n• Popular settings: 20-day MA tracks short-term momentum, 50-day MA tracks medium-term trend, and 200-day MA shows the major long-term market trend.",
          ne: "मुभिङ एभरेज (Moving Average - MA) भनेको चार्टमा देखिने एउटा सफा बाङ्गो रेखा हो, जसले विगतका निश्चित दिनहरूको (जस्तै २० दिन, ५० दिन वा २०० दिनको) औसत क्लोजिङ मूल्य जोडेर देखाउँछ। दैनिक सेयर मूल्य स-साना हल्ला वा भावनाका कारण दिनहुँ तलमाथि उफ्रिरहन्छ, जसले नयाँ सिकारुलाई अलमलमा पार्छ। मुभिङ एभरेजले ती साना दैनिक झट्काहरूलाई सम्याएर बजारको मुख्य दिशा प्रस्ट देखाउँछ:\n\nBULLISH (मूल्य MA भन्दा माथि)       BEARISH (मूल्य MA भन्दा तल)\n                 /\\  <-- मूल्य                \\\n         /\\     /  \\                           \\    /\\  <-- अवरोध\n        /  \\   /    \\                           \\  /  \\\n   ----/----\\-/------\\--- (20/50 MA)     --------\\/----\\------ (20/50 MA)\n  /          \\/ <-- टेवा (Support)                      \\  <-- मूल्य\n\n• जब सेयर मूल्य उकालो लागिरहेको मुभिङ एभरेज (जस्तै २० EMA वा ५० SMA) भन्दा माथि रहन्छ, तब बजार बुलिस हुन्छ र मूल्य घटेर त्यो रेखा नजिक आउँदा खरिदकर्ताले टेवा (Dynamic Support) दिन्छन्।\n• जब मूल्य ओरालो लागिरहेको मुभिङ एभरेजभन्दा तल रहन्छ, तब बजार बेयरिस हुन्छ र मूल्य माथि जाँदा त्यो रेखाले अवरोध (Resistance) को काम गर्छ।\n• प्रचलित अवधिहरू: २०-दिने MA ले छोटो अवधिको गति, ५०-दिने MA ले मध्यम अवधिको ट्रेन्ड, र २००-दिने MA ले दीर्घकालीन मुख्य ट्रेन्ड देखाउँछ।"
        },
        example: {
          en: "Suppose a stock is in a strong uptrend and its 20-day Moving Average sits at Rs. 610 while the price is Rs. 645. Even if the stock drops Rs. 15–20 for two days on minor profit-booking, as long as it bounces back from the Rs. 610 Moving Average line, you know the main uptrend is still intact and there is no need to panic-sell.",
          ne: "मानौँ कुनै सेयर बलियो अपट्रेन्डमा छ र यसको मूल्य रु. ६४५ हुँदा २०-दिने मुभिङ एभरेज रेखा रु. ६१० मा छ। यदि सामान्य नाफा बुक (Profit booking) का कारण दुई दिन मूल्य रु. १५-२० घटेर रु. ६१० नजिक आयो र त्यहाँबाट फेरि माथि फर्कियो भने मुख्य अपट्रेन्ड अझै सुरक्षित छ भन्ने बुझिन्छ—यसले सानो गिरावटमा आत्तिएर सेयर बेच्ने गल्तीबाट जोगाउँछ।"
        }
      },
      {
        title: { en: "RSI Momentum Basics", ne: "RSI मोमेन्टम बेसिक्स" },
        visualDiagram: `100 ----------------------------------------
 70 --------[OVERBOUGHT ZONE]--------  /\\   <-- Fast Rally
 50 --------[CENTERLINE 50]---------- /--\\--
 30 --------[OVERSOLD ZONE]----------/----\\-  \\_/ <-- Bounce Zone
  0 ----------------------------------------`,
        body: {
          en: "RSI (Relative Strength Index) is a momentum oscillator plotted below the price chart that moves on a fixed scale from 0 to 100 (most commonly calculated over 14 periods). It measures the speed and strength of recent price gains compared to recent losses:\n\n100 ----------------------------------------\n 70 --------[OVERBOUGHT ZONE]--------  /\\   <-- Fast Rally\n 50 --------[CENTERLINE 50]---------- /--\\--\n 30 --------[OVERSOLD ZONE]----------/----\\-  \\_/ <-- Bounce Zone\n  0 ----------------------------------------\n\n• Above 70 (Overbought Zone): Means buyers have pushed the price up very fast. The stock has strong momentum, though it may pause or pull back soon.\n• Below 30 (Oversold Zone): Means sellers have pushed the price down aggressively, and selling pressure may soon get exhausted.\n• Centerline 50: Acts as a momentum divider—staying above 50 favors bullish momentum, while staying below 50 favors bearish momentum.\nCrucial warning for beginners: RSI hitting 70 is NOT an automatic 'Sell' button, and hitting 30 is NOT an automatic 'Buy' button. Always combine RSI with support/resistance and trend structure.",
          ne: "RSI (Relative Strength Index) भनेको मूल्य चार्टको तलपट्टि ० देखि १०० को स्केलमा चल्ने मोमेन्टम सूचक (Indicator) हो (सामान्यतया १४ दिनको अवधिमा गणना गरिन्छ)। यसले हालको मूल्य बढाइ र घटाइको गति तथा शक्ति मापन गर्छ:\n\n100 ----------------------------------------\n 70 --------[OVERBOUGHT जोन]---------  /\\   <-- तीव्र बढाइ\n 50 --------[मध्यरेखा 50]------------ /--\\--\n 30 --------[OVERSOLD जोन]-----------/----\\-  \\_/ <-- फर्कने सम्भावना\n  0 ----------------------------------------\n\n• ७० भन्दा माथि (Overbought जोन): खरिदकर्ताले मूल्य निकै तीव्र गतिमा माथि पुर्‍याएका छन् भन्ने बुझिन्छ; यहाँ गति बलियो भए पनि छिट्टै अलिकति विश्राम वा करेक्सन आउन सक्छ।\n• ३० भन्दा तल (Oversold जोन): बिक्रेताले मूल्य निकै तल झारेका छन् र अब बिक्री चाप कमजोर हुन सक्छ भन्ने संकेत दिन्छ।\n• ५० को मध्यरेखा: RSI ५० भन्दा माथि रहनु बुलिस गतिको संकेत हो भने ५० भन्दा तल रहनु बेयरिस गतिको संकेत हो।\nनयाँ सिकारुलाई चेतावनी: RSI ७० पुग्ने बित्तिकै तुरुन्तै बेच्नैपर्छ वा ३० पुग्ने बित्तिकै आँखा चिम्लेर किन्नैपर्छ भन्ने हुँदैन। RSI लाई सधैँ सपोर्ट/रेसिस्टेन्स र ट्रेन्डसँग मिलाएर हेर्नुहोस्।"
        },
        example: {
          en: "Suppose a stock has been falling for weeks and its RSI drops to 26 (oversold) right as the price touches a strong historical support zone at Rs. 450, followed by a green reversal candle. Here, oversold RSI + major support gives a high-probability bounce setup—much safer than buying solely because RSI hit 29 in a crashing downtrend.",
          ne: "मानौँ कुनै सेयर हप्तौँदेखि घट्दै आएर रु. ४५० को बलियो पुरानो सपोर्ट जोनमा आइपुग्यो र ठीक त्यही बेला RSI पनि २६ (Oversold) मा झरेर हरियो रिभर्सल क्यान्डल बन्यो। यहाँ बलियो सपोर्ट र न्यून RSI को संयोजनले मूल्य फर्कने राम्रो सम्भावना देखाउँछ—तर डाउनट्रेन्डमा झरिरहेको बेला RSI २९ पुग्यो भन्दैमा सपोर्ट नहेरी किन्नु जोखिमपूर्ण हुन्छ।"
        }
      },
      {
        title: { en: "Planning Entry, Target & Stop-Loss", ne: "प्रवेश, लक्ष्य र स्टप-लस योजना" },
        visualDiagram: `Rs. 560  =============[RESISTANCE ZONE]=============
Rs. 545  -------------[TARGET PRICE (+Rs. 45)]-------  <-- Reward (3x)
                          ^
                          |
Rs. 500  -------------[ENTRY PRICE]------------------
Rs. 490  =============[SUPPORT ZONE]================
Rs. 485  -------------[STOP-LOSS (-Rs. 15)]----------  <-- Risk (1x)`,
        body: {
          en: "Professional traders never click 'Buy' on impulse; before entering any trade, they define three exact numbers on the chart:\n\nRs. 560  =============[RESISTANCE ZONE]=============\nRs. 545  -------------[TARGET PRICE (+Rs. 45)]-------  <-- Reward (3x)\n                          ^\n                          |\nRs. 500  -------------[ENTRY PRICE]------------------\nRs. 490  =============[SUPPORT ZONE]================\nRs. 485  -------------[STOP-LOSS (-Rs. 15)]----------  <-- Risk (1x)\n\n1. Entry Price: The logical zone where your setup triggers (such as a bounce off support or a confirmed volume breakout), rather than chasing a stock mid-air.\n2. Stop-Loss (SL): The exact price level that proves your analysis was wrong. If the price drops below your stop-loss, you exit immediately with a small, controlled loss.\n3. Target Price: A realistic resistance zone where you plan to book profits.\nAlways check your Risk-to-Reward Ratio (R:R) before buying—ideally aiming for at least 1:2, meaning if you risk Rs. 20 per share on your stop-loss, your potential target profit should be at least Rs. 40 per share.",
          ne: "व्यावसायिक कारोबारीले कहिल्यै हतारमा 'Buy' थिच्दैनन्; कुनै पनि कारोबारमा पस्नुअघि उनीहरूले चार्टमा तीनवटा स्पष्ट स्तर तय गर्छन्:\n\nRs. 560  =============[रेसिस्टेन्स जोन]==============\nRs. 545  -------------[लक्ष्य मूल्य (+Rs. 45)]--------  <-- प्रतिफल (3x)\n                          ^\n                          |\nRs. 500  -------------[प्रवेश मूल्य (Entry)]---------\nRs. 490  =============[सपोर्ट जोन]===================\nRs. 485  -------------[स्टप-लस (-Rs. 15)]-----------  <-- जोखिम (1x)\n\n१. प्रवेश मूल्य (Entry Price): हावामा उडिरहेको मूल्यको पछि दौडिनुको सट्टा सपोर्टबाट फर्किएको वा भोल्युमसहित ब्रेकआउट भएको तार्किक स्थान।\n२. स्टप-लस (Stop-Loss - SL): तपाईंको विश्लेषण गलत साबित हुने बिन्दु। यदि मूल्य स्टप-लसभन्दा तल झर्‍यो भने सानो र नियन्त्रित घाटा स्वीकारेर तुरुन्तै बाहिरिने बिन्दु।\n३. लक्ष्य मूल्य (Target Price): माथिल्लो रेसिस्टेन्स जोन जहाँ पुगेपछि नाफा बुक गर्ने योजना बनाइन्छ।\nकिन्नुअघि सधैँ जोखिम र प्रतिफलको अनुपात (Risk-to-Reward Ratio) हेर्नुहोस्—कम्तीमा १:२ राख्नु राम्रो हुन्छ, अर्थात् प्रतिसेयर रु. २० घाटाको जोखिम लिँदा नाफाको लक्ष्य कम्तीमा रु. ४० हुनुपर्छ।"
        },
        example: {
          en: "Suppose a stock has strong support at Rs. 490 and resistance at Rs. 560. You buy at Rs. 500 (Entry), place your Stop-Loss just below support at Rs. 485 (risking Rs. 15 per share), and set your Target near resistance at Rs. 545 (aiming for Rs. 45 profit per share). Here your Risk-to-Reward is 1:3—even if you are right only half the time, you remain profitable over time.",
          ne: "मानौँ कुनै सेयरको बलियो सपोर्ट रु. ४९० मा र रेसिस्टेन्स रु. ५६० मा छ। तपाईंले रु. ५०० मा किन्नुभयो (Entry), सपोर्टभन्दा अलिकति तल रु. ४८५ मा स्टप-लस राख्नुभयो (प्रतिसेयर रु. १५ जोखिम), र रेसिस्टेन्स नजिक रु. ५४५ को लक्ष्य (प्रतिसेयर रु. ४५ नाफा) तोक्नुभयो। यहाँ जोखिम-प्रतिफल अनुपात १:३ छ—यस्तो अनुशासन अपनाउँदा आधा कारोबार गलत भए पनि समग्रमा नाफामै रहन सकिन्छ।"
        }
      }
    ]
  },
  {
    id: "candlestick-patterns",
    num: "05",
    title: { en: "Candlestick Patterns", ne: "क्यान्डलस्टिक प्याटर्न" },
    desc: {
      en: "Understand green/red candle bodies, wicks, hammers, engulfing candles, and context.",
      ne: "हरियो/रातो क्यान्डल बडी, विक (wick), ह्यामर, इन्गल्फिङ र चार्ट सन्दर्भ बुझ्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "Green Body (Close > Open) · Red Body (Close < Open) · Wicks = High/Low",
      ne: "हरियो बडी (Close > Open) · रातो बडी (Close < Open) · विक = High/Low"
    },
    lessons: [
      {
        title: { en: "Reading Green & Red Candles Clearly", ne: "हरियो र रातो क्यान्डल स्पष्ट चिन्ने तरिका" },
        visualDiagram: `GREEN (BULLISH) CANDLE          RED (BEARISH) CANDLE
         |  <-- High                     |  <-- High
       ┌───┐ <-- Close                 ┌───┐ <-- Open
       │   │                           │   │
       │ ▓ │ (Body)                    │ ░ │ (Body)
       │   │                           │   │
       └───┘ <-- Open                  └───┘ <-- Close
         |  <-- Low                      |  <-- Low`,
        body: {
          en: "Every single candlestick on a chart tells the complete story of the battle between buyers (Bulls) and sellers (Bears) during one time period (such as 1 day, 1 hour, or 15 minutes). Each candle uses four price points—Open, High, Low, and Close (OHLC)—to form a thick rectangular 'Body' and thin vertical 'Wicks':\n\nGREEN (BULLISH) CANDLE          RED (BEARISH) CANDLE\n         |  <-- High                     |  <-- High\n       ┌───┐ <-- Close                 ┌───┐ <-- Open\n       │   │                           │   │\n       │ ▓ │ (Body)                    │ ░ │ (Body)\n       │   │                           │   │\n       └───┘ <-- Open                  └───┘ <-- Close\n         |  <-- Low                      |  <-- Low\n\n• Green (Bullish) Candle: Forms when the Close price finishes HIGHER than the Open price. The bottom of the green body is the Open, and the top of the green body is the Close. A large, solid green body shows strong buyer dominance.\n• Red (Bearish) Candle: Forms when the Close price finishes LOWER than the Open price. The top of the red body is the Open, and the bottom of the red body is the Close. A large solid red body shows heavy selling pressure.",
          ne: "चार्टमा देखिने प्रत्येक क्यान्डलस्टिकले निश्चित समय अवधि (जस्तै १ दिन, १ घण्टा वा १५ मिनेट) भित्र खरिदकर्ता (Bulls) र बिक्रेता (Bears) बीच भएको संघर्षको पूरा कथा भन्छ। प्रत्येक क्यान्डल चारवटा मूल्य—Open, High, Low र Close (OHLC) मिलेर बन्छ, जसमा बीचको मोटो भागलाई 'बडी' (Body) र माथि-तलका पातला धर्सालाई 'विक' (Wick) भनिन्छ:\n\nहरियो (BULLISH) क्यान्डल           रातो (BEARISH) क्यान्डल\n         |  <-- High                     |  <-- High\n       ┌───┐ <-- Close                 ┌───┐ <-- Open\n       │   │                           │   │\n       │ ▓ │ (बडी)                     │ ░ │ (बडी)\n       │   │                           │   │\n       └───┘ <-- Open                  └───┘ <-- Close\n         |  <-- Low                      |  <-- Low\n\n• हरियो (बुलिस) क्यान्डल: जब क्लोजिङ मूल्य ओपनिङ मूल्यभन्दा माथि बन्द हुन्छ, तब हरियो क्यान्डल बन्छ। हरियो बडीको तल्लो छेउ Open हो भने माथिल्लो छेउ Close हो। लामो र भरिएको हरियो बडीले खरिदकर्ताको बलियो पकड देखाउँछ।\n• रातो (बेयरिस) क्यान्डल: जब क्लोजिङ मूल्य ओपनिङ मूल्यभन्दा तल बन्द हुन्छ, तब रातो क्यान्डल बन्छ। रातो बडीको माथिल्लो छेउ Open हो भने तल्लो छेउ Close हो। लामो रातो बडीले बिक्री चाप हाबी भएको देखाउँछ।"
        },
        example: {
          en: "Suppose NEPSE opens at 2,700 at 11:00 AM, dips slightly to 2,690, climbs up to 2,765, and closes at 2,755 at 3:00 PM. Because the Close (2,755) is 55 points higher than the Open (2,700), the chart draws a strong green candle with a body from 2,700 to 2,755, an upper wick to 2,765, and a lower wick to 2,690.",
          ne: "मानौँ नेप्से बिहान ११:०० बजे २,७०० मा खुल्यो (Open), दिनभरमा तल २,६९० सम्म झर्‍यो (Low), माथि २,७६५ सम्म पुग्यो (High) र दिउँसो ३:०० बजे २,७५५ मा बन्द भयो (Close)। क्लोजिङ मूल्य (२,७५५) ओपनिङ (२,७००) भन्दा ५५ अंक माथि भएकाले २,७०० देखि २,७५५ सम्मको हरियो बडी, माथि २,७६५ सम्मको विक र तल २,६९० सम्मको विक भएको बलियो हरियो क्यान्डल बन्छ।"
        }
      },
      {
        title: { en: "Wicks (Shadows) & Rejection", ne: "विक्स (छायाँ) र मूल्य अस्वीकृति" },
        visualDiagram: `LOWER WICK REJECTION            UPPER WICK REJECTION
  (Buyers Push Price Up)          (Sellers Push Price Down)
       ┌───┐  <-- Small Body             |  <-- Long Upper Wick
       └───┘                             |      (Price Rejected!)
         |                               |
         |  <-- Long Lower Wick        ┌───┐
         |      (Support Found!)       └───┘  <-- Small Body`,
        body: {
          en: "While the body shows where price started and ended, the thin lines extending above and below the body—called Wicks or Shadows—reveal the hidden struggle during the session. The tip of the upper wick marks the highest price reached, and the bottom tip of the lower wick marks the lowest price reached:\n\nLOWER WICK REJECTION            UPPER WICK REJECTION\n  (Buyers Push Price Up)          (Sellers Push Price Down)\n       ┌───┐  <-- Small Body             |  <-- Long Upper Wick\n       └───┘                             |      (Price Rejected!)\n         |                               |\n         |  <-- Long Lower Wick        ┌───┐\n         |      (Support Found!)       └───┘  <-- Small Body\n\n• Long Lower Wick: Sellers pushed the price sharply downward during the day, but buyers stepped in aggressively and pushed the price all the way back up before the close—showing strong buying support at lower levels.\n• Long Upper Wick: Buyers pushed the price up early, but heavy sellers appeared at higher prices and forced it back down—showing supply and rejection at the top.",
          ne: "बडीले मूल्य कहाँ खुल्यो र कहाँ बन्द भयो देखाउँछ भने बडीभन्दा माथि र तल निस्किएका पातला रेखालाई 'विक्स' (Wicks) वा 'छायाँ' (Shadows) भनिन्छ, जसले दिनभरको भित्री तानातान देखाउँछ:\n\nतल्लो विक अस्वीकृति               माथिल्लो विक अस्वीकृति\n (खरिदकर्ताले माथि तानेको)         (बिक्रेताले तल धकेलेको)\n       ┌───┐  <-- सानो बडी               |  <-- लामो माथिल्लो विक\n       └───┘                             |      (माथि अवरोध!)\n         |                               |\n         |  <-- लामो तल्लो विक        ┌───┐\n         |      (तल बलियो टेवा!)       └───┘  <-- सानो बडी\n\n• लामो तल्लो विक: दिनभरमा बिक्रेताले मूल्यलाई निकै तल झारेका थिए, तर तल्लो स्तरमा खरिदकर्ताले बलियो साथ दिएर क्लोज हुनुअघि नै मूल्यलाई माथि ताने—यसले तल्लो तहमा बलियो सपोर्ट रहेको देखाउँछ।\n• लामो माथिल्लो विक: सुरुमा खरिदकर्ताले मूल्य माथि लगे पनि माथिल्लो स्तरमा बिक्री चाप आएर मूल्यलाई तल धकेल्यो—यसले माथि अवरोध रहेको देखाउँछ।"
        },
        example: {
          en: "Suppose a stock opens at Rs. 500, crashes down to Rs. 465 midday as weak holders panic, but smart buyers absorb all shares and push it back to close at Rs. 498. The resulting candle has a tiny body (500 to 498) and a huge lower wick down to 465—proving buyers strongly rejected prices below Rs. 470.",
          ne: "मानौँ कुनै सेयर रु. ५०० मा खुल्यो, दिउँसो कमजोर लगानीकर्ता आत्तिएर बेच्दा रु. ४६५ सम्म झर्‍यो, तर चतुर खरिदकर्ताले सबै सेयर किनेर क्लोजिङसम्म मूल्यलाई फेरि रु. ४९८ मा पुर्‍याए। यहाँ सानो बडी (५०० देखि ४९८) र रु. ४६५ सम्म लामो तल्लो विक बन्छ—जसले खरिदकर्ताले रु. ४७० मुनिको मूल्यलाई अस्वीकार गरी माथि तानेको प्रमाणित गर्छ।"
        }
      },
      {
        title: { en: "Hammer & Shooting Star", ne: "ह्यामर र सुटिङ स्टार" },
        visualDiagram: `HAMMER (Bullish Reversal)         SHOOTING STAR (Bearish Reversal)
  Forms at Bottom / Support         Forms at Top / Resistance
       ┌───┐  <-- Small Body                 |
       └───┘                                 |  <-- Long Upper Wick
         |                                   |      (2x-3x of body)
         |    <-- Long Lower Wick          ┌───┐
         |        (2x-3x of body)          └───┘  <-- Small Body`,
        body: {
          en: "Single-candle reversal patterns help spot potential turning points when they appear at key price levels:\n\nHAMMER (Bullish Reversal)         SHOOTING STAR (Bearish Reversal)\n  Forms at Bottom / Support         Forms at Top / Resistance\n       ┌───┐  <-- Small Body                 |\n       └───┘                                 |  <-- Long Upper Wick\n         |                                   |      (2x-3x of body)\n         |    <-- Long Lower Wick          ┌───┐\n         |        (2x-3x of body)          └───┘  <-- Small Body\n\n• Hammer (बुलिस रिभर्सल): Looks just like a hammer—it has a small body near the top of the candle, little to no upper wick, and a long lower wick (at least 2 to 3 times the size of the body). When a Hammer forms at the bottom of a downtrend or at a strong support zone, it signals that sellers tried to push lower, failed, and buyers are taking back control.\n• Shooting Star (बेयरिस रिभर्सल): Looks like an upside-down hammer—it has a small body near the bottom, little to no lower wick, and a long upper wick. When it appears after a strong rally or near resistance, it warns that buyers ran out of steam and sellers rejected higher prices.",
          ne: "महत्त्वपूर्ण मूल्य स्तरमा बन्ने एकल रिभर्सल क्यान्डलहरूले बजार फर्कने सम्भावित मोड पहिचान गर्न मद्दत गर्छन्:\n\nह्यामर (Hammer - बुलिस)            सुटिङ स्टार (Shooting Star - बेयरिस)\n  पिँध / सपोर्ट नजिक बन्छ            टुप्पो / रेसिस्टेन्स नजिक बन्छ\n       ┌───┐  <-- सानो बडी                   |\n       └───┘                                 |  <-- लामो माथिल्लो विक\n         |                                   |      (बडीको २-३ गुणा)\n         |    <-- लामो तल्लो विक          ┌───┐\n         |        (बडीको २-३ गुणा)          └───┘  <-- सानो बडी\n\n• ह्यामर (Hammer - बुलिस रिभर्सल): यो ठ्याक्कै हतौडा जस्तो देखिन्छ—यसको माथिल्लो भागमा सानो बडी हुन्छ, माथिल्लो विक हुँदैन वा एकदमै सानो हुन्छ, र तल्लो विक बडीभन्दा कम्तीमा २-३ गुणा लामो हुन्छ। जब डाउनट्रेन्डको पिँधमा वा बलियो सपोर्ट जोनमा ह्यामर बन्छ, तब बिक्रेताको प्रयास असफल भई खरिदकर्ता फर्कन थालेको संकेत मिल्छ।\n• सुटिङ स्टार (Shooting Star - बेयरिस रिभर्सल): यो उल्टो हतौडा जस्तो देखिन्छ—तल्लो भागमा सानो बडी र माथिपट्टि लामो विक हुन्छ। लगातार बढेको बजारको टुप्पोमा वा रेसिस्टेन्स नजिक यो बनेमा खरिदकर्ता थाकेको र मूल्य तल झर्न सक्ने चेतावनी दिन्छ।"
        },
        example: {
          en: "After falling for 6 straight days, NABIL touches its major support at Rs. 500 and forms a Hammer candle (Open Rs. 504, Low Rs. 488, Close Rs. 506). Waiting for the next day's candle to trade above Rs. 506 confirms the Hammer reversal and gives a clean entry with a stop-loss below Rs. 488.",
          ne: "लगातार ६ दिन घटेपछि नबिल बैंक रु. ५०० को मुख्य सपोर्टमा आइपुग्यो र त्यहाँ ह्यामर क्यान्डल बन्यो (Open रु. ५०४, Low रु. ४८८, Close रु. ५०६)। भोलिपल्टको क्यान्डलले रु. ५०६ भन्दा माथि कारोबार गरेपछि ह्यामर रिभर्सल पुष्टि हुन्छ र रु. ४८८ मुनि स्टप-लस राखेर सुरक्षित प्रवेश गर्न सकिन्छ।"
        }
      },
      {
        title: { en: "Bullish & Bearish Engulfing Patterns", ne: "बुलिस र बेयरिस इन्गल्फिङ प्याटर्न" },
        visualDiagram: `BULLISH ENGULFING                 BEARISH ENGULFING
          ┌───┐  <-- Big Green               ┌───┐  <-- Big Red
    ┌───┐ │ ▓ │      Engulfs           ┌───┐ │ ░ │      Engulfs
    │ ░ │ │ ▓ │      Prior Red         │ ▓ │ │ ░ │      Prior Green
    └───┘ │ ▓ │                        └───┘ │ ░ │
          └───┘                              └───┘
    Day 1  Day 2                       Day 1  Day 2`,
        body: {
          en: "Engulfing patterns are powerful two-candle reversal signals where the second candle's body completely swallows (engulfs) the previous candle's body:\n\nBULLISH ENGULFING                 BEARISH ENGULFING\n          ┌───┐  <-- Big Green               ┌───┐  <-- Big Red\n    ┌───┐ │ ▓ │      Engulfs           ┌───┐ │ ░ │      Engulfs\n    │ ░ │ │ ▓ │      Prior Red         │ ▓ │ │ ░ │      Prior Green\n    └───┘ │ ▓ │                        └───┘ │ ░ │\n          └───┘                              └───┘\n    Day 1  Day 2                       Day 1  Day 2\n\n• Bullish Engulfing: Occurs after a decline. Day 1 is a small red candle showing lingering selling pressure. Day 2 opens at or below Day 1's close and surges upward to close well above Day 1's open—forming a large green body that completely covers the prior red body.\n• Bearish Engulfing: Occurs after an uptrend. Day 1 is a small green candle, followed on Day 2 by a large red candle whose body completely engulfs Day 1's green body, signaling strong seller takeover.",
          ne: "इन्गल्फिङ (Engulfing) दुईवटा क्यान्डल मिलेर बन्ने शक्तिशाली रिभर्सल प्याटर्न हो, जसमा दोस्रो क्यान्डलको बडीले अघिल्लो क्यान्डलको बडीलाई पूरै ढाक्छ (निल्छ):\n\nबुलिस इन्गल्फिङ                   बेयरिस इन्गल्फिङ\n          ┌───┐  <-- ठूलो हरियो             ┌───┐  <-- ठूलो रातो\n    ┌───┐ │ ▓ │      अघिल्लो रातो      ┌───┐ │ ░ │      अघिल्लो हरियो\n    │ ░ │ │ ▓ │      बडीलाई ढाक्छ     │ ▓ │ │ ░ │      बडीलाई ढाक्छ\n    └───┘ │ ▓ │                        └───┘ │ ░ │\n          └───┘                              └───┘\n    दिन १  दिन २                       दिन १  दिन २\n\n• बुलिस इन्गल्फिङ (Bullish Engulfing): बजार घटिरहेको बेला सपोर्ट नजिक बन्छ। पहिलो दिन सानो रातो क्यान्डल बन्छ, तर दोस्रो दिन ठूलो हरियो क्यान्डल बनेर अघिल्लो रातो बडीलाई तलदेखि माथिसम्म पूरै ढाकिदिन्छ। यसले बिक्रेतामाथि खरिदकर्ता पूर्ण रूपमा हाबी भएको देखाउँछ।\n• बेयरिस इन्गल्फिङ (Bearish Engulfing): बजार बढिरहेको बेला रेसिस्टेन्स नजिक बन्छ। पहिलो दिन सानो हरियो क्यान्डल बन्छ र दोस्रो दिन ठूलो रातो क्यान्डल बनेर अघिल्लो हरियो बडीलाई पूरै ढाक्छ, जसले बिक्री चाप सुरु भएको संकेत गर्छ।"
        },
        example: {
          en: "Suppose on Sunday a stock forms a small red candle from Rs. 320 down to Rs. 312. On Monday, strong buying enters: it opens at Rs. 311 and rallies all the way to close at Rs. 330. Because Monday's green body (311 to 330) completely engulfs Sunday's red body (320 to 312)—especially with high volume—it signals a strong bullish reversal.",
          ne: "मानौँ आइतबार कुनै सेयर रु. ३२० बाट घटेर रु. ३१२ मा बन्द भई सानो रातो क्यान्डल बन्यो। सोमबार बलियो खरिद माग आएर रु. ३११ मा खुल्यो र दिनभर बढेर रु. ३३० मा बन्द भयो। सोमबारको हरियो बडी (३११ देखि ३३०) ले आइतबारको रातो बडी (३२० देखि ३१२) लाई पूरै ढाकेको हुनाले (र भोल्युम पनि बढेको छ भने) यसले बलियो बुलिस रिभर्सलको संकेत गर्छ।"
        }
      },
      {
        title: { en: "Why Context & Confirmation Matter Most", ne: "सन्दर्भ (Context) र पुष्टीकरण किन सबैभन्दा महत्त्वपूर्ण छ?" },
        visualDiagram: `\\                                     ┌───┐ <-- 3. Confirmation Green
 \\     ┌───┐ <-- 1. Hammer Pattern    │ ▓ │    (Closes Above Hammer)
  \\    └───┘                          └───┘
   \\     |
====\\====|================================= <-- 2. Strong Support Zone`,
        body: {
          en: "The biggest mistake beginners make with candlesticks is memorizing patterns like Hammer or Engulfing and trading them anywhere on the chart. A candlestick pattern is meaningless without 'Context' (location on the chart) and 'Confirmation':\n\n\\                                     ┌───┐ <-- 3. Confirmation Green\n \\     ┌───┐ <-- 1. Hammer Pattern    │ ▓ │    (Closes Above Hammer)\n  \\    └───┘                          └───┘\n   \\     |\n====\\====|================================= <-- 2. Strong Support Zone\n\n1. Location / Context: A Bullish Hammer or Bullish Engulfing only matters when it forms at a meaningful support zone, trendline, or moving average—not floating randomly in the middle of nowhere. Similarly, a Shooting Star only matters near a strong resistance zone.\n2. Confirmation: Never jump in before the current candle closes—a candle that looks like a Hammer at 1:00 PM can turn into a long red candle by 3:00 PM! Even after it closes, wait for the next candle to confirm direction (e.g., trading above the Hammer's high) alongside healthy volume.",
          ne: "क्यान्डलस्टिक सिक्दा नयाँ लगानीकर्ताले गर्ने सबैभन्दा ठूलो गल्ती भनेको ह्यामर वा इन्गल्फिङको आकार घोक्ने र चार्टको जुनसुकै ठाउँमा देखे पनि किनिहाल्ने हो। 'सन्दर्भ' (Context - चार्टको कुन ठाउँमा बनेको छ) र 'पुष्टीकरण' (Confirmation) बिना कुनै पनि क्यान्डलस्टिक प्याटर्नको अर्थ हुँदैन:\n\n\\                                     ┌───┐ <-- ३. भोलिपल्ट हरियो पुष्टीकरण\n \\     ┌───┐ <-- १. ह्यामर प्याटर्न     │ ▓ │    (ह्यामरभन्दा माथि क्लोज)\n  \\    └───┘                          └───┘\n   \\     |\n====\\====|================================= <-- २. बलियो सपोर्ट जोन\n\n१. स्थान / सन्दर्भ: बुलिस ह्यामर वा बुलिस इन्गल्फिङ बलियो सपोर्ट जोन, ट्रेन्डलाइन वा मुभिङ एभरेजमा बन्दा मात्र काम गर्छ—बीच बाटोमा हावामा बन्दा होइन। त्यस्तै, सुटिङ स्टार माथिल्लो रेसिस्टेन्स जोनमा बन्दा मात्र प्रभावकारी हुन्छ।\n२. पुष्टीकरण (Confirmation): दिउँसो १:०० बजे ह्यामर जस्तो देखिएको क्यान्डल ३:०० बजे बजार बन्द हुँदासम्म लामो रातो क्यान्डल बन्न सक्छ! त्यसैले क्यान्डल पूरा बन्द हुन दिनुहोस्, र भोलिपल्टको क्यान्डलले त्यो दिशा पुष्टि गरेपछि (जस्तै ह्यामरको उच्च बिन्दु नाघेपछि) र भोल्युमले साथ दिएपछि मात्र कारोबार गर्नुहोस्।"
        },
        example: {
          en: "If a Hammer forms right at a well-tested Rs. 600 support zone with above-average volume, and the next day price pushes above the Hammer's high, you have Context + Pattern + Confirmation aligned. If the exact same Hammer appears in the middle of a choppy sideways range with tiny volume, skipping the trade protects your capital.",
          ne: "यदि पहिले पनि पटक-पटक टेवा पाएको रु. ६०० को बलियो सपोर्ट जोनमा राम्रो भोल्युमसहित ह्यामर बन्यो र भोलिपल्ट मूल्य त्यो ह्यामरको उच्च बिन्दुभन्दा माथि गयो भने यहाँ सन्दर्भ + प्याटर्न + पुष्टीकरण तीनवटै मिल्छ। तर साइडवेज बजारको बीचमा एकदमै कम भोल्युममा उस्तै ह्यामर देखियो भने त्यहाँ कारोबार नगर्नु नै आफ्नो पुँजी जोगाउने बुद्धिमानी हो।"
        }
      }
    ]
  }
];

const DEMO_CANDLES = [
  { label: "Sep W1", open: 3120, high: 3195, low: 3085, close: 3175, note: "Bullish close — buyers lifted off low" },
  { label: "Sep W3", open: 3175, high: 3255, low: 3155, close: 3235, note: "Higher high & higher low push" },
  { label: "Oct W1", open: 3235, high: 3330, low: 3215, close: 3300, note: "Strong upward candle body" },
  { label: "Oct W3", open: 3300, high: 3345, low: 3225, close: 3245, note: "Bearish candle — profit booking" },
  { label: "Nov W1", open: 3245, high: 3270, low: 3165, close: 3190, note: "Lower wick test near support zone" },
  { label: "Nov W2", open: 3235, high: 3325, low: 3215, close: 3315, note: "Clean bullish candle with lower wick" },
  { label: "Dec W1", open: 3315, high: 3400, low: 3295, close: 3380, note: "Continuation toward upper zone" },
  { label: "Dec W2", open: 3380, high: 3455, low: 3355, close: 3425, note: "Testing upper resistance band" }
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [selectedCourseId, setSelectedCourseId] = useState(COURSES[0].id);
  const [lessonIdx, setLessonIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [activeTool, setActiveTool] = useState(null);

  const [chartMode, setChartMode] = useState("candles");
  const [activeCandleIdx, setActiveCandleIdx] = useState(5);

  const [buyKitta, setBuyKitta] = useState(100);
  const [buyRate, setBuyRate] = useState(450);
  const [extraKitta, setExtraKitta] = useState(50);
  const [extraRate, setExtraRate] = useState(420);
  const [sellRate, setSellRate] = useState(495);

  const [ipoUnits, setIpoUnits] = useState(10);
  const [ipoPrice, setIpoPrice] = useState(100);
  const [allotmentChance, setAllotmentChance] = useState(25);
  const [listingGainPct, setListingGainPct] = useState(35);
  const [ipoResult, setIpoResult] = useState(null);

  const t = (en, ne) => (lang === "ne" ? ne : en);

  const navigateTo = (targetPage, toolName = null) => {
    setPage(targetPage);
    if (targetPage === "tools") {
      setActiveTool(toolName);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeCourse =
    COURSES.find((c) => c.id === selectedCourseId) || COURSES[0];
  const activeLesson =
    activeCourse.lessons[lessonIdx] || activeCourse.lessons[0];

  const openLesson = (courseId, idx = 0) => {
    setSelectedCourseId(courseId);
    setLessonIdx(idx);
    setSelectedOption(null);
    setQuizSubmitted(false);
    setPage("lesson");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuizSubmit = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
  };

  const goNextLesson = () => {
    if (lessonIdx + 1 < activeCourse.lessons.length) {
      openLesson(activeCourse.id, lessonIdx + 1);
    } else {
      const currentCoursePos = COURSES.findIndex((c) => c.id === activeCourse.id);
      const nextCourse = COURSES[(currentCoursePos + 1) % COURSES.length];
      openLesson(nextCourse.id, 0);
    }
  };

  const q1 = Math.max(0, Number(buyKitta) || 0);
  const p1 = Math.max(0, Number(buyRate) || 0);
  const q2 = Math.max(0, Number(extraKitta) || 0);
  const p2 = Math.max(0, Number(extraRate) || 0);
  const totalKitta = q1 + q2;
  const totalCost = q1 * p1 + q2 * p2;
  const wacc = totalKitta > 0 ? totalCost / totalKitta : 0;

  const sRate = Math.max(0, Number(sellRate) || 0);
  const sellGross = totalKitta * sRate;
  const estFeeRate = 0.004;
  const estBuyFee = totalCost * estFeeRate;
  const estSellFee = sellGross * estFeeRate;
  const grossGain = sellGross - totalCost - estBuyFee - estSellFee;
  const estTax = grossGain > 0 ? grossGain * 0.05 : 0;
  const netProfit = grossGain - estTax;

  const runIpoSim = () => {
    const units = Math.max(10, Number(ipoUnits) || 10);
    const price = Math.max(10, Number(ipoPrice) || 100);
    const appliedAmount = units * price;
    const chance = Math.min(100, Math.max(1, Number(allotmentChance) || 25));
    const won = Math.random() * 100 <= chance;
    const allottedKitta = won ? Math.min(units, 10) : 0;
    const estListingPrice = price * (1 + (Number(listingGainPct) || 0) / 100);
    const estGain = won ? (estListingPrice - price) * allottedKitta : 0;

    setIpoResult({
      appliedAmount,
      won,
      allottedKitta,
      estListingPrice,
      estGain
    });
  };

  const activeCandle = DEMO_CANDLES[activeCandleIdx] || DEMO_CANDLES[0];

  const renderCandlestickChart = (compact = false) => {
    const minVal = 3070;
    const maxVal = 3470;
    const span = maxVal - minVal;

    return (
      <div className="nt-chart-card">
        <div className="nt-chart-top">
          <div>
            <h3>
              {compact
                ? t("Candlestick & Wick Inspector", "क्यान्डलस्टिक र विक अभ्यास")
                : t("NEPSE Learning Chart", "नेप्से लर्निङ चार्ट")}
            </h3>
            <small>
              {t(
                "Educational chart — click any candle to inspect Open, High, Low & Close",
                "शैक्षिक चार्ट — Open, High, Low र Close हेर्न कुनै क्यान्डल थिच्नुहोस्"
              )}
            </small>
          </div>
          <div className="nt-chart-tabs">
            <button
              type="button"
              className={chartMode === "candles" ? "active" : ""}
              onClick={() => setChartMode("candles")}
            >
              {t("Candles", "क्यान्डल")}
            </button>
            <button
              type="button"
              className={chartMode === "sr" ? "active" : ""}
              onClick={() => setChartMode("sr")}
            >
              {t("S&R", "सपोर्ट/रेजिस्टन्स")}
            </button>
            <button
              type="button"
              className={chartMode === "trend" ? "active" : ""}
              onClick={() => setChartMode("trend")}
            >
              {t("Trend", "ट्रेन्ड")}
            </button>
          </div>
        </div>

        <div className="nt-candle-stage">
          {chartMode === "sr" && (
            <>
              <div className="nt-zone-line nt-res-line">
                <span>{t("Resistance Zone ~3,425", "रेजिस्टन्स जोन ~३,४२५")}</span>
              </div>
              <div className="nt-zone-line nt-sup-line">
                <span>{t("Support Zone ~3,180", "सपोर्ट जोन ~३,१८०")}</span>
              </div>
            </>
          )}
          {chartMode === "trend" && <div className="nt-trend-diag" />}

          <div className="nt-candles-row">
            {DEMO_CANDLES.map((c, i) => {
              const isBull = c.close >= c.open;
              const highPct = ((maxVal - c.high) / span) * 100;
              const lowPct = ((maxVal - c.low) / span) * 100;
              const bodyTopPct =
                ((maxVal - Math.max(c.open, c.close)) / span) * 100;
              const bodyHeightPct = Math.max(
                4,
                (Math.abs(c.close - c.open) / span) * 100
              );
              const wickHeightPct = Math.max(6, lowPct - highPct);

              return (
                <button
                  key={c.label}
                  type="button"
                  className={`nt-candle-btn ${
                    activeCandleIdx === i ? "selected" : ""
                  }`}
                  onClick={() => setActiveCandleIdx(i)}
                  title={`${c.label}: O ${c.open}, H ${c.high}, L ${c.low}, C ${c.close}`}
                >
                  <div className="nt-candle-plot">
                    <span
                      className={`nt-candle-wick ${isBull ? "bull" : "bear"}`}
                      style={{
                        top: `${highPct}%`,
                        height: `${wickHeightPct}%`
                      }}
                    />
                    <span
                      className={`nt-candle-body ${isBull ? "bull" : "bear"}`}
                      style={{
                        top: `${bodyTopPct}%`,
                        height: `${bodyHeightPct}%`
                      }}
                    />
                  </div>
                  <small>{c.label.split(" ")[0]}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div className="nt-candle-info">
          <div>
            <strong>{activeCandle.label}</strong> ·{" "}
            <span>{activeCandle.note}</span>
          </div>
          <div className="nt-ohlc">
            <span>O: {activeCandle.open}</span>
            <span>H: {activeCandle.high}</span>
            <span>L: {activeCandle.low}</span>
            <span>C: {activeCandle.close}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="nt-app">
      <header className="nt-header">
        <div className="nt-container nt-header-inner">
          <button
            type="button"
            className="nt-brand"
            onClick={() => navigateTo("home")}
          >
            <NepTradeLogo
              tagline={t("TRADE · LEARN · GROW", "सिकौँ · बुझौँ · अघि बढौँ")}
            />
          </button>

          <nav className="nt-nav">
            <button
              type="button"
              className={page === "home" ? "active" : ""}
              onClick={() => navigateTo("home")}
            >
              {t("Home", "होम")}
            </button>
            <button
              type="button"
              className={page === "courses" || page === "lesson" ? "active" : ""}
              onClick={() => navigateTo("courses")}
            >
              {t("Courses", "कोर्सहरू")}
            </button>
            <button
              type="button"
              className={page === "roadmap" ? "active" : ""}
              onClick={() => navigateTo("roadmap")}
            >
              {t("Roadmap", "रोडम्याप")}
            </button>
            <button
              type="button"
              className={page === "tools" ? "active" : ""}
              onClick={() => navigateTo("tools", null)}
            >
              {t("Tools", "टूल्स")}
            </button>
            <button
              type="button"
              className={page === "about" ? "active" : ""}
              onClick={() => navigateTo("about")}
            >
              {t("About", "बारेमा")}
            </button>
          </nav>

          <div className="nt-lang-switch" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={lang === "ne" ? "active" : ""}
              onClick={() => setLang("ne")}
            >
              नेपाली
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              English
            </button>
          </div>
        </div>
      </header>

      {page === "home" && (
        <main>
          <section className="nt-hero nt-section">
            <div className="nt-container nt-hero-grid">
              <div>
                <span className="nt-pill">
                  {t("NEPAL STOCK MARKET EDUCATION", "नेपाल सेयर बजार शिक्षा")}
                </span>
                <h1 className="nt-hero-title">
                  {t("Understand the Market.", "बजार बुझ्नुहोस्।")}
                  <span>{t("Build Your Knowledge.", "आफ्नो ज्ञान बलियो बनाउनुहोस्।")}</span>
                </h1>
                <p className="nt-hero-sub">
                  {t(
                    "Practical lessons on how to apply for IPOs, understand NEPSE & TMS, read candlesticks and support/resistance, and manage risk.",
                    "आईपीओ कसरी भर्ने, नेप्से र TMS कसरी बुझ्ने, क्यान्डलस्टिक र सपोर्ट/रेजिस्टन्स कसरी हेर्ने तथा जोखिम कसरी जोगाउने भन्ने व्यावहारिक सिकाइ।"
                  )}
                </p>
                <div className="nt-hero-actions">
                  <button
                    type="button"
                    className="nt-btn-primary"
                    onClick={() => openLesson(COURSES[0].id, 0)}
                  >
                    {t("Start Learning →", "सिक्न सुरु गर्नुहोस् →")}
                  </button>
                  <button
                    type="button"
                    className="nt-btn-secondary"
                    onClick={() => navigateTo("courses")}
                  >
                    {t("Explore 9 Courses", "९ वटै कोर्स हेर्नुहोस्")}
                  </button>
                </div>
                <div className="nt-stats-row">
                  <div>
                    <strong>9</strong>
                    <span>{t("Detailed Courses", "विस्तृत कोर्सहरू")}</span>
                  </div>
                  <div>
                    <strong>45</strong>
                    <span>{t("Practical Lessons", "व्यावहारिक पाठ")}</span>
                  </div>
                  <div>
                    <strong>3</strong>
                    <span>{t("On-Demand Tools", "अप्सनअनुसार खुल्ने टूल्स")}</span>
                  </div>
                </div>
              </div>

              {renderCandlestickChart(false)}
            </div>
          </section>

          <section className="nt-section nt-section-alt">
            <div className="nt-container">
              <div className="nt-section-head">
                <div>
                  <h2>
                    {t(
                      "9 Comprehensive Courses to Master the Stock Market",
                      "सेयर बजार बुझ्न ९ वटा विस्तृत कोर्सहरू"
                    )}
                  </h2>
                  <p>
                    {t(
                      "Spacious two-column cards with practical lessons, examples, and quizzes.",
                      "व्यावहारिक पाठ, उदाहरण र क्विजसहित फराकिलो दुई-कलम कार्ड।"
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  className="nt-btn-secondary"
                  onClick={() => navigateTo("courses")}
                >
                  {t("View All 9 Courses →", "सबै ९ कोर्स हेर्नुहोस् →")}
                </button>
              </div>

              <div className="nt-courses-two-col">
                {COURSES.map((course) => (
                  <article
                    key={course.id}
                    className="nt-course-card"
                    onClick={() => openLesson(course.id, 0)}
                  >
                    <div className="nt-course-top">
                      <span className="nt-course-num">{course.num}</span>
                      <span className="nt-level-badge">
                        {t(course.level.en, course.level.ne)}
                      </span>
                    </div>
                    <h3>{t(course.title.en, course.title.ne)}</h3>
                    <p>{t(course.desc.en, course.desc.ne)}</p>
                    <div className="nt-visual-strip">
                      {t(course.visualCue.en, course.visualCue.ne)}
                    </div>
                    <div className="nt-course-foot">
                      <span>
                        {course.lessonsCount} {t("Lessons", "पाठ")}
                      </span>
                      <span className="nt-link-arrow">
                        {t("Open Course →", "कोर्स खोल्नुहोस् →")}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="nt-section">
            <div className="nt-container">
              <div className="nt-section-head">
                <div>
                  <h2>{t("Your Learning Roadmap", "तपाईंको सिकाइ रोडम्याप")}</h2>
                  <p>
                    {t(
                      "Begin with Beginner Foundation and progress step by step.",
                      "बिगिनर फाउन्डेसन (सुरुवाती जग) बाट सुरु गरी क्रमशः अघि बढ्नुहोस्।"
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  className="nt-btn-primary"
                  onClick={() => navigateTo("roadmap")}
                >
                  {t("Full Roadmap →", "पूरा रोडम्याप →")}
                </button>
              </div>

              <div className="nt-roadmap-grid">
                <div className="nt-step-card">
                  <span className="nt-step-num">1</span>
                  <h4>{t("Beginner Foundation", "बिगिनर फाउन्डेसन (सुरुवाती)")}</h4>
                  <p>
                    {t(
                      "How to apply for IPOs & how NEPSE / TMS works.",
                      "आईपीओ कसरी भर्ने र नेप्से / TMS कसरी चल्छ।"
                    )}
                  </p>
                </div>
                <div className="nt-step-card">
                  <span className="nt-step-num">2</span>
                  <h4>{t("Company Analysis", "कम्पनी विश्लेषण")}</h4>
                  <p>
                    {t(
                      "EPS, P/E ratio, balance sheet health & dividends.",
                      "EPS, P/E अनुपात, वासलात अवस्था र लाभांश।"
                    )}
                  </p>
                </div>
                <div className="nt-step-card">
                  <span className="nt-step-num">3</span>
                  <h4>{t("Chart & Candles", "चार्ट र क्यान्डल")}</h4>
                  <p>
                    {t(
                      "Candlesticks, wicks, support/resistance & trends.",
                      "क्यान्डलस्टिक, विक, सपोर्ट/रेजिस्टन्स र ट्रेन्ड।"
                    )}
                  </p>
                </div>
                <div className="nt-step-card">
                  <span className="nt-step-num">4</span>
                  <h4>{t("Risk & Psychology", "जोखिम र साइकोलोजी")}</h4>
                  <p>
                    {t(
                      "Position sizing, stop-loss, FOMO control & checklist.",
                      "पोजिसन साइज, स्टप-लस, FOMO नियन्त्रण र चेकलिस्ट।"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {page === "courses" && (
        <main className="nt-section">
          <div className="nt-container">
            <div className="nt-section-head">
              <div>
                <h2>{t("All 9 Stock Market Courses", "सबै ९ सेयर बजार कोर्सहरू")}</h2>
                <p>
                  {t(
                    "Each course includes 5 practical lessons, examples, and quizzes.",
                    "हरेक कोर्समा ५ वटा व्यावहारिक पाठ, उदाहरण र क्विज छन्।"
                  )}
                </p>
              </div>
              <button
                type="button"
                className="nt-btn-secondary"
                onClick={() => navigateTo("home")}
              >
                {t("← Back to Home", "← होममा फर्कनुहोस्")}
              </button>
            </div>

            <div className="nt-courses-two-col">
              {COURSES.map((course) => (
                <article
                  key={course.id}
                  className="nt-course-card"
                  onClick={() => openLesson(course.id, 0)}
                >
                  <div className="nt-course-top">
                    <span className="nt-course-num">{course.num}</span>
                    <span className="nt-level-badge">
                      {t(course.level.en, course.level.ne)}
                    </span>
                  </div>
                  <h3>{t(course.title.en, course.title.ne)}</h3>
                  <p>{t(course.desc.en, course.desc.ne)}</p>
                  <div className="nt-visual-strip">
                    {t(course.visualCue.en, course.visualCue.ne)}
                  </div>
                  <div className="nt-course-foot">
                    <span>
                      {course.lessonsCount} {t("Lessons", "पाठ")}
                    </span>
                    <span className="nt-link-arrow">
                      {t("Open Lessons →", "पाठ खोल्नुहोस् →")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </main>
      )}

      {page === "lesson" && (
        <main className="nt-section">
          <div className="nt-container nt-lesson-layout">
            <aside className="nt-sidebar">
              <button
                type="button"
                className="nt-back-btn"
                onClick={() => navigateTo("courses")}
              >
                {t("← All Courses", "← सबै कोर्सहरू")}
              </button>
              <div className="nt-sidebar-course">
                <small>
                  {activeCourse.num} / {t("COURSE", "कोर्स")}
                </small>
                <h3>{t(activeCourse.title.en, activeCourse.title.ne)}</h3>
              </div>

              <ul className="nt-lesson-list">
                {activeCourse.lessons.map((les, idx) => (
                  <li key={les.title.en}>
                    <button
                      type="button"
                      className={idx === lessonIdx ? "active" : ""}
                      onClick={() => openLesson(activeCourse.id, idx)}
                    >
                      <span>
                        {String(idx + 1).padStart(2, "0")}{" "}
                        {t(les.title.en, les.title.ne)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <article className="nt-lesson-main">
              <div className="nt-lesson-meta">
                <span>{t(activeCourse.title.en, activeCourse.title.ne)}</span>
                <span>
                  {t("LESSON", "पाठ")} {lessonIdx + 1} {t("OF", "अफ")}{" "}
                  {activeCourse.lessons.length}
                </span>
              </div>

              <h2>{t(activeLesson.title.en, activeLesson.title.ne)}</h2>

              <div className="nt-visual-strip nt-mb-md">
                {t(activeCourse.visualCue.en, activeCourse.visualCue.ne)}
              </div>

              <p className="nt-lesson-body">
                {t(activeLesson.body.en, activeLesson.body.ne)}
              </p>

              <div className="nt-example-box">
                <small>
                  {t("PRACTICAL EXAMPLE", "व्यावहारिक उदाहरण")}
                </small>
                <p>{t(activeLesson.example.en, activeLesson.example.ne)}</p>
              </div>

              <div className="nt-quiz-box">
                <small>{t("QUICK KNOWLEDGE CHECK", "छोटो ज्ञान परीक्षण")}</small>
                <h3>{t(activeLesson.quiz.q.en, activeLesson.quiz.q.ne)}</h3>

                <div className="nt-options">
                  {activeLesson.quiz.options.map((opt, idx) => {
                    let stateClass = "";
                    if (quizSubmitted) {
                      if (idx === activeLesson.quiz.answer) stateClass = "correct";
                      else if (idx === selectedOption) stateClass = "wrong";
                    } else if (selectedOption === idx) {
                      stateClass = "chosen";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`nt-option-btn ${stateClass}`}
                        onClick={() => {
                          if (!quizSubmitted) setSelectedOption(idx);
                        }}
                      >
                        <span className="nt-opt-letter">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {!quizSubmitted ? (
                  <button
                    type="button"
                    className="nt-btn-primary"
                    disabled={selectedOption === null}
                    onClick={handleQuizSubmit}
                  >
                    {t("Submit Answer", "उत्तर बुझाउनुहोस्")}
                  </button>
                ) : (
                  <div className="nt-explain-box">
                    <strong>
                      {selectedOption === activeLesson.quiz.answer
                        ? t("Correct!", "सही उत्तर!")
                        : t(
                            "Not quite — check the note below:",
                            "ठ्याक्कै मिलेन — तलको व्याख्या हेर्नुहोस्:"
                          )}
                    </strong>
                    <p>
                      {t(
                        activeLesson.quiz.explain.en,
                        activeLesson.quiz.explain.ne
                      )}
                    </p>
                  </div>
                )}
              </div>

              <div className="nt-lesson-nav">
                <button
                  type="button"
                  className="nt-btn-secondary"
                  disabled={lessonIdx === 0}
                  onClick={() => openLesson(activeCourse.id, lessonIdx - 1)}
                >
                  {t("← Previous", "← अघिल्लो")}
                </button>
                <button
                  type="button"
                  className="nt-btn-primary"
                  onClick={goNextLesson}
                >
                  {t("Next Lesson →", "अर्को पाठ →")}
                </button>
              </div>
            </article>
          </div>
        </main>
      )}

      {page === "roadmap" && (
        <main className="nt-section">
          <div className="nt-container">
            <div className="nt-section-head">
              <div>
                <h2>{t("Beginner-First Learning Roadmap", "बिगिनर-केन्द्रित सिकाइ रोडम्याप")}</h2>
                <p>
                  {t(
                    "Start from Beginner Foundation and move cleanly through each stage.",
                    "बिगिनर फाउन्डेसनबाट सुरु गरी हरेक चरण स्पष्ट रूपमा अघि बढ्नुहोस्।"
                  )}
                </p>
              </div>
              <button
                type="button"
                className="nt-btn-secondary"
                onClick={() => navigateTo("home")}
              >
                {t("← Home", "← होम")}
              </button>
            </div>

            <div className="nt-roadmap-detail-list">
              {[
                {
                  stage: t("Stage 1 · Beginner Foundation", "चरण १ · बिगिनर फाउन्डेसन"),
                  title: t("How to Apply for IPOs & NEPSE Basics", "आईपीओ कसरी भर्ने र नेप्से बेसिक्स"),
                  desc: t(
                    "Learn MeroShare IPO application, bank CRN & allotment rules, plus DEMAT, EDIS, and TMS order basics.",
                    "मेरोसेयरबाट आईपीओ भर्ने तरिका, बैंक CRN र बाँडफाँट नियमसँगै डिम्याट, EDIS र TMS अर्डर बुझ्नुहोस्।"
                  ),
                  courseId: "ipo-basics"
                },
                {
                  stage: t("Stage 2 · Company Fundamentals", "चरण २ · कम्पनीको आधारभूत अवस्था"),
                  title: t("Fundamental Analysis", "फन्डामेन्टल एनालाइसिस"),
                  desc: t(
                    "Understand company business, EPS, P/E ratio, reserves/debt, and bonus/cash dividends.",
                    "कम्पनीको व्यवसाय, EPS, P/E अनुपात, जगेडा/ऋण र बोनस/नगद लाभांश बुझ्नुहोस्।"
                  ),
                  courseId: "fundamental-analysis"
                },
                {
                  stage: t("Stage 3 · Charts & Levels", "चरण ३ · चार्ट र मूल्य तहहरू"),
                  title: t("Technicals, Candlesticks & Support/Resistance", "टेक्निकल, क्यान्डलस्टिक र सपोर्ट/रेजिस्टन्स"),
                  desc: t(
                    "Read green/red candles, wicks, trends, volume, moving averages, RSI, and support/resistance zones.",
                    "हरियो/रातो क्यान्डल, विक, ट्रेन्ड, भोल्युम, मुभिङ एभरेज, RSI र सपोर्ट/रेजिस्टन्स जोन चिन्नुहोस्।"
                  ),
                  courseId: "technical-analysis"
                },
                {
                  stage: t("Stage 4 · Protection & Discipline", "चरण ४ · सुरक्षा र अनुशासन"),
                  title: t("Risk Management, Psychology & Advanced Charts", "जोखिम व्यवस्थापन, साइकोलोजी र एडभान्स चार्ट"),
                  desc: t(
                    "Apply position sizing, stop-loss discipline, FOMO control, trade journaling, and pre-trade checklists.",
                    "पोजिसन साइज, स्टप-लस अनुशासन, FOMO नियन्त्रण, जर्नल र कारोबारअघिको चेकलिस्ट अपनाउनुहोस्।"
                  ),
                  courseId: "risk-management"
                }
              ].map((item) => (
                <div key={item.title} className="nt-roadmap-row">
                  <div>
                    <span className="nt-pill">{item.stage}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    className="nt-btn-primary"
                    onClick={() => openLesson(item.courseId, 0)}
                  >
                    {t("Start Stage →", "चरण सुरु गर्नुहोस् →")}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {page === "tools" && (
        <main className="nt-section">
          <div className="nt-container">
            <div className="nt-section-head">
              <div>
                <h2>
                  {t("Interactive Tools", "इन्टरएक्टिभ टूल्स")}
                </h2>
                <p>
                  {t(
                    "Choose an option below to open the tool you need.",
                    "आवश्यक टुल खोल्न तलको कुनै एउटा अप्सनमा क्लिक गर्नुहोस्।"
                  )}
                </p>
              </div>
              <button
                type="button"
                className="nt-btn-secondary"
                onClick={() => navigateTo("home")}
              >
                {t("← Home", "← होम")}
              </button>
            </div>

            <div className="nt-tool-selector-grid">
              <button
                type="button"
                className={`nt-tool-option-card ${
                  activeTool === "wacc" ? "selected" : ""
                }`}
                onClick={() =>
                  setActiveTool((prev) => (prev === "wacc" ? null : "wacc"))
                }
              >
                <span className="nt-tool-tag">{t("OPTION 01", "अप्सन ०१")}</span>
                <h3>{t("WACC & Profit/Loss Calculator", "WACC र नाफा/नोक्सान क्याल्कुलेटर")}</h3>
                <p>
                  {t(
                    "Calculate average share cost and estimated net return.",
                    "औसत खरिद मूल्य (WACC) र अनुमानित खुद नाफा/नोक्सान हिसाब गर्नुहोस्।"
                  )}
                </p>
                <span className="nt-link-arrow">
                  {activeTool === "wacc"
                    ? t("Hide Tool ↑", "बन्द गर्नुहोस् ↑")
                    : t("Open Calculator ↓", "खोल्नुहोस् ↓")}
                </span>
              </button>

              <button
                type="button"
                className={`nt-tool-option-card ${
                  activeTool === "ipo" ? "selected" : ""
                }`}
                onClick={() =>
                  setActiveTool((prev) => (prev === "ipo" ? null : "ipo"))
                }
              >
                <span className="nt-tool-tag">{t("OPTION 02", "अप्सन ०२")}</span>
                <h3>{t("IPO Allotment Simulator", "आईपीओ बाँडफाँट सिमुलेटर")}</h3>
                <p>
                  {t(
                    "Check blocked amount, sample lottery chance, and listing estimate.",
                    "रोक्का रकम, नमूना सम्भावना र सूचीकरण अनुमान अभ्यास गर्नुहोस्।"
                  )}
                </p>
                <span className="nt-link-arrow">
                  {activeTool === "ipo"
                    ? t("Hide Tool ↑", "बन्द गर्नुहोस् ↑")
                    : t("Open Simulator ↓", "खोल्नुहोस् ↓")}
                </span>
              </button>

              <button
                type="button"
                className={`nt-tool-option-card ${
                  activeTool === "candle" ? "selected" : ""
                }`}
                onClick={() =>
                  setActiveTool((prev) => (prev === "candle" ? null : "candle"))
                }
              >
                <span className="nt-tool-tag">{t("OPTION 03", "अप्सन ०३")}</span>
                <h3>{t("Candlestick & S&R Practice", "क्यान्डलस्टिक र सपोर्ट/रेजिस्टन्स अभ्यास")}</h3>
                <p>
                  {t(
                    "Inspect green/red candles, wicks, S&R lines, and trend slope.",
                    "हरियो/रातो क्यान्डल, विक, सपोर्ट/रेजिस्टन्स रेखा र ट्रेन्ड जाँच्नुहोस्।"
                  )}
                </p>
                <span className="nt-link-arrow">
                  {activeTool === "candle"
                    ? t("Hide Tool ↑", "बन्द गर्नुहोस् ↑")
                    : t("Open Chart Practice ↓", "खोल्नुहोस् ↓")}
                </span>
              </button>
            </div>

            {activeTool === "wacc" && (
              <div className="nt-calc-card nt-mt-lg">
                <div className="nt-panel-header">
                  <h3>{t("WACC & Net Profit Estimator", "WACC र खुद नाफा अनुमानक")}</h3>
                  <button
                    type="button"
                    className="nt-btn-secondary"
                    onClick={() => setActiveTool(null)}
                  >
                    {t("Close", "बन्द गर्नुहोस्")}
                  </button>
                </div>

                <div className="nt-form-2col">
                  <label>
                    {t("Initial Kitta", "सुरुवाती कित्ता")}
                    <input
                      type="number"
                      value={buyKitta}
                      onChange={(e) => setBuyKitta(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Initial Price (Rs.)", "सुरुवाती मूल्य (रु.)")}
                    <input
                      type="number"
                      value={buyRate}
                      onChange={(e) => setBuyRate(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Added Kitta", "थप कित्ता")}
                    <input
                      type="number"
                      value={extraKitta}
                      onChange={(e) => setExtraKitta(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Added Price (Rs.)", "थप मूल्य (रु.)")}
                    <input
                      type="number"
                      value={extraRate}
                      onChange={(e) => setExtraRate(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Planned Sell Price (Rs.)", "अनुमानित बिक्री मूल्य (रु.)")}
                    <input
                      type="number"
                      value={sellRate}
                      onChange={(e) => setSellRate(e.target.value)}
                    />
                  </label>
                </div>

                <div className="nt-result-box">
                  <div>
                    <span>{t("Total Kitta", "कुल कित्ता")}:</span>
                    <strong>{totalKitta}</strong>
                  </div>
                  <div>
                    <span>{t("WACC (Avg Cost)", "औसत लागत (WACC)")}:</span>
                    <strong>Rs. {wacc.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>{t("Est. Fees & Tax", "अनुमानित शुल्क र कर")}:</span>
                    <strong>
                      Rs. {(estBuyFee + estSellFee + estTax).toFixed(2)}
                    </strong>
                  </div>
                  <div>
                    <span>{t("Est. Net P&L", "अनुमानित खुद नाफा/घाटा")}:</span>
                    <strong className={netProfit >= 0 ? "pos" : "neg"}>
                      Rs. {netProfit.toFixed(2)}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeTool === "ipo" && (
              <div className="nt-calc-card nt-mt-lg">
                <div className="nt-panel-header">
                  <h3>{t("IPO Allotment Simulator", "आईपीओ बाँडफाँट सिमुलेटर")}</h3>
                  <button
                    type="button"
                    className="nt-btn-secondary"
                    onClick={() => setActiveTool(null)}
                  >
                    {t("Close", "बन्द गर्नुहोस्")}
                  </button>
                </div>

                <div className="nt-form-2col">
                  <label>
                    {t("Applied Kitta", "आवेदन कित्ता")}
                    <input
                      type="number"
                      step="10"
                      value={ipoUnits}
                      onChange={(e) => setIpoUnits(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Issue Price (Rs.)", "निष्कासन मूल्य (रु.)")}
                    <input
                      type="number"
                      value={ipoPrice}
                      onChange={(e) => setIpoPrice(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Sample Lottery Odds (%)", "नमूना सम्भावना (%)")}
                    <input
                      type="number"
                      value={allotmentChance}
                      onChange={(e) => setAllotmentChance(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Est. Listing Move (%)", "अनुमानित सूचीकरण उतारचढाव (%)")}
                    <input
                      type="number"
                      value={listingGainPct}
                      onChange={(e) => setListingGainPct(e.target.value)}
                    />
                  </label>
                </div>

                <button
                  type="button"
                  className="nt-btn-primary"
                  onClick={runIpoSim}
                >
                  {t("Simulate Allotment", "बाँडफाँट सिमुलेट गर्नुहोस्")}
                </button>

                {ipoResult && (
                  <div className="nt-result-box">
                    <div>
                      <span>{t("Blocked Amount", "रोक्का रकम")}:</span>
                      <strong>Rs. {ipoResult.appliedAmount.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span>{t("Result", "नतिजा")}:</span>
                      <strong>
                        {ipoResult.won
                          ? t(
                              `Allotted (${ipoResult.allottedKitta} kitta)`,
                              `सेयर पर्‍यो (${ipoResult.allottedKitta} कित्ता)`
                            )
                          : t("Not Allotted (Funds released)", "सेयर परेन (रकम फुकुवा)")}
                      </strong>
                    </div>
                    <div>
                      <span>{t("Est. Listing Price", "अनुमानित सूचीकरण मूल्य")}:</span>
                      <strong>Rs. {ipoResult.estListingPrice.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>{t("Est. Gain", "अनुमानित लाभ")}:</span>
                      <strong className={ipoResult.estGain >= 0 ? "pos" : "neg"}>
                        Rs. {ipoResult.estGain.toFixed(2)}
                      </strong>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTool === "candle" && (
              <div className="nt-mt-lg">{renderCandlestickChart(true)}</div>
            )}
          </div>
        </main>
      )}

      {page === "about" && (
        <main className="nt-section">
          <div className="nt-container nt-about-box">
            <h2>{t("About NepTrade", "NepTrade बारेमा")}</h2>
            <p>
              {t(
                "NepTrade is an educational learning hub created to explain IPO applications, NEPSE & TMS basics, company fundamentals, candlesticks, support/resistance, and risk management clearly in Nepali and English.",
                "NepTrade आईपीओ भर्ने तरिका, नेप्से र TMS बेसिक्स, कम्पनीको आधारभूत अवस्था, क्यान्डलस्टिक, सपोर्ट/रेजिस्टन्स र जोखिम व्यवस्थापन नेपाली र अंग्रेजी दुवै भाषामा सजिलै बुझाउन बनाइएको शैक्षिक प्लेटफर्म हो।"
              )}
            </p>
            <div className="nt-disclaimer-box">
              <strong>{t("Educational Disclaimer", "शैक्षिक अस्वीकरण")}</strong>
              <p>
                {t(
                  "All lessons, charts, and calculators on NepTrade are strictly for educational practice and do not constitute investment, legal, or financial advice.",
                  "NepTrade मा रहेका सबै पाठ, चार्ट र क्याल्कुलेटर शैक्षिक अभ्यासका लागि मात्र हुन्; यी लगानी, कानुनी वा वित्तीय सल्लाह होइनन्।"
                )}
              </p>
            </div>
          </div>
        </main>
      )}

      <footer className="nt-footer">
        <div className="nt-container nt-footer-grid">
          <div className="nt-footer-brand-col">
            <NepTradeLogo
              tagline={t("TRADE · LEARN · GROW", "सिकौँ · बुझौँ · अघि बढौँ")}
            />
            <p>
              {t(
                "Practical NEPSE & stock market learning in Nepali and English. Not financial advice.",
                "नेपाली र अंग्रेजीमा व्यावहारिक सेयर बजार सिकाइ। वित्तीय सल्लाह होइन।"
              )}
            </p>
          </div>

          <div className="nt-footer-col">
            <h4>{t("Learning & Roadmap", "सिकाइ र रोडम्याप")}</h4>
            <button type="button" onClick={() => navigateTo("home")}>
              {t("Home", "होम")}
            </button>
            <button type="button" onClick={() => navigateTo("roadmap")}>
              {t("Beginner Foundation Roadmap", "बिगिनर फाउन्डेसन रोडम्याप")}
            </button>
            <button type="button" onClick={() => navigateTo("courses")}>
              {t("All 9 Courses", "सबै ९ कोर्सहरू")}
            </button>
            <button type="button" onClick={() => openLesson("ipo-basics", 0)}>
              {t("How to Apply for IPO", "आईपीओ कसरी भर्ने")}
            </button>
            <button type="button" onClick={() => openLesson("nepse-basics", 0)}>
              {t("NEPSE & TMS Guide", "नेप्से र TMS गाइड")}
            </button>
          </div>

          <div className="nt-footer-col">
            <h4>{t("Interactive Tools", "इन्टरएक्टिभ टूल्स")}</h4>
            <button type="button" onClick={() => navigateTo("tools", null)}>
              {t("Tools Hub", "टूल्स हब")}
            </button>
            <button type="button" onClick={() => navigateTo("tools", "wacc")}>
              {t("WACC & Profit Calculator", "WACC र नाफा क्याल्कुलेटर")}
            </button>
            <button type="button" onClick={() => navigateTo("tools", "ipo")}>
              {t("IPO Allotment Simulator", "आईपीओ बाँडफाँट सिमुलेटर")}
            </button>
            <button type="button" onClick={() => navigateTo("tools", "candle")}>
              {t("Candlestick & S&R Practice", "क्यान्डलस्टिक र S&R अभ्यास")}
            </button>
          </div>

          <div className="nt-footer-col">
            <h4>{t("Key Topics & Info", "मुख्य विषय र जानकारी")}</h4>
            <button type="button" onClick={() => openLesson("fundamental-analysis", 0)}>
              {t("Fundamental Analysis", "फन्डामेन्टल एनालाइसिस")}
            </button>
            <button type="button" onClick={() => openLesson("candlestick-patterns", 0)}>
              {t("Candlestick Patterns", "क्यान्डलस्टिक प्याटर्न")}
            </button>
            <button type="button" onClick={() => openLesson("risk-management", 0)}>
              {t("Risk Management", "रिस्क म्यानेजमेन्ट")}
            </button>
            <button type="button" onClick={() => navigateTo("about")}>
              {t("About & Disclaimer", "बारेमा र अस्वीकरण")}
            </button>
          </div>
        </div>

        <div className="nt-container nt-footer-bottom">
          <span>
            © {new Date().getFullYear()} NepTrade ·{" "}
            {t("Educational Platform", "शैक्षिक प्लेटफर्म")}
          </span>
          <span>
            {t(
              "For learning only — not investment advice.",
              "सिकाइका लागि मात्र — लगानी सल्लाह होइन।"
            )}
          </span>
        </div>
      </footer>
    </div>
  );
}