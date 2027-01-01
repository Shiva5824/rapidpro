/* =========================================================
   RapidPro storefront — EN / TE / HI + Studio Indian Voice MP3 Guide
   ========================================================= */
(() => {
  "use strict";

  const CONFIG = {
    API_BASE: "https://rapidpro-license-server.onrender.com",
    DEFAULT_PRICE: 200,
    WHATSAPP: "918096715532",
    APPS: [
      { id: "rapidpro", name: "RapidPro", file: "RapidPro.apk", icon: "icon-rapidpro.webp", size: "9.4 MB" },
      { id: "lapak", name: "Lapak", file: "Lapak_5.34.apk", icon: "icon-lapak.svg", size: "14.5 MB" },
      { id: "universal", name: "AutoRideAccept", file: "AutoRideAccept_Universal.apk", icon: "icon-universal.png", size: "45.9 MB" },
      { id: "xacceptor", name: "Xacceptor", file: "Xacceptor_v10.9.apk", icon: "icon-xacceptor.svg", size: "0.6 MB" },
      { id: "driverhero", name: "Driver Hero Pro", file: "DriverHeroPro_v5.18.apk", icon: "icon-driverhero.png", size: "13.7 MB" },
      { id: "drivermate", name: "DriverMate", file: "DriverMate_v1.0.20.apk", icon: "icon-drivermate.svg", size: "17.3 MB" },
    ],
  };

  /* ---------- Studio Indian Neural Audio + Clear Captions ---------- */
  const NARRATION = {
    en: {
      voiceLocale: "en-IN",
      hero: {
        audio: "voice-en-hero.mp3",
        fallback: "Tap the yellow Download App button here to get started.",
        caption: "Tap the yellow “Download App” button",
        focus: "#heroDownloadBtn",
      },
      step1: {
        audio: "voice-en-step1.mp3",
        fallback: "Now tap on whichever app icon you want to download. The download will start immediately.",
        caption: "Tap on the app icon you want to download",
        focus: "#step1",
      },
      step2: {
        audio: "voice-en-step2.mp3",
        priceBound: true,
        fallback: "Next, tap Open QR and Pay to see the payment QR code. After paying {price} rupees, tap the green Send Screenshot on WhatsApp button and send your payment screenshot.",
        caption: "Tap “Open QR & Pay”, pay ₹{price}, then send screenshot on WhatsApp",
        focus: "#openQrBtn",
      },
      sheet: {
        audio: "voice-en-sheet.mp3",
        priceBound: true,
        fallback: "Scan this QR code with PhonePe, Google Pay, or Paytm and pay {price} rupees. Right after paying, take a screenshot, tap the green WhatsApp button below, and send it to get your 10-digit code.",
        caption: "Scan QR & pay ₹{price}, then tap the green WhatsApp button",
        focus: "#sheetWaBtn",
      },
      step3: {
        audio: "voice-en-step3.mp3",
        fallback: "Once you get your 10-digit code on WhatsApp, open the app, paste the code in the box, and tap Activate.",
        caption: "Open the app, paste your 10-digit code, and tap Activate",
        focus: "#howBtn",
      },
    },
    te: {
      voiceLocale: "te-IN",
      hero: {
        audio: "voice-te-hero.mp3",
        fallback: "యాప్ డౌన్‌లోడ్ చేయడానికి, ఇక్కడ ఉన్న పసుపు రంగు డౌన్‌లోడ్ బటన్ నొక్కండి.",
        caption: "పసుపు రంగు “యాప్ డౌన్‌లోడ్” బటన్ నొక్కండి",
        focus: "#heroDownloadBtn",
      },
      step1: {
        audio: "voice-te-step1.mp3",
        fallback: "ఇక్కడ మీకు ఏ యాప్ కావాలో, ఆ యాప్ బొమ్మ మీద నొక్కండి. వెంటనే డౌన్‌లోడ్ అయిపోతుంది.",
        caption: "మీకు ఏ యాప్ కావాలో ఆ యాప్ బొమ్మ మీద నొక్కండి",
        focus: "#step1",
      },
      step2: {
        audio: "voice-te-step2.mp3",
        priceBound: true,
        fallback: "ఇప్పుడు పేమెంట్ చేయడానికి ఓపెన్ క్యూఆర్ బటన్ నొక్కండి. {price} రూపాయలు పే చేసిన తర్వాత, కింద ఆకుపచ్చ వాట్సాప్ బటన్ నొక్కి పేమెంట్ స్క్రీన్‌షాట్ పంపించండి.",
        caption: "Open QR నొక్కి ₹{price} పే చేసి, ఆకుపచ్చ WhatsApp బటన్‌తో స్క్రీన్‌షాట్ పంపండి",
        focus: "#openQrBtn",
      },
      sheet: {
        audio: "voice-te-sheet.mp3",
        priceBound: true,
        fallback: "ఫోన్‌పే లేదా గూగుల్‌పే తో ఈ క్యూఆర్ కోడ్ స్కాన్ చేసి {price} రూపాయలు పే చేయండి. పేమెంట్ అవ్వగానే స్క్రీన్‌షాట్ తీసి కింద ఆకుపచ్చ వాట్సాప్ బటన్ నొక్కి పంపించండి.",
        caption: "PhonePe / GPay తో ₹{price} పే చేసి, వాట్సాప్‌లో స్క్రీన్‌షాట్ పంపండి",
        focus: "#sheetWaBtn",
      },
      step3: {
        audio: "voice-te-step3.mp3",
        fallback: "వాట్సాప్‌లో మేము పంపిన పది అంకెల కోడ్ కాపీ చేసుకుని, యాప్ ఓపెన్ చేసి అందులో పేస్ట్ చేసి యాక్టివేట్ నొక్కండి.",
        caption: "వాట్సాప్ కోడ్‌ను యాప్‌లో పేస్ట్ చేసి Activate నొక్కండి",
        focus: "#howBtn",
      },
    },
    hi: {
      voiceLocale: "hi-IN",
      hero: {
        audio: "voice-hi-hero.mp3",
        fallback: "ऐप डाउनलोड करने के लिए, यहाँ पीले वाले डाउनलोड बटन पर दबाइए।",
        caption: "यहाँ पीले वाले “ऐप डाउनलोड करें” बटन पर दबाइए",
        focus: "#heroDownloadBtn",
      },
      step1: {
        audio: "voice-hi-step1.mp3",
        fallback: "यहाँ से आपको जो भी ऐप चाहिए, उस ऐप के आइकन पर दबाइए। ऐप तुरंत डाउनलोड हो जाएगा।",
        caption: "जो भी ऐप चाहिए, उसके आइकन पर दबाइए",
        focus: "#step1",
      },
      step2: {
        audio: "voice-hi-step2.mp3",
        priceBound: true,
        fallback: "अब पेमेंट करने के लिए ओपन क्यूआर बटन दबाइए। {price} रुपये पेमेंट करने के बाद, नीचे हरे वाले व्हाट्सएप बटन पर दबाकर पेमेंट का स्क्रीनशॉट भेज दीजिए।",
        caption: "Open QR दबाकर ₹{price} पे करें, फिर हरे WhatsApp बटन से स्क्रीनशॉट भेजें",
        focus: "#openQrBtn",
      },
      sheet: {
        audio: "voice-hi-sheet.mp3",
        priceBound: true,
        fallback: "फोनपे या गूगल पे से यह क्यूआर कोड स्कैन करके {price} रुपये पेमेंट कर दीजिए। पेमेंट होते ही स्क्रीनशॉट लेकर नीचे हरे वाले व्हाट्सएप बटन से हमें भेज दीजिए।",
        caption: "PhonePe / GPay से ₹{price} पे करके WhatsApp पर स्क्रीनशॉट भेजें",
        focus: "#sheetWaBtn",
      },
      step3: {
        audio: "voice-hi-step3.mp3",
        fallback: "व्हाट्सएप पर जो दस नंबर का कोड मिलेगा, उसे कॉपी करके ऐप खोलिए, बॉक्स में पेस्ट कीजिए और एक्टिवेट दबा दीजिए।",
        caption: "व्हाट्सएप वाला कोड ऐप में पेस्ट करके Activate दबाएं",
        focus: "#howBtn",
      },
    },
    kn: {
      voiceLocale: "kn-IN",
      hero: {
        audio: "voice-kn-hero.mp3",
        fallback: "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು, ಇಲ್ಲಿರುವ ಹಳದಿ ಬಣ್ಣದ ಡೌನ್‌ಲೋಡ್ ಬಟನ್ ಒತ್ತಿ.",
        caption: "ಇಲ್ಲಿರುವ ಹಳದಿ ಬಣ್ಣದ “ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್” ಬಟನ್ ಒತ್ತಿ",
        focus: "#heroDownloadBtn",
      },
      step1: {
        audio: "voice-kn-step1.mp3",
        fallback: "ಇಲ್ಲಿ ನಿಮಗೆ ಯಾವ ಆ್ಯಪ್ ಬೇಕೋ, ಆ ಆ್ಯಪ್ ಚಿತ್ರದ ಮೇಲೆ ಒತ್ತಿ. ತಕ್ಷಣ ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತೆ.",
        caption: "ನಿಮಗೆ ಯಾವ ಆ್ಯಪ್ ಬೇಕೋ ಆ ಚಿತ್ರದ ಮೇಲೆ ಒತ್ತಿ",
        focus: "#step1",
      },
      step2: {
        audio: "voice-kn-step2.mp3",
        priceBound: true,
        fallback: "ಈಗ ಪೇಮೆಂಟ್ ಮಾಡಲು ఓಪನ್ ಕ್ಯೂಆರ್ ಬಟನ್ ಒತ್ತಿ. {price} ರೂಪಾಯಿ ಪೇ ಮಾಡಿದ ಮೇಲೆ, ಕೆಳಗಿರುವ ಹಸಿರು ವಾಟ್ಸಾಪ್ ಬಟನ್ ಒತ್ತಿ ಪೇಮೆಂಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿ.",
        caption: "Open QR ಒತ್ತಿ ₹{price} ಪೇ ಮಾಡಿ, ಹಸಿರು WhatsApp ಬಟನ್‌ನಿಂದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿ",
        focus: "#openQrBtn",
      },
      sheet: {
        audio: "voice-kn-sheet.mp3",
        priceBound: true,
        fallback: "ಫೋನ್‌ಪೇ ಅಥವಾ ಗೂಗಲ್ ಪೇ ಮೂಲಕ ಈ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ {price} ರೂಪಾಯಿ ಪೇ ಮಾಡಿ. ಪೇಮೆಂಟ್ ಆದ ತಕ್ಷಣ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದು ಕೆಳಗಿರುವ ಹಸಿರು ವಾಟ್ಸಾಪ್ ಬಟನ್ ಒತ್ತಿ ನಮಗೆ ಕಳಿಸಿ.",
        caption: "PhonePe / GPay ಮೂಲಕ ₹{price} ಪೇ ಮಾಡಿ WhatsApp ನಲ್ಲಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿ",
        focus: "#sheetWaBtn",
      },
      step3: {
        audio: "voice-kn-step3.mp3",
        fallback: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಾವು ಕಳಿಸಿದ ಹತ್ತು ನಂಬರ್ ಕೋಡ್ ಕಾಪಿ ಮಾಡಿಕೊಂಡು, ಆ್ಯಪ್ ಓಪನ್ ಮಾಡಿ ಅಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ ಆ್ಯಕ್ಟಿವೇಟ್ ಒತ್ತಿ.",
        caption: "ವಾಟ್ಸಾಪ್ ಕೋಡ್ ಕಾಪಿ ಮಾಡಿ ಆ್ಯಪ್‌ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ Activate ಒತ್ತಿ",
        focus: "#howBtn",
      },
    },
    ta: {
      voiceLocale: "ta-IN",
      hero: {
        audio: "voice-ta-hero.mp3",
        fallback: "ஆப் டவுன்லோட் பண்ண, இங்க இருக்கிற மஞ்சள் கலர் டவுன்லோட் பட்டனை அழுத்துங்க.",
        caption: "மஞ்சள் கலர் “ஆப் டவுன்லோட்” பட்டனை அழுத்துங்க",
        focus: "#heroDownloadBtn",
      },
      step1: {
        audio: "voice-ta-step1.mp3",
        fallback: "இங்க உங்களுக்கு எந்த ஆப் வேணுமோ, அந்த ஆப் படம் மேல அழுத்துங்க. உடனே டவுன்லோட் ஆகிடும்.",
        caption: "உங்களுக்கு எந்த ஆப் வேணுமோ அந்த படம் மேல அழுத்துங்க",
        focus: "#step1",
      },
      step2: {
        audio: "voice-ta-step2.mp3",
        priceBound: true,
        fallback: "இப்போ பேமெண்ட் பண்ண ஓப்பன் கியூஆர் பட்டனை அழுத்துங்க. {price} ரூபாய் பே பண்ணதும், கீழ இருக்கிற பச்சை கலர் வாட்ஸ்அப் பட்டனை அழுத்தி பேமெண்ட் ஸ்கிரீன்ஷாட் அனுப்புங்க.",
        caption: "Open QR அழுத்தி ₹{price} பே பண்ணிட்டு, பச்சை WhatsApp பட்டன்ல ஸ்கிரீன்ஷாட் அனுப்புங்க",
        focus: "#openQrBtn",
      },
      sheet: {
        audio: "voice-ta-sheet.mp3",
        priceBound: true,
        fallback: "போன்பே அல்லது கூகுள் பே மூலமா இந்த கியூஆர் கோடை ஸ்கேன் பண்ணி {price} ரூபாய் பே பண்ணுங்க. பேமெண்ட் முடிஞ்சதும் ஸ்கிரீன்ஷாட் எடுத்து கீழ இருக்கிற பச்சை கலர் வாட்ஸ்அப் பட்டனை அழுத்தி அனுப்புங்க.",
        caption: "PhonePe / GPay-ல ₹{price} பே பண்ணிட்டு WhatsApp-ல ஸ்கிரீன்ஷாட் அனுப்புங்க",
        focus: "#sheetWaBtn",
      },
      step3: {
        audio: "voice-ta-step3.mp3",
        fallback: "வாட்ஸ்அப்ல நாங்க அனுப்புன பத்து நம்பர் கோடை காப்பி பண்ணி, ஆப் ஓப்பன் பண்ணி அதுல பேஸ்ட் பண்ணிட்டு ஆக்டிவேட் அழுத்துங்க.",
        caption: "வாட்ஸ்அப் கோடை ஆப்ல பேஸ்ட் பண்ணி Activate அழுத்துங்க",
        focus: "#howBtn",
      },
    },
  };

  /* ---------- Natural Everyday Indian UI Copy (EN / TE / HI) ---------- */
  const TEXT = {
    en: {
      heroBadge: "Built for auto & cab drivers",
      heroTitle: "Accept the <em>best rides</em> automatically",
      heroSub: "Set your minimum fare and pickup distance once — the app accepts matching bookings for you automatically.",
      ctaDownload: "Download App",
      listenGuide: "Voice guide",
      worksWith: "Works with",
      statApps: "Apps",
      statPrice: "Access code",
      statAllDay: "Always on",
      stepsEyebrow: "Easy setup",
      stepsTitle: "Start in 3 simple steps",
      stepLabel: "Step",
      done: "Done",
      s1Title: "Download the app",
      s1Hint: "Tap on the app icon you want below — download starts in 1 click.",
      popular: "Popular",
      installNote: "If your phone says “blocked”, tap Settings → turn ON “Allow from this source”, then tap Install.",
      s2Title: "Pay ₹{price} & send screenshot",
      s2Hint: "Tap “Open QR & Pay” to pay ₹{price} on PhonePe / Google Pay / Paytm, then send the payment screenshot on WhatsApp to get your 10-digit code.",
      qrInlineTitle: "UPI QR Payment",
      qrInlineTxt: "Tap here to open full QR code",
      openQr: "Open QR & Pay",
      sendSs: "Send Screenshot on WhatsApp",
      s3Title: "Paste code & start rides",
      s3Hint: "Open the app, paste the 10-digit code we send on WhatsApp, and tap Activate.",
      seeHow: "See how to activate",
      featEyebrow: "Why drivers use it",
      featTitle: "More good rides, zero daily hassle",
      f1t: "Fast auto-accept", f1d: "Picks up good bookings in less than a second.",
      f2t: "Set minimum fare", f2d: "Skips low-fare trips automatically.",
      f3t: "Set pickup distance", f3d: "Only accepts pickups near your location.",
      f4t: "Runs all day", f4d: "Works smoothly in the background 24/7.",
      faqEyebrow: "Support",
      faqTitle: "Common questions",
      q1: "How do I install the downloaded APK?",
      a1: "Open the downloaded file. If Android says “blocked”, tap Settings → turn ON “Allow from this source”, go back, and tap Install.",
      q2: "Which app should I choose?",
      a2: "All 5 apps support auto-booking for drivers. If you're new, start with RapidPro or Lapak.",
      q3: "How fast will I get my 10-digit code?",
      a3: "Pay ₹{price} on the QR code and send the screenshot on WhatsApp (80967 15532). We reply quickly with your 10-digit code.",
      q4: "Can I use one code on two phones?",
      a4: "One code works on one phone. If you change your phone later, message us on WhatsApp and we will reset it for your new phone.",
      helpTitle: "Need help? Message us on WhatsApp",
      helpSub: "Fast support in Telugu, Hindi & English.",
      call: "Call Now",
      chat: "WhatsApp",
      rights: "Built for Indian Auto & Cab Drivers.",
      payTitle: "Pay & get your code",
      paySub: "One-time payment to unlock your app",
      dlStarted: "App is downloading!",
      dlStartedSub: "{app} download started — pay ₹{price} below to get your code.",
      amountLbl: "Amount to pay",
      amountNote: "₹0 extra charges",
      payStep1: "Scan QR with PhonePe / GPay / Paytm",
      saveQr: "Save QR Photo to Gallery",
      payStep2: "Send payment screenshot on WhatsApp",
      payStep2Hint: "After paying, tap the green WhatsApp button below and attach your payment screenshot.",
      payNote: "We will send your 10-digit code directly on WhatsApp.",
      tutTitle: "How to enter your code",
      tutSub: "Follow these 3 simple steps inside the app",
      tut1: "Open the app you installed from your phone's home screen.",
      tut2: "Press and hold inside the “Access Code” box and tap Paste.",
      tut3: "Tap ACTIVATE, set your fare & km limit — ready for rides!",
      gotIt: "Got it",
      toastDl: "Downloading {app}…",
      voiceOnToast: "Voice guide ON",
      voiceOffToast: "Voice guide muted",
    },
    te: {
      heroBadge: "ఆటో & క్యాబ్ డ్రైవర్ల కోసం",
      heroTitle: "మంచి బాడుగలు <em>ఆటోమేటిక్‌గా</em> బుక్ చేసుకోండి",
      heroSub: "మీకు కావలసిన కనీస ఛార్జీ, పికప్ దూరం సెట్ చేసుకోండి — మంచి ఆర్డర్ రాగానే యాప్ దానంతట అదే యాక్సెప్ట్ చేస్తుంది.",
      ctaDownload: "యాప్ డౌన్‌లోడ్",
      listenGuide: "వాయిస్ సహాయం",
      worksWith: "ఈ యాప్స్‌తో పనిచేస్తుంది",
      statApps: "యాప్స్",
      statPrice: "యాక్సెస్ కోడ్",
      statAllDay: "రోజంతా ఆన్",
      stepsEyebrow: "చాలా సులభం",
      stepsTitle: "కేవలం 3 స్టెప్స్‌లో యాప్ రెడీ",
      stepLabel: "స్టెప్",
      done: "అయిపోయింది",
      s1Title: "యాప్ డౌన్‌లోడ్ చేసుకోండి",
      s1Hint: "కింద మీకు ఏ యాప్ కావాలో ఆ యాప్ బొమ్మ మీద నొక్కండి — ఒక్క క్లిక్‌తో డౌన్‌లోడ్ అయిపోతుంది.",
      popular: "ఎక్కువ వాడేది",
      installNote: "ఇన్‌స్టాల్ చేసేటప్పుడు ఫోన్ “బ్లాక్” అని అడిగితే, Settings నొక్కి → “Allow from this source” ఆన్ చేసి Install నొక్కండి.",
      s2Title: "₹{price} పే చేసి స్క్రీన్‌షాట్ పంపండి",
      s2Hint: "“Open QR & Pay” నొక్కి PhonePe లేదా Google Pay తో ₹{price} పే చేయండి. వెంటనే కింద ఆకుపచ్చ వాట్సాప్ బటన్ నొక్కి పేమెంట్ స్క్రీన్‌షాట్ పంపిస్తే 10 అంకెల కోడ్ ఇస్తాము.",
      qrInlineTitle: "PhonePe / GPay QR కోడ్",
      qrInlineTxt: "పెద్ద QR కోడ్ కోసం ఇక్కడ నొక్కండి",
      openQr: "Open QR & Pay (QR చూడండి)",
      sendSs: "వాట్సాప్‌లో స్క్రీన్‌షాట్ పంపండి",
      s3Title: "కోడ్ వేసి బాడుగలు మొదలుపెట్టండి",
      s3Hint: "యాప్ ఓపెన్ చేసి, వాట్సాప్‌లో మేము పంపిన 10 అంకెల కోడ్ పేస్ట్ చేసి Activate నొక్కండి — అంతే!",
      seeHow: "యాప్‌లో కోడ్ ఎలా వేయాలో చూడండి",
      featEyebrow: "డ్రైవర్లకు లాభాలు",
      featTitle: "మంచి ఆర్డర్లు మిస్ అవ్వవు",
      f1t: "ఫాస్ట్ ఆటో-యాక్సెప్ట్", f1d: "మంచి బాడుగ రాగానే ఒక్క సెకనులో బుక్ చేస్తుంది.",
      f2t: "కనీస ఛార్జీ సెట్ చేయండి", f2d: "తక్కువ డబ్బు వచ్చే చిన్న బాడుగలను వదిలేస్తుంది.",
      f3t: "పికప్ దూరం సెట్ చేయండి", f3d: "మీ దగ్గరలో ఉన్న పికప్‌లు మాత్రమే తీసుకుంటుంది.",
      f4t: "రోజంతా నడుస్తుంది", f4d: "ఫోన్ బ్యాక్‌గ్రౌండ్‌లో 24 గంటలూ ఆగకుండా పనిచేస్తుంది.",
      faqEyebrow: "సందేహాలు",
      faqTitle: "డ్రైవర్లు అడిగే ప్రశ్నలు",
      q1: "డౌన్‌లోడ్ అయిన యాప్ ఇన్‌స్టాల్ ఎలా చేయాలి?",
      a1: "డౌన్‌లోడ్ అయిన ఫైల్ మీద నొక్కండి. ఫోన్ “బ్లాక్” అని చూపిస్తే Settings లోకి వెళ్లి “Allow from this source” ఆన్ చేసి, వెనక్కి వచ్చి Install నొక్కండి.",
      q2: "ఏ యాప్ డౌన్‌లోడ్ చేసుకోవాలి?",
      a2: "ఇక్కడ ఉన్న 5 యాప్స్ డ్రైవర్ల కోసమే. కొత్తగా వాడుతుంటే RapidPro లేదా Lapak డౌన్‌లోడ్ చేసుకోండి.",
      q3: "పేమెంట్ చేశాక కోడ్ ఎప్పుడు వస్తుంది?",
      a3: "QR కోడ్‌కి ₹{price} పే చేసి, 80967 15532 వాట్సాప్ నంబర్‌కి స్క్రీన్‌షాట్ పంపగానే మీకు 10 అంకెల కోడ్ పంపిస్తాము.",
      q4: "ఒకే కోడ్ రెండు ఫోన్లలో పనిచేస్తుందా?",
      a4: "ఒక కోడ్ ఒక ఫోన్‌కి మాత్రమే పనిచేస్తుంది. ఒకవేళ మీరు కొత్త ఫోన్ తీసుకుంటే మాకు వాట్సాప్ చేయండి, కొత్త ఫోన్‌కి మార్చి ఇస్తాము.",
      helpTitle: "ఏదైనా డౌట్ ఉందా? వాట్సాప్ చేయండి",
      helpSub: "తెలుగు, హిందీ, ఇంగ్లీష్‌లో వెంటనే మాట్లాడవచ్చు.",
      call: "ఫోన్ చేయండి",
      chat: "వాట్సాప్",
      rights: "ఆటో & క్యాబ్ డ్రైవర్ల కోసం తయారు చేయబడింది.",
      payTitle: "పేమెంట్ చేసి కోడ్ తీసుకోండి",
      paySub: "పేమెంట్ చేసి యాప్ ఆన్ చేసుకోండి",
      dlStarted: "యాప్ డౌన్‌లోడ్ అవుతోంది!",
      dlStartedSub: "{app} డౌన్‌లోడ్ మొదలైంది — కోడ్ కోసం కింద ₹{price} పే చేయండి.",
      amountLbl: "పే చేయాల్సిన మొత్తం",
      amountNote: "ఎలాంటి ఎక్స్‌ట్రా ఛార్జీ లేదు",
      payStep1: "PhonePe / Google Pay తో QR స్కాన్ చేయండి",
      saveQr: "QR ఫోటో గ్యాలరీలో సేవ్ చేసుకోండి",
      payStep2: "వాట్సాప్‌లో పేమెంట్ స్క్రీన్‌షాట్ పంపండి",
      payStep2Hint: "పేమెంట్ అవ్వగానే స్క్రీన్‌షాట్ తీసి, కింద ఆకుపచ్చ వాట్సాప్ బటన్ నొక్కి మాకు పంపించండి.",
      payNote: "వాట్సాప్‌లోనే మీకు వెంటనే 10 అంకెల కోడ్ పంపుతాము.",
      tutTitle: "యాప్‌లో కోడ్ ఎలా వేయాలి?",
      tutSub: "వాట్సాప్‌లో కోడ్ వచ్చాక ఇలా చేయండి",
      tut1: "మీ ఫోన్‌లో ఇన్‌స్టాల్ చేసిన యాప్‌ను ఓపెన్ చేయండి.",
      tut2: "“Access Code” బాక్స్ మీద వేలితో నొక్కి పట్టుకుని Paste నొక్కండి.",
      tut3: "ACTIVATE బటన్ నొక్కి, మీ ఛార్జీ & కిలోమీటర్లు సెట్ చేసుకోండి — రెడీ!",
      gotIt: "సరే, అర్థమైంది",
      toastDl: "{app} డౌన్‌లోడ్ అవుతోంది…",
      voiceOnToast: "వాయిస్ ఆన్ అయింది",
      voiceOffToast: "వాయిస్ ఆఫ్ అయింది",
    },
    hi: {
      heroBadge: "ऑटो और कैब ड्राइवर भाइयों के लिए",
      heroTitle: "बढ़िया राइड्स <em>अपने-आप</em> एक्सेप्ट करें",
      heroSub: "अपना कम से कम किराया और पिकअप दूरी एक बार सेट कर दें — अच्छी बुकिंग आते ही ऐप तुरंत आपके लिए पकड़ लेगा।",
      ctaDownload: "ऐप डाउनलोड करें",
      listenGuide: "आवाज़ में सुनें",
      worksWith: "इन ऐप्स पर काम करता है",
      statApps: "ऐप्स",
      statPrice: "एक्सेस कोड",
      statAllDay: "24 घंटे चालू",
      stepsEyebrow: "आसान तरीका",
      stepsTitle: "सिर्फ 3 आसान स्टेप में चालू करें",
      stepLabel: "स्टेप",
      done: "हो गया",
      s1Title: "ऐप डाउनलोड करें",
      s1Hint: "नीचे जो भी ऐप चाहिए उसके आइकन पर दबाएं — 1 क्लिक में डाउनलोड हो जाएगा।",
      popular: "सबसे ज़्यादा चलने वाला",
      installNote: "इंस्टॉल करते समय फोन “ब्लॉक” बोले, तो Settings में जाकर “Allow from this source” चालू करें और Install दबाएं।",
      s2Title: "₹{price} पे करें और स्क्रीनशॉट भेजें",
      s2Hint: "“Open QR & Pay” दबाकर PhonePe या Google Pay से ₹{price} पेमेंट करें। फिर नीचे हरे WhatsApp बटन पर दबाकर पेमेंट का स्क्रीनशॉट भेज दें — तुरंत 10 नंबर का कोड मिल जाएगा।",
      qrInlineTitle: "PhonePe / GPay QR कोड",
      qrInlineTxt: "बड़ा QR कोड खोलने के लिए यहाँ दबाएं",
      openQr: "Open QR & Pay (QR खोलें)",
      sendSs: "WhatsApp पर स्क्रीनशॉट भेजें",
      s3Title: "कोड डालें और बुकिंग शुरू करें",
      s3Hint: "ऐप खोलें, WhatsApp पर मिला 10 नंबर का कोड पेस्ट करें और Activate दबा दें — बस चालू!",
      seeHow: "ऐप में कोड डालने का तरीका देखें",
      featEyebrow: "ड्राइवर भाइयों का फायदा",
      featTitle: "अच्छा भाड़ा कभी मिस नहीं होगा",
      f1t: "सुपर-फास्ट ऑटो एक्सेप्ट", f1d: "अच्छी राइड आते ही 1 सेकंड से पहले पकड़ लेता है।",
      f2t: "कम से कम किराया सेट करें", f2d: "कम पैसे वाली छोटी राइड अपने-आप छोड़ देता है।",
      f3t: "पिकअप दूरी सेट करें", f3d: "सिर्फ आपके पास वाली पिकअप ही उठाता है।",
      f4t: "पूरा दिन बिना रुके चले", f4d: "बैकग्राउंड में 24 घंटे आराम से काम करता है।",
      faqEyebrow: "मदद और सवाल",
      faqTitle: "ड्राइवरों के आम सवाल",
      q1: "डाउनलोड होने के बाद ऐप इंस्टॉल कैसे करें?",
      a1: "डाउनलोड हुई फाइल पर दबाएं। अगर फोन “ब्लॉक” दिखाए, तो Settings दबाकर “Allow from this source” चालू करें, वापस आएं और Install दबाएं।",
      q2: "कौन-सा ऐप डाउनलोड करना सही रहेगा?",
      a2: "यहाँ दिए गए पांचों ऐप बढ़िया काम करते हैं। अगर पहली बार चला रहे हैं तो RapidPro या Lapak डाउनलोड कर लें।",
      q3: "पेमेंट के बाद कोड कितनी देर में मिलेगा?",
      a3: "QR कोड पर ₹{price} पे करके 80967 15532 WhatsApp नंबर पर स्क्रीनशॉट भेजते ही हम आपको 10 नंबर का कोड भेज देते हैं।",
      q4: "क्या एक कोड दो फोन में चल सकता है?",
      a4: "एक कोड एक ही फोन में चलता है। अगर कभी नया फोन लें, तो हमें WhatsApp पर बता दें — हम नए फोन पर चालू कर देंगे।",
      helpTitle: "कोई दिक्कत आ रही है? WhatsApp करें",
      helpSub: "हिन्दी, तेलुगु और इंग्लिश में तुरंत मदद।",
      call: "कॉल करें",
      chat: "WhatsApp",
      rights: "ऑटो और कैब ड्राइवर भाइयों के लिए बना।",
      payTitle: "पेमेंट करें और कोड पाएं",
      paySub: "ऐप चालू करने के लिए पेमेंट करें",
      dlStarted: "ऐप डाउनलोड हो रहा है!",
      dlStartedSub: "{app} डाउनलोड शुरू हो गया — कोड पाने के लिए नीचे ₹{price} पे करें।",
      amountLbl: "पेमेंट रकम",
      amountNote: "कोई एक्स्ट्रा चार्ज नहीं",
      payStep1: "PhonePe / GPay / Paytm से QR स्कैन करें",
      saveQr: "QR फोटो गैलरी में सेव करें",
      payStep2: "WhatsApp पर पेमेंट का स्क्रीनशॉट भेजें",
      payStep2Hint: "पेमेंट होते ही स्क्रीनशॉट लें और नीचे हरे WhatsApp बटन पर दबाकर हमें भेज दें।",
      payNote: "आपको WhatsApp पर तुरंत 10 नंबर का कोड मिल जाएगा।",
      tutTitle: "ऐप में कोड कैसे डालें?",
      tutSub: "WhatsApp पर कोड मिलने के बाद ये 3 काम करें",
      tut1: "अपने फोन में इंस्टॉल किया हुआ ऐप खोलें।",
      tut2: "“Access Code” बॉक्स पर उंगली दबाकर रखें और Paste चुनें।",
      tut3: "ACTIVATE बटन दबाएं, किराया और किलोमीटर सेट करें — ऐप चालू!",
      gotIt: "ठीक है, समझ गया",
      toastDl: "{app} डाउनलोड हो रहा है…",
      voiceOnToast: "आवाज़ गाइड चालू है",
      voiceOffToast: "आवाज़ म्यूट कर दी गई",
    },
    kn: {
      heroBadge: "ಆಟೋ ಮತ್ತು ಕ್ಯಾಬ್ ಡ್ರೈವರ್‌ಗಳಿಗಾಗಿ",
      heroTitle: "ಒಳ್ಳೆ ಬಾಡಿಗೆಗಳನ್ನು <em>ಆಟೋಮ್ಯಾಟಿಕ್ ಆಗಿ</em> ಬುಕ್ ಮಾಡಿ",
      heroSub: "ಕನಿಷ್ಠ ಬಾಡಿಗೆ ಮತ್ತು ಪಿಕಪ್ ದೂರ ಒಮ್ಮೆ ಸೆಟ್ ಮಾಡಿ — ಒಳ್ಳೆ ಆರ್ಡರ್ ಬಂದ ತಕ್ಷಣ ಆ್ಯಪ್ ತಾನಾಗಿಯೇ ಅಕ್ಸೆಪ್ಟ್ ಮಾಡುತ್ತೆ.",
      ctaDownload: "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್",
      listenGuide: "ಧ್ವನಿ ಸಹಾಯ",
      worksWith: "ಈ ಆ್ಯಪ್‌ಗಳ ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತೆ",
      statApps: "ಆ್ಯಪ್‌ಗಳು",
      statPrice: "ಆ್ಯಕ್ಸೆಸ್ ಕೋಡ್",
      statAllDay: "ದಿನವಿಡೀ ಆನ್",
      stepsEyebrow: "ತುಂಬಾ ಸುಲಭ",
      stepsTitle: "ಕೇವಲ 3 ಸ್ಟೆಪ್‌ನಲ್ಲಿ ಆ್ಯಪ್ ರೆಡಿ",
      stepLabel: "ಸ್ಟೆಪ್",
      done: "ಆಯ್ತು",
      s1Title: "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      s1Hint: "ಕೆಳಗೆ ನಿಮಗೆ ಯಾವ ಆ್ಯಪ್ ಬೇಕೋ ಅದರ ಚಿತ್ರದ ಮೇಲೆ ಒತ್ತಿ — ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತೆ.",
      popular: "ಹೆಚ್ಚು ಬಳಸುವ ಆ್ಯಪ್",
      installNote: "ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವಾಗ ಫೋನ್ “ಬ್ಲಾಕ್” ಅಂತ ತೋರಿಸಿದರೆ, Settings ಒತ್ತಿ → “Allow from this source” ಆನ್ ಮಾಡಿ Install ಒತ್ತಿ.",
      s2Title: "₹{price} ಪೇ ಮಾಡಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿ",
      s2Hint: "“Open QR & Pay” ಒತ್ತಿ PhonePe ಅಥವಾ Google Pay ಮೂಲಕ ₹{price} ಪೇ ಮಾಡಿ. ತಕ್ಷಣ ಕೆಳಗಿರುವ ಹಸಿರು ವಾಟ್ಸಾಪ್ ಬಟನ್ ಒತ್ತಿ ಪೇಮೆಂಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿದರೆ 10 ನಂಬರ್ ಕೋಡ್ ಕೊಡ್ತೀವಿ.",
      qrInlineTitle: "PhonePe / GPay QR ಕೋಡ್",
      qrInlineTxt: "ದೊಡ್ಡ QR ಕೋಡ್ ನೋಡಲು ಇಲ್ಲಿ ಒತ್ತಿ",
      openQr: "Open QR & Pay (QR ನೋಡಿ)",
      sendSs: "WhatsApp ನಲ್ಲಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿ",
      s3Title: "ಕೋಡ್ ಹಾಕಿ ಬಾಡಿಗೆ ಶುರು ಮಾಡಿ",
      s3Hint: "ಆ್ಯಪ್ ಓಪನ್ ಮಾಡಿ, ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಾವು ಕಳಿಸಿದ 10 ನಂಬರ್ ಕೋಡ್ ಪೇಸ್ಟ್ ಮಾಡಿ Activate ಒತ್ತಿ — ಅಷ್ಟೇ!",
      seeHow: "ಆ್ಯಪ್‌ನಲ್ಲಿ ಕೋಡ್ ಹಾಕುವ ವಿಧಾನ ನೋಡಿ",
      featEyebrow: "ಡ್ರೈವರ್‌ಗಳಿಗೆ ಲಾಭ",
      featTitle: "ಒಳ್ಳೆ ಬಾಡಿಗೆ ಮಿಸ್ ಆಗಲ್ಲ",
      f1t: "ಫಾಸ್ಟ್ ಆಟೋ-ಅಕ್ಸೆಪ್ಟ್", f1d: "ಒಳ್ಳೆ ಆರ್ಡರ್ ಬಂದ ತಕ್ಷಣ ಒಂದು ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಹಿಡಿಯುತ್ತೆ.",
      f2t: "ಕನಿಷ್ಠ ಬಾಡಿಗೆ ಸೆಟ್ ಮಾಡಿ", f2d: "ಕಡಿಮೆ ಹಣದ ಸಣ್ಣ ಬಾಡಿಗೆಗಳನ್ನು ತಾನಾಗಿಯೇ ಬಿಟ್ಟುಬಿಡುತ್ತೆ.",
      f3t: "ಪಿಕಪ್ ದೂರ ಸೆಟ್ ಮಾಡಿ", f3d: "ನಿಮ್ಮ ಹತ್ತಿರದ ಪಿಕಪ್ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳುತ್ತೆ.",
      f4t: "ದಿನವಿಡೀ ನಡೆಯುತ್ತೆ", f4d: "ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್‌ನಲ್ಲಿ 24 ಗಂಟೆನೂ ನಿಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತೆ.",
      faqEyebrow: "ಸಹಾಯ",
      faqTitle: "ಡ್ರೈವರ್‌ಗಳು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
      q1: "ಡೌನ್‌ಲೋಡ್ ಆದ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು ಹೇಗೆ?",
      a1: "ಡೌನ್‌ಲೋಡ್ ಆದ ಫೈಲ್ ಮೇಲೆ ಒತ್ತಿ. ಫೋನ್ “ಬ್ಲಾಕ್” ತೋರಿಸಿದರೆ Settings ಗೆ ಹೋಗಿ “Allow from this source” ಆನ್ ಮಾಡಿ, ಹಿಂದೆ ಬಂದು Install ಒತ್ತಿ.",
      q2: "ಯಾವ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಕು?",
      a2: "ಇಲ್ಲಿರುವ 5 ಆ್ಯಪ್‌ಗಳೂ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ (Namma Yatri, Rapido, Ola, Uber). ಹೊಸಬರಾಗಿದ್ದರೆ RapidPro ಅಥವಾ Lapak ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",
      q3: "ಪೇಮೆಂಟ್ ಮಾಡಿದ ಮೇಲೆ ಕೋಡ್ ಎಷ್ಟು ಹೊತ್ತಲ್ಲಿ ಸಿಗುತ್ತೆ?",
      a3: "QR ಕೋಡ್‌ಗೆ ₹{price} ಪೇ ಮಾಡಿ, 80967 15532 ವಾಟ್ಸಾಪ್ ನಂಬರ್‌ಗೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿದ ತಕ್ಷಣ ನಿಮಗೆ 10 ನಂಬರ್ ಕೋಡ್ ಕಳಿಸ್ತೀವಿ.",
      q4: "ಒಂದೇ ಕೋಡ್ ಎರಡು ಫೋನ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತಾ?",
      a4: "ಒಂದು ಕೋಡ್ ಒಂದು ಫೋನ್‌ಗೆ ಮಾತ್ರ. ಮುಂದೆ ಹೊಸ ಫೋನ್ ತಗೊಂಡ್ರೆ ನಮಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ, ಹೊಸ ಫೋನ್‌ಗೆ ಬದಲಾಯಿಸಿ ಕೊಡ್ತೀವಿ.",
      helpTitle: "ಏನಾದರೂ ಸಹಾಯ ಬೇಕಾ? ವಾಟ್ಸಾಪ್ ಮಾಡಿ",
      helpSub: "ಕನ್ನಡ, ತೆಲುಗು, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ತಕ್ಷಣ ರಿಪ್ಲೈ.",
      call: "ಕಾಲ್ ಮಾಡಿ",
      chat: "WhatsApp",
      rights: "ಆಟೋ ಮತ್ತು ಕ್ಯಾಬ್ ಡ್ರೈವರ್‌ಗಳಿಗಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ.",
      payTitle: "ಪೇಮೆಂಟ್ ಮಾಡಿ ಕೋಡ್ ಪಡೆಯಿರಿ",
      paySub: "ಆ್ಯಪ್ ಆನ್ ಮಾಡಲು ಪೇಮೆಂಟ್ ಮಾಡಿ",
      dlStarted: "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಆಗ್ತಿದೆ!",
      dlStartedSub: "{app} ಡೌನ್‌ಲೋಡ್ ಶುರುವಾಗಿದೆ — ಕೋಡ್ ಪಡೆಯಲು ಕೆಳಗೆ ₹{price} ಪೇ ಮಾಡಿ.",
      amountLbl: "ಪೇ ಮಾಡಬೇಕಾದ ಹಣ",
      amountNote: "ಯಾವುದೇ ಎಕ್ಸ್‌ಟ್ರಾ ಚಾರ್ಜ್ ಇಲ್ಲ",
      payStep1: "PhonePe / Google Pay ಮೂಲಕ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
      saveQr: "QR ಫೋಟೋ ಗ್ಯಾಲರಿಯಲ್ಲಿ ಸೇವ್ ಮಾಡಿ",
      payStep2: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಪೇಮೆಂಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕಳಿಸಿ",
      payStep2Hint: "ಪೇಮೆಂಟ್ ಆದ ತಕ್ಷಣ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದು, ಕೆಳಗಿರುವ ಹಸಿರು ವಾಟ್ಸಾಪ್ ಬಟನ್ ಒತ್ತಿ ನಮಗೆ ಕಳಿಸಿ.",
      payNote: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲೇ ನಿಮಗೆ ತಕ್ಷಣ 10 ನಂಬರ್ ಕೋಡ್ ಕಳಿಸ್ತೀವಿ.",
      tutTitle: "ಆ್ಯಪ್‌ನಲ್ಲಿ ಕೋಡ್ ಹಾಕುವುದು ಹೇಗೆ?",
      tutSub: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೋಡ್ ಬಂದ ಮೇಲೆ ಹೀಗೆ ಮಾಡಿ",
      tut1: "ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ ಆ್ಯಪ್ ಓಪನ್ ಮಾಡಿ.",
      tut2: "“Access Code” ಬಾಕ್ಸ್ ಮೇಲೆ ಬೆರಳಿಟ್ಟು ಒತ್ತಿ ಹಿಡಿದು Paste ಒತ್ತಿ.",
      tut3: "ACTIVATE ಬಟನ್ ಒತ್ತಿ, ನಿಮ್ಮ ಬಾಡಿಗೆ ಮತ್ತು ಕಿ.ಮೀ ಸೆಟ್ ಮಾಡಿ — ರೆಡಿ!",
      gotIt: "ಸರಿ, ಅರ್ಥವಾಯಿತು",
      toastDl: "{app} ಡೌನ್‌ಲೋಡ್ ಆಗ್ತಿದೆ…",
      voiceOnToast: "ಧ್ವನಿ ಸಹಾಯ ಆನ್ ಆಗಿದೆ",
      voiceOffToast: "ಧ್ವನಿ ಸಹಾಯ ಆಫ್ ಆಗಿದೆ",
    },
    ta: {
      heroBadge: "ஆட்டோ & கேப் டிரைவர்களுக்காக",
      heroTitle: "நல்ல சவாரிகளை <em>ஆட்டோமேட்டிக்கா</em> புக் பண்ணுங்க",
      heroSub: "குறைந்தபட்ச வாடகை மற்றும் பிக்கப் தூரத்தை ஒரு தடவை செட் பண்ணுங்க — நல்ல ஆர்டர் வந்த உடனே ஆப் தானா அக்செப்ட் பண்ணிடும்.",
      ctaDownload: "ஆப் டவுன்லோட்",
      listenGuide: "குரல் உதவி",
      worksWith: "இந்த ஆப்ஸ்களில் வேலை செய்யும்",
      statApps: "ஆப்ஸ்",
      statPrice: "ஆக்சஸ் கோடு",
      statAllDay: "24 மணி நேரமும்",
      stepsEyebrow: "ரொம்ப ஈஸி",
      stepsTitle: "வெறும் 3 ஸ்டெப்ல ஆப் ரெடி",
      stepLabel: "ஸ்டெப்",
      done: "முடிந்தது",
      s1Title: "ஆப் டவுன்லோட் பண்ணுங்க",
      s1Hint: "கீழே உங்களுக்கு எந்த ஆப் வேணுமோ அந்த படம் மேல அழுத்துங்க — ஒரே கிளிக்ல டவுன்லோட் ஆகிடும்.",
      popular: "அதிகம் பயன்படுத்துவது",
      installNote: "இன்ஸ்டால் பண்ணும்போது போன் “பிளாக்”னு காட்டினா, Settings போய் → “Allow from this source” ஆன் பண்ணிட்டு Install அழுத்துங்க.",
      s2Title: "₹{price} பே பண்ணி ஸ்கிரீன்ஷாட் அனுப்புங்க",
      s2Hint: "“Open QR & Pay” அழுத்தி PhonePe அல்லது Google Pay மூலமா ₹{price} பே பண்ணுங்க. உடனே கீழ இருக்கிற பச்சை வாட்ஸ்அப் பட்டனை அழுத்தி பேமெண்ட் ஸ்கிரீன்ஷாட் அனுப்புனா 10 நம்பர் கோடு தருவோம்.",
      qrInlineTitle: "PhonePe / GPay QR கோடு",
      qrInlineTxt: "பெரிய QR கோடு பார்க்க இங்க அழுத்துங்க",
      openQr: "Open QR & Pay (QR பார்க்க)",
      sendSs: "WhatsApp-ல் ஸ்கிரீன்ஷாட் அனுப்புங்க",
      s3Title: "கோடு போட்டு சவாரி தொடங்குங்க",
      s3Hint: "ஆப் ஓப்பன் பண்ணி, வாட்ஸ்அப்ல நாங்க அனுப்புன 10 நம்பர் கோடை பேஸ்ட் பண்ணி Activate அழுத்துங்க — அவ்வளவுதான்!",
      seeHow: "ஆப்ல கோடு போடும் முறை பார்க்க",
      featEyebrow: "டிரைவர்களுக்கு லாபம்",
      featTitle: "நல்ல சவாரி மிஸ் ஆகவே ஆகாது",
      f1t: "ஃபாஸ்ட் ஆட்டோ-அக்செப்ட்", f1d: "நல்ல சவாரி வந்த உடனே ஒரு செகண்ட்ல புக் பண்ணிடும்.",
      f2t: "குறைந்தபட்ச வாடகை செட்", f2d: "கம்மி காசு வர்ற சின்ன சவாரிகளை தானா விட்டுடும்.",
      f3t: "பிக்கப் தூரம் செட்", f3d: "உங்க பக்கத்துல இருக்கிற பிக்கப் மட்டும் எடுக்கும்.",
      f4t: "நாள் முழுக்க ஓடும்", f4d: "பேக்கிரவுண்ட்ல 24 மணி நேரமும் நிற்காம வேலை செய்யும்.",
      faqEyebrow: "உதவி",
      faqTitle: "டிரைவர்கள் கேட்கும் கேள்விகள்",
      q1: "டவுன்லோட் ஆன ஆப்பை எப்படி இன்ஸ்டால் பண்றது?",
      a1: "டவுன்லோட் ஆன ஃபைல் மேல அழுத்துங்க. போன் “பிளாக்”னு காட்டினா Settings போய் “Allow from this source” ஆன் பண்ணிட்டு, திரும்பி வந்து Install அழுத்துங்க.",
      q2: "எந்த ஆப் டவுன்லோட் பண்ணனும்?",
      a2: "இங்க இருக்கிற 5 ஆப்ஸும் சூப்பரா வேலை செய்யும். புதுசா யூஸ் பண்றீங்கன்னா RapidPro அல்லது Lapak டவுன்லோட் பண்ணுங்க.",
      q3: "பேமெண்ட் பண்ணதும் கோடு எப்போ வரும்?",
      a3: "QR கோடுக்கு ₹{price} பே பண்ணிட்டு, 80967 15532 வாட்ஸ்அப் நம்பருக்கு ஸ்கிரீன்ஷாட் அனுப்புன உடனே உங்களுக்கு 10 நம்பர் கோடு அனுப்பிடுவோம்.",
      q4: "ஒரே கோடை ரெண்டு போன்ல போடலாமா?",
      a4: "ஒரு கோடு ஒரு போனுக்கு மட்டும்தான். புது போன் வாங்கினா எங்களுக்கு வாட்ஸ்அப் பண்ணுங்க, புது போனுக்கு மாத்தி தர்றோம்.",
      helpTitle: "ஏதாவது சந்தேகமா? வாட்ஸ்அப் பண்ணுங்க",
      helpSub: "தமிழ், கன்னடம், தெலுங்கு, இந்தி & இங்கிலீஷ்ல உடனே பதில்.",
      call: "கால் பண்ணுங்க",
      chat: "WhatsApp",
      rights: "ஆட்டோ & கேப் டிரைவர்களுக்காக உருவாக்கப்பட்டது.",
      payTitle: "பேமெண்ட் பண்ணி கோடு வாங்குங்க",
      paySub: "ஆப் ஆன் பண்ண பேமெண்ட் பண்ணுங்க",
      dlStarted: "ஆப் டவுன்லோட் ஆகுது!",
      dlStartedSub: "{app} டவுன்லோட் தொடங்கிடுச்சு — கோடு வாங்க கீழே ₹{price} பே பண்ணுங்க.",
      amountLbl: "கட்ட வேண்டிய தொகை",
      amountNote: "எக்ஸ்ட்ரா சார்ஜ் எதுவும் இல்லை",
      payStep1: "PhonePe / Google Pay மூலமா QR ஸ்கேன் பண்ணுங்க",
      saveQr: "QR போட்டோவை கேலரியில் சேவ் பண்ணுங்க",
      payStep2: "வாட்ஸ்அப்ல பேமெண்ட் ஸ்கிரீன்ஷாட் அனுப்புங்க",
      payStep2Hint: "பேமெண்ட் முடிஞ்ச உடனே ஸ்கிரீன்ஷாட் எடுத்து, கீழ இருக்கிற பச்சை வாட்ஸ்அப் பட்டனை அழுத்தி அனுப்புங்க.",
      payNote: "வாட்ஸ்அப்லயே உங்களுக்கு உடனே 10 நம்பர் கோடு அனுப்பிடுவோம்.",
      tutTitle: "ஆப்ல கோடு போடுவது எப்படி?",
      tutSub: "வாட்ஸ்அப்ல கோடு வந்ததும் இப்படி பண்ணுங்க",
      tut1: "உங்க போன்ல இன்ஸ்டால் பண்ண ஆப்பை ஓப்பன் பண்ணுங்க.",
      tut2: "“Access Code” பாக்ஸ் மேல விரலால அழுத்திப் பிடிச்சு Paste அழுத்துங்க.",
      tut3: "ACTIVATE பட்டன் அழுத்தி, வாடகை & கி.மீ செட் பண்ணுங்க — ரெடி!",
      gotIt: "சரி, புரிஞ்சது",
      toastDl: "{app} டவுன்லோட் ஆகுது…",
      voiceOnToast: "குரல் உதவி ஆன் ஆச்சு",
      voiceOffToast: "குரல் உதவி ஆஃப் ஆச்சு",
    },
  };

  const DOWNLOAD_ICON = '<svg class="ic" viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* ignore */ } },
  };

  const VALID_LANGS = ["en", "te", "hi", "kn", "ta"];
  const savedLang = store.get("rp_lang");
  let lang = VALID_LANGS.includes(savedLang) ? savedLang : "en";
  let price = CONFIG.DEFAULT_PRICE;
  let lastApp = null;
  let openSheetId = null;
  let homeActive = false;
  let voiceMuted = store.get("rp_voice_muted") === "1";

  /* ---------- Studio MP3 Audio Player + Web Speech Fallback ---------- */
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const audioCache = {};
  let currentAudio = null;
  let activeUtterance = null;
  let captionTimer = null;
  let heroGuardUntil = 0;
  let autoSpokenSteps = new Set();

  function preloadLangAudio(targetLang) {
    const pack = NARRATION[targetLang];
    if (!pack) return;
    ["hero", "step1", "step2", "sheet", "step3"].forEach((stage) => {
      const src = pack[stage] && pack[stage].audio;
      if (src && !audioCache[src]) {
        const a = new Audio(src);
        a.preload = "auto";
        audioCache[src] = a;
      }
    });
  }

  function clearVoiceEffects() {
    document.body.classList.remove("is-speaking");
    $$(".step-speak.speaking").forEach((b) => b.classList.remove("speaking"));
    $$(".is-voice-focus").forEach((el) => el.classList.remove("is-voice-focus"));
    $("#voiceCaption").classList.remove("show");
    clearTimeout(captionTimer);
  }

  function stopSpeaking() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) { /* ignore */ }
      currentAudio = null;
    }
    if (synth) {
      try { synth.cancel(); } catch (_) { /* ignore */ }
    }
    activeUtterance = null;
    clearVoiceEffects();
  }

  function interpolate(str) {
    return String(str || "")
      .split("{price}").join(String(price))
      .split("{app}").join(lastApp ? lastApp.name : "RapidPro");
  }

  function speakFallbackTts(text, locale) {
    if (!synth) {
      captionTimer = setTimeout(clearVoiceEffects, 4500);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = locale;
    u.rate = 0.94;
    activeUtterance = u;
    document.body.classList.add("is-speaking");
    clearTimeout(captionTimer);
    captionTimer = setTimeout(() => {
      if (activeUtterance === u) clearVoiceEffects();
    }, Math.max(3500, text.length * 80));
    u.onend = () => { if (activeUtterance === u) { activeUtterance = null; clearVoiceEffects(); } };
    u.onerror = () => { if (activeUtterance === u) { activeUtterance = null; clearVoiceEffects(); } };
    try {
      synth.resume();
      synth.speak(u);
    } catch (_) {
      clearVoiceEffects();
    }
  }

  function narrate(stageKey, opts = {}) {
    if (voiceMuted && !opts.forceUnmute) return;
    const pack = NARRATION[lang] || NARRATION.en;
    const cue = pack[stageKey];
    if (!cue) return;

    stopSpeaking();

    const captionText = interpolate(cue.caption);
    $("#voiceCaptionText").textContent = captionText;
    $("#voiceCaption").classList.add("show");

    $$(`[data-speak="${stageKey}"]`).forEach((b) => b.classList.add("speaking"));
    if (cue.focus) {
      const targetEl = $(cue.focus);
      if (targetEl) targetEl.classList.add("is-voice-focus");
    }

    // Use studio neural Indian MP3 unless admin changed price away from ₹200 on a price-mentioning clip
    const useMp3 = cue.audio && (!cue.priceBound || Number(price) === 200);
    if (useMp3) {
      const audio = audioCache[cue.audio] || new Audio(cue.audio);
      audioCache[cue.audio] = audio;
      currentAudio = audio;
      audio.currentTime = 0;
      document.body.classList.add("is-speaking");

      audio.onended = () => {
        if (currentAudio === audio) {
          currentAudio = null;
          clearVoiceEffects();
        }
      };
      audio.onerror = () => {
        if (currentAudio === audio) {
          currentAudio = null;
          speakFallbackTts(interpolate(cue.fallback), pack.voiceLocale);
        }
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Browser blocked autoplay without prior gesture; keep visual caption visible cleanly
          clearTimeout(captionTimer);
          captionTimer = setTimeout(clearVoiceEffects, 4500);
        });
      }
      return;
    }

    speakFallbackTts(interpolate(cue.fallback), pack.voiceLocale);
  }

  function syncVoiceButton() {
    const btn = $("#voiceToggle");
    btn.classList.toggle("muted", voiceMuted);
    btn.setAttribute("aria-pressed", String(!voiceMuted));
  }

  function toggleVoice() {
    voiceMuted = !voiceMuted;
    store.set("rp_voice_muted", voiceMuted ? "1" : "0");
    syncVoiceButton();
    if (voiceMuted) {
      stopSpeaking();
      showToast(t("voiceOffToast"));
    } else {
      showToast(t("voiceOnToast"));
      narrate(currentActiveStage());
    }
  }

  function currentActiveStage() {
    if (openSheetId === "paySheet") return "sheet";
    if (openSheetId === "tutSheet") return "step3";
    if (store.get("rp_messaged") === "1") return "step3";
    if (store.get("rp_downloaded") === "1") return "step2";
    return window.scrollY > 240 ? "step1" : "hero";
  }

  function t(key) {
    const dict = TEXT[lang] || TEXT.en;
    const raw = dict[key] !== undefined ? dict[key] : (TEXT.en[key] || "");
    return interpolate(raw);
  }

  /* ---------- WhatsApp links ---------- */
  function payWaLink() {
    const app = lastApp ? lastApp.name : "the app";
    const msg = `Hi, I downloaded ${app} and paid ₹${price}. Sending the payment screenshot to get my access code.`;
    return `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}`;
  }
  function helpWaLink() {
    return `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent("Hi, I need help with RapidPro.")}`;
  }
  function updateLinks() {
    $$(".js-wa-pay").forEach((a) => (a.href = payWaLink()));
    $$(".js-wa-help").forEach((a) => (a.href = helpWaLink()));
  }

  /* ---------- i18n ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.body.classList.toggle("is-indic", lang !== "en");
    VALID_LANGS.forEach((l) => {
      if (l !== "en") document.body.classList.toggle("lang-" + l, lang === l);
    });
    $$(".lang-pill").forEach((p) => p.classList.toggle("active", p.dataset.setLang === lang));
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$(".live-price").forEach((el) => { el.textContent = String(price); });
    updateLinks();
  }

  /* ---------- vehicle fleet illustrations (Auto + Cab + Bike Taxi) ---------- */
  function mountAutos() {
    const autoTpl = $("#autoTpl");
    const cabTpl = $("#cabTpl");
    const bikeTpl = $("#bikeTpl");
    if (autoTpl) $$(".auto-slot").forEach((slot) => slot.appendChild(autoTpl.content.cloneNode(true)));
    if (cabTpl) $$(".cab-slot").forEach((slot) => slot.appendChild(cabTpl.content.cloneNode(true)));
    if (bikeTpl) $$(".bike-slot").forEach((slot) => slot.appendChild(bikeTpl.content.cloneNode(true)));
  }

  /* ---------- app tiles ---------- */
  function renderApps() {
    const grid = $("#appGrid");
    grid.innerHTML = CONFIG.APPS.map((a, i) => `
      <a class="app-tile${a.popular ? " is-popular" : ""}" href="${a.file}" download data-app="${a.id}" style="--i:${i}" aria-label="Download ${a.name}">
        ${a.popular ? '<span class="tile-tag" data-i18n="popular"></span>' : ""}
        <span class="app-logo">
          <img src="${a.icon}" alt="${a.name} logo" width="86" height="86" loading="lazy" />
          <span class="dl-badge">${DOWNLOAD_ICON}</span>
        </span>
        <span class="app-beneath">
          <img src="${a.icon}" alt="" width="24" height="24" loading="lazy" />
          <span class="ab-meta"><span class="ab-name">${a.name}</span><span class="ab-size">${a.size}</span></span>
        </span>
      </a>`).join("");

    grid.addEventListener("click", (e) => {
      const tile = e.target.closest(".app-tile");
      if (!tile) return;
      const app = CONFIG.APPS.find((x) => x.id === tile.dataset.app);
      if (app) onDownload(app);
    });
  }

  function onDownload(app) {
    lastApp = app;
    store.set("rp_downloaded", "1");
    store.set("rp_last_app", app.id);
    applyLang();
    updateSteps();
    showToast(t("toastDl"));
    setTimeout(() => openSheet("paySheet", { fromDownload: true }), 900);
  }

  /* ---------- steps progress ---------- */
  function updateSteps() {
    const downloaded = store.get("rp_downloaded") === "1";
    const messaged = store.get("rp_messaged") === "1";
    const states = [
      downloaded ? "done" : "current",
      downloaded ? (messaged ? "done" : "current") : "dim",
      messaged ? "current" : "dim",
    ];
    ["step1", "step2", "step3"].forEach((id, i) => {
      const el = $("#" + id);
      el.classList.remove("is-current", "is-done", "is-dim");
      el.classList.add("is-" + states[i]);
    });
  }

  /* ---------- sheets ---------- */
  function openSheet(id, opts = {}) {
    if (openSheetId && openSheetId !== id) closeSheet(true);
    const el = $("#" + id);
    if (id === "paySheet") $("#dlBanner").classList.toggle("hidden", !opts.fromDownload);
    $(".sheet", el).scrollTop = 0;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    openSheetId = id;

    if (id === "paySheet") {
      autoSpokenSteps.add("step2");
      setTimeout(() => narrate("sheet"), 280);
    } else if (id === "tutSheet") {
      autoSpokenSteps.add("step3");
      setTimeout(() => narrate("step3"), 280);
    }
  }

  function closeSheet(instant) {
    if (!openSheetId) return;
    const el = $("#" + openSheetId);
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (!instant) {
      document.body.classList.remove("lock");
      stopSpeaking();
    }
    openSheetId = null;
  }

  function enableSwipeToClose(sheet) {
    let startY = null;
    let dy = 0;
    sheet.addEventListener("touchstart", (e) => {
      if (sheet.scrollTop > 0 || window.matchMedia("(min-width: 600px)").matches) return;
      startY = e.touches[0].clientY;
      dy = 0;
      sheet.style.transition = "none";
    }, { passive: true });
    sheet.addEventListener("touchmove", (e) => {
      if (startY === null) return;
      dy = Math.max(0, e.touches[0].clientY - startY);
      if (dy > 0) sheet.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    sheet.addEventListener("touchend", () => {
      if (startY === null) return;
      sheet.style.transition = "";
      sheet.style.transform = "";
      if (dy > 110) closeSheet();
      startY = null;
    });
  }

  /* ---------- toast ---------- */
  let toastTimer = null;
  function showToast(msg) {
    $("#toastText").textContent = msg;
    const el = $("#toast");
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------- scroll reveal & step narration observer ---------- */
  let observer = null;
  let stepVoiceObserver = null;

  function initReveal() {
    const items = $$("#home .reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    items.forEach((el) => observer.observe(el));

    if (!stepVoiceObserver) {
      stepVoiceObserver = new IntersectionObserver((entries) => {
        if (!homeActive || voiceMuted || openSheetId) return;
        if (Date.now() < heroGuardUntil) return;

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (autoSpokenSteps.has(id)) return;
          if (id === "step1" || id === "step2" || (id === "step3" && store.get("rp_messaged") === "1")) {
            autoSpokenSteps.add(id);
            narrate(id);
          }
        });
      }, { threshold: 0.55 });

      ["step1", "step2", "step3"].forEach((id) => {
        const el = $("#" + id);
        if (el) stepVoiceObserver.observe(el);
      });
    }
  }

  /* ---------- live price (adjustable via Telegram /setprice) ---------- */
  function fetchPrice() {
    fetch(`${CONFIG.API_BASE}/api/store_config`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.price_inr) {
          price = d.price_inr;
          applyLang();
        }
      })
      .catch(() => { /* keep default price */ });
  }

  /* ---------- language flow ---------- */
  function enterHome(selected, instant) {
    lang = VALID_LANGS.includes(selected) ? selected : "en";
    store.set("rp_lang", lang);
    autoSpokenSteps = new Set();
    preloadLangAudio(lang);
    applyLang();
    updateSteps();

    const screen = $("#langScreen");
    const home = $("#home");
    home.classList.remove("hidden");
    homeActive = true;
    window.scrollTo(0, 0);

    if (instant) {
      screen.classList.add("hidden");
    } else {
      screen.classList.add("leaving");
      setTimeout(() => screen.classList.add("hidden"), 650);
      heroGuardUntil = Date.now() + 2600;
      setTimeout(() => narrate("hero"), 280);
    }
    requestAnimationFrame(() => requestAnimationFrame(initReveal));
  }

  function switchLangTo(nextLang) {
    if (nextLang === lang) {
      narrate(currentActiveStage());
      return;
    }
    stopSpeaking();
    preloadLangAudio(nextLang);
    document.body.classList.add("swapping");
    setTimeout(() => {
      lang = nextLang;
      store.set("rp_lang", lang);
      autoSpokenSteps = new Set();
      applyLang();
      document.body.classList.remove("swapping");
      setTimeout(() => narrate(currentActiveStage()), 200);
    }, 180);
  }

  /* ---------- wire up ---------- */
  function bind() {
    $$(".lang-btn").forEach((btn) => btn.addEventListener("click", () => enterHome(btn.dataset.lang)));
    $$("[data-set-lang]").forEach((pill) => pill.addEventListener("click", () => switchLangTo(pill.dataset.setLang)));
    $("#voiceToggle").addEventListener("click", toggleVoice);

    document.addEventListener("click", (e) => {
      const spk = e.target.closest("[data-speak]");
      if (!spk) return;
      e.preventDefault();
      if (voiceMuted) {
        voiceMuted = false;
        store.set("rp_voice_muted", "0");
        syncVoiceButton();
      }
      narrate(spk.dataset.speak, { forceUnmute: true });
    });

    $("#heroDownloadBtn").addEventListener("click", () => {
      autoSpokenSteps.add("step1");
      heroGuardUntil = Date.now() + 2200;
      setTimeout(() => narrate("step1"), 420);
    });

    $("#brandLink").addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $("#openQrBtn").addEventListener("click", () => openSheet("paySheet"));
    $("#qrInline").addEventListener("click", () => openSheet("paySheet"));
    $("#howBtn").addEventListener("click", () => openSheet("tutSheet"));

    $$(".js-wa-pay").forEach((a) => a.addEventListener("click", () => {
      store.set("rp_downloaded", "1");
      store.set("rp_messaged", "1");
      stopSpeaking();
      setTimeout(updateSteps, 500);
    }));

    $$(".sheet-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd || e.target.closest("[data-close]")) closeSheet();
      });
      enableSwipeToClose($(".sheet", bd));
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

    $("#faq").addEventListener("click", (e) => {
      const q = e.target.closest(".faq-q");
      if (!q) return;
      const item = q.parentElement;
      const open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", String(open));
    });

    const topbar = $("#topbar");
    window.addEventListener("scroll", () => topbar.classList.toggle("scrolled", window.scrollY > 8), { passive: true });
  }

  /* ---------- init ---------- */
  function init() {
    const savedApp = store.get("rp_last_app");
    lastApp = CONFIG.APPS.find((a) => a.id === savedApp) || null;
    $("#year").textContent = new Date().getFullYear();

    syncVoiceButton();
    mountAutos();
    renderApps();
    applyLang();
    bind();
    fetchPrice();

    const hash = location.hash.replace("#", "");
    if (VALID_LANGS.includes(hash)) enterHome(hash, true);
  }

  init();
})();
