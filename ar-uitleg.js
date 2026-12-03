// Uitleg in Ali's sjabloon: vraag in het Arabisch, wat bedoeld wordt, kort NL-voorbeeld + Arabische vertaling, kernwoorden NL = AR.
const AR = {
  // ---------- Voordracht ----------
  "Voor wie is je voordracht bedoeld? Hoe heb je daar rekening mee gehouden?": {
    vraag: "لمن كان عرضك موجهاً؟ وكيف راعيت ذلك؟",
    bedoeling: "المقصود: من هو جمهورك، وما الذي غيّرته في كلامك بسببهم (الكلمات، الأمثلة، الأسلوب).",
    nl: "Mijn voordracht is voor jongeren en ouders. Daarom heb ik moeilijke woorden uitgelegd en een herkenbaar voorbeeld gebruikt.",
    ar: "عرضي موجّه للشباب والآباء. لذلك شرحت الكلمات الصعبة واستخدمت مثالاً مألوفاً.",
    woorden: [["doelgroep", "الفئة المستهدفة"], ["publiek", "الجمهور"], ["rekening houden met", "يراعي"], ["herkenbaar", "مألوف"]] },
  "Hoe is je voordracht opgebouwd?": {
    vraag: "كيف بنيت عرضك؟",
    bedoeling: "المقصود: ماذا قلت في البداية والوسط والنهاية، ولماذا رتبته هكذا.",
    nl: "In de inleiding stelde ik een vraag aan het publiek. In de kern gaf ik het probleem, de oorzaken en een oplossing. In het slot gaf ik mijn standpunt.",
    ar: "في المقدمة طرحت سؤالاً على الجمهور. في الجزء الرئيسي عرضت المشكلة وأسبابها وحلاً. وفي الخاتمة قدّمت رأيي.",
    woorden: [["inleiding", "المقدمة"], ["kern", "الجزء الرئيسي / الصلب"], ["slot", "الخاتمة"], ["opbouw", "البناء / الترتيب"]] },
  "Is je voordracht een betoog of een beschouwing? Wat is het verschil?": {
    vraag: "هل عرضك مقال إقناعي أم تأملي؟ وما الفرق؟",
    bedoeling: "المقصود: هل أردت إقناع الجمهور برأي واحد، أم عرض عدة آراء ليفكروا بأنفسهم.",
    nl: "Mijn voordracht is een betoog, want ik wil het publiek overtuigen. Een beschouwing laat meerdere kanten zien zonder te overtuigen.",
    ar: "عرضي مقال إقناعي لأنني أريد إقناع الجمهور. أما التأملي فيعرض عدة جوانب دون محاولة الإقناع.",
    woorden: [["betoog", "نص إقناعي"], ["beschouwing", "نص تأملي"], ["overtuigen", "يُقنِع"], ["standpunt", "الموقف / الرأي"]] },
  "Welke retorische middelen heb je gebruikt?": {
    vraag: "ما الأساليب البلاغية التي استخدمتها؟",
    bedoeling: "المقصود: ما الحيل التي استعملتها لتجذب الجمهور وتقنعهم، ولماذا.",
    nl: "Ik begon met een retorische vraag om het publiek te laten nadenken. Ook gebruikte ik een voorbeeld uit het nieuws.",
    ar: "بدأت بسؤال بلاغي لأجعل الجمهور يفكر. واستخدمت أيضاً مثالاً من الأخبار.",
    woorden: [["retorische middelen", "الأساليب البلاغية"], ["retorische vraag", "سؤال بلاغي"], ["voorbeeld", "مثال"], ["oogcontact", "التواصل البصري"]] },
  "Wat is je sterkste argument? Waarom?": {
    vraag: "ما هي أقوى حجة لديك؟ ولماذا؟",
    bedoeling: "المقصود: اختر حجة واحدة واشرح لماذا هي مقنعة (صحيحة، ولها دليل).",
    nl: "Mijn sterkste argument is dat lang wachten de problemen van kinderen groter maakt. Dat is sterk omdat de inspecties dat in 2025 vaststelden.",
    ar: "أقوى حجة لدي أن الانتظار الطويل يزيد مشاكل الأطفال. وهي قوية لأن جهات التفتيش أثبتت ذلك سنة 2025.",
    woorden: [["argument", "حجة"], ["sterk", "قوي"], ["bewijs", "دليل"], ["vaststellen", "يُثبت / يقرّر"]] },
  "Wat zou een tegenstander zeggen? Hoe weerleg je dat?": {
    vraag: "ماذا سيقول المعارض؟ وكيف تردّ عليه؟",
    bedoeling: "المقصود: اذكر رأي الطرف الآخر، ثم بيّن لماذا رأيك أقوى. ابدأ بـ «صحيح…» ثم «لكن…».",
    nl: "Een tegenstander zegt: er gaat al veel geld naar de jeugdzorg. Dat klopt, maar de wachtlijsten werden in 2025 toch langer.",
    ar: "المعارض يقول: هناك أموال كثيرة تذهب لرعاية الشباب. هذا صحيح، لكن قوائم الانتظار طالت رغم ذلك سنة 2025.",
    woorden: [["tegenstander", "المعارض"], ["tegenargument", "حجة مضادة"], ["weerleggen", "يدحض / يردّ على"], ["dat klopt, maar…", "هذا صحيح، لكن…"]] },
  "Welke bronnen heb je gebruikt? Zijn ze betrouwbaar?": {
    vraag: "ما هي المصادر التي استخدمتها؟ وهل هي موثوقة؟",
    bedoeling: "المقصود: من أين حصلت على معلوماتك، وهل يمكن الوثوق بهذه المصادر أم لا.",
    nl: "Ik heb cijfers van het CBS en een rapport van de inspectie gebruikt. Die zijn betrouwbaar, omdat het officiële organisaties zijn zonder eigen belang.",
    ar: "استخدمت أرقاماً من مكتب الإحصاء المركزي وتقريراً من جهة التفتيش. وهي موثوقة لأنها جهات رسمية ليس لها مصلحة خاصة.",
    woorden: [["bronnen", "مصادر"], ["betrouwbaar", "موثوق"], ["gebruikt", "استخدمتُ"], ["officiële organisaties", "منظمات رسمية"]] },
  "Wat is volgens jou de belangrijkste oorzaak van het probleem in je onderwerp?": {
    vraag: "ما هو برأيك أهم سبب للمشكلة في موضوعك؟",
    bedoeling: "المقصود: اختر سبباً واحداً رئيسياً وادعمه بحقيقة.",
    nl: "Volgens mij is de belangrijkste oorzaak het tekort aan personeel. Daardoor ontstaan wachtlijsten.",
    ar: "برأيي أهم سبب هو نقص الموظفين. وبسبب ذلك تنشأ قوائم الانتظار.",
    woorden: [["oorzaak", "سبب"], ["probleem", "مشكلة"], ["tekort", "نقص"], ["wachtlijst", "قائمة انتظار"]] },
  "Welke oplossing stel je voor, en wat zijn de nadelen daarvan?": {
    vraag: "ما الحل الذي تقترحه؟ وما هي عيوبه؟",
    bedoeling: "المقصود: اقترح حلاً، اذكر عيباً واحداً، ثم قل لماذا يستحق الأمر رغم ذلك.",
    nl: "Ik stel voor om het werk in de jeugdzorg aantrekkelijker te maken. Een nadeel is dat het geld kost, maar het voorkomt grotere problemen later.",
    ar: "أقترح جعل العمل في رعاية الشباب أكثر جاذبية. العيب أنه يكلّف مالاً، لكنه يمنع مشاكل أكبر لاحقاً.",
    woorden: [["oplossing", "حل"], ["voorstellen", "يقترح"], ["nadeel", "عيب"], ["voorkomen", "يمنع"]] },
  // ---------- Gedicht ----------
  "Lees het gedicht voor. Waar gaat het over?": {
    vraag: "اقرأ القصيدة بصوت عالٍ. عمّ تتحدث؟",
    bedoeling: "المقصود: لخّص ما يحدث في القصيدة بكلماتك، واذكر الشعور أو الجو العام.",
    nl: "Het gedicht gaat over iemand die afscheid neemt van zijn moeder. De stemming is verdrietig.",
    ar: "القصيدة تتحدث عن شخص يودّع أمه. والجو العام حزين.",
    woorden: [["gedicht", "قصيدة"], ["voorlezen", "يقرأ بصوت عالٍ"], ["stemming", "الجو / المزاج"], ["onderwerp", "الموضوع"]] },
  "Welk rijm zie je? Wat is het rijmschema?": {
    vraag: "ما القافية التي تراها؟ وما نظام القافية؟",
    bedoeling: "المقصود: أعطِ كل صوت في آخر البيت حرفاً (a، b…) وقل هل هو aabb أو abab أو abba.",
    nl: "De eerste en derde regel rijmen, en de tweede en vierde ook. Het rijmschema is abab, gekruist rijm.",
    ar: "البيت الأول والثالث متقافيان، والثاني والرابع كذلك. نظام القافية abab، أي قافية متقاطعة.",
    woorden: [["rijm", "قافية"], ["rijmschema", "نظام القافية"], ["gekruist rijm", "قافية متقاطعة"], ["regel", "بيت / سطر"]] },
  "Heeft het gedicht een vast metrum?": {
    vraag: "هل للقصيدة وزن ثابت؟",
    bedoeling: "المقصود: هل هناك نمط ثابت للمقاطع المشددة وغير المشددة، أم أنها شعر حر.",
    nl: "Ja, het heeft een vast metrum: steeds een onbeklemtoonde en een beklemtoonde lettergreep. Dat heet een jambe.",
    ar: "نعم، لها وزن ثابت: مقطع غير مشدد ثم مقطع مشدد دائماً. ويسمى ذلك «يامب».",
    woorden: [["metrum", "الوزن"], ["beklemtoond", "مشدّد / عليه النبر"], ["lettergreep", "مقطع صوتي"], ["vrij vers", "شعر حر"]] },
  "Zie je een enjambement? Wat is het effect?": {
    vraag: "هل ترى تدويراً (استمرار الجملة إلى البيت التالي)؟ وما تأثيره؟",
    bedoeling: "المقصود: أين تستمر الجملة إلى السطر التالي، وما الكلمة التي تأخذ تركيزاً بسبب ذلك.",
    nl: "In regel 3 loopt de zin door naar regel 4. Daardoor krijgt het woord 'alleen' extra nadruk.",
    ar: "في البيت الثالث تستمر الجملة إلى البيت الرابع. وبذلك تأخذ كلمة «وحيد» تركيزاً إضافياً.",
    woorden: [["enjambement", "تدوير / استمرار الجملة"], ["effect", "تأثير"], ["nadruk", "تركيز / تأكيد"], ["doorlopen", "يستمر"]] },
  "Welke dichtsoort is dit?": {
    vraag: "ما نوع هذه القصيدة؟",
    bedoeling: "المقصود: عدّ الأبيات وانظر إلى الشكل: 14 بيتاً = سونيتة، 4 = رباعية، 3 قصيرة = هايكو.",
    nl: "Het is een sonnet, want het heeft veertien regels: een octaaf en een sextet.",
    ar: "إنها سونيتة، لأن لها أربعة عشر بيتاً: ثمانية ثم ستة.",
    woorden: [["dichtsoort", "نوع القصيدة"], ["sonnet", "سونيتة (14 بيتاً)"], ["kwatrijn", "رباعية"], ["vrij vers", "شعر حر"]] },
  "Hoe zijn de strofen opgebouwd?": {
    vraag: "كيف بُنيت المقاطع الشعرية؟",
    bedoeling: "المقصود: كم مقطعاً، كم بيتاً في كل مقطع، وماذا يحدث في كل مقطع.",
    nl: "Het gedicht heeft drie strofen van vier regels, dus drie kwatrijnen. In de laatste strofe verandert de toon.",
    ar: "للقصيدة ثلاثة مقاطع من أربعة أبيات، أي ثلاث رباعيات. وفي المقطع الأخير تتغير النبرة.",
    woorden: [["strofe", "مقطع شعري"], ["kwatrijn", "مقطع من أربعة أبيات"], ["toon", "النبرة"], ["opbouw", "البناء"]] },
  "Welke beeldspraak vind je? Leg uit.": {
    vraag: "ما الصورة البلاغية التي تجدها؟ اشرحها.",
    bedoeling: "المقصود: ابحث عن كلمات غير حرفية (تشبيه أو استعارة) واشرح معناها.",
    nl: "'Haar ogen waren sterren' is een metafoor. Het betekent dat haar ogen straalden.",
    ar: "«عيناها كانتا نجوماً» استعارة. ومعناها أن عينيها كانتا تلمعان.",
    woorden: [["beeldspraak", "الصورة البلاغية"], ["metafoor", "استعارة"], ["vergelijking", "تشبيه (مع «مثل»)"], ["personificatie", "تشخيص"]] },
  "Welke stijlfiguren zie je?": {
    vraag: "ما الأساليب البيانية التي تراها؟",
    bedoeling: "المقصود: ما الحيل التي استعملها الشاعر للتأكيد (تكرار، تضاد، مبالغة) وما تأثيرها.",
    nl: "Het woord 'nooit' wordt drie keer herhaald. Dat is een herhaling en geeft nadruk.",
    ar: "كلمة «أبداً» تتكرر ثلاث مرات. هذا تكرار ويعطي تأكيداً.",
    woorden: [["stijlfiguur", "أسلوب بياني"], ["herhaling", "تكرار"], ["contrast", "تضاد"], ["overdrijving", "مبالغة"]] },
  "Waar zit de wending in het gedicht?": {
    vraag: "أين نقطة التحوّل في القصيدة؟",
    bedoeling: "المقصود: في أي مكان يتغير الجو أو الفكرة (غالباً عند «لكن» أو بعد البيت الثامن).",
    nl: "De wending zit na regel 8, bij het woord 'maar'. Daar wordt het gedicht hoopvol.",
    ar: "نقطة التحوّل بعد البيت الثامن عند كلمة «لكن». هناك تصبح القصيدة مليئة بالأمل.",
    woorden: [["wending", "نقطة التحوّل"], ["omslaan", "ينقلب / يتغير"], ["hoopvol", "مليء بالأمل"]] },
  "Wat is volgens jou de boodschap van het gedicht? Waaraan zie je dat?": {
    vraag: "ما رسالة القصيدة برأيك؟ ومن أين ترى ذلك؟",
    bedoeling: "المقصود: قل ما الذي يريد الشاعر قوله، وادعم رأيك ببيت من القصيدة.",
    nl: "De boodschap is dat je van elk moment moet genieten. Dat zie je in de laatste regel.",
    ar: "الرسالة هي أن تستمتع بكل لحظة. وترى ذلك في البيت الأخير.",
    woorden: [["boodschap", "الرسالة"], ["volgens mij", "برأيي"], ["waaraan zie je dat", "من أين ترى ذلك"]] },
  "Wat betekent de titel voor het gedicht?": {
    vraag: "ماذا يعني العنوان بالنسبة للقصيدة؟",
    bedoeling: "المقصود: هل العنوان يناسب المحتوى، أم يعطي معنى إضافياً؟",
    nl: "De titel 'Thuis' past bij het gedicht, want het gaat over heimwee.",
    ar: "العنوان «البيت» يناسب القصيدة لأنها تتحدث عن الحنين إلى الوطن.",
    woorden: [["titel", "العنوان"], ["betekenis", "المعنى"], ["heimwee", "الحنين إلى الوطن"]] },
  // ---------- Literatuurgeschiedenis ----------
  "Wat kenmerkt de Tachtigers (rond 1880-1900)?": {
    vraag: "ما الذي يميّز «جماعة الثمانينيات» (حوالي 1880–1900)؟",
    bedoeling: "المقصود: ما أفكارهم، وضد ماذا كانوا.",
    nl: "De Tachtigers vonden dat kunst om de kunst ging en dat een gedicht je eigen gevoel moet uiten.",
    ar: "رأى أدباء الثمانينيات أن الفن للفن، وأن القصيدة يجب أن تعبّر عن مشاعرك الخاصة.",
    woorden: [["kunst om de kunst", "الفن للفن"], ["gevoel uiten", "التعبير عن المشاعر"], ["zich afzetten tegen", "يعارض / يتمرد على"]] },
  "Wat is naturalisme? Noem een schrijver.": {
    vraag: "ما هي الطبيعية (الناتوراليزم)؟ اذكر كاتباً.",
    bedoeling: "المقصود: الفكرة أن الإنسان محكوم بالوراثة والبيئة.",
    nl: "Naturalisme laat zien dat de mens bepaald wordt door erfelijkheid en milieu. Een schrijver is Louis Couperus.",
    ar: "الطبيعية تُظهر أن الإنسان تحدّده الوراثة والبيئة. ومن كتّابها لويس كوبيروس.",
    woorden: [["erfelijkheid", "الوراثة"], ["milieu", "البيئة / الوسط الاجتماعي"], ["bepaald worden door", "يتحدّد بـ"]] },
  "Wie zijn de 'Grote Drie' van na de Tweede Wereldoorlog?": {
    vraag: "من هم «الكبار الثلاثة» بعد الحرب العالمية الثانية؟",
    bedoeling: "المقصود: الكتّاب الثلاثة وما كتبوا عنه.",
    nl: "De Grote Drie zijn Hermans, Reve en Mulisch. Zij schreven over de oorlog, schuld en twijfel.",
    ar: "الكبار الثلاثة هم هيرمانس وريفه ومولِش. كتبوا عن الحرب والذنب والشك.",
    woorden: [["schuld", "الذنب"], ["twijfel", "الشك"], ["na de oorlog", "بعد الحرب"]] },
  "Wat waren de Vijftigers?": {
    vraag: "من هم «جماعة الخمسينيات»؟",
    bedoeling: "المقصود: شعراء حوالي 1950 جدّدوا الشعر بحرية كاملة.",
    nl: "De Vijftigers waren dichters rond 1950. Ze schreven vrij, zonder vaste vormen, met veel klank en beeld.",
    ar: "كانوا شعراء حوالي سنة 1950. كتبوا بحرية دون أشكال ثابتة، مع تركيز على الصوت والصورة.",
    woorden: [["vernieuwen", "يجدّد"], ["vaste vorm", "شكل ثابت"], ["klank", "الصوت / الإيقاع"]] },
  "Wat is postmodernisme in literatuur?": {
    vraag: "ما هي ما بعد الحداثة في الأدب؟",
    bedoeling: "المقصود: أدب لا يؤمن بحقيقة واحدة، ويلعب بالشكل والراوي.",
    nl: "Postmodernisme speelt met vorm en werkelijkheid. Er zijn vaak meerdere vertellers en geen vaste waarheid.",
    ar: "ما بعد الحداثة تلعب بالشكل والواقع. غالباً يوجد أكثر من راوٍ ولا توجد حقيقة ثابتة.",
    woorden: [["werkelijkheid", "الواقع"], ["verteller", "الراوي"], ["waarheid", "الحقيقة"]] },
  "Zet je 8 boeken in volgorde van verschijnen. Welke periode ligt het verst weg?": {
    vraag: "رتّب كتبك الثمانية حسب سنة النشر. أي فترة هي الأقدم؟",
    bedoeling: "المقصود: اعرف سنة كل كتاب وفترته الأدبية، وميزة واحدة من تلك الفترة.",
    nl: "Mijn oudste boek is uit 1889 en past bij het naturalisme. Mijn nieuwste boek is van na 2000.",
    ar: "أقدم كتاب عندي من سنة 1889 وينتمي إلى الطبيعية. وأحدث كتاب بعد سنة 2000.",
    woorden: [["volgorde", "الترتيب"], ["verschijnen", "يُنشر / يصدر"], ["periode", "الفترة"]] },
};

// Boekvragen: {t} = titel
const AR_BOEK = [
  [/^Vertel in 1 minuut waar '/, { vraag: "احكِ في دقيقة واحدة عمّ يتحدث «{t}».", bedoeling: "المقصود: ملخص سريع: من، أين، ما المشكلة، ماذا يحدث، كيف ينتهي.", nl: "'{t}' gaat over [hoofdpersoon] die [probleem]. Aan het eind [afloop].", ar: "«{t}» يتحدث عن [البطل] الذي [المشكلة]. وفي النهاية [النهاية].", woorden: [["hoofdpersoon", "الشخصية الرئيسية"], ["gebeurtenis", "حدث"], ["afloop", "النهاية"]] }],
  [/^Wat is het thema van '/, { vraag: "ما هو موضوع (ثيمة) «{t}»؟", bedoeling: "المقصود: عمّ يتحدث الكتاب في جوهره، بكلمة أو كلمتين، مع مشهد كدليل.", nl: "Het thema van '{t}' is [schuld]. Dat zie je als [scène].", ar: "موضوع «{t}» هو [الذنب]. وترى ذلك عندما [مشهد].", woorden: [["thema", "الموضوع الجوهري"], ["scène", "مشهد"], ["dat zie je als", "ترى ذلك عندما"]] }],
  [/^Welke motieven komen in '/, { vraag: "ما العناصر المتكررة (الموتيفات) في «{t}»؟", bedoeling: "المقصود: شيء يتكرر في الكتاب (مكان، شيء، موقف) ويدعم الموضوع.", nl: "In '{t}' komt [het water] steeds terug. Dat past bij het thema [eenzaamheid].", ar: "في «{t}» يتكرر [الماء] دائماً. وهذا يناسب موضوع [الوحدة].", woorden: [["motief", "عنصر متكرر"], ["terugkomen", "يتكرر"]] }],
  [/^Wie vertelt het verhaal in '/, { vraag: "من يروي القصة في «{t}»؟", bedoeling: "المقصود: هل الراوي «أنا»، أم «هو/هي» من منظور شخصية، أم راوٍ يعرف كل شيء؟ وما تأثير ذلك؟", nl: "'{t}' heeft een ik-verteller. Daardoor leef je erg mee met de hoofdpersoon.", ar: "في «{t}» الراوي يتكلم بصيغة «أنا». لذلك تتعاطف كثيراً مع الشخصية الرئيسية.", woorden: [["ik-verteller", "راوٍ بصيغة المتكلم"], ["perspectief", "المنظور"], ["meeleven", "يتعاطف"]] }],
  [/^Hoe is de tijd in '/, { vraag: "كيف بُني الزمن في «{t}»؟", bedoeling: "المقصود: هل تُروى القصة بالترتيب أم فيها عودة للماضي؟ وكم تستغرق؟", nl: "'{t}' is chronologisch verteld, met een paar flashbacks. Het verhaal duurt één zomer.", ar: "«{t}» يُروى بالترتيب الزمني مع بعض العودات للماضي. وتستغرق القصة صيفاً واحداً.", woorden: [["chronologisch", "بالترتيب الزمني"], ["flashback", "عودة للماضي"], ["vertelde tijd", "مدة القصة"]] }],
  [/^Waar speelt '/, { vraag: "أين تدور أحداث «{t}»؟", bedoeling: "المقصود: المكان والجو، ولماذا هذا المكان مهم للقصة.", nl: "'{t}' speelt in [Amsterdam]. De drukke stad past bij het gevoel van eenzaamheid.", ar: "تدور أحداث «{t}» في [أمستردام]. والمدينة المزدحمة تناسب شعور الوحدة.", woorden: [["ruimte", "المكان / الفضاء"], ["sfeer", "الجو"]] }],
  [/^Beschrijf de hoofdpersoon van '/, { vraag: "صف الشخصية الرئيسية في «{t}».", bedoeling: "المقصود: صفاتها، ماذا تريد، وهل تتغير خلال القصة.", nl: "De hoofdpersoon is [onzeker]. Aan het eind is hij [sterker] geworden.", ar: "الشخصية الرئيسية [مترددة]. وفي النهاية أصبحت [أقوى].", woorden: [["karakter", "الطبع / الشخصية"], ["veranderen", "يتغير"], ["rond personage", "شخصية متطورة"]] }],
  [/^Wat betekent de titel '/, { vraag: "ماذا يعني العنوان «{t}»؟", bedoeling: "المقصود: المعنى الحرفي والمجازي للعنوان وعلاقته بالقصة.", nl: "De titel '{t}' betekent letterlijk [...], maar ook [...].", ar: "العنوان «{t}» يعني حرفياً [...]، لكنه يعني أيضاً [...].", woorden: [["letterlijk", "حرفياً"], ["figuurlijk", "مجازياً"], ["motto", "اقتباس في بداية الكتاب"]] }],
  [/^Welk genre is '/, { vraag: "ما نوع كتاب «{t}»؟", bedoeling: "المقصود: هل هو رواية حرب، رواية نفسية، رواية تاريخية…؟", nl: "'{t}' is een [psychologische roman], want het gaat vooral over de gedachten van de hoofdpersoon.", ar: "«{t}» [رواية نفسية] لأنها تتحدث أساساً عن أفكار الشخصية الرئيسية.", woorden: [["genre", "النوع الأدبي"], ["roman", "رواية"]] }],
  [/^In welke periode van de literatuurgeschiedenis past '/, { vraag: "في أي فترة من تاريخ الأدب يندرج «{t}»؟", bedoeling: "المقصود: سنة النشر ← الفترة ← ميزة واحدة من تلك الفترة تراها في الكتاب.", nl: "'{t}' is van [jaar] en past bij [periode], want [kenmerk].", ar: "«{t}» من سنة [السنة] ويندرج ضمن [الفترة]، لأن [الميزة].", woorden: [["periode", "فترة"], ["kenmerk", "ميزة / خاصية"]] }],
  [/^Wat vond je van '/, { vraag: "ما رأيك في «{t}»؟", bedoeling: "المقصود: رأيك مع سبب ومثال من الكتاب، ليس فقط «جميل» أو «ممل».", nl: "Ik vond '{t}' spannend, omdat je pas aan het eind weet wat er gebeurd is.", ar: "وجدت «{t}» مشوقاً، لأنك لا تعرف ما حدث إلا في النهاية.", woorden: [["spannend", "مشوّق"], ["omdat", "لأن"], ["indruk", "انطباع"]] }],
  [/^Vergelijk '/, { vraag: "قارن «{t}» بكتاب آخر من قائمتك.", bedoeling: "المقصود: نقطة واحدة (موضوع، راوٍ، زمن) مع تشابه واختلاف.", nl: "'{t}' en [ander boek] gaan allebei over [thema], maar '{t}' heeft een ik-verteller en het andere niet.", ar: "«{t}» و[الكتاب الآخر] يتحدثان عن [الموضوع]، لكن «{t}» فيه راوٍ بصيغة «أنا» والآخر لا.", woorden: [["vergelijken", "يقارن"], ["overeenkomst", "تشابه"], ["verschil", "اختلاف"]] }],
];

function arUitleg(v) {
  if (AR[v]) return AR[v];
  for (const [re, o] of AR_BOEK) {
    if (re.test(v)) {
      const t = (v.match(/'([^']+)'/) || [, ""])[1];
      const r = (s) => s.replace(/\{t\}/g, t);
      return { vraag: r(o.vraag), bedoeling: o.bedoeling, nl: r(o.nl), ar: r(o.ar), woorden: o.woorden };
    }
  }
  return null;
}
function arHTML(v) {
  const a = arUitleg(v);
  if (!a) return "";
  return `<div class="aruitleg">
    <p dir="rtl" lang="ar" class="arvraag">${esc(a.vraag)}</p>
    <p dir="rtl" lang="ar">${esc(a.bedoeling)}</p>
    <div class="vbnl"><span class="modelkop">Voorbeeldantwoord</span><p>${esc(a.nl)}</p></div>
    <p dir="rtl" lang="ar" class="vbar">${esc(a.ar)}</p>
    <div class="woorden"><span class="modelkop">Belangrijke woorden</span><ul>${a.woorden.map(([n, r]) => `<li><b>${esc(n)}</b> = <span dir="rtl" lang="ar">${esc(r)}</span></li>`).join("")}</ul></div>
  </div>`;
}
