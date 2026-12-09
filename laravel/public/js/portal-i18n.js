/**
 * portal-i18n.js - Site-wide Laravel Localization UI Layer (synced to Laravel app()->getLocale())
 * Translates navigation dropdowns, page titles, Railway Portal & Records UI, Members & Practicals titles
 * Preserves PHP practical execution output, code blocks, and DB data rows untouched.
 */
(function () {
    'use strict';

    var DICT = {
        hi: {
            // Dropdowns & Menus
            'Practical 1 (HTML Webpage)': 'प्रैक्टिकल 1 (HTML वेबपेज)',
            'Practical 2 (HTML & CSS)': 'प्रैक्टिकल 2 (HTML और CSS)',
            'Practical 4 (Calculator)': 'प्रैक्टिकल 4 (कैलकुलेटर)',
            'Practical 7 (Academic Form)': 'प्रैक्टिकल 7 (शैक्षणिक फॉर्म)',
            'Practical 7 (Student Data)': 'प्रैक्टिकल 7 (छात्र डेटा)',
            'PHP Practicals Hub': 'PHP प्रैक्टिकल्स हब',
            '9.1 Max of 3 Values': '9.1 3 संख्याओं में अधिकतम',
            '9.2 Print 1 to N': '9.2 1 से N तक प्रिंट करें',
            '9.3 3 Types of Pyramids': '9.3 3 प्रकार के पिरामिड',
            '10.1 Array Operations': '10.1 ऐरे ऑपरेशंस',
            '10.2 String Name & Length': '10.2 स्ट्रिंग नाम और लंबाई',
            '11.1 Max & Min Numbers': '11.1 अधिकतम और न्यूनतम संख्याएँ',
            '11.2 Date/Time & Greeting': '11.2 दिनांक/समय और अभिवादन',
            '11.3 User Profile ID Card': '11.3 उपयोगकर्ता प्रोफ़ाइल आईडी कार्ड',
            '11.4 5 PHP String Functions': '11.4 5 PHP स्ट्रिंग फ़ंक्शंस',
            '12 Database CRUD Operations': '12 डेटाबेस CRUD ऑपरेशंस',
            'phpMyAdmin Database Explorer': 'phpMyAdmin डेटाबेस एक्सप्लोरर',
            'All Team Overview': 'संपूर्ण टीम अवलोकन',

            // Home Cards & Footer
            'ZONE & DIVISION': 'ज़ोन और मंडल',
            'HEADQUARTERS': 'मुख्यालय',
            'ASSIGNED STATION MASTER (ADMIN)': 'नियुक्त स्टेशन मास्टर (एडमिन)',
            'DAILY CAPACITY': 'दैनिक क्षमता',
            'Passengers': 'यात्री',
            '1-Click Switch Division (Req 6):': '1-क्लिक मंडल बदलें (Req 6):',
            'Institutional Webpage': 'संस्थागत वेबपेज',
            'Tricolor Layout & Profiles': 'तिरंगा लेआउट और प्रोफ़ाइल',
            'Indian Railways Reservation': 'भारतीय रेलवे आरक्षण',
            'Interactive Calculator': 'इंटरैक्टिव कैलकुलेटर',
            'Student Academic & Project Form': 'छात्र शैक्षणिक और प्रोजेक्ट फॉर्म',
            'PHP Practicals & CRUD API': 'PHP प्रैक्टिकल्स और CRUD API',

            // Railway Portal (booking form, fare, tickets, edit)
            'View Division Bookings': 'मंडल बुकिंग देखें',
            'Switch Railway System': 'रेलवे प्रणाली बदलें',
            'Instant PNR & E-Ticket': 'तत्काल PNR और ई-टिकट',
            'Full Passenger Name: *': 'यात्री का पूरा नाम: *',
            'Age: *': 'आयु: *',
            'Gender: *': 'लिंग: *',
            'Male': 'पुरुष',
            'Female': 'महिला',
            'Other': 'अन्य',
            '10-Digit Mobile Number: *': '10 अंकों का मोबाइल नंबर: *',
            'Select Express Train Route: *': 'एक्सप्रेस ट्रेन रूट चुनें: *',
            'Travel Class: *': 'यात्रा श्रेणी: *',
            'Quota: *': 'कोटा: *',
            'Passengers (1-6): *': 'यात्री संख्या (1-6): *',
            'Date of Journey: *': 'यात्रा की तिथि: *',
            '✔ Confirm & Generate E-Ticket': '✔ पुष्टि करें और ई-टिकट बनाएँ',
            'View All in System →': 'प्रणाली में सभी देखें →',
            'Passenger Name:': 'यात्री का नाम:',
            'Age:': 'आयु:',
            'Gender:': 'लिंग:',
            'Mobile Number:': 'मोबाइल नंबर:',
            'Travel Class:': 'यात्रा श्रेणी:',
            'Quota:': 'कोटा:',
            'Passengers:': 'यात्री:',
            'Journey Date:': 'यात्रा तिथि:',
            'Booking Status:': 'बुकिंग स्थिति:',
            'Cancel': 'रद्द करें',
            'Save Changes': 'बदलाव सहेजें',
            'Back to Bookings List': 'बुकिंग सूची पर वापस जाएँ',
            'Back to All Bookings': 'सभी बुकिंग पर वापस जाएँ',
            'Print E-Ticket Slip': 'ई-टिकट पर्ची प्रिंट करें',
            '+ Book Another Ticket': '+ एक और टिकट बुक करें',

            // Master Bookings List & Pagination
            'Home': 'होम',
            'Railway Portal': 'रेलवे पोर्टल',
            'Master Bookings Dataset': 'मास्टर बुकिंग डेटासेट',
            'Filter by User Account (Req 2):': 'खाते के अनुसार फ़िल्टर करें (Req 2):',
            '-- All Users in Database --': '-- डेटाबेस में सभी उपयोगकर्ता --',
            'Active User:': 'सक्रिय उपयोगकर्ता:',
            'Role:': 'भूमिका:',
            'Personal Bookings in DB:': 'DB में व्यक्तिगत बुकिंग:',
            'Railway Division / System (Req 6):': 'रेलवे मंडल / प्रणाली (Req 6):',
            'Search Keyword:': 'खोज शब्द:',
            'Search PNR, Name, Train...': 'PNR, नाम, ट्रेन खोजें...',
            'Status:': 'स्थिति:',
            'Per Page:': 'प्रति पृष्ठ:',
            'All Accounts': 'सभी खाते',
            'All Systems': 'सभी प्रणालियाँ',
            'All Classes': 'सभी श्रेणियाँ',
            'All Statuses': 'सभी स्थितियाँ',
            'Apply': 'लागू करें',
            'Reset': 'रीसेट करें',
            'PNR': 'PNR',
            'Passenger Name': 'यात्री का नाम',
            'Division System': 'मंडल प्रणाली',
            'Train Name & No': 'ट्रेन का नाम और नंबर',
            'Route': 'रूट',
            'Class': 'श्रेणी',
            'Quota': 'कोटा',
            'Pax': 'यात्री',
            'Journey Date': 'यात्रा तिथि',
            'Total Fare': 'कुल किराया',
            'Seat / Berth': 'सीट / बर्थ',
            'Status': 'स्थिति',
            'Actions': 'कार्रवाइयाँ',
            'View Slip': 'पर्ची देखें',
            'Edit': 'संपादित करें',
            'Cancel Ticket': 'रद्द करें',
            '« Previous': '« पिछला',
            'Next »': 'अगला »',
            'Showing': 'दिखा रहे हैं',
            'to': 'से',
            'of': 'में से',
            'results': 'परिणाम',

            // Railway Systems & Team & Practicals Titles
            '5 Distinct Indian Railways Division Systems': '5 अलग भारतीय रेलवे मंडल प्रणालियाँ',
            'Book in Active System →': 'सक्रिय प्रणाली में बुक करें →',
            'Group 10 Academic Development Team': 'ग्रुप 10 शैक्षणिक विकास टीम',
            'View Full Profile Dossier →': 'पूरी प्रोफ़ाइल देखें →',
            'Switch Account': 'खाता बदलें',
            '← Back to Team Overview': '← टीम अवलोकन पर वापस जाएँ',
            'Curricular Practicals & System Responsibilities:': 'शैक्षणिक प्रैक्टिकल्स और प्रणाली जिम्मेदारियाँ:',
            'Technology Stack & Skills:': 'टेक्नोलॉजी स्टैक और कौशल:',
            'Practical 1: Basic HTML Webpage (Table Layout & Elements)': 'प्रैक्टिकल 1: बेसिक HTML वेबपेज (टेबल लेआउट)',
            'Practical 2: HTML & CSS Box Model and Tricolor Layout': 'प्रैक्टिकल 2: HTML और CSS बॉक्स मॉडल व तिरंगा लेआउट',
            'Interactive Keypad Calculator': 'इंटरैक्टिव कीपैड कैलकुलेटर',
            'Student Academic & Project Registration Form': 'छात्र शैक्षणिक एवं प्रोजेक्ट पंजीकरण फॉर्म',
            'Practical 7 & 12: Student Academic Database Registry': 'प्रैक्टिकल 7 और 12: छात्र शैक्षणिक डेटाबेस रजिस्ट्री',
            'Interactive PHP Practicals Hub': 'इंटरैक्टिव PHP प्रैक्टिकल्स हब',
            'phpMyAdmin 5.x Live Table & SQL Explorer': 'phpMyAdmin 5.x लाइव टेबल और SQL एक्सप्लोरर',
            'Verify & Sign In': 'सत्यापित करें और साइन इन करें',
            'Remember this device': 'इस डिवाइस को याद रखें'
        },
        gu: {
            // Dropdowns & Menus
            'Practical 1 (HTML Webpage)': 'પ્રેક્ટિકલ 1 (HTML વેબપેજ)',
            'Practical 2 (HTML & CSS)': 'પ્રેક્ટિકલ 2 (HTML અને CSS)',
            'Practical 4 (Calculator)': 'પ્રેક્ટિકલ 4 (કેલ્ક્યુલેટર)',
            'Practical 7 (Academic Form)': 'પ્રેક્ટિકલ 7 (શૈક્ષણિક ફોર્મ)',
            'Practical 7 (Student Data)': 'પ્રેક્ટિકલ 7 (વિદ્યાર્થી ડેટા)',
            'PHP Practicals Hub': 'PHP પ્રેક્ટિકલ્સ હબ',
            '9.1 Max of 3 Values': '9.1 3 સંખ્યાઓમાં મહત્તમ',
            '9.2 Print 1 to N': '9.2 1 થી N સુધી પ્રિન્ટ કરો',
            '9.3 3 Types of Pyramids': '9.3 3 પ્રકારના પિરામિડ',
            '10.1 Array Operations': '10.1 એરે ઓપરેશન્સ',
            '10.2 String Name & Length': '10.2 સ્ટ્રિંગ નામ અને લંબાઈ',
            '11.1 Max & Min Numbers': '11.1 મહત્તમ અને લઘુત્તમ સંખ્યાઓ',
            '11.2 Date/Time & Greeting': '11.2 તારીખ/સમય અને શુભેચ્છા',
            '11.3 User Profile ID Card': '11.3 વપરાશકર્તા પ્રોફાઇલ ID કાર્ડ',
            '11.4 5 PHP String Functions': '11.4 5 PHP સ્ટ્રિંગ ફંક્શન્સ',
            '12 Database CRUD Operations': '12 ડેટાબેઝ CRUD ઓપરેશન્સ',
            'phpMyAdmin Database Explorer': 'phpMyAdmin ડેટાબેઝ એક્સપ્લોરર',
            'All Team Overview': 'સમગ્ર ટીમ પરિચય',

            // Home Cards & Footer
            'ZONE & DIVISION': 'ઝોન અને ડિવિઝન',
            'HEADQUARTERS': 'મુખ્ય મથક',
            'ASSIGNED STATION MASTER (ADMIN)': 'નિયુક્ત સ્ટેશન માસ્ટર (એડમિન)',
            'DAILY CAPACITY': 'દૈનિક ક્ષમતા',
            'Passengers': 'મુસાફરો',
            '1-Click Switch Division (Req 6):': '1-ક્લિક ડિવિઝન બદલો (Req 6):',
            'Institutional Webpage': 'સંસ્થાકીય વેબપેજ',
            'Tricolor Layout & Profiles': 'તિરંગા લેઆઉટ અને પ્રોફાઇલ્સ',
            'Indian Railways Reservation': 'ભારતીય રેલવે રિઝર્વેશન',
            'Interactive Calculator': 'ઇન્ટરેક્ટિવ કેલ્ક્યુલેટર',
            'Student Academic & Project Form': 'વિદ્યાર્થી શૈક્ષણિક અને પ્રોજેક્ટ ફોર્મ',
            'PHP Practicals & CRUD API': 'PHP પ્રેક્ટિકલ્સ અને CRUD API',

            // Railway Portal
            'View Division Bookings': 'ડિવિઝન બુકિંગ્સ જુઓ',
            'Switch Railway System': 'રેલવે સિસ્ટમ બદલો',
            'Instant PNR & E-Ticket': 'ત્વરિત PNR અને ઈ-ટિકિટ',
            'Full Passenger Name: *': 'મુસાફરનું પૂરું નામ: *',
            'Age: *': 'ઉંમર: *',
            'Gender: *': 'જાતિ: *',
            'Male': 'પુરુષ',
            'Female': 'સ્ત્રી',
            'Other': 'અન્ય',
            '10-Digit Mobile Number: *': '10 અંકનો મોબાઇલ નંબર: *',
            'Select Express Train Route: *': 'એક્સપ્રેસ ટ્રેન રૂટ પસંદ કરો: *',
            'Travel Class: *': 'મુસાફરી શ્રેણી: *',
            'Quota: *': 'ક્વોટા: *',
            'Passengers (1-6): *': 'મુસાફરો (1-6): *',
            'Date of Journey: *': 'મુસાફરીની તારીખ: *',
            '✔ Confirm & Generate E-Ticket': '✔ કન્ફર્મ કરો અને ઈ-ટિકિટ બનાવો',
            'View All in System →': 'સિસ્ટમમાં બધું જુઓ →',
            'Passenger Name:': 'મુસાફરનું નામ:',
            'Age:': 'ઉંમર:',
            'Gender:': 'જાતિ:',
            'Mobile Number:': 'મોબાઇલ નંબર:',
            'Travel Class:': 'મુસાફરી શ્રેણી:',
            'Quota:': 'ક્વોટા:',
            'Passengers:': 'મુસાફરો:',
            'Journey Date:': 'મુસાફરી તારીખ:',
            'Booking Status:': 'બુકિંગ સ્થિતિ:',
            'Cancel': 'રદ કરો',
            'Save Changes': 'ફેરફારો સાચવો',
            'Back to Bookings List': 'બુકિંગ યાદી પર પાછા જાઓ',
            'Back to All Bookings': 'બધી બુકિંગ્સ પર પાછા જાઓ',
            'Print E-Ticket Slip': 'ઈ-ટિકિટ સ્લિપ પ્રિન્ટ કરો',
            '+ Book Another Ticket': '+ બીજી ટિકિટ બુક કરો',

            // Master Bookings List & Pagination
            'Home': 'હોમ',
            'Railway Portal': 'રેલવે પોર્ટલ',
            'Master Bookings Dataset': 'માસ્ટર બુકિંગ ડેટાસેટ',
            'Filter by User Account (Req 2):': 'ખાતા મુજબ ફિલ્ટર કરો (Req 2):',
            '-- All Users in Database --': '-- ડેટાબેઝમાં બધા વપરાશકર્તાઓ --',
            'Active User:': 'સક્રિય વપરાશકર્તા:',
            'Role:': 'ભૂમિકા:',
            'Personal Bookings in DB:': 'DB માં ખાનગી બુકિંગ્સ:',
            'Railway Division / System (Req 6):': 'રેલવે ડિવિઝન / સિસ્ટમ (Req 6):',
            'Search Keyword:': 'શોધ શબ્દ:',
            'Search PNR, Name, Train...': 'PNR, નામ, ટ્રેન શોધો...',
            'Status:': 'સ્થિતિ:',
            'Per Page:': 'દરેક પેજ:',
            'All Accounts': 'બધા ખાતાઓ',
            'All Systems': 'બધી સિસ્ટમ્સ',
            'All Classes': 'બધી શ્રેણીઓ',
            'All Statuses': 'બધી સ્થિતિઓ',
            'Apply': 'લાગુ કરો',
            'Reset': 'રીસેટ કરો',
            'PNR': 'PNR',
            'Passenger Name': 'મુસાફરનું નામ',
            'Division System': 'ડિવિઝન સિસ્ટમ',
            'Train Name & No': 'ટ્રેનનું નામ અને નં.',
            'Route': 'રૂટ',
            'Class': 'શ્રેણી',
            'Quota': 'ક્વોટા',
            'Pax': 'મુસાફર',
            'Journey Date': 'મુસાફરી તારીખ',
            'Total Fare': 'કુલ ભાડું',
            'Seat / Berth': 'સીટ / બર્થ',
            'Status': 'સ્થિતિ',
            'Actions': 'ક્રિયાઓ',
            'View Slip': 'સ્લિપ જુઓ',
            'Edit': 'સુધારો',
            'Cancel Ticket': 'રદ કરો',
            '« Previous': '« પાછલું',
            'Next »': 'આગલું »',
            'Showing': 'બતાવી રહ્યા છીએ',
            'to': 'થી',
            'of': 'માંથી',
            'results': 'પરિણામો',

            // Railway Systems & Team & Practicals Titles
            '5 Distinct Indian Railways Division Systems': '5 અલગ ભારતીય રેલવે ડિવિઝન સિસ્ટમ્સ',
            'Book in Active System →': 'સક્રિય સિસ્ટમમાં બુક કરો →',
            'Group 10 Academic Development Team': 'ગ્રુપ 10 શૈક્ષણિક વિકાસ ટીમ',
            'View Full Profile Dossier →': 'પૂર્ણ પ્રોફાઇલ જુઓ →',
            'Switch Account': 'ખાતું બદલો',
            '← Back to Team Overview': '← ટીમ પરિચય પર પાછા જાઓ',
            'Curricular Practicals & System Responsibilities:': 'અભ્યાસક્રમ પ્રેક્ટિકલ્સ અને જવાબદારીઓ:',
            'Technology Stack & Skills:': 'ટેક્નોલોજી સ્ટેક અને કૌશલ્યો:',
            'Practical 1: Basic HTML Webpage (Table Layout & Elements)': 'પ્રેક્ટિકલ 1: બેઝિક HTML વેબપેજ (ટેબલ લેઆઉટ)',
            'Practical 2: HTML & CSS Box Model and Tricolor Layout': 'પ્રેક્ટિકલ 2: HTML અને CSS બોક્સ મોડેલ અને તિરંગા લેઆઉટ',
            'Interactive Keypad Calculator': 'ઇન્ટરેક્ટિવ કીપેડ કેલ્ક્યુલેટર',
            'Student Academic & Project Registration Form': 'વિદ્યાર્થી શૈક્ષણિક અને પ્રોજેક્ટ નોંધણી ફોર્મ',
            'Practical 7 & 12: Student Academic Database Registry': 'પ્રેક્ટિકલ 7 અને 12: વિદ્યાર્થી શૈક્ષણિક ડેટાબેઝ રજિસ્ટ્રી',
            'Interactive PHP Practicals Hub': 'ઇન્ટરેક્ટિવ PHP પ્રેક્ટિકલ્સ હબ',
            'phpMyAdmin 5.x Live Table & SQL Explorer': 'phpMyAdmin 5.x લાઇવ ટેબલ અને SQL એક્સપ્લોરર',
            'Verify & Sign In': 'ચકાસો અને સાઇન ઇન કરો',
            'Remember this device': 'આ ઉપકરણ યાદ રાખો'
        }
    };

    function lookup(text, dict) {
        if (!text) return null;
        if (dict[text]) return dict[text];
        var m = text.match(/^([\u2190-\u2BFF\uFE0F\u200D\uD83C-\uDBFF\uDC00-\uDFFF•✔🔍📋🔁💾🖨️\s]+)?(.+?)([\s→➔↗]*)$/);
        if (m) {
            var core = (m[2] || '').trim();
            if (dict[core]) return (m[1] || '') + dict[core] + (m[3] || '');
        }
        var colonIdx = text.indexOf(':');
        if (colonIdx > 0 && colonIdx < text.length - 1) {
            var head = text.slice(0, colonIdx + 1).trim();
            var tail = text.slice(colonIdx + 1);
            if (dict[head]) return dict[head] + tail;
        }
        return null;
    }

    function applyLaravelLocale() {
        var lang = window.__LARAVEL_LOCALE__ || 'en';
        if (lang === 'en') return;
        var dict = DICT[lang];
        if (!dict || !document.body) return;

        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var p = node.parentElement;
            if (!p || !p.tagName) continue;
            if (['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA'].indexOf(p.tagName) !== -1) continue;
            if (p.closest && p.closest('pre, code, .code-block, .php-code-box, .php-output-box, .lang-group')) continue;
            if (p.closest && p.closest('tbody td') && !p.closest('button, a')) continue;

            var raw = node.nodeValue;
            if (!raw || !raw.trim()) continue;
            var hit = lookup(raw.trim(), dict);
            if (hit) {
                var lead = raw.match(/^\s*/)[0];
                var trail = raw.match(/\s*$/)[0];
                node.nodeValue = lead + hit + trail;
            }
        }

        document.querySelectorAll('input[placeholder]').forEach(function (inp) {
            var ph = (inp.getAttribute('placeholder') || '').trim();
            var hit = lookup(ph, dict);
            if (hit) inp.setAttribute('placeholder', hit);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyLaravelLocale);
    } else {
        applyLaravelLocale();
    }
})();
