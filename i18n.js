/**
 * i18n.js - 3-Language Localization (EN / HI / GU) & Session-Only Monochrome Colorblind Theme
 * Group 10 — GMCA Portal
 */
(function () {
    'use strict';

    var THEME_KEY = 'g10_colorblind_mode';
    var LANG_KEY = 'g10_lang';

    // Exact phrase & substring translations (English -> Hindi / Gujarati)
    var DICT = {
        hi: {
            'Welcome to Group-10 Webpage': 'ग्रुप-10 वेबपेज में आपका स्वागत है',
            'Government MCA College, Maninagar — Web Technology Practicals & Projects': 'गवर्नमेंट एमसीए कॉलेज, मणिनगर — वेब टेक्नोलॉजी प्रैक्टिकल्स एवं प्रोजेक्ट्स',
            'Academic Year 2025–2026 | Master of Computer Applications (MCA) — Semester 1': 'शैक्षणिक वर्ष 2025–2026 | मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — सेमेस्टर 1',
            'Guest': 'अतिथि',
            'Not Logged In': 'लॉग इन नहीं है',
            'Login': 'लॉगिन',
            'Logout': 'लॉगआउट',
            'Admin Panel': 'एडमिन पैनल',
            'GMCA Portal': 'GMCA पोर्टल',
            'Home': 'होम',
            'About Us': 'हमारे बारे में',
            'About Us ▾': 'हमारे बारे में ▾',
            'Practicals': 'प्रैक्टिकल्स',
            'Practicals ▾': 'प्रैक्टिकल्स ▾',
            'PHP Practicals': 'PHP प्रैक्टिकल्स',
            'PHP Practicals ▾': 'PHP प्रैक्टिकल्स ▾',
            'Railway Records': 'रेलवे रिकॉर्ड्स',
            'phpMyAdmin': 'phpMyAdmin',
            'Sign In': 'साइन इन',
            'All Team Overview': 'संपूर्ण टीम अवलोकन',
            'Group 10 — Academic Web Portal & Practicals Hub': 'ग्रुप 10 — शैक्षणिक वेब पोर्टल और प्रैक्टिकल्स हब',
            'Government MCA College, Maninagar (K.K. Shastri Educational Campus, Ahmedabad)': 'गवर्नमेंट एमसीए कॉलेज, मणिनगर (के.के. शास्त्री शैक्षणिक परिसर, अहमदाबाद)',
            'Group 10 Academic & Project Photo Gallery': 'ग्रुप 10 शैक्षणिक एवं प्रोजेक्ट फोटो गैलरी',
            'Prev': 'पिछला',
            'Pause': 'रोकें',
            'Play': 'चलाएँ',
            'Next': 'अगला',
            'Fullscreen': 'पूर्ण स्क्रीन',
            'Government MCA College, Maninagar': 'गवर्नमेंट एमसीए कॉलेज, मणिनगर',
            'Group 10 Team Members': 'ग्रुप 10 टीम सदस्य',
            'Team Lead': 'टीम लीड',
            'Member': 'सदस्य',
            'Featured Applications': 'प्रमुख अनुप्रयोग',
            'Railway Booking Portal': 'रेलवे बुकिंग पोर्टल',
            'Dynamic fare calculation & private records': 'डायनामिक किराया गणना और निजी रिकॉर्ड',
            'Interactive Calculator': 'इंटरैक्टिव कैलकुलेटर',
            'Keyboard listeners & evaluation': 'कीबोर्ड लिस्नर और मूल्यांकन',
            'PHP Practicals (9-12)': 'PHP प्रैक्टिकल्स (9-12)',
            'VS Code split-IDE with live runtime runner': 'लाइव रनटाइम रनर के साथ VS Code स्प्लिट-IDE',
            'Live Database Explorer': 'लाइव डेटाबेस एक्सप्लोरर',
            'phpMyAdmin interface for live MySQL tables & SQL runner': 'लाइव MySQL टेबल और SQL रनर के लिए phpMyAdmin इंटरफ़ेस',
            'User Authentication & Identity Verification': 'उपयोगकर्ता प्रमाणीकरण और पहचान सत्यापन',
            'Account Management: Switch active student or admin profiles below, or log in with custom credentials to view personalized submissions.': 'खाता प्रबंधन: नीचे सक्रिय छात्र या एडमिन प्रोफ़ाइल चुनें, या अपनी व्यक्तिगत प्रविष्टियाँ देखने के लिए लॉगिन करें।',
            'Register New Student': 'नया छात्र पंजीकरण',
            'Username or Enrollment No:': 'यूज़रनेम या एनरोलमेंट नंबर:',
            'Password:': 'पासवर्ड:',
            'Remember my login on this device': 'इस डिवाइस पर लॉगिन याद रखें',
            'Verify & Login': 'सत्यापित करें और लॉगिन करें',
            'My Railway Reservations (Personal Database)': 'मेरे रेलवे आरक्षण (व्यक्तिगत डेटाबेस)',
            'Full Records Dashboard →': 'पूर्ण रिकॉर्ड डैशबोर्ड →',
            'Login to View Your Personal Railway Bookings': 'अपनी व्यक्तिगत रेलवे बुकिंग देखने के लिए लॉगिन करें',
            'Select your profile above (Ridham, Riya, or Vaibhav) to view your isolated booking history.': 'अपना बुकिंग इतिहास देखने के लिए ऊपर से अपनी प्रोफ़ाइल (रिधम, रिया या वैभव) चुनें।',
            'Open Live Database (phpMyAdmin)': 'लाइव डेटाबेस खोलें (phpMyAdmin)',
            'Sign In to Portal': 'पोर्टल में साइन इन करें',
            'Register New Student (Sign Up)': 'नया छात्र पंजीकरण (साइन अप)',
            'Station Master Authentication Required': 'स्टेशन मास्टर प्रमाणीकरण आवश्यक',
            'Unlock Admin Panel': 'एडमिन पैनल अनलॉक करें',
            'Cancel': 'रद्द करें',
            'Indian Railways Multi-Division Portal (Laravel Hub)': 'भारतीय रेलवे मल्टी-डिवीजन पोर्टल (लारवेल हब)',
            'Indian Railways Multi-Division Administrative Portal': 'भारतीय रेलवे मल्टी-डिवीजन प्रशासनिक पोर्टल',
            'College Portal': 'कॉलेज पोर्टल',
            'Book New Ticket': 'नया टिकट बुक करें',
            'Inspect Tables in phpMyAdmin': 'phpMyAdmin में टेबल देखें',
            'Total Primary Users': 'कुल प्राथमिक उपयोगकर्ता',
            'Railway Systems (Divisions)': 'रेलवे प्रणालियाँ (मंडल)',
            'Master Railway Bookings (Pagination & CRUD)': 'मास्टर रेलवे बुकिंग (पेजिनेशन और CRUD)',
            'All-in-One PHP Practicals Interactive Hub': 'ऑल-इन-वन PHP प्रैक्टिकल्स इंटरैक्टिव हब',
            'Monochrome': 'मोनोक्रोम',
            'Monochrome: ON': 'मोनोक्रोम: चालू',
            'Colorblind': 'कलरब्लाइंड'
        },
        gu: {
            'Welcome to Group-10 Webpage': 'ગ્રુપ-10 વેબપેજમાં આપનું સ્વાગત છે',
            'Government MCA College, Maninagar — Web Technology Practicals & Projects': 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર — વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ અને પ્રોજેક્ટ્સ',
            'Academic Year 2025–2026 | Master of Computer Applications (MCA) — Semester 1': 'શૈક્ષણિક વર્ષ 2025–2026 | માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — સેમેસ્ટર 1',
            'Guest': 'મહેમાન',
            'Not Logged In': 'લૉગ ઇન નથી',
            'Login': 'લૉગિન',
            'Logout': 'લૉગઆઉટ',
            'Admin Panel': 'એડમિન પેનલ',
            'GMCA Portal': 'GMCA પોર્ટલ',
            'Home': 'હોમ',
            'About Us': 'અમારા વિશે',
            'About Us ▾': 'અમારા વિશે ▾',
            'Practicals': 'પ્રેક્ટિકલ્સ',
            'Practicals ▾': 'પ્રેક્ટિકલ્સ ▾',
            'PHP Practicals': 'PHP પ્રેક્ટિકલ્સ',
            'PHP Practicals ▾': 'PHP પ્રેક્ટિકલ્સ ▾',
            'Railway Records': 'રેલવે રેકોર્ડ્સ',
            'phpMyAdmin': 'phpMyAdmin',
            'Sign In': 'સાઇન ઇન',
            'All Team Overview': 'સમગ્ર ટીમ પરિચય',
            'Group 10 — Academic Web Portal & Practicals Hub': 'ગ્રુપ 10 — શૈક્ષણિક વેબ પોર્ટલ અને પ્રેક્ટિકલ્સ હબ',
            'Government MCA College, Maninagar (K.K. Shastri Educational Campus, Ahmedabad)': 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર (કે.કે. શાસ્ત્રી શૈક્ષણિક કેમ્પસ, અમદાવાદ)',
            'Group 10 Academic & Project Photo Gallery': 'ગ્રુપ 10 શૈક્ષણિક અને પ્રોજેક્ટ ફોટો ગેલેરી',
            'Prev': 'પાછળ',
            'Pause': 'થોભો',
            'Play': 'ચલાવો',
            'Next': 'આગળ',
            'Fullscreen': 'પૂર્ણ સ્ક્રીન',
            'Government MCA College, Maninagar': 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર',
            'Group 10 Team Members': 'ગ્રુપ 10 ટીમ સભ્યો',
            'Team Lead': 'ટીમ લીડ',
            'Member': 'સભ્ય',
            'Featured Applications': 'મુખ્ય એપ્લિકેશન્સ',
            'Railway Booking Portal': 'રેલવે બુકિંગ પોર્ટલ',
            'Dynamic fare calculation & private records': 'ડાયનેમિક ભાડા ગણતરી અને ખાનગી રેકોર્ડ્સ',
            'Interactive Calculator': 'ઇન્ટરેક્ટિવ કેલ્ક્યુલેટર',
            'Keyboard listeners & evaluation': 'કીબોર્ડ લિસનર્સ અને મૂલ્યાંકન',
            'PHP Practicals (9-12)': 'PHP પ્રેક્ટિકલ્સ (9-12)',
            'VS Code split-IDE with live runtime runner': 'લાઇવ રનટાઇમ રનર સાથે VS Code સ્પ્લિટ-IDE',
            'Live Database Explorer': 'લાઇવ ડેટાબેઝ એક્સપ્લોરર',
            'phpMyAdmin interface for live MySQL tables & SQL runner': 'લાઇવ MySQL ટેબલ્સ અને SQL રનર માટે phpMyAdmin ઇન્ટરફેસ',
            'User Authentication & Identity Verification': 'વપરાશકર્તા પ્રમાણીકરણ અને ઓળખ ચકાસણી',
            'Account Management: Switch active student or admin profiles below, or log in with custom credentials to view personalized submissions.': 'એકાઉન્ટ મેનેજમેન્ટ: નીચેથી સક્રિય વિદ્યાર્થી અથવા એડમિન પ્રોફાઇલ પસંદ કરો, અથવા તમારી વિગતો જોવા માટે લૉગિન કરો.',
            'Register New Student': 'નવો વિદ્યાર્થી નોંધણી',
            'Username or Enrollment No:': 'યુઝરનેમ અથવા એનરોલમેન્ટ નંબર:',
            'Password:': 'પાસવર્ડ:',
            'Remember my login on this device': 'આ ઉપકરણ પર લૉગિન યાદ રાખો',
            'Verify & Login': 'ચકાસો અને લૉગિન કરો',
            'My Railway Reservations (Personal Database)': 'મારા રેલવે રિઝર્વેશન (વ્યક્તિગત ડેટાબેઝ)',
            'Full Records Dashboard →': 'સંપૂર્ણ રેકોર્ડ્સ ડેશબોર્ડ →',
            'Login to View Your Personal Railway Bookings': 'તમારી વ્યક્તિગત રેલવે બુકિંગ્સ જોવા લૉગિન કરો',
            'Select your profile above (Ridham, Riya, or Vaibhav) to view your isolated booking history.': 'તમારો બુકિંગ ઇતિહાસ જોવા માટે ઉપરથી તમારી પ્રોફાઇલ (રિધમ, રિયા અથવા વૈભવ) પસંદ કરો.',
            'Open Live Database (phpMyAdmin)': 'લાઇવ ડેટાબેઝ ખોલો (phpMyAdmin)',
            'Sign In to Portal': 'પોર્ટલમાં સાઇન ઇન કરો',
            'Register New Student (Sign Up)': 'નવો વિદ્યાર્થી નોંધણી (સાઇન અપ)',
            'Station Master Authentication Required': 'સ્ટેશન માસ્ટર પ્રમાણીકરણ જરૂરી',
            'Unlock Admin Panel': 'એડમિન પેનલ અનલૉક કરો',
            'Cancel': 'રદ કરો',
            'Indian Railways Multi-Division Portal (Laravel Hub)': 'ભારતીય રેલવે મલ્ટી-ડિવિઝન પોર્ટલ (લારાવેલ હબ)',
            'Indian Railways Multi-Division Administrative Portal': 'ભારતીય રેલવે મલ્ટી-ડિવિઝન વહીવટી પોર્ટલ',
            'College Portal': 'કૉલેજ પોર્ટલ',
            'Book New Ticket': 'નવી ટિકિટ બુક કરો',
            'Inspect Tables in phpMyAdmin': 'phpMyAdmin માં ટેબલ્સ જુઓ',
            'Total Primary Users': 'કુલ મુખ્ય વપરાશકર્તાઓ',
            'Railway Systems (Divisions)': 'રેલવે સિસ્ટમ્સ (ડિવિઝન)',
            'Master Railway Bookings (Pagination & CRUD)': 'માસ્ટર રેલવે બુકિંગ્સ (પેજિનેશન અને CRUD)',
            'All-in-One PHP Practicals Interactive Hub': 'ઓલ-ઇન-વન PHP પ્રેક્ટિકલ્સ ઇન્ટરેક્ટિવ હબ',
            'Monochrome': 'મોનોક્રોમ',
            'Monochrome: ON': 'મોનોક્રોમ: ચાલુ',
            'Colorblind': 'કલરબ્લાઇન્ડ'
        }
    };

    var origTextMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var isApplying = false;

    function getLang() {
        try {
            var v = sessionStorage.getItem(LANG_KEY);
            return (v === 'hi' || v === 'gu' || v === 'en') ? v : 'en';
        } catch (e) {
            return 'en';
        }
    }

    function setLang(lang) {
        if (lang !== 'en' && lang !== 'hi' && lang !== 'gu') lang = 'en';
        try {
            sessionStorage.setItem(LANG_KEY, lang);
        } catch (e) {}
        document.documentElement.lang = lang;
        applyAll();
        syncControls();
    }

    function isColorblind() {
        try {
            return sessionStorage.getItem(THEME_KEY) === '1';
        } catch (e) {
            return false;
        }
    }

    function applyColorblindClass() {
        document.documentElement.classList.toggle('colorblind-theme', isColorblind());
    }

    function toggleColorblind() {
        var next = !isColorblind();
        try {
            if (next) {
                sessionStorage.setItem(THEME_KEY, '1');
            } else {
                sessionStorage.removeItem(THEME_KEY);
            }
        } catch (e) {}
        applyColorblindClass();
        syncControls();
        return next;
    }

    function shouldSkipNode(el) {
        if (!el || !el.tagName) return true;
        var tag = el.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE' || tag === 'TEXTAREA') {
            return true;
        }
        if (el.closest && el.closest('pre, code, .code-preview, .php-code-box, [data-no-i18n], .g10-lang-switcher')) {
            return true;
        }
        return false;
    }

    function translateTextNodes(rootNode, lang) {
        if (!rootNode || !origTextMap) return;
        var dict = DICT[lang] || {};
        var walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var parent = node.parentElement;
            if (shouldSkipNode(parent)) continue;
            var raw = node.nodeValue;
            if (!raw || !raw.trim() || raw.indexOf('{{') !== -1) continue;

            if (!origTextMap.has(node)) {
                origTextMap.set(node, raw);
            }
            var base = origTextMap.get(node);
            var trimmed = base.trim();
            if (lang === 'en') {
                if (node.nodeValue !== base) node.nodeValue = base;
                continue;
            }
            var translated = dict[trimmed];
            if (!translated && trimmed.indexOf('•') !== -1) {
                var parts = trimmed.split('•').map(function (p) {
                    var tp = p.trim();
                    return dict[tp] || tp;
                });
                translated = parts.join(' • ');
            }
            if (translated) {
                var leading = base.match(/^\s*/)[0];
                var trailing = base.match(/\s*$/)[0];
                var nextVal = leading + translated + trailing;
                if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
            } else if (node.nodeValue !== base) {
                node.nodeValue = base;
            }
        }
    }

    function syncControls() {
        var lang = getLang();
        var cbOn = isColorblind();
        document.querySelectorAll('[data-g10-lang]').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-g10-lang') === lang);
        });
        document.querySelectorAll('[data-g10-theme-toggle]').forEach(function (btn) {
            btn.classList.toggle('is-active', cbOn);
            var lbl = btn.querySelector('.g10-theme-lbl');
            if (lbl) {
                var baseTxt = cbOn ? 'Monochrome: ON' : 'Monochrome';
                if (lang === 'hi') baseTxt = cbOn ? 'मोनोक्रोम: चालू' : 'मोनोक्रोम';
                if (lang === 'gu') baseTxt = cbOn ? 'મોનોક્રોમ: ચાલુ' : 'મોનોક્રોમ';
                lbl.textContent = baseTxt;
            }
        });
    }

    function applyAll() {
        if (isApplying || !document.body) return;
        isApplying = true;
        try {
            applyColorblindClass();
            translateTextNodes(document.body, getLang());
            syncControls();
        } finally {
            isApplying = false;
        }
    }

    // Immediate class application before paint
    applyColorblindClass();

    document.addEventListener('DOMContentLoaded', function () {
        document.documentElement.lang = getLang();
        applyAll();
        if (typeof MutationObserver !== 'undefined' && document.body) {
            var timer = null;
            var obs = new MutationObserver(function () {
                if (isApplying) return;
                clearTimeout(timer);
                timer = setTimeout(applyAll, 60);
            });
            obs.observe(document.body, { childList: true, subtree: true });
        }
    });

    window.G10Accessibility = {
        getLang: getLang,
        setLang: setLang,
        isColorblind: isColorblind,
        toggleColorblind: toggleColorblind,
        applyAll: applyAll,
        syncControls: syncControls
    };
})();
