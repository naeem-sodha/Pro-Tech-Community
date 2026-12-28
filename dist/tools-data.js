const CATS=[
['pdf','PDF Studio','પીડીએફ સ્ટુડિયો','file','PDF processing, convert and organise','#e9f0ff'],
['image','Image & Resize','ફોટો અને રીસાઇઝ','image','Resize, convert and optimise photos','#e7f6f2'],
['photo','Photo Editor','ફોટો એડિટર','edit','Touch-ups, signatures and graphics','#f3e9ff'],
['print','Print & Cards','પ્રિન્ટ અને કાર્ડ','printer','Print sheets, ID cards and QR codes','#fff1e3'],
['docs','Document Makers','દસ્તાવેજ બનાવો','doc','Professional forms and templates','#e7f6f4'],
['business','Business & GST','બિઝનેસ અને જીએસટી','calc','Estimates, tax arithmetic and budgets','#fdf0d9'],
['education','Education','શિક્ષણ','book','Exam, practice and classroom tools','#e9edff'],
['design','Design Studio','ડિઝાઇન સ્ટુડિયો','design','Cards, banners, invitations and posters','#fce8ef'],
['text','Text & SEO','ટેક્સ્ટ અને એસઇઓ','text','Write, analyse, convert and extract','#e6f0fb'],
['utility','Calculators & Utility','ગણતરી અને ઉપયોગી ટૂલ','util','Everyday calculation and utilities','#e6f4ef'],
['effects','Photo Effects','ફોટો ઇફેક્ટ','image','Creative visual transformations','#f1e9fe'],
['fun','Fun & Names','મનોરંજન અને નામ','heart','Entertainment and personalised cards','#fff1e3'],
['games','Brain Games','મગજની રમતો','game','Interactive puzzles and activities','#e6efff'],
['shop','Shop Toolkit','શોપ ટૂલકિટ','shop','Daily cyber café workflows','#e7f6f2'],
['festival','Festivals & Stickers','તહેવાર અને સ્ટિકર','design','Celebration graphics and sharing','#fce8ef']
];
// Original functional catalog. The reference site's public tool inventory is used as a coverage checklist, not copied design or copy.
const RAW=`pdf|scan|Document Scanner & PDF|દસ્તાવેજ સ્કેનર અને પીડીએફ|scan
pdf|pdf-jpg|PDF to JPG|પીડીએફથી જેપીજી|pdf-jpg
pdf|pdf-compress|PDF Compressor|પીડીએફ કોમ્પ્રેસ|pdf-compress
pdf|pdf-booklet|PDF Booklet / 2-in-1 / 4-in-1|પીડીએફ બુકલેટ|pdf-booklet
pdf|images-pdf|Images to PDF|ફોટાથી પીડીએફ|images-pdf
pdf|pdf-editor|PDF Editor|પીડીએફ એડિટર|pdf-overlay
pdf|pdf-merge|Merge PDFs|પીડીએફ જોડો|pdf-merge
pdf|pdf-unlock|PDF Unlock (known password)|પાસવર્ડ જાણીતો હોય તે પીડીએફ|pdf-unlock
pdf|pdf-watermark|PDF Watermark|પીડીએફ વોટરમાર્ક|pdf-overlay
pdf|pdf-crop|PDF Crop|પીડીએફ ક્રોપ|pdf-crop
pdf|pdf-split|Extract / Split PDF|પીડીએફ પેજ અલગ કરો|pdf-split
pdf|pdf-sign|Sign PDF|પીડીએફ પર સહી|pdf-overlay
pdf|pdf-text|PDF to Text|પીડીએફમાંથી લખાણ|pdf-text
pdf|pdf-number|PDF Page Numbers|પેજ નંબર|pdf-overlay
pdf|pdf-header|PDF Header & Footer|હેડર અને ફૂટર|pdf-overlay
pdf|pdf-rotate|PDF Rotate & Reorder|પેજ ફેરવો અને ગોઠવો|pdf-rotate
image|favicon|Favicon Maker|ફેવિકોન બનાવો|favicon
image|photo-resize|Photo & Signature Resizer|ફોટો અને સહીની સાઇઝ|photo-resize
image|bg-remove|Background Remover|બેકગ્રાઉન્ડ દૂર કરો|bg-remove
image|thumbnail|Thumbnail Resizer|થમ્બનેલ રીસાઇઝ|photo-resize
image|crop|Image Crop & Rotate|ફોટો ક્રોપ અને ફેરવો|crop
image|photo-compress|Image Compressor (KB)|ફોટો KBમાં કોમ્પ્રેસ|photo-compress
image|heic|HEIC to JPG|હેઇકથી જેપીજી|heic
image|yt-thumbnail|YouTube Thumbnail Viewer|યુટ્યુબ થમ્બનેલ જુઓ|yt-thumbnail
image|ico-png|ICO to PNG|આઇકો થી પીએનજી|image-format
image|image-format|Image Format Converter|ફોટો ફોર્મેટ બદલો|image-format
image|ico|ICO Converter|આઇકો કન્વર્ટર|favicon
image|webp-jpg|WebP to JPG|વેબપીથી જેપીજી|image-format
photo|signature|Signature Maker|ડિજિટલ સહી બનાવો|signature
photo|blur|Photo Blur|ફોટો બ્લર|effect
photo|bw-bg|Selective B&W|ફક્ત બેકગ્રાઉન્ડ બ્લેક વ્હાઇટ|selective
photo|color-pick|Color Picker|ફોટોમાંથી રંગ પસંદ કરો|color-pick
photo|border|Photo Border|ફોટો બોર્ડર|effect
photo|photo-text|Name / Date on Photo|ફોટો પર નામ અને તારીખ|effect
photo|reel-cover|Reel Cover Maker|રીલ કવર બનાવો|card
photo|collage|Photo Collage|ફોટો કોલાજ|collage
photo|image-watermark|Image Watermark|ફોટો વોટરમાર્ક|effect
photo|meme|Meme Maker|મીમ બનાવો|card
photo|grayscale|Black & White Photo|બ્લેક વ્હાઇટ ફોટો|effect
print|passport|Passport Photo Sheet|પાસપોર્ટ ફોટો શીટ|photo-sheet
print|stamp|Stamp Designer|સ્ટેમ્પ ડિઝાઇન|stamp
print|visiting|Visiting Card|વિઝિટિંગ કાર્ડ|card
print|a4-layout|A4 Photo Layout|એ-ફોર ફોટો ગોઠવણી|photo-sheet
print|bulk-id|Bulk ID Card (CSV)|જથ્થાબંધ આઈડી કાર્ડ|bulk-card
print|employee-id|Employee ID Card|કર્મચારી આઈડી કાર્ડ|card
print|qr|QR Code Generator|ક્યુઆર કોડ બનાવો|qr
print|qr-scan|QR Code Scanner|ક્યુઆર કોડ વાંચો|qr-scan
print|bulk-visiting|Bulk Visiting Card (CSV)|જથ્થાબંધ વિઝિટિંગ કાર્ડ|bulk-card
print|qr-design|QR Designer|ક્યુઆર ડિઝાઇન|qr
print|student-id|Student ID Card|વિદ્યાર્થી આઈડી કાર્ડ|card
print|id-card|ID Card Maker|આઈડી કાર્ડ બનાવો|card
print|multi-a4|Multiple Images on A4|એ-ફોર પર અનેક ફોટા|photo-sheet
docs|biodata|Marriage Biodata|લગ્ન બાયોડેટા|document
docs|payslip|Salary Slip|પગાર સ્લિપ|document
docs|offer|Offer & Experience Letter|ઓફર અને અનુભવ પત્ર|document
docs|affidavit|Affidavit Draft|સોગંદનામાનો ડ્રાફ્ટ|document
docs|price-tag|Price Tag Maker|પ્રાઇસ ટેગ|card
docs|admit|School Admit Card|પરીક્ષા હોલ ટિકિટ|card
docs|letterhead|Letterhead Maker|લેટરહેડ|document
docs|resume|Resume Maker|રિઝ્યૂમે બનાવો|document
docs|invoice|Invoice Maker|ઇન્વોઇસ બનાવો|billing
docs|donation|Donation Receipt|દાનની રસીદ|billing
docs|lc|Leaving Certificate Application|એલસી અરજી|document
docs|school-app|School / College Application|શાળા કોલેજ અરજી|document
docs|quotation|Quotation Maker|ક્વોટેશન બનાવો|billing
docs|rent|Rent Draft & Receipt|ભાડા કરાર ડ્રાફ્ટ / રસીદ|document
docs|text-pdf|Text to PDF|લખાણથી પીડીએફ|document
docs|typing|Gujarati / Hindi / English Typing|ગુજરાતી હિન્દી અંગ્રેજી ટાઇપિંગ|typing
docs|shipping|Shipping Label / Packing Slip|શિપિંગ લેબલ|card
docs|cash-receipt|Cash Receipt|રોકડ રસીદ|billing
business|salary|Salary Calculator|પગાર ગણતરી|calc
business|gst|GST Calculator|જીએસટી ગણતરી|calc
business|gst-inclusive|GST Inclusive / Exclusive|જીએસટી સાથે કે વગર|calc
business|print-cost|Printing Cost Calculator|પ્રિન્ટિંગ ખર્ચ|calc
business|income-tax|Income Tax Estimate|આવકવેરા અંદાજ|tax
business|investment|SIP / FD / RD Calculator|એસઆઈપી એફડી આરડી|calc
business|cash-denom|Cash Denomination Counter|નોટ અને સિક્કા ગણતરી|calc
education|marks|CGPA / Marks / Attendance|સી.જી.પી.એ. માર્ક્સ હાજરી|calc
education|typing-test|Typing Speed Test|ટાઇપિંગ સ્પીડ ટેસ્ટ|typing-test
education|timetable|Timetable Maker|સમયપત્રક બનાવો|document
education|graph|Graph Paper Maker|ગ્રાફ પેપર બનાવો|graph
education|question|Question Paper Maker|પ્રશ્નપત્ર બનાવો|document
education|handwriting|Text to Handwriting|હસ્તલેખન શૈલી|document
education|bulk-admit|Bulk Admit Card (CSV)|હોલ ટિકિટ જથ્થાબંધ|bulk-card
education|question-pro|Question Paper & Answer Key|પ્રશ્નપત્ર અને ઉત્તરકુંજી|document
education|omr|OMR Sheet & Checker|ઓએમઆર શીટ અને ચેકર|omr
design|calendar|Calendar Maker|કેલેન્ડર બનાવો|calendar
design|certificate|Certificate Maker|સર્ટિફિકેટ બનાવો|card
design|wedding|Wedding Invitation|લગ્ન આમંત્રણ|card
design|naamkaran|Naming Ceremony Invitation|નામકરણ આમંત્રણ|card
design|badge|Badge & Seal Maker|બેજ અને સીલ|stamp
design|flex|Banner / Flex Maker|બેનર અને ફ્લેક્સ|card
design|condolence|Condolence Card|શ્રદ્ધાંજલિ કાર્ડ|card
design|logo|Logo Maker|લોગો બનાવો|stamp
design|photo-invite|Photo Invitation|ફોટો આમંત્રણ|card
design|bulk-cert|Bulk Certificates (CSV)|બલ્ક સર્ટિફિકેટ|bulk-card
design|poster|Poster & Status Maker|પોસ્ટર અને સ્ટેટસ|card
design|housewarming|Housewarming Invitation|ગૃહપ્રવેશ આમંત્રણ|card
design|birthday|Birthday Invitation|જન્મદિવસ આમંત્રણ|card
text|voice|Voice Typing|બોલીને ટાઇપ કરો|voice
text|number-words|Number to Words|આંકડા શબ્દોમાં|number-words
text|meta|Meta Title & Description|એસઇઓ ટાઇટલ વર્ણન|meta
text|krutidev|Kruti Dev / Unicode Converter|કૃતિદેવ યુનિકોડ|krutidev
text|case|Text Case Converter|લખાણનું કેસ બદલો|text-case
text|wordcount|Word Counter|શબ્દો ગણો|wordcount
text|password|Password Generator|મજબૂત પાસવર્ડ બનાવો|password
text|ocr|Image to Text (OCR)|ફોટોમાંથી લખાણ|ocr
utility|ip|Public IP Checker|આઈપી તપાસ|ip
utility|age|Age Calculator|ઉંમર ગણતરી|calc
utility|hash|MD5 / SHA-256 Hash|હેશ બનાવો|hash
utility|emi|EMI Calculator|ઈએમઆઈ ગણતરી|calc
utility|percentage|Percentage Calculator|ટકાવારી ગણતરી|calc
utility|date|Date Difference|તારીખનો તફાવત|calc
utility|units|Unit Converter|એકમ રૂપાંતર|calc
utility|scientific|Scientific Calculator|વૈજ્ઞાનિક કેલ્ક્યુલેટર|scientific
utility|stopwatch|Stopwatch & Laps|સ્ટોપવોચ અને લેપ|stopwatch
effects|caricature|Caricature Maker|મજેદાર કાર્ટૂન ચહેરો|effect
effects|avatar|Superhero Avatar|સુપરહીરો અવતાર|card
effects|symmetry|Face Symmetry|ચહેરાની સમમિતિ|symmetry
effects|dp-frame|DP Photo Frame|ડીપી ફોટો ફ્રેમ|effect
effects|bg-change|Background Changer|બેકગ્રાઉન્ડ બદલો|bg-remove
effects|comic|Comic Strip|કોમિક સ્ટ્રીપ|collage
effects|sketch|Pencil Sketch|પેન્સિલ સ્કેચ|effect
effects|profile|Profile Photo Designer|પ્રોફાઇલ ફોટો ડિઝાઇન|effect
effects|cartoon|Cartoon Photo|કાર્ટૂન ફોટો|effect
effects|eye|Eye Colour Changer|આંખનો રંગ બદલો|paint
effects|hair|Hair Colour Changer|વાળનો રંગ બદલો|paint
effects|pixel|Pixel Art Maker|પિક્સલ આર્ટ|pixel
fun|kundli|Basic Kundli Chart (Approx.)|મૂળભૂત કુંડળી ચાર્ટ (અંદાજિત)|kundli
fun|prank-call|Prank Incoming Call|મજાક માટે નકલી કોલ|prank
fun|couple|Couple Name Mixer|કપલ નામ મિક્સ|fun
fun|breaking|Funny Breaking News|મજેદાર બ્રેકિંગ ન્યૂઝ|card
fun|wish|Birthday & Festival Wish|તહેવાર અને જન્મદિવસ શુભેચ્છા|card
fun|superpower|Superpower Game|સુપર પાવર ગેમ|fun
fun|love|Love Calculator (fun)|લવ કેલ્ક્યુલેટર મનોરંજન|fun
fun|lucky|Lucky Number (fun)|લકી નંબર મનોરંજન|fun
fun|baby|Baby Name Ideas|બાળકોના નામ|fun
fun|lie|Prank Lie Detector|મજાક માટે લાઈ ડિટેક્ટર|prank
fun|newspaper|Funny Newspaper|મજેદાર અખબાર|card
fun|personality|Name Personality (fun)|નામ પરથી મનોરંજન|fun
fun|countdown|Shareable Countdown|કાઉન્ટડાઉન શેર કરો|countdown
fun|colors|Random Color Palette|રંગ પેલેટ|colors
fun|santa|Secret Santa|સિક્રેટ સાંતા|fun
fun|award|Funny Award Certificate|મજેદાર એવોર્ડ|card
fun|friendship|Friendship Calculator (fun)|મિત્રતા કેલ્ક્યુલેટર|fun
games|merge-game|Number Merge Puzzle|નંબર મર્જ પઝલ|game-merge
games|wheel|Spin Wheel & Random Picker|સ્પિન વ્હીલ|wheel
games|hidden|Hidden Object Finder|છુપાયેલી વસ્તુ શોધો|quiz-game
games|illusion-quiz|Optical Illusion Quiz|દૃષ્ટિભ્રમ ક્વિઝ|quiz-game
games|wordsearch|Word Search|શબ્દ શોધ|wordsearch
games|ttt|Tic Tac Toe|ટિક ટેક ટો|ttt
games|impossible|Impossible Object Quiz|અશક્ય આકાર ક્વિઝ|quiz-game
games|zoom|Zoomed Image Guessing|ઝૂમ ફોટો ઓળખો|quiz-game
games|illusion|Optical Illusion Demo|દૃષ્ટિભ્રમ ડેમો|quiz-game
games|sudoku|Sudoku|સુડોકુ|sudoku
shop|seva-poster|Service Centre Poster|સેવા શોપ પોસ્ટર|card
shop|rename|Auto Document Renamer (OCR)|દસ્તાવેજ નામકરણ|rename
shop|token|Token / Queue Slip|ટોકન અને કતાર|token
shop|rate-list|Shop Rate Board|શોપ રેટ બોર્ડ|card
shop|whatsapp|WhatsApp Direct Sender|સીધો વોટ્સએપ મેસેજ|whatsapp
shop|exam-age|Exam Age Eligibility|પરીક્ષા ઉંમર પાત્રતા|calc
festival|new-year|New Year Countdown & Card|નવા વર્ષનું કાર્ડ|card
festival|christmas|Christmas Card & Photo|ક્રિસમસ કાર્ડ|card
festival|sticker|WhatsApp Sticker Maker|વોટ્સએપ સ્ટિકર|sticker
print|photo-print-8|8 Photos on 4×6|ચાર બાય છ પર 8 ફોટા|photo-pro
print|photo-print-a4|A4 Full Photo Print|A4 સંપૂર્ણ ફોટો|photo-pro
print|photo-print-4x6|4×6 Photo Print|ચાર બાય છ ફોટો પ્રિન્ટ|photo-pro
print|photo-4x6-a4|4×6 Photos on A4|A4 પર ચાર બાય છ ફોટા|photo-pro
print|notary-photo|Notary Photo Maker|નોટરી ફોટો બનાવો|photo-pro
print|joint-photo|Joint Photo Maker|જોઇન્ટ ફોટો બનાવો|photo-pro
pdf|document-album|Document Album|દસ્તાવેજ આલ્બમ|document-pro
photo|document-crop-pro|Document Crop & Straighten|દસ્તાવેજ ક્રોપ અને સીધો કરો|document-pro
image|remove-bg-pro|Background Removal Studio|બેકગ્રાઉન્ડ દૂર કરો સ્ટુડિયો|document-pro
print|pvc-card-print|Existing ID / PVC Card Print|જૂનું ID / PVC કાર્ડ પ્રિન્ટ|photo-pro
docs|job-application|Job Application Maker|નોકરી અરજી બનાવો|document`;
const TOOLS=RAW.split('\n').map((line,i)=>{const [cat,id,name,gu,kind]=line.split('|');return {cat,id,name,gu,kind,i}});
