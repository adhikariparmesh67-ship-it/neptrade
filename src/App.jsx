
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
          en: "First ensure your DEMAT account is active and linked with a bank that provides CRN for IPO applications. Log in to MeroShare, open 'My ASBA', choose the open IPO, select your bank, enter CRN, specify kitta (usually starting at 10), enter your PIN, and submit.",
          ne: "पहिले आफ्नो डिम्याट खाता सक्रिय छ कि छैन र आईपीओका लागि CRN नम्बर दिने बैंक जोडिएको छ कि छैन हेर्नुहोस्। त्यसपछि मेरोसेयरमा लगइन गरी 'My ASBA' मा जानुहोस्, खुलेको आईपीओ छान्नुहोस्, बैंक र CRN नम्बर राख्नुहोस्, कित्ता (सामान्यतया १० कित्ताबाट) लेख्नुहोस्, PIN राखेर आवेदन बुझाउनुहोस्।"
        },
        example: {
          en: "For a Rs. 100 face-value IPO, applying for 10 kitta requires Rs. 1,000 blocked in your chosen bank account—not spent unless allotted.",
          ne: "रु. १०० अंकित मूल्यको आईपीओमा १० कित्ता भर्दा रोजेको बैंक खातामा रु. १,००० रोक्का हुन्छ; सेयर नपरेमा रकम खर्च हुँदैन।"
        },
        quiz: {
          q: {
            en: "Where do you submit an online IPO application in Nepal?",
            ne: "नेपालमा अनलाइन आईपीओ आवेदन कहाँबाट बुझाइन्छ?"
          },
          options: [
            "MeroShare (My ASBA) using bank CRN & PIN",
            "Directly on the stock chart page",
            "Through a tax office form"
          ],
          answer: 0,
          explain: {
            en: "Applicants use MeroShare's My ASBA section with their bank account, CRN, and transaction PIN.",
            ne: "मेरोसेयरको My ASBA मा बैंक खाता, CRN नम्बर र PIN प्रयोग गरी आईपीओ आवेदन बुझाइन्छ।"
          }
        }
      },
      {
        title: {
          en: "What Happens After Applying? (CRN Block & Allotment)",
          ne: "आवेदन दिएपछि के हुन्छ? (रकम रोक्का र बाँडफाँट)"
        },
        body: {
          en: "After submitting, keep your application receipt/screenshot. When the issue closes, allotment takes place. In oversubscribed general IPOs, 10-kitta shares are usually distributed by lottery. Unallotted money is released back into your bank balance.",
          ne: "आवेदन दिएपछि विवरण सुरक्षित राख्नुहोस्। निष्कासन बन्द भएपछि बाँडफाँट हुन्छ। मागभन्दा बढी आवेदन परेमा सामान्यतया १० कित्ताका दरले गोलाप्रथाबाट बाँडफाँट हुन्छ र नपरेको रकम बैंक खातामै फुकुवा हुन्छ।"
        },
        example: {
          en: "If 18 lakh people apply for 2.2 lakh shares, roughly 22,000 applicants receive 10 shares each, and the rest get their blocked amount freed.",
          ne: "२.२ लाख कित्ताका लागि १८ लाख आवेदन परे करिब २२ हजार आवेदकलाई १०-१० कित्ता पर्छ र अरूको रोक्का रकम फुकुवा हुन्छ।"
        },
        quiz: {
          q: {
            en: "What happens to blocked money if your IPO is not allotted?",
            ne: "आईपीओ नपरेमा रोक्का भएको रकम के हुन्छ?"
          },
          options: [
            "It is released back in your bank account",
            "It is permanently lost",
            "It turns into loan debt"
          ],
          answer: 0,
          explain: {
            en: "Unallotted application funds are released in your bank account after allotment.",
            ne: "आईपीओ नपरेमा बाँडफाँटपछि बैंक खातामा रोक्का रहेको रकम फुकुवा हुन्छ।"
          }
        }
      },
      {
        title: {
          en: "Checking Allotment & DEMAT Credit",
          ne: "नतिजा हेर्ने र डिम्याटमा सेयर आउने प्रक्रिया"
        },
        body: {
          en: "Once allotted, check result status on MeroShare ('Application Report'). After allotment and listing formalities, credited shares appear in your DEMAT / Portfolio section.",
          ne: "बाँडफाँट भएपछि मेरोसेयरको 'Application Report' मा नतिजा हेर्न सकिन्छ। प्रक्रिया पूरा भएपछि सेयर डिम्याट/पोर्टफोलियोमा देखिन्छ।"
        },
        example: {
          en: "Always verify both allotment status and DEMAT reflection before planning any secondary sale.",
          ne: "दोस्रो बजारमा बिक्रीको योजना बनाउनुअघि नतिजा र डिम्याटमा सेयर आएको कुरा पक्का गर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "In MeroShare, where can you check IPO application & allotment status?",
            ne: "मेरोसेयरमा आईपीओ आवेदन र बाँडफाँटको अवस्था कहाँ हेर्न सकिन्छ?"
          },
          options: ["Application Report", "Chart Indicators", "Dividend Tax Calculator"],
          answer: 0,
          explain: {
            en: "MeroShare's Application Report shows your submitted applications and allotment status.",
            ne: "मेरोसेयरको Application Report बाट आवेदन र बाँडफाँटको विवरण हेर्न सकिन्छ।"
          }
        }
      },
      {
        title: {
          en: "Listing Day & Secondary Market Trading",
          ne: "सूचीकरणको दिन र दोस्रो बजारमा कारोबार"
        },
        body: {
          en: "After NEPSE listing, you can hold shares for long-term or sell through a broker's TMS account. Avoid panic buying or emotional selling purely on first-day noise.",
          ne: "नेप्सेमा सूचीकरण भएपछि सेयर लामो समय राख्न वा ब्रोकरको TMS बाट बेच्न सकिन्छ। पहिलो दिनको हल्लामा मात्र परेर हतारमा किन्ने वा बेच्ने गल्ती नगर्नुहोस्।"
        },
        example: {
          en: "Decide beforehand whether you want to hold a company based on business quality or sell at a planned target.",
          ne: "कम्पनीको व्यवसाय हेरेर राख्ने हो कि तय गरेको लक्ष्यमा बेच्ने हो भन्ने कुरा पहिले नै सोच्नुहोस्।"
        },
        quiz: {
          q: {
            en: "How do you sell allotted shares after listing on NEPSE?",
            ne: "नेप्सेमा सूचीकरण भएपछि परेको सेयर कसरी बेच्न सकिन्छ?"
          },
          options: [
            "Through a broker TMS account (and EDIS on MeroShare)",
            "By filling another IPO form",
            "By calling the bank CRN desk"
          ],
          answer: 0,
          explain: {
            en: "Listed shares are sold via TMS and transferred on time using MeroShare EDIS.",
            ne: "सूचीकृत सेयर TMS बाट बिक्री गरिन्छ र मेरोसेयरको EDIS बाट हस्तान्तरण गर्नुपर्छ।"
          }
        }
      },
      {
        title: {
          en: "Reading Prospectus Before Investing",
          ne: "लगानीअघि विवरणपत्र (Prospectus) बुझ्ने तरिका"
        },
        body: {
          en: "Every IPO publishes a prospectus showing project status, debt, revenue plans, and risk factors. Reading key highlights builds realistic expectations.",
          ne: "हरेक आईपीओको विवरणपत्रमा परियोजनाको अवस्था, ऋण, आम्दानीको योजना र जोखिम लेखिएको हुन्छ। मुख्य बुँदा पढ्दा यथार्थपरक बुझाइ बन्छ।"
        },
        example: {
          en: "Check whether a hydropower project is already generating power or still under construction.",
          ne: "जलविद्युत कम्पनीको आयोजना सञ्चालनमा आइसकेको छ कि निर्माणाधीन छ भन्ने कुरा विवरणपत्रबाट बुझ्न सकिन्छ।"
        },
        quiz: {
          q: {
            en: "Why is reading the IPO prospectus helpful?",
            ne: "आईपीओ विवरणपत्र पढ्नु किन फाइदाजनक हुन्छ?"
          },
          options: [
            "It explains company details, plans, and risk factors",
            "It guarantees listing price double",
            "It replaces DEMAT registration"
          ],
          answer: 0,
          explain: {
            en: "The prospectus provides official disclosures about operations, finances, and risks.",
            ne: "विवरणपत्रले कम्पनीको काम, वित्तीय योजना र जोखिमबारे आधिकारिक जानकारी दिन्छ।"
          }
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
          en: "In the secondary market, investors buy and sell already-listed shares among themselves through licensed brokers on NEPSE.",
          ne: "दोस्रो बजारमा पहिले नै सूचीकृत भइसकेका सेयरहरू लाइसेन्सप्राप्त ब्रोकरमार्फत लगानीकर्ताबीच किनबेच हुन्छन्।"
        },
        example: {
          en: "When more buyers step in with strong demand, prices tend to move upward; heavy supply pushes prices down.",
          ne: "खरिद माग बलियो हुँदा मूल्य माथि जान सक्छ भने बिक्री चाप बढ्दा मूल्य तल झर्न सक्छ।"
        },
        quiz: {
          q: {
            en: "What happens in the NEPSE secondary market?",
            ne: "नेप्से दोस्रो बजारमा के हुन्छ?"
          },
          options: [
            "Trading of already-listed shares through brokers",
            "Printing new currency notes",
            "Fixing bank interest rates"
          ],
          answer: 0,
          explain: {
            en: "The secondary market facilitates buying and selling of listed shares.",
            ne: "दोस्रो बजारमा सूचीकृत सेयरहरूको खरिद-बिक्री कारोबार हुन्छ।"
          }
        }
      },
      {
        title: { en: "TMS Orders, Limit Price & EDIS", ne: "TMS अर्डर, लिमिट मूल्य र EDIS" },
        body: {
          en: "In TMS, use limit orders to control your buy or sell price. If you sell shares, complete EDIS on MeroShare promptly so delivery is on time.",
          ne: "TMS मा आफ्नो खरिद वा बिक्री मूल्य नियन्त्रण गर्न लिमिट अर्डर प्रयोग गर्नुहोस्। सेयर बेचेपछि समयमै मेरोसेयरमा EDIS पूरा गर्नुहोस्।"
        },
        example: {
          en: "Instead of chasing a fast-moving candle at any price, place a limit order at your planned level.",
          ne: "छिटो चलिरहेको मूल्यमा जथाभावी अर्डर राख्नुभन्दा आफूले सोचेको स्तरमा लिमिट अर्डर राख्नु व्यवस्थित हुन्छ।"
        },
        quiz: {
          q: {
            en: "What must a seller remember after selling shares in TMS?",
            ne: "TMS मा सेयर बेचेपछि बिक्रेताले के गर्न बिर्सनु हुँदैन?"
          },
          options: [
            "Complete EDIS in MeroShare on time",
            "Apply for a new IPO immediately",
            "Delete DEMAT details"
          ],
          answer: 0,
          explain: {
            en: "Timely EDIS in MeroShare transfers sold shares for settlement.",
            ne: "राफसाफका लागि समयमै मेरोसेयरमा EDIS गर्नुपर्छ।"
          }
        }
      },
      {
        title: { en: "Broker Commission, Fees & Capital Gains Tax", ne: "ब्रोकर कमिसन, शुल्क र पुँजीगत लाभकर" },
        body: {
          en: "Every trade involves statutory charges and broker commission, and selling at a net gain involves capital gains tax.",
          ne: "हरेक कारोबारमा नियामकीय शुल्क र ब्रोकर कमिसन लाग्छ, अनि नाफामा सेयर बेच्दा पुँजीगत लाभकर लाग्छ।"
        },
        example: {
          en: "Use the WACC & Net Profit calculator in Tools to estimate net return after fees and tax.",
          ne: "शुल्क र कर कटाएर कति खुद नाफा रहन्छ भन्ने अनुमान गर्न Tools मा रहेको क्याल्कुलेटर प्रयोग गर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "What reduces your gross sale amount when selling shares at a profit?",
            ne: "नाफामा सेयर बेच्दा कुल बिक्री रकमबाट के-के घट्छ?"
          },
          options: [
            "Broker commission, regulatory fees, and capital gains tax",
            "Nothing is deducted",
            "Only your DEMAT PIN"
          ],
          answer: 0,
          explain: {
            en: "Transaction fees, commissions, and applicable tax on gain determine net proceeds.",
            ne: "कारोबार शुल्क, कमिसन र नाफामा लाग्ने कर कटाएर खुद रकम आउँछ।"
          }
        }
      },
      {
        title: { en: "Circuit Limits & Volatility", ne: "सर्किट सीमा र मूल्य उतारचढाव" },
        body: {
          en: "Daily price movement limits curb extreme spikes or drops in a single session, reminding traders not to panic on sharp moves.",
          ne: "दैनिक मूल्य सीमाहरूले एकै दिनको अत्यधिक उछाल वा गिरावटलाई रोक्छन्, जसले तीव्र चालमा आत्तिन नपर्ने सिकाउँछ।"
        },
        example: {
          en: "Upper or lower circuit days can make liquidity thin—plan entries and exits calmly.",
          ne: "सर्किट लागेका दिनमा खरिद-बिक्रीको चाप असामान्य हुन सक्छ, त्यसैले शान्त भएर योजना बनाउनुहोस्।"
        },
        quiz: {
          q: {
            en: "Why do daily circuit limits exist?",
            ne: "दैनिक सर्किट सीमा किन राखिएको हुन्छ?"
          },
          options: [
            "To limit extreme single-day price swings",
            "To lock share prices forever",
            "To cancel all trades"
          ],
          answer: 0,
          explain: {
            en: "Circuit limits restrain excessive single-day price volatility.",
            ne: "सर्किट सीमाले एकै दिनको अत्यधिक मूल्य उतारचढावलाई नियन्त्रण गर्छ।"
          }
        }
      },
      {
        title: { en: "Staying Safe From Social Media Tips", ne: "सामाजिक सञ्जालका हल्लाबाट सुरक्षित रहने तरिका" },
        body: {
          en: "Tips shared in groups often circulate after prices have already moved. Build the habit of checking data and your own risk limit.",
          ne: "समूह वा सामाजिक सञ्जालमा आउने टिप्स प्रायः मूल्य धेरै बढिसकेपछि फैलिन्छन्। आफैँ तथ्य जाँच्ने र जोखिम सीमा तोक्ने बानी बसाल्नुहोस्।"
        },
        example: {
          en: "Ask yourself: 'If this drops 10% tomorrow, what is my plan?' before clicking Buy.",
          ne: "किन्नुअघि आफैँलाई सोध्नुहोस्: 'भोलि यो १०% घटेमा मेरो योजना के हो?'"
        },
        quiz: {
          q: {
            en: "Before buying any stock mentioned online, what should you do?",
            ne: "अनलाइनमा चर्चा भएको सेयर किन्नुअघि के गर्नुपर्छ?"
          },
          options: [
            "Check fundamentals/chart structure and your risk limit",
            "Buy with borrowed money immediately",
            "Skip checking price"
          ],
          answer: 0,
          explain: {
            en: "Independent analysis and risk planning protect you from late hype entries.",
            ne: "आफ्नै विश्लेषण र जोखिम योजनाले ढिलो र हतारको खरिदबाट जोगाउँछ।"
          }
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
          en: "A stock is a partial ownership stake in a real business. Look at how the company earns money, its customers, and sector trends.",
          ne: "सेयर भनेको वास्तविक व्यवसायको एउटा हिस्सा हो। कम्पनीले कसरी आम्दानी गर्छ, ग्राहक को हुन् र क्षेत्रको अवस्था कस्तो छ भन्ने हेर्नुहोस्।"
        },
        example: {
          en: "A hydropower company's revenue depends on generation capacity and power sales, while banks depend on lending, deposits, and asset quality.",
          ne: "जलविद्युतको आम्दानी विद्युत उत्पादन र बिक्रीमा निर्भर हुन्छ भने बैंकको अवस्था कर्जा, निक्षेप र कर्जाको गुणस्तरमा भर पर्छ।"
        },
        quiz: {
          q: {
            en: "What does owning a share represent?",
            ne: "सेयरको स्वामित्वले के जनाउँछ?"
          },
          options: [
            "Partial ownership in a company",
            "A fixed bank savings account",
            "Guaranteed zero risk"
          ],
          answer: 0,
          explain: {
            en: "Shares represent ownership units in a company.",
            ne: "सेयरले कम्पनीको स्वामित्वको अंश जनाउँछ।"
          }
        }
      },
      {
        title: { en: "EPS & Quarterly Earnings Quality", ne: "EPS र त्रैमासिक आम्दानीको गुणस्तर" },
        body: {
          en: "Earnings Per Share (EPS) shows net profit per share. Compare recurring operational profit rather than one-off accounting adjustments.",
          ne: "EPS ले प्रतिसेयर खुद नाफा देखाउँछ। एकपटक मात्र आउने आम्दानीभन्दा नियमित व्यवसायको नाफा हेर्नु बढी विश्वसनीय हुन्छ।"
        },
        example: {
          en: "Rising EPS supported by core operations is stronger than a sudden spike from non-core items.",
          ne: "मुख्य व्यवसायबाट बढेको EPS गैर-मुख्य आम्दानीबाट उफ्रिएको EPS भन्दा बढी बलियो मानिन्छ।"
        },
        quiz: {
          q: {
            en: "What is more reliable when reviewing EPS?",
            ne: "EPS समीक्षा गर्दा के बढी भरपर्दो हुन्छ?"
          },
          options: [
            "Consistent core business earnings",
            "Unverified rumors",
            "Ignoring losses"
          ],
          answer: 0,
          explain: {
            en: "Sustainable core operating earnings reflect true business strength.",
            ne: "दिगो मुख्य व्यवसायको आम्दानीले वास्तविक अवस्था देखाउँछ।"
          }
        }
      },
      {
        title: { en: "P/E Ratio in Context", ne: "सन्दर्भसहित P/E अनुपात बुझ्ने तरिका" },
        body: {
          en: "Price-to-Earnings (P/E) divides share price by EPS. Always compare P/E with peers in the same sector and growth prospects.",
          ne: "सेयर मूल्यलाई EPS ले भाग गर्दा P/E अनुपात आउँछ। यसलाई सधैँ उही क्षेत्रका अरू कम्पनी र वृद्धिको सम्भावनासँग दाँजेर हेर्नुहोस्।"
        },
        example: {
          en: "A high P/E may reflect high growth expectations or overvaluation—check earnings growth to judge which.",
          ne: "उच्च P/E ले उच्च वृद्धिको अपेक्षा वा महँगो मूल्याङ्कन दुवै देखाउन सक्छ—नाफा वृद्धिसँग दाँजेर बुझ्नुहोस्।"
        },
        quiz: {
          q: {
            en: "How is the basic P/E ratio calculated?",
            ne: "सामान्य P/E अनुपात कसरी निकालिन्छ?"
          },
          options: [
            "Share Price divided by EPS",
            "EPS multiplied by Share Price",
            "Total kitta minus cash"
          ],
          answer: 0,
          explain: {
            en: "P/E ratio equals current share price divided by earnings per share (EPS).",
            ne: "सेयर मूल्यलाई EPS ले भाग गर्दा P/E अनुपात प्राप्त हुन्छ।"
          }
        }
      },
      {
        title: { en: "Reserves, Debt & Financial Cushion", ne: "जगेडा कोष, ऋण र वित्तीय सुरक्षा" },
        body: {
          en: "Strong reserves and manageable debt help a company handle tough cycles without heavy interest strain.",
          ne: "बलियो जगेडा कोष र धान्न सकिने ऋणले कठिन समयमा कम्पनीलाई ब्याजको चापबाट जोगाउँछ।"
        },
        example: {
          en: "Before buying, check whether interest expenses are eating up most of operating profit.",
          ne: "किन्नुअघि सञ्चालन नाफाको धेरै हिस्सा ब्याज खर्चमै त सकिँदैन भन्ने हेर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "Why examine debt alongside earnings?",
            ne: "नाफासँगै ऋणको अवस्था किन हेर्नुपर्छ?"
          },
          options: [
            "Heavy debt and interest costs can strain profits",
            "Debt always increases share price",
            "Debt has no impact on companies"
          ],
          answer: 0,
          explain: {
            en: "High debt loads can increase interest burden and financial risk.",
            ne: "अत्यधिक ऋणले ब्याज भार र वित्तीय जोखिम बढाउन सक्छ।"
          }
        }
      },
      {
        title: { en: "Bonus Shares, Cash Dividend & WACC", ne: "बोनस सेयर, नगद लाभांश र WACC" },
        body: {
          en: "Bonus shares add extra kitta and adjust your cost basis; cash dividend gives direct cash. Update your WACC after bonus allotments.",
          ne: "बोनस सेयरले कित्ता थप्छ र लागत समायोजन गर्छ; नगद लाभांशले सिधै रकम दिन्छ। बोनसपछि आफ्नो WACC अद्यावधिक राख्नुहोस्।"
        },
        example: {
          en: "Use the WACC calculator in Tools whenever you add shares or track average cost.",
          ne: "थप सेयर जोड्दा वा औसत लागत हिसाब गर्दा Tools मा रहेको WACC क्याल्कुलेटर प्रयोग गर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "What should you update after receiving bonus shares?",
            ne: "बोनस सेयर पाएपछि के अद्यावधिक गर्नुपर्छ?"
          },
          options: [
            "Total share quantity and adjusted average cost (WACC)",
            "Your bank CRN PIN",
            "NEPSE trading hours"
          ],
          answer: 0,
          explain: {
            en: "Bonus shares increase share count and adjust your weighted average cost.",
            ne: "बोनस सेयरले सेयर संख्या बढाउँछ र औसत लागत समायोजन गर्छ।"
          }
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
        body: {
          en: "Uptrends form higher highs and higher lows; downtrends form lower highs and lower lows. Structure shows who currently has control.",
          ne: "अपट्रेन्डमा माथिल्ला उच्च र तल्ला उच्च बन्छन्; डाउनट्रेन्डमा तल्ला निम्न बन्छन्। संरचनाले हाल कसको नियन्त्रण छ भन्ने देखाउँछ।"
        },
        example: {
          en: "If price keeps making lower highs and breaking support lows, trend pressure is downward.",
          ne: "मूल्यले लगातार तल्ला उच्च बनाउँदै सपोर्ट तोड्छ भने ट्रेन्डको दबाब तलतिर छ भन्ने बुझिन्छ।"
        },
        quiz: {
          q: {
            en: "What does a sequence of higher highs and higher lows indicate?",
            ne: "लगातार माथिल्ला उच्च र तल्ला उच्च बन्नुले के संकेत गर्छ?"
          },
          options: ["Uptrend structure", "Downtrend structure", "Closed market"],
          answer: 0,
          explain: {
            en: "Higher highs and higher lows define an upward trend.",
            ne: "माथिल्ला उच्च र तल्ला उच्च बन्दै जानु अपट्रेन्डको पहिचान हो।"
          }
        }
      },
      {
        title: { en: "Volume: Measuring Conviction", ne: "भोल्युम: सहभागिता र बल जाँच्ने तरिका" },
        body: {
          en: "Volume tells you how many shares traded. Strong moves backed by expanding volume carry more weight than quiet drifts.",
          ne: "भोल्युमले कति सेयर किनबेच भयो भन्ने देखाउँछ। बढ्दो भोल्युमसहितको चाल शान्त चालभन्दा बढी अर्थपूर्ण हुन्छ।"
        },
        example: {
          en: "Check the NEPSE Learning Chart on Home to see how price bars behave across sessions.",
          ne: "होमपेजको NEPSE Learning Chart मा विभिन्न अवधिको मूल्य चाल कस्तो देखिन्छ भन्ने हेर्न सक्नुहुन्छ।"
        },
        quiz: {
          q: {
            en: "What does volume measure on a chart?",
            ne: "चार्टमा भोल्युमले के मापन गर्छ?"
          },
          options: [
            "Number of shares traded",
            "Company dividend tax",
            "IPO lottery number"
          ],
          answer: 0,
          explain: {
            en: "Volume measures trading activity / share quantity exchanged.",
            ne: "भोल्युमले कारोबार भएको सेयर संख्या र सहभागिता मापन गर्छ।"
          }
        }
      },
      {
        title: { en: "Moving Averages for Trend Clarity", ne: "ट्रेन्ड स्पष्ट पार्न मुभिङ एभरेज" },
        body: {
          en: "Moving averages smooth daily noise so you see the underlying direction without getting shaken by every small wiggle.",
          ne: "मुभिङ एभरेजले साना उतारचढाव सहज बनाएर मुख्य दिशा देखाउँछ, जसले साना हल्लामा आत्तिन दिँदैन।"
        },
        example: {
          en: "In choppy sideways markets, moving averages can cross frequently—combine them with price zones.",
          ne: "साइडवेज बजारमा मुभिङ एभरेज बारम्बार काटिन सक्छ—त्यसैले मूल्य जोनसँगै मिलाएर हेर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "How do moving averages help chart readers?",
            ne: "मुभिङ एभरेजले चार्ट हेर्न कसरी मद्दत गर्छ?"
          },
          options: [
            "They smooth price noise to show trend direction",
            "They calculate WACC automatically",
            "They replace stop-loss"
          ],
          answer: 0,
          explain: {
            en: "Moving averages smooth fluctuations to clarify trend direction.",
            ne: "मुभिङ एभरेजले उतारचढाव सहज बनाएर ट्रेन्डको दिशा देखाउँछ।"
          }
        }
      },
      {
        title: { en: "RSI Momentum Basics", ne: "RSI मोमेन्टम बेसिक्स" },
        body: {
          en: "RSI tracks recent gain vs. loss momentum. Overbought/oversold readings show momentum extremes, not automatic reversal buttons.",
          ne: "RSI ले हालको बढाइ र घटाइको गति नाप्छ। उच्च वा न्यून स्तरले गतिको अवस्था देखाउँछ, तुरुन्तै उल्टिने ग्यारेन्टी दिँदैन।"
        },
        example: {
          en: "In a strong uptrend, RSI can stay elevated longer than beginners expect.",
          ne: "बलियो अपट्रेन्डमा RSI सुरुवाती सिकारुले सोचेभन्दा लामो समय माथिल्लो स्तरमै रहन सक्छ।"
        },
        quiz: {
          q: {
            en: "How should RSI be used in chart analysis?",
            ne: "चार्ट विश्लेषणमा RSI लाई कसरी प्रयोग गर्नुपर्छ?"
          },
          options: [
            "As a momentum tool alongside price action",
            "As the sole reason to ignore risk",
            "To predict dividend dates"
          ],
          answer: 0,
          explain: {
            en: "RSI works best alongside price structure and risk rules.",
            ne: "RSI लाई मूल्य संरचना र जोखिम नियमसँगै राखेर हेर्दा उपयुक्त हुन्छ।"
          }
        }
      },
      {
        title: { en: "Planning Entry, Target & Stop-Loss", ne: "प्रवेश, लक्ष्य र स्टप-लस योजना" },
        body: {
          en: "Never enter a chart setup without knowing where you are wrong (stop-loss) and where your logical target zone sits.",
          ne: "आफ्नो विश्लेषण कहाँ गलत हुन्छ (स्टप-लस) र तार्किक लक्ष्य कहाँ छ भन्ने नबुझी चार्ट सेटअपमा नपस्नुहोस्।"
        },
        example: {
          en: "Switch to the 'Trend' tab on the Home chart to visualize directional slope cleanly.",
          ne: "होमपेजको चार्टमा 'Trend' ट्याब थिचेर ट्रेन्डको ढाल सफासँग हेर्न सक्नुहुन्छ।"
        },
        quiz: {
          q: {
            en: "What should be decided before entering a technical trade?",
            ne: "टेक्निकल कारोबारमा पस्नुअघि के तय गर्नुपर्छ?"
          },
          options: [
            "Invalidation / stop-loss level and position risk",
            "Nothing—decide after price drops",
            "Maximum emotional urge"
          ],
          answer: 0,
          explain: {
            en: "Pre-planned stop-loss and risk sizing keep downside controlled.",
            ne: "पहिले नै तय गरिएको स्टप-लस र जोखिमले सम्भावित घाटालाई नियन्त्रणमा राख्छ।"
          }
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
        body: {
          en: "A green (bullish) candle means the closing price ended above the opening price; a red (bearish) candle means it closed below the open.",
          ne: "हरियो (बुलिस) क्यान्डलमा क्लोजिङ मूल्य ओपनिङभन्दा माथि बन्द हुन्छ; रातो (बेयरिस) क्यान्डलमा ओपनिङभन्दा तल बन्द हुन्छ।"
        },
        example: {
          en: "Open 3,240 and Close 3,310 creates a green candle; Open 3,340 and Close 3,250 creates a red candle.",
          ne: "ओपन ३,२४० र क्लोज ३,३१० भए हरियो क्यान्डल बन्छ; ओपन ३,३४० र क्लोज ३,२५० भए रातो क्यान्डल बन्छ।"
        },
        quiz: {
          q: {
            en: "What does a green candle body show?",
            ne: "हरियो क्यान्डल बडीले के देखाउँछ?"
          },
          options: [
            "Close ended higher than Open",
            "Close ended lower than Open",
            "Zero shares traded"
          ],
          answer: 0,
          explain: {
            en: "A green candle indicates the period closed above its opening price.",
            ne: "हरियो क्यान्डलले ओपनिङ मूल्यभन्दा माथि क्लोज भएको देखाउँछ।"
          }
        }
      },
      {
        title: { en: "Wicks (Shadows) & Rejection", ne: "विक्स (छायाँ) र मूल्य अस्वीकृति" },
        body: {
          en: "Thin lines above and below the body show the session high and low. Long wicks often show intra-period push and rejection.",
          ne: "बडीभन्दा माथि र तलका पातला रेखाले उच्च र न्यून मूल्य देखाउँछन्। लामा विकले उक्त अवधिमा मूल्य धकेलिएर फर्किएको संकेत दिन्छन्।"
        },
        example: {
          en: "A long lower wick near support shows sellers pushed down during the session, but buyers lifted price back up.",
          ne: "सपोर्ट नजिक लामो तल्लो विक बनेमा बिक्रेताले तल झारे पनि खरिदकर्ताले मूल्य माथि तानेको देखिन्छ।"
        },
        quiz: {
          q: {
            en: "What do the upper and lower wicks show?",
            ne: "माथिल्लो र तल्लो विकले के देखाउँछन्?"
          },
          options: [
            "Highest and lowest prices reached during the period",
            "Company profit margin",
            "Brokerage fee"
          ],
          answer: 0,
          explain: {
            en: "Wicks mark the high and low extremes of that candle's timeframe.",
            ne: "विकले त्यो अवधिको उच्च र न्यून मूल्य सीमा देखाउँछ।"
          }
        }
      },
      {
        title: { en: "Hammer & Shooting Star", ne: "ह्यामर र सुटिङ स्टार" },
        body: {
          en: "A hammer has a compact body with a long lower wick; a shooting star shows upper rejection after a push higher.",
          ne: "ह्यामरमा सानो बडी र लामो तल्लो विक हुन्छ; सुटिङ स्टारले माथि गएपछि माथिल्लो तहबाट अस्वीकृति देखाउँछ।"
        },
        example: {
          en: "Click 'Candles' in the Tools practice section to inspect green/red candles and wicks side by side.",
          ne: "Tools को प्राक्टिस सेक्सनमा गई हरियो/रातो क्यान्डल र विक सँगसँगै हेर्न सक्नुहुन्छ।"
        },
        quiz: {
          q: {
            en: "What is a key feature of a hammer candle?",
            ne: "ह्यामर क्यान्डलको मुख्य विशेषता के हो?"
          },
          options: [
            "Small body with a long lower wick",
            "Only a flat straight line",
            "No opening or closing price"
          ],
          answer: 0,
          explain: {
            en: "A hammer typically displays a small body and a noticeably longer lower wick.",
            ne: "ह्यामरमा सानो बडी र तुलनात्मक रूपमा लामो तल्लो विक हुन्छ।"
          }
        }
      },
      {
        title: { en: "Bullish & Bearish Engulfing Clues", ne: "बुलिस र बेयरिस इन्गल्फिङ संकेत" },
        body: {
          en: "When a strong candle's body engulfs the prior opposite candle's body, it shows a notable shift in short-term momentum.",
          ne: "बलियो क्यान्डलको बडीले अघिल्लो विपरीत क्यान्डलको बडीलाई ढाक्दा छोटो अवधिको गतिमा परिवर्तन देखिन सक्छ।"
        },
        example: {
          en: "Always look at the next candle for confirmation rather than acting on a single bar alone.",
          ne: "एउटै क्यान्डलका भरमा नहिँडी अर्को क्यान्डलबाट पनि पुष्टि हेर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "Why check the following candle after a pattern forms?",
            ne: "प्याटर्न बनेपछि अर्को क्यान्डल किन हेर्नुपर्छ?"
          },
          options: [
            "To confirm follow-through and reduce false signals",
            "Because candles never repeat",
            "To skip stop-loss"
          ],
          answer: 0,
          explain: {
            en: "Follow-through helps confirm whether momentum actually continues.",
            ne: "अर्को क्यान्डलले गति साँच्चै अघि बढेको हो कि होइन भन्ने पुष्टि गर्न सघाउँछ।"
          }
        }
      },
      {
        title: { en: "Never Trade Candles in Isolation", ne: "क्यान्डललाई एक्लै हेरेर मात्र निर्णय नगर्ने" },
        body: {
          en: "A candle pattern is a clue, not a crystal ball. Its value increases when aligned with trend direction, support/resistance, and risk rules.",
          ne: "क्यान्डल प्याटर्न एउटा संकेत मात्र हो। ट्रेन्ड, सपोर्ट/रेजिस्टन्स र जोखिम नियमसँग मिलेमा यसको महत्व अझ बढ्छ।"
        },
        example: {
          en: "A bullish candle inside a clear support zone carries stronger context than random mid-range noise.",
          ne: "जथाभावी बीचमा बन्नेभन्दा स्पष्ट सपोर्ट जोनभित्र बन्ने बुलिस क्यान्डलको सन्दर्भ बलियो हुन्छ।"
        },
        quiz: {
          q: {
            en: "What makes a candlestick signal stronger?",
            ne: "क्यान्डलस्टिक संकेतलाई केले अझ बलियो बनाउँछ?"
          },
          options: [
            "Alignment with key levels, trend, and risk management",
            "Trading without a plan",
            "Ignoring price levels"
          ],
          answer: 0,
          explain: {
            en: "Combining candlesticks with key levels, trend, and risk control improves context.",
            ne: "मुख्य तह, ट्रेन्ड र जोखिम नियन्त्रणसँग मिलाउँदा क्यान्डल संकेत बढी अर्थपूर्ण हुन्छ।"
          }
        }
      }
    ]
  },
  {
    id: "support-resistance",
    num: "06",
    title: { en: "Support & Resistance", ne: "सपोर्ट एण्ड रेजिस्टन्स" },
    desc: {
      en: "Spot demand floors, supply ceilings, role reversal, breakouts, and pullbacks.",
      ne: "डिमान्ड फ्लोर, सप्लाई सिलिङ, भूमिका परिवर्तन, ब्रेकआउट र पुलब्याक चिन्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "Resistance (Supply Ceiling) ↑ · Support (Demand Floor) ↓",
      ne: "रेजिस्टन्स (सप्लाई तह) ↑ · सपोर्ट (डिमान्ड तह) ↓"
    },
    lessons: [
      {
        title: { en: "Support as a Demand Zone", ne: "डिमान्ड जोनका रूपमा सपोर्ट" },
        body: {
          en: "Support is an area where buyers have previously stepped in to halt declines. View it as a zone rather than a single exact rupee.",
          ne: "सपोर्ट भनेको विगतमा मूल्य घट्न नदिई खरिदकर्ता सक्रिय भएको क्षेत्र हो। यसलाई एउटै अंक मात्र नमानी क्षेत्र (zone) का रूपमा बुझ्नुहोस्।"
        },
        example: {
          en: "If price bounces around 3,170–3,195 more than once, that band acts as a reference support zone.",
          ne: "मूल्य ३,१७०–३,१९५ आसपास पटक-पटक थामिन्छ भने त्यो क्षेत्रलाई सपोर्ट जोन मान्न सकिन्छ।"
        },
        quiz: {
          q: {
            en: "How is it best to view a support level on a chart?",
            ne: "चार्टमा सपोर्ट तहलाई कसरी बुझ्नु सबैभन्दा उपयुक्त हुन्छ?"
          },
          options: [
            "As a price zone where buying interest may appear",
            "As a permanent government guarantee",
            "As a dividend payment"
          ],
          answer: 0,
          explain: {
            en: "Price reactions typically cluster around a zone rather than one exact decimal.",
            ne: "मूल्यको प्रतिक्रिया प्रायः एउटै बिन्दुमा नभई एउटा क्षेत्र (zone) मा देखिन्छ।"
          }
        }
      },
      {
        title: { en: "Resistance as a Supply Zone", ne: "सप्लाई जोनका रूपमा रेजिस्टन्स" },
        body: {
          en: "Resistance is an area where sellers or profit-takers often appear, slowing or reversing upward moves.",
          ne: "रेजिस्टन्स भनेको बिक्रेता वा नाफा सुरक्षित गर्नेहरू सक्रिय हुने क्षेत्र हो, जहाँबाट माथिको चाल रोकिन वा फर्किन सक्छ।"
        },
        example: {
          en: "Previous swing highs often create resistance until buyers absorb overhead selling.",
          ne: "अघिल्ला उच्च तहहरूले खरिदकर्ताले बिक्री चाप नपच्दासम्म रेजिस्टन्सको काम गर्छन्।"
        },
        quiz: {
          q: {
            en: "What often happens near a resistance zone?",
            ne: "रेजिस्टन्स जोननजिक सामान्यतया के हुन सक्छ?"
          },
          options: [
            "Selling pressure or profit-taking may slow upward movement",
            "Price stops moving forever",
            "Broker fees disappear"
          ],
          answer: 0,
          explain: {
            en: "Resistance zones frequently attract sellers or profit booking.",
            ne: "रेजिस्टन्स क्षेत्रमा बिक्री चाप वा नाफा बुकिङ आउन सक्छ।"
          }
        }
      },
      {
        title: { en: "Polarity: Support & Resistance Flipping", ne: "पोलारिटी: सपोर्ट र रेजिस्टन्सको भूमिका परिवर्तन" },
        body: {
          en: "When resistance is clearly broken, it can act as support on a pullback; when support breaks, it can act as resistance.",
          ne: "रेजिस्टन्स स्पष्ट रूपमा नाघिएपछि पुलब्याकमा त्यो सपोर्ट बन्न सक्छ; सपोर्ट भाँचिएपछि रेजिस्टन्स बन्न सक्छ।"
        },
        example: {
          en: "Click 'S&R' on the Home chart to see horizontal support and resistance reference lines.",
          ne: "होमपेजको चार्टमा 'S&R' थिचेर सपोर्ट र रेजिस्टन्स रेखाहरू स्पष्ट हेर्न सक्नुहुन्छ।"
        },
        quiz: {
          q: {
            en: "What is polarity in chart levels?",
            ne: "चार्ट तहमा पोलारिटी (polarity) भनेको के हो?"
          },
          options: [
            "Resistance turning into support (or support into resistance)",
            "Switching app language",
            "Closing a bank account"
          ],
          answer: 0,
          explain: {
            en: "Broken levels can flip roles between support and resistance.",
            ne: "नाघिएका वा भाँचिएका तहहरूले सपोर्ट र रेजिस्टन्सको भूमिका बदल्न सक्छन्।"
          }
        }
      },
      {
        title: { en: "Breakouts vs. False Breakouts", ne: "ब्रेकआउट र फेक ब्रेकआउट" },
        body: {
          en: "A genuine breakout holds beyond the boundary, whereas a fakeout slips back inside and traps late chasers.",
          ne: "साँचो ब्रेकआउट सीमाभन्दा माथि टिक्छ भने फेकआउट पुनः भित्रै फर्किन्छ र हतारमा पस्नेलाई जोखिममा पार्छ।"
        },
        example: {
          en: "Avoid chasing a candle right at the top of a resistance zone without a clear plan.",
          ne: "स्पष्ट योजनाबिना रेजिस्टन्सको ठ्याक्कै माथिल्लो बिन्दुमा हतारमा नपस्नुहोस्।"
        },
        quiz: {
          q: {
            en: "What characterizes a false breakout (fakeout)?",
            ne: "फेक ब्रेकआउटको मुख्य लक्षण के हो?"
          },
          options: [
            "Price briefly crosses a level and reverses back inside",
            "Price never moves at all",
            "Dividend is paid twice"
          ],
          answer: 0,
          explain: {
            en: "Fakeouts briefly pierce a level before moving back into the previous range.",
            ne: "फेकआउटमा मूल्य छोटो समय तह नाघेर फेरि पुरानै दायरामा फर्किन्छ।"
          }
        }
      },
      {
        title: { en: "Keeping Charts Clean", ne: "चार्टलाई सफा र स्पष्ट राख्ने तरिका" },
        body: {
          en: "Draw only major swing highs and lows. Too many lines clutter your chart and create confusion.",
          ne: "मुख्य उच्च र न्यून तह मात्र कोर्नुहोस्। धेरै रेखा कोर्दा चार्ट अव्यवस्थित र अन्योलपूर्ण हुन्छ।"
        },
        example: {
          en: "Two or three clear zones are far easier to read than ten overlapping lines.",
          ne: "खप्टिएका दस वटा रेखाभन्दा दुई-तीन वटा स्पष्ट जोन हेर्न र बुझ्न धेरै सजिलो हुन्छ।"
        },
        quiz: {
          q: {
            en: "Why avoid drawing dozens of minor lines on every chart?",
            ne: "हरेक चार्टमा दर्जनौँ साना रेखा किन कोर्नु हुँदैन?"
          },
          options: [
            "Excess clutter obscures major levels and causes confusion",
            "Lines cost money per line",
            "Charts stop loading"
          ],
          answer: 0,
          explain: {
            en: "Focusing on major zones keeps chart analysis clean and actionable.",
            ne: "मुख्य जोनमा मात्र ध्यान दिँदा चार्ट सफा र बुझ्न सजिलो हुन्छ।"
          }
        }
      }
    ]
  },
  {
    id: "risk-management",
    num: "07",
    title: { en: "Risk Management", ne: "रिस्क म्यानेजमेन्ट" },
    desc: {
      en: "Protect capital first with position sizing, stop-loss discipline, and risk-to-reward math.",
      ne: "पोजिसन साइज, स्टप-लस अनुशासन र रिस्क-टु-रिवार्ड हिसाबबाट सुरुमै पुँजी जोगाउनुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Advanced", ne: "उन्नत" },
    visualCue: {
      en: "Capital Preservation → Position Size → Stop-Loss → Risk/Reward",
      ne: "पुँजी जोगाउने प्राथमिकता → पोजिसन साइज → स्टप-लस → रिस्क/रिवार्ड"
    },
    lessons: [
      {
        title: { en: "Capital Preservation Comes First", ne: "पुँजी जोगाउनु पहिलो प्राथमिकता" },
        body: {
          en: "Without capital, you cannot trade or invest. Deep losses require disproportionately larger gains just to recover.",
          ne: "पुँजी नभए कारोबार वा लगानी सम्भव हुँदैन। गहिरो घाटा पूर्ति गर्न सुरुको प्रतिशतभन्दा धेरै बढी नाफा कमाउनुपर्छ।"
        },
        example: {
          en: "A 20% loss needs a 25% gain to recover, while a 50% loss needs a 100% gain.",
          ne: "२०% घाटा पूर्ति गर्न २५% नाफा चाहिन्छ भने ५०% घाटा पूर्ति गर्न १००% नाफा चाहिन्छ।"
        },
        quiz: {
          q: {
            en: "Why is protecting capital critical in market education?",
            ne: "बजारको सिकाइमा पुँजी जोगाउनु किन महत्वपूर्ण छ?"
          },
          options: [
            "Large drawdowns are hard to recover from and end participation",
            "Losses never happen in markets",
            "Capital grows automatically without risk rules"
          ],
          answer: 0,
          explain: {
            en: "Preserving capital keeps you active and prevents severe recovery hurdles.",
            ne: "पुँजी सुरक्षित राख्दा बजारमा टिकिरहन र ठूलो घाटाबाट बच्न सकिन्छ।"
          }
        }
      },
      {
        title: { en: "Position Sizing by Risk", ne: "जोखिमका आधारमा पोजिसन साइज" },
        body: {
          en: "Choose share quantity based on how much capital you are willing to risk if the trade hits stop-loss—not on excitement.",
          ne: "उत्साहका आधारमा होइन, स्टप-लस लागेमा कति रकम जोखिममा पर्न सक्छ भन्ने हिसाबले सेयर संख्या तय गर्नुहोस्।"
        },
        example: {
          en: "If your risk budget for a trade is Rs. 2,000 and stop distance is Rs. 20 per share, size is around 100 shares.",
          ne: "एउटा कारोबारमा रु. २,००० जोखिम सीमा छ र प्रतिकित्ता स्टप दूरी रु. २० छ भने करिब १०० कित्ता उपयुक्त हुन्छ।"
        },
        quiz: {
          q: {
            en: "What determines sensible position size?",
            ne: "उचित पोजिसन साइज केले निर्धारण गर्छ?"
          },
          options: [
            "Defined trade risk limit and distance to stop-loss",
            "Social media hype",
            "Guessing randomly"
          ],
          answer: 0,
          explain: {
            en: "Linking quantity to stop-loss distance keeps rupee risk predictable.",
            ne: "स्टप-लस दूरीसँग कित्ता मिलाउँदा सम्भावित घाटा अनुमानयोग्य रहन्छ।"
          }
        }
      },
      {
        title: { en: "Disciplined Stop-Loss Execution", ne: "अनुशासित स्टप-लस पालना" },
        body: {
          en: "A stop-loss only works if honored. Moving stop-loss further away to 'hope' price comes back often turns small losses into big ones.",
          ne: "स्टप-लस तब मात्र काम लाग्छ जब त्यसलाई मानिन्छ। 'फर्किहाल्छ कि' भनेर स्टप-लस सार्दै जाँदा सानो घाटा ठूलो बन्न सक्छ।"
        },
        example: {
          en: "Accepting a small planned loss is part of healthy market participation.",
          ne: "पहिले नै तय गरिएको सानो घाटा स्वीकार्नु स्वस्थ कारोबारको एउटा पाटो हो।"
        },
        quiz: {
          q: {
            en: "What is a common mistake with stop-loss orders?",
            ne: "स्टप-लस प्रयोग गर्दा हुने सामान्य गल्ती के हो?"
          },
          options: [
            "Moving the stop-loss deeper out of hope instead of honoring the plan",
            "Planning risk before entry",
            "Keeping position size reasonable"
          ],
          answer: 0,
          explain: {
            en: "Widening stops after price moves against you increases downside risk.",
            ne: "मूल्य प्रतिकूल जाँदा आशामा स्टप-लस अझ तल सार्दा जोखिम बढ्छ।"
          }
        }
      },
      {
        title: { en: "Risk-to-Reward Thinking", ne: "रिस्क-टु-रिवार्ड सोच" },
        body: {
          en: "Before taking a setup, compare realistic reward potential to realistic risk so the math makes sense.",
          ne: "कुनै सेटअप लिनुअघि सम्भावित लाभ र सम्भावित जोखिम तुलना गर्नुहोस् ताकि हिसाब सन्तुलित होस्।"
        },
        example: {
          en: "Avoid setups where risk is large and potential reward is tiny.",
          ne: "जोखिम धेरै र सम्भावित नाफा एकदमै थोरै हुने ठाउँमा नपस्नुहोस्।"
        },
        quiz: {
          q: {
            en: "What should you compare before entering a setup?",
            ne: "सेटअपमा पस्नुअघि के तुलना गर्नुपर्छ?"
          },
          options: [
            "Potential reward vs. potential risk",
            "Broker color theme",
            "Time of day only"
          ],
          answer: 0,
          explain: {
            en: "Comparing reward against risk helps evaluate whether a setup is worthwhile.",
            ne: "जोखिमको तुलनामा सम्भावित लाभ कति छ भन्ने हेर्दा निर्णय स्पष्ट हुन्छ।"
          }
        }
      },
      {
        title: { en: "Avoid All-In Concentration", ne: "सबै पुँजी एउटै ठाउँमा नखन्याउने" },
        body: {
          en: "Putting 100% of funds into a single position or borrowing beyond comfort exposes you to unnecessary stress.",
          ne: "सबै रकम एउटै सेयरमा राख्दा वा क्षमताभन्दा बढी ऋण लिँदा अनावश्यक तनाव र जोखिम बढ्छ।"
        },
        example: {
          en: "Keep sensible diversification and maintain your own financial comfort zone.",
          ne: "उचित विविधीकरण राख्नुहोस् र आफ्नो वित्तीय सहजता नगुमाउनुहोस्।"
        },
        quiz: {
          q: {
            en: "Why is going 'all-in' on one idea risky?",
            ne: "एउटै विचारमा 'अल-इन' हुनु किन जोखिमपूर्ण छ?"
          },
          options: [
            "One unexpected move can heavily impact your entire capital",
            "It always guarantees profit",
            "It removes all market risk"
          ],
          answer: 0,
          explain: {
            en: "Over-concentration magnifies the impact of a single adverse outcome.",
            ne: "एउटै ठाउँमा धेरै केन्द्रित हुँदा एउटै प्रतिकूल अवस्थाले पूरै पुँजीमा असर पार्न सक्छ।"
          }
        }
      }
    ]
  },
  {
    id: "trading-psychology",
    num: "08",
    title: { en: "Trading Psychology", ne: "ट्रेडिङ साइकोलोजी" },
    desc: {
      en: "Control FOMO, revenge trading, impatience, and emotional bias with simple habits.",
      ne: "सरल बानी र नियमबाट FOMO, रिभेन्ज ट्रेडिङ, अधैर्य र भावनात्मक त्रुटि नियन्त्रण गर्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "Pause on Emotion → Check Rules → Journal & Review",
      ne: "भावना आए रोकिनुहोस् → नियम जाँच्नुहोस् → जर्नल र समीक्षा गर्नुहोस्"
    },
    lessons: [
      {
        title: { en: "Handling FOMO on Green Rallies", ne: "हरियो उछालमा FOMO नियन्त्रण गर्ने तरिका" },
        body: {
          en: "When prices shoot up fast, FOMO makes people buy late without a stop-loss. Missing a move is normal; chasing late is optional.",
          ne: "मूल्य तीव्र गतिमा बढ्दा FOMO ले मानिसलाई स्टप-लस बिना नै ढिलो किन्न बाध्य बनाउँछ। मौका छुट्नु सामान्य हो, ढिलो पछि लाग्नु बाध्यता होइन।"
        },
        example: {
          en: "Take a 10-minute breath before acting when you feel urged to chase a spike.",
          ne: "उछालको पछि लाग्न मन लागे १० मिनेट शान्त भई सोच्नुहोस्।"
        },
        quiz: {
          q: {
            en: "What is the healthiest way to handle FOMO?",
            ne: "FOMO व्यवस्थापन गर्ने स्वस्थ तरिका के हो?"
          },
          options: [
            "Stick to your plan and let late chasers chase",
            "Buy immediately without checking risk",
            "Increase size out of excitement"
          ],
          answer: 0,
          explain: {
            en: "Following your plan prevents impulsive late entries.",
            ne: "आफ्नो योजनामा अडिग रहँदा हतारमा ढिलो पस्ने गल्ती जोगिन्छ।"
          }
        }
      },
      {
        title: { en: "Preventing Revenge Trading After Losses", ne: "घाटापछि रिभेन्ज ट्रेडिङ रोक्ने तरिका" },
        body: {
          en: "Losses sting, but trying to win back money immediately out of anger often compounds errors.",
          ne: "घाटा लाग्दा पीडा हुन्छ, तर रिस वा आवेगमा तुरुन्तै असुल्न खोज्दा गल्ती थपिने सम्भावना रहन्छ।"
        },
        example: {
          en: "Set a personal rule to step away after a tough trade rather than forcing another one.",
          ne: "कठिन कारोबारपछि तुरुन्तै अर्को जबरजस्ती नगरी केही समय टाढा रहने नियम बनाउनुहोस्।"
        },
        quiz: {
          q: {
            en: "What is revenge trading?",
            ne: "रिभेन्ज ट्रेडिङ (Revenge Trading) भनेको के हो?"
          },
          options: [
            "Overtrading emotionally to recover a loss quickly",
            "Calculating WACC carefully",
            "Reading quarterly reports"
          ],
          answer: 0,
          explain: {
            en: "Revenge trading is driven by frustration or anger after a loss.",
            ne: "घाटापछिको रिस वा तनावले छिटो असुल्न गरिने आवेगपूर्ण कारोबार रिभेन्ज ट्रेडिङ हो।"
          }
        }
      },
      {
        title: { en: "Patience When Nothing Fits", ne: "उपयुक्त मौका नहुँदा धैर्य राख्ने तरिका" },
        body: {
          en: "Not trading every day is completely fine. Waiting for clear conditions saves capital and mental energy.",
          ne: "हरेक दिन कारोबार नगर्नु एकदमै ठिक हो। स्पष्ट अवस्था नआएसम्म पर्खिँदा पुँजी र मानसिक ऊर्जा जोगिन्छ।"
        },
        example: {
          en: "Cash is also a valid position when setups are unclear.",
          ne: "अवस्था अस्पष्ट हुँदा नगदमा बस्नु पनि एउटा सचेत निर्णय हो।"
        },
        quiz: {
          q: {
            en: "When is it smart to stay out of the market?",
            ne: "बजारको कारोबारबाट बाहिर बस्नु कहिले समझदारी हुन्छ?"
          },
          options: [
            "When your setup rules or risk limits are not met",
            "Whenever you understand a lesson",
            "After checking calculators"
          ],
          answer: 0,
          explain: {
            en: "Skipping low-quality setups protects both capital and discipline.",
            ne: "कमजोर मौका छोड्दा पुँजी र अनुशासन दुवै जोगिन्छन्।"
          }
        }
      },
      {
        title: { en: "Simple Trade & Learning Journal", ne: "सरल सिकाइ र ट्रेड जर्नल" },
        body: {
          en: "Write down why you entered, your risk plan, and how you felt. Reviewing notes turns experience into real improvement.",
          ne: "किन पस्नुभयो, जोखिम योजना के थियो र कस्तो महसुस भयो भन्ने टिप्नुहोस्। नोट समीक्षा गर्दा वास्तविक सुधार देखिन्छ।"
        },
        example: {
          en: "Even a simple notebook tracking lessons learned and mistakes avoided is valuable.",
          ne: "सिकेका कुरा र जोगिएका गल्ती टिप्ने सानो कापी पनि निकै उपयोगी हुन्छ।"
        },
        quiz: {
          q: {
            en: "How does a simple journal help learners?",
            ne: "सरल जर्नलले सिकारुलाई कसरी मद्दत गर्छ?"
          },
          options: [
            "It highlights recurring habits and areas to improve",
            "It predicts market news",
            "It eliminates all losses"
          ],
          answer: 0,
          explain: {
            en: "Reviewing written notes makes patterns easier to spot objectively.",
            ne: "लेखेका कुरा समीक्षा गर्दा दोहोरिने बानी र सुधार गर्नुपर्ने ठाउँ स्पष्ट देखिन्छन्।"
          }
        }
      },
      {
        title: { en: "Long-Term Mindset Over Quick Hype", ne: "छिटो हल्लाभन्दा दीर्घकालीन सोच" },
        body: {
          en: "Sustainable growth comes from continuous learning, patience, and risk respect—not shortcuts.",
          ne: "सर्टकटभन्दा निरन्तर सिकाइ, धैर्य र जोखिमप्रतिको सम्मानले दिगो प्रगति बनाउँछ।"
        },
        example: {
          en: "Treat every lesson and practice calculation as building blocks for calmer decisions.",
          ne: "हरेक पाठ र अभ्यास गणकलाई शान्त र व्यवस्थित निर्णयको जगका रूपमा लिनुहोस्।"
        },
        quiz: {
          q: {
            en: "What supports lasting progress in stock market learning?",
            ne: "सेयर बजार सिकाइमा दीर्घकालीन प्रगति केले दिन्छ?"
          },
          options: [
            "Continuous learning, patience, and risk discipline",
            "Chasing every rumor",
            "Ignoring risk"
          ],
          answer: 0,
          explain: {
            en: "Steady skill building and risk control support long-term consistency.",
            ne: "निरन्तर सीप विकास र जोखिम नियन्त्रणले दीर्घकालीन स्थिरता दिन्छ।"
          }
        }
      }
    ]
  },
  {
    id: "advanced-technical-analysis",
    num: "09",
    title: { en: "Advanced Technical Analysis", ne: "एडभान्स टेक्निकल एनालाइसिस" },
    desc: {
      en: "Combine higher-timeframe context, range compression, pullbacks, and a written checklist.",
      ne: "ठूलो टाइमफ्रेम सन्दर्भ, दायरा संकुचन, पुलब्याक र लिखित चेकलिस्ट मिलाएर बुझ्नुहोस्।"
    },
    lessonsCount: 5,
    level: { en: "Advanced", ne: "उन्नत" },
    visualCue: {
      en: "Higher Timeframe Context → Range / Pullback → Checklist Execution",
      ne: "ठूलो टाइमफ्रेम सन्दर्भ → दायरा / पुलब्याक → चेकलिस्टअनुसार निर्णय"
    },
    lessons: [
      {
        title: { en: "Top-Down Timeframe Context", ne: "माथिल्लो टाइमफ्रेमबाट तलतिर सन्दर्भ हेर्ने तरिका" },
        body: {
          en: "Always orient yourself on a broader view first so you know if price is approaching major resistance or moving inside a trend.",
          ne: "पहिले फराकिलो टाइमफ्रेम हेर्नुहोस् ताकि मूल्य मुख्य रेजिस्टन्स नजिक पुगेको छ कि ट्रेन्डमा छ भन्ने स्पष्ट होस्।"
        },
        example: {
          en: "Buying right under a major overhead ceiling on a small chart often runs into quick supply.",
          ne: "सानो चार्टमा मात्र हेरेर ठूलो रेजिस्टन्सको ठीक तल किन्दा छिट्टै बिक्री चाप पर्न सक्छ।"
        },
        quiz: {
          q: {
            en: "Why check broader chart context first?",
            ne: "पहिले फराकिलो चार्ट सन्दर्भ किन हेर्ने?"
          },
          options: [
            "To spot major zones and overall direction",
            "To avoid checking risk",
            "To change share face value"
          ],
          answer: 0,
          explain: {
            en: "Broader views highlight major supply/demand zones and trend bias.",
            ne: "फराकिलो दृश्यले मुख्य माग/आपूर्ति क्षेत्र र ट्रेन्डको झुकाव स्पष्ट पार्छ।"
          }
        }
      },
      {
        title: { en: "Range Compression & Expansion", ne: "दायरा संकुचन (Compression) र विस्तार" },
        body: {
          en: "When price tightens into a narrower range after a move, watch for directional expansion once a boundary gives way.",
          ne: "कुनै चालपछि मूल्य साँघुरो दायरामा खुम्चिँदा सीमा नाघिएपछि विस्तार (expansion) आउन सक्छ।"
        },
        example: {
          en: "Tighter candles near a boundary often signal balance building before the next move.",
          ne: "सीमानजिक साना क्यान्डल बन्नु अर्को चालअघि सन्तुलन बनिरहेको संकेत हुन सक्छ।"
        },
        quiz: {
          q: {
            en: "What often happens after price tightens inside a narrow range?",
            ne: "साँघुरो दायराभित्र मूल्य खुम्चिएपछि प्रायः के हुन्छ?"
          },
          options: [
            "A directional expansion move once a side breaks",
            "Trading stops permanently",
            "Dividends double automatically"
          ],
          answer: 0,
          explain: {
            en: "Tight ranges often release energy once price breaks out or breaks down.",
            ne: "साँघुरो दायराबाट मूल्य बाहिर निस्किएपछि गति देखिन सक्छ।"
          }
        }
      },
      {
        title: { en: "Pullbacks vs. Catching Falling Knives", ne: "पुलब्याक र खस्दै गरेको मूल्य समात्ने जोखिम" },
        body: {
          en: "A healthy pullback shows orderly reaction near structure; a sharp breakdown without support is a falling knife.",
          ne: "स्वस्थ पुलब्याकमा संरचनानजिक सम्हालिने संकेत देखिन्छ; सपोर्ट बिनाको तीव्र गिरावटमा हतारिनु जोखिमपूर्ण हुन्छ।"
        },
        example: {
          en: "Wait for price to stop falling and show structure before considering entry.",
          ne: "मूल्य खस्ने क्रम रोकिएर संरचना बनेपछि मात्र विचार गर्नुहोस्।"
        },
        quiz: {
          q: {
            en: "Why is 'catching a falling knife' risky?",
            ne: "खस्दै गरेको मूल्यलाई हतारमा समात्न खोज्नु किन जोखिमपूर्ण छ?"
          },
          options: [
            "Downward momentum can continue past expected levels",
            "Price never falls fast",
            "Fees are zero on falling trades"
          ],
          answer: 0,
          explain: {
            en: "Trying to catch sharp drops early often leads to catching further downside.",
            ne: "तीव्र गिरावटमा हतारिँदा अझ तलको गिरावटमा फस्ने जोखिम हुन्छ।"
          }
        }
      },
      {
        title: { en: "Reading Momentum Shifts Carefully", ne: "मोमेन्टम परिवर्तनलाई सावधानीपूर्वक बुझ्ने" },
        body: {
          en: "Slowing momentum or divergence can hint that a move is tiring, but price action must confirm before acting.",
          ne: "गति सुस्त हुनु वा डाइभर्जेन्स देखिनु चाल थाकेको संकेत हुन सक्छ, तर निर्णयअघि मूल्य चालबाट पुष्टि हुनुपर्छ।"
        },
        example: {
          en: "Treat momentum clues as extra awareness rather than an instant reversal guarantee.",
          ne: "मोमेन्टम संकेतलाई तुरुन्तै उल्टिने ग्यारेन्टीभन्दा अतिरिक्त सचेतनाका रूपमा लिनुहोस्।"
        },
        quiz: {
          q: {
            en: "How should momentum slowdown signals be interpreted?",
            ne: "मोमेन्टम सुस्त भएको संकेतलाई कसरी बुझ्नुपर्छ?"
          },
          options: [
            "As potential context that still requires price confirmation",
            "As guaranteed profit",
            "As a reason to remove stop-loss"
          ],
          answer: 0,
          explain: {
            en: "Momentum signals need price confirmation to avoid premature counter-trend entries.",
            ne: "हतारको विपरीत कारोबारबाट बच्न मूल्य चालको पुष्टि आवश्यक हुन्छ।"
          }
        }
      },
      {
        title: { en: "Pre-Trade Written Checklist", ne: "कारोबारअघिको लिखित चेकलिस्ट" },
        body: {
          en: "Check four items before every decision: (1) Trend & key zone, (2) Catalyst/context, (3) Position size, (4) Stop-loss & risk.",
          ne: "हरेक निर्णयअघि चार कुरा जाँच्नुहोस्: (१) ट्रेन्ड र मुख्य जोन, (२) सन्दर्भ, (३) पोजिसन साइज, (४) स्टप-लस र जोखिम।"
        },
        example: {
          en: "If any of the four checklist items is missing, skip the trade and wait.",
          ne: "चारमध्ये कुनै कुरा अपुग भए कारोबार नगरी पर्खनुहोस्।"
        },
        quiz: {
          q: {
            en: "What should you do if a trade fails your pre-trade checklist?",
            ne: "कारोबारअघिको चेकलिस्ट पूरा नभए के गर्नुपर्छ?"
          },
          options: [
            "Pass on the trade and wait for a cleaner setup",
            "Force it anyway",
            "Double your risk"
          ],
          answer: 0,
          explain: {
            en: "Skipping incomplete setups preserves discipline and capital.",
            ne: "अधुरो सेटअप छोड्दा अनुशासन र पुँजी दुवै सुरक्षित रहन्छन्।"
          }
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