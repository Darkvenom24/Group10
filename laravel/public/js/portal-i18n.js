/**
 * portal-i18n.js - Complete Site-wide Laravel Localization UI Layer (synced to Laravel app()->getLocale())
 * Translates ALL pages, divisions, menus, titles, forms, E-tickets, Practicals 1-12 titles & Members.
 * Preserves PHP practicals code/output & raw database records untouched.
 */
(function () {
    'use strict';

    var PAIRS = {
        // Navigation Dropdowns & Badges
        'Practical 1 (HTML Webpage)': ['प्रैक्टिकल 1 (HTML वेबपेज)', 'પ્રેક્ટિકલ 1 (HTML વેબપેજ)'],
        'Practical 2 (HTML & CSS)': ['प्रैक्टिकल 2 (HTML और CSS)', 'પ્રેક્ટિકલ 2 (HTML અને CSS)'],
        'Practical 4 (Calculator)': ['प्रैक्टिकल 4 (कैलकुलेटर)', 'પ્રેક્ટિકલ 4 (કેલ્ક્યુલેટર)'],
        'Practical 7 (Academic Form)': ['प्रैक्टिकल 7 (शैक्षणिक फॉर्म)', 'પ્રેક્ટિકલ 7 (શૈક્ષણિક ફોર્મ)'],
        'Practical 7 (Student Data)': ['प्रैक्टिकल 7 (छात्र डेटा)', 'પ્રેક્ટિકલ 7 (વિદ્યાર્થી ડેટા)'],
        'PHP Practicals Hub': ['PHP प्रैक्टिकल्स हब', 'PHP પ્રેક્ટિકલ્સ હબ'],
        '9.1 Max of 3 Values': ['9.1 3 संख्याओं में अधिकतम', '9.1 3 સંખ્યાઓમાં મહત્તમ'],
        '9.2 Print 1 to N': ['9.2 1 से N तक प्रिंट करें', '9.2 1 થી N સુધી પ્રિન્ટ કરો'],
        '9.3 3 Types of Pyramids': ['9.3 3 प्रकार के पिरामिड', '9.3 3 પ્રકારના પિરામિડ'],
        '10.1 Array Operations': ['10.1 ऐरे ऑपरेशंस', '10.1 એરે ઓપરેશન્સ'],
        '10.2 String Name & Length': ['10.2 स्ट्रिंग नाम और लंबाई', '10.2 સ્ટ્રિંગ નામ અને લંબાઈ'],
        '11.1 Max & Min Numbers': ['11.1 अधिकतम और न्यूनतम संख्याएँ', '11.1 મહત્તમ અને લઘુત્તમ સંખ્યાઓ'],
        '11.2 Date/Time & Greeting': ['11.2 दिनांक/समय और अभिवादन', '11.2 તારીખ/સમય અને શુભેચ્છા'],
        '11.3 User Profile ID Card': ['11.3 उपयोगकर्ता प्रोफ़ाइल आईडी कार्ड', '11.3 વપરાશકર્તા પ્રોફાઇલ ID કાર્ડ'],
        '11.4 5 PHP String Functions': ['11.4 5 PHP स्ट्रिंग फ़ंक्शंस', '11.4 5 PHP સ્ટ્રિંગ ફંક્શન્સ'],
        '12 Database CRUD Operations': ['12 डेटाबेस CRUD ऑपरेशंस', '12 ડેટાબેઝ CRUD ઓપરેશન્સ'],
        'phpMyAdmin Database Explorer': ['phpMyAdmin डेटाबेस एक्सप्लोरर', 'phpMyAdmin ડેટાબેઝ એક્સપ્લોરર'],
        'All Team Overview': ['संपूर्ण टीम अवलोकन', 'સમગ્ર ટીમ પરિચય'],
        'Select Railway Division / System (Req 6)': ['रेलवे मंडल / प्रणाली चुनें (Req 6)', 'રેલવે ડિવિઝન / સિસ્ટમ પસંદ કરો (Req 6)'],
        'View All 5 Railway Systems & Details →': ['सभी 5 रेलवे प्रणालियाँ और विवरण देखें →', 'બધી 5 રેલવે સિસ્ટમ્સ અને વિગતો જુઓ →'],
        'Total 5 Users (Req 2 & 5) — 1-Click Switch': ['कुल 5 उपयोगकर्ता (Req 2 व 5) — 1-क्लिक स्विच', 'કુલ 5 વપરાશકર્તાઓ (Req 2 અને 5) — 1-ક્લિક સ્વિચ'],

        // Home, Matrix, Divisions & Footer
        'ZONE & DIVISION': ['ज़ोन और मंडल', 'ઝોન અને ડિવિઝન'],
        'HEADQUARTERS': ['मुख्यालय', 'મુખ્ય મથક'],
        'ASSIGNED STATION MASTER (ADMIN)': ['नियुक्त स्टेशन मास्टर (एडमिन)', 'નિયુક્ત સ્ટેશન માસ્ટર (એડમિન)'],
        'DAILY CAPACITY': ['दैनिक क्षमता', 'દૈનિક ક્ષમતા'],
        'Passengers': ['यात्री', 'મુસાફરો'],
        '1-Click Switch Division (Req 6):': ['1-क्लिक मंडल बदलें (Req 6):', '1-ક્લિક ડિવિઝન બદલો (Req 6):'],
        'Institutional Webpage': ['संस्थागत वेबपेज', 'સંસ્થાકીય વેબપેજ'],
        'Tricolor Layout & Profiles': ['तिरंगा लेआउट और प्रोफ़ाइल', 'તિરંગા લેઆઉટ અને પ્રોફાઇલ્સ'],
        'Indian Railways Reservation': ['भारतीय रेलवे आरक्षण', 'ભારતીય રેલવે રિઝર્વેશન'],
        'Interactive Calculator': ['इंटरैक्टिव कैलकुलेटर', 'ઇન્ટરેક્ટિવ કેલ્ક્યુલેટર'],
        'Student Academic & Project Form': ['छात्र शैक्षणिक और प्रोजेक्ट फॉर्म', 'વિદ્યાર્થી શૈક્ષણિક અને પ્રોજેક્ટ ફોર્મ'],
        'PHP Practicals & CRUD API': ['PHP प्रैक्टिकल्स और CRUD API', 'PHP પ્રેક્ટિકલ્સ અને CRUD API'],
        'Practical 1': ['प्रैक्टिकल 1', 'પ્રેક્ટિકલ 1'],
        'Practical 2': ['प्रैक्टिकल 2', 'પ્રેક્ટિકલ 2'],
        'Practical 3 (Core)': ['प्रैक्टिकल 3 (मुख्य)', 'પ્રેક્ટિકલ 3 (મુખ્ય)'],
        '★ Primary Portal': ['★ मुख्य पोर्टल', '★ મુખ્ય પોર્ટલ'],
        'Practical 4': ['प्रैक्टिकल 4', 'પ્રેક્ટિકલ 4'],
        'Practical 7': ['प्रैक्टिकल 7', 'પ્રેક્ટિકલ 7'],
        'PHP Suite 9–12': ['PHP सूट 9–12', 'PHP સૂટ 9–12'],
        'Pure HTML': ['शुद्ध HTML', 'શુદ્ધ HTML'],
        'HTML & CSS': ['HTML और CSS', 'HTML અને CSS'],
        'JS Event Engine': ['JS इवेंट इंजन', 'JS ઇવેન્ટ એન્જિન'],
        'Forms & Validation': ['फॉर्म और सत्यापन', 'ફોર્મ અને ચકાસણી'],
        'PHP & Database': ['PHP और डेटाबेस', 'PHP અને ડેટાબેઝ'],
        'Government MCA College, Maninagar table-based academic structure and links.': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर की टेबल-आधारित शैक्षणिक संरचना और लिंक।', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગરની ટેબલ-આધારિત શૈક્ષણિક રચના અને લિંક્સ.'],
        'CSS box model, Indian Flag theme, profile cards, and responsive navigation.': ['CSS बॉक्स मॉडल, भारतीय ध्वज थीम, प्रोफ़ाइल कार्ड और रिस्पॉन्सिव नेविगेशन।', 'CSS બોક્સ મોડેલ, ભારતીય ધ્વજ થીમ, પ્રોફાઇલ કાર્ડ્સ અને રિસ્પોન્સિવ નેવિગेशन.'],
        'Ticket booking form, dynamic fare calculation, multi-system routing, and 500+ records.': ['टिकट बुकिंग फॉर्म, डायनामिक किराया गणना, मल्टी-सिस्टम रूटिंग और 500+ रिकॉर्ड।', 'ટિકિટ બુકિંગ ફોર્મ, ડાયનેમિક ભાડા ગણતરી, મલ્ટી-સિસ્ટમ રૂટિંગ અને 500+ રેકોર્ડ્સ.'],
        'Dual input handling (buttons & physical keyboard), arithmetic parser, and themes.': ['बटन और कीबोर्ड इनपुट हैंडलिंग, अंकगणितीय पार्सर और थीम्स।', 'બટનો અને કીબોર્ડ ઇનપુટ હેન્ડલિંગ, ગાણિતિક પાર્સર અને થીમ્સ.'],
        'Comprehensive registration form collecting enrollment, tech stack, and semester.': ['नामांकन, टेक स्टैक और सेमेस्टर एकत्र करने वाला पंजीकरण फॉर्म।', 'નોંધણી નંબર, ટેક સ્ટેક અને સેમેસ્ટર એકત્ર કરતું ફોર્મ.'],
        'All 10 PHP exercises: 9.1-9.3, 10.1-10.2, 11.1-11.4, Practical 12 MySQL CRUD & Explorer.': ['सभी 10 PHP अभ्यास: 9.1-9.3, 10.1-10.2, 11.1-11.4, प्रैक्टिकल 12 MySQL CRUD और एक्सप्लोरर।', 'તમામ 10 PHP પ્રયોગો: 9.1-9.3, 10.1-10.2, 11.1-11.4, પ્રેક્ટિકલ 12 MySQL CRUD અને એક્સપ્લોરર.'],
        'Department of Computer Applications | Course: Web Technology Practicals (WTP - MC01094051)': ['कंप्यूटर अनुप्रयोग विभाग | पाठ्यक्रम: वेब टेक्नोलॉजी प्रैक्टिकल्स (WTP - MC01094051)', 'ડિપાર્ટમેન્ટ ઓફ કમ્પ્યુટર એપ્લિકેશન્સ | કોર્સ: વેબ ટેક્નોલોજી પ્રેક્ટિકલ્સ (WTP - MC01094051)'],
        '✔ Full Project Converted to Laravel': ['✔ संपूर्ण प्रोजेक्ट लारवेल में रूपांतरित', '✔ સંપૂર્ણ પ્રોજેક્ટ લારાવેલમાં રૂપાંતરિત'],
        '✔ Total 5 Users (3 Members + 1 Admin)': ['✔ कुल 5 उपयोगकर्ता (3 सदस्य + 1 एडमिन)', '✔ કુલ 5 વપરાશકર્તાઓ (3 સભ્યો + 1 એડમિન)'],
        '✔ 105+ Entries Per User Account (525+ Total)': ['✔ प्रति खाते 105+ प्रविष्टियाँ (कुल 525+)', '✔ ખાતા દીઠ 105+ એન્ટ્રીઓ (કુલ 525+)'],
        '✔ Laravel Eloquent Pagination Component': ['✔ लारवेल एलोक्यूएंट पेजिनेशन घटक', '✔ લારાવેલ એલોક્વન્ટ પેજિનેશન ઘટક'],
        '✔ Admin role is Station Master': ['✔ एडमिन भूमिका स्टेशन मास्टर है', '✔ એડમિન ભૂમિકા સ્ટેશન માસ્ટર છે'],
        '✔ 5 Distinct Railway Division Systems': ['✔ 5 अलग रेलवे मंडल प्रणालियाँ', '✔ 5 અલગ રેલવે ડિવિઝન સિસ્ટમ્સ'],

        // Divisions Showcase & Systems Page
        'Requirement 6: Multiple Systems with Dedicated Admins (Station Masters)': ['आवश्यकता 6: समर्पित एडमिन (स्टेशन मास्टरों) वाली एकाधिक प्रणालियाँ', 'જરૂરિયાત 6: અલગ એડમિન (સ્ટેશન માસ્ટર્સ) સાથે મલ્ટીપલ સિસ્ટમ્સ'],
        '5 Distinct Indian Railways Division Systems': ['5 अलग भारतीय रेलवे मंडल प्रणालियाँ', '5 અલગ ભારતીય રેલવે ડિવિઝન સિસ્ટમ્સ'],
        '✔ 5 Systems + 5 Station Masters': ['✔ 5 प्रणालियाँ + 5 स्टेशन मास्टर', '✔ 5 સિસ્ટમ્સ + 5 સ્ટેશન માસ્ટર્સ'],
        'Current Active Division:': ['वर्तमान सक्रिय मंडल:', 'વર્તમાન સક્રિય ડિવિઝન:'],
        '● ACTIVE SYSTEM': ['● सक्रिय प्रणाली', '● સક્રિય સિસ્ટમ'],
        '● Currently Selected': ['● वर्तमान में चयनित', '● હાલમાં પસંદ કરેલ'],
        'Switch To This Division System': ['इस मंडल प्रणाली पर स्विच करें', 'આ ડિવિઝન સિસ્ટમ પર જાઓ'],
        'Book in Active System →': ['सक्रिय प्रणाली में बुक करें →', 'સક્રિય સિસ્ટમમાં બુક કરો →'],
        'Headquarters:': ['मुख्यालय:', 'મુખ્ય મથક:'],
        'Superintending Admin:': ['अधीक्षक एडमिन:', 'સુપરિન્ટેન્ડિંગ એડમિન:'],
        'Division Bookings in DB:': ['DB में मंडल बुकिंग्स:', 'DB માં ડિવિઝન બુકિંગ્સ:'],
        'Division Live Operations:': ['मंडल लाइव संचालन:', 'ડિવિઝન લાઇવ કામગીરી:'],
        'Active Daily Trains:': ['सक्रिय दैनिक ट्रेनें:', 'સક્રિય દૈનિક ટ્રેનો:'],
        'Total Database Capacity:': ['कुल डेटाबेस क्षमता:', 'કુલ ડેટાબેઝ ક્ષમતા:'],
        'Total Division Revenue:': ['कुल मंडल राजस्व:', 'કુલ ડિવિઝન આવક:'],
        'Total Revenue:': ['कुल राजस्व:', 'કુલ આવક:'],
        'Designated Station Master (Admin)': ['नामित स्टेशन मास्टर (एडमिन)', 'નિયુક્ત સ્ટેશન માસ્ટર (એડમિન)'],
        'Serves key arterial routes connecting Gujarat to Delhi, Mumbai, Saurashtra, and Eastern India.': ['गुजरात को दिल्ली, मुंबई, सौराष्ट्र और पूर्वी भारत से जोड़ने वाले प्रमुख मार्गों का संचालन करता है।', 'ગુજરાતને દિલ્હી, મુંબઈ, સૌરાષ્ટ્ર અને પૂર્વ ભારત સાથે જોડતા મુખ્ય રેલ માર્ગોનું સંચાલન કરે છે.'],
        'The busiest railway station in India connecting the capital to every state with premier Rajdhani & Vande Bharat trains.': ['राजधानी को प्रत्येक राज्य से जोड़ने वाला भारत का सबसे व्यस्त रेलवे स्टेशन।', 'રાજધાનીને દેશના દરેક રાજ્ય સાથે જોડતું ભારતનું સૌથી વ્યસ્ત રેલવે સ્ટેશન.'],
        'UNESCO World Heritage landmark terminal handling suburban lifelines and major express trains across India.': ['यूनेस्को विश्व धरोहर टर्मिनल जो मुंबई की उपनगरीय और प्रमुख एक्सप्रेस ट्रेनों का संचालन करता है।', 'યુનેસ્કો વર્લ્ડ હેરિટેજ ટર્મિનલ જે ઉપનગરીય અને મુખ્ય એક્સપ્રેસ ટ્રેનોનું સંચાલન કરે છે.'],
        'Major transit gateway for South India, connecting Tamil Nadu, Kerala, Karnataka, and North India.': ['दक्षिण भारत का प्रमुख केंद्र, जो तमिलनाडु, केरल, कर्नाटक और उत्तर भारत को जोड़ता है।', 'દક્ષિણ ભારતનું મુખ્ય ટ્રાન્ઝિટ કેન્દ્ર, જે તમિલનાડુ, કેરળ, કર્ણાટક અને ઉત્તર ભારતને જોડે છે.'],
        'India\'s oldest and largest railway complex with 23 operational platforms linking Bengal and Northeast.': ['23 प्लेटफॉर्म वाला भारत का सबसे पुराना और सबसे बड़ा रेलवे परिसर, जो बंगाल और पूर्वोत्तर को जोड़ता है।', '23 પ્લેટફોર્મ ધરાવતું ભારતનું સૌથી જૂનું અને સૌથી મોટું રેલવે સંકુલ.'],
        'Ahmedabad Division': ['अहमदाबाद मंडल', 'અમદાવાદ ડિવિઝન'],
        'Delhi Division': ['दिल्ली मंडल', 'દિલ્હી ડિવિઝન'],
        'Mumbai Division': ['मुंबई मंडल', 'મુંબઈ ડિવિઝન'],
        'Chennai Division': ['चेन्नई मंडल', 'ચેન્નઈ ડિવિઝન'],
        'Howrah Division': ['हावड़ा मंडल', 'હાવડા ડિવિઝન'],
        'Western Railway (WR)': ['पश्चिम रेलवे (WR)', 'પશ્ચિમ રેલવે (WR)'],
        'Northern Railway (NR)': ['उत्तर रेलवे (NR)', 'ઉત્તર રેલવે (NR)'],
        'Central Railway (CR)': ['मध्य रेलवे (CR)', 'મધ્ય રેલવે (CR)'],
        'Southern Railway (SR)': ['दक्षिण रेलवे (SR)', 'દક્ષિણ રેલવે (SR)'],
        'Eastern Railway (ER)': ['पूर्व रेलवे (ER)', 'પૂર્વ રેલવે (ER)'],

        // Railway Portal, Ticket Slip (ERS) & Edit
        'View Division Bookings': ['मंडल बुकिंग देखें', 'ડિવિઝન બુકિંગ્સ જુઓ'],
        'Switch Railway System': ['रेलवे प्रणाली बदलें', 'રેલવે સિસ્ટમ બદલો'],
        'Instant PNR & E-Ticket': ['तत्काल PNR और ई-टिकट', 'ત્વરિત PNR અને ઈ-ટિકિટ'],
        'Full Passenger Name: *': ['यात्री का पूरा नाम: *', 'મુસાફરનું પૂરું નામ: *'],
        'Age: *': ['आयु: *', 'ઉંમર: *'],
        'Gender: *': ['लिंग: *', 'જાતિ: *'],
        'Male': ['पुरुष', 'પુરુષ'],
        'Female': ['महिला', 'સ્ત્રી'],
        'Other': ['अन्य', 'અન્ય'],
        '10-Digit Mobile Number: *': ['10 अंकों का मोबाइल नंबर: *', '10 અંકનો મોબાઇલ નંબર: *'],
        'Select Express Train Route: *': ['एक्सप्रेस ट्रेन रूट चुनें: *', 'એક્સપ્રેસ ટ્રેન રૂટ પસંદ કરો: *'],
        'Travel Class: *': ['यात्रा श्रेणी: *', 'મુસાફરી શ્રેણી: *'],
        'Quota: *': ['कोटा: *', 'ક્વોટા: *'],
        'Passengers (1-6): *': ['यात्री संख्या (1-6): *', 'મુસાફરો (1-6): *'],
        'Date of Journey: *': ['यात्रा की तिथि: *', 'મુસાફરીની તારીખ: *'],
        '✔ Confirm & Generate E-Ticket': ['✔ पुष्टि करें और ई-टिकट बनाएँ', '✔ કન્ફર્મ કરો અને ઈ-ટિકિટ બનાવો'],
        'View All in System →': ['प्रणाली में सभी देखें →', 'સિસ્ટમમાં બધું જુઓ →'],
        'Passenger Name:': ['यात्री का नाम:', 'મુસાફરનું નામ:'],
        'Age:': ['आयु:', 'ઉંમર:'],
        'Gender:': ['लिंग:', 'જાતિ:'],
        'Mobile Number:': ['मोबाइल नंबर:', 'મોબાઇલ નંબર:'],
        'Travel Class:': ['यात्रा श्रेणी:', 'મુસાફરી શ્રેણી:'],
        'Quota:': ['कोटा:', 'ક્વોટા:'],
        'Passengers:': ['यात्री:', 'મુસાફરો:'],
        'Journey Date:': ['यात्रा तिथि:', 'મુસાફરી તારીખ:'],
        'Booking Status:': ['बुकिंग स्थिति:', 'બુકિંગ સ્થિતિ:'],
        'Cancel': ['रद्द करें', 'રદ કરો'],
        'Save Changes': ['बदलाव सहेजें', 'ફેરફારો સાચવો'],
        'Back to Bookings List': ['बुकिंग सूची पर वापस जाएँ', 'બુકિંગ યાદી પર પાછા જાઓ'],
        'Back to All Bookings': ['सभी बुकिंग पर वापस जाएँ', 'બધી બુકિંગ્સ પર પાછા જાઓ'],
        'Print E-Ticket Slip': ['ई-टिकट पर्ची प्रिंट करें', 'ઈ-ટિકિટ સ્લિપ પ્રિન્ટ કરો'],
        '+ Book Another Ticket': ['+ एक और टिकट बुक करें', '+ બીજી ટિકિટ બુક કરો'],
        'Book Another Ticket': ['एक और टिकट बुक करें', 'બીજી ટિકિટ બુક કરો'],
        'Dynamic Fare Calculator': ['डायनामिक किराया कैलकुलेटर', 'ડાયનેમિક ભાડા કેલ્ક્યુલેટર'],
        'Class Multiplier:': ['श्रेणी गुणक:', 'શ્રેણી ગુણક:'],
        'Total Estimated Fare': ['कुल अनुमानित किराया', 'કુલ અંદાજિત ભાડું'],
        'Auto Computed': ['स्वतः गणना', 'ઓટો ગણતરી'],
        'Sleeper Class (SL)': ['स्लीपर श्रेणी (SL)', 'સ્લીપર ક્લાસ (SL)'],
        'AC 3 Tier (3A)': ['एसी 3 टियर (3A)', 'AC 3 ટિયર (3A)'],
        'AC 2 Tier (2A)': ['एसी 2 टियर (2A)', 'AC 2 ટિયર (2A)'],
        'AC First Class (1A)': ['एसी प्रथम श्रेणी (1A)', 'AC ફર્સ્ટ ક્લાસ (1A)'],
        'AC Chair Car (CC)': ['एसी चेयर कार (CC)', 'AC ચેર કાર (CC)'],
        'Executive Chair Car (EC)': ['एग्जीक्यूटिव चेयर कार (EC)', 'એક્ઝિક્યુટિવ ચેર કાર (EC)'],
        'General Quota (GN)': ['सामान्य कोटा (GN)', 'જનરલ ક્વોટા (GN)'],
        'Tatkal Quota (TQ)': ['तत्काल कोटा (TQ)', 'તત્કાલ ક્વોટા (TQ)'],
        'Premium Tatkal': ['प्रीमियम तत्काल', 'પ્રીમિયમ તત્કાલ'],
        'Ladies Quota (LD)': ['महिला कोटा (LD)', 'મહિલા ક્વોટા (LD)'],
        'Senior Citizen (SS)': ['वरिष्ठ नागरिक (SS)', 'સિનિયર સિટિઝન (SS)'],
        'Confirmed': ['कन्फर्म', 'કન્ફર્મ'],
        'Waiting List': ['प्रतीक्षा सूची', 'વેઇટિંગ લિસ્ટ'],
        'ELECTRONIC RESERVATION SLIP (ERS) — VALID WITH ORIGINAL ID PROOF': ['इलेक्ट्रॉनिक आरक्षण पर्ची (ERS) — मूल पहचान पत्र के साथ मान्य', 'ઇલેક્ટ્રોનિક રિઝર્વેશન સ્લિપ (ERS) — અસલ ઓળખપત્ર સાથે માન્ય'],
        'INDIAN RAILWAYS PASSENGER RESERVATION': ['भारतीय रेलवे यात्री आरक्षण', 'ભારતીય રેલવે મુસાફર રિઝર્વેશન'],
        'PNR NUMBER': ['PNR नंबर', 'PNR નંબર'],
        'TRAIN NUMBER & NAME': ['ट्रेन नंबर और नाम', 'ટ્રેન નંબર અને નામ'],
        'FROM / DEPARTURE': ['प्रस्थान स्टेशन', 'પ્રસ્થાન સ્ટેશન'],
        'TO / ARRIVAL': ['गंतव्य स्टेशन', 'ગંતવ્ય સ્ટેશન'],
        'DATE OF JOURNEY': ['यात्रा की तिथि', 'મુસાફરીની તારીખ'],
        'CLASS & QUOTA': ['श्रेणी और कोटा', 'શ્રેણી અને ક્વોટા'],
        'BOOKING TIMESTAMP': ['बुकिंग समय', 'બુકિંગ સમય'],
        'Passenger Information & Coach/Seat Allotment': ['यात्री जानकारी और कोच/सीट आवंटन', 'મુસાફર માહિતી અને કોચ/સીટ ફાળવણી'],
        'Passenger Name': ['यात्री का नाम', 'મુસાફરનું નામ'],
        'Age & Gender': ['आयु और लिंग', 'ઉંમર અને જાતિ'],
        'Booking Status': ['बुकिंग स्थिति', 'બુકિંગ સ્થિતિ'],
        'Coach & Seat No': ['कोच और सीट नं.', 'કોચ અને સીટ નં.'],
        'Fare Details Breakdown:': ['किराया विवरण:', 'ભાડાની વિગતો:'],
        'GST / Service Tax (5%):': ['GST / सेवा कर (5%):', 'GST / સર્વિસ ટેક્સ (5%):'],
        'IRCTC Convenience & Reservation Fee:': ['IRCTC सुविधा और आरक्षण शुल्क:', 'IRCTC સુવિધા અને રિઝર્વેશન ફી:'],
        'Total Fare Paid:': ['कुल भुगतान किराया:', 'કુલ ચૂકવેલ ભાડું:'],
        'Issuing Railway Division:': ['जारीकर्ता रेलवे मंडल:', 'જારી કરનાર રેલવે ડિવિઝન:'],
        'Booking User:': ['बुकिंग उपयोगकर्ता:', 'બુકિંગ વપરાશકર્તા:'],
        '✔ DIGITALLY VERIFIED BY INDIAN RAILWAYS GATEWAY': ['✔ भारतीय रेलवे गेटवे द्वारा डिजिटल रूप से सत्यापित', '✔ ભારતીય રેલવે ગેટવે દ્વારા ડિજિટલ રીતે ચકાસાયેલ'],
        '• Please carry valid Government photo identity proof (Aadhaar, Voter ID, Passport, Driving License) during journey.': ['• यात्रा के दौरान कृपया वैध सरकारी फोटो पहचान पत्र (आधार, वोटर आईडी, पासपोर्ट, ड्राइविंग लाइसेंस) साथ रखें।', '• મુસાફરી દરમિયાન કૃપા કરીને માન્ય સરકારી ફોટો ઓળખપત્ર (આધાર, વોટર ID, પાસપોર્ટ, ડ્રાઇવિંગ લાઇસન્સ) સાથે રાખો.'],
        '• This ERS document is generated by Group 10 Laravel Railway Information Portal for academic practical examination.': ['• यह ERS दस्तावेज़ ग्रुप 10 लारवेल रेलवे सूचना पोर्टल द्वारा शैक्षणिक परीक्षा के लिए तैयार किया गया है।', '• આ ERS દસ્તાવેજ ગ્રુપ 10 લારાવેલ રેલવે પોર્ટલ દ્વારા શૈક્ષણિક પરીક્ષા માટે તૈયાર કરવામાં આવ્યો છે.'],

        // Master Bookings List & Pagination
        'Home': ['होम', 'હોમ'],
        'Railway Portal': ['रेलवे पोर्टल', 'રેલવે પોર્ટલ'],
        'Master Bookings Dataset': ['मास्टर बुकिंग डेटासेट', 'માસ્ટર બુકિંગ ડેટાસેટ'],
        'Filter by User Account (Req 2):': ['खाते के अनुसार फ़िल्टर करें (Req 2):', 'ખાતા મુજબ ફિલ્ટર કરો (Req 2):'],
        'Railway Division / System (Req 6):': ['रेलवे मंडल / प्रणाली (Req 6):', 'રેલવે ડિવિઝન / સિસ્ટમ (Req 6):'],
        'Search Keyword:': ['खोज शब्द:', 'શોધ શબ્દ:'],
        'Search PNR, Name, Train...': ['PNR, नाम, ट्रेन खोजें...', 'PNR, નામ, ટ્રેન શોધો...'],
        'Search PNR, Passenger, Train...': ['PNR, यात्री, ट्रेन खोजें...', 'PNR, મુસાફર, ટ્રેન શોધો...'],
        'Status:': ['स्थिति:', 'સ્થિતિ:'],
        'Per Page:': ['प्रति पृष्ठ:', 'દરેક પેજ:'],
        'All Accounts': ['सभी खाते', 'બધા ખાતાઓ'],
        '-- All Users in Database --': ['-- डेटाबेस में सभी उपयोगकर्ता --', '-- ડેટાબેઝમાં બધા વપરાશકર્તાઓ --'],
        '-- All 5 Railway Divisions --': ['-- सभी 5 रेलवे मंडल --', '-- બધા 5 રેલવે ડિવિઝન --'],
        'All Systems': ['सभी प्रणालियाँ', 'બધી સિસ્ટમ્સ'],
        'All Classes': ['सभी श्रेणियाँ', 'બધી શ્રેણીઓ'],
        'All Statuses': ['सभी स्थितियाँ', 'બધી સ્થિતિઓ'],
        '10 items': ['10 आइटम', '10 આઇટમ'],
        '15 items': ['15 आइटम', '15 આઇટમ'],
        '25 items': ['25 आइटम', '25 આઇટમ'],
        '50 items': ['50 आइटम', '50 આઇટમ'],
        '100 items': ['100 आइटम', '100 આઇટમ'],
        'Apply': ['लागू करें', 'લાગુ કરો'],
        'Reset': ['रीसेट करें', 'રીસેટ કરો'],
        'Active User:': ['सक्रिय उपयोगकर्ता:', 'સક્રિય વપરાશકર્તા:'],
        'Role:': ['भूमिका:', 'ભૂમિકા:'],
        'Personal Bookings in DB:': ['DB में व्यक्तिगत बुकिंग:', 'DB માં ખાનગી બુકિંગ્સ:'],
        '✓ Req 3: Min 100 Entries': ['✔ Req 3: न्यूनतम 100 प्रविष्टियाँ', '✔ Req 3: ઓછામાં ઓછી 100 એન્ટ્રીઓ'],
        '✔ Req 4: Laravel Eloquent Pagination Active': ['✔ Req 4: लारवेल एलोक्यूएंट पेजिनेशन सक्रिय', '✔ Req 4: લારાવેલ એલોક્વન્ટ પેજિનેશન સક્રિય'],
        'PNR': ['PNR', 'PNR'],
        'Division System': ['मंडल प्रणाली', 'ડિવિઝન સિસ્ટમ'],
        'Train Name & No': ['ट्रेन का नाम और नंबर', 'ટ્રેનનું નામ અને નં.'],
        'Route': ['रूट', 'રૂટ'],
        'Class': ['श्रेणी', 'શ્રેણી'],
        'Quota': ['कोटा', 'ક્વોટા'],
        'Pax': ['यात्री', 'મુસાફર'],
        'Journey Date': ['यात्रा तिथि', 'મુસાફરી તારીખ'],
        'Total Fare': ['कुल किराया', 'કુલ ભાડું'],
        'Seat / Berth': ['सीट / बर्थ', 'સીટ / બર્થ'],
        'Status': ['स्थिति', 'સ્થિતિ'],
        'Actions': ['कार्रवाइयाँ', 'ક્રિયાઓ'],
        'View Slip': ['पर्ची देखें', 'સ્લિપ જુઓ'],
        'Slip': ['पर्ची', 'સ્લિપ'],
        'Edit': ['संपादित करें', 'સુધારો'],
        'Cancel Ticket': ['रद्द करें', 'રદ કરો'],
        '« Previous': ['« पिछला', '« પાછલું'],
        'Next »': ['अगला »', 'આગલું »'],
        'Showing': ['दिखा रहे हैं', 'બતાવી રહ્યા છીએ'],
        'to': ['से', 'થી'],
        'of': ['में से', 'માંથી'],
        'results': ['परिणाम', 'પરિણામો'],

        // Members & Login & Practicals 1-7
        'Group 10 Academic Development Team': ['ग्रुप 10 शैक्षणिक विकास टीम', 'ગ્રુપ 10 શૈક્ષણિક વિકાસ ટીમ'],
        'View Full Profile Dossier →': ['पूरी प्रोफ़ाइल देखें →', 'પૂર્ણ પ્રોફાઇલ જુઓ →'],
        'Switch Account': ['खाता बदलें', 'ખાતું બદલો'],
        '← Back to Team Overview': ['← टीम अवलोकन पर वापस जाएँ', '← ટીમ પરિચય પર પાછા જાઓ'],
        'Curricular Practicals & System Responsibilities:': ['शैक्षणिक प्रैक्टिकल्स और प्रणाली जिम्मेदारियाँ:', 'અભ્યાસક્રમ પ્રેક્ટિકલ્સ અને જવાબદારીઓ:'],
        'Curriculum Practicals Assigned:': ['नियुक्त शैक्षणिक प्रैक्टिकल्स:', 'સોંપાયેલ અભ્યાસક્રમ પ્રેક્ટિકલ્સ:'],
        'Technology Stack & Skills:': ['टेक्नोलॉजी स्टैक और कौशल:', 'ટેક્નોલોજી સ્ટેક અને કૌશલ્યો:'],
        'View this candidate\'s 105 ticket reservation entries with Laravel pagination:': ['लारवेल पेजिनेशन के साथ इस छात्र की 105 टिकट प्रविष्टियाँ देखें:', 'લારાવેલ પેજિનેશન સાથે આ વિદ્યાર્થીની 105 ટિકિટ એન્ટ્રીઓ જુઓ:'],
        'Team Lead / Student Member': ['टीम लीड / छात्र सदस्य', 'ટીમ લીડ / વિદ્યાર્થી સભ્ય'],
        'Core Member / Student Member': ['मुख्य सदस्य / छात्र सदस्य', 'મુખ્ય સભ્ય / વિદ્યાર્થી સભ્ય'],
        'Full-Stack Developer / Student Member': ['फुल-स्टैक डेवलपर / छात्र सदस्य', 'ફુલ-સ્ટૅક ડેવલપર / વિદ્યાર્થી સભ્ય'],
        'Frequent Passenger / Student Member': ['नियमित यात्री / छात्र सदस्य', 'નિયમિત મુસાફર / વિદ્યાર્થી સભ્ય'],
        'Station Master': ['स्टेशन मास्टर', 'સ્ટેશન માસ્ટર'],
        'Station Master (Admin)': ['स्टेशन मास्टर (एडमिन)', 'સ્ટેશન માસ્ટર (એડમિન)'],
        'Admin: Station Master': ['एडमिन: स्टेशन मास्टर', 'એડમિન: સ્ટેશન માસ્ટર'],
        '1-Click Evaluator Quick Switch': ['1-क्लिक मूल्यांकनकर्ता क्विक स्विच', '1-ક્લિક મૂલ્યાંકનકાર ક્વિક સ્વિચ'],
        'Click any profile below to instantly sign in without entering credentials:': ['बिना पासवर्ड डाले तुरंत साइन इन करने के लिए नीचे किसी भी प्रोफ़ाइल पर क्लिक करें:', 'પાસવર્ડ વગર તરત સાઇન ઇન કરવા નીચેની કોઈપણ પ્રોફાઇલ પર ક્લિક કરો:'],
        'Verify & Sign In': ['सत्यापित करें और साइन इन करें', 'ચકાસો અને સાઇન ઇન કરો'],
        'Remember this device': ['इस डिवाइस को याद रखें', 'આ ઉપકરણ યાદ રાખો'],
        'Default password for all test accounts is': ['सभी परीक्षण खातों के लिए डिफ़ॉल्ट पासवर्ड है', 'બધા પરીક્ષણ ખાતાઓ માટે ડિફોલ્ટ પાસવર્ડ છે'],

        // Practicals 1, 2, 4, 7 Titles & Labels
        'Practical 1: Basic HTML Webpage (Table Layout & Elements)': ['प्रैक्टिकल 1: बेसिक HTML वेबपेज (टेबल लेआउट)', 'પ્રેક્ટિકલ 1: બેઝિક HTML વેબપેજ (ટેબલ લેઆઉટ)'],
        'GOVERNMENT MCA COLLEGE, MANINAGAR': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર'],
        'About College': ['कॉलेज के बारे में', 'કૉલેજ વિશે'],
        'Academic Programs': ['शैक्षणिक कार्यक्रम', 'શૈક્ષણિક કાર્યક્રમો'],
        'Faculty & Labs': ['संकाय और प्रयोगशालाएँ', 'ફેકલ્ટી અને લેબ્સ'],
        'Admissions & Eligibility': ['प्रवेश और पात्रता', 'પ્રવેશ અને લાયકાત'],
        'Contact Information': ['संपर्क जानकारी', 'સંપર્ક માહિતી'],
        'About The Institution': ['संस्थान के बारे में', 'સંસ્થા વિશે'],
        'Course Name': ['कोर्स का नाम', 'કોર્સનું નામ'],
        'Intake': ['प्रवेश क्षमता', 'પ્રવેશ ક્ષમતા'],
        'Duration': ['अवधि', 'સમયગાળો'],
        'Affiliation': ['संबद्धता', 'સંલગ્નતા'],
        'Computing Infrastructure': ['कंप्यूटिंग अवसंरचना', 'કમ્પ્યુટિંગ માળખું'],
        'Group 10 Lab Credentials': ['ग्रुप 10 लैब विवरण', 'ગ્રુપ 10 લેબ વિગતો'],
        'Contact Office': ['संपर्क कार्यालय', 'સંપર્ક કચેરી'],
        'Practical 2: HTML & CSS Box Model and Tricolor Layout': ['प्रैक्टिकल 2: HTML और CSS बॉक्स मॉडल व तिरंगा लेआउट', 'પ્રેક્ટિકલ 2: HTML અને CSS બોક્સ મોડેલ અને તિરંગા લેઆઉટ'],
        'Structured Profile Cards (Practical 2 Layout):': ['संरचित प्रोफ़ाइल कार्ड (प्रैक्टिकल 2 लेआउट):', 'સ્ટ્રક્ચર્ડ પ્રોફાઇલ કાર્ડ્સ (પ્રેક્ટિકલ 2 લેઆઉટ):'],
        'Indian National Flag Colors (Saffron, White, Emerald Green, Ashoka Chakra Navy)': ['भारतीय राष्ट्रीय ध्वज के रंग (केसरिया, सफेद, हरा, अशोक चक्र नेवी)', 'ભારતીય રાષ્ટ્રીય ધ્વજના રંગો (કેસરી, સફેદ, લીલો, અશોક ચક્ર નેવી)'],
        'Indian Saffron (Kesari)': ['भारतीय केसरिया', 'ભારતીય કેસરી'],
        'Ashoka Chakra Navy': ['अशोक चक्र नेवी', 'અશોક ચક્ર નેવી'],
        'Indian Green': ['भारतीय हरा', 'ભારતીય લીલો'],
        'Interactive Keypad Calculator': ['इंटरैक्टिव कीपैड कैलकुलेटर', 'ઇન્ટરેક્ટિવ કીપેડ કેલ્ક્યુલેટર'],
        'Physical Keyboard Active:': ['भौतिक कीबोर्ड सक्रिय:', 'ભૌતિક કીબોર્ડ સક્રિય:'],
        'Supports tactile on-screen clicks and direct physical keyboard keystrokes.': ['स्क्रीन पर क्लिक और सीधे कीबोर्ड दोनों का समर्थन करता है।', 'સ્ક્રીન ક્લિક્સ અને સીધા કીબોર્ડ બંનેને સપોર્ટ કરે છે.'],
        'Student Academic & Project Registration Form': ['छात्र शैक्षणिक एवं प्रोजेक्ट पंजीकरण फॉर्म', 'વિદ્યાર્થી શૈક્ષણિક અને પ્રોજેક્ટ નોંધણી ફોર્મ'],
        'View Submitted Records': ['जमा किए गए रिकॉर्ड देखें', 'સબમિટ કરેલ રેકોર્ડ્સ જુઓ'],
        'Enrollment Number: *': ['नामांकन संख्या: *', 'એનરોલમેન્ટ નંબર: *'],
        'Student Full Name: *': ['छात्र का पूरा नाम: *', 'વિદ્યાર્થીનું પૂરું નામ: *'],
        'Student Email Address: *': ['छात्र ईमेल पता: *', 'વિદ્યાર્થી ઈમેલ સરનામું: *'],
        'Contact Number: *': ['संपर्क नंबर: *', 'સંપર્ક નંબર: *'],
        'Department / Course: *': ['विभाग / कोर्स: *', 'વિભાગ / કોર્સ: *'],
        'Current Academic Semester: *': ['वर्तमान शैक्षणिक सेमेस्टर: *', 'વર્તમાન શૈક્ષણિક સેમેસ્ટર: *'],
        'Date of Birth:': ['जन्म तिथि:', 'જન્મ તારીખ:'],
        'Chosen Project Title: *': ['चयनित प्रोजेक्ट शीर्षक: *', 'પસંદ કરેલ પ્રોજેક્ટ શીર્ષક: *'],
        'Technical Stack & Skills (Comma Separated):': ['टेक्निकल स्टैक और कौशल:', 'ટેક્નિકલ સ્ટેક અને કૌશલ્યો:'],
        'Project Scope & Abstract:': ['प्रोजेक्ट का दायरा और सारांश:', 'પ્રોજેક્ટનો વ્યાપ અને સારાંશ:'],
        'Residential / Postal Address:': ['आवासीय / डाक पता:', 'રહેઠાણ / પોસ્ટલ સરનામું:'],
        'Clear Form': ['फॉर्म साफ़ करें', 'ફોર્મ સાફ કરો'],
        'Save Practical 7 Academic Record': ['प्रैक्टिकल 7 शैक्षणिक रिकॉर्ड सहेजें', 'પ્રેક્ટિકલ 7 શૈક્ષણિક રેકોર્ડ સાચવો'],
        'Practical 7 & 12: Student Academic Database Registry': ['प्रैक्टिकल 7 और 12: छात्र शैक्षणिक डेटाबेस रजिस्ट्री', 'પ્રેક્ટિકલ 7 અને 12: વિદ્યાર્થી શૈક્ષણિક ડેટાબેઝ રજિસ્ટ્રી'],
        'Interactive PHP Practicals Hub': ['इंटरैक्टिव PHP प्रैक्टिकल्स हब', 'ઇન્ટરેક્ટિવ PHP પ્રેક્ટિકલ્સ હબ'],
        'phpMyAdmin 5.x Live Table & SQL Explorer': ['phpMyAdmin 5.x लाइव टेबल और SQL एक्सप्लोरर', 'phpMyAdmin 5.x લાઇવ ટેબલ અને SQL એક્સપ્લોરર'],

        // Subtitles in PHP Practicals Hub Index & List
        'Practical 9.1 Max Value of 3 Numbers': ['प्रैक्टिकल 9.1 तीन संख्याओं में अधिकतम', 'પ્રેક્ટિકલ 9.1 ત્રણ સંખ્યાઓમાં મહત્તમ'],
        'Practical 9.2 Print 1 to N Numbers': ['प्रैक्टिकल 9.2 1 से N संख्याएँ प्रिंट करें', 'પ્રેક્ટિકલ 9.2 1 થી N સંખ્યાઓ પ્રિન્ટ કરો'],
        'Practical 9.3 3 Types of Pyramid Patterns': ['प्रैक्टिकल 9.3 तीन प्रकार के पिरामिड पैटर्न', 'પ્રેક્ટિકલ 9.3 ત્રણ પ્રકારના પિરામિડ પેટર્ન'],
        'Practical 10.1 Array Operations': ['प्रैक्टिकल 10.1 ऐरे ऑपरेशंस', 'પ્રેક્ટિકલ 10.1 એરે ઓપરેશન્સ'],
        'Practical 10.2 String Name & Size Passed As Arg': ['प्रैक्टिकल 10.2 स्ट्रिंग नाम और आकार', 'પ્રેક્ટિકલ 10.2 સ્ટ્રિંગ નામ અને કદ'],
        'Practical 11.1 Max and Min (If-Else & Ternary)': ['प्रैक्टिकल 11.1 अधिकतम और न्यूनतम', 'પ્રેક્ટિકલ 11.1 મહત્તમ અને લઘુત્તમ'],
        'Practical 11.2 Date/Time & Contextual Greeting': ['प्रैक्टिकल 11.2 दिनांक/समय और अभिवादन', 'પ્રેક્ટિકલ 11.2 તારીખ/સમય અને શુભેચ્છા'],
        'Practical 11.3 User Profile Web Page & ID Card': ['प्रैक्टिकल 11.3 उपयोगकर्ता प्रोफ़ाइल और आईडी कार्ड', 'પ્રેક્ટિકલ 11.3 વપરાશકર્તા પ્રોફાઇલ અને ID કાર્ડ'],
        'Practical 11.4 5 PHP String Operations': ['प्रैक्टिकल 11.4 5 PHP स्ट्रिंग ऑपरेशंस', 'પ્રેક્ટિકલ 11.4 5 PHP સ્ટ્રિંગ ઓપરેશન્સ'],
        'Practical 12 (Core) Database Connection & CRUD': ['प्रैक्टिकल 12 (मुख्य) डेटाबेस कनेक्शन और CRUD', 'પ્રેક્ટિકલ 12 (મુખ્ય) ડેટાબેઝ કનેક્શન અને CRUD'],
        'phpMyAdmin Explorer Relational Table Inspector': ['phpMyAdmin एक्सप्लोरर रिलेशनल टेबल इंस्पेक्टर', 'phpMyAdmin એક્સપ્લોરર રિલેશનલ ટેબલ ઇન્સ્પેક્ટર'],

        // Members & About Us (Laravel)
        'Ridham Bambhaniya': ['रिधम बंभानिया', 'રિધમ બંભાણિયા'],
        'Riya Thakkar': ['रिया ठक्कर', 'રિયા ઠક્કર'],
        'Vaibhav Senjaliya': ['वैभव सेनजलिया', 'વૈભવ સેંજલિયા'],
        'Group 10 Academic Development Team': ['ग्रुप 10 शैक्षणिक विकास टीम', 'ગ્રુપ 10 શૈક્ષણિક વિકાસ ટીમ'],
        'Master of Computer Applications (MCA) — Academic Year 2025–2026': ['मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA) — शैक्षणिक वर्ष 2025–2026', 'માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA) — શૈક્ષણિક વર્ષ 2025–2026'],
        'Team Lead / Practical 1 & 2 Lead': ['टीम लीड / प्रैक्टिकल 1 व 2 प्रमुख', 'ટીમ લીડ / પ્રેક્ટિકલ 1 અને 2 લીડ'],
        'Practical 3 Ticket Portal & Logic Lead': ['प्रैक्टिकल 3 टिकट पोर्टल एवं लॉजिक प्रमुख', 'પ્રેક્ટિકલ 3 ટિકિટ પોર્ટલ અને લોજિક લીડ'],
        'Practical 4 Calculator & Laravel Integration': ['प्रैक्टिकल 4 कैलकुलेटर एवं लारवेल इंटीग्रेशन', 'પ્રેક્ટિકલ 4 કેલ્ક્યુલેટર અને લારાવેલ ઇન્ટિગ્રેશન'],
        'Passionate about web systems architecture, full-stack design patterns, and institutional portals.': ['वेब सिस्टम आर्किटेक्चर, फुल-स्टैक डिज़ाइन पैटर्न और संस्थागत पोर्टल के प्रति उत्साही।', 'વેબ સિસ્ટમ આર્કિટેક્ચર, ફુલ-સ્ટેક ડિઝાઇન પેટર્ન અને સંસ્થાકીય પોર્ટલ્સ માટે ઉત્સાહી.'],
        'Focuses on dynamic frontend state management, reservation calculations, and user interface workflows.': ['डायनामिक फ्रंटएंड स्टेट प्रबंधन, आरक्षण गणना और यूजर इंटरफेस वर्कफ़्लो पर केंद्रित।', 'ડાયનામિક ફ્રન્ટએન્ડ સ્ટેટ મેનેજમેન્ટ, રિઝર્વેશન ગણતરીઓ અને યુઝર ઇન્ટરફેસ વર્કફ્લો પર ધ્યાન કેન્દ્રિત કરે છે.'],
        'Specialized in backend APIs, database indexing, mathematical expression parsers, and Laravel Eloquent pagination.': ['बैकएंड APIs, डेटाबेस इंडेक्सिंग, गणितीय एक्सप्रेशन पार्सर और लारवेल एलोक्यूएंट पेजिनेशन में विशेषज्ञ।', 'બેકએન્ડ APIs, ડેટાબેઝ ઇન્ડેક્સિંગ, ગાણિતિક પાર્સર અને લારાવેલ એલોક્વન્ટ પેજિનેશનમાં નિષ્ણાત.'],
        'Designed Practical 1 HTML Table-based institutional structure.': ['प्रैक्टिकल 1 HTML टेबल-आधारित संस्थागत संरचना डिज़ाइन की।', 'પ્રેક્ટિકલ 1 HTML ટેબલ આધારિત સંસ્થાકીય માળખું ડિઝાઇન કર્યું.'],
        'Authored Practical 2 CSS Box Model and Indian Tricolor design system.': ['प्रैक्टिकल 2 CSS बॉक्स मॉडल और भारतीय तिरंगा डिज़ाइन सिस्टम तैयार किया।', 'પ્રેક્ટિકલ 2 CSS બોક્સ મોડેલ અને ભારતીય તિરંગા ડિઝાઇન સિસ્ટમ બનાવી.'],
        'Configured Laravel multi-system routing and Station Master administrative roles.': ['लारवेल मल्टी-सिस्टम रूटिंग और स्टेशन मास्टर एडमिन भूमिकाएँ कॉन्फ़िगर कीं।', 'લારાવેલ મલ્ટી-સિસ્ટમ રૂટિંગ અને સ્ટેશન માસ્ટર એડમિન ભૂમિકાઓ ગોઠવી.'],
        'Engineered Practical 3 Indian Railways dynamic ticket reservation workflow.': ['प्रैक्टिकल 3 भारतीय रेलवे डायनामिक टिकट आरक्षण वर्कफ़्लो बनाया।', 'પ્રેક્ટિકલ 3 ભારતીય રેલવે ડાયનેમિક ટિકિટ રિઝર્વેશન વર્કફ્લો તૈયાર કર્યો.'],
        'Implemented real-time fare computation and class/quota pricing matrices.': ['रीयल-टाइम किराया गणना और श्रेणी/कोटा मूल्य मैट्रिक्स लागू किया।', 'રીઅલ-ટાઇમ ભાડા ગણતરી અને ક્લાસ/ક્વોટા પ્રાઇસિંગ મેટ્રિક્સ અમલમાં મૂક્યું.'],
        'Structured Laravel Eloquent relationships between users and railway systems.': ['उपयोगकर्ताओं और रेलवे प्रणालियों के बीच लारवेल एलोक्यूएंट संबंध संरचित किए।', 'વપરાશકર્તાઓ અને રેલવે સિસ્ટમ્સ વચ્ચે લારાવેલ એલોક્વન્ટ સંબંધો ગોઠવ્યા.'],
        'Built Practical 4 interactive keypad calculator with keyboard event listeners.': ['कीबोर्ड इवेंट लिसनर के साथ प्रैक्टिकल 4 इंटरैक्टिव कीपैड कैलकुलेटर बनाया।', 'કીબોર્ડ ઇવેન્ટ લિસનર્સ સાથે પ્રેક્ટિકલ 4 ઇન્ટરેક્ટિવ કીપેડ કેલ્ક્યુલેટર બનાવ્યું.'],
        'Engineered Laravel Eloquent pagination engine across 500+ realistic reservation records.': ['500+ यथार्थवादी आरक्षण रिकॉर्ड पर लारवेल एलोक्यूएंट पेजिनेशन इंजन विकसित किया।', '500+ વાસ્તવિક રિઝર્વેશન રેકોર્ડ્સ પર લારાવેલ એલોક્વન્ટ પેજિનેશન એન્જિન વિકસાવ્યું.'],
        'Implemented PHP 9-12 practicals suite, CRUD actions, and phpMyAdmin explorer clone.': ['PHP 9-12 प्रैक्टिकल्स सूट, CRUD क्रियाएँ और phpMyAdmin एक्सप्लोरर क्लोन लागू किया।', 'PHP 9-12 પ્રેક્ટિકલ્સ સૂટ, CRUD ક્રિયાઓ અને phpMyAdmin એક્સપ્લોરર ક્લોન અમલમાં મૂક્યું.'],
        'Curriculum Practicals Assigned:': ['आवंटित पाठ्यक्रम प्रैक्टिकल्स:', 'ફાળવેલ અભ્યાસક્રમ પ્રેક્ટિકલ્સ:'],
        'View Full Profile Dossier →': ['पूर्ण प्रोफ़ाइल विवरण देखें →', 'સંપૂર્ણ પ્રોફાઇલ વિગતો જુઓ →'],
        'Switch Account': ['खाता बदलें', 'ખાતું બદલો'],
        '← Back to Team Overview': ['← टीम अवलोकन पर लौटें', '← ટીમ પરિચય પર પાછા જાઓ'],
        'INSTITUTION': ['संस्थान', 'સંસ્થા'],
        'ACADEMIC PROGRAM': ['शैक्षणिक कार्यक्रम', 'શૈક્ષણિક અભ્યાસક્રમ'],
        'OFFICIAL EMAIL': ['आधिकारिक ईमेल', 'અધિકૃત ઈમેલ'],
        'DATABASE BOOKINGS (REQ 3)': ['डेटाबेस बुकिंग (Req 3)', 'ડેટાબેઝ બુકિંગ્સ (Req 3)'],
        'Curricular Practicals & System Responsibilities:': ['पाठ्यक्रम प्रैक्टिकल्स और सिस्टम ज़िम्मेदारियाँ:', 'અભ્યાસક્રમ પ્રેક્ટિકલ્સ અને સિસ્ટમ જવાબદારીઓ:'],
        'Technology Stack & Skills:': ['टेक्नोलॉजी स्टैक और कौशल:', 'ટેક્નોલોજી સ્ટેક અને કૌશલ્યો:'],
        'View this candidate\'s 105 ticket reservation entries with Laravel pagination:': ['लारवेल पेजिनेशन के साथ इस छात्र की 105 टिकट आरक्षण प्रविष्टियाँ देखें:', 'લારાવેલ પેજિનેશન સાથે આ વિદ્યાર્થીની 105 ટિકિટ રિઝર્વેશન એન્ટ્રીઓ જુઓ:'],

        // Practical 1 Blade Details
        'MCA Semester 1/2 • Government MCA College, Maninagar Institutional Showcase': ['MCA सेमेस्टर 1/2 • गवर्नमेंट एमसीए कॉलेज, मणिनगर संस्थागत प्रदर्शनी', 'MCA સેમેસ્ટર 1/2 • ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર સંસ્થાકીય પ્રદર્શન'],
        'Lead: Ridham Bambhaniya (26GMCA61)': ['प्रमुख: रिधम बंभानिया (26GMCA61)', 'લીડ: રિધમ બંભાણિયા (26GMCA61)'],
        'K.K. Shastri Educational Campus, Khokhra Road, Maninagar (E), Ahmedabad - 380008, Gujarat': ['के. के. शास्त्री शैक्षणिक परिसर, खोखरा रोड, मणिनगर (पूर्व), अहमदाबाद - 380008, गुजरात', 'કે. કે. શાસ્ત્રી શૈક્ષણિક કેમ્પસ, ખોખરા રોડ, મણિનગર (પૂર્વ), અમદાવાદ - 380008, ગુજરાત'],
        'ESTD. 2012': ['स्थापना 2012', 'સ્થાપના 2012'],
        'Government MCA College, Maninagar is Gujarat\'s premier state institution dedicated exclusively to postgraduate education in Computer Applications. Affiliated with Gujarat Technological University (GTU) and approved by AICTE, New Delhi.': ['गवर्नमेंट एमसीए कॉलेज, मणिनगर गुजरात का प्रमुख सरकारी संस्थान है जो कंप्यूटर एप्लीकेशन्स में स्नातकोत्तर शिक्षा के लिए समर्पित है। गुजरात टेक्नोलॉजिकल यूनिवर्सिटी (GTU) से संबद्ध एवं AICTE, नई दिल्ली द्वारा अनुमोदित।', 'ગવર્નમેન્ટ MCA કૉલેજ, મણિનગર ગુજરાતની અગ્રણી સરકારી સંસ્થા છે જે કમ્પ્યુટર એપ્લિકેશન્સમાં અનુસ્નાતક શિક્ષણ માટે સમર્પિત છે. GTU સાથે સંલગ્ન અને AICTE, નવી દિલ્હી દ્વારા માન્ય.'],
        'Master of Computer Applications (MCA)': ['मास्टर ऑफ कंप्यूटर एप्लीकेशन्स (MCA)', 'માસ્ટર ઓફ કમ્પ્યુટર એપ્લિકેશન્સ (MCA)'],
        'Integrated MCA (Lateral Entry)': ['एकीकृत MCA (लेटरल एंट्री)', 'ઇન્ટિગ્રેટેડ MCA (લેટરલ એન્ટ્રી)'],
        '60 Seats': ['60 सीटें', '60 બેઠકો'],
        '30 Seats': ['30 सीटें', '30 બેઠકો'],
        '2 Years (4 Semesters)': ['2 वर्ष (4 सेमेस्टर)', '2 વર્ષ (4 સેમેસ્ટર)'],
        '2 Years': ['2 वर्ष', '2 વર્ષ'],
        'High-performance computing laboratory with Gigabit LAN network.': ['गीगाबिट LAN नेटवर्क के साथ उच्च-प्रदर्शन कंप्यूटिंग प्रयोगशाला।', 'ગીગાબીટ LAN નેટવર્ક સાથે હાઇ-પર્ફોર્મન્સ કમ્પ્યુટિંગ લેબોરેટરી.'],
        'Dedicated Web Technology and Open Source Software development cell.': ['समर्पित वेब टेक्नोलॉजी और ओपन सोर्स सॉफ्टवेयर विकास प्रकोष्ठ।', 'સમર્પિત વેબ ટેક્નોલોજી અને ઓપન સોર્સ સોફ્ટવેર ડેવલપમેન્ટ સેલ.'],
        'Air-conditioned seminar hall and central digital library access.': ['वातानुकूलित सेमिनार हॉल और केंद्रीय डिजिटल पुस्तकालय सुविधा।', 'એર-કન્ડિશન્ડ સેમિનાર હોલ અને કેન્દ્રીય ડિજિટલ લાઇબ્રેરી સુવિધા.'],
        'Practical 1 HTML Institutional Layout Submission • Group 10 Laravel Portal': ['प्रैक्टिकल 1 HTML संस्थागत लेआउट प्रस्तुति • ग्रुप 10 लारवेल पोर्टल', 'પ્રેક્ટિકલ 1 HTML સંસ્થાકીય લેઆઉટ રજૂઆત • ગ્રુપ 10 લારાવેલ પોર્ટલ'],

        // Statuses & DB Table Terms
        'Confirmed': ['पुष्ट (Confirmed)', 'કન્ફર્મ (Confirmed)'],
        'Pending': ['लंबित (Pending)', 'બાકી (Pending)'],
        'RAC': ['आरएसी (RAC)', 'આરએસી (RAC)'],
        'Waiting List': ['प्रतीक्षा सूची (WL)', 'પ્રતીક્ષા યાદી (WL)'],
        'Waitlisted': ['प्रतीक्षा सूची (WL)', 'પ્રતીક્ષા યાદી (WL)'],
        'Cancelled': ['रद्द (Cancelled)', 'રદ (Cancelled)'],
        'Active': ['सक्रिय', 'સક્રિય'],
        'Verified': ['सत्यापित', 'ચકાસાયેલ'],
        'Slip': ['स्लिप', 'સ્લિપ'],
        'Edit': ['संपादित करें', 'સંપાદિત કરો'],
        'GN': ['सामान्य (GN)', 'સામાન્ય (GN)'],
        'TQ': ['तत्काल (TQ)', 'તત્કાલ (TQ)'],
        'LD': ['महिला (LD)', 'મહિલા (LD)'],
        'SS': ['वरिष्ठ (SS)', 'વરિષ્ઠ (SS)'],
        'Male': ['पुरुष', 'પુરુષ'],
        'Female': ['महिला', 'સ્ત્રી'],
        'Other': ['अन्य', 'અન્ય'],
        'K. P. Rathod': ['के. पी. राठौड़', 'કે. પી. રાઠોડ'],
        'Rajesh Sharma': ['राजेश शर्मा', 'રાજેશ શર્મા'],
        'Sanjay Deshmukh': ['संजय देशमुख', 'સંજય દેશમુખ'],
        'M. S. Ramanathan': ['एम. एस. रामनाथन', 'એમ. એસ. રામનાથન'],
        'Subhashish Roy': ['सुभाशीष रॉय', 'સુભાષીશ રોય'],
        'Ahmedabad Junction (Kalupur)': ['अहमदाबाद जंक्शन (कालूपुर)', 'અમદાવાદ જંક્શન (કાલુપુર)'],
        'New Delhi Railway Station (NDLS)': ['नई दिल्ली रेलवे स्टेशन (NDLS)', 'નવી દિલ્હી રેલવે સ્ટેશન (NDLS)'],
        'Chhatrapati Shivaji Maharaj Terminus (CSMT)': ['छत्रपति शिवाजी महाराज टर्मिनस (CSMT)', 'છત્રપતિ શિવાજી મહારાજ ટર્મિનસ (CSMT)'],
        'Chennai Central (MAS)': ['चेन्नई सेंट्रल (MAS)', 'ચેન્નઈ સેન્ટ્રલ (MAS)'],
        'Howrah Junction (HWH)': ['हावड़ा जंक्शन (HWH)', 'હાવડા જંક્શન (HWH)'],
        'Confirm & Generate E-Ticket': ['पुष्टि करें और ई-टिकट बनाएँ', 'પુષ્ટિ કરો અને ઈ-ટિકિટ બનાવો'],
        'Base Distance Fare:': ['मूल दूरी किराया:', 'મૂળ અંતર ભાડું:'],
        'Quota Surcharge:': ['कोटा अधिभार:', 'ક્વોટા સરચાર્જ:'],
        'In-Charge': ['प्रभारी', 'ઇન્ચાર્જ'],
        '• Assigned Admin:': ['• नियुक्त एडमिन:', '• નિયુક્ત એડમિન:'],
        'Phone:': ['फ़ोन:', 'ફોન:'],
        'Official Email:': ['आधिकारिक ईमेल:', 'અધિકૃત ઈમેલ:'],
        'Division:': ['मंडल:', 'ડિવિઝન:'],
        'Train': ['ट्रेन', 'ટ્રેન'],
        'Date': ['दिनांक', 'તારીખ'],
        'Fare': ['किराया', 'ભાડું'],
        'DATABASE BOOKINGS': ['डेटाबेस बुकिंग्स', 'ડેટાબેઝ બુકિંગ્સ'],
        'Bookings': ['बुकिंग्स', 'બુકિંગ્સ'],
        'Team Lead:': ['टीम लीड:', 'ટીમ લીડ:'],
        'Member:': ['सदस्य:', 'સભ્ય:'],
        'Ridham Bambhaniya (26GMCA61)': ['रिधम बंभानिया (26GMCA61)', 'રિધમ બંભાણિયા (26GMCA61)'],
        'Riya Thakkar (26GMCA33)': ['रिया ठक्कर (26GMCA33)', 'રિયા ઠક્કર (26GMCA33)'],
        'Vaibhav Senjaliya (26GMCA52)': ['वैभव सेनजलिया (26GMCA52)', 'વૈભવ સેંજલિયા (26GMCA52)'],
        'Practical 2 Submission': ['प्रैक्टिकल 2 प्रस्तुति', 'પ્રેક્ટિકલ 2 સબમિશન'],
        'Indian Tricolor CSS Token Showcase': ['भारतीय तिरंगा CSS टोकन प्रदर्शनी', 'ભારતીય તિરંગા CSS ટोकન પ્રદર્શન'],
        'CSS3 Box Model & Grid': ['CSS3 बॉक्स मॉडल और ग्रिड', 'CSS3 બોક્સ મોડેલ અને ગ્રિડ'],
        'Signifies courage, strength, and dynamic energy of the railway network.': ['रेलवे नेटवर्क के साहस, शक्ति और गतिशील ऊर्जा का प्रतीक।', 'રેલવે નેટવર્કના સાહસ, શક્તિ અને ગતિશીલ ઊર્જાનું પ્રતીક.'],
        'Signifies truth, vigilance, institutional integrity, and technological progress.': ['सत्य, सतर्कता, संस्थागत अखंडता और तकनीकी प्रगति का प्रतीक।', 'સત્ય, સતर्कતા, સંસ્થાકીય અખંડિતતા અને ટેક્નિકલ પ્રગતિનું પ્રતીક.'],
        'Signifies growth, auspiciousness, and ecological railway electrification.': ['विकास, शुभता और हरित रेलवे विद्युतीकरण का प्रतीक।', 'વિકાસ, શુભતા અને હરિત રેલવે વિદ્યુતીકરણનું પ્રતીક.'],
        'Specialized in CSS box models, navigation bars, and responsive media query stacking.': ['CSS बॉक्स मॉडल, नेविगेशन बार और रिस्पॉन्सिव मीडिया क्वेरी स्टैकिंग में विशेषज्ञ।', 'CSS બોક્સ મોડેલ્સ, નેવિગેશન બાર અને રિસ્પોન્સિવ મીડિયા ક્વેરી સ્ટેકિંગમાં નિષ્ણાત.'],
        'Specialized in color palette consistency, UI form elements, and button states.': ['रंग पैलेट संगति, UI फ़ॉर्म तत्वों और बटन स्टेट्स में विशेषज्ञ।', 'રંગ પેલેટ સુસંગતતા, UI ફોર્મ તત્વો અને બટન સ્ટેટ્સમાં નિષ્ણાત.'],
        'Specialized in responsive layout grids, flexbox containers, and Laravel Blade layouts.': ['रिस्पॉन्सिव लेआउट ग्रिड, फ्लेक्सबॉक्स कंटेनर और लारवेल ब्लेड लेआउट में विशेषज्ञ।', 'રિસ્પોન્સિવ લેઆઉટ ગ્રિડ્સ, ફ્લેક્સબોક્સ કન્ટેનર અને લારાવેલ બ્લેડ લેઆઉટમાં નિષ્ણાત.'],
        'Practical 4 • Lead: Vaibhav Senjaliya (26GMCA52)': ['प्रैक्टिकल 4 • प्रमुख: वैभव सेनजलिया (26GMCA52)', 'પ્રેક્ટિકલ 4 • લીડ: વૈભવ સેંજલિયા (26GMCA52)'],
        'Type': ['टाइप करें', 'ટાઇપ કરો'],
        'to calculate,': ['गणना करने के लिए,', 'ગણતરી કરવા માટે,'],
        'to delete,': ['हटाने के लिए,', 'કાઢી નાખવા માટે,'],
        'to clear.': ['साफ़ करने के लिए।', 'સાફ કરવા માટે.'],
        'Practical 7 Submission': ['प्रैक्टिकल 7 प्रस्तुति', 'પ્રેક્ટિકલ 7 સબમિશન'],
        'Stores student credentials, technical stack, and capstone project directly into SQLite/MySQL database.': ['छात्र विवरण, तकनीकी स्टैक और कैपस्टोन प्रोजेक्ट को सीधे SQLite/MySQL डेटाबेस में सहेजता है।', 'વિદ્યાર્થીની વિગતો, ટેક્નિકલ સ્ટેક અને કેપસ્ટોન પ્રોજેક્ટને સીધા SQLite/MySQL ડેટાબેઝમાં સાચવે છે.'],
        'Candidate Registration Details': ['उम्मीदवार पंजीकरण विवरण', 'ઉમેદવાર નોંધણી વિગતો'],
        'K.K. Shastri Educational Campus, Khokhra Road, Maninagar (East), Ahmedabad - 380008, Gujarat.': ['के. के. शास्त्री शैक्षणिक परिसर, खोखरा रोड, मणिनगर (पूर्व), अहमदाबाद - 380008, गुजरात।', 'કે. કે. શાસ્ત્રી શૈક્ષણિક કેમ્પસ, ખોખરા રોડ, મણિનગર (પૂર્વ), અમદાવાદ - 380008, ગુજરાત.'],
        '(`26GMCA61`) - Team Lead': ['(`26GMCA61`) - टीम लीड', '(`26GMCA61`) - ટીમ લીડ'],
        '(`26GMCA33`) - Core Member': ['(`26GMCA33`) - मुख्य सदस्य', '(`26GMCA33`) - મુખ્ય સભ્ય'],
        '(`26GMCA52`) - Developer': ['(`26GMCA52`) - डेवलपर', '(`26GMCA52`) - ડેવલપર'],
        'Eloquent Pagination': ['एलोक्यूएंट पेजिनेशन', 'એલોક્વન્ટ પેજિનેશન'],
        'Just like selecting different libraries in a Library Management System gives data of that specific library with its assigned Librarian, selecting any of our 5 Railway Systems displays the train routes, station data, and bookings managed by that specific Division\'s': ['जिस प्रकार पुस्तकालय प्रबंधन प्रणाली में अलग-अलग पुस्तकालय चुनने से उस पुस्तकालय और लाइब्रेरियन का डेटा मिलता है, उसी प्रकार हमारी 5 रेलवे प्रणालियों में से किसी को भी चुनने पर उस मंडल के ट्रेन रूट, स्टेशन डेटा और बुकिंग्स दिखती हैं — जिन्हें नियंत्रित करते हैं:', 'જેમ લાઇબ્રેરી મેનેજમેન્ટ સિસ્ટમમાં અલગ-અલગ લાઇબ્રેરી પસંદ કરવાથી તે લાઇબ્રેરી અને લાઇબ્રેરિયનનો ડેટા મળે છે, તેમ અમારી 5 રેલવે સિસ્ટમ્સમાંથી કોઈપણ પસંદ કરવાથી તે ડિવિઝનના ટ્રેન રૂટ્સ, સ્ટેશન ડેટા અને બુકિંગ્સ દેખાય છે — જેનું સંચાલન કરે છે:']
    };

    function t(key, lang) {
        var entry = PAIRS[key];
        if (!entry) return null;
        return lang === 'hi' ? entry[0] : (lang === 'gu' ? entry[1] : key);
    }

    function replacePatterns(str, lang) {
        var isHi = (lang === 'hi');
        var rules = isHi ? [
            [/^(.*?)\s+Division\s*\(([^)]+)\)\s*▾$/i, '$1 मंडल ($2) ▾'],
            [/^(.*?)\s+Bambhaniya\s*▾$/i, 'रिधम बंभानिया ▾'],
            [/^(.*?)\s+Thakkar\s*▾$/i, 'रिया ठक्कर ▾'],
            [/^(.*?)\s+Senjaliya\s*▾$/i, 'वैभव सेनजलिया ▾'],
            [/^Station Superintendent\s*•\s*(.+)$/i, 'स्टेशन अधीक्षक • $1'],
            [/^(Western|Northern|Central|Southern|Eastern)\s+Railway\s*\(([A-Z]+)\)\s*•\s*Code:$/i, '$1 रेलवे ($2) • कोड:'],
            [/^Select Train in (.+?) Division:\s*\*$/i, 'ट्रेन चुनें ($1 मंडल): *'],
            [/^(.+?)\s+Division\s*\(([^)]+)\)\s*—\s*Admin:\s*(.+)$/i, '$1 मंडल ($2) — एडमिन: $3'],
            [/^(.+?)\s+Division$/i, '$1 मंडल'],
            [/^Admin:\s*(.+)$/i, 'एडमिन: $1'],
            [/^SYSTEM:\s*(.+)$/i, 'प्रणाली: $1'],
            [/^Zone:\s*(.+)$/i, 'ज़ोन: $1'],
            [/^Showing\s+(\d+)\s+to\s+(\d+)\s+of\s+(\d+)\s+results$/i, 'दिखा रहे हैं $1 से $2 (कुल $3 परिणाम)'],
            [/^\(Page\s+(\d+)\s+of\s+(\d+)\)$/i, '(पृष्ठ $1 / $2)'],
            [/^\(Min\s+(\d+)\s+Satisfied\s*✔\)$/i, '(न्यूनतम $1 पूर्ण ✔)'],
            [/^(\d+)\s+matching tickets$/i, '$1 मिलान टिकट'],
            [/^(\d[\d,]*)\s+Passengers$/i, '$1 यात्री'],
            [/^(\d+)\s+Trains$/i, '$1 ट्रेनें'],
            [/^(\d+)\s+Tickets$/i, '$1 टिकट'],
            [/^(\d+)\s+tickets$/i, '$1 टिकट'],
            [/^(\d+)\s+bookings$/i, '$1 बुकिंग्स'],
            [/^(\d+)\s+Entries$/i, '$1 प्रविष्टियाँ'],
            [/^Edit Reservation Details\s*\(PNR:\s*([^)]+)\)$/i, 'आरक्षण विवरण संपादित करें (PNR: $1)'],
            [/^Logged In:\s*(.+)$/i, 'लॉग इन: $1'],
            [/^Log in as\s+(.+)$/i, '$1 के रूप में लॉग इन करें'],
            [/^View (.+?)'s Bookings Dataset\s*→$/i, '$1 की बुकिंग सूची देखें →'],
            [/^(\d+)\s+Tickets Saved\s*\(Min\s*(\d+)\s*✔\)$/i, '$1 टिकट सहेजे गए (न्यूनतम $2 ✔)'],
            [/^Train #([A-Z0-9-]+)$/i, 'ट्रेन #$1'],
            [/^(\d+)\s+yrs\s*•\s*(Male|Female|Other)$/i, '$1 वर्ष • $2'],
            [/^✔ Req 3:\s*Min (\d+) Entries\s*\((\d+) Total\)$/i, '✔ Req 3: न्यूनतम $1 प्रविष्टियाँ (कुल $2)']
        ] : [
            [/^(.*?)\s+Division\s*\(([^)]+)\)\s*▾$/i, '$1 ડિવિઝન ($2) ▾'],
            [/^(.*?)\s+Bambhaniya\s*▾$/i, 'રિધમ બંભાણિયા ▾'],
            [/^(.*?)\s+Thakkar\s*▾$/i, 'રિયા ઠક્કર ▾'],
            [/^(.*?)\s+Senjaliya\s*▾$/i, 'વૈભવ સેંજલિયા ▾'],
            [/^Station Superintendent\s*•\s*(.+)$/i, 'સ્ટેશન સુપરિન્ટેન્ડેન્ટ • $1'],
            [/^(Western|Northern|Central|Southern|Eastern)\s+Railway\s*\(([A-Z]+)\)\s*•\s*Code:$/i, '$1 રેલવે ($2) • કોડ:'],
            [/^Select Train in (.+?) Division:\s*\*$/i, 'ટ્રેન પસંદ કરો ($1 ડિવિઝન): *'],
            [/^(.+?)\s+Division\s*\(([^)]+)\)\s*—\s*Admin:\s*(.+)$/i, '$1 ડિવિઝન ($2) — એડમિન: $3'],
            [/^(.+?)\s+Division$/i, '$1 ડિવિઝન'],
            [/^Admin:\s*(.+)$/i, 'એડમિન: $1'],
            [/^SYSTEM:\s*(.+)$/i, 'સિસ્ટમ: $1'],
            [/^Zone:\s*(.+)$/i, 'ઝોન: $1'],
            [/^Showing\s+(\d+)\s+to\s+(\d+)\s+of\s+(\d+)\s+results$/i, 'બતાવી રહ્યા છીએ $1 થી $2 (કુલ $3 પરિણામો)'],
            [/^\(Page\s+(\d+)\s+of\s+(\d+)\)$/i, '(પેજ $1 / $2)'],
            [/^\(Min\s+(\d+)\s+Satisfied\s*✔\)$/i, '(ઓછામાં ઓછી $1 પૂર્ણ ✔)'],
            [/^(\d+)\s+matching tickets$/i, '$1 મેળ ખાતી ટિકિટો'],
            [/^(\d[\d,]*)\s+Passengers$/i, '$1 મુસાફરો'],
            [/^(\d+)\s+Trains$/i, '$1 ટ્રેનો'],
            [/^(\d+)\s+Tickets$/i, '$1 ટિકિટો'],
            [/^(\d+)\s+tickets$/i, '$1 ટિકિટો'],
            [/^(\d+)\s+bookings$/i, '$1 બુકિંગ્સ'],
            [/^(\d+)\s+Entries$/i, '$1 એન્ટ્રીઓ'],
            [/^Edit Reservation Details\s*\(PNR:\s*([^)]+)\)$/i, 'રિઝર્વેશન વિગતો સુધારો (PNR: $1)'],
            [/^Logged In:\s*(.+)$/i, 'લૉગ ઇન: $1'],
            [/^Log in as\s+(.+)$/i, '$1 તરીકે લૉગ ઇન કરો'],
            [/^View (.+?)'s Bookings Dataset\s*→$/i, '$1 ની બુકિંગ યાદી જુઓ →'],
            [/^(\d+)\s+Tickets Saved\s*\(Min\s*(\d+)\s*✔\)$/i, '$1 ટિકિટો સાચવેલ (ઓછામાં ઓછી $2 ✔)'],
            [/^Train #([A-Z0-9-]+)$/i, 'ટ્રેન #$1'],
            [/^(\d+)\s+yrs\s*•\s*(Male|Female|Other)$/i, '$1 વર્ષ • $2'],
            [/^✔ Req 3:\s*Min (\d+) Entries\s*\((\d+) Total\)$/i, '✔ Req 3: ઓછામાં ઓછી $1 એન્ટ્રીઓ (કુલ $2)']
        ];

        var res = str;
        for (var i = 0; i < rules.length; i++) {
            res = res.replace(rules[i][0], rules[i][1]);
        }
        return res !== str ? res : null;
    }

    function lookup(text, lang) {
        if (!text) return null;
        var norm = text.replace(/\s+/g, ' ').trim();
        if (!norm) return null;

        var hit = t(norm, lang);
        if (hit) return hit;

        var m = norm.match(/^([\u2190-\u2BFF\uFE0F\u200D\uD83C-\uDBFF\uDC00-\uDFFF•✔🔍📋🔁💾🖨️🚆🏛️👑👤📄🔐🎫📚🐘\s]+)?(.+?)([\s→➔↗]*)$/);
        if (m) {
            var core = (m[2] || '').trim();
            var coreHit = t(core, lang) || replacePatterns(core, lang);
            if (coreHit) return (m[1] || '') + coreHit + (m[3] || '');
        }

        var colonIdx = norm.indexOf(':');
        if (colonIdx > 0 && colonIdx < norm.length - 1) {
            var head = norm.slice(0, colonIdx + 1).trim();
            var tail = norm.slice(colonIdx + 1);
            var hHit = lookup(head, lang);
            if (hHit) return hHit + tail;
        }

        return replacePatterns(norm, lang);
    }

    function isLaravelRecordCell(p) {
        if (!p || !p.closest) return false;
        if (!p.closest('tbody td')) return false;
        if (p.closest('button, a, .badge, .status-pill')) return false;
        // Skip only if inside a table that lists DB rows (keep layout tables like Practical 1 translatable!)
        return Boolean(p.closest('table.data-table, table.table, table[data-records-table], .table-responsive table, .table-wrap table'));
    }

    function lookupTableCell(text, lang) {
        var norm = (text || '').replace(/\s+/g, ' ').trim();
        if (!norm || norm === 'Ridham Bambhaniya' || norm === 'Riya Thakkar' || norm === 'Vaibhav Senjaliya') return null;
        var hit = t(norm, lang);
        if (hit) return hit;
        if (/^(Admin:|Train #|\d+\s+yrs\s*•)/.test(norm)) {
            return replacePatterns(norm, lang);
        }
        return null;
    }

    function applyLaravelLocale() {
        var lang = window.__LARAVEL_LOCALE__ || 'en';
        if (lang === 'en' || !document.body) return;

        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var p = node.parentElement;
            if (!p || !p.tagName) continue;
            if (['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA'].indexOf(p.tagName) !== -1) continue;
            if (p.closest && p.closest('pre, code, .code-block, .php-code-box, .php-output-box, .lang-group')) continue;

            var raw = node.nodeValue;
            if (!raw || !raw.trim()) continue;
            var hit = isLaravelRecordCell(p) ? lookupTableCell(raw, lang) : lookup(raw, lang);
            if (hit) {
                var lead = raw.match(/^\s*/)[0];
                var trail = raw.match(/\s*$/)[0];
                node.nodeValue = lead + hit + trail;
            }
        }

        document.querySelectorAll('input[placeholder]').forEach(function (inp) {
            var ph = (inp.getAttribute('placeholder') || '').trim();
            var hit = lookup(ph, lang);
            if (hit) inp.setAttribute('placeholder', hit);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyLaravelLocale);
    } else {
        applyLaravelLocale();
    }
})();
