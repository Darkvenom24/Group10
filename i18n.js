/**
 * i18n.js - Comprehensive 3-Language Localization (EN / HI / GU) & Session-Only Monochrome Theme
 * Covers menus, page titles, Practicals 1-12 titles, Railway Portal & Records UI, phpMyAdmin & Laravel Hub
 * Preserves PHP practicals code/output & actual DB data records untouched.
 */
(function () {
    'use strict';

    var THEME_KEY = 'g10_colorblind_mode';
    var LANG_KEY = 'g10_lang';

    var DICT = {
        hi: {
            // Header & Top Bar
            'Welcome to Group-10 Webpage': 'ग्रुप-10 वेबपेज में आपका स्वागत है',
            'Government MCA College, Maninagar — Web Technology Practicals & Projects': 'गवर्नमेंट एमसीए कॉलेज, मणिनगर — वेब टेक्नोलॉजी प्रैक्टिकल्स एवं प्रोजेक्ट्स',
            'Academic Year 2025–2026 | Master of Computer Applications (MCA) — Semester 1': 'शैक्षणिक वर्ष 2025–2026 | मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — सेमेस्टर 1',
            'Guest': 'अतिथि',
            'Not Logged In': 'लॉग इन नहीं है',
            'Login': 'लॉगिन',
            'Logout': 'लॉगआउट',
            'Admin Panel': 'एडमिन पैनल',
            'Admin': 'एडमिन',
            'MCA Sem 1': 'MCA सेम 1',
            'GMCA Portal': 'GMCA पोर्टल',
            'Navigation Menu': 'नेविगेशन मेनू',
            'Close Menu': 'मेनू बंद करें',

            // Navigation Menus & Dropdowns
            'Home': 'होम',
            'About Us': 'हमारे बारे में',
            'About Us ▾': 'हमारे बारे में ▾',
            'All Team Overview': 'संपूर्ण टीम अवलोकन',
            'Practicals': 'प्रैक्टिकल्स',
            'Practicals ▾': 'प्रैक्टिकल्स ▾',
            'Practical 1 (HTML Webpage)': 'प्रैक्टिकल 1 (HTML वेबपेज)',
            'Practical 2 (HTML & CSS Webpage)': 'प्रैक्टिकल 2 (HTML और CSS वेबपेज)',
            'Practical 3 (Railway Portal)': 'प्रैक्टिकल 3 (रेलवे पोर्टल)',
            'Practical 4 (Interactive Calculator)': 'प्रैक्टिकल 4 (इंटरैक्टिव कैलकुलेटर)',
            'Railway Records': 'रेलवे रिकॉर्ड्स',
            'PHP Practicals (9, 10, 11, 12)': 'PHP प्रैक्टिकल्स (9, 10, 11, 12)',
            'PHP Practicals': 'PHP प्रैक्टिकल्स',
            'PHP Practicals ▾': 'PHP प्रैक्टिकल्स ▾',
            'phpMyAdmin': 'phpMyAdmin',
            'Sign In': 'साइन इन',
            'Monochrome': 'मोनोक्रोम',
            'Monochrome: ON': 'मोनोक्रोम: चालू',
            'Colorblind': 'कलरब्लाइंड',

            // PHP Practicals Mega Menu & Practical Titles
            '9. PHP Basics': '9. PHP मूल बातें',
            '9.1 Max of 3 Numbers': '9.1 तीन संख्याओं में अधिकतम',
            '9.2 Print 1 to N': '9.2 1 से N तक प्रिंट करें',
            '9.2 Print 1 to N Numbers': '9.2 1 से N संख्याएँ प्रिंट करें',
            '9.3 3 Pyramid Patterns': '9.3 तीन पिरामिड पैटर्न',
            '9.3 Three Pyramid Patterns': '9.3 तीन पिरामिड पैटर्न',
            '10. PHP Array': '10. PHP ऐरे',
            '10.1 Array Operations': '10.1 ऐरे ऑपरेशंस',
            '10.1 Array Operations (4 Tasks)': '10.1 ऐरे ऑपरेशंस (4 कार्य)',
            '10.2 String Name & Size': '10.2 स्ट्रिंग नाम और आकार',
            '10.2 String Name & Size (Arg)': '10.2 स्ट्रिंग नाम और लंबाई (आर्ग्युमेंट)',
            '11. Control Structures': '11. नियंत्रण संरचनाएँ',
            '11.1 Max & Min Number': '11.1 अधिकतम और न्यूनतम संख्या',
            '11.1 Max & Min Numbers': '11.1 अधिकतम और न्यूनतम संख्याएँ',
            '11.2 Date/Time & Greeting': '11.2 दिनांक/समय और अभिवादन',
            '11.3 User Profile & Form': '11.3 उपयोगकर्ता प्रोफ़ाइल और फॉर्म',
            '11.3 User Profile Form ($_POST)': '11.3 उपयोगकर्ता प्रोफ़ाइल फॉर्म',
            '11.4 String Functions (5 Tasks)': '11.4 स्ट्रिंग फ़ंक्शंस (5 कार्य)',
            '12. Database & CRUD': '12. डेटाबेस और CRUD',
            '12. PHP Database Connection': '12. PHP डेटाबेस कनेक्शन',
            '12.0 DB Connection Guide': '12.0 डेटाबेस कनेक्शन गाइड',
            '12.0 DB Connection & Schema': '12.0 डेटाबेस कनेक्शन और स्कीमा',
            '12.1 Index Auth & Session': '12.1 इंडेक्स लॉगिन और सेशन',
            '12.1 Index Login & Session': '12.1 इंडेक्स लॉगिन और सेशन',
            '12.2 Railway Reservation': '12.2 रेलवे आरक्षण',
            '12.2 Railway Reservation (Main Form)': '12.2 रेलवे आरक्षण (मुख्य फॉर्म)',
            '12.3 Railway Records (CRUD)': '12.3 रेलवे रिकॉर्ड्स (CRUD)',
            '12.3 Railway Bookings (Personal CRUD)': '12.3 रेलवे बुकिंग्स (व्यक्तिगत CRUD)',
            '12.4 phpMyAdmin (Cloud DB)': '12.4 phpMyAdmin (डेटाबेस एक्सप्लोरर)',
            'Government MCA College, Maninagar • WTP Practical Series 9 to 12': 'गवर्नमेंट एमसीए कॉलेज, मणिनगर • WTP प्रैक्टिकल श्रृंखला 9 से 12',
            'Open All-in-One PHP Interactive Hub →': 'ऑल-इन-वन PHP इंटरैक्टिव हब खोलें →',
            'All-in-One PHP Interactive Lab Hub (Practicals 9, 10, 11, 12)': 'ऑल-इन-वन PHP इंटरैक्टिव लैब हब (प्रैक्टिकल्स 9, 10, 11, 12)',
            'PHP Practicals Hub': 'PHP प्रैक्टिकल्स हब',

            // Home Landing Page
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

            // About & Member Profile Pages
            'Group 10 Team Members & Academic Roles': 'ग्रुप 10 टीम सदस्य और शैक्षणिक भूमिकाएँ',
            'Full Profile →': 'पूरी प्रोफ़ाइल देखें →',
            'Responsibilities:': 'जिम्मेदारियाँ:',
            'View Full Profile': 'पूरी प्रोफ़ाइल देखें',
            'Enrollment No:': 'नामांकन संख्या:',
            'College:': 'कॉलेज:',
            'Government MCA College, Maninagar (K.K. Shastri Campus)': 'गवर्नमेंट एमसीए कॉलेज, मणिनगर (के.के. शास्त्री परिसर)',
            'Program:': 'पाठ्यक्रम:',
            'Master of Computer Applications (MCA) — Semester 1': 'मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — सेमेस्टर 1',
            'Email:': 'ईमेल:',
            'Bio:': 'परिचय:',
            '← All Members': '← सभी सदस्य',
            'Railway Booking Portal →': 'रेलवे बुकिंग पोर्टल →',

            // Practical 1, 2, 4 Pages
            'Practical 1': 'प्रैक्टिकल 1',
            'Practical 1: Basic HTML Webpage (Table Layout)': 'प्रैक्टिकल 1: बेसिक HTML वेबपेज (टेबल लेआउट)',
            'Embedded Practical 1 Preview': 'एम्बेडेड प्रैक्टिकल 1 पूर्वावलोकन',
            'Open Standalone in New Tab ↗': 'नए टैब में अलग से खोलें ↗',
            'Practical 2': 'प्रैक्टिकल 2',
            'Practical 2: HTML & CSS Webpage & Profiles': 'प्रैक्टिकल 2: HTML और CSS वेबपेज एवं प्रोफ़ाइल',
            'Embedded Practical 2 Showcase': 'एम्बेडेड प्रैक्टिकल 2 प्रदर्शनी',
            'Practical 4': 'प्रैक्टिकल 4',
            'Practical 4: Interactive Keyboard Calculator': 'प्रैक्टिकल 4: इंटरैक्टिव कीबोर्ड कैलकुलेटर',
            'Objective:': 'उद्देश्य:',
            'Recent Calculations:': 'हाल की गणनाएँ:',
            'Keyboard & Numpad Controls Active:': 'कीबोर्ड और नमपैड नियंत्रण सक्रिय:',
            'Operations:': 'संक्रियाएँ:',
            'Evaluate:': 'गणना करें:',
            'Clear:': 'साफ़ करें:',
            'Delete:': 'हटाएँ:',

            // Practical 3: Indian Railways Booking Portal (Everything)
            'Practical 3': 'प्रैक्टिकल 3',
            'Practical 3: Indian Railways Booking Portal': 'प्रैक्टिकल 3: भारतीय रेलवे बुकिंग पोर्टल',
            'Practical 3: Indian Railways Booking Portal — Edit Reservation': 'प्रैक्टिकल 3: भारतीय रेलवे बुकिंग पोर्टल — आरक्षण संपादित करें',
            'Practical 3: Indian Railways Booking Portal — View Reservation': 'प्रैक्टिकल 3: भारतीय रेलवे बुकिंग पोर्टल — आरक्षण देखें',
            'Interactive Web App': 'इंटरैक्टिव वेब ऐप',
            'View Saved Reservations Table →': 'सहेजी गई आरक्षण तालिका देखें →',
            'Ticket Reservation Form': 'टिकट आरक्षण फॉर्म',
            'Editable Railway Portal Form (Update Mode)': 'संपादन योग्य रेलवे पोर्टल फॉर्म (अपडेट मोड)',
            'Non-Editable Railway Portal Form (Read-Only Mode)': 'गैर-संपादन योग्य रेलवे पोर्टल फॉर्म (केवल-पठनीय मोड)',
            'View Only Mode': 'केवल देखने का मोड',
            'Edit Mode': 'संपादन मोड',
            '← Back to Saved Records': '← सहेजे गए रिकॉर्ड्स पर वापस जाएँ',
            'Switch to Edit Mode': 'संपादन मोड पर स्विच करें',
            'Booking under account:': 'इस खाते से बुकिंग:',
            'Primary Passenger Full Name:': 'मुख्य यात्री का पूरा नाम:',
            'Enter full name (alphabets only, e.g. Vaibhav Senjaliya)': 'पूरा नाम दर्ज करें (केवल अक्षर)',
            'Mobile Number (10 digits):': 'मोबाइल नंबर (10 अंक):',
            '10-digit Indian mobile (starts with 6, 7, 8, 9)': '10 अंकों का भारतीय मोबाइल नंबर (6, 7, 8, 9 से शुरू)',
            'Select Express Train Route:': 'एक्सप्रेस ट्रेन रूट चुनें:',
            '-- Select Train Route --': '-- ट्रेन रूट चुनें --',
            'Journey Date:': 'यात्रा की तिथि:',
            'Select Travel Class:': 'यात्रा श्रेणी चुनें:',
            'Sleeper (SL) - ₹500 base': 'स्लीपर (SL) - ₹500 आधार',
            'AC 3 Tier (3A) - ₹1200 base': 'एसी 3 टियर (3A) - ₹1200 आधार',
            'AC 2 Tier (2A) - ₹1800 base': 'एसी 2 टियर (2A) - ₹1800 आधार',
            'Executive / 1st AC (1A) - ₹3000 base': 'एग्जीक्यूटिव / प्रथम एसी (1A) - ₹3000 आधार',
            'Quota Type:': 'कोटा प्रकार:',
            'General (GN)': 'सामान्य (GN)',
            'Tatkal (TQ +30%)': 'तत्काल (TQ +30%)',
            'Premium Tatkal (PT +50%)': 'प्रीमियम तत्काल (PT +50%)',
            'Ladies (LD)': 'महिला (LD)',
            'Number of Passengers (1-6):': 'यात्रियों की संख्या (1-6):',
            'Confirm Ticket & Save to System': 'टिकट की पुष्टि करें और सिस्टम में सहेजें',
            'Save Changes & Update Reservation': 'बदलाव सहेजें और आरक्षण अपडेट करें',
            'Edit This Reservation': 'यह आरक्षण संपादित करें',
            'Cancel': 'रद्द करें',
            'Cancel & Return': 'रद्द करें और वापस लौटें',
            'Dynamic Fare Estimation': 'डायनामिक किराया अनुमान',
            'Live calculation using AngularJS 2-way binding:': 'लाइव किराया गणना:',
            'Class Multiplier:': 'श्रेणी गुणक:',
            'Quota Multiplier:': 'कोटा गुणक:',
            'Passengers:': 'यात्री:',
            'Total Estimated Fare': 'कुल अनुमानित किराया',
            'Real-time Validation Rules:': 'रीयल-टाइम सत्यापन नियम:',
            'Step 1 (Mandatory First)': 'चरण 1 (अनिवार्य प्रथम)',
            'Step 1: Passenger Name strictly alphabetic (no digits).': 'चरण 1: यात्री का नाम केवल अक्षरों में हो (अंक नहीं)।',
            'Step 2': 'चरण 2',
            'Step 2: Mobile must be 10 digits starting with 6-9.': 'चरण 2: मोबाइल नंबर 6-9 से शुरू होने वाले 10 अंकों का होना चाहिए।',
            'Step 3': 'चरण 3',
            'Step 3: Route must be picked before choosing date.': 'चरण 3: तिथि चुनने से पहले रूट चुनना आवश्यक है।',
            'Step 4': 'चरण 4',
            'Step 4: Journey date cannot be in the past.': 'चरण 4: यात्रा की तिथि पिछले दिनों की नहीं हो सकती।',
            'Ticket Reserved Successfully': 'टिकट सफलतापूर्वक आरक्षित हुआ',
            'Saved to Your Personal History': 'आपके व्यक्तिगत इतिहास में सहेजा गया',
            'Passenger:': 'यात्री:',
            'Mobile:': 'मोबाइल:',
            'Train:': 'ट्रेन:',
            'Date:': 'तिथि:',
            'Class & Quota:': 'श्रेणी और कोटा:',
            'Train Class:': 'ट्रेन श्रेणी:',
            'Total Fare Paid:': 'कुल भुगतान किराया:',
            'View My Booked Tickets →': 'मेरे बुक किए गए टिकट देखें →',
            'Open My Bookings ➔': 'मेरी बुकिंग खोलें ➔',
            'Book New Ticket': 'नया टिकट बुक करें',
            '+ Book New Ticket': '+ नया टिकट बुक करें',

            // Railway Records Dashboard (views/booking-data.html)
            'Indian Railways Online Reservation Records & Master Travel Dataset': 'भारतीय रेलवे ऑनलाइन आरक्षण रिकॉर्ड्स और मास्टर यात्रा डेटासेट',
            'Total System Reservations:': 'कुल सिस्टम आरक्षण:',
            'Total System Revenue:': 'कुल सिस्टम राजस्व:',
            'Station Master Administrative Control Panel (Admin Mode)': 'स्टेशन मास्टर प्रशासनिक नियंत्रण पैनल (एडमिन मोड)',
            'Select Railway Division:': 'रेलवे मंडल चुनें:',
            'All Divisions (5 Systems)': 'सभी मंडल (5 प्रणालियाँ)',
            'Division Station Master:': 'मंडल स्टेशन मास्टर:',
            'Filter by User Account:': 'उपयोगकर्ता खाते के अनुसार फ़िल्टर करें:',
            'All Users': 'सभी उपयोगकर्ता',
            'Search PNR, Passenger, Train...': 'PNR, यात्री या ट्रेन खोजें...',
            'All Classes': 'सभी श्रेणियाँ',
            'Show:': 'दिखाएँ:',
            '10 entries': '10 प्रविष्टियाँ',
            '15 entries': '15 प्रविष्टियाँ',
            '25 entries': '25 प्रविष्टियाँ',
            '50 entries': '50 प्रविष्टियाँ',
            'PNR': 'PNR',
            'Passenger Name': 'यात्री का नाम',
            'Division': 'मंडल',
            'Train & Route': 'ट्रेन और रूट',
            'Class': 'श्रेणी',
            'Quota': 'कोटा',
            'Date': 'तिथि',
            'Coach/Seat': 'कोच/सीट',
            'Fare': 'किराया',
            'Status': 'स्थिति',
            'Actions': 'कार्रवाइयाँ',
            'Showing': 'दिखा रहे हैं',
            'to': 'से',
            'of': 'में से',
            'results (Page': 'परिणाम (पृष्ठ',
            'per page': 'प्रति पृष्ठ',
            '« Previous': '« पिछला',
            'Next »': 'अगला »',
            'Close': 'बंद करें',
            'Edit in Portal': 'पोर्टल में संपादित करें',
            'Open Full Portal View →': 'पूर्ण पोर्टल दृश्य खोलें →',
            'Open in phpMyAdmin': 'phpMyAdmin में खोलें',
            'Open Admin Panel (Laravel Hub) ↗': 'एडमिन पैनल खोलें (लारवेल हब) ↗',
            'Login Required to View Railway Records': 'रेलवे रिकॉर्ड देखने के लिए लॉगिन आवश्यक है',
            'You haven\'t filled any reservation forms yet': 'आपने अभी तक कोई आरक्षण फॉर्म नहीं भरा है',
            '+ Book Your First Ticket': '+ अपना पहला टिकट बुक करें',
            'Read-Only Mode:': 'केवल-पठनीय मोड:',
            'Master Access:': 'मास्टर एक्सेस:',
            'Station Master (Admin)': 'स्टेशन मास्टर (एडमिन)',
            'Switch to Admin Panel': 'एडमिन पैनल पर स्विच करें',
            'Viva Account Switcher:': 'वाइवा खाता स्विचर:',
            'Switch profiles to verify user privacy & minimum 100 entries:': 'उपयोगकर्ता गोपनीयता और न्यूनतम 100 प्रविष्टियाँ जांचने के लिए प्रोफ़ाइल बदलें:',
            'Sign in as a student (or register a new account) on Home to view your bookings, or authenticate as Station Master for Admin Panel access.': 'अपनी बुकिंग देखने के लिए छात्र के रूप में लॉगिन करें, या एडमिन पैनल के लिए स्टेशन मास्टर के रूप में सत्यापित करें।',
            'Sign Up': 'साइन अप',
            'Station Master Login': 'स्टेशन मास्टर लॉगिन',
            'Sync Now': 'सिंक करें',
            'Unified DB Live': 'यूनिफाइड DB लाइव',
            'Local Cache': 'लोकल कैश',
            'Personal Railway Dashboard:': 'व्यक्तिगत रेलवे डैशबोर्ड:',
            'Member Profile:': 'सदस्य प्रोफ़ाइल:',
            'Non-Editable Railway Portal Form — PNR:': 'केवल-पठनीय रेलवे पोर्टल फॉर्म — PNR:',
            'Showing only your personal reservations': 'केवल आपके व्यक्तिगत आरक्षण दिखाए जा रहे हैं',
            '1A (First AC)': '1A (प्रथम एसी)',
            '2A (Second AC)': '2A (द्वितीय एसी)',
            '3A (Third AC)': '3A (तृतीय एसी)',
            'SL (Sleeper)': 'SL (स्लीपर)',
            'CC (Chair Car)': 'CC (चेयर कार)',
            'EC (Executive CC)': 'EC (एग्जीक्यूटिव CC)',

            // Modals, Laravel Hub & phpMyAdmin UI Titles
            'Sign In to Portal': 'पोर्टल में साइन इन करें',
            'Register New Student (Sign Up)': 'नया छात्र पंजीकरण (साइन अप)',
            'Station Master Authentication Required': 'स्टेशन मास्टर प्रमाणीकरण आवश्यक',
            'Unlock Admin Panel': 'एडमिन पैनल अनलॉक करें',
            'Indian Railways Multi-Division Portal (Laravel Hub)': 'भारतीय रेलवे मल्टी-डिवीजन पोर्टल (लारवेल हब)',
            'Indian Railways Multi-Division Administrative Portal': 'भारतीय रेलवे मल्टी-डिवीजन प्रशासनिक पोर्टल',
            'College Portal': 'कॉलेज पोर्टल',
            'Inspect Tables in phpMyAdmin': 'phpMyAdmin में टेबल देखें',
            'Total Primary Users': 'कुल प्राथमिक उपयोगकर्ता',
            'Railway Systems (Divisions)': 'रेलवे प्रणालियाँ (मंडल)',
            'Browse': 'ब्राउज़ करें',
            'Structure': 'संरचना',
            'SQL': 'SQL',
            'Search': 'खोजें',
            'Insert': 'डालें',
            'Export': 'निर्यात करें',
            'Operations': 'संचालन',
            'Table': 'तालिका',
            'Rows': 'पंक्तियाँ',
            'Size': 'आकार',
            'Action': 'कार्य',
            'Go': 'चलाएँ',
            'Return to Portal': 'पोर्टल पर लौटें'
        },
        gu: {
            // Header & Top Bar
            'Welcome to Group-10 Webpage': 'ગ્રુપ-10 વેબપેજમાં આપનું સ્વાગત છે',
            'Government MCA College, Maninagar — Web Technology Practicals & Projects': 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર — વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ અને પ્રોજેક્ટ્સ',
            'Academic Year 2025–2026 | Master of Computer Applications (MCA) — Semester 1': 'શૈક્ષણિક વર્ષ 2025–2026 | માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — સેમેસ્ટર 1',
            'Guest': 'મહેમાન',
            'Not Logged In': 'લૉગ ઇન નથી',
            'Login': 'લૉગિન',
            'Logout': 'લૉગઆઉટ',
            'Admin Panel': 'એડમિન પેનલ',
            'Admin': 'એડમિન',
            'MCA Sem 1': 'MCA સેમ 1',
            'GMCA Portal': 'GMCA પોર્ટલ',
            'Navigation Menu': 'નેવિગેશન મેનૂ',
            'Close Menu': 'મેનૂ બંધ કરો',

            // Navigation Menus & Dropdowns
            'Home': 'હોમ',
            'About Us': 'અમારા વિશે',
            'About Us ▾': 'અમારા વિશે ▾',
            'All Team Overview': 'સમગ્ર ટીમ પરિચય',
            'Practicals': 'પ્રેક્ટિકલ્સ',
            'Practicals ▾': 'પ્રેક્ટિકલ્સ ▾',
            'Practical 1 (HTML Webpage)': 'પ્રેક્ટિકલ 1 (HTML વેબપેજ)',
            'Practical 2 (HTML & CSS Webpage)': 'પ્રેક્ટિકલ 2 (HTML અને CSS વેબપેજ)',
            'Practical 3 (Railway Portal)': 'પ્રેક્ટિકલ 3 (રેલવે પોર્ટલ)',
            'Practical 4 (Interactive Calculator)': 'પ્રેક્ટિકલ 4 (ઇન્ટરેક્ટિવ કેલ્ક્યુલેટર)',
            'Railway Records': 'રેલવે રેકોર્ડ્સ',
            'PHP Practicals (9, 10, 11, 12)': 'PHP પ્રેક્ટિકલ્સ (9, 10, 11, 12)',
            'PHP Practicals': 'PHP પ્રેક્ટિકલ્સ',
            'PHP Practicals ▾': 'PHP પ્રેક્ટિકલ્સ ▾',
            'phpMyAdmin': 'phpMyAdmin',
            'Sign In': 'સાઇન ઇન',
            'Monochrome': 'મોનોક્રોમ',
            'Monochrome: ON': 'મોનોક્રોમ: ચાલુ',
            'Colorblind': 'કલરબ્લાઇન્ડ',

            // PHP Practicals Mega Menu & Practical Titles
            '9. PHP Basics': '9. PHP મૂળભૂત બાબતો',
            '9.1 Max of 3 Numbers': '9.1 ત્રણ સંખ્યાઓમાં મહત્તમ',
            '9.2 Print 1 to N': '9.2 1 થી N સુધી પ્રિન્ટ કરો',
            '9.2 Print 1 to N Numbers': '9.2 1 થી N સંખ્યાઓ પ્રિન્ટ કરો',
            '9.3 3 Pyramid Patterns': '9.3 ત્રણ પિરામિડ પેટર્ન',
            '9.3 Three Pyramid Patterns': '9.3 ત્રણ પિરામિડ પેટર્ન',
            '10. PHP Array': '10. PHP એરે',
            '10.1 Array Operations': '10.1 એરે ઓપરેશન્સ',
            '10.1 Array Operations (4 Tasks)': '10.1 એરે ઓપરેશન્સ (4 કાર્યો)',
            '10.2 String Name & Size': '10.2 સ્ટ્રિંગ નામ અને કદ',
            '10.2 String Name & Size (Arg)': '10.2 સ્ટ્રિંગ નામ અને લંબાઈ (આર્ગ્યુમેન્ટ)',
            '11. Control Structures': '11. નિયંત્રણ માળખાં',
            '11.1 Max & Min Number': '11.1 મહત્તમ અને લઘુત્તમ સંખ્યા',
            '11.1 Max & Min Numbers': '11.1 મહત્તમ અને લઘુત્તમ સંખ્યાઓ',
            '11.2 Date/Time & Greeting': '11.2 તારીખ/સમય અને શુભેચ્છા',
            '11.3 User Profile & Form': '11.3 વપરાશકર્તા પ્રોફાઇલ અને ફોર્મ',
            '11.3 User Profile Form ($_POST)': '11.3 વપરાશકર્તા પ્રોફાઇલ ફોર્મ',
            '11.4 String Functions (5 Tasks)': '11.4 સ્ટ્રિંગ ફંક્શન્સ (5 કાર્યો)',
            '12. Database & CRUD': '12. ડેટાબેઝ અને CRUD',
            '12. PHP Database Connection': '12. PHP ડેટાબેઝ કનેક્શન',
            '12.0 DB Connection Guide': '12.0 ડેટાબેઝ કનેક્શન માર્ગદર્શિકા',
            '12.0 DB Connection & Schema': '12.0 ડેટાબેઝ કનેક્શન અને સ્કીમા',
            '12.1 Index Auth & Session': '12.1 ઇન્ડેક્સ લોગિન અને સેશન',
            '12.1 Index Login & Session': '12.1 ઇન્ડેક્સ લોગિન અને સેશન',
            '12.2 Railway Reservation': '12.2 રેલવે રિઝર્વેશન',
            '12.2 Railway Reservation (Main Form)': '12.2 રેલવે રિઝર્વેશન (મુખ્ય ફોર્મ)',
            '12.3 Railway Records (CRUD)': '12.3 રેલવે રેકોર્ડ્સ (CRUD)',
            '12.3 Railway Bookings (Personal CRUD)': '12.3 રેલવે બુકિંગ્સ (ખાનગી CRUD)',
            '12.4 phpMyAdmin (Cloud DB)': '12.4 phpMyAdmin (ડેટાબેઝ એક્સપ્લોરર)',
            'Government MCA College, Maninagar • WTP Practical Series 9 to 12': 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર • WTP પ્રેક્ટિકલ શ્રેણી 9 થી 12',
            'Open All-in-One PHP Interactive Hub →': 'ઓલ-ઇન-વન PHP ઇન્ટરેક્ટિવ હબ ખોલો →',
            'All-in-One PHP Interactive Lab Hub (Practicals 9, 10, 11, 12)': 'ઓલ-ઇન-વન PHP ઇન્ટરેક્ટિવ લેબ હબ (પ્રેક્ટિકલ્સ 9, 10, 11, 12)',
            'PHP Practicals Hub': 'PHP પ્રેક્ટિકલ્સ હબ',

            // Home Landing Page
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

            // About & Member Profile Pages
            'Group 10 Team Members & Academic Roles': 'ગ્રુપ 10 ટીમ સભ્યો અને શૈક્ષણિક ભૂમિકાઓ',
            'Full Profile →': 'પૂર્ણ પ્રોફાઇલ જુઓ →',
            'Responsibilities:': 'જવાબદારીઓ:',
            'View Full Profile': 'પૂર્ણ પ્રોફાઇલ જુઓ',
            'Enrollment No:': 'નોંધણી નંબર:',
            'College:': 'કૉલેજ:',
            'Government MCA College, Maninagar (K.K. Shastri Campus)': 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર (કે.કે. શાસ્ત્રી કેમ્પસ)',
            'Program:': 'અભ્યાસક્રમ:',
            'Master of Computer Applications (MCA) — Semester 1': 'માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — સેમેસ્ટર 1',
            'Email:': 'ઈમેલ:',
            'Bio:': 'પરિચય:',
            '← All Members': '← બધા સભ્યો',
            'Railway Booking Portal →': 'રેલવે બુકિંગ પોર્ટલ →',

            // Practical 1, 2, 4 Pages
            'Practical 1': 'પ્રેક્ટિકલ 1',
            'Practical 1: Basic HTML Webpage (Table Layout)': 'પ્રેક્ટિકલ 1: બેઝિક HTML વેબપેજ (ટેબલ લેઆઉટ)',
            'Embedded Practical 1 Preview': 'એમ્બેડેડ પ્રેક્ટિકલ 1 પૂર્વાવલોકન',
            'Open Standalone in New Tab ↗': 'નવા ટેબમાં અલગથી ખોલો ↗',
            'Practical 2': 'પ્રેક્ટિકલ 2',
            'Practical 2: HTML & CSS Webpage & Profiles': 'પ્રેક્ટિકલ 2: HTML અને CSS વેબપેજ અને પ્રોફાઇલ્સ',
            'Embedded Practical 2 Showcase': 'એમ્બેડેડ પ્રેક્ટિકલ 2 પ્રદર્શન',
            'Practical 4': 'પ્રેક્ટિકલ 4',
            'Practical 4: Interactive Keyboard Calculator': 'પ્રેક્ટિકલ 4: ઇન્ટરેક્ટિવ કીબોર્ડ કેલ્ક્યુલેટર',
            'Objective:': 'હેતુ:',
            'Recent Calculations:': 'તાજેતરની ગણતરીઓ:',
            'Keyboard & Numpad Controls Active:': 'કીબોર્ડ અને નમપેડ નિયંત્રણ સક્રિય:',
            'Operations:': 'ગણતરીઓ:',
            'Evaluate:': 'પરિણામ:',
            'Clear:': 'સાફ કરો:',
            'Delete:': 'કાઢો:',

            // Practical 3: Indian Railways Booking Portal (Everything)
            'Practical 3': 'પ્રેક્ટિકલ 3',
            'Practical 3: Indian Railways Booking Portal': 'પ્રેક્ટિકલ 3: ભારતીય રેલવે બુકિંગ પોર્ટલ',
            'Practical 3: Indian Railways Booking Portal — Edit Reservation': 'પ્રેક્ટિકલ 3: ભારતીય રેલવે બુકિંગ પોર્ટલ — રિઝર્વેશન સુધારો',
            'Practical 3: Indian Railways Booking Portal — View Reservation': 'પ્રેક્ટિકલ 3: ભારતીય રેલવે બુકિંગ પોર્ટલ — રિઝર્વેશન જુઓ',
            'Interactive Web App': 'ઇન્ટરેક્ટિવ વેબ એપ',
            'View Saved Reservations Table →': 'સાચવેલ રિઝર્વેશન ટેબલ જુઓ →',
            'Ticket Reservation Form': 'ટિકિટ રિઝર્વેશન ફોર્મ',
            'Editable Railway Portal Form (Update Mode)': 'સુધારી શકાય તેવું રેલવે પોર્ટલ ફોર્મ (અપડેટ મોડ)',
            'Non-Editable Railway Portal Form (Read-Only Mode)': 'માત્ર વાંચવા માટેનું રેલવે પોર્ટલ ફોર્મ',
            'View Only Mode': 'માત્ર જોવાનો મોડ',
            'Edit Mode': 'સુધારા મોડ',
            '← Back to Saved Records': '← સાચવેલા રેકોર્ડ્સ પર પાછા જાઓ',
            'Switch to Edit Mode': 'સુધારા મોડ પર જાઓ',
            'Booking under account:': 'આ ખાતા હેઠળ બુકિંગ:',
            'Primary Passenger Full Name:': 'મુખ્ય મુસાફરનું પૂરું નામ:',
            'Enter full name (alphabets only, e.g. Vaibhav Senjaliya)': 'પૂરું નામ દાખલ કરો (માત્ર અક્ષરો)',
            'Mobile Number (10 digits):': 'મોબાઇલ નંબર (10 અંક):',
            '10-digit Indian mobile (starts with 6, 7, 8, 9)': '10 અંકનો ભારતીય મોબાઇલ નંબર (6, 7, 8, 9 થી શરૂ)',
            'Select Express Train Route:': 'એક્સપ્રેસ ટ્રેન રૂટ પસંદ કરો:',
            '-- Select Train Route --': '-- ટ્રેન રૂટ પસંદ કરો --',
            'Journey Date:': 'મુસાફરીની તારીખ:',
            'Select Travel Class:': 'મુસાફરી શ્રેણી પસંદ કરો:',
            'Sleeper (SL) - ₹500 base': 'સ્લીપર (SL) - ₹500 બેઝ',
            'AC 3 Tier (3A) - ₹1200 base': 'AC 3 ટિયર (3A) - ₹1200 બેઝ',
            'AC 2 Tier (2A) - ₹1800 base': 'AC 2 ટિયર (2A) - ₹1800 બેઝ',
            'Executive / 1st AC (1A) - ₹3000 base': 'એક્ઝિક્યુટિવ / પ્રથમ AC (1A) - ₹3000 બેઝ',
            'Quota Type:': 'ક્વોટા પ્રકાર:',
            'General (GN)': 'સામાન્ય (GN)',
            'Tatkal (TQ +30%)': 'તત્કાલ (TQ +30%)',
            'Premium Tatkal (PT +50%)': 'પ્રીમિયમ તત્કાલ (PT +50%)',
            'Ladies (LD)': 'મહિલા (LD)',
            'Number of Passengers (1-6):': 'મુસાફરોની સંખ્યા (1-6):',
            'Confirm Ticket & Save to System': 'ટિકિટ કન્ફર્મ કરો અને સિસ્ટમમાં સાચવો',
            'Save Changes & Update Reservation': 'ફેરફારો સાચવો અને રિઝર્વેશન અપડેટ કરો',
            'Edit This Reservation': 'આ રિઝર્વેશન સુધારો',
            'Cancel': 'રદ કરો',
            'Cancel & Return': 'રદ કરો અને પાછા જાઓ',
            'Dynamic Fare Estimation': 'ડાયનેમિક ભાડા અંદાજ',
            'Live calculation using AngularJS 2-way binding:': 'લાઇવ ભાડા ગણતરી:',
            'Class Multiplier:': 'શ્રેણી ગુણક:',
            'Quota Multiplier:': 'ક્વોટા ગુણક:',
            'Passengers:': 'મુસાફરો:',
            'Total Estimated Fare': 'કુલ અંદાજિત ભાડું',
            'Real-time Validation Rules:': 'રીઅલ-ટાઇમ ચકાસણી નિયમો:',
            'Step 1 (Mandatory First)': 'પગલું 1 (ફરજિયાત પ્રથમ)',
            'Step 1: Passenger Name strictly alphabetic (no digits).': 'પગલું 1: મુસાફરનું નામ ફક્ત અક્ષરોમાં હોવું જોઈએ.',
            'Step 2': 'પગલું 2',
            'Step 2: Mobile must be 10 digits starting with 6-9.': 'પગલું 2: મોબાઇલ 6-9 થી શરૂ થતો 10 અંકનો હોવો જોઈએ.',
            'Step 3': 'પગલું 3',
            'Step 3: Route must be picked before choosing date.': 'પગલું 3: તારીખ પસંદ કરતા પહેલા રૂટ પસંદ કરો.',
            'Step 4': 'પગલું 4',
            'Step 4: Journey date cannot be in the past.': 'પગલું 4: મુસાફરીની તારીખ ભૂતકાળની ન હોઈ શકે.',
            'Ticket Reserved Successfully': 'ટિકિટ સફળતાપૂર્વક બુક થઈ ગઈ',
            'Saved to Your Personal History': 'તમારા ખાનગી ઇતિહાસમાં સાચવ્યું',
            'Passenger:': 'મુસાફર:',
            'Mobile:': 'મોબાઇલ:',
            'Train:': 'ટ્રેન:',
            'Date:': 'તારીખ:',
            'Class & Quota:': 'શ્રેણી અને ક્વોટા:',
            'Train Class:': 'ટ્રેન શ્રેણી:',
            'Total Fare Paid:': 'કુલ ચૂકવેલ ભાડું:',
            'View My Booked Tickets →': 'મારી બુક કરેલ ટિકિટો જુઓ →',
            'Open My Bookings ➔': 'મારી બુકિંગ્સ ખોલો ➔',
            'Book New Ticket': 'નવી ટિકિટ બુક કરો',
            '+ Book New Ticket': '+ નવી ટિકિટ બુક કરો',

            // Railway Records Dashboard (views/booking-data.html)
            'Indian Railways Online Reservation Records & Master Travel Dataset': 'ભારતીય રેલવે ઓનલાઈન રિઝર્વેશન રેકોર્ડ્સ અને માસ્ટર ડેટાસેટ',
            'Total System Reservations:': 'કુલ સિસ્ટમ બુકિંગ્સ:',
            'Total System Revenue:': 'કુલ સિસ્ટમ આવક:',
            'Station Master Administrative Control Panel (Admin Mode)': 'સ્ટેશન માસ્ટર વહીવટી નિયંત્રણ પેનલ (એડમિન મોડ)',
            'Select Railway Division:': 'રેલવે ડિવિઝન પસંદ કરો:',
            'All Divisions (5 Systems)': 'બધા ડિવિઝન (5 સિસ્ટમ્સ)',
            'Division Station Master:': 'ડિવિઝન સ્ટેશન માસ્ટર:',
            'Filter by User Account:': 'વપરાશકર્તા ખાતા મુજબ ફિલ્ટર કરો:',
            'All Users': 'બધા વપરાશકર્તાઓ',
            'Search PNR, Passenger, Train...': 'PNR, મુસાફર અથવા ટ્રેન શોધો...',
            'All Classes': 'બધી શ્રેણીઓ',
            'Show:': 'બતાવો:',
            '10 entries': '10 એન્ટ્રીઓ',
            '15 entries': '15 એન્ટ્રીઓ',
            '25 entries': '25 એન્ટ્રીઓ',
            '50 entries': '50 એન્ટ્રીઓ',
            'PNR': 'PNR',
            'Passenger Name': 'મુસાફરનું નામ',
            'Division': 'ડિવિઝન',
            'Train & Route': 'ટ્રેન અને રૂટ',
            'Class': 'શ્રેણી',
            'Quota': 'ક્વોટા',
            'Date': 'તારીખ',
            'Coach/Seat': 'કોચ/સીટ',
            'Fare': 'ભાડું',
            'Status': 'સ્થિતિ',
            'Actions': 'ક્રિયાઓ',
            'Showing': 'બતાવી રહ્યા છીએ',
            'to': 'થી',
            'of': 'માંથી',
            'results (Page': 'પરિણામો (પેજ',
            'per page': 'દરેક પેજ પર',
            '« Previous': '« પાછલું',
            'Next »': 'આગલું »',
            'Close': 'બંધ કરો',
            'Edit in Portal': 'પોર્ટલમાં સુધારો',
            'Open Full Portal View →': 'પૂર્ણ પોર્ટલ વ્યૂ ખોલો →',
            'Open in phpMyAdmin': 'phpMyAdmin માં ખોલો',
            'Open Admin Panel (Laravel Hub) ↗': 'એડમિન પેનલ ખોલો (લારાવેલ હબ) ↗',
            'Login Required to View Railway Records': 'રેલવે રેકોર્ડ્સ જોવા લૉગિન જરૂરી છે',
            'You haven\'t filled any reservation forms yet': 'તમે હજુ સુધી કોઈ રિઝર્વેશન ફોર્મ ભર્યું નથી',
            '+ Book Your First Ticket': '+ તમારી પ્રથમ ટિકિટ બુક કરો',
            'Read-Only Mode:': 'માત્ર વાંચવા માટે:',
            'Master Access:': 'માસ્ટર એક્સેસ:',
            'Station Master (Admin)': 'સ્ટેશન માસ્ટર (એડમિન)',
            'Switch to Admin Panel': 'એડમિન પેનલ પર જાઓ',
            'Viva Account Switcher:': 'વાઇવા એકાઉન્ટ સ્વિચર:',
            'Switch profiles to verify user privacy & minimum 100 entries:': 'વપરાશકર્તા ગોપનીયતા અને ઓછામાં ઓછી 100 એન્ટ્રીઓ ચકાસવા પ્રોફાઇલ બદલો:',
            'Sign in as a student (or register a new account) on Home to view your bookings, or authenticate as Station Master for Admin Panel access.': 'તમારી બુકિંગ્સ જોવા વિદ્યાર્થી તરીકે લૉગિન કરો, અથવા એડમિન પેનલ માટે સ્ટેશન માસ્ટર તરીકે લૉગિન કરો.',
            'Sign Up': 'સાઇન અપ',
            'Station Master Login': 'સ્ટેશન માસ્ટર લૉગિન',
            'Sync Now': 'સિંક કરો',
            'Unified DB Live': 'યુનિફાઇડ DB લાઇવ',
            'Local Cache': 'લોકલ કેશ',
            'Personal Railway Dashboard:': 'વ્યક્તિગત રેલવે ડેશબોર્ડ:',
            'Member Profile:': 'સભ્ય પ્રોફાઇલ:',
            'Non-Editable Railway Portal Form — PNR:': 'માત્ર વાંચવા માટેનું રેલવે પોર્ટલ ફોર્મ — PNR:',
            'Showing only your personal reservations': 'ફક્ત તમારા ખાનગી રિઝર્વેશન બતાવવામાં આવે છે',
            '1A (First AC)': '1A (પ્રથમ AC)',
            '2A (Second AC)': '2A (દ્વિતીય AC)',
            '3A (Third AC)': '3A (તૃતીય AC)',
            'SL (Sleeper)': 'SL (સ્લીપર)',
            'CC (Chair Car)': 'CC (ચેર કાર)',
            'EC (Executive CC)': 'EC (એક્ઝિક્યુટિવ CC)',

            // Modals, Laravel Hub & phpMyAdmin UI Titles
            'Sign In to Portal': 'પોર્ટલમાં સાઇન ઇન કરો',
            'Register New Student (Sign Up)': 'નવો વિદ્યાર્થી નોંધણી (સાઇન અપ)',
            'Station Master Authentication Required': 'સ્ટેશન માસ્ટર પ્રમાણીકરણ જરૂરી',
            'Unlock Admin Panel': 'એડમિન પેનલ અનલૉક કરો',
            'Indian Railways Multi-Division Portal (Laravel Hub)': 'ભારતીય રેલવે મલ્ટી-ડિવિઝન પોર્ટલ (લારાવેલ હબ)',
            'Indian Railways Multi-Division Administrative Portal': 'ભારતીય રેલવે મલ્ટી-ડિવિઝન વહીવટી પોર્ટલ',
            'College Portal': 'કૉલેજ પોર્ટલ',
            'Inspect Tables in phpMyAdmin': 'phpMyAdmin માં ટેબલ્સ જુઓ',
            'Total Primary Users': 'કુલ મુખ્ય વપરાશકર્તાઓ',
            'Railway Systems (Divisions)': 'રેલવે સિસ્ટમ્સ (ડિવિઝન)',
            'Browse': 'બ્રાઉઝ કરો',
            'Structure': 'માળખું',
            'SQL': 'SQL',
            'Search': 'શોધો',
            'Insert': 'ઉમેરો',
            'Export': 'એક્સપોર્ટ કરો',
            'Operations': 'કામગીરી',
            'Table': 'ટેબલ',
            'Rows': 'પંક્તિઓ',
            'Size': 'કદ',
            'Action': 'ક્રિયા',
            'Go': 'ચલાવો',
            'Return to Portal': 'પોર્ટલ પર પાછા જાઓ'
        }
    };

    var origTextMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var origPlaceholderMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var origTitleText = document.title;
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

    // Lookup exact match or strip leading/trailing decorative emojis/arrows to translate cleanly
    function lookupTranslation(rawTrimmed, dict) {
        if (!rawTrimmed) return null;
        if (dict[rawTrimmed]) return dict[rawTrimmed];

        // Match leading emoji/symbol prefix like "🌐 All Divisions (5 Systems)" or "✏️ Edit in Portal"
        var m = rawTrimmed.match(/^([\u2190-\u2BFF\uFE0F\u200D\uD83C-\uDBFF\uDC00-\uDFFF•\s]+)?(.+?)([\s→➔↗]*)$/);
        if (m) {
            var prefix = m[1] || '';
            var core = (m[2] || '').trim();
            var suffix = m[3] || '';
            if (dict[core]) return prefix + dict[core] + suffix;
        }

        // Composite "Label: dynamic value" (e.g. "Personal Railway Dashboard: Vaibhav Senjaliya")
        var colonIdx = rawTrimmed.indexOf(':');
        if (colonIdx > 0 && colonIdx < rawTrimmed.length - 1) {
            var head = rawTrimmed.slice(0, colonIdx + 1).trim();
            var tail = rawTrimmed.slice(colonIdx + 1);
            var hHit = lookupTranslation(head, dict);
            if (hHit) return hHit + tail;
        }

        // Composite bullet items like "A • B"
        if (rawTrimmed.indexOf('•') !== -1) {
            var changed = false;
            var parts = rawTrimmed.split('•').map(function (p) {
                var tp = p.trim();
                var hit = dict[tp];
                if (hit) { changed = true; return hit; }
                return tp;
            });
            if (changed) return parts.join(' • ');
        }
        return null;
    }

    function shouldSkipElement(el) {
        if (!el || !el.tagName) return true;
        var tag = el.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE' || tag === 'TEXTAREA') {
            return true;
        }
        // Keep PHP practical code/outputs & database data cells untouched (except buttons/links inside them)
        if (el.closest) {
            if (el.closest('pre, code, .code-preview, .php-code-box, .php-output-box, .ide-code-pane, .ide-output-pane, [data-no-i18n], .g10-lang-switcher')) {
                return true;
            }
            if (el.closest('tbody td') && !el.closest('button, a')) {
                return true;
            }
        }
        return false;
    }

    function translateDom(rootNode, lang) {
        if (!rootNode || !origTextMap) return;
        var dict = DICT[lang] || {};

        // 1. Text Nodes
        var walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var parent = node.parentElement;
            if (shouldSkipElement(parent)) continue;
            var raw = node.nodeValue;
            if (!raw || !raw.trim() || raw.indexOf('{{') !== -1) continue;

            if (!origTextMap.has(node)) {
                origTextMap.set(node, raw);
            }
            var base = origTextMap.get(node);
            if (lang === 'en') {
                if (node.nodeValue !== base) node.nodeValue = base;
                continue;
            }
            var trimmed = base.trim();
            var translated = lookupTranslation(trimmed, dict);
            if (translated) {
                var leading = base.match(/^\s*/)[0];
                var trailing = base.match(/\s*$/)[0];
                var nextVal = leading + translated + trailing;
                if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
            } else if (node.nodeValue !== base) {
                node.nodeValue = base;
            }
        }

        // 2. Placeholders on <input>
        if (origPlaceholderMap && rootNode.querySelectorAll) {
            rootNode.querySelectorAll('input[placeholder]').forEach(function (inp) {
                var ph = inp.getAttribute('placeholder') || '';
                if (!ph || ph.indexOf('{{') !== -1) return;
                if (!origPlaceholderMap.has(inp)) {
                    origPlaceholderMap.set(inp, ph);
                }
                var basePh = origPlaceholderMap.get(inp);
                if (lang === 'en') {
                    if (ph !== basePh) inp.setAttribute('placeholder', basePh);
                    return;
                }
                var tPh = lookupTranslation(basePh.trim(), dict);
                if (tPh && ph !== tPh) {
                    inp.setAttribute('placeholder', tPh);
                } else if (!tPh && ph !== basePh) {
                    inp.setAttribute('placeholder', basePh);
                }
            });
        }

        // 3. Document <title>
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
            translateDom(document.body, getLang());
            syncControls();
        } finally {
            isApplying = false;
        }
    }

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
