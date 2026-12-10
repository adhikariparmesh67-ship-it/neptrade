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
      en: "DEMAT, MeroShare, CRN, allotment lottery, listing day, and prospectus basics.",
      ne: "डिम्याट, मेरोसेयर, CRN, गोलाप्रथा बाँडफाँट, सूचीकरण र विवरणपत्रको आधारभूत ज्ञान।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "DEMAT + Bank + MeroShare → Apply → Allotment → Listing",
      ne: "डिम्याट + बैंक + मेरोसेयर → आवेदन → बाँडफाँट → सूचीकरण"
    },
    lessons: [
      {
        title: { en: "How to Apply for an IPO Step by Step", ne: "आईपीओ कसरी भर्ने? (चरणबद्ध)" },
        body: {
          en: "First open a bank account, get a DEMAT account + MeroShare login, and take a CRN number from your bank.\n1. Log in to MeroShare and open 'My ASBA'.\n2. Go to 'Current Issue' and click 'Apply' on the open IPO.\n3. Select bank, enter kitta (usually 10 minimum), enter CRN, tick terms, and enter Transaction PIN.",
          ne: "पहिले बैंक खाता, डिम्याट + मेरोसेयर लगइन र बैंकबाट CRN नम्बर लिनुहोस्।\n१. मेरोसेयरमा लगइन गरी 'My ASBA' मा जानुहोस्।\n२. 'Current Issue' भित्र खुलेको आईपीओमा 'Apply' थिच्नुहोस्।\n३. बैंक छान्नुहोस्, कित्ता (सामान्यतया १०) लेख्नुहोस्, CRN राख्नुहोस्, सर्तमा टिक लगाउनुहोस् र Transaction PIN हाली बुझाउनुहोस्।"
        },
        example: {
          en: "For 10 kitta at Rs. 100 each, Rs. 1,000 is blocked in your bank account until allotment.",
          ne: "प्रति कित्ता रु. १०० का दरले १० कित्ता भर्दा बाँडफाँट नभएसम्म खातामा रु. १,००० रोक्का रहन्छ।"
        }
      },
      {
        title: { en: "CRN Block & Lottery Allotment", ne: "रकम रोक्का र गोलाप्रथा बाँडफाँट" },
        body: {
          en: "After applying, check 'Application Report' to confirm verification. Within 7–15 days of closing, allotment happens. When applications exceed shares, NEPSE/issue managers allot 10 kitta per winner via lottery. Unallotted funds are released back to your bank.",
          ne: "आवेदनपछि 'Application Report' मा स्टाटस हेर्नुहोस्। बन्द भएको ७–१५ दिनभित्र बाँडफाँट हुन्छ। माग बढी भए गोलाप्रथाबाट १०-१० कित्ता बाँडिन्छ र नपरेको रकम खातामा फुकुवा हुन्छ।"
        },
        example: {
          en: "If 22,000 lots are available and 18 lakh people apply, 22,000 winners get 10 kitta each and the rest get their blocked amount back.",
          ne: "२२,००० लट सेयरमा १८ लाख आवेदन परे गोलाप्रथाबाट २२,००० जनाले १०-१० कित्ता पाउँछन् र अरूको रकम फुकुवा हुन्छ।"
        }
      },
      {
        title: { en: "Checking Result & DEMAT Credit", ne: "नतिजा हेर्ने र डिम्याटमा सेयर आउने" },
        body: {
          en: "Check results via MeroShare 'Application Report', iporesult.cdsc.com.np (using 16-digit BOID), or the issue manager site. After CDSC credit and NEPSE listing (often 1–3 weeks), shares appear in 'My Shares'.",
          ne: "मेरोसेयरको 'Application Report', iporesult.cdsc.com.np (१६ अंकको BOID) वा बिक्री प्रबन्धकबाट नतिजा हेर्नुहोस्। डिम्याटमा जम्मा भई नेप्सेमा सूचीकृत भएपछि (प्रायः १–३ हप्ता) 'My Shares' मा सेयर देखिन्छ।"
        },
        example: {
          en: "Wait until allotted kitta shows in MeroShare 'My Shares' before trying to sell in TMS.",
          ne: "TMS बाट बेच्नुअघि मेरोसेयरको 'My Shares' मा सेयर जम्मा भएको पक्का गर्नुहोस्।"
        }
      },
      {
        title: { en: "Listing Day & Secondary Trading", ne: "सूचीकरणको दिन र दोस्रो बजार" },
        body: {
          en: "On listing day, opening price is set within 1x–3x of Net Worth per share in Pre-Open, followed by regular trading with ±10% daily circuit limits. If you sell, complete EDIS in MeroShare by T+1.",
          ne: "सूचीकरणको दिन Pre-Open मा प्रतिसेयर नेटवर्थको १–३ गुणाभित्र ओपनिङ मूल्य तय हुन्छ र नियमित कारोबारमा ±१०% सर्किट लागू हुन्छ। सेयर बेचे T+1 भित्र EDIS गर्नुपर्छ।"
        },
        example: {
          en: "If Net Worth is Rs. 110, opening range is Rs. 110–Rs. 330; a +10% move reaches Rs. 330.",
          ne: "नेटवर्थ रु. ११० भए ओपनिङ रेन्ज रु. ११०–रु. ३३० हुन्छ; +१०% बढे रु. ३३० पुग्छ।"
        }
      },
      {
        title: { en: "Reading Prospectus Basics", ne: "विवरणपत्रका मुख्य कुरा" },
        body: {
          en: "Check credit rating grade, how IPO funds will be used, financial projections (EPS/Net Worth), and promoter/local lock-in period before applying.",
          ne: "आवेदनअघि क्रेडिट रेटिङ ग्रेड, आईपीओको पैसा कहाँ खर्च हुन्छ, EPS/नेटवर्थ र लकिङ पिरियड हेर्नुहोस्।"
        },
        example: {
          en: "A company with positive net worth and clear project progress is safer to evaluate than one with heavy losses.",
          ne: "सकारात्मक नेटवर्थ र स्पष्ट आयोजना प्रगति भएको कम्पनी घाटामा रहेकोभन्दा सुरक्षित मानिन्छ।"
        }
      }
    ]
  },
  {
    id: "nepse-basics",
    num: "02",
    title: { en: "NEPSE Basics & TMS", ne: "नेप्से बेसिक्स र TMS" },
    desc: {
      en: "Secondary market hours, limit orders, EDIS, broker fees, capital gains tax, and circuit rules.",
      ne: "दोस्रो बजार समय, लिमिट अर्डर, EDIS, ब्रोकर शुल्क, लाभकर र सर्किट नियम।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "TMS Limit Order → T+1 EDIS → Fees & CGT → Net Return",
      ne: "TMS लिमिट अर्डर → T+1 EDIS → शुल्क र लाभकर → खुद प्रतिफल"
    },
    lessons: [
      {
        title: { en: "How NEPSE Secondary Market Works", ne: "नेप्से दोस्रो बजार कसरी चल्छ?" },
        body: {
          en: "Trading runs Sunday–Thursday (Pre-Open 10:30–10:45 AM; regular 11:00 AM–3:00 PM) through broker TMS. Price moves with buyer and seller demand.",
          ne: "आइतबार–बिहीबार (Pre-Open १०:३०–१०:४५; नियमित ११:००–३:००) ब्रोकरको TMS बाट कारोबार हुन्छ। माग र आपूर्तिका आधारमा मूल्य घटबढ हुन्छ।"
        },
        example: {
          en: "Strong buying demand at a level pushes price up; heavy selling pushes it down.",
          ne: "खरिद चाप बढी भए मूल्य बढ्छ र बिक्री चाप बढी भए मूल्य घट्छ।"
        }
      },
      {
        title: { en: "Limit Orders & T+1 EDIS", ne: "लिमिट अर्डर र T+1 EDIS" },
        body: {
          en: "Use Limit Orders to set your exact buy or sell price after loading collateral. After selling, submit EDIS in MeroShare by T+1 to avoid close-out penalties.",
          ne: "कोल्याटरल लोड गरी लिमिट अर्डर राख्नुहोस्। सेयर बेचेपछि जरिवानाबाट बच्न T+1 भित्र मेरोसेयरमा EDIS गर्नुहोस्।"
        },
        example: {
          en: "If you sell on Sunday, finish EDIS by Monday evening.",
          ne: "आइतबार सेयर बेचे सोमबार बेलुकाभित्र EDIS पूरा गर्नुहोस्।"
        }
      },
      {
        title: { en: "Fees & Capital Gains Tax (CGT)", ne: "शुल्क र पुँजीगत लाभकर" },
        body: {
          en: "Trades involve broker commission, SEBON fee, and Rs. 25 DP charge. Net profit on sale is subject to CGT (7.5% short-term <365 days, 5% long-term >365 days for individuals).",
          ne: "कारोबारमा ब्रोकर कमिसन, SEBON शुल्क र रु. २५ DP शुल्क लाग्छ। खुद नाफामा लाभकर (व्यक्तिगतमा ३६५ दिनभन्दा कममा ७.५% र बढीमा ५%) लाग्छ।"
        },
        example: {
          en: "Always factor buy/sell fees and tax into your breakeven calculation.",
          ne: "ब्रेकइभन हिसाब गर्दा खरिद/बिक्री शुल्क र कर सधैँ जोड्नुहोस्।"
        }
      },
      {
        title: { en: "Circuit Limits & Volatility", ne: "सर्किट सीमा र उतारचढाव" },
        body: {
          en: "Individual stocks have a ±10% daily circuit limit (max ±2% in Pre-Open). Index-level circuit halts occur at 4%, 5%, and 6% moves.",
          ne: "व्यक्तिगत सेयरमा दैनिक ±१०% सर्किट (Pre-Open मा ±२%) र नेप्से इन्डेक्समा ४%, ५% र ६% मा सर्किट ब्रेकर लाग्छ।"
        },
        example: {
          en: "A stock closing at Rs. 400 has a +10% ceiling around Rs. 440 and -10% floor around Rs. 360.",
          ne: "रु. ४०० मा बन्द भएको सेयरको +१०% मा रु. ४४० र -१०% मा रु. ३६० सर्किट हुन्छ।"
        }
      },
      {
        title: { en: "Avoiding Social Media Tips", ne: "सामाजिक सञ्जालका हल्लाबाट बच्ने" },
        body: {
          en: "Do not buy on group screenshots or rumors. Verify official NEPSE notices, financial reports, and chart levels yourself.",
          ne: "ग्रुपका स्क्रिनसट वा हल्लाको भरमा नकिन्नुहोस्। नेप्सेको आधिकारिक सूचना, रिपोर्ट र चार्ट आफैँ हेर्नुहोस्।"
        },
        example: {
          en: "Sudden hype after a steep rally often carries high dump risk for late buyers.",
          ne: "ठूलो बढाइपछि अचानक फैलिएको हल्लामा पछि पस्दा उच्च जोखिम हुन्छ।"
        }
      }
    ]
  },
  {
    id: "fundamental-analysis",
    num: "03",
    title: { en: "Fundamental Analysis", ne: "फन्डामेन्टल एनालाइसिस" },
    desc: {
      en: "Sector basics, EPS, P/E ratio, reserves & debt, and bonus/cash dividends.",
      ne: "क्षेत्रगत बुझाइ, EPS, P/E अनुपात, जगेडा/ऋण र बोनस/नगद लाभांश।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "Core Business → EPS & P/E → Reserves & Debt → Dividends",
      ne: "मुख्य व्यवसाय → EPS र P/E → जगेडा र ऋण → लाभांश"
    },
    lessons: [
      {
        title: { en: "Business Behind the Ticker", ne: "सेयर संकेत पछाडिको व्यवसाय" },
        body: {
          en: "Each NEPSE sector has different drivers: banks watch interest spread and NPL, hydropower watches water flow/PPA/debt, and insurance watches premiums.",
          ne: "हरेक क्षेत्रको कमाइ फरक हुन्छ: बैंकमा स्प्रेड र NPL, हाइड्रोमा बहाव/PPA/ऋण र बीमामा प्रिमियम महत्त्वपूर्ण हुन्छ।"
        },
        example: {
          en: "Rising NPL in a bank requires higher provisioning and can pressure net profit.",
          ne: "बैंकमा खराब कर्जा (NPL) बढे प्रोभिजन बढी छुट्याउनुपर्छ र नाफामा चाप पर्न सक्छ।"
        }
      },
      {
        title: { en: "EPS & Earnings Quality", ne: "EPS र आम्दानीको गुणस्तर" },
        body: {
          en: "EPS = Net Profit ÷ Total Shares. Check whether profit comes from regular core operations rather than one-time asset sales.",
          ne: "EPS = खुद नाफा ÷ कुल सेयर। एकपटकको बिक्रीभन्दा नियमित मुख्य व्यवसायबाट आएको नाफा दिगो हुन्छ।"
        },
        example: {
          en: "A steady rise in core EPS across quarters shows healthier business momentum.",
          ne: "त्रैमासिक रूपमा नियमित EPS बढ्दै जानु स्वस्थ व्यवसायको संकेत हो।"
        }
      },
      {
        title: { en: "P/E Ratio in Context", ne: "सन्दर्भसहित P/E अनुपात" },
        body: {
          en: "P/E = Share Price ÷ EPS. Always compare P/E within the same sector; negative P/E indicates a loss.",
          ne: "P/E = सेयर मूल्य ÷ EPS। सधैँ उही क्षेत्रका कम्पनीसँग तुलना गर्नुहोस्; ऋणात्मक P/E ले घाटा देखाउँछ।"
        },
        example: {
          en: "Price Rs. 400 with EPS Rs. 25 gives P/E 16; Price Rs. 360 with EPS Rs. 12 gives P/E 30.",
          ne: "रु. ४०० मूल्य र रु. २५ EPS मा P/E १६ हुन्छ भने रु. ३६० मूल्य र रु. १२ EPS मा P/E ३० हुन्छ।"
        }
      },
      {
        title: { en: "Reserves, Debt & Net Worth", ne: "जगेडा कोष, ऋण र नेटवर्थ" },
        body: {
          en: "Strong reserves support net worth and cushion downturns, while heavy debt and interest can reduce net profit.",
          ne: "बलियो जगेडा कोषले नेटवर्थ बढाउँछ भने धेरै ऋण र ब्याजले खुद नाफा घटाउन सक्छ।"
        },
        example: {
          en: "Negative reserves mean past losses must be cleared before paying dividends.",
          ne: "ऋणात्मक जगेडा भए पहिले पुरानो घाटा पूर्ति भएपछि मात्र लाभांश दिन सकिन्छ।"
        }
      },
      {
        title: { en: "Bonus, Cash Dividend & Price Adjustment", ne: "बोनस, नगद लाभांश र मूल्य समायोजन" },
        body: {
          en: "Bonus shares increase kitta (adjusted on book closure) and lower average cost; cash dividend pays to bank after 5% dividend tax.",
          ne: "बोनस सेयरले कित्ता बढाउँछ (बुक क्लोजमा मूल्य समायोजन हुन्छ) र औसत लागत घटाउँछ; नगद लाभांशमा ५% कर लाग्छ।"
        },
        example: {
          en: "Receiving bonus kitta at Rs. 100 base cost reduces your overall WACC.",
          ne: "रु. १०० आधार लागतमा बोनस थपिँदा समग्र औसत लागत (WACC) घट्छ।"
        }
      }
    ]
  },
  {
    id: "technical-analysis",
    num: "04",
    title: { en: "Technical Analysis", ne: "टेक्निकल एनालाइसिस" },
    desc: {
      en: "Trend structure (HH/HL, LH/LL), volume, moving averages, RSI, and entry/SL/target planning.",
      ne: "ट्रेन्ड संरचना, भोल्युम, मुभिङ एभरेज, RSI र प्रवेश/स्टप-लस/लक्ष्य योजना।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "HH/HL Trend + Volume + Moving Average / RSI + Risk:Reward",
      ne: "HH/HL ट्रेन्ड + भोल्युम + मुभिङ एभरेज / RSI + जोखिम:प्रतिफल"
    },
    lessons: [
      {
        title: { en: "Trend Structure: HH/HL vs LH/LL", ne: "ट्रेन्ड संरचना: HH/HL र LH/LL" },
        visualDiagram: `UPTREND (HH / HL)         DOWNTREND (LH / LL)
      HH                       High
      /\\                        \\
  HH /  \\                        \\  LH
  /\\ /    \\                        \\ /\\
 /  HL     \\                        LL \\
/           \\                            LL`,
        body: {
          en: "Higher Highs & Higher Lows (HH/HL) show an uptrend; Lower Highs & Lower Lows (LH/LL) show a downtrend; flat swings show sideways consolidation.",
          ne: "माथिल्ला उच्च र तल्ला उच्च (HH/HL) ले अपट्रेन्ड, तल्ला उच्च र तल्ला न्यून (LH/LL) ले डाउनट्रेन्ड र तेर्सो चालले साइडवेज देखाउँछ।"
        },
        example: {
          en: "Pullbacks holding above the prior low keep the uptrend structure intact.",
          ne: "घट्दा पनि अघिल्लो तल्लो बिन्दुभन्दा माथि अडिए अपट्रेन्ड कायम रहन्छ।"
        }
      },
      {
        title: { en: "Volume Confirmation", ne: "भोल्युम पुष्टीकरण" },
        visualDiagram: `PRICE:   ---[Resistance]---  /‾‾‾ (Breakout)
VOLUME:     |      |          |||  (High Volume)`,
        body: {
          en: "High volume on breakouts supports conviction, while low volume on rallies often signals weak momentum.",
          ne: "ब्रेकआउटमा उच्च भोल्युमले चाललाई बल दिन्छ भने कम भोल्युमको बढाइ कमजोर हुन सक्छ।"
        },
        example: {
          en: "A breakout above resistance with much higher-than-average volume is more reliable.",
          ne: "औसतभन्दा धेरै भोल्युमसहित रेसिस्टेन्स नाघ्दा ब्रेकआउट बढी भरपर्दो हुन्छ।"
        }
      },
      {
        title: { en: "Moving Averages", ne: "मुभिङ एभरेज" },
        visualDiagram: `Price Above Rising MA = Bullish Bias
Price Below Falling MA = Bearish Bias`,
        body: {
          en: "Moving averages smooth daily noise. Price above a rising MA shows bullish bias; price below a falling MA shows bearish bias.",
          ne: "मुभिङ एभरेजले दैनिक उतारचढाव सम्याउँछ। बढ्दो MA भन्दा माथि बुलिस र घट्दो MA भन्दा तल बेयरिस संकेत हुन्छ।"
        },
        example: {
          en: "20-day, 50-day, and 200-day averages help gauge short, medium, and long-term trend.",
          ne: "२०, ५० र २०० दिने एभरेजले छोटो, मध्यम र दीर्घकालीन ट्रेन्ड बुझ्न सघाउँछ।"
        }
      },
      {
        title: { en: "RSI Momentum Basics", ne: "RSI मोमेन्टम बेसिक्स" },
        visualDiagram: `70+ : Overbought Zone
50  : Centerline
30- : Oversold Zone`,
        body: {
          en: "RSI (0–100) measures speed of price moves. Above 70 is overbought and below 30 is oversold—always read alongside trend and support/resistance.",
          ne: "RSI (०–१००) ले गतिको रफ्तार नाप्छ। ७० माथि Overbought र ३० तल Oversold हुन्छ; ट्रेन्ड र सपोर्ट/रेसिस्टेन्ससँगै हेर्नुहोस्।"
        },
        example: {
          en: "Oversold RSI near strong support is safer to watch than buying blindly in a downtrend.",
          ne: "डाउनट्रेन्डमा आँखा चिम्लेर किन्नुभन्दा बलियो सपोर्ट नजिकको न्यून RSI हेर्नु उपयुक्त हुन्छ।"
        }
      },
      {
        title: { en: "Entry, Stop-Loss & Target", ne: "प्रवेश, स्टप-लस र लक्ष्य" },
        visualDiagram: `Target  -------------------
Entry   -------------------
Stop    -------------------`,
        body: {
          en: "Define Entry, Stop-Loss, and Target before trading, aiming for a favorable Risk-to-Reward ratio (such as 1:2 or better).",
          ne: "कारोबारअघि नै Entry, Stop-Loss र Target तोक्नुहोस् र कम्तीमा १:२ जस्तो जोखिम-प्रतिफल अनुपात राख्नुहोस्।"
        },
        example: {
          en: "Risking Rs. 15 per share for a Rs. 45 target gives a 1:3 risk-to-reward ratio.",
          ne: "रु. १५ घाटाको जोखिममा रु. ४५ लक्ष्य राख्दा १:३ अनुपात बन्छ।"
        }
      }
    ]
  },
  {
    id: "candlestick-patterns",
    num: "05",
    title: { en: "Candlestick Patterns", ne: "क्यान्डलस्टिक प्याटर्न" },
    desc: {
      en: "Green/red candles, wicks, hammer & shooting star, engulfing, and context/confirmation.",
      ne: "हरियो/रातो क्यान्डल, विक, ह्यामर/सुटिङ स्टार, इन्गल्फिङ र सन्दर्भ/पुष्टीकरण।"
    },
    lessonsCount: 5,
    level: { en: "Beginner", ne: "सुरुवाती" },
    visualCue: {
      en: "Green (Close > Open) · Red (Close < Open) · Context + Confirmation",
      ne: "हरियो (Close > Open) · रातो (Close < Open) · सन्दर्भ + पुष्टीकरण"
    },
    lessons: [
      {
        title: { en: "Green & Red Candles", ne: "हरियो र रातो क्यान्डल" },
        visualDiagram: `GREEN: Close > Open     RED: Close < Open
  |       ┌───┐           |       ┌───┐
  |       │ ▓ │           |       │ ░ │
  |       └───┘           |       └───┘`,
        body: {
          en: "A green candle closes above its open (bullish push); a red candle closes below its open (bearish pressure).",
          ne: "हरियो क्यान्डल ओपनिङभन्दा माथि बन्द हुन्छ (खरिद चाप); रातो क्यान्डल ओपनिङभन्दा तल बन्द हुन्छ (बिक्री चाप)।"
        },
        example: {
          en: "Open 2,700 and Close 2,755 forms a green candle body.",
          ne: "ओपन २,७०० र क्लोज २,७५५ भए हरियो बडी बन्छ।"
        }
      },
      {
        title: { en: "Wicks & Price Rejection", ne: "विक्स र मूल्य अस्वीकृति" },
        visualDiagram: `Lower Wick: Buyers lifted from low
Upper Wick: Sellers rejected high`,
        body: {
          en: "Upper wicks show rejection at higher prices; lower wicks show buying support after a dip.",
          ne: "माथिल्लो विकले माथिल्लो मूल्यमा अवरोध र तल्लो विकले तल्लो स्तरमा खरिद टेवा देखाउँछ।"
        },
        example: {
          en: "A long lower wick near support shows buyers pushed price back up before close.",
          ne: "सपोर्ट नजिक लामो तल्लो विकले क्लोज हुनुअघि खरिदकर्ताले मूल्य माथि तानेको देखाउँछ।"
        }
      },
      {
        title: { en: "Hammer & Shooting Star", ne: "ह्यामर र सुटिङ स्टार" },
        visualDiagram: `HAMMER (Bottom)         SHOOTING STAR (Top)
  ┌───┐                         |
  └───┘                         |
    |                         ┌───┐
    |                         └───┘`,
        body: {
          en: "Hammer has a small body and long lower wick near support/bottom; Shooting Star has a small body and long upper wick near resistance/top.",
          ne: "ह्यामरमा सानो बडी र लामो तल्लो विक (सपोर्ट/पिँधमा) हुन्छ; सुटिङ स्टारमा सानो बडी र लामो माथिल्लो विक (रेसिस्टेन्स/टुप्पोमा) हुन्छ।"
        },
        example: {
          en: "Wait for follow-through confirmation rather than acting on a candle before close.",
          ne: "क्यान्डल बन्द नहुँदै हतार नगरी भोलिपल्टको पुष्टीकरण हेर्नुहोस्।"
        }
      },
      {
        title: { en: "Bullish & Bearish Engulfing", ne: "बुलिस र बेयरिस इन्गल्फिङ" },
        visualDiagram: `BULLISH:   ┌───┐     BEARISH:   ┌───┐
     ┌───┐ │ ▓ │          ┌───┐ │ ░ │
     │ ░ │ │ ▓ │          │ ▓ │ │ ░ │`,
        body: {
          en: "Bullish engulfing has a large green body covering the prior small red body; bearish engulfing has a large red body covering the prior small green body.",
          ne: "बुलिस इन्गल्फिङमा ठूलो हरियो बडीले अघिल्लो सानो रातो बडीलाई ढाक्छ; बेयरिसमा ठूलो रातो बडीले अघिल्लो सानो हरियो बडीलाई ढाक्छ।"
        },
        example: {
          en: "Strong engulfing candles at key levels carry more weight than mid-range noise.",
          ne: "बीचको हल्लाभन्दा मुख्य सपोर्ट/रेसिस्टेन्समा बनेको इन्गल्फिङ बढी अर्थपूर्ण हुन्छ।"
        }
      },
      {
        title: { en: "Context & Confirmation", ne: "सन्दर्भ र पुष्टीकरण" },
        body: {
          en: "Never trade a candlestick pattern in isolation—check key chart levels, volume, and candle close confirmation first.",
          ne: "क्यान्डल प्याटर्नलाई एक्लै नहेर्नुहोस्—सपोर्ट/रेसिस्टेन्स, भोल्युम र क्लोज पुष्टीकरण जाँच्नुहोस्।"
        },
        example: {
          en: "A Hammer at major support with volume confirmation is much stronger than a random mid-chart candle.",
          ne: "मुख्य सपोर्ट र भोल्युमसहितको ह्यामर बीच बाटोको क्यान्डलभन्दा बलियो हुन्छ।"
        }
      }
    ]
  },
  {
    id: "support-resistance",
    num: "06",
    title: { en: "Support & Resistance", ne: "सपोर्ट र रेसिस्टेन्स" },
    desc: {
      en: "Floor/ceiling zones, role reversal (polarity), trendlines, and breakout vs fakeout.",
      ne: "सपोर्ट/रेसिस्टेन्स जोन, भूमिका परिवर्तन, ट्रेन्डलाइन र ब्रेकआउट/फेकआउट।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "Support Floor ↔ Resistance Ceiling → Breakout / Role Reversal",
      ne: "सपोर्ट फ्लोर ↔ रेसिस्टेन्स सिलिङ → ब्रेकआउट / भूमिका परिवर्तन"
    },
    lessons: [
      {
        title: { en: "Support Zones (Demand Floor)", ne: "सपोर्ट जोन (खरिद टेवा)" },
        body: {
          en: "Support is a price zone where falling price repeatedly finds buying interest and bounces. Treat it as a zone rather than a single exact rupee.",
          ne: "सपोर्ट त्यो मूल्य क्षेत्र हो जहाँ घट्दो मूल्यमा खरिदकर्ता पसेर मूल्य माथि फर्किन्छ। यसलाई एउटै अंकभन्दा पनि जोनका रूपमा हेर्नुहोस्।"
        },
        example: {
          en: "If price bounces around Rs. 480–Rs. 490 multiple times, that band acts as support.",
          ne: "मूल्य रु. ४८०–रु. ४९० वरिपरि पटक-पटक फर्किए त्यो क्षेत्र सपोर्ट हो।"
        }
      },
      {
        title: { en: "Resistance Zones (Supply Ceiling)", ne: "रेसिस्टेन्स जोन (बिक्री अवरोध)" },
        body: {
          en: "Resistance is a price zone where rising price faces selling pressure and stalls or pulls back.",
          ne: "रेसिस्टेन्स त्यो मूल्य क्षेत्र हो जहाँ बढ्दो मूल्यमा बिक्री चाप आएर वृद्धि रोकिन्छ वा तल झर्छ।"
        },
        example: {
          en: "Repeated rejections near Rs. 560 mark an overhead resistance zone.",
          ne: "रु. ५६० नजिक पटक-पटक मूल्य रोकिए माथिल्लो रेसिस्टेन्स जोन बन्छ।"
        }
      },
      {
        title: { en: "Support & Resistance Flip", ne: "सपोर्ट र रेसिस्टेन्सको भूमिका परिवर्तन" },
        body: {
          en: "Once broken decisively, old resistance often becomes new support, and broken support often turns into resistance.",
          ne: "रेसिस्टेन्स बलियो गरी तोडिएपछि पछि त्यही क्षेत्र सपोर्ट बन्न सक्छ र सपोर्ट तोडिए रेसिस्टेन्स बन्न सक्छ।"
        },
        example: {
          en: "After breaking above Rs. 560, a pullback retesting Rs. 560 as support is a classic check.",
          ne: "रु. ५६० तोडेर मूल्य फेरि रु. ५६० तिरै झर्दा त्यहाँ सपोर्ट अडिन्छ कि जाँचिन्छ।"
        }
      },
      {
        title: { en: "Trendlines & Channels", ne: "ट्रेन्डलाइन र च्यानल" },
        body: {
          en: "Connect rising swing lows for an ascending trendline or falling swing highs for a descending trendline.",
          ne: "बढ्दो तल्ला बिन्दु जोडेर अप ट्रेन्डलाइन र घट्दो माथिल्ला बिन्दु जोडेर डाउन ट्रेन्डलाइन बन्छ।"
        },
        example: {
          en: "A trendline touched cleanly at least two to three times is clearer to follow.",
          ne: "कम्तीमा दुई–तीन पटक स्पष्ट छोएको ट्रेन्डलाइन हेर्न सजिलो हुन्छ।"
        }
      },
      {
        title: { en: "Breakouts vs Fakeouts", ne: "ब्रेकआउट र फेकआउट" },
        body: {
          en: "A genuine breakout closes beyond the zone with strong volume, whereas a fakeout quickly slips back inside the range.",
          ne: "साँचो ब्रेकआउट बलियो भोल्युमसहित बाहिर बन्द हुन्छ भने फेकआउट छिट्टै भित्रै फर्कन्छ।"
        },
        example: {
          en: "Avoid chasing a breakout candle that immediately reverses back below the level.",
          ne: "स्तर नाघेर तुरुन्तै तल झर्ने क्यान्डलको पछि नलाग्नुहोस्।"
        }
      }
    ]
  },
  {
    id: "risk-management",
    num: "07",
    title: { en: "Risk Management", ne: "जोखिम व्यवस्थापन" },
    desc: {
      en: "Capital preservation, position sizing, stop-loss rules, diversification, and drawdown recovery.",
      ne: "पुँजी सुरक्षा, पोजिसन साइज, स्टप-लस नियम, विविधीकरण र घाटा पूर्ति।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "Capital First → Position Size → Stop-Loss → Diversification",
      ne: "पहिलो पुँजी सुरक्षा → पोजिसन साइज → स्टप-लस → विविधीकरण"
    },
    lessons: [
      {
        title: { en: "Capital Preservation First", ne: "पहिलो प्राथमिकता पुँजी सुरक्षा" },
        body: {
          en: "Protecting your capital lets you stay in the market and learn over time. Never put money you cannot afford to see fluctuate.",
          ne: "पुँजी सुरक्षित राख्दा मात्र बजारमा टिकिरहन र सिकिरहन सकिन्छ। नहुने/आवश्यक पैसा जोखिममा नराख्नुहोस्।"
        },
        example: {
          en: "Small controlled losses are far easier to recover from than deep drawdowns.",
          ne: "सानो नियन्त्रित घाटा ठूलो घाटाभन्दा सजिलै पूर्ति गर्न सकिन्छ।"
        }
      },
      {
        title: { en: "Position Sizing Basics", ne: "पोजिसन साइजको आधार" },
        body: {
          en: "Decide how many kitta to buy based on your account size and maximum acceptable loss—not on excitement.",
          ne: "जोशमा होइन, आफ्नो कुल पुँजी र सहन सक्ने अधिकतम घाटाअनुसार कति कित्ता लिने तय गर्नुहोस्।"
        },
        example: {
          en: "Splitting capital across planned entries avoids going all-in at one price.",
          ne: "एउटै मूल्यमा सबै पैसा नलगाई योजनाअनुसार भाग लगाउँदा जोखिम घट्छ।"
        }
      },
      {
        title: { en: "Stop-Loss Discipline", ne: "स्टप-लस अनुशासन" },
        body: {
          en: "A stop-loss limits damage when a trade idea is invalidated. Moving it lower to avoid accepting a loss increases risk.",
          ne: "विश्लेषण गलत हुँदा स्टप-लसले क्षति सीमित गर्छ। घाटा छल्न स्टप-लस झन् तल सार्दा जोखिम बढ्छ।"
        },
        example: {
          en: "Place stop-loss logically beyond support/invalid level rather than randomly.",
          ne: "अनुमानमा होइन, सपोर्ट/अमान्य स्तरभन्दा तल तार्किक रूपमा स्टप-लस राख्नुहोस्।"
        }
      },
      {
        title: { en: "Diversification Across Sectors", ne: "क्षेत्रगत विविधीकरण" },
        body: {
          en: "Avoid holding only one risky stock or one narrow sector so a single sector drop does not hit your entire portfolio.",
          ne: "एउटै जोखिमपूर्ण सेयर वा एउटै क्षेत्रमा मात्र केन्द्रित हुँदा पूरै पोर्टफोलियोमा असर पर्न सक्छ।"
        },
        example: {
          en: "Balancing quality holdings with cash reserve gives flexibility during market dips.",
          ne: "गुणस्तरीय सेयरसँगै केही नगद/लिक्विडिटी राख्दा बजार घट्दा सहज हुन्छ।"
        }
      },
      {
        title: { en: "Understanding Drawdown Math", ne: "घाटा पूर्तिको गणित (Drawdown)" },
        body: {
          en: "A 50% loss requires a 100% gain just to get back to breakeven. Preventing big losses saves months of effort.",
          ne: "५०% घाटा भए पुरानो अवस्थामा फर्किन १००% नाफा चाहिन्छ। ठूलो घाटा जोगाउँदा समय र मिहिनेत बच्छ।"
        },
        example: {
          en: "A 20% loss needs a 25% gain to recover, whereas a 50% loss needs 100%.",
          ne: "२०% घाटा पूर्ति गर्न २५% नाफा चाहिन्छ भने ५०% घाटा पूर्ति गर्न १००% चाहिन्छ।"
        }
      }
    ]
  },
  {
    id: "trading-psychology",
    num: "08",
    title: { en: "Trading Psychology", ne: "ट्रेडिङ साइकोलोजी" },
    desc: {
      en: "Controlling FOMO, fear & panic selling, overtrading, revenge trades, and journaling.",
      ne: "FOMO नियन्त्रण, डर र आत्तिने बिक्री, ओभरट्रेडिङ, बदला कारोबार र जर्नल।"
    },
    lessonsCount: 5,
    level: { en: "Intermediate", ne: "मध्यम" },
    visualCue: {
      en: "Calm Mind → No FOMO / Revenge → Trade Journal → Steady Habits",
      ne: "शान्त मन → FOMO/बदला नियन्त्रण → जर्नल → स्थिर बानी"
    },
    lessons: [
      {
        title: { en: "Controlling FOMO (Fear Of Missing Out)", ne: "FOMO नियन्त्रण गर्ने तरिका" },
        body: {
          en: "FOMO pushes beginners to buy green spikes late at night or mid-session without a plan. Missing one move is normal; chasing bad entries hurts.",
          ne: "FOMO ले योजनाबिना माथिल्लो हरियो उछालमा महँगो किन्न उक्साउँछ। एउटा मौका छुट्नु सामान्य हो, गलत प्रवेश महँगो पर्छ।"
        },
        example: {
          en: "If a stock has already jumped sharply away from support, wait for a proper setup instead of chasing.",
          ne: "सपोर्टबाट धेरै माथि गइसकेको सेयर लखेट्नुको सट्टा सही मौका पर्खनुहोस्।"
        }
      },
      {
        title: { en: "Fear & Panic Selling", ne: "डर र आत्तिने बिक्री (Panic Selling)" },
        body: {
          en: "Red days trigger fear and emotional selling. Review your thesis, support levels, and position size before reacting.",
          ne: "रातो दिनमा डर लागेर आत्तिँदै बेच्ने बानी हुन्छ। प्रतिक्रिया दिनुअघि कारण, सपोर्ट र कित्ता संख्या जाँच्नुहोस्।"
        },
        example: {
          en: "Distinguish normal market pullbacks from genuine fundamental or structural breakdowns.",
          ne: "सामान्य करेक्सन र वास्तविक संरचनात्मक गिरावटबीचको फरक छुट्याउनुहोस्।"
        }
      },
      {
        title: { en: "Avoiding Overtrading", ne: "ओभरट्रेडिङबाट बच्ने" },
        body: {
          en: "Trading every day or forcing trades out of boredom increases fees and mistakes. Quality setups matter more than trade count.",
          ne: "हरेक दिन वा बोर लागेर जबरजस्ती कारोबार गर्दा शुल्क र गल्ती बढ्छ। संख्याभन्दा गुणस्तरीय मौका महत्त्वपूर्ण हुन्छ।"
        },
        example: {
          en: "Sitting on cash when setups are unclear is a valid decision.",
          ne: "स्पष्ट मौका नदेखिँदा नगदमै बस्नु पनि एक सही निर्णय हो।"
        }
      },
      {
        title: { en: "No Revenge Trading", ne: "बदला कारोबार नगर्ने" },
        body: {
          en: "Never double your size immediately after a loss to win it back quickly. Step away, breathe, and reset.",
          ne: "घाटा लागेलगत्तै छिटो असुल्न दोब्बर कित्ता नलिनुहोस्। एकछिन रोकिनुहोस्, श्वास लिनुहोस् र मन शान्त पार्नुहोस्।"
        },
        example: {
          en: "Taking a short break after a stop-loss prevents emotional chain mistakes.",
          ne: "स्टप-लसपछि छोटो विश्राम लिँदा भावनात्मक गल्तीको श्रृंखला रोकिन्छ।"
        }
      },
      {
        title: { en: "Keeping a Trade Journal", ne: "कारोबार जर्नल राख्ने बानी" },
        body: {
          en: "Record why you entered, your stop-loss and target, emotions, and outcome. Reviewing past notes improves decisions faster.",
          ne: "किन किनियो, स्टप-लस/लक्ष्य के थियो, मनको अवस्था कस्तो थियो र नतिजा के आयो लेख्नुहोस्। पुरानो नोट हेर्दा सुधार छिटो हुन्छ।"
        },
        example: {
          en: "Weekly journal review reveals recurring habits like buying tips or skipping stop-loss.",
          ne: "साप्ताहिक समीक्षाबाट टिप्स पछ्याउने वा स्टप-लस नराख्ने बानी सजिलै देखिन्छ।"
        }
      }
    ]
  },
  {
    id: "advanced-technical",
    num: "09",
    title: { en: "Advanced Technical Analysis", ne: "एडभान्स टेक्निकल एनालाइसिस" },
    desc: {
      en: "Chart ranges/breakouts, multiple timeframes, divergences, and market breadth awareness.",
      ne: "रेन्ज/ब्रेकआउट, मल्टिपल टाइमफ्रेम, डाइभर्जेन्स र समग्र बजार बुझाइ।"
    },
    lessonsCount: 5,
    level: { en: "Advanced", ne: "एडभान्स" },
    visualCue: {
      en: "Higher Timeframe → Range / Breakout → Volume & Divergence",
      ne: "ठूलो टाइमफ्रेम → रेन्ज/ब्रेकआउट → भोल्युम र डाइभर्जेन्स"
    },
    lessons: [
      {
        title: { en: "Consolidation Ranges & Breakouts", ne: "कन्सोलिडेसन रेन्ज र ब्रेकआउट" },
        body: {
          en: "Tight ranges between support and resistance often build energy before a directional move. Watch volume and closing strength on breakouts.",
          ne: "सपोर्ट र रेसिस्टेन्सबीचको साँघुरो दायरापछि दिशात्मक चाल आउन सक्छ। ब्रेकआउटमा भोल्युम र क्लोजिङ हेर्नुहोस्।"
        },
        example: {
          en: "A clean close outside a multi-week range is stronger than a brief intraday wick.",
          ne: "दिनको सानो विकभन्दा धेरै हप्ताको दायराबाहिर बलियो क्लोज हुनु बढी अर्थपूर्ण हुन्छ।"
        }
      },
      {
        title: { en: "Multiple Timeframe Alignment", ne: "मल्टिपल टाइमफ्रेम तालमेल" },
        body: {
          en: "Check a higher timeframe (like daily/weekly) for overall trend direction before timing entries on a shorter timeframe.",
          ne: "छोटो टाइमफ्रेममा प्रवेश गर्नुअघि दैनिक वा साप्ताहिक चार्टमा मुख्य ट्रेन्ड कस्तो छ हेर्नुहोस्।"
        },
        example: {
          en: "Trading with the higher-timeframe trend usually offers smoother follow-through than fighting it.",
          ne: "मुख्य ट्रेन्डको दिशामा कारोबार गर्दा विपरीत दिशामा जानुभन्दा सहज हुन्छ।"
        }
      },
      {
        title: { en: "RSI Divergence Basics", ne: "RSI डाइभर्जेन्स बेसिक्स" },
        body: {
          en: "Divergence happens when price makes a new high or low, but RSI does not confirm it—signaling possible momentum slowdown.",
          ne: "मूल्यले नयाँ उच्च वा न्यून बनाउँदा RSI ले साथ नदिए डाइभर्जेन्स हुन्छ; यसले गति कमजोर हुन सक्ने संकेत दिन्छ।"
        },
        example: {
          en: "Always wait for price structure confirmation rather than anticipating a reversal on divergence alone.",
          ne: "डाइभर्जेन्स मात्र देखेर हतार नगर्नुहोस्; मूल्य संरचनाको पुष्टीकरण पर्खनुहोस्।"
        }
      },
      {
        title: { en: "Market Breadth & Sector Rotation", ne: "बजारको चौडाइ र क्षेत्रगत घुमाउ" },
        body: {
          en: "In NEPSE, capital often rotates across banking, hydropower, finance, microfinance, and manufacturing. Watch turnover and sector leaders.",
          ne: "नेप्सेमा पुँजी बैंकिङ, हाइड्रो, फाइनान्स, लघुवित्त र उत्पादनमूलक क्षेत्रमा घुमिरहन्छ। कारोबार रकम र लिडर सेयर हेर्नुहोस्।"
        },
        example: {
          en: "Broad participation across multiple sectors supports healthier market moves.",
          ne: "धेरै क्षेत्रमा कारोबार फैलिए बजारको चाल बढी स्वस्थ मानिन्छ।"
        }
      },
      {
        title: { en: "Avoiding Indicator Overload", ne: "इन्डिकेटरको ओभरलोडबाट बच्ने" },
        body: {
          en: "Too many conflicting indicators clutter charts and cause hesitation. Keep 2–3 simple tools that you understand well.",
          ne: "धेरै इन्डिकेटर थुपार्दा चार्ट अस्पष्ट र निर्णय ढिलो हुन्छ। आफूले राम्ररी बुझेका २–३ सजिला आधार मात्र राख्नुहोस्।"
        },
        example: {
          en: "Price structure + volume + one moving average is often cleaner than ten indicators.",
          ne: "दसवटा इन्डिकेटरभन्दा मूल्य संरचना + भोल्युम + एउटा मुभिङ एभरेज सफा हुन्छ।"
        }
      }
    ]
  },
  {
    id: "trading-checklist",
    num: "10",
    title: { en: "Practical Trading Checklist", ne: "व्यावहारिक कारोबार चेकलिस्ट" },
    desc: {
      en: "Pre-market prep, entry checklist, post-trade review, and long-term investor habits.",
      ne: "बजारअघिको तयारी, प्रवेश चेकलिस्ट, कारोबारपछिको समीक्षा र दीर्घकालीन बानी।"
    },
    lessonsCount: 5,
    level: { en: "All Levels", ne: "सबै तह" },
    visualCue: {
      en: "Prep → Verify → Risk Check → Review",
      ne: "तयारी → जाँच → जोखिम जाँच → समीक्षा"
    },
    lessons: [
      {
        title: { en: "Pre-Market Preparation", ne: "बजार खुल्नुअघिको तयारी" },
        body: {
          en: "Before 11:00 AM, check official news/notices, key index & stock levels, and your watchlist without rushing.",
          ne: "बिहान ११:०० बजेअघि आधिकारिक सूचना, मुख्य स्तर र वाचलिस्ट शान्त भएर जाँच्नुहोस्।"
        },
        example: {
          en: "Know your levels before market hours so you do not react impulsively when price moves fast.",
          ne: "बजार चल्नुअघि नै स्तर तोक्दा छिटो उतारचढावमा आत्तिने सम्भावना कम हुन्छ।"
        }
      },
      {
        title: { en: "Pre-Entry 4-Point Check", ne: "किन्नुअघि ४-बुँदे जाँच" },
        body: {
          en: "Before buying, check: (1) Trend/level context, (2) Volume/confirmation, (3) Stop-loss & target, and (4) Position size.",
          ne: "किन्नुअघि: (१) ट्रेन्ड/स्तर, (२) भोल्युम/पुष्टीकरण, (३) स्टप-लस/लक्ष्य र (४) कित्ता संख्या चारै कुरा जाँच्नुहोस्।"
        },
        example: {
          en: "If any key check is missing, skip the trade and wait for a cleaner setup.",
          ne: "कुनै मुख्य कुरा नमिले कारोबार नगर्नुहोस् र स्पष्ट मौका पर्खनुहोस्।"
        }
      },
      {
        title: { en: "During Market Hours Rules", ne: "कारोबार समयका नियम" },
        body: {
          en: "Use limit orders, avoid chasing sudden spikes blindly, and stick to your pre-planned stop-loss.",
          ne: "लिमिट अर्डर प्रयोग गर्नुहोस्, अचानकको उछालमा अन्धाधुन्ध नदगुर्नुहोस् र स्टप-लस कायम राख्नुहोस्।"
        },
        example: {
          en: "Double-check symbol, kitta, and price before confirming any TMS order.",
          ne: "TMS मा अर्डर पक्का गर्नुअघि संकेत, कित्ता र मूल्य एकपटक राम्ररी हेर्नुहोस्।"
        }
      },
      {
        title: { en: "Post-Trade & EDIS Routine", ne: "कारोबारपछि र EDIS बानी" },
        body: {
          en: "After the session, note what went right or wrong in your journal, and complete EDIS on time whenever you sell shares.",
          ne: "कारोबारपछि के सही वा गलत भयो जर्नलमा लेख्नुहोस् र सेयर बेचे समयमै EDIS पूरा गर्नुहोस्।"
        },
        example: {
          en: "Checking MeroShare EDIS right after selling helps prevent missed deadlines.",
          ne: "सेयर बेचेपछि मेरोसेयरको EDIS समयमै जाँच्दा जरिवानाको जोखिम रहँदैन।"
        }
      },
      {
        title: { en: "Long-Term Investor Habits", ne: "दीर्घकालीन लगानीकर्ताका बानी" },
        body: {
          en: "Keep learning continuously, review fundamentals periodically, stay patient, and remember that education reduces costly mistakes.",
          ne: "निरन्तर सिकिरहनुहोस्, समय-समयमा फन्डामेन्टल जाँच्नुहोस्, धैर्य राख्नुहोस् र सिकाइबाटै गल्ती घटाउनुहोस्।"
        },
        example: {
          en: "Consistent discipline matters far more than trying to guess every short-term swing.",
          ne: "हरेक छोटो चाल अनुमान गर्नुभन्दा निरन्तर अनुशासन बढी महत्त्वपूर्ण हुन्छ।"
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

  const [chartMode, setChartMode] = useState("candles");
  const [activeCandleIdx, setActiveCandleIdx] = useState(5);

  const t = (en, ne) => (lang === "ne" ? ne : en);

  const navigateTo = (targetPage) => {
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeCourse =
    COURSES.find((c) => c.id === selectedCourseId) || COURSES[0];
  const safeLessonIdx =
    lessonIdx >= 0 && lessonIdx < activeCourse.lessons.length ? lessonIdx : 0;
  const activeLesson = activeCourse.lessons[safeLessonIdx];

  const openLesson = (courseId, idx = 0) => {
    const matchedCourse = COURSES.find((c) => c.id === courseId) || COURSES[0];
    const boundedIdx =
      idx >= 0 && idx < matchedCourse.lessons.length ? idx : 0;
    setSelectedCourseId(matchedCourse.id);
    setLessonIdx(boundedIdx);
    setPage("lesson");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goNextLesson = () => {
    if (safeLessonIdx + 1 < activeCourse.lessons.length) {
      openLesson(activeCourse.id, safeLessonIdx + 1);
    } else {
      const currentCoursePos = COURSES.findIndex((c) => c.id === activeCourse.id);
      const nextCourse = COURSES[(currentCoursePos + 1) % COURSES.length];
      openLesson(nextCourse.id, 0);
    }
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
                    "Clear lessons on IPOs, NEPSE & TMS, fundamentals, candlesticks, support/resistance, risk management, and trading habits.",
                    "आईपीओ, नेप्से र TMS, फन्डामेन्टल, क्यान्डलस्टिक, सपोर्ट/रेजिस्टन्स, जोखिम व्यवस्थापन र कारोबार बानीबारे स्पष्ट पाठहरू।"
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
                    {t("Explore Courses", "कोर्सहरू हेर्नुहोस्")}
                  </button>
                </div>
                <div className="nt-stats-row">
                  <div>
                    <strong>{COURSES.length}</strong>
                    <span>{t("Courses", "कोर्सहरू")}</span>
                  </div>
                  <div>
                    <strong>{COURSES.length * 5}</strong>
                    <span>{t("Lessons", "पाठहरू")}</span>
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
                      "Stock Market Learning Courses",
                      "सेयर बजार सिकाइ कोर्सहरू"
                    )}
                  </h2>
                  <p>
                    {t(
                      "Two-column course cards with step-by-step lessons, diagrams, and practical NEPSE examples.",
                      "पाठ, रेखाचित्र र व्यावहारिक नेप्से उदाहरणसहित सफा दुई-कलम कोर्स कार्डहरू।"
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  className="nt-btn-secondary"
                  onClick={() => navigateTo("courses")}
                >
                  {t("View All Courses →", "सबै कोर्स हेर्नुहोस् →")}
                </button>
              </div>

              <div className="nt-courses-two-col">
                {COURSES.map((course) => (
                  <article
                    key={course.id}
                    className="nt-course-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => openLesson(course.id, 0)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLesson(course.id, 0);
                      }
                    }}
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
                        {t("Start Course →", "कोर्स सुरु गर्नुहोस् →")}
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
                  <h2>
                    {t("Your Learning Roadmap", "तपाईंको सिकाइ रोडम्याप")}
                  </h2>
                  <p>
                    {t(
                      "Click any stage to jump straight into its first lesson, or view the full progression.",
                      "कुनै पनि चरण थिचेर सिधै पहिलो पाठमा जानुहोस् वा पूरा रोडम्याप हेर्नुहोस्।"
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
                {[
                  {
                    num: "1",
                    title: t("Beginner Foundation", "बिगिनर फाउन्डेसन"),
                    desc: t(
                      "IPO steps, DEMAT/MeroShare & NEPSE/TMS basics.",
                      "आईपीओ चरण, डिम्याट/मेरोसेयर र नेप्से/TMS बेसिक्स।"
                    ),
                    courseId: "ipo-basics",
                    lessonIndex: 0
                  },
                  {
                    num: "2",
                    title: t("Company Analysis", "कम्पनी विश्लेषण"),
                    desc: t(
                      "EPS, P/E ratio, reserves/debt & dividends.",
                      "EPS, P/E अनुपात, जगेडा/ऋण र लाभांश।"
                    ),
                    courseId: "fundamental-analysis",
                    lessonIndex: 0
                  },
                  {
                    num: "3",
                    title: t("Chart & Candles", "चार्ट र क्यान्डल"),
                    desc: t(
                      "Candlesticks, wicks, support/resistance & trends.",
                      "क्यान्डलस्टिक, विक, सपोर्ट/रेजिस्टन्स र ट्रेन्ड।"
                    ),
                    courseId: "candlestick-patterns",
                    lessonIndex: 0
                  },
                  {
                    num: "4",
                    title: t("Risk & Discipline", "जोखिम र अनुशासन"),
                    desc: t(
                      "Stop-loss, position sizing, psychology & checklist.",
                      "स्टप-लस, पोजिसन साइज, साइकोलोजी र चेकलिस्ट।"
                    ),
                    courseId: "risk-management",
                    lessonIndex: 0
                  }
                ].map((step) => (
                  <button
                    key={step.num}
                    type="button"
                    className="nt-step-card"
                    style={{ textAlign: "left", cursor: "pointer", width: "100%" }}
                    onClick={() => openLesson(step.courseId, step.lessonIndex)}
                  >
                    <span className="nt-step-num">{step.num}</span>
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </button>
                ))}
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
                <h2>{t("Stock Market Courses", "सेयर बजार कोर्सहरू")}</h2>
                <p>
                  {t(
                    "Select any course to read its lessons, diagrams, and examples.",
                    "पाठ, रेखाचित्र र उदाहरण पढ्न कुनै पनि कोर्स छान्नुहोस्।"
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

      {page === "lesson" && activeLesson && (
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
                      className={idx === safeLessonIdx ? "active" : ""}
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
                  {t("LESSON", "पाठ")} {safeLessonIdx + 1} {t("OF", "अफ")}{" "}
                  {activeCourse.lessons.length}
                </span>
              </div>

              <h2>{t(activeLesson.title.en, activeLesson.title.ne)}</h2>

              <div className="nt-visual-strip nt-mb-md">
                {t(activeCourse.visualCue.en, activeCourse.visualCue.ne)}
              </div>

              {activeLesson.visualDiagram && (
                <pre
                  className="nt-visual-strip nt-mb-md"
                  style={{
                    whiteSpace: "pre-wrap",
                    overflowX: "auto",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: "12px",
                    lineHeight: 1.5
                  }}
                >
                  {activeLesson.visualDiagram}
                </pre>
              )}

              <p className="nt-lesson-body">
                {t(activeLesson.body.en, activeLesson.body.ne)}
              </p>

              {activeLesson.example && (
                <div className="nt-example-box">
                  <small>
                    {t("PRACTICAL EXAMPLE", "व्यावहारिक उदाहरण")}
                  </small>
                  <p>{t(activeLesson.example.en, activeLesson.example.ne)}</p>
                </div>
              )}

              {(activeCourse.id === "candlestick-patterns" ||
                activeCourse.id === "technical-analysis" ||
                activeCourse.id === "support-resistance") && (
                <div className="nt-mb-md" style={{ marginTop: "24px" }}>
                  {renderCandlestickChart(true)}
                </div>
              )}

              <div className="nt-lesson-nav">
                <button
                  type="button"
                  className="nt-btn-secondary"
                  disabled={safeLessonIdx === 0}
                  onClick={() => openLesson(activeCourse.id, safeLessonIdx - 1)}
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
                    "Start from Beginner Foundation and progress cleanly through each stage.",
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
                  title: t("IPOs & NEPSE Basics", "आईपीओ र नेप्से बेसिक्स"),
                  desc: t(
                    "Learn IPO application, CRN/allotment, DEMAT/MeroShare, EDIS, and TMS order flow.",
                    "आईपीओ आवेदन, CRN/बाँडफाँट, डिम्याट/मेरोसेयर, EDIS र TMS अर्डर बुझ्नुहोस्।"
                  ),
                  courseId: "ipo-basics"
                },
                {
                  stage: t("Stage 2 · Company Fundamentals", "चरण २ · कम्पनीको आधारभूत अवस्था"),
                  title: t("Fundamental Analysis", "फन्डामेन्टल एनालाइसिस"),
                  desc: t(
                    "Understand sector basics, EPS, P/E ratio, reserves/debt, and dividends.",
                    "क्षेत्रगत बुझाइ, EPS, P/E अनुपात, जगेडा/ऋण र लाभांश बुझ्नुहोस्।"
                  ),
                  courseId: "fundamental-analysis"
                },
                {
                  stage: t("Stage 3 · Charts & Levels", "चरण ३ · चार्ट र मूल्य तहहरू"),
                  title: t("Technicals, Candlesticks & S&R", "टेक्निकल, क्यान्डलस्टिक र सपोर्ट/रेजिस्टन्स"),
                  desc: t(
                    "Read trends, volume, moving averages, RSI, candlesticks, and support/resistance.",
                    "ट्रेन्ड, भोल्युम, मुभिङ एभरेज, RSI, क्यान्डलस्टिक र सपोर्ट/रेजिस्टन्स चिन्नुहोस्।"
                  ),
                  courseId: "technical-analysis"
                },
                {
                  stage: t("Stage 4 · Protection & Habits", "चरण ४ · सुरक्षा र बानी"),
                  title: t("Risk, Psychology & Checklist", "जोखिम, साइकोलोजी र चेकलिस्ट"),
                  desc: t(
                    "Apply stop-loss, position sizing, emotion control, journaling, and pre-trade habits.",
                    "स्टप-लस, पोजिसन साइज, भावना नियन्त्रण, जर्नल र कारोबार बानी अपनाउनुहोस्।"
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

      {page === "about" && (
        <main className="nt-section">
          <div className="nt-container nt-about-box">
            <h2>{t("About NepTrade", "NepTrade बारेमा")}</h2>
            <p>
              {t(
                "NepTrade is an educational learning hub explaining IPOs, NEPSE & TMS, company fundamentals, candlesticks, support/resistance, risk management, and trading habits in Nepali and English.",
                "NepTrade आईपीओ, नेप्से र TMS, फन्डामेन्टल, क्यान्डलस्टिक, सपोर्ट/रेजिस्टन्स, जोखिम व्यवस्थापन र कारोबार बानी नेपाली र अंग्रेजीमा बुझाउने शैक्षिक प्लेटफर्म हो।"
              )}
            </p>
            <div className="nt-disclaimer-box">
              <strong>{t("Educational Disclaimer", "शैक्षिक अस्वीकरण")}</strong>
              <p>
                {t(
                  "All lessons and charts on NepTrade are strictly for educational learning and do not constitute investment or financial advice.",
                  "NepTrade मा रहेका सबै पाठ र चार्ट शैक्षिक सिकाइका लागि मात्र हुन्; यी लगानी वा वित्तीय सल्लाह होइनन्।"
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
                "Stock market learning in Nepali and English. Not financial advice.",
                "नेपाली र अंग्रेजीमा सेयर बजार सिकाइ। वित्तीय सल्लाह होइन।"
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
              {t("All Courses", "सबै कोर्सहरू")}
            </button>
            <button type="button" onClick={() => openLesson("ipo-basics", 0)}>
              {t("How to Apply for IPO", "आईपीओ कसरी भर्ने")}
            </button>
            <button type="button" onClick={() => openLesson("nepse-basics", 0)}>
              {t("NEPSE & TMS Guide", "नेप्से र TMS गाइड")}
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
