/**
 * i18n.js - Complete 3-Language Localization (EN / HI / GU) & Session-Only Monochrome Theme
 * Covers ALL pages, menus, titles, divisions, Railway Portal, Records UI, Practicals 1-4 & 7, About Us, phpMyAdmin & Laravel Hub.
 * Preserves PHP practicals code/outputs & actual database record values untouched.
 */
(function () {
    'use strict';

    var THEME_KEY = 'g10_colorblind_mode';
    var LANG_KEY = 'g10_lang';

    // Exact & normalized-whitespace dictionary: [Hindi, Gujarati]
    var PAIRS = {
        // Header, Brand, Auth Badges & Top Bar
        'Welcome to Group-10 Webpage': ['ग्रुप-10 वेबपेज में आपका स्वागत है', 'ગ્રુપ-10 વેબપેજમાં આપનું સ્વાગત છે'],
        'Government MCA College, Maninagar — Web Technology Practicals & Projects': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर — वेब टेक्नोलॉजी प्रैक्टिकल्स एवं प्रोजेक्ट्स', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર — વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ અને પ્રોજેક્ટ્સ'],
        'Academic Year 2025–2026 | Master of Computer Applications (MCA) — Semester 1': ['शैक्षणिक वर्ष 2025–2026 | मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — सेमेस्टर 1', 'શૈક્ષણિક વર્ષ 2025–2026 | માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — સેમેस्टर 1'],
        'Guest': ['अतिथि', 'મહેમાન'],
        'Not Logged In': ['लॉग इन नहीं है', 'લૉગ ઇન નથી'],
        'Login': ['लॉगिन', 'લૉગિન'],
        'Logout': ['लॉगआउट', 'લૉગઆઉટ'],
        'Admin Panel': ['एडमिन पैनल', 'એડમિન પેનલ'],
        'Admin': ['एडमिन', 'એડમિન'],
        'MCA Sem 1': ['MCA सेम 1', 'MCA સેમ 1'],
        'GMCA Portal': ['GMCA पोर्टल', 'GMCA પોર્ટલ'],
        'Navigation Menu': ['नेविगेशन मेनू', 'નેવિગેશન મેનૂ'],
        'Close Menu': ['मेनू बंद करें', 'મેનૂ બંધ કરો'],

        // Main Navbar & Dropdowns
        'Home': ['होम', 'હોમ'],
        'About Us': ['हमारे बारे में', 'અમારા વિશે'],
        'About Us ▾': ['हमारे बारे में ▾', 'અમારા વિશે ▾'],
        'All Team Overview': ['संपूर्ण टीम अवलोकन', 'સમગ્ર ટીમ પરિચય'],
        'Practicals': ['प्रैक्टिकल्स', 'પ્રેક્ટિકલ્સ'],
        'Practicals ▾': ['प्रैक्टिकल्स ▾', 'પ્રેક્ટિકલ્સ ▾'],
        'Practical 1 (HTML Webpage)': ['प्रैक्टिकल 1 (HTML वेबपेज)', 'પ્રેક્ટિકલ 1 (HTML વેબપેજ)'],
        'Practical 2 (HTML & CSS Webpage)': ['प्रैक्टिकल 2 (HTML और CSS वेबपेज)', 'પ્રેક્ટિકલ 2 (HTML અને CSS વેબપેજ)'],
        'Practical 3 (Railway Portal)': ['प्रैक्टिकल 3 (रेलवे पोर्टल)', 'પ્રેક્ટિકલ 3 (રેલવે પોર્ટલ)'],
        'Practical 4 (Interactive Calculator)': ['प्रैक्टिकल 4 (इंटरैक्टिव कैलकुलेटर)', 'પ્રેક્ટિકલ 4 (ઇન્ટરેક્ટિવ કેલ્ક્યુલેટર)'],
        'Railway Records': ['रेलवे रिकॉर्ड्स', 'રેલવે રેકોર્ડ્સ'],
        'PHP Practicals (9, 10, 11, 12)': ['PHP प्रैक्टिकल्स (9, 10, 11, 12)', 'PHP પ્રેક્ટિકલ્સ (9, 10, 11, 12)'],
        'PHP Practicals': ['PHP प्रैक्टिकल्स', 'PHP પ્રેક્ટિકલ્સ'],
        'PHP Practicals ▾': ['PHP प्रैक्टिकल्स ▾', 'PHP પ્રેક્ટિકલ્સ ▾'],
        'phpMyAdmin': ['phpMyAdmin', 'phpMyAdmin'],
        'Sign In': ['साइन इन', 'સાઇન ઇન'],
        'Colorblind Theme': ['कलरब्लाइंड थीम', 'કલરબ્લાઇન્ડ થીમ'],
        'Colorblind: ON': ['कलरब्लाइंड: चालू', 'કલરબ્લાઇન્ડ: ચાલુ'],
        'Monochrome': ['कलरब्लाइंड थीम', 'કલરબ્લાઇન્ડ થીમ'],
        'Monochrome: ON': ['कलरब्लाइंड: चालू', 'કલરબ્લાઇન્ડ: ચાલુ'],
        'Colorblind': ['कलरब्लाइंड', 'કલરબ્લાઇન્ડ'],

        // Mega Menu Subheadings & Practical Titles
        '9. PHP Basics': ['9. PHP मूल बातें', '9. PHP મૂળભૂત બાબતો'],
        '9.1 Max of 3 Numbers': ['9.1 तीन संख्याओं में अधिकतम', '9.1 ત્રણ સંખ્યાઓમાં મહત્તમ'],
        '9.2 Print 1 to N': ['9.2 1 से N तक प्रिंट करें', '9.2 1 થી N સુધી પ્રિન્ટ કરો'],
        '9.2 Print 1 to N Numbers': ['9.2 1 से N संख्याएँ प्रिंट करें', '9.2 1 થી N સંખ્યાઓ પ્રિન્ટ કરો'],
        '9.3 3 Pyramid Patterns': ['9.3 तीन पिरामिड पैटर्न', '9.3 ત્રણ પિરામિડ પેટર્ન'],
        '9.3 Three Pyramid Patterns': ['9.3 तीन पिरामिड पैटर्न', '9.3 ત્રણ પિરામિડ પેટર્ન'],
        '10. PHP Array': ['10. PHP ऐरे', '10. PHP એરે'],
        '10.1 Array Operations': ['10.1 ऐरे ऑपरेशंस', '10.1 એરે ઓપરેશન્સ'],
        '10.1 Array Operations (4 Tasks)': ['10.1 ऐरे ऑपरेशंस (4 कार्य)', '10.1 એરે ઓપરેશન્સ (4 કાર્યો)'],
        '10.2 String Name & Size': ['10.2 स्ट्रिंग नाम और आकार', '10.2 સ્ટ્રિંગ નામ અને કદ'],
        '10.2 String Name & Size (Arg)': ['10.2 स्ट्रिंग नाम और लंबाई (आर्ग्युमेंट)', '10.2 સ્ટ્રિંગ નામ અને લંબાઈ (આર્ગ્યુમેન્ટ)'],
        '11. Control Structures': ['11. नियंत्रण संरचनाएँ', '11. નિયંત્રણ માળખાં'],
        '11.1 Max & Min Number': ['11.1 अधिकतम और न्यूनतम संख्या', '11.1 મહત્તમ અને લઘુત્તમ સંખ્યા'],
        '11.1 Max & Min Numbers': ['11.1 अधिकतम और न्यूनतम संख्याएँ', '11.1 મહત્તમ અને લઘુત્તમ સંખ્યાઓ'],
        '11.2 Date/Time & Greeting': ['11.2 दिनांक/समय और अभिवादन', '11.2 તારીખ/સમય અને શુભેચ્છા'],
        '11.3 User Profile & Form': ['11.3 उपयोगकर्ता प्रोफ़ाइल और फॉर्म', '11.3 વપરાશકર્તા પ્રોફાઇલ અને ફોર્મ'],
        '11.3 User Profile Form ($_POST)': ['11.3 उपयोगकर्ता प्रोफ़ाइल फॉर्म', '11.3 વપરાશકર્તા પ્રોફાઇલ ફોર્મ'],
        '11.4 String Functions (5 Tasks)': ['11.4 स्ट्रिंग फ़ंक्शंस (5 कार्य)', '11.4 સ્ટ્રિંગ ફંક્શન્સ (5 કાર્યો)'],
        '12. Database & CRUD': ['12. डेटाबेस और CRUD', '12. ડેટાબેઝ અને CRUD'],
        '12. PHP Database Connection': ['12. PHP डेटाबेस कनेक्शन', '12. PHP ડેટાબેઝ કનેક્શન'],
        '12.0 DB Connection Guide': ['12.0 डेटाबेस कनेक्शन गाइड', '12.0 ડેટાબેઝ કનેક્શન માર્ગદર્શિકા'],
        '12.0 DB Connection & Schema': ['12.0 डेटाबेस कनेक्शन और स्कीमा', '12.0 ડેટાબેઝ કનેક્શન અને સ્કીમા'],
        '12.1 Index Auth & Session': ['12.1 इंडेक्स लॉगिन और सेशन', '12.1 ઇન્ડેક્સ લોગિન અને સેશન'],
        '12.1 Index Login & Session': ['12.1 इंडेक्स लॉगिन और सेशन', '12.1 ઇન્ડેક્સ લોગિન અને સેશન'],
        '12.2 Railway Reservation': ['12.2 रेलवे आरक्षण', '12.2 રેલવે રિઝર્વેશન'],
        '12.2 Railway Reservation (Main Form)': ['12.2 रेलवे आरक्षण (मुख्य फॉर्म)', '12.2 રેલવે રિઝર્વેશન (મુખ્ય ફોર્મ)'],
        '12.3 Railway Records (CRUD)': ['12.3 रेलवे रिकॉर्ड्स (CRUD)', '12.3 રેલવે રેકોર્ડ્સ (CRUD)'],
        '12.3 Railway Bookings (Personal CRUD)': ['12.3 रेलवे बुकिंग्स (व्यक्तिगत CRUD)', '12.3 રેલવે બુકિંગ્સ (ખાનગી CRUD)'],
        '12.4 phpMyAdmin (Cloud DB)': ['12.4 phpMyAdmin (क्लाउड DB)', '12.4 phpMyAdmin (ક્લાઉડ DB)'],
        'Government MCA College, Maninagar • WTP Practical Series 9 to 12': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर • WTP प्रैक्टिकल श्रृंखला 9 से 12', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર • WTP પ્રેક્ટિકલ શ્રેણી 9 થી 12'],
        'Open All-in-One PHP Interactive Hub →': ['ऑल-इन-वन PHP इंटरैक्टिव हब खोलें →', 'ઓલ-ઇન-વન PHP ઇન્ટરેક્ટિવ હબ ખોલો →'],
        'All-in-One PHP Interactive Lab Hub (Practicals 9, 10, 11, 12)': ['ऑल-इन-वन PHP इंटरैक्टिव लैब हब (प्रैक्टिकल्स 9, 10, 11, 12)', 'ઓલ-ઇન-વન PHP ઇન્ટરેક્ટિવ લેબ હબ (પ્રેક્ટિકલ્સ 9, 10, 11, 12)'],
        'PHP Practicals Hub': ['PHP प्रैक्टिकल्स हब', 'PHP પ્રેક્ટિકલ્સ હબ'],

        // Home Page Content & Footer
        'Group 10 — Academic Web Portal & Practicals Hub': ['ग्रुप 10 — शैक्षणिक वेब पोर्टल और प्रैक्टिकल्स हब', 'ગ્રુપ 10 — શૈક્ષણિક વેબ પોર્ટલ અને પ્રેક્ટિકલ્સ હબ'],
        'Government MCA College, Maninagar (K.K. Shastri Educational Campus, Ahmedabad)': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर (के.के. शास्त्री शैक्षणिक परिसर, अहमदाबाद)', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર (કે.કે. શાસ્ત્રી શૈક્ષણिक કેમ્પસ, અમદાવાદ)'],
        'Group 10 Academic & Project Photo Gallery': ['ग्रुप 10 शैक्षणिक एवं प्रोजेक्ट फोटो गैलरी', 'ગ્રુપ 10 શૈક્ષણિક અને પ્રોજેક્ટ ફોટો ગેલેરી'],
        'Prev': ['पिछला', 'પાછળ'],
        'Pause': ['रोकें', 'થોભો'],
        'Play': ['चलाएँ', 'ચલાવો'],
        'Next': ['अगला', 'આગળ'],
        'Fullscreen': ['पूर्ण स्क्रीन', 'પૂર્ણ સ્ક્રીન'],
        'Government MCA College, Maninagar': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર'],
        'Group 10 Team Members': ['ग्रुप 10 टीम सदस्य', 'ગ્રુપ 10 ટીમ સભ્યો'],
        'Team Lead': ['टीम लीड', 'ટીમ લીડ'],
        'Member': ['सदस्य', 'સભ્ય'],
        'Featured Applications': ['प्रमुख अनुप्रयोग', 'મુખ્ય એપ્લિકેશન્સ'],
        'Railway Booking Portal': ['रेलवे बुकिंग पोर्टल', 'રેલવે બુકિંગ પોર્ટલ'],
        'Dynamic fare calculation & private records': ['डायनामिक किराया गणना और निजी रिकॉर्ड', 'ડાયનેમિક ભાડા ગણતરી અને ખાનગી રેકોર્ડ્સ'],
        'Interactive Calculator': ['इंटरैक्टिव कैलकुलेटर', 'ઇન્ટરેક્ટિવ કેલ્ક્યુલેટર'],
        'Keyboard listeners & evaluation': ['कीबोर्ड लिस्नर और मूल्यांकन', 'કીબોર્ડ લિસનર્સ અને મૂલ્યાંકન'],
        'PHP Practicals (9-12)': ['PHP प्रैक्टिकल्स (9-12)', 'PHP પ્રેક્ટિકલ્સ (9-12)'],
        'VS Code split-IDE with live runtime runner': ['लाइव रनटाइम रनर के साथ VS Code स्प्लिट-IDE', 'લાઇવ રનટાઇમ રનર સાથે VS Code સ્પ્લિટ-IDE'],
        'Live Database Explorer': ['लाइव डेटाबेस एक्सप्लोरर', 'લાઇવ ડેટાબેઝ એક્સપ્લોરર'],
        'phpMyAdmin interface for live MySQL tables & SQL runner': ['लाइव MySQL टेबल और SQL रनर के लिए phpMyAdmin इंटरफ़ेस', 'લાઇવ MySQL ટેબલ્સ અને SQL રનર માટે phpMyAdmin ઇન્ટરફેસ'],
        'User Authentication & Identity Verification': ['उपयोगकर्ता प्रमाणीकरण और पहचान सत्यापन', 'વપરાશકર્તા પ્રમાણીકરણ અને ઓળખ ચકાસણી'],
        'Account Management: Switch active student or admin profiles below, or log in with custom credentials to view personalized submissions.': ['खाता प्रबंधन: नीचे सक्रिय छात्र या एडमिन प्रोफ़ाइल चुनें, या अपनी व्यक्तिगत प्रविष्टियाँ देखने के लिए लॉगिन करें।', 'એકાઉન્ટ મેનેજમેન્ટ: નીચેથી સક્રિય વિદ્યાર્થી અથવા એડમિન પ્રોફાઇલ પસંદ કરો, અથવા તમારી વિગતો જોવા માટે લૉગિન કરો.'],
        'Register New Student': ['नया छात्र पंजीकरण', 'નવો વિદ્યાર્થી નોંધણી'],
        'Username or Enrollment No:': ['यूज़रनेम या एनरोलमेंट नंबर:', 'યુઝરનેમ અથવા એનરોલમેન્ટ નંબર:'],
        'e.g. 26GMCA61, ridham61, or your enrollment': ['उदा. 26GMCA61, ridham61, या आपका एनरोलमेंट', 'દા.ત. 26GMCA61, ridham61, અથવા તમારો નંબર'],
        'Password:': ['पासवर्ड:', 'પાસવર્ડ:'],
        'Enter password (default: password123)': ['पासवर्ड दर्ज करें (डिफ़ॉल्ट: password123)', 'પાસવર્ડ દાખલ કરો (ડિફોલ્ટ: password123)'],
        'Remember my login on this device': ['इस डिवाइस पर लॉगिन याद रखें', 'આ ઉપકરણ પર લૉગિન યાદ રાખો'],
        'Remember me': ['मुझे याद रखें', 'મને યાદ રાખો'],
        'Verify & Login': ['सत्यापित करें और लॉगिन करें', 'ચકાસો અને લૉગિન કરો'],
        'My Railway Reservations (Personal Database)': ['मेरे रेलवे आरक्षण (व्यक्तिगत डेटाबेस)', 'મારા રેલવે રિઝર્વેશન (વ્યક્તિગત ડેટાબેઝ)'],
        'Full Records Dashboard →': ['पूर्ण रिकॉर्ड डैशबोर्ड →', 'સંપૂર્ણ રેકોર્ડ્સ ડેશબોર્ડ →'],
        'Login to View Your Personal Railway Bookings': ['अपनी व्यक्तिगत रेलवे बुकिंग देखने के लिए लॉगिन करें', 'તમારી વ્યક્તિગત રેલવે બુકિંગ્સ જોવા લૉગિન કરો'],
        'Select your profile above (Ridham, Riya, or Vaibhav) to view your isolated booking history.': ['अपना बुकिंग इतिहास देखने के लिए ऊपर से अपनी प्रोफ़ाइल (रिधम, रिया या वैभव) चुनें।', 'તમારો બુકિંગ ઇતિહાસ જોવા માટે ઉપરથી તમારી પ્રોફાઇલ (રિધમ, રિયા અથવા વૈભવ) પસંદ કરો.'],
        'Open Live Database (phpMyAdmin)': ['लाइव डेटाबेस खोलें (phpMyAdmin)', 'લાઇવ ડેટાબેઝ ખોલો (phpMyAdmin)'],
        'Government MCA College, Maninagar — Group 10 Web Technology Practicals & Projects': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर — ग्रुप 10 वेब टेक्नोलॉजी प्रैक्टिकल्स एवं प्रोजेक्ट्स', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર — ગ્રુપ 10 વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ અને પ્રોજેક્ટ્સ'],
        'K.K. Shastri Educational Campus, Khokhra Road, Maninagar (E), Ahmedabad - 380008 | Academic Year 2025–2026': ['के.के. शास्त्री शैक्षणिक परिसर, खोखरा रोड, मणिनगर (पूर्व), अहमदाबाद - 380008 | शैक्षणिक वर्ष 2025–2026', 'કે.કે. શાસ્ત્રી શૈક્ષણિક કેમ્પસ, ખોખરા રોડ, મણિનગર (પૂર્વ), અમદાવાદ - 380008 | શૈક્ષણिक વર્ષ 2025–2026'],
        'Single Page Application (SPA) with AngularJS & PHP Relational Storage Engine •': ['AngularJS और PHP रिलेशनल स्टोरेज इंजन के साथ सिंगल पेज एप्लिकेशन (SPA) •', 'AngularJS અને PHP રિલેશનલ સ્ટોરેજ એન્જિન સાથે સિંગલ પેજ એપ્લિકેશન (SPA) •'],

        // About & Member Profiles
        'Group 10 Team Members & Academic Roles': ['ग्रुप 10 टीम सदस्य और शैक्षणिक भूमिकाएँ', 'ગ્રુપ 10 ટીમ સભ્યો અને શૈક્ષણિક ભૂમિકાઓ'],
        'Full Profile →': ['पूरी प्रोफ़ाइल →', 'પૂર્ણ પ્રોફાઇલ →'],
        'Responsibilities:': ['जिम्मेदारियाँ:', 'જવાબદારીઓ:'],
        'View Full Profile': ['पूरी प्रोफ़ाइल देखें', 'પૂર્ણ પ્રોફાઇલ જુઓ'],
        'Enrollment No:': ['नामांकन संख्या:', 'નોંધણી નંબર:'],
        'College:': ['कॉलेज:', 'કૉલેજ:'],
        'Government MCA College, Maninagar (K.K. Shastri Campus)': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर (के.के. शास्त्री परिसर)', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર (કે.કે. શાસ્ત્રી કેમ્પસ)'],
        'Program:': ['पाठ्यक्रम:', 'અભ્યાસક્રમ:'],
        'Master of Computer Applications (MCA) — Semester 1': ['मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — सेमेस्टर 1', 'માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — સેમેस्टर 1'],
        'Email:': ['ईमेल:', 'ઈમેલ:'],
        'Bio:': ['परिचय:', 'પરિચય:'],
        'Member Profile:': ['सदस्य प्रोफ़ाइल:', 'સભ્ય પ્રોફાઇલ:'],
        'All Members': ['सभी सदस्य', 'બધા સભ્યો'],
        'Railway Booking Portal →': ['रेलवे बुकिंग पोर्टल →', 'રેલવે બુકિંગ પોર્ટલ →'],
        'MCA 2025–2026': ['MCA 2025–2026', 'MCA 2025–2026'],
        'We are Master of Computer Applications (MCA) Semester 1 candidates at': ['हम गवर्नमेंट एमसीए कॉलेज, मणिनगर में MCA सेमेस्टर 1 के विद्यार्थी हैं।', 'અમે ગવર્નમેન્ટ MCA કૉલેજ, મણિનગરમાં MCA સેમેસ્ટર 1 ના વિદ્યાર્થીઓ છીએ.'],
        '. This project consolidates all syllabus practicals (HTML, CSS, JavaScript, AngularJS, PHP, and MySQL) under a single responsive architecture.': ['। यह प्रोजेक्ट पूरे पाठ्यक्रम के प्रैक्टिकल्स (HTML, CSS, JS, AngularJS, PHP और MySQL) को एक साथ जोड़ता है।', '. આ પ્રોજેક્ટ તમામ પ્રેક્ટિકલ્સ (HTML, CSS, JS, AngularJS, PHP અને MySQL) ને એક જ રિસ્પોન્સિવ સિસ્ટમમાં આવરી લે છે.'],
        'Team Lead / Layout Architect': ['टीम लीड / लेआउट आर्किटेक्ट', 'ટીમ લીડ / લેઆઉટ આર્કિટેક્ટ'],
        'Frontend & Logic Developer': ['फ्रंटएंड और लॉजिक डेवलपर', 'ફ્રન્ટએન્ડ અને લોજિક ડેવલપર'],
        'Full Stack & System Integrator': ['फुल स्टैक और सिस्टम इंटीग्रेटर', 'ફુલ સ્ટેક અને સિસ્ટમ ઇન્ટિગ્રેટર'],
        'Practical 1 (HTML table structure), Practical 2 (Tricolor styling), Core CSS layout design.': ['प्रैक्टिकल 1 (HTML टेबल), प्रैक्टिकल 2 (तिरंगा स्टाइलिंग), मुख्य CSS लेआउट डिज़ाइन।', 'પ્રેક્ટિકલ 1 (HTML ટેબલ), પ્રેક્ટિકલ 2 (તિરંગા સ્ટાઇલિંગ), મુખ્ય CSS લેઆઉટ ડિઝાઇન.'],
        'Practical 3 (Railway booking portal, fare calculator, validation), localStorage persistence.': ['प्रैक्टिकल 3 (रेलवे बुकिंग पोर्टल, किराया कैलकुलेटर, सत्यापन) और डेटा स्टोरेज।', 'પ્રેક્ટિકલ 3 (રેલવે બુકિંગ પોર્ટલ, ભાડા કેલ્ક્યુલેટર, ચકાસણી) અને ડેટા સ્ટોરેજ.'],
        'Practical 4 (Calculator), PHP Practicals 9-12 runner engine & AngularJS SPA architecture.': ['प्रैक्टिकल 4 (कैलकुलेटर), PHP प्रैक्टिकल्स 9-12 रनर इंजन और AngularJS SPA आर्किटेक्चर।', 'પ્રેક્ટિકલ 4 (કેલ્ક્યુલેટર), PHP પ્રેક્ટિકલ્સ 9-12 રનર એન્જિન અને AngularJS SPA આર્કિટેક્ચર.'],

        // Practical 1, 2, 4 Pages
        'Practical 1': ['प्रैक्टिकल 1', 'પ્રેક્ટિકલ 1'],
        'Practical 1: Basic HTML Webpage (Table Layout)': ['प्रैक्टिकल 1: बेसिक HTML वेबपेज (टेबल लेआउट)', 'પ્રેક્ટિકલ 1: બેઝિક HTML વેબપેજ (ટેબલ લેઆઉટ)'],
        'Embedded Practical 1 Preview': ['एम्बेडेड प्रैक्टिकल 1 पूर्वावलोकन', 'એમ્બેડેડ પ્રેક્ટિકલ 1 પૂર્વાવલોકન'],
        'Open Standalone in New Tab ↗': ['नए टैब में अलग से खोलें ↗', 'નવા ટેબમાં અલગથી ખોલો ↗'],
        'Practical 2': ['प्रैक्टिकल 2', 'પ્રેક્ટિકલ 2'],
        'Practical 2: HTML & CSS Webpage & Profiles': ['प्रैक्टिकल 2: HTML और CSS वेबपेज एवं प्रोफ़ाइल', 'પ્રેક્ટિકલ 2: HTML અને CSS વેબપેજ અને પ્રોફાઇલ્સ'],
        'Embedded Practical 2 Showcase': ['एम्बेडेड प्रैक्टिकल 2 प्रदर्शनी', 'એમ્બેડેડ પ્રેક્ટિકલ 2 પ્રદર્શન'],
        'Demonstrate separation of concerns between HTML markup and CSS presentation. Implements the Indian Flag tricolor theme, CSS grid and flexbox models, card layouts, hover micro-interactions, and multi-page navigational structures.': ['HTML और CSS के पृथक्करण को प्रदर्शित करता है, जिसमें भारतीय तिरंगा थीम, ग्रिड, फ्लेक्सबॉक्स और प्रोफ़ाइल कार्ड लेआउट शामिल हैं।', 'HTML અને CSS નું અલગીકરણ દર્શાવે છે, જેમાં ભારતીય તિરંગા થીમ, ગ્રીડ, ફ્લેક્સબોક્સ અને પ્રોફાઇલ કાર્ડ્સનો સમાવેશ થાય છે.'],
        'Practical 4': ['प्रैक्टिकल 4', 'પ્રેક્ટિકલ 4'],
        'Practical 4: Interactive Keyboard Calculator': ['प्रैक्टिकल 4: इंटरैक्टिव कीबोर्ड कैलकुलेटर', 'પ્રેક્ટિકલ 4: ઇન્ટરેક્ટિવ કીબોર્ડ કેલ્ક્યુલેટર'],
        'Construct a calculator with expression parsing, arithmetic precedence evaluation, dual mouse/keyboard listeners, and responsive CSS grid arrangement.': ['अंकगणितीय प्राथमिकता मूल्यांकन, माउस और कीबोर्ड नियंत्रण एवं रिस्पॉन्सिव ग्रिड के साथ एक कैलकुलेटर।', 'ગાણિતિક મૂલ્યાંકન, માઉસ અને કીબોર્ડ નિયંત્રણ તેમજ રિસ્પોન્સિવ CSS ગ્રીડ સાથે કેલ્ક્યુલેટર.'],
        'Objective:': ['उद्देश्य:', 'હેતુ:'],
        'Recent Calculations:': ['हाल की गणनाएँ:', 'તાજેતરની ગણતરીઓ:'],
        'Keyboard & Numpad Controls Active:': ['कीबोर्ड और नमपैड नियंत्रण सक्रिय:', 'કીબોર્ડ અને નમપેડ નિયંત્રણ સક્રિય:'],
        'Digits & Numpad:': ['अंक और नमपैड:', 'અંકો અને નમપેડ:'],
        'Operations:': ['संक्रियाएँ:', 'ગણતરીઓ:'],
        'Evaluate:': ['गणना करें:', 'પરિણામ:'],
        'Clear:': ['साफ़ करें:', 'સાફ કરો:'],
        'Delete:': ['हटाएँ:', 'કાઢો:'],
        ') Close Parenthesis': [') बंद कोष्ठक', ') બંધ કૌંસ'],
        'to calculate,': ['गणना के लिए,', 'ગણતરી માટે,'],
        'to clear.': ['साफ़ करने के लिए।', 'સાફ કરવા માટે.'],
        'to delete,': ['हटाने के लिए,', 'કાઢવા માટે,'],

        // Practical 3: Indian Railways Booking Portal (Everything)
        'Practical 3': ['प्रैक्टिकल 3', 'પ્રેક્ટિકલ 3'],
        'Practical 3: Indian Railways Booking Portal': ['प्रैक्टिकल 3: भारतीय रेलवे बुकिंग पोर्टल', 'પ્રેક્ટિકલ 3: ભારતીય રેલવે બુકિંગ પોર્ટલ'],
        'Practical 3: Indian Railways Booking Portal — Edit Reservation': ['प्रैक्टिकल 3: भारतीय रेलवे बुकिंग पोर्टल — आरक्षण संपादित करें', 'પ્રેક્ટિકલ 3: ભારતીય રેલવે બુકિંગ પોર્ટલ — રિઝર્વેશન સુધારો'],
        'Practical 3: Indian Railways Booking Portal — View Reservation': ['प्रैक्टिकल 3: भारतीय रेलवे बुकिंग पोर्टल — आरक्षण देखें', 'પ્રેક્ટિકલ 3: ભારતીય રેલવે બુકિંગ પોર્ટલ — રિઝર્વેશન જુઓ'],
        'Build a responsive ticket reservation system featuring client-side form validation, dynamic DOM fare estimation, real-time input format verification, sequential access guard, and persistent individual user data storage.': ['क्लाइंट-साइड सत्यापन, डायनामिक किराया अनुमान, रीयल-टाइम प्रारूप जांच और डेटा स्टोरेज के साथ एक रिस्पॉन्सिव टिकट आरक्षण प्रणाली।', 'ક્લાયન્ટ-સાઇડ વેલિડેશન, ડાયનેમિક ભાડા અંદાજ, રીઅલ-ટાઇમ ઇનપુટ ચકાસણી અને ડેટા સ્ટોરેજ સાથે રિસ્પોન્સિવ ટિકિટ રિઝર્વેશન સિસ્ટમ.'],
        'Interactive Web App': ['इंटरैक्टिव वेब ऐप', 'ઇન્ટરેક્ટિવ વેબ એપ'],
        'View Saved Reservations Table →': ['सहेजी गई आरक्षण तालिका देखें →', 'સાચવેલ રિઝર્વેશન ટેબલ જુઓ →'],
        'Ticket Reservation Form': ['टिकट आरक्षण फॉर्म', 'ટિકિટ રિઝર્વેશન ફોર્મ'],
        'Editable Railway Portal Form (Update Mode)': ['संपादन योग्य रेलवे पोर्टल फॉर्म (अपडेट मोड)', 'સુધારી શકાય તેવું રેલવે પોર્ટલ ફોર્મ (અપડેટ મોડ)'],
        'Non-Editable Railway Portal Form (Read-Only Mode)': ['गैर-संपादन योग्य रेलवे पोर्टल फॉर्म (केवल-पठनीय मोड)', 'માત્ર વાંચવા માટેનું રેલવે પોર્ટલ ફોર્મ'],
        'View Only Mode': ['केवल देखने का मोड', 'માત્ર જોવાનો મોડ'],
        'Edit Mode': ['संपादन मोड', 'સુધારા મોડ'],
        'Switch to Edit Mode': ['संपादन मोड पर स्विच करें', 'સુધારા મોડ પર જાઓ'],
        'Booking under account:': ['इस खाते से बुकिंग:', 'આ ખાતા હેઠળ બુકિંગ:'],
        'Primary Passenger Full Name:': ['मुख्य यात्री का पूरा नाम:', 'મુખ્ય મુસાફરનું પૂરું નામ:'],
        'Enter full name (alphabets only, e.g. Vaibhav Senjaliya)': ['पूरा नाम दर्ज करें (केवल अक्षर)', 'પૂરું નામ દાખલ કરો (માત્ર અક્ષરો)'],
        'Mobile Number (10 digits):': ['मोबाइल नंबर (10 अंक):', 'મોબાઇલ નંબર (10 અંક):'],
        '10-digit Indian mobile (starts with 6, 7, 8, 9)': ['10 अंकों का भारतीय मोबाइल नंबर (6, 7, 8, 9 से शुरू)', '10 અંકનો ભારતીય મોબાઇલ નંબર (6, 7, 8, 9 થી શરૂ)'],
        'Select Express Train Route:': ['एक्सप्रेस ट्रेन रूट चुनें:', 'એક્સપ્રેસ ટ્રેન રૂટ પસંદ કરો:'],
        '-- Select Train Route --': ['-- ट्रेन रूट चुनें --', '-- ટ્રેન રૂટ પસંદ કરો --'],
        'Journey Date:': ['यात्रा की तिथि:', 'મુસાફરીની તારીખ:'],
        'Select Travel Class:': ['यात्रा श्रेणी चुनें:', 'મુસાફરી શ્રેણી પસંદ કરો:'],
        'Sleeper (SL) - ₹500 base': ['स्लीपर (SL) - ₹500 आधार', 'સ્લીપર (SL) - ₹500 બેઝ'],
        'AC 3 Tier (3A) - ₹1200 base': ['एसी 3 टियर (3A) - ₹1200 आधार', 'AC 3 ટિયર (3A) - ₹1200 બેઝ'],
        'AC 2 Tier (2A) - ₹1800 base': ['एसी 2 टियर (2A) - ₹1800 आधार', 'AC 2 ટિયર (2A) - ₹1800 બેઝ'],
        'Executive / 1st AC (1A) - ₹3000 base': ['एग्जीक्यूटिव / प्रथम एसी (1A) - ₹3000 आधार', 'એક્ઝિક્યુટિવ / પ્રથમ AC (1A) - ₹3000 બેઝ'],
        'Quota Type:': ['कोटा प्रकार:', 'ક્વોટા પ્રકાર:'],
        'General (GN)': ['सामान्य (GN)', 'સામાન્ય (GN)'],
        'Tatkal (TQ +30%)': ['तत्काल (TQ +30%)', 'તત્કાલ (TQ +30%)'],
        'Premium Tatkal (PT +50%)': ['प्रीमियम तत्काल (PT +50%)', 'પ्रीमિયમ તત્કાલ (PT +50%)'],
        'Ladies (LD)': ['महिला (LD)', 'મહિલા (LD)'],
        'Number of Passengers (1-6):': ['यात्रियों की संख्या (1-6):', 'મુસાફરોની સંખ્યા (1-6):'],
        'Confirm Ticket & Save to System': ['टिकट की पुष्टि करें और सिस्टम में सहेजें', 'ટિકિટ કન્ફર્મ કરો અને સિસ્ટમમાં સાચવો'],
        'Save Changes & Update Reservation': ['बदलाव सहेजें और आरक्षण अपडेट करें', 'ફેરફારો સાચવો અને રિઝર્વેશન અપડેટ કરો'],
        'Edit This Reservation': ['यह आरक्षण संपादित करें', 'આ રિઝર્વેશન સુધારો'],
        'Cancel': ['रद्द करें', 'રદ કરો'],
        'Cancel & Return': ['रद्द करें और वापस लौटें', 'રદ કરો અને પાછા જાઓ'],
        'Dynamic Fare Estimation': ['डायनामिक किराया अनुमान', 'ડાયનેમિક ભાડા અંદાજ'],
        'Live calculation using AngularJS 2-way binding:': ['लाइव किराया गणना:', 'લાઇવ ભાડા ગણતરી:'],
        'Class Multiplier:': ['श्रेणी गुणक:', 'શ્રેણી ગુણક:'],
        'Quota Multiplier:': ['कोटा गुणक:', 'ક્વોટા ગુણક:'],
        'Passengers:': ['यात्री:', 'મુસાફરો:'],
        'Total Estimated Fare': ['कुल अनुमानित किराया', 'કુલ અંદાજિત ભાડું'],
        'Real-time Validation Rules:': ['रीयल-टाइम सत्यापन नियम:', 'રીઅલ-ટાઇમ ચકાસણી નિયમો:'],
        'Step 1 (Mandatory First)': ['चरण 1 (अनिवार्य प्रथम)', 'પગલું 1 (ફરજિયાત પ્રથમ)'],
        'Step 1: Passenger Name strictly alphabetic (no digits).': ['चरण 1: यात्री का नाम केवल अक्षरों में हो (अंक नहीं)।', 'પગલું 1: મુસાફરનું નામ ફક્ત અક્ષરોમાં હોવું જોઈએ.'],
        'Step 2': ['चरण 2', 'પગલું 2'],
        'Step 2: Mobile must be 10 digits starting with 6-9.': ['चरण 2: मोबाइल नंबर 6-9 से शुरू होने वाले 10 अंकों का होना चाहिए।', 'પગલું 2: મોબાઇલ 6-9 થી શરૂ થતો 10 અંકનો હોવો જોઈએ.'],
        'Step 3': ['चरण 3', 'પગલું 3'],
        'Step 3: Route must be picked before choosing date.': ['चरण 3: तिथि चुनने से पहले रूट चुनना आवश्यक है।', 'પગલું 3: તારીખ પસંદ કરતા પહેલા રૂટ પસંદ કરો.'],
        'Step 4': ['चरण 4', 'પગલું 4'],
        'Step 4: Journey date cannot be in the past.': ['चरण 4: यात्रा की तिथि पिछले दिनों की नहीं हो सकती।', 'પગલું 4: મુસાફરીની તારીખ ભૂતકાળની ન હોઈ શકે.'],
        'Ticket Reserved Successfully': ['टिकट सफलतापूर्वक आरक्षित हुआ', 'ટિકિટ સફળતાપૂર્વક બુક થઈ ગઈ'],
        'Saved to Your Personal History': ['आपके व्यक्तिगत इतिहास में सहेजा गया', 'તમારા ખાનગી ઇતિહાસમાં સાચવ્યું'],
        'Passenger:': ['यात्री:', 'મુસાફર:'],
        'Mobile:': ['मोबाइल:', 'મોબાઇલ:'],
        'Train:': ['ट्रेन:', 'ટ્રેન:'],
        'Date:': ['तिथि:', 'તારીખ:'],
        'Class & Quota:': ['श्रेणी और कोटा:', 'શ્રેણી અને ક્વોટા:'],
        'Train Class:': ['ट्रेन श्रेणी:', 'ટ્રેન શ્રેણી:'],
        'Total Fare Paid:': ['कुल भुगतान किराया:', 'કુલ ચૂકવેલ ભાડું:'],
        'View My Booked Tickets →': ['मेरे बुक किए गए टिकट देखें →', 'મારી બુક કરેલ ટિકિટો જુઓ →'],
        'Open My Bookings ➔': ['मेरी बुकिंग खोलें ➔', 'મારી બુકિંગ્સ ખોલો ➔'],
        'Book New Ticket': ['नया टिकट बुक करें', 'નવી ટિકિટ બુક કરો'],
        '+ Book New Ticket': ['+ नया टिकट बुक करें', '+ નવી ટિકિટ બુક કરો'],
        '* All fields mandatory': ['* सभी फ़ील्ड अनिवार्य हैं', '* બધી વિગતો ફરજિયાત છે'],

        // Railway Records & 5 Divisions
        'Indian Railways Online Reservation Records & Master Travel Dataset': ['भारतीय रेलवे ऑनलाइन आरक्षण रिकॉर्ड्स और मास्टर यात्रा डेटासेट', 'ભારતીય રેલવે ઓનલાઈન રિઝર્વેશન રેકોર્ડ્સ અને માસ્ટર ડેટાસેટ'],
        'Total System Reservations:': ['कुल सिस्टम आरक्षण:', 'કુલ સિસ્ટમ બુકિંગ્સ:'],
        'Total System Revenue:': ['कुल सिस्टम राजस्व:', 'કુલ સિસ્ટમ આવક:'],
        'Station Master Administrative Control Panel (Admin Mode)': ['स्टेशन मास्टर प्रशासनिक नियंत्रण पैनल (एडमिन मोड)', 'સ્ટેશન માસ્ટર વહીવટી નિયંત્રણ પેનલ (એડમિન મોડ)'],
        'Select Railway Division:': ['रेलवे मंडल चुनें:', 'રેલવે ડિવિઝન પસંદ કરો:'],
        'All Divisions (5 Systems)': ['सभी मंडल (5 प्रणालियाँ)', 'બધા ડિવિઝન (5 સિસ્ટમ્સ)'],
        'Division Station Master:': ['मंडल स्टेशन मास्टर:', 'ડિવિઝન સ્ટેશન માસ્ટર:'],
        'Click any division to filter live reservations': ['लाइव आरक्षण फ़िल्टर करने के लिए कोई भी मंडल चुनें', 'લાઇવ બુકિંગ્સ ફિલ્ટર કરવા કોઈપણ ડિવિઝન પસંદ કરો'],
        'Filter by User Account:': ['उपयोगकर्ता खाते के अनुसार फ़िल्टर करें:', 'વપરાશકર્તા ખાતા મુજબ ફિલ્ટર કરો:'],
        'All Users': ['सभी उपयोगकर्ता', 'બધા વપરાશકર્તાઓ'],
        'Search PNR, Passenger, Train...': ['PNR, यात्री या ट्रेन खोजें...', 'PNR, મુસાફર અથવા ટ્રેન શોધો...'],
        'All Classes': ['सभी श्रेणियाँ', 'બધી શ્રેણીઓ'],
        'All Travel Classes': ['सभी यात्रा श्रेणियाँ', 'બધી મુસાફરી શ્રેણીઓ'],
        '1A (First AC)': ['1A (प्रथम एसी)', '1A (પ્રથમ AC)'],
        '2A (Second AC)': ['2A (द्वितीय एसी)', '2A (દ્વિતીય AC)'],
        '3A (Third AC)': ['3A (तृतीय एसी)', '3A (તૃતીય AC)'],
        'SL (Sleeper)': ['SL (स्लीपर)', 'SL (સ્લીપર)'],
        'CC (Chair Car)': ['CC (चेयर कार)', 'CC (ચેર કાર)'],
        'EC (Executive CC)': ['EC (एग्जीक्यूटिव CC)', 'EC (એક્ઝિક્યુટિવ CC)'],
        'Show:': ['दिखाएँ:', 'બતાવો:'],
        '10 entries': ['10 प्रविष्टियाँ', '10 એન્ટ્રીઓ'],
        '15 entries': ['15 प्रविष्टियाँ', '15 એન્ટ્રીઓ'],
        '25 entries': ['25 प्रविष्टियाँ', '25 એન્ટ્રીઓ'],
        '50 entries': ['50 प्रविष्टियाँ', '50 એન્ટ્રીઓ'],
        'PNR': ['PNR', 'PNR'],
        'Passenger Name': ['यात्री का नाम', 'મુસાફરનું નામ'],
        'Division': ['मंडल', 'ડિવિઝન'],
        'Train & Route': ['ट्रेन और रूट', 'ટ્રેન અને રૂટ'],
        'Class': ['श्रेणी', 'શ્રેણી'],
        'Quota': ['कोटा', 'ક્વોટા'],
        'Date': ['तिथि', 'તારીખ'],
        'Coach/Seat': ['कोच/सीट', 'કોચ/સીટ'],
        'Fare': ['किराया', 'ભાડું'],
        'Status': ['स्थिति', 'સ્થિતિ'],
        'Actions': ['कार्रवाइयाँ', 'ક્રિયાઓ'],
        'Showing': ['दिखा रहे हैं', 'બતાવી રહ્યા છીએ'],
        'to': ['से', 'થી'],
        'of': ['में से', 'માંથી'],
        'results (Page': ['परिणाम (पृष्ठ', 'પરિણામો (પેજ'],
        'per page': ['प्रति पृष्ठ', 'દરેક પેજ પર'],
        '« Previous': ['« पिछला', '« પાછલું'],
        'Next »': ['अगला »', 'આગલું »'],
        'Close': ['बंद करें', 'બંધ કરો'],
        'Edit in Portal': ['पोर्टल में संपादित करें', 'પોર્ટલમાં સુધારો'],
        'Open Full Portal View →': ['पूर्ण पोर्टल दृश्य खोलें →', 'પૂર્ણ પોર્ટલ વ્યૂ ખોલો →'],
        'Open in phpMyAdmin': ['phpMyAdmin में खोलें', 'phpMyAdmin માં ખોલો'],
        'Open Admin Panel (Laravel Hub) ↗': ['एडमिन पैनल खोलें (लारवेल हब) ↗', 'એડમિન પેનલ ખોલો (લારાવેલ હબ) ↗'],
        'Login Required to View Railway Records': ['रेलवे रिकॉर्ड देखने के लिए लॉगिन आवश्यक है', 'રેલવે રેકોર્ડ્સ જોવા લૉગિન જરૂરી છે'],
        'You haven\'t filled any reservation forms yet': ['आपने अभी तक कोई आरक्षण फॉर्म नहीं भरा है', 'તમે હજુ સુધી કોઈ રિઝર્વેશન ફોર્મ ભર્યું નથી'],
        '+ Book Your First Ticket': ['+ अपना पहला टिकट बुक करें', '+ તમારી પ્રથમ ટિકિટ બુક કરો'],
        'Read-Only Mode:': ['केवल-पठनीय मोड:', 'માત્ર વાંચવા માટે:'],
        'This ticket is displayed in non-editable railway portal format. Click "Edit in Portal" to modify details.': ['यह टिकट केवल-पठनीय प्रारूप में दिखाया गया है। बदलाव करने के लिए "पोर्टल में संपादित करें" पर क्लिक करें।', 'આ ટિકિટ માત્ર વાંચવા માટેના સ્વરૂપમાં બતાવવામાં આવી છે. સુધારા કરવા "પોર્ટલમાં સુધારો" પર ક્લિક કરો.'],
        'Master Access:': ['मास्टर एक्सेस:', 'માસ્ટર એક્સેસ:'],
        'Station Master': ['स्टेशन मास्टर', 'સ્ટેશન માસ્ટર'],
        'Station Master (Admin)': ['स्टेशन मास्टर (एडमिन)', 'સ્ટેશન માસ્ટર (એડમિન)'],
        'Only an authenticated': ['केवल प्रमाणित', 'માત્ર પ્રમાણિત'],
        'can access the Laravel Hub Admin Panel.': ['लारवेल हब एडमिन पैनल का उपयोग कर सकते हैं।', 'લારાવેલ હબ એડમિન પેનલનો ઉપયોગ કરી શકે છે.'],
        'Fully operational directly on Vercel with zero local server requirements. Connected with a': ['सीधे ऑनलाइन व लोकल पर पूरी तरह सक्रिय। इससे जुड़ा है:', 'સીધા ઓનલાઇન અને લોકલ પર સંપૂર્ણ કાર્યરત. આની સાથે જોડાયેલ:'],
        'shared with': ['के साथ साझा:', 'સાથે શેર કરેલ:'],
        '+ standalone Vercel cloud hub.': ['+ स्टैंडअलोन क्लाउड हब।', '+ સ્ટેન્ડઅલોન ક્લાઉડ હબ.'],
        'Web App': ['वेब ऐप', 'વેબ એપ'],
        'JS Calc': ['JS कैल्कुलेटर', 'JS કેલ્ક'],
        'Records': ['रिकॉर्ड्स', 'રેકોર્ડ્સ'],
        'Logic': ['तर्क', 'તર્ક'],
        'Loop': ['लूप', 'લૂપ'],
        'Patterns': ['पैटर्न', 'પેટર્ન'],
        'Array': ['ऐरे', 'એરે'],
        'String': ['स्ट्रिंग', 'સ્ટ્રિંગ'],
        'If-Else': ['इफ-एल्स', 'ઇફ-એલ્સ'],
        'Clock': ['घड़ी', 'ઘડિયાળ'],
        'Form': ['फॉर्म', 'ફોર્મ'],
        'Functions': ['फ़ंक्शंस', 'ફંક્શન્સ'],
        'Auth': ['प्रमाणीकरण', 'પ્રમાણીકરણ'],
        'Portal': ['पोर्टल', 'પોર્ટલ'],
        'Station Master (Admin)': ['स्टेशन मास्टर (एडमिन)', 'સ્ટેશન માસ્ટર (એડમિન)'],
        'Switch to Admin Panel': ['एडमिन पैनल पर स्विच करें', 'એડમિન પેનલ પર જાઓ'],
        'Viva Account Switcher:': ['वाइवा खाता स्विचर:', 'વાઇવા એકાઉન્ટ સ્વિચર:'],
        'Switch profiles to verify user privacy & minimum 100 entries:': ['उपयोगकर्ता गोपनीयता और न्यूनतम 100 प्रविष्टियाँ जांचने के लिए प्रोफ़ाइल बदलें:', 'વપરાશકર્તા ગોપનીયતા અને ઓછામાં ઓછી 100 એન્ટ્રીઓ ચકાસવા પ્રોફાઇલ બદલો:'],
        'Sign in as a student (or register a new account) on Home to view your bookings, or authenticate as Station Master for Admin Panel access.': ['अपनी बुकिंग देखने के लिए छात्र के रूप में लॉगिन करें, या एडमिन पैनल के लिए स्टेशन मास्टर के रूप में सत्यापित करें।', 'તમારી બુકિંગ્સ જોવા વિદ્યાર્થી તરીકે લૉગિન કરો, અથવા એડમિન પેનલ માટે સ્ટેશન માસ્ટર તરીકે લૉગિન કરો.'],
        'Sign Up': ['साइन अप', 'સાઇન અપ'],
        'Station Master Login': ['स्टेशन मास्टर लॉगिन', 'સ્ટેશન માસ્ટર લૉગિન'],
        'Sync Now': ['सिंक करें', 'સિંક કરો'],
        'Unified DB Live': ['यूनिफाइड DB लाइव', 'યુનિફાઇડ DB લાઇવ'],
        'Unified Cloud Database Live': ['यूनिफाइड क्लाउड डेटाबेस लाइव', 'યુનિફાઇડ ક્લાઉડ ડેટાબેઝ લાઇવ'],
        'Local Cache': ['लोकल कैश', 'લોકલ કેશ'],
        'Personal Railway Dashboard:': ['व्यक्तिगत रेलवे डैशबोर्ड:', 'વ્યક્તિગત રેલવે ડેશબોર્ડ:'],
        'Showing only your personal reservations': ['केवल आपके व्यक्तिगत आरक्षण दिखाए जा रहे हैं', 'ફક્ત તમારા ખાનગી રિઝર્વેશન બતાવવામાં આવે છે'],
        'Enrollment:': ['नामांकन:', 'એનરોલમેન્ટ:'],
        'Account:': ['खाता:', 'ખાતું:'],
        'Reset Filters': ['फ़िल्टर रीसेट करें', 'ફિલ્ટર રીસેટ કરો'],
        'Showing reservations across all 5 Indian Railways Divisions': ['सभी 5 भारतीय रेलवे मंडलों में आरक्षण दिखा रहे हैं', 'તમામ 5 ભારતીય રેલવે ડિવિઝનમાં રિઝર્વેશન બતાવી રહ્યા છીએ'],
        'Showing all 525 seeded ticket reservations across all 5 divisions': ['सभी 5 मंडलों में सभी 525 सीडेड टिकट आरक्षण दिखा रहे हैं', 'બધા 5 ડિવિઝનમાં તમામ 525 સીડેડ ટિકિટ રિઝર્વેશન બતાવી રહ્યા છીએ'],

        // 5 Railway Divisions Names & Zones
        'WR-ADI • Western Railway': ['WR-ADI • पश्चिम रेलवे', 'WR-ADI • પશ્ચિમ રેલવે'],
        'NR-NDLS • Northern Railway': ['NR-NDLS • उत्तर रेलवे', 'NR-NDLS • ઉત્તર રેલવે'],
        'CR-CSMT • Central Railway': ['CR-CSMT • मध्य रेलवे', 'CR-CSMT • મધ્ય રેલવે'],
        'SR-MAS • Southern Railway': ['SR-MAS • दक्षिण रेलवे', 'SR-MAS • દક્ષિણ રેલવે'],
        'ER-HWH • Eastern Railway': ['ER-HWH • पूर्व रेलवे', 'ER-HWH • પૂર્વ રેલવે'],
        'Ahmedabad Division': ['अहमदाबाद मंडल', 'અમદાવાદ ડિવિઝન'],
        'Ahmedabad': ['अहमदाबाद', 'અમદાવાદ'],
        'New Delhi': ['नई दिल्ली', 'નવી દિલ્હી'],
        'Mumbai CSMT': ['मुंबई CSMT', 'મુંબઈ CSMT'],
        'Chennai Central': ['चेन्नई सेंट्रल', 'ચેન્નઈ સેન્ટ્રલ'],
        'Howrah': ['हावड़ा', 'હાવડા'],
        'Across 5 Divisions': ['सभी 5 मंडलों में', 'તમામ 5 ડિવિઝનમાં'],
        'Min 100 Entries/User Satisfied ✔': ['प्रति उपयोगकर्ता न्यूनतम 100 प्रविष्टियाँ पूर्ण ✔', 'દરેક વપરાશકર્તા માટે 100+ એન્ટ્રીઓ પૂર્ણ ✔'],
        'Switch to Vaibhav': ['वैभव पर स्विच करें', 'વૈભવ પર સ્વિચ કરો'],
        'Open Admin Panel (Laravel Hub)': ['एडमिन पैनल खोलें (लारवेल हब)', 'એડમિન પેનલ ખોલો (લારાવેલ હબ)'],
        'Delhi Division': ['दिल्ली मंडल', 'દિલ્હી ડિવિઝન'],
        'Mumbai Division': ['मुंबई मंडल', 'મુંબઈ ડિવિઝન'],
        'Chennai Division': ['चेन्नई मंडल', 'ચેન્નઈ ડિવિઝન'],
        'Howrah Division': ['हावड़ा मंडल', 'હાવડા ડિવિઝન'],
        'Western Railway': ['पश्चिम रेलवे', 'પશ્ચિમ રેલવે'],
        'Northern Railway': ['उत्तर रेलवे', 'ઉત્તર રેલવે'],
        'Central Railway': ['मध्य रेलवे', 'મધ્ય રેલવે'],
        'Southern Railway': ['दक्षिण रेलवे', 'દક્ષિણ રેલવે'],
        'Eastern Railway': ['पूर्व रेलवे', 'પૂર્વ રેલવે'],
        'Multi-System Railway Divisions (Requirement 6)': ['मल्टी-सिस्टम रेलवे मंडल (आवश्यकता 6)', 'મલ્ટી-સિસ્ટમ રેલવે ડિવિઝન (જરૂરિયાત 6)'],

        // Laravel Hub & Modals & phpMyAdmin
        'Sign In to Portal': ['पोर्टल में साइन इन करें', 'પોર્ટલમાં સાઇન ઇન કરો'],
        'Register New Student (Sign Up)': ['नया छात्र पंजीकरण (साइन अप)', 'નવો વિદ્યાર્થી નોંધણી (સાઇન અપ)'],
        'Sign Up / Register': ['साइन अप / पंजीकरण', 'સાઇન અપ / નોંધણી'],
        'Station Master Authentication Required': ['स्टेशन मास्टर प्रमाणीकरण आवश्यक', 'સ્ટેશન માસ્ટર પ્રમાણીકરણ જરૂરી'],
        'Unlock Admin Panel': ['एडमिन पैनल अनलॉक करें', 'એડમિન પેનલ અનલૉક કરો'],
        'Authentication Required:': ['प्रमाणीकरण आवश्यक:', 'પ્રમાણીકરણ જરૂરી:'],
        'Restricted Area:': ['प्रतिबंधित क्षेत्र:', 'પ્રતિબંધિત વિસ્તાર:'],
        'Admin Username or Enrollment:': ['एडमिन यूज़रनेम या एनरोलमेंट:', 'એડમિન યુઝરનેમ અથવા એનરોલમેન્ટ:'],
        'Admin Username or ID:': ['एडमिन यूज़रनेम या आईडी:', 'એડમિન યુઝરનેમ અથવા ID:'],
        'Admin Password:': ['एडमिन पासवर्ड:', 'એડમિન પાસવર્ડ:'],
        'Sign In as Station Master': ['स्टेशन मास्टर के रूप में साइन इन करें', 'સ્ટેશન માસ્ટર તરીકે સાઇન ઇન કરો'],
        'Return to College Portal': ['कॉलेज पोर्टल पर लौटें', 'કૉલેજ પોર્ટલ પર પાછા જાઓ'],
        'Indian Railways Multi-Division Portal (Laravel Hub)': ['भारतीय रेलवे मल्टी-डिवीजन पोर्टल (लारवेल हब)', 'ભારતીય રેલવે મલ્ટી-ડિવિઝન પોર્ટલ (લારાવેલ હબ)'],
        'Indian Railways Multi-Division Administrative Portal': ['भारतीय रेलवे मल्टी-डिवीजन प्रशासनिक पोर्टल', 'ભારતીય રેલવે મલ્ટી-ડિવિઝન વહીવટી પોર્ટલ'],
        'College Portal': ['कॉलेज पोर्टल', 'કૉલેજ પોર્ટલ'],
        'Inspect Tables in phpMyAdmin': ['phpMyAdmin में टेबल देखें', 'phpMyAdmin માં ટેબલ્સ જુઓ'],
        'Manage in phpMyAdmin': ['phpMyAdmin में प्रबंधित करें', 'phpMyAdmin માં મેનેજ કરો'],
        'Total Primary Users': ['कुल प्राथमिक उपयोगकर्ता', 'કુલ મુખ્ય વપરાશકર્તાઓ'],
        'Railway Systems (Divisions)': ['रेलवे प्रणालियाँ (मंडल)', 'રેલવે સિસ્ટમ્સ (ડિવિઝન)'],
        'Total Database Bookings': ['कुल डेटाबेस बुकिंग्स', 'કુલ ડેટાબેઝ બુકિંગ્સ'],
        'Total System Revenue': ['कुल सिस्टम राजस्व', 'કુલ સિસ્ટમ આવક'],
        '5 Accounts': ['5 खाते', '5 ખાતાઓ'],
        '5 Divisions': ['5 मंडल', '5 ડિવિઝન'],
        '525 Entries': ['525 प्रविष्टियाँ', '525 એન્ટ્રીઓ'],
        '✔ 3 Members + 1 Admin + 1 Passenger': ['✔ 3 सदस्य + 1 एडमिन + 1 यात्री', '✔ 3 સભ્યો + 1 એડમિન + 1 મુસાફર'],
        '✔ Dedicated Station Master per System': ['✔ प्रत्येक प्रणाली के लिए समर्पित स्टेशन मास्टर', '✔ દરેક સિસ્ટમ માટે અલગ સ્ટેશન માસ્ટર'],
        '✔ 105 Per User (Req 3 Satisfied)': ['✔ प्रति उपयोगकर्ता 105 (Req 3 पूर्ण)', '✔ વપરાશકર્તા દીઠ 105 (Req 3 પૂર્ણ)'],
        'Practical 5 Evaluation Requirements Compliance Matrix': ['प्रैक्टिकल मूल्यांकन आवश्यकता अनुपालन मैट्रिक्स', 'પ્રેક્ટિકલ મૂલ્યાંકન આવશ્યકતા મેટ્રિક્સ'],
        'All 6 Criteria 100% Satisfied': ['सभी 6 मानदंड 100% पूर्ण', 'બધા 6 માપદંડ 100% પૂર્ણ'],
        '1. Complete Project in Laravel': ['1. लारवेल में संपूर्ण प्रोजेक्ट', '1. લારાવેલમાં સંપૂર્ણ પ્રોજેક્ટ'],
        '2. Total 5 Users (3 Members + 1 Admin + 1 Pax)': ['2. कुल 5 उपयोगकर्ता (3 सदस्य + 1 एडमिन + 1 यात्री)', '2. કુલ 5 વપરાશકર્તાઓ (3 સભ્યો + 1 એડમિન + 1 મુસાફર)'],
        '3. Minimum 100 Entries Per User Account': ['3. प्रत्येक खाते में न्यूनतम 100 प्रविष्टियाँ', '3. દરેક ખાતામાં ઓછામાં ઓછી 100 એન્ટ્રીઓ'],
        '4. Laravel Eloquent Pagination Concept': ['4. लारवेल एलोक्यूएंट पेजिनेशन अवधारणा', '4. લારાવેલ એલોક્વન્ટ પેજિનેશન ખ્યાલ'],
        '5. Specific Admin Name: Station Master': ['5. विशिष्ट एडमिन नाम: स्टेशन मास्टर', '5. ચોક્કસ એડમિન નામ: સ્ટેશન માસ્ટર'],
        '6. More Than One System (5 Divisions + 5 Admins)': ['6. एक से अधिक प्रणाली (5 मंडल + 5 एडमिन)', '6. એક કરતાં વધુ સિસ્ટમ (5 ડિવિઝન + 5 એડમિન)'],
        'Academic Practicals Suite (1 to 12) Architecture': ['शैक्षणिक प्रैक्टिकल्स सूट (1 से 12) आर्किटेक्चर', 'શૈક્ષણિક પ્રેક્ટિકલ્સ સૂટ (1 થી 12) આર્કિટેક્ચર'],
        'Full MCA Curriculum Implemented': ['संपूर्ण MCA पाठ्यक्रम लागू', 'સંપૂર્ણ MCA અભ્યાસક્રમ અમલીકૃત'],
        'User Accounts (Requirements 2 & 3)': ['उपयोगकर्ता खाते (आवश्यकताएँ 2 व 3)', 'વપરાશકર્તા ખાતાઓ (જરૂરિયાતો 2 અને 3)'],
        'Master Railway Reservations (Laravel Paginated Dataset)': ['मास्टर रेलवे आरक्षण (लारवेल पेजिनेटेड डेटासेट)', 'માસ્ટર રેલવે રિઝર્વેશન (લારાવેલ પેજિનેટેડ ડેટાસેટ)'],
        'Per Page (Laravel Default):': ['प्रति पृष्ठ (लारवेल डिफ़ॉल्ट):', 'દરેક પેજ પર (લારાવેલ ડિફોલ્ટ):'],
        'Connecting Unified DB...': ['यूनिफाइड DB से जुड़ रहे हैं...', 'યુનિફાઇડ DB સાથે જોડાઈ રહ્યા છીએ...'],
        'Unified Database System': ['यूनिफाइड डेटाबेस सिस्टम', 'યુનિફાઇડ ડેટાબેઝ સિસ્ટમ'],
        'Unified Database:': ['यूनिफाइड डेटाबेस:', 'યુનિફાઇડ ડેટાબેઝ:'],
        'Group 10 GMCA Database Architecture': ['ग्रुप 10 GMCA डेटाबेस आर्किटेक्चर', 'ગ્રુપ 10 GMCA ડેટાબેઝ આર્કિટેક્ચર'],

        // phpMyAdmin Chrome
        'Browse': ['ब्राउज़ करें', 'બ્રાઉઝ કરો'],
        'Structure': ['संरचना', 'માળખું'],
        'SQL': ['SQL', 'SQL'],
        'Search': ['खोजें', 'શોધો'],
        'Insert': ['डालें', 'ઉમેરો'],
        'Export': ['निर्यात करें', 'એક્સપોર્ટ કરો'],
        'Operations': ['संचालन', 'કામગીરી'],
        'Table': ['तालिका', 'ટેબલ'],
        'Rows': ['पंक्तियाँ', 'પંક્તિઓ'],
        'Size': ['आकार', 'કદ'],
        'Action': ['कार्य', 'ક્રિયા'],
        'Go': ['चलाएँ', 'ચલાવો'],
        'Clear': ['साफ़ करें', 'સાફ કરો'],
        'Filter tables...': ['टेबल फ़िल्टर करें...', 'ટેબલ્સ ફિલ્ટર કરો...'],
        'Search this table...': ['इस टेबल में खोजें...', 'આ ટેબલમાં શોધો...'],
        'Create table': ['टेबल बनाएँ', 'ટેબલ બનાવો'],
        'Insert Row': ['पंक्ति जोड़ें', 'પંક્તિ ઉમેરો'],
        'Reset Seed Data': ['सीड डेटा रीसेट करें', 'સીડ ડેટા રીસેટ કરો'],
        'Reset All Seed Tables': ['सभी सीड टेबल रीसेट करें', 'બધા સીડ ટેબલ્સ રીસેટ કરો'],
        'Export SQL Dump': ['SQL डंप निर्यात करें', 'SQL ડમ્પ એક્સપોર્ટ કરો'],
        'SQL Dump': ['SQL डंप', 'SQL ડમ્પ'],
        'Truncate Table (Empty)': ['टेबल खाली करें', 'ટેબલ ખાલી કરો'],
        'Check all': ['सभी चुनें', 'બધા પસંદ કરો'],
        'With selected:': ['चयनित के साथ:', 'પસંદ કરેલ સાથે:'],
        'Database server:': ['डेटाबेस सर्वर:', 'ડેટાબેઝ સર્વર:'],
        'Web server:': ['वेब सर्वर:', 'વેબ સર્વર:'],
        'Database:': ['डेटाबेस:', 'ડેટાબેઝ:'],
        'Server:': ['सर्वर:', 'સર્વર:'],
        'Return to Portal': ['पोर्टल पर लौटें', 'પોર્ટલ પર પાછા જાઓ'],
        'MyAdmin': ['MyAdmin', 'MyAdmin'],

        // Members & About Us Full Details
        'Ridham Bambhaniya': ['रिधम बंभानिया', 'રિધમ બંભાણિયા'],
        'Riya Thakkar': ['रिया ठक्कर', 'રિયા ઠક્કર'],
        'Vaibhav Senjaliya': ['वैभव सेनजलिया', 'વૈભવ સેંજલિયા'],
        'Group 10 Team Members & Academic Roles': ['ग्रुप 10 टीम के सदस्य और शैक्षणिक भूमिकाएँ', 'ગ્રુપ 10 ટીમના સભ્યો અને શૈક્ષણિક ભૂમિકાઓ'],
        'MCA 2025–2026': ['MCA 2025–2026', 'MCA 2025–2026'],
        'We are Master of Computer Applications (MCA) Semester 1 candidates at': ['हम मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) सेमेस्टर 1 के छात्र हैं, संस्थान:', 'અમે માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) સેમેસ્ટર 1 ના વિદ્યાર્થીઓ છીએ, સંસ્થા:'],
        '. This project consolidates all syllabus practicals (HTML, CSS, JavaScript, AngularJS, PHP, and MySQL) under a single responsive architecture.': ['. यह प्रोजेक्ट सभी पाठ्यक्रम प्रैक्टिकल्स (HTML, CSS, JavaScript, AngularJS, PHP और MySQL) को एक एकीकृत उत्तरदायी संरचना में जोड़ता है।', '. આ પ્રોજેક્ટ તમામ અભ્યાસક્રમ પ્રેક્ટિકલ્સ (HTML, CSS, JavaScript, AngularJS, PHP અને MySQL) ને એક રિસ્પોન્સિવ આર્કિટેક્ચરમાં એકત્ર કરે છે.'],
        'Team Lead / Layout Architect': ['टीम लीड / लेआउट आर्किटेक्ट', 'ટીમ લીડ / લેઆઉટ આર્કિટેક્ટ'],
        'Frontend & Logic Developer': ['फ्रंटएंड और लॉजिक डेवलपर', 'ફ્રન્ટએન્ડ અને લોજિક ડેવલપર'],
        'Full Stack & System Integrator': ['फुल स्टैक और सिस्टम इंटीग्रेटर', 'ફુલ સ્ટેક અને સિસ્ટમ ઇન્ટિગ્રેટર'],
        'Developer': ['डेवलपर', 'ડેવલપર'],
        'Developer & Integrator': ['डेवलपर और इंटीग्रेटर', 'ડેવલપર અને ઇન્ટિગ્રેટર'],
        'Practical 1 (HTML table structure), Practical 2 (Tricolor styling), Core CSS layout design.': ['प्रैक्टिकल 1 (HTML टेबल संरचना), प्रैक्टिकल 2 (तिरंगा स्टाइलिंग), कोर CSS लेआउट डिज़ाइन।', 'પ્રેક્ટિકલ 1 (HTML ટેબલ માળખું), પ્રેક્ટિકલ 2 (તિરંગા સ્ટાઇલિંગ), કોર CSS લેઆઉટ ડિઝાઇન.'],
        'Practical 3 (Railway booking portal, fare calculator, validation), localStorage persistence.': ['प्रैक्टिकल 3 (रेलवे बुकिंग पोर्टल, किराया कैलकुलेटर, सत्यापन), लोकल स्टोरेज डेटा सहेजना।', 'પ્રેક્ટિકલ 3 (રેલવે બુકિંગ પોર્ટલ, ભાડા કેલ્ક્યુલેટર, ચકાસણી), લોકલ સ્ટોરેજ પર્સિસ્ટન્સ.'],
        'Practical 4 (Calculator), PHP Practicals 9-12 runner engine & AngularJS SPA architecture.': ['प्रैक्टिकल 4 (कैलकुलेटर), PHP प्रैक्टिकल्स 9-12 रनर इंजन और AngularJS SPA आर्किटेक्चर।', 'પ્રેક્ટિકલ 4 (કેલ્ક્યુલેટર), PHP પ્રેક્ટિકલ્સ 9-12 રનર એન્જિન અને AngularJS SPA આર્કિટેક્ચર.'],
        'MCA Semester 1 candidate at GMCA specializing in modern web design, responsive layouts, and Indian tricolor UI aesthetics.': ['GMCA में MCA सेमेस्टर 1 के छात्र, आधुनिक वेब डिज़ाइन, रिस्पॉन्सिव लेआउट और भारतीय तिरंगा UI डिज़ाइन में विशेषज्ञ।', 'GMCA ખાતે MCA સેમેસ્ટર 1 ના વિદ્યાર્થી, આધુનિક વેબ ડિઝાઇન, રિસ્પોન્સિવ લેઆઉટ અને ભારતીય તિરંગા UI માં નિષ્ણાત.'],
        'MCA Semester 1 candidate at GMCA passionate about frontend interaction, form validations, and user-centric web applications.': ['GMCA में MCA सेमेस्टर 1 की छात्रा, फ्रंटएंड इंटरैक्शन, फॉर्म सत्यापन और उपयोगकर्ता-केंद्रित वेब ऐप्स में विशेषज्ञ।', 'GMCA ખાતે MCA સેમેસ્ટર 1 ની વિદ્યાર્થિની, ફ્રન્ટએન્ડ ઇન્ટરેક્શન, ફોર્મ ચકાસણી અને યુઝર-સેન્ટ્રિક વેબ એપ્સમાં કુશળ.'],
        'MCA Semester 1 candidate at GMCA focused on full stack development, relational databases, PHP, and AngularJS SPA engineering.': ['GMCA में MCA सेमेस्टर 1 के छात्र, फुल स्टैक डेवलपमेंट, रिलेशनल डेटाबेस, PHP और AngularJS SPA में विशेषज्ञ।', 'GMCA ખાતે MCA સેમેસ્ટર 1 ના વિદ્યાર્થી, ફુલ સ્ટેક ડેવલપમેન્ટ, રિલેશનલ ડેટાબેઝ, PHP અને AngularJS SPA માં નિષ્ણાત.'],
        'Responsibilities:': ['ज़िम्मेदारियाँ:', 'જવાબદારીઓ:'],
        'Full Profile →': ['पूर्ण प्रोफ़ाइल →', 'સંપૂર્ણ પ્રોફાઇલ →'],
        'Enrollment No:': ['नामांकन संख्या:', 'એનરોલમેન્ટ નંબર:'],
        'College:': ['कॉलेज:', 'કૉલેજ:'],
        'Government MCA College, Maninagar (K.K. Shastri Campus)': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर (के. के. शास्त्री परिसर)', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર (કે. કે. શાસ્ત્રી કેમ્પસ)'],
        'Program:': ['कार्यक्रम:', 'અભ્યાસક્રમ:'],
        'Master of Computer Applications (MCA) — Semester 1': ['मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — सेमेस्टर 1', 'માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — સેમેસ્ટર 1'],
        'Bio:': ['परिचय:', 'પરિચય:'],
        '← All Members': ['← सभी सदस्य', '← બધા સભ્યો'],
        '🚆 Railway Booking Portal →': ['🚆 रेलवे बुकिंग पोर्टल →', '🚆 રેલવે બુકિંગ પોર્ટલ →'],

        // Practical 1 Page (Embedded iframe & SPA wrapper)
        'Embedded Practical 1 Preview': ['एम्बेडेड प्रैक्टिकल 1 पूर्वावलोकन', 'એમ્બેડેડ પ્રેક્ટિકલ 1 પૂર્વાવલોકન'],
        'Open Standalone in New Tab ↗': ['नए टैब में अलग से खोलें ↗', 'નવા ટેબમાં અલગથી ખોલો ↗'],
        'Student IDs: 26GMCA61 | 26GMCA33 | 26GMCA52': ['छात्र आईडी: 26GMCA61 | 26GMCA33 | 26GMCA52', 'વિદ્યાર્થી ID: 26GMCA61 | 26GMCA33 | 26GMCA52'],
        'Student ID: 26GMCA61': ['छात्र आईडी: 26GMCA61', 'વિદ્યાર્થી ID: 26GMCA61'],
        'Latest News:': ['ताज़ा समाचार:', 'તાજા સમાચાર:'],
        'New Admissions 2026': ['नए प्रवेश 2026', 'નવા પ્રવેશ 2026'],
        'Annual Cultural Event from': ['वार्षिक सांस्कृतिक कार्यक्रम:', 'વાર્ષિક સાંસ્કૃતિક કાર્યક્રમ:'],
        '30 Sept to 5 Oct 2026': ['30 सितंबर से 5 अक्टूबर 2026', '30 સપ્ટેમ્બર થી 5 ઓક્ટોબર 2026'],
        'Seminar on AI -': ['AI पर सेमिनार -', 'AI પર સેમિનાર -'],
        '15th Oct': ['15 अक्टूबर', '15 ઓક્ટોબર'],
        'About Our Institute': ['हमारे संस्थान के बारे में', 'અમારી સંસ્થા વિશે'],
        'At Government MCA College, Maninagar, we provide high-quality education in the field of Computer Applications. Our experienced faculties, and Principal Dr. Chetan B. Bhatt, are dedicated to imparting practical and theoretical knowledge.': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर में हम कंप्यूटर एप्लीकेशन्स के क्षेत्र में उच्च गुणवत्ता वाली शिक्षा प्रदान करते हैं। हमारे अनुभवी संकाय और प्राचार्य डॉ. चेतन बी. भट्ट व्यावहारिक एवं सैद्धांतिक ज्ञान प्रदान करने के लिए समर्पित हैं।', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર ખાતે અમે કમ્પ્યુટર એપ્લિકેશન્સ ક્ષેત્રે ઉચ્ચ ગુણવત્તાનું શિક્ષણ પ્રદાન કરીએ છીએ. અમારા અનુભવી પ્રાધ્યાપકો અને આચાર્ય ડૉ. ચેતન બી. ભટ્ટ પ્રાયોગિક અને સૈદ્ધાંતિક જ્ઞાન આપવા સમર્પિત છે.'],
        'Our Mission': ['हमारा मिशन', 'અમારું મિશન'],
        'We aim to produce skilled professionals who excel in their respective fields. With state-of-the-art infrastructure and innovative teaching methods, we strive for academic excellence.': ['हमारा लक्ष्य ऐसे कुशल पेशेवर तैयार करना है जो अपने क्षेत्र में उत्कृष्ट प्रदर्शन करें। आधुनिक बुनियादी ढांचे और नवीन शिक्षण विधियों के साथ हम शैक्षणिक उत्कृष्टता के लिए प्रयासरत हैं।', 'અમારો ઉદ્દેશ્ય એવા કુશળ વ્યાવસાયિકો તૈયાર કરવાનો છે જેઓ પોતાના ક્ષેત્રમાં શ્રેષ્ઠ પ્રદર્શન કરે. અદ્યતન સુવિધાઓ અને નવીન શિક્ષણ પદ્ધતિઓ સાથે અમે શૈક્ષણિક શ્રેષ્ઠતા માટે પ્રયત્નશીલ છીએ.'],
        'To equip our students with good knowledge, skills and attitude to solve real-life problems in the domain of computer application.': ['छात्रों को कंप्यूटर अनुप्रयोग के क्षेत्र में वास्तविक समस्याओं को हल करने हेतु ज्ञान, कौशल और दृष्टिकोण से सशक्त बनाना।', 'વિદ્યાર્થીઓને કમ્પ્યુટર એપ્લિકેશન ક્ષેત્રે વાસ્તવિક સમસ્યાઓ ઉકેલવા જ્ઞાન, કૌશલ્ય અને અભિગમથી સજ્જ કરવા.'],
        'To establish industry-acadamia interaction to facilitate the students to work proficiently in the industrial environment.': ['छात्रों को औद्योगिक वातावरण में दक्षता से कार्य करने हेतु उद्योग-अकादमिक संवाद स्थापित करना।', 'વિદ્યાર્થીઓ ઉદ્યોગના વાતાવરણમાં કાર્યક્ષમ રીતે કામ કરી શકે તે માટે ઉદ્યોગ-શૈક્ષણિક સંવાદ સ્થાપિત કરવો.'],
        'To imbibe high moral values and professional ethics.': ['उच्च नैतिक मूल्यों और व्यावसायिक नैतिकता का समावेश करना।', 'ઉચ્ચ નૈતિક મૂલ્યો અને વ્યાવસાયિક નીતિમત્તા કેળવવી.'],
        'To provide a conducive environment so as to achieve excellence in teaching learning, and research and development activities.': ['शिक्षण, अधिगम तथा अनुसंधान एवं विकास गतिविधियों में उत्कृष्टता प्राप्त करने हेतु अनुकूल वातावरण प्रदान करना।', 'શિક્ષણ, અધ્યયન અને સંશોધન તથા વિકાસ પ્રવૃત્તિઓમાં શ્રેષ્ઠતા પ્રાપ્ત કરવા સાનુકૂળ વાતાવરણ પૂરું પાડવું.'],
        'Contact Us': ['संपर्क करें', 'અમારો સંપર્ક કરો'],
        'Name:': ['नाम:', 'નામ:'],
        'Message:': ['संदेश:', 'સંદેશ:'],
        'Submit': ['सबमिट करें', 'સબમિટ કરો'],
        'Important Links:': ['महत्वपूर्ण लिंक:', 'મહત્વની લિંક્સ:'],
        '© 2026 Government MCA College, Maninagar. All Rights Reserved.': ['© 2026 गवर्नमेंट एमसीए कॉलेज, मणिनगर। सर्वाधिकार सुरक्षित।', '© 2026 ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર. સર્વ હક્ક અબાધિત.'],

        // Table Statuses, Quotas, Classes & Actions
        'Confirmed': ['पुष्ट (Confirmed)', 'કન્ફર્મ (Confirmed)'],
        'Pending': ['लंबित (Pending)', 'બાકી (Pending)'],
        'Waiting': ['प्रतीक्षा सूची', 'પ્રતીક્ષા યાદી'],
        'Waiting List': ['प्रतीक्षा सूची (WL)', 'પ્રતીક્ષા યાદી (WL)'],
        'Waitlisted': ['प्रतीक्षा सूची (WL)', 'પ્રતીક્ષા યાદી (WL)'],
        'WL': ['प्रतीक्षा (WL)', 'પ્રતીક્ષા (WL)'],
        'RAC': ['आरएसी (RAC)', 'આરએસી (RAC)'],
        'Cancelled': ['रद्द (Cancelled)', 'રદ (Cancelled)'],
        'Booked by:': ['द्वारा बुक:', 'દ્વારા બુક:'],
        'Verified': ['सत्यापित', 'ચકાસાયેલ'],
        'Available': ['उपलब्ध', 'ઉપલબ્ધ'],
        'Booked': ['बुक किया गया', 'બુક થયેલ'],
        'Completed': ['पूर्ण', 'પૂર્ણ'],
        'Active': ['सक्रिय', 'સક્રિય'],
        'Inactive': ['निष्क्रिय', 'નિષ્ક્રિય'],
        'General': ['सामान्य', 'સામાન્ય'],
        'Tatkal': ['तत्काल', 'તત્કાલ'],
        'Ladies': ['महिला', 'મહિલા'],
        'Senior Citizen': ['वरिष्ठ नागरिक', 'વરિષ્ઠ નાગરિક'],
        'Male': ['पुरुष', 'પુરુષ'],
        'Female': ['महिला', 'સ્ત્રી'],
        'Other': ['अन्य', 'અન્ય'],
        'Sleeper': ['स्लीपर', 'સ્લીપર'],
        'First AC': ['प्रथम AC', 'પ્રથમ AC'],
        'Second AC': ['द्वितीय AC', 'દ્વિતીય AC'],
        'Third AC': ['तृतीय AC', 'તૃતીય AC'],
        'Chair Car': ['चेयर कार', 'ચેર કાર'],
        'Executive CC': ['एग्ज़ीक्यूटिव CC', 'એક્ઝિક્યુટિવ CC'],
        'Copy': ['कॉपी', 'કોપી'],
        'Edit': ['संपादित करें', 'સંપાદિત કરો'],
        'Delete': ['हटाएँ', 'કાઢી નાખો'],
        'Slip': ['स्लिप', 'સ્લિપ'],
        'Browse': ['ब्राउज़ करें', 'બ્રાઉઝ કરો'],
        'Structure': ['संरचना', 'સ્ટ્રક્ચર'],
        'Search': ['खोजें', 'શોધો'],
        'Insert': ['डालें', 'દાખલ કરો'],
        'Empty': ['खाली करें', 'ખાલી કરો'],
        'Drop': ['हटाएँ (Drop)', 'ડ્રોપ (Drop)'],

        // Remaining Home, Practicals, Booking, Hub & Footer UI elements
        'MCA Semester 1 — Web Technology Practicals': ['MCA सेमेस्टर 1 — वेब टेक्नोलॉजी प्रैक्टिकल्स', 'MCA સેમેસ્ટર 1 — વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ'],
        'Visits': ['विज़िट्स', 'મુલાકાતો'],
        'AngularJS Slideshow': ['AngularJS स्लाइडशो', 'AngularJS સ્લાઇડશો'],
        '● Auto-Playing (4s)': ['● स्वतः चल रहा है (4s)', '● આપમેળે ચાલુ (4s)'],
        'Next ▶': ['अगला ▶', 'આગળ ▶'],
        'GMCA Ahmedabad': ['GMCA अहमदाबाद', 'GMCA અમદાવાદ'],
        ', we provide high-quality education in Computer Applications. Under Principal': [', हम कंप्यूटर एप्लीकेशन्स में उच्च गुणवत्ता वाली शिक्षा प्रदान करते हैं। प्राचार्य', ', અમે કમ્પ્યુટર એપ્લિકેશન્સમાં ઉચ્ચ ગુણવત્તાનું શિક્ષણ પ્રદાન કરીએ છીએ. આચાર્ય'],
        'Dr. Chetan B. Bhatt': ['डॉ. चेतन बी. भट्ट', 'ડૉ. ચેતન બી. ભટ્ટ'],
        'and dedicated faculty, students master both theory and hands-on web engineering.': ['और समर्पित संकाय के मार्गदर्शन में छात्र सिद्धांत व व्यावहारिक वेब इंजीनियरिंग में दक्षता प्राप्त करते हैं।', 'અને સમર્પિત પ્રાધ્યાપકોના માર્ગદર્શન હેઠળ વિદ્યાર્થીઓ થિયરી અને પ્રાયોગિક વેબ એન્જિનિયરિંગમાં નિપુણતા મેળવે છે.'],
        'Academic Curriculum:': ['शैक्षणिक पाठ्यक्रम:', 'શૈક્ષણિક અભ્યાસક્રમ:'],
        'HTML5 semantic structuring, CSS3 responsive tricolor styling, JavaScript interactivity, AngularJS Single Page Architecture, and PHP 8 server-side runtime execution.': ['HTML5 सेमांटिक संरचना, CSS3 तिरंगा स्टाइलिंग, JavaScript इंटरैक्टिविटी, AngularJS सिंगल पेज आर्किटेक्चर और PHP 8 सर्वर-साइड निष्पादन।', 'HTML5 સિમેન્ટિક માળખું, CSS3 તિરંગા સ્ટાઇલિંગ, JavaScript ઇન્ટરેક્ટિવિટી, AngularJS સિંગલ પેજ આર્કિટેક્ચર અને PHP 8 સર્વર-સાઇડ એક્ઝિક્યુશન.'],
        'Login Required': ['लॉगिन आवश्यक', 'લૉગિન જરૂરી'],
        'Account Management:': ['खाता प्रबंधन:', 'ખાતા સંચાલન:'],
        'Switch active student or admin profiles below, or log in with custom credentials to view personalized submissions.': ['नीचे सक्रिय छात्र या एडमिन प्रोफ़ाइल बदलें, या व्यक्तिगत डेटा देखने के लिए लॉगिन करें।', 'નીચે સક્રિય વિદ્યાર્થી અથવા એડમિન પ્રોફાઇલ બદલો, અથવા વ્યક્તિગત રેકોર્ડ જોવા લૉગ ઇન કરો.'],
        '— Group 10 Web Technology Practicals & Projects': ['— ग्रुप 10 वेब टेक्नोलॉजी प्रैक्टिकल्स एवं प्रोजेक्ट्स', '— ગ્રુપ 10 વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ અને પ્રોજેક્ટ્સ'],
        'e.g. 26GMCA61, 26GMCA33, or 26GMCA52': ['उदा. 26GMCA61, 26GMCA33, या 26GMCA52', 'દા.ત. 26GMCA61, 26GMCA33, અથવા 26GMCA52'],
        'Design an institutional webpage utilizing pure HTML elements, multi-column tables (': ['शुद्ध HTML तत्वों, मल्टी-कॉलम तालिकाओं (', 'શુદ્ધ HTML તત્વો, મલ્ટી-કોલમ ટેબલ્સ ('],
        '), text formatting, hyperlinks, and image embedding without relying on external CSS frameworks.': ['), टेक्स्ट फ़ॉर्मेटिंग, हाइपरलिंक और छवि एम्बेडिंग का उपयोग करके बिना बाहरी CSS फ्रेमवर्क के संस्थागत वेबपेज बनाएँ।', '), ટેક્સ્ટ ફોર્મેટિંગ, હાઇપરલિંક્સ અને ઇમેજ એમ્બેડિંગનો ઉપયોગ કરીને બાહ્ય CSS ફ્રેમવર્ક વગર સંસ્થાકીય વેબપેજ બનાવો.'],
        '🔒 Not Logged In: Please sign in or register a new account on Home before submitting a reservation.': ['🔒 लॉग इन नहीं है: आरक्षण जमा करने से पहले कृपया होम पर साइन इन या पंजीकरण करें।', '🔒 લૉગ ઇન નથી: રિઝર્વેશન સબમિટ કરતા પહેલા કૃપા કરીને હોમ પર સાઇન ઇન અથવા નોંધણી કરો.'],
        'GN (Standard)': ['GN (सामान्य)', 'GN (સામાન્ય)'],
        'JavaScript & Grid': ['JavaScript और ग्रिड', 'JavaScript અને ગ્રિડ'],
        'Just like private call logs, only your personal bookings appear in your dashboard.': ['निजी कॉल लॉग की तरह, आपके डैशबोर्ड में केवल आपकी व्यक्तिगत बुकिंग ही दिखाई देती हैं।', 'ખાનગી કૉલ લૉગની જેમ, તમારા ડેશબોર્ડમાં ફક્ત તમારી પોતાની બુકિંગ્સ જ દેખાય છે.'],
        'VS Code IDE + Live Runtime': ['VS Code IDE + लाइव रनटाइम', 'VS Code IDE + લાઇવ રનટાઇમ'],
        'Every PHP practical features a': ['प्रत्येक PHP प्रैक्टिकल में एक', 'દરેક PHP પ્રેક્ટિકલમાં એક'],
        'dual split-pane': ['दोहरी स्प्लिट-पेन', 'ડ્યુઅલ સ્પ્લिट-પેન'],
        'architecture: the complete PHP source code highlighted in authentic VS Code colors on the left, and runtime input manipulation with an on-demand': ['संरचना है: बाईं ओर VS Code रंगों में संपूर्ण PHP कोड, और दाईं ओर इनपुट के साथ तुरंत', 'રચના છે: ડાબી બાજુ VS Code રંગોમાં સંપૂર્ણ PHP કોડ, અને જમણી બાજુ ઇનપુટ સાથે તરત જ'],
        '"▶ Run PHP Script"': ['"▶ PHP स्क्रिप्ट चलाएँ"', '"▶ PHP સ્ક્રિપ્ટ ચલાવો"'],
        'execution engine on the right.': ['निष्पादन इंजन उपलब्ध है।', 'એક્ઝિક્યુશન એન્જિન ઉપલબ્ધ છે.'],
        'Basics': ['मूल बातें', 'મૂળભૂત બાબતો'],
        'Conditionals, iterative loops, and nested ASCII pattern generators.': ['शर्तें, लूप और नेस्टेड ASCII पैटर्न जनरेटर।', 'શરતો, લૂપ્સ અને નેસ્ટેડ ASCII પેટર્ન જનરેટર.'],
        'Traversing, reversing, merging sorted arrays, and argument processing.': ['ऐरे ट्रैवर्सिंग, रिवर्सिंग, सॉर्ट किए गए ऐरे मर्ज करना और आर्ग्यूमेंट प्रोसेसिंग।', 'એરે ટ્રાવર્સિંગ, રિવર્સિંગ, સોર્ટેડ એરે મર્જ કરવા અને આર્ગ્યુમેન્ટ પ્રોસેસિંગ.'],
        'Logic & Strings': ['तर्क और स्ट्रिंग्स', 'લોજિક અને સ્ટ્રિંગ્સ'],
        'Decision making, time greeting, $_POST handling, and string library functions.': ['निर्णय लेना, समय अभिवादन, $_POST हैंडलिंग और स्ट्रिंग लाइब्रेरी फ़ंक्शंस।', 'નિર્ણય લેવા, સમય શુભેચ્છા, $_POST હેન્ડલિંગ અને સ્ટ્રિંગ લાઇબ્રેરી ફંક્શન્સ.'],
        'MySQL PDO': ['MySQL PDO', 'MySQL PDO'],
        'MySQL PDO connection architecture, prepared queries, and schema.': ['MySQL PDO कनेक्शन संरचना, प्रीपेयर्ड क्वेरीज़ और स्कीमा।', 'MySQL PDO કનેક્શન માળખું, પ્રિપેર્ડ ક્વેરીઝ અને સ્કીમા.'],
        'phpMyAdmin (Unified DB)': ['phpMyAdmin (एकीकृत DB)', 'phpMyAdmin (યુનિફાઇડ DB)'],
        'e.g. station_master': ['उदा. station_master', 'દા.ત. station_master'],
        'Enter admin password': ['एडमिन पासवर्ड दर्ज करें', 'એડમિન પાસવર્ડ દાખલ કરો']
    };

    var origTextMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var lastAppliedTextMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var origPlaceholderMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var lastAppliedPlaceholderMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var origTitleText = document.title;
    var isApplying = false;
    var prefsChannel = null;
    try {
        if (typeof BroadcastChannel !== 'undefined') {
            prefsChannel = new BroadcastChannel('g10_prefs_sync');
        }
    } catch (e) {}

    function readCookie(name) {
        try {
            var prefix = name + '=';
            var parts = document.cookie ? document.cookie.split(';') : [];
            for (var i = 0; i < parts.length; i++) {
                var c = parts[i].trim();
                if (c.indexOf(prefix) === 0) {
                    return decodeURIComponent(c.substring(prefix.length));
                }
            }
        } catch (e) {}
        return null;
    }

    function writeSessionCookie(name, value) {
        try {
            if (value === null || value === undefined || value === '') {
                document.cookie = name + '=; path=/; Max-Age=0; SameSite=Lax';
            } else {
                document.cookie = name + '=' + encodeURIComponent(value) + '; path=/; SameSite=Lax';
            }
        } catch (e) {}
    }

    function broadcastPrefs() {
        if (!prefsChannel) return;
        try {
            prefsChannel.postMessage({
                type: 'g10_prefs',
                lang: getLang(),
                cb: isColorblind() ? '1' : '0'
            });
        } catch (e) {}
    }

    // Read explicit URL handoff params once (e.g. from openAdminPanel), store in session, and clean URL
    (function syncFromUrlParams() {
        try {
            if (typeof URLSearchParams === 'undefined' || !window.location.search) return;
            var sp = new URLSearchParams(window.location.search);
            var changed = false;
            var cbParam = sp.get('cb');
            if (cbParam === '1' || cbParam === '0') {
                if (cbParam === '1') {
                    sessionStorage.setItem(THEME_KEY, '1');
                } else {
                    sessionStorage.removeItem(THEME_KEY);
                }
                writeSessionCookie(THEME_KEY, cbParam);
                sp.delete('cb');
                changed = true;
            }
            var langParam = sp.get('lang');
            if (langParam === 'en' || langParam === 'hi' || langParam === 'gu') {
                sessionStorage.setItem(LANG_KEY, langParam);
                writeSessionCookie(LANG_KEY, langParam);
                sp.delete('lang');
                changed = true;
            }
            if (changed && window.history && window.history.replaceState) {
                var qs = sp.toString();
                var cleanUrl = window.location.pathname + (qs ? '?' + qs : '') + (window.location.hash || '');
                window.history.replaceState(null, '', cleanUrl);
            }
        } catch (e) {}
    })();

    function getLang() {
        try {
            var ck = readCookie(LANG_KEY);
            if (ck === 'hi' || ck === 'gu' || ck === 'en') {
                if (sessionStorage.getItem(LANG_KEY) !== ck) {
                    sessionStorage.setItem(LANG_KEY, ck);
                }
                return ck;
            }
            var v = sessionStorage.getItem(LANG_KEY);
            if (v === 'hi' || v === 'gu' || v === 'en') {
                writeSessionCookie(LANG_KEY, v);
                return v;
            }
            return 'en';
        } catch (e) {
            return 'en';
        }
    }

    function setLang(lang) {
        if (lang !== 'en' && lang !== 'hi' && lang !== 'gu') lang = 'en';
        try {
            sessionStorage.setItem(LANG_KEY, lang);
        } catch (e) {}
        writeSessionCookie(LANG_KEY, lang);
        document.documentElement.lang = lang;
        applyAll();
        syncControls();
        broadcastPrefs();
    }

    function isColorblind() {
        try {
            var ck = readCookie(THEME_KEY);
            if (ck === '1') {
                if (sessionStorage.getItem(THEME_KEY) !== '1') {
                    sessionStorage.setItem(THEME_KEY, '1');
                }
                return true;
            }
            if (ck === '0') {
                if (sessionStorage.getItem(THEME_KEY) !== null) {
                    sessionStorage.removeItem(THEME_KEY);
                }
                return false;
            }
            var ss = sessionStorage.getItem(THEME_KEY) === '1';
            if (ss) {
                writeSessionCookie(THEME_KEY, '1');
            }
            return ss;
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
        writeSessionCookie(THEME_KEY, next ? '1' : '0');
        applyColorblindClass();
        syncControls();
        broadcastPrefs();
        return next;
    }

    function t(engKey, lang) {
        var entry = PAIRS[engKey];
        if (!entry) return null;
        return lang === 'hi' ? entry[0] : (lang === 'gu' ? entry[1] : engKey);
    }

    function replaceCommonPatterns(str, lang) {
        var isHi = (lang === 'hi');
        var rules = isHi ? [
            [/^Logout\s*\((.+)\)$/i, 'लॉगआउट ($1)'],
            [/^Sign In$/i, 'साइन इन करें'],
            [/^Photo\s+(\d+)\s+of\s+(\d+)$/i, 'फ़ोटो $1 / $2'],
            [/^Member Profile:\s*(.+)$/i, 'सदस्य प्रोफ़ाइल: $1'],
            [/^Quota:\s*(.+)$/i, 'कोटा: $1'],
            [/^Train #([A-Z0-9-]+)$/i, 'ट्रेन #$1'],
            [/^Admin:\s*(.+)$/i, 'एडमिन: $1'],
            [/^(\d+)\s+yrs\s*•\s*(Male|Female|Other)$/i, '$1 वर्ष • $2'],
            [/^26GMCA(\d+)\s*•\s*(.+)$/i, '26GMCA$1 • $2'],
            [/^Showing\s+(\d+)\s+to\s+(\d+)\s+of\s+(\d+)\s+results\s*\(Page\s+(\d+)\s+of\s+(\d+)\)/gi, 'दिखा रहे हैं $1 से $2 (कुल $3 परिणाम, पृष्ठ $4 / $5)'],
            [/^Total System Reservations:\s*(\d+)\s*Tickets?\s*Across\s*5\s*Divisions$/i, 'कुल सिस्टम आरक्षण: सभी 5 मंडलों में $1 टिकट'],
            [/^Master Admin Active\s*\((\d+)\s*Tickets?\)$/i, 'मास्टर एडमिन सक्रिय ($1 टिकट)'],
            [/^Showing all\s+(\d+)\s+seeded ticket reservations across all\s+(\d+)\s+divisions$/i, 'सभी $2 मंडलों में सभी $1 सीडेड टिकट आरक्षण दिखा रहे हैं'],
            [/^(\d+)\s+Tickets?$/i, '$1 टिकट'],
            [/^(\d+)\s+bookings?$/i, '$1 बुकिंग्स'],
            [/^(\d+)\s+Entries$/i, '$1 प्रविष्टियाँ'],
            [/^(\d+)\s+Accounts$/i, '$1 खाते'],
            [/^(\d+)\s+Divisions$/i, '$1 मंडल'],
            [/\bMember\b/g, 'सदस्य'],
            [/\bTeam Lead\b/g, 'टीम लीड'],
            [/\bAhmedabad Division\b/g, 'अहमदाबाद मंडल'],
            [/\bDelhi Division\b/g, 'दिल्ली मंडल'],
            [/\bMumbai Division\b/g, 'मुंबई मंडल'],
            [/\bChennai Division\b/g, 'चेन्नई मंडल'],
            [/\bHowrah Division\b/g, 'हावड़ा मंडल'],
            [/\bWestern Railway\b/g, 'पश्चिम रेलवे'],
            [/\bNorthern Railway\b/g, 'उत्तर रेलवे'],
            [/\bCentral Railway\b/g, 'मध्य रेलवे'],
            [/\bSouthern Railway\b/g, 'दक्षिण रेलवे'],
            [/\bEastern Railway\b/g, 'पूर्व रेलवे']
        ] : [
            [/^Logout\s*\((.+)\)$/i, 'લૉગઆઉટ ($1)'],
            [/^Sign In$/i, 'સાઇન ઇન કરો'],
            [/^Photo\s+(\d+)\s+of\s+(\d+)$/i, 'ફોટો $1 / $2'],
            [/^Member Profile:\s*(.+)$/i, 'સભ્ય પ્રોફાઇલ: $1'],
            [/^Quota:\s*(.+)$/i, 'ક્વોટા: $1'],
            [/^Train #([A-Z0-9-]+)$/i, 'ટ્રેન #$1'],
            [/^Admin:\s*(.+)$/i, 'એડમિન: $1'],
            [/^(\d+)\s+yrs\s*•\s*(Male|Female|Other)$/i, '$1 વર્ષ • $2'],
            [/^26GMCA(\d+)\s*•\s*(.+)$/i, '26GMCA$1 • $2'],
            [/^Showing\s+(\d+)\s+to\s+(\d+)\s+of\s+(\d+)\s+results\s*\(Page\s+(\d+)\s+of\s+(\d+)\)/gi, 'બતાવી રહ્યા છીએ $1 થી $2 (કુલ $3 પરિણામો, પેજ $4 / $5)'],
            [/^Total System Reservations:\s*(\d+)\s*Tickets?\s*Across\s*5\s*Divisions$/i, 'કુલ સિસ્ટમ બુકિંગ્સ: બધા 5 ડિવિઝનમાં $1 ટિકિટો'],
            [/^Master Admin Active\s*\((\d+)\s*Tickets?\)$/i, 'માસ્ટર એડમિન સક્રિય ($1 ટિકિટો)'],
            [/^Showing all\s+(\d+)\s+seeded ticket reservations across all\s+(\d+)\s+divisions$/i, 'બધા $2 ડિવિઝનમાં તમામ $1 સીડેડ ટિકિટ બુકિંગ્સ બતાવી રહ્યા છીએ'],
            [/^(\d+)\s+Tickets?$/i, '$1 ટિકિટો'],
            [/^(\d+)\s+bookings?$/i, '$1 બુકિંગ્સ'],
            [/^(\d+)\s+Entries$/i, '$1 એન્ટ્રીઓ'],
            [/^(\d+)\s+Accounts$/i, '$1 ખાતાઓ'],
            [/^(\d+)\s+Divisions$/i, '$1 ડિવિઝન'],
            [/\bMember\b/g, 'સભ્ય'],
            [/\bTeam Lead\b/g, 'ટીમ લીડ'],
            [/\bAhmedabad Division\b/g, 'અમદાવાદ ડિવિઝન'],
            [/\bDelhi Division\b/g, 'દિલ્હી ડિવિઝન'],
            [/\bMumbai Division\b/g, 'મુંબઈ ડિવિઝન'],
            [/\bChennai Division\b/g, 'ચેન્નઈ ડિવિઝન'],
            [/\bHowrah Division\b/g, 'હાવડા ડિવિઝન'],
            [/\bWestern Railway\b/g, 'પશ્ચિમ રેલવે'],
            [/\bNorthern Railway\b/g, 'ઉત્તર રેલવે'],
            [/\bCentral Railway\b/g, 'મધ્ય રેલવે'],
            [/\bSouthern Railway\b/g, 'દક્ષિણ રેલવે'],
            [/\bEastern Railway\b/g, 'પૂર્વ રેલવે']
        ];

        var updated = str;
        for (var i = 0; i < rules.length; i++) {
            updated = updated.replace(rules[i][0], rules[i][1]);
        }
        return updated !== str ? updated : null;
    }

    function lookupTranslation(rawNormalized, lang) {
        if (!rawNormalized) return null;
        var exact = t(rawNormalized, lang);
        if (exact) return exact;

        var m = rawNormalized.match(/^([\u2190-\u2BFF\uFE0F\u200D\uD83C-\uDBFF\uDC00-\uDFFF•✔✕✖🔍📋🔁💾🖨️↺➕🌱👑📂📥🔄🔒🔓🖥️🗄️⚡★●\s]+)?(.+?)([\s→➔↗]*)$/);
        if (m) {
            var core = (m[2] || '').trim();
            var coreHit = t(core, lang);
            if (coreHit) return (m[1] || '') + coreHit + (m[3] || '');
        }

        var colonIdx = rawNormalized.indexOf(':');
        if (colonIdx > 0 && colonIdx < rawNormalized.length - 1) {
            var head = rawNormalized.slice(0, colonIdx + 1).trim();
            var tail = rawNormalized.slice(colonIdx + 1);
            var hHit = lookupTranslation(head, lang);
            if (hHit) return hHit + tail;
        }

        if (rawNormalized.indexOf('•') !== -1) {
            var changed = false;
            var parts = rawNormalized.split('•').map(function (p) {
                var tp = p.trim();
                var hit = t(tp, lang) || replaceCommonPatterns(tp, lang);
                if (hit) { changed = true; return hit; }
                return tp;
            });
            if (changed) return parts.join(' • ');
        }

        return replaceCommonPatterns(rawNormalized, lang);
    }

    function shouldSkipElement(el) {
        if (!el || !el.tagName) return true;
        var tag = el.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE' || tag === 'TEXTAREA') {
            return true;
        }
        if (el.closest) {
            if (el.closest('pre, code, .code-preview, .php-code-box, .php-output-box, .ide-code-pane, .ide-output-pane, [data-no-i18n], .g10-lang-switcher')) {
                return true;
            }
        }
        return false;
    }

    function isRecordDataCell(el) {
        if (!el || !el.closest) return false;
        var inRecordTable = el.closest('.table-responsive tbody td, .hub-table tbody td, .pma-data-row td, #bookingsTableBody td, table.php-table tbody td');
        if (!inRecordTable) return false;
        if (el.closest('button, a, .pma-row-btn, .status-pill, .php-badge, .hub-badge, .class-badge, .badge')) {
            return false;
        }
        return true;
    }

    function lookupTableSemantic(rawNormalized, lang) {
        if (!rawNormalized) return null;
        if (rawNormalized === 'Ridham Bambhaniya' || rawNormalized === 'Riya Thakkar' || rawNormalized === 'Vaibhav Senjaliya') {
            return null;
        }
        var hit = t(rawNormalized, lang);
        if (hit) return hit;
        if (/^(Quota:|Booked by:|Train #|Admin:|\d+\s+yrs|\d+\s+(Tickets?|bookings?|Entries|Accounts|Divisions))/.test(rawNormalized)) {
            return lookupTranslation(rawNormalized, lang);
        }
        return null;
    }

    function translateDom(rootNode, lang) {
        if (!rootNode || !origTextMap) return;

        var walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var parent = node.parentElement;
            if (shouldSkipElement(parent)) continue;
            var raw = node.nodeValue;
            if (!raw || !raw.trim() || raw.indexOf('{{') !== -1) continue;

            if (!origTextMap.has(node)) {
                origTextMap.set(node, raw);
                if (lastAppliedTextMap) lastAppliedTextMap.set(node, raw);
            } else if (lastAppliedTextMap) {
                var prevApplied = lastAppliedTextMap.get(node);
                if (prevApplied !== undefined && raw !== prevApplied) {
                    origTextMap.set(node, raw);
                    lastAppliedTextMap.set(node, raw);
                }
            }
            var base = origTextMap.get(node);
            if (lang === 'en') {
                if (node.nodeValue !== base) node.nodeValue = base;
                if (lastAppliedTextMap) lastAppliedTextMap.set(node, base);
                continue;
            }
            var normalized = base.replace(/\s+/g, ' ').trim();
            var translated = isRecordDataCell(parent)
                ? lookupTableSemantic(normalized, lang)
                : lookupTranslation(normalized, lang);
            if (translated) {
                var leading = base.match(/^\s*/)[0];
                var trailing = base.match(/\s*$/)[0];
                var nextVal = leading + translated + trailing;
                if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
                if (lastAppliedTextMap) lastAppliedTextMap.set(node, nextVal);
            } else {
                if (node.nodeValue !== base) node.nodeValue = base;
                if (lastAppliedTextMap) lastAppliedTextMap.set(node, base);
            }
        }

        if (origPlaceholderMap && rootNode.querySelectorAll) {
            rootNode.querySelectorAll('input[type="submit"], input[type="button"]').forEach(function (btn) {
                var val = btn.value || '';
                if (!val) return;
                if (!origPlaceholderMap.has(btn)) {
                    origPlaceholderMap.set(btn, val);
                    if (lastAppliedPlaceholderMap) lastAppliedPlaceholderMap.set(btn, val);
                }
                var baseVal = origPlaceholderMap.get(btn);
                if (lang === 'en') {
                    if (btn.value !== baseVal) btn.value = baseVal;
                    return;
                }
                var tVal = lookupTranslation(baseVal.replace(/\s+/g, ' ').trim(), lang);
                if (tVal && btn.value !== tVal) {
                    btn.value = tVal;
                } else if (!tVal && btn.value !== baseVal) {
                    btn.value = baseVal;
                }
            });
        }

        if (origPlaceholderMap && rootNode.querySelectorAll) {
            rootNode.querySelectorAll('input[placeholder]').forEach(function (inp) {
                var ph = inp.getAttribute('placeholder') || '';
                if (!ph || ph.indexOf('{{') !== -1) return;
                if (!origPlaceholderMap.has(inp)) {
                    origPlaceholderMap.set(inp, ph);
                    if (lastAppliedPlaceholderMap) lastAppliedPlaceholderMap.set(inp, ph);
                } else if (lastAppliedPlaceholderMap) {
                    var prevPh = lastAppliedPlaceholderMap.get(inp);
                    if (prevPh !== undefined && ph !== prevPh) {
                        origPlaceholderMap.set(inp, ph);
                        lastAppliedPlaceholderMap.set(inp, ph);
                    }
                }
                var basePh = origPlaceholderMap.get(inp);
                if (lang === 'en') {
                    if (ph !== basePh) inp.setAttribute('placeholder', basePh);
                    if (lastAppliedPlaceholderMap) lastAppliedPlaceholderMap.set(inp, basePh);
                    return;
                }
                var tPh = lookupTranslation(basePh.replace(/\s+/g, ' ').trim(), lang);
                if (tPh) {
                    if (ph !== tPh) inp.setAttribute('placeholder', tPh);
                    if (lastAppliedPlaceholderMap) lastAppliedPlaceholderMap.set(inp, tPh);
                } else {
                    if (ph !== basePh) inp.setAttribute('placeholder', basePh);
                    if (lastAppliedPlaceholderMap) lastAppliedPlaceholderMap.set(inp, basePh);
                }
            });
        }

        if (!origTitleText) origTitleText = document.title;
        if (lang === 'hi') {
            document.title = 'ग्रुप 10 — शैक्षणिक वेब पोर्टल और प्रैक्टिकल्स हब | GMCA';
        } else if (lang === 'gu') {
            document.title = 'ગ્રુપ 10 — શૈક્ષણિક વેબ પોર્ટલ અને પ્રેક્ટિકલ્સ હબ | GMCA';
        } else {
            document.title = origTitleText;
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
                var baseTxt = cbOn ? 'Colorblind: ON' : 'Colorblind Theme';
                if (lang === 'hi') baseTxt = cbOn ? 'कलरब्लाइंड: चालू' : 'कलरब्लाइंड थीम';
                if (lang === 'gu') baseTxt = cbOn ? 'કલરબ્લાઇન્ડ: ચાલુ' : 'કલરબ્લાઇન્ડ થીમ';
                lbl.textContent = baseTxt;
            }
        });
    }

    function applyAll() {
        if (isApplying || !document.body) return;
        isApplying = true;
        try {
            applyColorblindClass();
            translateDom(document.body, getLang());
            syncControls();
        } finally {
            isApplying = false;
        }
    }

    applyColorblindClass();

    function syncFromExternalSession() {
        document.documentElement.lang = getLang();
        applyColorblindClass();
        if (document.body) {
            applyAll();
        }
    }

    if (prefsChannel) {
        prefsChannel.onmessage = function (ev) {
            var data = ev && ev.data;
            if (!data || data.type !== 'g10_prefs') return;
            try {
                if (data.cb === '1') {
                    sessionStorage.setItem(THEME_KEY, '1');
                } else if (data.cb === '0') {
                    sessionStorage.removeItem(THEME_KEY);
                }
                if (data.lang === 'en' || data.lang === 'hi' || data.lang === 'gu') {
                    sessionStorage.setItem(LANG_KEY, data.lang);
                }
            } catch (e) {}
            if (data.cb === '1' || data.cb === '0') writeSessionCookie(THEME_KEY, data.cb);
            if (data.lang === 'en' || data.lang === 'hi' || data.lang === 'gu') writeSessionCookie(LANG_KEY, data.lang);
            syncFromExternalSession();
        };
    }

    window.addEventListener('focus', syncFromExternalSession);
    window.addEventListener('pageshow', syncFromExternalSession);
    document.addEventListener('visibilitychange', function () {
        if (!document.hidden) syncFromExternalSession();
    });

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
