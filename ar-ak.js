// Arabisch sjabloon: aardrijkskunde + profielwerkstuk (mondeling)
// Bij de casusvragen aardrijkskunde is het voorbeeld steeds een casus over ontbossing in de Amazone.
Object.assign(AR, {
  // ---------- Aardrijkskunde: vragen over de casus ----------
  "Waar ligt het gebied uit de casus? Zoek het op in je atlas.": {
    vraag: "أين تقع المنطقة المذكورة في الحالة؟ ابحث عنها في الأطلس.",
    bedoeling: "المقصود: القارة، البلد، الموقع؛ استعمل فهرس الأطلس ومفتاح الخريطة.",
    nl: "Het gebied ligt in Zuid-Amerika, in het noorden van Brazilië, in het stroomgebied van de Amazone. Ik heb het opgezocht via het register van de atlas en op de kaart gekeken met de legenda.",
    ar: "تقع المنطقة في أمريكا الجنوبية، في شمال البرازيل، في حوض نهر الأمازون. بحثت عنها في فهرس الأطلس ونظرت إلى الخريطة مع مفتاحها.",
    woorden: [["register", "فهرس الأطلس"], ["legenda", "مفتاح الخريطة"], ["ligging", "الموقع"], ["werelddeel", "قارة"]] },
  "Welk proces zie je in de casus en wat is de oorzaak?": {
    vraag: "ما العملية التي تراها في الحالة، وما سببها؟",
    bedoeling: "المقصود: سمِّ العملية + السبب + النتيجة.",
    nl: "In de casus zie je ontbossing. De oorzaak is dat boeren het bos kappen voor veeteelt en sojateelt. Het gevolg is minder biodiversiteit en meer CO2 in de lucht.",
    ar: "في الحالة ترى إزالة الغابات. السبب أن المزارعين يقطعون الغابة من أجل تربية الماشية وزراعة الصويا. والنتيجة تنوع حيوي أقل وثاني أكسيد كربون أكثر في الهواء.",
    woorden: [["proces", "عملية"], ["ontbossing", "إزالة الغابات"], ["veeteelt", "تربية الماشية"], ["biodiversiteit", "التنوع الحيوي"]] },
  "Is dit ook elders in de wereld te zien? Geef een voorbeeld.": {
    vraag: "هل يمكن رؤية هذا في مكان آخر من العالم؟ أعطِ مثالاً.",
    bedoeling: "المقصود: نفس العملية في منطقة أخرى.",
    nl: "Ja, ontbossing zie je ook in Indonesië. Daar wordt regenwoud gekapt voor palmolieplantages.",
    ar: "نعم، إزالة الغابات تحدث أيضاً في إندونيسيا. هناك تُقطع الغابات المطيرة من أجل مزارع زيت النخيل.",
    woorden: [["elders", "في مكان آخر"], ["regenwoud", "غابة مطيرة"], ["palmolie", "زيت النخيل"], ["plantage", "مزرعة كبيرة"]] },
  "Welke actoren spelen een rol en wat willen ze?": {
    vraag: "ما الأطراف الفاعلة، وماذا يريد كل منها؟",
    bedoeling: "المقصود: الحكومة، الشركات، السكان، منظمات البيئة، ومصلحة كل منهم.",
    nl: "Boeren en bedrijven willen meer land voor landbouw en winst. De Braziliaanse overheid wil economische groei, maar ook het bos beschermen. Inheemse volken willen hun leefgebied houden, en milieuorganisaties willen het regenwoud redden.",
    ar: "المزارعون والشركات يريدون أرضاً أكثر للزراعة والربح. والحكومة البرازيلية تريد النمو الاقتصادي، لكن أيضاً حماية الغابة. والشعوب الأصلية تريد الحفاظ على موطنها، ومنظمات البيئة تريد إنقاذ الغابة المطيرة.",
    woorden: [["actor", "طرف فاعل"], ["inheemse volken", "الشعوب الأصلية"], ["milieuorganisatie", "منظمة بيئية"], ["leefgebied", "موطن / بيئة العيش"]] },

  // ---------- Aardrijkskunde: overige domeinen ----------
  "Beschrijf de grensregio Mexico-VS: welke verschillen zijn er?": {
    vraag: "صف المنطقة الحدودية بين المكسيك والولايات المتحدة: ما الفروق؟",
    bedoeling: "المقصود: ثلاثة أنواع من الفروق: اقتصادية، سكانية، اجتماعية-ثقافية.",
    nl: "Er zijn economische verschillen: in de VS is het inkomen veel hoger. Er zijn demografische verschillen: in Mexico groeit de bevolking sneller. En er zijn sociaal-culturele verschillen, zoals taal (Spaans tegenover Engels) en religie.",
    ar: "هناك فروق اقتصادية: الدخل في الولايات المتحدة أعلى بكثير. وفروق سكانية: عدد السكان في المكسيك ينمو أسرع. وفروق اجتماعية-ثقافية مثل اللغة (الإسبانية مقابل الإنجليزية) والدين.",
    woorden: [["grensregio", "منطقة حدودية"], ["demografisch", "سكاني / ديموغرافي"], ["inkomen", "الدخل"], ["sociaal-cultureel", "اجتماعي-ثقافي"]] },
  "Wat zijn maquiladoras?": {
    vraag: "ما هي «الماكيلادوراس»؟",
    bedoeling: "المقصود: مصانع في المكسيك قرب الحدود تستورد قطعاً وتصدّر منتجات نهائية إلى أمريكا.",
    nl: "Maquiladoras zijn fabrieken in Mexico vlak bij de grens. Ze importeren onderdelen, zetten die in elkaar met goedkope arbeid en exporteren de eindproducten naar de VS, bijvoorbeeld auto-onderdelen of televisies.",
    ar: "الماكيلادوراس مصانع في المكسيك قرب الحدود. تستورد قطعاً، وتجمّعها بعمالة رخيصة، وتصدّر المنتجات النهائية إلى الولايات المتحدة، مثل قطع السيارات أو أجهزة التلفاز.",
    woorden: [["fabriek", "مصنع"], ["onderdeel", "قطعة / جزء"], ["eindproduct", "منتج نهائي"], ["goedkope arbeid", "عمالة رخيصة"]] },
  "Welke gunstige en ongunstige effecten heeft de relatie tussen de VS en Mexico?": {
    vraag: "ما الآثار الإيجابية والسلبية للعلاقة بين الولايات المتحدة والمكسيك؟",
    bedoeling: "المقصود: إيجابي: وظائف، استثمارات، تحويلات مالية. سلبي: هجرة غير شرعية، تهريب مخدرات، استغلال.",
    nl: "Gunstig zijn de banen en investeringen in Mexico, en het geld dat migranten naar hun familie sturen. Ongunstig zijn illegale migratie, drugshandel en de uitbuiting van arbeiders in fabrieken.",
    ar: "من الإيجابيات الوظائف والاستثمارات في المكسيك، والأموال التي يرسلها المهاجرون إلى عائلاتهم. ومن السلبيات الهجرة غير الشرعية وتهريب المخدرات واستغلال العمال في المصانع.",
    woorden: [["gunstig", "إيجابي / مفيد"], ["ongunstig", "سلبي / ضار"], ["geldovermaking", "تحويل مالي"], ["uitbuiting", "استغلال"]] },
  "Wat is mondialisering? Wat zijn de oorzaken?": {
    vraag: "ما هي العولمة؟ وما أسبابها؟",
    bedoeling: "المقصود: العالم يصبح مترابطاً اقتصادياً وسياسياً وثقافياً؛ الأسباب: النقل، الاتصالات، تحرير التجارة.",
    nl: "Mondialisering betekent dat de wereld economisch, politiek en cultureel steeds meer verbonden raakt. Oorzaken zijn beter en goedkoper transport, zoals containerschepen, ICT zoals internet, en liberalisering van de handel.",
    ar: "العولمة تعني أن العالم يصبح مترابطاً أكثر فأكثر اقتصادياً وسياسياً وثقافياً. وأسبابها النقل الأفضل والأرخص مثل سفن الحاويات، وتكنولوجيا المعلومات مثل الإنترنت، وتحرير التجارة.",
    woorden: [["mondialisering", "العولمة"], ["ICT", "تكنولوجيا المعلومات والاتصالات"], ["liberalisering", "تحرير"], ["verbonden", "مترابط"]] },
  "Hoe vergelijk je landen? Noem indicatoren.": {
    vraag: "كيف تقارن بين الدول؟ اذكر مؤشرات.",
    bedoeling: "المقصود: أرقام للمقارنة: الدخل القومي للفرد، مؤشر التنمية البشرية، متوسط العمر، معدل المواليد، الأمية.",
    nl: "Je vergelijkt landen met indicatoren, zoals het BNI per hoofd van de bevolking, de HDI, de levensverwachting, het geboortecijfer en het percentage analfabeten. Nederland heeft bijvoorbeeld een veel hogere HDI dan Mexico.",
    ar: "تقارن الدول بمؤشرات مثل الدخل القومي للفرد، ومؤشر التنمية البشرية، ومتوسط العمر المتوقع، ومعدل المواليد، ونسبة الأمية. مثلاً هولندا لها مؤشر تنمية بشرية أعلى بكثير من المكسيك.",
    woorden: [["indicator", "مؤشر"], ["BNI per hoofd", "الدخل القومي للفرد"], ["levensverwachting", "متوسط العمر المتوقع"], ["geboortecijfer", "معدل المواليد"]] },
  "Wat is platentektoniek? Welke plaatgrenzen zijn er?": {
    vraag: "ما هي تكتونية الصفائح؟ وما أنواع حدود الصفائح؟",
    bedoeling: "المقصود: القشرة الأرضية مكوّنة من صفائح متحركة + ثلاثة أنواع من الحدود.",
    nl: "De aardkorst bestaat uit platen die bewegen. Bij een divergente plaatgrens gaan platen uit elkaar. Bij een convergente grens gaan ze naar elkaar toe en schuift er soms een onder de andere: subductie. Bij een transformgrens schuiven ze langs elkaar, zoals de San Andreasbreuk.",
    ar: "القشرة الأرضية مكوّنة من صفائح تتحرك. عند الحد المتباعد تبتعد الصفائح عن بعضها. وعند الحد المتقارب تقترب، وأحياناً تنزلق واحدة تحت الأخرى: الاندساس. وعند الحد التحويلي تنزلق بجانب بعضها، مثل صدع سان أندرياس.",
    woorden: [["aardkorst", "القشرة الأرضية"], ["divergent", "متباعد"], ["convergent", "متقارب"], ["subductie", "الاندساس"]] },
  "Wat is het verschil tussen endogene en exogene processen?": {
    vraag: "ما الفرق بين العمليات الداخلية والعمليات الخارجية؟",
    bedoeling: "المقصود: الداخلية: قوى من باطن الأرض. الخارجية: قوى من الخارج.",
    nl: "Endogene processen zijn krachten van binnenuit de aarde, zoals platentektoniek en vulkanisme. Exogene processen werken van buitenaf, zoals verwering, erosie en sedimentatie door water, wind en ijs.",
    ar: "العمليات الداخلية قوى من باطن الأرض، مثل تكتونية الصفائح والبراكين. والعمليات الخارجية تعمل من الخارج، مثل التجوية والتعرية والترسيب بفعل الماء والرياح والجليد.",
    woorden: [["endogeen", "داخلي"], ["exogeen", "خارجي"], ["verwering", "التجوية"], ["erosie", "التعرية"]] },
  "Hoe ontstaan de grote windsystemen en zeestromen?": {
    vraag: "كيف تنشأ أنظمة الرياح الكبرى والتيارات البحرية؟",
    bedoeling: "المقصود: الطاقة الشمسية (تسخين خط الاستواء) + دوران الأرض (تأثير كوريوليس)، وهي تحدد المناطق المناخية.",
    nl: "Ze ontstaan door zonne-energie: bij de evenaar wordt het warmer dan bij de polen, waardoor lucht en water gaan stromen. Door de draaiing van de aarde buigen ze af; dat is het corioliseffect. Samen bepalen ze de klimaatzones.",
    ar: "تنشأ بسبب الطاقة الشمسية: عند خط الاستواء يكون الجو أسخن من القطبين، فيتحرك الهواء والماء. وبسبب دوران الأرض تنحرف؛ هذا هو تأثير كوريوليس. ومعاً تحدد المناطق المناخية.",
    woorden: [["windsysteem", "نظام رياح"], ["zeestroom", "تيار بحري"], ["evenaar", "خط الاستواء"], ["corioliseffect", "تأثير كوريوليس"]] },
  "Wat zijn landschapszones? Noem er drie.": {
    vraag: "ما هي المناطق الطبيعية (أحزمة المناظر)؟ اذكر ثلاثاً.",
    bedoeling: "المقصود: مناطق كبيرة لها نفس النبات والتربة بسبب المناخ + ثلاثة أمثلة.",
    nl: "Landschapszones zijn grote gebieden met dezelfde soort begroeiing en bodem, doordat ze hetzelfde klimaat hebben. Voorbeelden zijn het tropisch regenwoud, de savanne en de woestijn.",
    ar: "المناطق الطبيعية مساحات كبيرة لها نفس نوع النبات والتربة لأن مناخها متشابه. أمثلة: الغابة الاستوائية المطيرة، والسافانا، والصحراء.",
    woorden: [["landschapszone", "منطقة طبيعية"], ["begroeiing", "الغطاء النباتي"], ["savanne", "السافانا"], ["toendra", "التندرا"]] },
  "Hoe beïnvloedt de mens landschapszones?": {
    vraag: "كيف يؤثر الإنسان في المناطق الطبيعية؟",
    bedoeling: "المقصود: إزالة الغابات، التصحّر، الزراعة، التوسع العمراني.",
    nl: "De mens beïnvloedt landschapszones door ontbossing, zoals in de Amazone, en door verwoestijning, bijvoorbeeld als er te veel vee graast in de Sahel. Ook landbouw en verstedelijking veranderen het landschap.",
    ar: "يؤثر الإنسان في المناطق الطبيعية بإزالة الغابات، كما في الأمازون، وبالتصحّر، مثلاً عندما ترعى ماشية كثيرة جداً في الساحل الأفريقي. والزراعة والتوسع العمراني يغيّران المنظر الطبيعي أيضاً.",
    woorden: [["verwoestijning", "التصحّر"], ["verstedelijking", "التمدّن / التوسع العمراني"], ["grazen", "يرعى"], ["beïnvloeden", "يؤثر"]] },
  "Waar ligt Brazilië en welke landschappen heeft het?": {
    vraag: "أين تقع البرازيل، وما أنواع المناظر الطبيعية فيها؟",
    bedoeling: "المقصود: الموقع في أمريكا الجنوبية + أربع مناطق: الأمازون، السيرادو، السيرتاو، الساحل.",
    nl: "Brazilië ligt in Zuid-Amerika. Het heeft het Amazone-regenwoud in het noorden, de cerrado, een savanne, in het midden, de droge sertão in het noordoosten en een dichtbevolkt kustgebied.",
    ar: "تقع البرازيل في أمريكا الجنوبية. فيها غابة الأمازون المطيرة في الشمال، والسيرادو (سافانا) في الوسط، والسيرتاو الجافة في الشمال الشرقي، ومنطقة ساحلية كثيفة السكان.",
    woorden: [["cerrado", "السيرادو (سافانا برازيلية)"], ["sertão", "السيرتاو (منطقة جافة)"], ["kustgebied", "منطقة ساحلية"], ["dichtbevolkt", "كثيف السكان"]] },
  "Waarom zijn er grote regionale verschillen in Brazilië?": {
    vraag: "لماذا توجد فروق إقليمية كبيرة في البرازيل؟",
    bedoeling: "المقصود: جنوب شرق غني مقابل شمال وشمال شرق أفقر؛ الأسباب: التاريخ، المناخ، الاستثمارات.",
    nl: "Het zuidoosten, met São Paulo en Rio de Janeiro, is rijk. Het noordoosten en het noorden zijn armer. Dat komt door de geschiedenis, het droge klimaat in het noordoosten en doordat de meeste investeringen naar het zuidoosten gingen.",
    ar: "الجنوب الشرقي، مع ساو باولو وريو دي جانيرو، غني. أما الشمال الشرقي والشمال فأفقر. ويعود ذلك إلى التاريخ، والمناخ الجاف في الشمال الشرقي، وإلى أن معظم الاستثمارات ذهبت إلى الجنوب الشرقي.",
    woorden: [["regionaal verschil", "فرق إقليمي"], ["investering", "استثمار"], ["noordoosten", "الشمال الشرقي"], ["zuidoosten", "الجنوب الشرقي"]] },
  "Welke problemen brengt verstedelijking in Brazilië mee?": {
    vraag: "ما المشاكل التي يجلبها التمدّن في البرازيل؟",
    bedoeling: "المقصود: الأحياء العشوائية (فافيلا)، الجريمة، الازدحام، التلوث، نقص الخدمات.",
    nl: "Door verstedelijking ontstaan favela's, sloppenwijken aan de rand van de stad. Er is veel criminaliteit, er staan files en er is vervuiling. Ook is er een tekort aan voorzieningen, zoals scholen en riolering.",
    ar: "بسبب التمدّن تنشأ الفافيلات، وهي أحياء عشوائية على أطراف المدن. وهناك جريمة كثيرة وازدحام مروري وتلوث. وأيضاً نقص في الخدمات مثل المدارس والصرف الصحي.",
    woorden: [["favela", "حي عشوائي"], ["sloppenwijk", "حي فقير عشوائي"], ["voorzieningen", "الخدمات"], ["vervuiling", "تلوث"]] },
  "Welke actuele vraagstukken spelen in Brazilië?": {
    vraag: "ما القضايا الراهنة في البرازيل؟",
    bedoeling: "المقصود: إزالة غابات الأمازون، تدهور الأراضي، التلوث البيئي، صراعات على الأرض مع الشعوب الأصلية.",
    nl: "Actuele vraagstukken zijn de ontbossing van de Amazone, landdegradatie, milieuvervuiling en conflicten over land met inheemse volken.",
    ar: "من القضايا الراهنة إزالة غابات الأمازون، وتدهور الأراضي، والتلوث البيئي، والصراعات على الأرض مع الشعوب الأصلية.",
    woorden: [["actueel", "راهن / حالي"], ["landdegradatie", "تدهور الأراضي"], ["milieuvervuiling", "التلوث البيئي"], ["inheems", "أصلي"]] },
  "Wat is de positie van Brazilië in Zuid-Amerika en de wereld?": {
    vraag: "ما مكانة البرازيل في أمريكا الجنوبية والعالم؟",
    bedoeling: "المقصود: أكبر اقتصاد في أمريكا الجنوبية، عضو في بريكس، ومصدّر للمنتجات الزراعية والمواد الخام.",
    nl: "Brazilië heeft de grootste economie van Zuid-Amerika. Het is een BRICS-land en exporteert veel landbouwproducten en grondstoffen, zoals soja, vlees en ijzererts.",
    ar: "للبرازيل أكبر اقتصاد في أمريكا الجنوبية. وهي دولة من دول بريكس وتصدّر كثيراً من المنتجات الزراعية والمواد الخام، مثل الصويا واللحوم وخام الحديد.",
    woorden: [["BRICS", "مجموعة بريكس"], ["exporteren", "يصدّر"], ["grondstof", "مادة خام"], ["economie", "الاقتصاد"]] },
  "Beschrijf de stroomgebieden van Rijn en Maas.": {
    vraag: "صف حوضي نهري الراين والماس.",
    bedoeling: "المقصود: الراين: مياه أمطار وذوبان ثلوج (جبال الألب). الماس: مياه أمطار فقط. والتصريف يتقلب أكثر بسبب تغير المناخ.",
    nl: "De Rijn is een regen- en smeltwaterrivier: hij krijgt water van regen en van smeltende sneeuw in de Alpen. De Maas is een regenrivier. Door klimaatverandering wisselt de afvoer sterker, met vaker hoog water en vaker droogte.",
    ar: "الراين نهر يتغذى من الأمطار وذوبان الثلوج: يأتيه الماء من المطر ومن الثلوج الذائبة في جبال الألب. والماس نهر يتغذى من الأمطار فقط. وبسبب تغير المناخ يتقلب التصريف أكثر، مع فيضانات وجفاف أكثر.",
    woorden: [["stroomgebied", "حوض النهر"], ["smeltwater", "ماء الذوبان"], ["afvoer", "التصريف"], ["klimaatverandering", "تغير المناخ"]] },
  "Waar in Nederland is het overstromingsrisico groot en waarom?": {
    vraag: "أين يكون خطر الفيضان كبيراً في هولندا، ولماذا؟",
    bedoeling: "المقصود: منطقة الأنهار، منطقة إيسلمير، الدلتا الجنوبية الغربية؛ الأسباب: انخفاض الأرض، هبوطها، طقس أكثر تطرفاً.",
    nl: "Het overstromingsrisico is groot in het rivierengebied, het IJsselmeergebied en de Zuidwestelijke delta. Die gebieden liggen laag, de bodem daalt en door klimaatverandering komt er meer extreem weer.",
    ar: "خطر الفيضان كبير في منطقة الأنهار ومنطقة بحيرة إيسل والدلتا الجنوبية الغربية. هذه المناطق منخفضة، والأرض تهبط، وبسبب تغير المناخ يزداد الطقس المتطرف.",
    woorden: [["overstroming", "فيضان"], ["rivierengebied", "منطقة الأنهار"], ["bodemdaling", "هبوط الأرض"], ["extreem weer", "طقس متطرف"]] },
  "Wat is integraal waterbeleid? Noem een voorbeeld.": {
    vraag: "ما هي السياسة المائية المتكاملة؟ أعطِ مثالاً.",
    bedoeling: "المقصود: موازنة كل المصالح معاً (الأمان، الطبيعة، السكن) + مثال «مساحة للنهر».",
    nl: "Bij integraal waterbeleid weeg je alle belangen samen af: veiligheid, natuur, wonen en landbouw. Een voorbeeld is Ruimte voor de Rivier: rivieren kregen meer ruimte, zodat ze minder snel overstromen, en tegelijk kwam er nieuwe natuur.",
    ar: "في السياسة المائية المتكاملة توازن كل المصالح معاً: الأمان والطبيعة والسكن والزراعة. مثال: مشروع «مساحة للنهر»: أُعطيت الأنهار مساحة أكبر حتى لا تفيض بسرعة، وفي الوقت نفسه نشأت طبيعة جديدة.",
    woorden: [["integraal", "متكامل"], ["waterbeleid", "السياسة المائية"], ["afwegen", "يوازن"], ["Ruimte voor de Rivier", "مشروع مساحة للنهر"]] },
  "Waarom zijn zoetwatervoorraden strategisch belangrijk?": {
    vraag: "لماذا مخزون المياه العذبة مهم استراتيجياً؟",
    bedoeling: "المقصود: الجفاف والتملّح يهددان مياه الشرب والزراعة؛ بحيرة إيسل كمخزن للمياه العذبة.",
    nl: "Zoet water is nodig voor drinkwater en landbouw. Door droogte en verzilting, zout zeewater dat het land in komt, kan er een tekort ontstaan. Het IJsselmeer is daarom een belangrijke zoetwaterbuffer.",
    ar: "الماء العذب ضروري لمياه الشرب والزراعة. وبسبب الجفاف والتملّح، أي دخول ماء البحر المالح إلى اليابسة، قد يحدث نقص. لذلك بحيرة إيسل مخزن مهم للمياه العذبة.",
    woorden: [["zoet water", "ماء عذب"], ["verzilting", "التملّح"], ["buffer", "مخزون / احتياطي"], ["droogte", "جفاف"]] },
  "Hoe beoordeel je de leefbaarheid van een stadswijk?": {
    vraag: "كيف تقيّم جودة العيش في حي من أحياء المدينة؟",
    bedoeling: "المقصود: ملف الحي: عناصر مادية (مساكن، مساحات خضراء) وعناصر اجتماعية (أمان، دخل، خدمات).",
    nl: "Je maakt een buurtprofiel. Je kijkt naar fysieke elementen, zoals de staat van de woningen en hoeveel groen er is. En naar sociale elementen, zoals veiligheid, inkomen en voorzieningen als winkels en scholen.",
    ar: "تُعد ملفاً للحي. تنظر إلى العناصر المادية، مثل حالة المساكن وكمية المساحات الخضراء. وإلى العناصر الاجتماعية، مثل الأمان والدخل والخدمات كالمحلات والمدارس.",
    woorden: [["leefbaarheid", "جودة العيش"], ["buurtprofiel", "ملف الحي"], ["fysiek", "مادي"], ["voorzieningen", "الخدمات"]] },
  "Welk stedelijk beleid kan een wijk verbeteren?": {
    vraag: "ما السياسة الحضرية التي يمكن أن تحسّن حياً؟",
    bedoeling: "المقصود: إعادة الهيكلة، الهدم والبناء الجديد، خلط أنواع المساكن، إضافة الخدمات.",
    nl: "Een gemeente kan een wijk herstructureren: oude woningen slopen en nieuwe bouwen. Door goedkope en duurdere woningen te mengen, komen er verschillende inkomensgroepen wonen. Ook nieuwe voorzieningen, zoals een buurthuis, helpen.",
    ar: "يمكن للبلدية إعادة هيكلة الحي: هدم المساكن القديمة وبناء جديدة. وبخلط المساكن الرخيصة والأغلى، تسكن فئات دخل مختلفة. والخدمات الجديدة مثل مركز للحي تساعد أيضاً.",
    woorden: [["herstructurering", "إعادة الهيكلة"], ["slopen", "يهدم"], ["mengen", "يخلط"], ["buurthuis", "مركز الحي"]] },

  // ---------- Profielwerkstuk ----------
  "Hoe begin je je presentatie zo dat het interessant is?": {
    vraag: "كيف تبدأ عرضك بطريقة مشوّقة؟",
    bedoeling: "المقصود: بداية جذابة (سؤال، معلومة، قصة)، ثم الموضوع ولماذا اخترته.",
    nl: "Ik begin met een vraag: 'Wist u dat duizenden kinderen in Nederland maanden op jeugdhulp wachten?' Daarna vertel ik mijn onderwerp en waarom ik het gekozen heb.",
    ar: "أبدأ بسؤال: «هل تعلمون أن آلاف الأطفال في هولندا ينتظرون شهوراً للحصول على مساعدة الشباب؟» ثم أعرض موضوعي ولماذا اخترته.",
    woorden: [["pakkend", "جذّاب"], ["presentatie", "عرض تقديمي"], ["begin", "بداية"], ["onderwerp", "موضوع"]] },
  "Beantwoord je hoofdvraag in één zin.": {
    vraag: "أجب عن سؤالك الرئيسي في جملة واحدة.",
    bedoeling: "المقصود: جواب قصير وواضح، دون شرح طويل.",
    nl: "Mijn hoofdvraag was: waarom wachten jongeren in Drenthe lang op jeugdhulp? Het korte antwoord: vooral door een tekort aan personeel.",
    ar: "سؤالي الرئيسي كان: لماذا ينتظر الشباب في درينته طويلاً للحصول على المساعدة؟ والجواب القصير: أساساً بسبب نقص الموظفين.",
    woorden: [["hoofdvraag", "السؤال الرئيسي"], ["beantwoorden", "يجيب"], ["kort", "قصير"], ["vooral", "أساساً"]] },
  "Waarom heb je dit onderwerp gekozen?": {
    vraag: "لماذا اخترت هذا الموضوع؟",
    bedoeling: "المقصود: سبب شخصي + أهمية الموضوع للمجتمع.",
    nl: "Ik heb dit onderwerp gekozen omdat ik later Social Work wil studeren en met jongeren wil werken. Het is ook maatschappelijk belangrijk, want lange wachttijden maken problemen van kinderen groter.",
    ar: "اخترت هذا الموضوع لأنني أريد لاحقاً دراسة العمل الاجتماعي والعمل مع الشباب. وهو مهم للمجتمع أيضاً، لأن الانتظار الطويل يجعل مشاكل الأطفال أكبر.",
    woorden: [["kiezen", "يختار"], ["maatschappelijk belang", "أهمية مجتمعية"], ["persoonlijke reden", "سبب شخصي"], ["wachttijd", "مدة الانتظار"]] },
  "Wat is je hoofdvraag en wat zijn je deelvragen?": {
    vraag: "ما سؤالك الرئيسي وما أسئلتك الفرعية؟",
    bedoeling: "المقصود: يجب أن تعرفها عن ظهر قلب.",
    nl: "Mijn hoofdvraag is: waarom wachten jongeren in Drenthe lang op jeugdhulp? Mijn deelvragen zijn: hoe lang wachten ze, wat zijn de oorzaken, en wat doen gemeenten eraan?",
    ar: "سؤالي الرئيسي: لماذا ينتظر الشباب في درينته طويلاً للحصول على المساعدة؟ وأسئلتي الفرعية: كم ينتظرون، وما الأسباب، وماذا تفعل البلديات حيال ذلك؟",
    woorden: [["deelvraag", "سؤال فرعي"], ["uit je hoofd", "عن ظهر قلب"], ["oorzaak", "سبب"], ["gemeente", "بلدية"]] },
  "Hoe heb je je onderzoek gedaan?": {
    vraag: "كيف أجريت بحثك؟",
    bedoeling: "المقصود: الطريقة (مصادر مكتوبة، مقابلات، استبيان) + مَن، وكم، ومتى.",
    nl: "Ik heb eerst literatuuronderzoek gedaan met rapporten van de inspectie en het CBS. Daarna heb ik in januari drie jongerenwerkers geïnterviewd.",
    ar: "أجريت أولاً بحثاً في المصادر المكتوبة، بتقارير هيئة التفتيش ومكتب الإحصاء. ثم أجريت في يناير مقابلات مع ثلاثة من العاملين مع الشباب.",
    woorden: [["literatuuronderzoek", "بحث في المصادر المكتوبة"], ["interview", "مقابلة"], ["enquête", "استبيان"], ["methode", "طريقة / منهج"]] },
  "Waarom heb je voor deze methode gekozen?": {
    vraag: "لماذا اخترت هذه الطريقة؟",
    bedoeling: "المقصود: تناسب سؤالك، ممكنة التنفيذ، وتعطي معلومات موثوقة.",
    nl: "Interviews passen bij mijn vraag, want jongerenwerkers zien de wachttijden elke dag. Het was ook haalbaar. De rapporten gaven mij betrouwbare cijfers.",
    ar: "المقابلات تناسب سؤالي، لأن العاملين مع الشباب يرون الانتظار كل يوم. وكانت ممكنة التنفيذ أيضاً. والتقارير أعطتني أرقاماً موثوقة.",
    woorden: [["haalbaar", "ممكن التنفيذ"], ["passen bij", "يناسب"], ["betrouwbaar", "موثوق"], ["cijfers", "أرقام"]] },
  "Hoe betrouwbaar zijn je resultaten?": {
    vraag: "ما مدى موثوقية نتائجك؟",
    bedoeling: "المقصود: كم شخصاً، ومن هم، وما الانحياز المحتمل.",
    nl: "De cijfers uit de rapporten zijn betrouwbaar. Maar ik heb maar drie jongerenwerkers gesproken, uit één gemeente. Dat is te weinig om iets over heel Drenthe te zeggen.",
    ar: "الأرقام من التقارير موثوقة. لكنني تحدثت مع ثلاثة عاملين فقط من بلدية واحدة. وهذا قليل جداً لأقول شيئاً عن كل درينته.",
    woorden: [["resultaat", "نتيجة"], ["vertekening", "انحياز / تشويه"], ["te weinig", "قليل جداً"], ["algemeen", "عام"]] },
  "Wat was je belangrijkste conclusie?": {
    vraag: "ما أهم استنتاج لديك؟",
    bedoeling: "المقصود: الاستنتاج + دليل من نتائجك.",
    nl: "Mijn belangrijkste conclusie is dat het personeelstekort de hoofdoorzaak is. Alle drie de jongerenwerkers noemden dat, en ook de inspectie schreef het in haar rapport.",
    ar: "أهم استنتاج لدي أن نقص الموظفين هو السبب الرئيسي. كل العاملين الثلاثة ذكروا ذلك، وكتبته هيئة التفتيش أيضاً في تقريرها.",
    woorden: [["conclusie", "استنتاج"], ["hoofdoorzaak", "السبب الرئيسي"], ["bewijs", "دليل"], ["personeelstekort", "نقص الموظفين"]] },
  "Wat zou je de volgende keer anders doen?": {
    vraag: "ماذا ستفعل بشكل مختلف في المرة القادمة؟",
    bedoeling: "المقصود: نقطة تحسين صادقة: أشخاص أكثر، طريقة أخرى، وقت أكثر.",
    nl: "De volgende keer zou ik meer mensen interviewen, uit verschillende gemeenten. Ik zou ook jongeren en ouders zelf spreken, niet alleen hulpverleners.",
    ar: "في المرة القادمة سأجري مقابلات مع أشخاص أكثر من بلديات مختلفة. وسأتحدث أيضاً مع الشباب والآباء أنفسهم، لا مع المختصين فقط.",
    woorden: [["verbeterpunt", "نقطة تحسين"], ["anders", "بشكل مختلف"], ["hulpverlener", "مقدّم مساعدة / مختص"], ["eerlijk", "صادق"]] },
  "Welke bronnen heb je gebruikt en hoe heb je ze gecontroleerd?": {
    vraag: "ما المصادر التي استخدمتها، وكيف تحققت منها؟",
    bedoeling: "المقصود: أسماء المصادر، أسلوب APA، ولماذا هي موثوقة.",
    nl: "Ik heb rapporten van de inspecties, cijfers van het CBS en een Kamerbrief gebruikt. Ik heb ze in APA in mijn bronnenlijst gezet. Ze zijn betrouwbaar omdat ze van deskundige, onafhankelijke instanties komen en recent zijn.",
    ar: "استخدمت تقارير هيئات التفتيش وأرقام مكتب الإحصاء ورسالة إلى البرلمان. ووضعتها في قائمة المصادر بأسلوب APA. وهي موثوقة لأنها من جهات خبيرة ومستقلة وحديثة.",
    woorden: [["bron", "مصدر"], ["bronnenlijst", "قائمة المصادر"], ["APA", "أسلوب توثيق المصادر APA"], ["onafhankelijk", "مستقل"]] },
  "Heb je AI gebruikt? Waarvoor en hoe heb je het gecontroleerd?": {
    vraag: "هل استخدمت الذكاء الاصطناعي؟ لماذا، وكيف تحققت منه؟",
    bedoeling: "المقصود: بصدق: أي أداة، لأي غرض، وكيف تحققت. وهذا يجب أن يكون مكتوباً في عملك أيضاً.",
    nl: "Ja, ik heb Claude gebruikt om mijn interviewvragen te verbeteren en om moeilijke rapporten uit te leggen. Elk feit heb ik zelf gecontroleerd in de originele bron. Dat staat ook in mijn bronnenlijst.",
    ar: "نعم، استخدمت Claude لتحسين أسئلة المقابلة ولشرح التقارير الصعبة. وتحققت بنفسي من كل معلومة في المصدر الأصلي. وهذا مذكور أيضاً في قائمة مصادري.",
    woorden: [["AI", "الذكاء الاصطناعي"], ["controleren", "يتحقق"], ["originele bron", "المصدر الأصلي"], ["verantwoorden", "يبرّر / يوضّح"]] },
  "Wat heb je zelf geleerd van dit onderzoek?": {
    vraag: "ماذا تعلّمت أنت من هذا البحث؟",
    bedoeling: "المقصود: شيء عن الموضوع + شيء عن طريقة البحث.",
    nl: "Inhoudelijk heb ik geleerd hoe de jeugdzorg werkt en waarom het vastloopt. Over onderzoek doen heb ik geleerd hoe je goede interviewvragen maakt en bronnen controleert.",
    ar: "من ناحية المضمون تعلّمت كيف تعمل رعاية الشباب ولماذا تتعثر. ومن ناحية البحث تعلّمت كيف أصوغ أسئلة مقابلة جيدة وكيف أتحقق من المصادر.",
    woorden: [["inhoudelijk", "من ناحية المضمون"], ["vastlopen", "يتعثر / يتوقف"], ["leren", "يتعلم"], ["onderzoek doen", "يجري بحثاً"]] },
  "Bij welk vak hoort je werkstuk en hoe zie je dat?": {
    vraag: "إلى أي مادة ينتمي عملك، وكيف يظهر ذلك؟",
    bedoeling: "المقصود: المادة + مفاهيم من تلك المادة استعملتها.",
    nl: "Mijn werkstuk hoort bij maatschappijwetenschappen. Dat zie je doordat ik begrippen uit dat vak gebruik, zoals actoren, belangen, overheidsbeleid en representativiteit.",
    ar: "عملي ينتمي إلى مادة العلوم الاجتماعية. ويظهر ذلك في أنني استعملت مفاهيم من هذه المادة، مثل الأطراف الفاعلة والمصالح وسياسة الحكومة والتمثيلية.",
    woorden: [["vak", "مادة دراسية"], ["begrip", "مفهوم"], ["werkstuk", "بحث / عمل"], ["overheidsbeleid", "سياسة الحكومة"]] },
});
