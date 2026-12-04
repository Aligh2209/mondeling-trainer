// Arabisch sjabloon: maatschappijwetenschappen (mondeling)
// Bij de casusvragen is het voorbeeld steeds een denkbeeldig nieuwsartikel over jongeren en social media.
Object.assign(AR, {
  // ---------- Casus + bijbehorende domeinen ----------
  "Op welk domein of welke domeinen heeft het artikel betrekking?": {
    vraag: "بأي مجال (أو مجالات) يتعلق المقال؟",
    bedoeling: "المقصود: اختر من المفاهيم الأربعة الرئيسية: التكوين، العلاقات، الترابط، التغيّر، وقل لماذا.",
    nl: "Het artikel gaat over jongeren die veel tijd op social media doorbrengen. Dat hoort bij vorming, want het gaat over socialisatie en identiteit. Het hoort ook bij verandering, want het laat individualisering zien.",
    ar: "المقال يتحدث عن شباب يقضون وقتاً طويلاً على وسائل التواصل. هذا ينتمي إلى «التكوين» لأنه عن التنشئة والهوية. وينتمي أيضاً إلى «التغيّر» لأنه يُظهر الفردانية.",
    woorden: [["vorming", "التكوين"], ["verhouding", "العلاقات (السلطة واللامساواة)"], ["binding", "الترابط"], ["verandering", "التغيّر"]] },
  "Welke hoofd- en kernconcepten herken je in het artikel? Leg uit waar.": {
    vraag: "ما المفاهيم الرئيسية والأساسية التي تتعرف عليها في المقال؟ اشرح أين.",
    bedoeling: "المقصود: اذكر المفهوم + أشر إلى الجملة في المقال التي تُظهره.",
    nl: "Ik herken het kernconcept socialisatie. In alinea 2 staat dat jongeren hun normen steeds meer van influencers leren. Influencers zijn dus een nieuwe socialisator.",
    ar: "أتعرف على المفهوم الأساسي «التنشئة الاجتماعية». في الفقرة ٢ يقال إن الشباب يتعلمون قيمهم أكثر فأكثر من المؤثرين. فالمؤثرون إذن مصدر جديد للتنشئة.",
    woorden: [["hoofdconcept", "مفهوم رئيسي"], ["kernconcept", "مفهوم أساسي"], ["herkennen", "يتعرف على"], ["alinea", "فقرة"]] },
  "Welke maatschappelijke ontwikkeling zit achter dit nieuws?": {
    vraag: "ما التطور المجتمعي الذي يقف وراء هذا الخبر؟",
    bedoeling: "المقصود: اربط الخبر بتطور كبير: الفردانية، العولمة، العقلنة…",
    nl: "Achter dit nieuws zit individualisering. Jongeren maken steeds meer hun eigen keuzes en volgen minder hun ouders of hun groep. Ook globalisering speelt mee, want ze volgen influencers uit de hele wereld.",
    ar: "وراء هذا الخبر تقف الفردانية. الشباب يتخذون قراراتهم بأنفسهم أكثر ويتبعون آباءهم أو جماعتهم أقل. وللعولمة دور أيضاً، لأنهم يتابعون مؤثرين من كل العالم.",
    woorden: [["ontwikkeling", "تطوّر"], ["individualisering", "الفردانية"], ["globalisering", "العولمة"], ["rationalisering", "العقلنة"]] },
  "Welke actoren spelen een rol en wat zijn hun belangen?": {
    vraag: "ما الأطراف الفاعلة، وما هي مصالحها؟",
    bedoeling: "المقصود: من المعنيّ بالموضوع (الحكومة، المواطنون، الشركات، المنظمات، الأحزاب) وماذا يريد كل طرف.",
    nl: "De overheid wil jongeren beschermen. Techbedrijven willen dat jongeren zo lang mogelijk online blijven, omdat ze daarmee geld verdienen. Ouders willen dat hun kinderen gezond blijven.",
    ar: "الحكومة تريد حماية الشباب. شركات التكنولوجيا تريد أن يبقى الشباب على الإنترنت أطول مدة ممكنة لأنها تربح من ذلك. والآباء يريدون أن يبقى أطفالهم أصحاء.",
    woorden: [["actor", "طرف فاعل"], ["belang", "مصلحة"], ["overheid", "الحكومة / السلطات"], ["maatschappelijke organisatie", "منظمة مجتمعية"]] },
  "Hoe zouden liberalen, sociaaldemocraten en christendemocraten over dit onderwerp denken?": {
    vraag: "كيف سيفكر الليبراليون والاشتراكيون الديمقراطيون والديمقراطيون المسيحيون في هذا الموضوع؟",
    bedoeling: "المقصود: طبّق الأفكار الأساسية لكل تيار: الحرية / المساواة / المجتمع والمسؤولية الموزعة.",
    nl: "Liberalen vinden dat ouders en jongeren zelf moeten kiezen, zonder veel regels van de overheid. Sociaaldemocraten willen dat de overheid ingrijpt, bijvoorbeeld met regels voor techbedrijven. Christendemocraten vinden dat gezin en school hier de belangrijkste rol hebben.",
    ar: "الليبراليون يرون أن الآباء والشباب يجب أن يختاروا بأنفسهم، دون قواعد كثيرة من الحكومة. الاشتراكيون الديمقراطيون يريدون تدخل الحكومة، مثلاً بقواعد لشركات التكنولوجيا. والديمقراطيون المسيحيون يرون أن للعائلة والمدرسة الدور الأهم.",
    woorden: [["liberaal", "ليبرالي"], ["sociaaldemocraat", "اشتراكي ديمقراطي"], ["christendemocraat", "ديمقراطي مسيحي"], ["gespreide verantwoordelijkheid", "مسؤولية موزعة"]] },
  "Wat kan de overheid aan dit probleem doen? Met welke instrumenten?": {
    vraag: "ماذا يمكن للحكومة أن تفعل بهذه المشكلة؟ وبأي أدوات؟",
    bedoeling: "المقصود: أدوات الحكومة: القوانين، الدعم المالي، الضرائب، التوعية.",
    nl: "De overheid kan een wet maken, bijvoorbeeld een minimumleeftijd voor social media. Ze kan ook voorlichting geven op scholen, of subsidie geven aan projecten die jongeren helpen.",
    ar: "يمكن للحكومة أن تضع قانوناً، مثلاً حداً أدنى للعمر لوسائل التواصل. ويمكنها أيضاً التوعية في المدارس، أو تقديم دعم مالي لمشاريع تساعد الشباب.",
    woorden: [["instrument", "أداة"], ["wet", "قانون"], ["subsidie", "دعم مالي"], ["voorlichting", "توعية"]] },
  "Wat is jouw standpunt? Onderbouw het.": {
    vraag: "ما هو موقفك؟ ادعمه بالحجج.",
    bedoeling: "المقصود: نفس بناء المقال الإقناعي: موقف + حجتان + حجة معاكسة مع الرد عليها.",
    nl: "Ik vind dat er een minimumleeftijd moet komen. Ten eerste worden jonge kinderen onzeker door social media. Ten tweede herkennen ze reclame slecht. Tegenstanders zeggen dat het contact met vrienden moeilijker wordt, maar dat kan ook via de telefoon van de ouders.",
    ar: "أرى أنه يجب وضع حد أدنى للعمر. أولاً، يصبح الأطفال الصغار غير واثقين بأنفسهم بسبب وسائل التواصل. ثانياً، لا يتعرفون على الإعلانات جيداً. المعارضون يقولون إن التواصل مع الأصدقاء سيصبح أصعب، لكن ذلك ممكن عبر هاتف الوالدين.",
    woorden: [["standpunt", "موقف / رأي"], ["onderbouwen", "يدعم بالحجج"], ["argument", "حجة"], ["tegenargument", "حجة معاكسة"]] },
  "Is de informatie in het artikel betrouwbaar en representatief?": {
    vraag: "هل المعلومات في المقال موثوقة وتمثيلية؟",
    bedoeling: "المقصود: انظر إلى المصدر، طريقة البحث، حجم العينة، ومن له مصلحة في القصة.",
    nl: "Het artikel noemt een onderzoek onder 2.000 jongeren door een universiteit. Dat is vrij betrouwbaar. Maar alle jongeren kwamen uit één stad, dus het is niet representatief voor heel Nederland.",
    ar: "المقال يذكر بحثاً أجرته جامعة على ٢٠٠٠ شاب. هذا موثوق إلى حد كبير. لكن كل الشباب كانوا من مدينة واحدة، فهو ليس تمثيلياً لكل هولندا.",
    woorden: [["betrouwbaar", "موثوق"], ["representatief", "تمثيلي (يمثّل الجميع)"], ["steekproef", "عيّنة"], ["onderzoeksopzet", "تصميم البحث"]] },

  // ---------- Zelfgekozen domein ----------
  "Wat is socialisatie? Noem drie socialisatoren.": {
    vraag: "ما هي التنشئة الاجتماعية؟ اذكر ثلاثة مصادر للتنشئة.",
    bedoeling: "المقصود: التعريف + من يعلّمك القيم والسلوك.",
    nl: "Socialisatie is het proces waarin je normen, waarden en gedrag van je omgeving leert. Drie socialisatoren zijn het gezin, de school en vrienden. Ook de media zijn een socialisator.",
    ar: "التنشئة الاجتماعية هي العملية التي تتعلم فيها المعايير والقيم والسلوك من محيطك. ثلاثة مصادر للتنشئة: العائلة والمدرسة والأصدقاء. والإعلام أيضاً مصدر للتنشئة.",
    woorden: [["socialisatie", "التنشئة الاجتماعية"], ["socialisator", "مصدر / وسيط التنشئة"], ["normen", "المعايير (قواعد السلوك)"], ["waarden", "القيم"]] },
  "Wat is politieke socialisatie?": {
    vraag: "ما هي التنشئة السياسية؟",
    bedoeling: "المقصود: كيف تتكوّن آراؤك ومواقفك السياسية، وعن طريق من.",
    nl: "Politieke socialisatie is hoe je politieke opvattingen en je houding tegenover politiek ontwikkelt. Dat gebeurt via je gezin, school en media. Als je ouders altijd over het nieuws praten, ga je zelf vaak ook stemmen.",
    ar: "التنشئة السياسية هي كيف تتطور آراؤك السياسية وموقفك من السياسة. يحدث ذلك عبر العائلة والمدرسة والإعلام. إذا كان والداك يتحدثان دائماً عن الأخبار، فغالباً ستصوّت أنت أيضاً.",
    woorden: [["opvatting", "رأي / قناعة"], ["houding", "موقف"], ["stemmen", "يصوّت"], ["politiek", "السياسة"]] },
  "Wat is het verschil tussen macht en gezag?": {
    vraag: "ما الفرق بين القوة (السلطة الفعلية) والسلطة الشرعية؟",
    bedoeling: "المقصود: القوة = تأثير على سلوك الآخرين. السلطة الشرعية = قوة يقبلها الناس على أنها مشروعة.",
    nl: "Macht is de mogelijkheid om het gedrag van anderen te beïnvloeden. Gezag is macht die mensen als legitiem accepteren. Een agent heeft gezag; een overvaller met een wapen heeft alleen macht.",
    ar: "القوة هي القدرة على التأثير في سلوك الآخرين. والسلطة الشرعية هي قوة يقبلها الناس على أنها مشروعة. الشرطي له سلطة شرعية؛ أما اللص المسلّح فله قوة فقط.",
    woorden: [["macht", "القوة / النفوذ"], ["gezag", "السلطة الشرعية"], ["legitiem", "شرعي / مقبول"], ["beïnvloeden", "يؤثر"]] },
  "Noem bronnen van macht.": {
    vraag: "اذكر مصادر القوة.",
    bedoeling: "المقصود: من أين تأتي القوة: المال، المعرفة، المنصب، العنف، العدد، المعلومات.",
    nl: "Bronnen van macht zijn geld, kennis, positie, geweld, aantal en informatie. Een vakbond heeft bijvoorbeeld macht door het aantal leden: als ze samen staken, moet de werkgever luisteren.",
    ar: "مصادر القوة هي المال والمعرفة والمنصب والعنف والعدد والمعلومات. مثلاً للنقابة قوة بسبب عدد أعضائها: إذا أضربوا معاً، يجب على صاحب العمل أن يستمع.",
    woorden: [["machtsbron", "مصدر القوة"], ["positie", "منصب / مكانة"], ["staken", "يُضرب عن العمل"], ["kennis", "المعرفة"]] },
  "Wat is sociale ongelijkheid? Hoe verklaar je die?": {
    vraag: "ما هي اللامساواة الاجتماعية؟ وكيف تفسّرها؟",
    bedoeling: "المقصود: توزيع غير متساوٍ لأشياء نادرة (دخل، قوة، مكانة، معرفة) + أسباب ذلك.",
    nl: "Sociale ongelijkheid is een ongelijke verdeling van schaarse zaken, zoals inkomen, macht, aanzien en kennis. Je kunt die verklaren door verschillen in opleiding en afkomst, maar ook door discriminatie.",
    ar: "اللامساواة الاجتماعية هي توزيع غير متساوٍ لأشياء نادرة مثل الدخل والقوة والمكانة والمعرفة. ويمكن تفسيرها بالاختلاف في التعليم والأصل، وأيضاً بالتمييز.",
    woorden: [["ongelijkheid", "اللامساواة"], ["schaars", "نادر"], ["aanzien", "المكانة / الاحترام"], ["afkomst", "الأصل / الخلفية"]] },
  "Wat is sociale cohesie? Welke typen binding zijn er?": {
    vraag: "ما هو التماسك الاجتماعي؟ وما أنواع الروابط؟",
    bedoeling: "المقصود: درجة الترابط بين الناس + ثلاثة أنواع: عاطفي، وظيفي، معياري.",
    nl: "Sociale cohesie is de mate waarin mensen met elkaar verbonden zijn. Er zijn drie typen binding: affectief (door gevoel, zoals in een gezin), functioneel (omdat je elkaar nodig hebt, zoals collega's) en normatief (door gedeelde normen en waarden).",
    ar: "التماسك الاجتماعي هو درجة ارتباط الناس ببعضهم. هناك ثلاثة أنواع من الروابط: عاطفية (بالمشاعر مثل العائلة)، ووظيفية (لأنكم تحتاجون بعضكم مثل الزملاء)، ومعيارية (بالمعايير والقيم المشتركة).",
    woorden: [["sociale cohesie", "التماسك الاجتماعي"], ["affectief", "عاطفي"], ["functioneel", "وظيفي / نفعي"], ["normatief", "معياري (قيم مشتركة)"]] },
  "Wat zijn sociale instituties? Geef voorbeelden.": {
    vraag: "ما هي المؤسسات الاجتماعية؟ أعطِ أمثلة.",
    bedoeling: "المقصود: أنماط ثابتة من القواعد والسلوك في المجتمع.",
    nl: "Sociale instituties zijn vaste patronen van regels en gedrag in een samenleving. Voorbeelden zijn het gezin, het onderwijs, de rechtspraak en arbeid. Iedereen weet bijvoorbeeld hoe het werkt om naar school te gaan.",
    ar: "المؤسسات الاجتماعية هي أنماط ثابتة من القواعد والسلوك في المجتمع. أمثلة: العائلة، والتعليم، والقضاء، والعمل. فالجميع يعرف مثلاً كيف يسير الذهاب إلى المدرسة.",
    woorden: [["institutie", "مؤسسة (نمط ثابت)"], ["patroon", "نمط"], ["rechtspraak", "القضاء"], ["arbeid", "العمل"]] },
  "Wat is representatie? Waarom is representativiteit belangrijk?": {
    vraag: "ما هو التمثيل؟ ولماذا تمثيلية الممثلين مهمة؟",
    bedoeling: "المقصود: مواطنون يمثّلهم منتخَبون؛ وإذا كان المنتخبون يشبهون الشعب تزيد شرعية الديمقراطية.",
    nl: "Representatie betekent dat gekozen politici de burgers vertegenwoordigen. Representativiteit is belangrijk, want als de Kamer lijkt op de bevolking, accepteren mensen de besluiten beter. Dat maakt de democratie legitiem.",
    ar: "التمثيل يعني أن سياسيين منتخبين يمثّلون المواطنين. والتمثيلية مهمة، لأنه إذا كان البرلمان يشبه الشعب، يقبل الناس القرارات أكثر. وهذا يجعل الديمقراطية شرعية.",
    woorden: [["representatie", "التمثيل"], ["vertegenwoordigen", "يمثّل"], ["legitimiteit", "الشرعية"], ["gekozene", "منتخَب"]] },
  "Leg uit: rationalisering, individualisering, institutionalisering.": {
    vraag: "اشرح: العقلنة، الفردانية، المأسسة.",
    bedoeling: "المقصود: ثلاثة تطورات في التحديث، لكل واحد تعريف قصير ومثال.",
    nl: "Rationalisering: mensen handelen doelmatig en volgens plan, zoals een bedrijf dat alles meet. Individualisering: eigen keuzes worden belangrijker dan de groep, zoals zelf je partner kiezen. Institutionalisering: gedrag wordt vastgelegd in regels en organisaties, zoals zorg door de overheid.",
    ar: "العقلنة: يتصرف الناس بفعالية ووفق خطة، مثل شركة تقيس كل شيء. الفردانية: تصبح الاختيارات الشخصية أهم من الجماعة، مثل اختيار شريك حياتك بنفسك. المأسسة: يُثبَّت السلوك في قواعد ومؤسسات، مثل الرعاية التي تقدمها الدولة.",
    woorden: [["rationalisering", "العقلنة"], ["individualisering", "الفردانية"], ["institutionalisering", "المأسسة"], ["doelmatig", "فعّال / هادف"]] },
  "Leg uit: staatsvorming, democratisering, globalisering.": {
    vraag: "اشرح: بناء الدولة، الدمقرطة، العولمة.",
    bedoeling: "المقصود: ثلاثة تطورات أخرى، لكل واحد تعريف ومثال.",
    nl: "Staatsvorming: er ontstaat een centraal gezag dat regels maakt voor het hele land. Democratisering: burgers krijgen meer invloed, bijvoorbeeld door kiesrecht. Globalisering: de wereld raakt meer verbonden door handel, internet en reizen.",
    ar: "بناء الدولة: تنشأ سلطة مركزية تضع القواعد لكل البلد. الدمقرطة: يحصل المواطنون على تأثير أكبر، مثلاً بحق الاقتراع. العولمة: يصبح العالم أكثر ترابطاً بالتجارة والإنترنت والسفر.",
    woorden: [["staatsvorming", "بناء الدولة"], ["democratisering", "الدمقرطة"], ["globalisering", "العولمة"], ["invloed", "تأثير"]] },
  "Wat is het verschil tussen cultuur, identiteit en acculturatie?": {
    vraag: "ما الفرق بين الثقافة والهوية والتثاقف؟",
    bedoeling: "المقصود: ثلاثة تعريفات: ما تتعلمه الجماعة / كيف ترى نفسك / تبنّي ثقافة مجتمع جديد.",
    nl: "Cultuur zijn de aangeleerde normen, waarden en gedragingen van een groep. Identiteit is hoe je jezelf ziet. Acculturatie is het overnemen van de cultuur van een nieuwe samenleving, zoals een nieuwkomer die Nederlandse gewoonten leert.",
    ar: "الثقافة هي المعايير والقيم والسلوكيات المكتسبة لجماعة ما. الهوية هي كيف ترى نفسك. والتثاقف هو تبنّي ثقافة مجتمع جديد، مثل قادم جديد يتعلم العادات الهولندية.",
    woorden: [["cultuur", "الثقافة"], ["identiteit", "الهوية"], ["acculturatie", "التثاقف"], ["aangeleerd", "مكتسب / متعلَّم"]] },
  "Hoe verloopt politieke besluitvorming? (model)": {
    vraag: "كيف يجري اتخاذ القرار السياسي؟ (نموذج)",
    bedoeling: "المقصود: المراحل بالترتيب، أو نموذج النظام لإيستون (مدخلات ← تحويل ← مخرجات ← تغذية راجعة).",
    nl: "Politieke besluitvorming gaat in fasen: probleem, agendavorming, beleidsvoorbereiding, besluitvorming, uitvoering en evaluatie. Je kunt ook het systeemmodel van Easton gebruiken: eisen en steun gaan erin, de politiek maakt er besluiten van, en via terugkoppeling komen er nieuwe eisen.",
    ar: "اتخاذ القرار السياسي يمر بمراحل: مشكلة، وضع على جدول الأعمال، تحضير السياسة، اتخاذ القرار، التنفيذ، التقييم. ويمكن أيضاً استعمال نموذج النظام لإيستون: المطالب والدعم تدخل، والسياسة تحوّلها إلى قرارات، ومن خلال التغذية الراجعة تأتي مطالب جديدة.",
    woorden: [["besluitvorming", "اتخاذ القرار"], ["agendavorming", "وضع الموضوع على جدول الأعمال"], ["uitvoering", "التنفيذ"], ["terugkoppeling", "التغذية الراجعة"]] },
  "Wat zijn ideologieën? Noem de belangrijkste.": {
    vraag: "ما هي الأيديولوجيات؟ اذكر أهمها.",
    bedoeling: "المقصود: مجموعة أفكار مترابطة عن المجتمع والسياسة + أربعة أمثلة.",
    nl: "Een ideologie is een samenhangend stelsel van ideeën over hoe de samenleving en de politiek eruit moeten zien. De belangrijkste zijn liberalisme, socialisme of sociaaldemocratie, confessionalisme of christendemocratie, en conservatisme.",
    ar: "الأيديولوجيا هي مجموعة مترابطة من الأفكار حول كيف يجب أن يكون المجتمع والسياسة. أهمها: الليبرالية، والاشتراكية أو الاشتراكية الديمقراطية، والتيار الديني أو الديمقراطية المسيحية، والمحافظة.",
    woorden: [["ideologie", "أيديولوجيا"], ["samenhangend", "مترابط"], ["conservatisme", "المحافظة"], ["stelsel", "نظام / منظومة"]] },
  "Wat is groepsvorming? Waarom vormen mensen groepen?": {
    vraag: "ما هو تكوين الجماعات؟ ولماذا يكوّن الناس جماعات؟",
    bedoeling: "المقصود: الناس يجتمعون بسبب مصالح مشتركة أو هوية أو أمان؛ ومعه تفكير «نحن وهم».",
    nl: "Groepsvorming betekent dat mensen samen een groep vormen. Dat doen ze vanwege gedeelde belangen, een gedeelde identiteit of veiligheid. Een gevolg kan wij-zij-denken zijn: je eigen groep vind je beter dan de anderen.",
    ar: "تكوين الجماعات يعني أن الناس يكوّنون معاً جماعة. يفعلون ذلك بسبب مصالح مشتركة أو هوية مشتركة أو من أجل الأمان. ومن النتائج تفكير «نحن وهم»: ترى جماعتك أفضل من الآخرين.",
    woorden: [["groepsvorming", "تكوين الجماعات"], ["gedeeld belang", "مصلحة مشتركة"], ["wij-zij-denken", "تفكير «نحن وهم»"], ["veiligheid", "الأمان"]] },
});
