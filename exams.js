// Schriftelijke examens mei 2027: rooster, uitleg per examen, quizzen, begrippen, rekentrainer, schrijftrainer, scores.
// Rooster: DUO rooster 1e tijdvak havo 2027. Eisen: DUO vakinformatie 2027.

const ROOSTER = [
  { id: "ned-s", vak: "Nederlands schrijven", d: [2027, 4, 12], t: "13.30–16.00", min: 150, sets: ["nl-schrijf"], schrijf: "nl" },
  { id: "eng-s", vak: "Engels schrijven", d: [2027, 4, 13], t: "09.00–11.00", min: 120, sets: ["en-sig"], schrijf: "en" },
  { id: "ned", vak: "Nederlands leesexamen", d: [2027, 4, 18], t: "13.30–16.30", min: 180, sets: ["nl-arg", "nl-drog", "nl-schema", "nl-sig"] },
  { id: "mal", vak: "Maatschappijleer", d: [2027, 4, 19], t: "09.00–10.00", min: 60, sets: ["ml-vz", "ml-mond"] },
  { id: "ges", vak: "Geschiedenis", d: [2027, 4, 19], t: "13.30–16.30", min: 180, sets: ["ges-tv", "ges-ka", "ges-ctx"] },
  { id: "maw", vak: "Maatschappijwetenschappen", d: [2027, 4, 20], t: "09.00–12.00", min: 180, sets: ["maw-con"] },
  { id: "fil", vak: "Filosofie", d: [2027, 4, 21], t: "09.00–12.00", min: 180, sets: ["fil-vaard"] },
  { id: "ak", vak: "Aardrijkskunde", d: [2027, 4, 24], t: "13.30–16.30", min: 180, sets: ["ak-con"] },
  { id: "ara-s", vak: "Arabisch schrijven", d: [2027, 4, 25], t: "09.00–11.00", min: 120, sets: [], schrijf: "ar" },
  { id: "eng", vak: "Engels leesexamen", d: [2027, 4, 25], t: "13.30–16.00", min: 150, sets: ["en-sig"] },
  { id: "rek", vak: "Rekenen 3F", d: [2027, 4, 26], t: "13.30–15.30", min: 120, sets: [], rekenen: true },
  { id: "ara", vak: "Arabisch leesexamen", d: [2027, 5, 1], t: "13.30–16.00", min: 150, sets: [] },
];

const EXAMINFO = {
  "ned-s": ["Je kiest één van vier opdrachten (betoog of beschouwing, over twee onderwerpen) en schrijft 600–750 woorden met citaten uit de bijgeleverde bronnen.",
    "Telt 0,3 van je college-examencijfer. Aftrek voor spelling, interpunctie en formulering.",
    "Oefen met de schrijftrainer hieronder en de oude DUO-schrijfexamens (map 01-nederlands/schrijfexamens)."],
  "eng-s": ["Een tekst van 250–350 woorden over een gegeven onderwerp, met je eigen mening en die van anderen, aan de hand van gegeven elementen. Niveau B1.",
    "Ze letten op inhoud, grammatica, spelling/lay-out/interpunctie, woordkeus en samenhang. Woordenboek mag.",
    "Oefen met de schrijftrainer en de oude DUO-schrijfexamens (map 02-engels)."],
  "ned": ["Leesvaardigheid en argumentatie op niveau 3F: tekstsoorten, verbanden, hoofdgedachte, samenvatten, standpunten en argumenten, argumentatieschema's, drogredenen.",
    "De begrippenlijst argumentatie wordt bekend verondersteld. Maximaal 4 punten aftrek voor spel- en formuleringsfouten. Geen telegramstijl als er 'in volledige zinnen' staat. Herhaal de vraag niet in je antwoord: die woorden tellen niet mee bij een maximum aantal woorden.",
    "Oefen elke week een oud examen van examenblad.nl. Let op: sinds 2024 zijn er nieuwe vraagtypen."],
  "mal": ["Alleen meerkeuzevragen, 60 minuten. Over rechtsstaat, parlementaire democratie en verzorgingsstaat. De verzorgingsstaat komt alleen in dit schriftelijke deel, niet in het mondeling.",
    "Telt 0,5 van je college-examencijfer maatschappijleer.",
    "Oefen met de oude DUO-examens 2023–2026 (map 04-maatschappijleer)."],
  "ges": ["Tijdvak 5 t/m 10 met alle kenmerkende aspecten, plus drie historische contexten: Het Britse Rijk 1585–1900, Duitsland in Europa 1918–1991, Nederland 1948–2008.",
    "Je moet bij elk kenmerkend aspect een voorbeeld kunnen geven, en bronnen kunnen plaatsen in tijd en uitleggen.",
    "Oefen met oude examens van examenblad.nl en JORTgeschiedenis op YouTube."],
  "maw": ["Domein A t/m E: vaardigheden, vorming, verhouding, binding, verandering. Alle hoofd- en kernconcepten moet je kennen en kunnen toepassen.",
    "Leer elk concept met een eigen voorbeeld uit het nieuws.",
    "Oefen met oude examens van examenblad.nl."],
  "fil": ["Thema 'Mens, dier en natuur (dierethiek en milieufilosofie)'. Je leert dit uit één van twee boeken: Aarde en de mens (Berends & De Groot) of Dier natuur en mens (Til & Boere).",
    "Ook de vaardigheden (begripsanalyse, vooronderstellingen, standpunt) en de belangrijkste opvattingen en begrippen van de andere domeinen horen bij het centraal examen.",
    "Alle 30 eindtermen van het thema staan in de Leergids Filosofie (5 kwesties, per filosoof). Oefen hier de vaardigheden; voor ethiek, mens en samenleving: zie het mondeling Filosofie."],
  "ak": ["Wereld (mondialisering), Aarde (platentektoniek, klimaat, landschapszones), Brazilië, Leefomgeving Nederland (water, steden).",
    "Volgens de DUO-hulpmiddelenlijst neem je de atlas alleen mee naar het mondeling.",
    "Oefen met oude examens van examenblad.nl en Aardrijkskunde Kennisclips."],
  "ara-s": ["Een of meer schrijfopdrachten, bijvoorbeeld een informele e-mail, blogbijdrage, forumreactie of verslag. Minimaal 200 woorden. Niveau A2+.",
    "Ze letten op inhoud, grammatica, spelling/lay-out/interpunctie, woordkeus, samenhang en het aantal woorden.",
    "Oefen met de schrijftrainer en de oude DUO-schrijfexamens (map 03-arabisch)."],
  "eng": ["Leesvaardigheid op niveau B2, 150 minuten. Meerkeuze- en open vragen.",
    "Open vragen beantwoord je in het Nederlands, tenzij er iets anders staat.",
    "Lees elke dag Engels (BBC, The Guardian) en maak oude examens van examenblad.nl."],
  "rek": ["45 korte opgaven op papier. Ongeveer 1/3 zonder rekenmachine. Getallen (~30%), verhoudingen, meten/meetkunde, verbanden.",
    "Neem een eenvoudige rekenmachine mee. Casio fx-991EX en TI-30XPro mogen niet. Het cijfer telt niet mee voor slagen, maar je moet het examen maken.",
    "Oefen met de rekentrainer hieronder, de DUO-oefenexamens (map 09-rekenen-3f) en oefenen.facet.onl."],
  "ara": ["Leesvaardigheid op niveau B1, 150 minuten.",
    "Open vragen beantwoord je in het Nederlands, tenzij er iets anders staat. Oefen dus vooral het antwoorden in correct Nederlands.",
    "Maak oude examens van examenblad.nl."],
};

// ---------- meerkeuzequizzen ----------
const QUIZ = {
  "nl-drog": { naam: "Drogredenen herkennen", items: [
    ["'Je kunt Jan niet geloven over het klimaat, hij rijdt zelf in een dikke auto.'", "Persoonlijke aanval", ["Persoonlijke aanval", "Cirkelredenering", "Vals dilemma", "Overhaaste generalisatie"], "Er wordt niet op het argument ingegaan, maar op de persoon."],
    ["'Dit is de beste oplossing, want er is gewoon geen betere oplossing.'", "Cirkelredenering", ["Cirkelredenering", "Persoonlijke aanval", "Verkeerde vergelijking", "Bespelen van publiek"], "Het standpunt wordt herhaald in andere woorden."],
    ["'Of we sluiten alle grenzen, of het land loopt helemaal vol.'", "Vals dilemma", ["Vals dilemma", "Overdrijven van gevolgen", "Persoonlijke aanval", "Onjuist beroep op autoriteit"], "Er worden maar twee keuzes gegeven, terwijl er meer mogelijkheden zijn."],
    ["'Mijn twee neven zijn gezakt op het staatsexamen. Het staatsexamen is dus niet te halen.'", "Overhaaste generalisatie", ["Overhaaste generalisatie", "Verkeerde vergelijking", "Cirkelredenering", "Vals dilemma"], "Te weinig voorbeelden voor een algemene conclusie."],
    ["'Als we het gras niet meer maaien, kunnen we straks ook stoppen met afval ophalen. Het is toch hetzelfde: allebei onderhoud.'", "Verkeerde vergelijking", ["Verkeerde vergelijking", "Overhaaste generalisatie", "Vertekenen van een standpunt", "Ontduiken van bewijslast"], "De situaties verschillen op belangrijke punten."],
    ["'Volgens een bekende voetballer is deze medicijn veilig.'", "Onjuist beroep op autoriteit", ["Onjuist beroep op autoriteit", "Persoonlijke aanval", "Bespelen van publiek", "Cirkelredenering"], "De bron is niet deskundig op dit gebied."],
    ["'Waarom zou ik moeten bewijzen dat het werkt? Bewijs jij maar dat het niet werkt.'", "Ontduiken van bewijslast", ["Ontduiken van bewijslast", "Vertekenen van een standpunt", "Vals dilemma", "Overhaaste generalisatie"], "De spreker weigert argumenten te geven."],
    ["A: 'We moeten minder vlees eten.' B: 'Dus jij wilt dat iedereen verplicht vegetariër wordt?'", "Vertekenen van een standpunt", ["Vertekenen van een standpunt", "Persoonlijke aanval", "Cirkelredenering", "Onjuist beroep op autoriteit"], "B geeft het standpunt van A overdreven en onjuist weer."],
    ["'Denk aan al die arme kinderen die huilend in de kou staan. Stem dus voor dit plan.'", "Bespelen van publiek", ["Bespelen van publiek", "Overdrijven van gevolgen", "Persoonlijke aanval", "Ontduiken van bewijslast"], "Er wordt ingespeeld op emoties in plaats van argumenten."],
    ["'Als we één winkel op zondag openlaten, werkt straks niemand meer zes dagen en stort de economie in.'", "Overdrijven van gevolgen", ["Overdrijven van gevolgen", "Vals dilemma", "Verkeerde vergelijking", "Cirkelredenering"], "De gevolgen worden schromelijk overdreven (onjuist voor-en-nadelenschema)."],
    ["'Sinds er een nieuwe burgemeester is, regent het vaker. Die burgemeester brengt ongeluk.'", "Onjuist oorzaak-gevolg", ["Onjuist oorzaak-gevolg", "Overhaaste generalisatie", "Persoonlijke aanval", "Bespelen van publiek"], "Twee dingen gebeuren tegelijk, maar dat betekent niet dat het een het ander veroorzaakt."],
    ["'Deze auto is rood, dus hij is vast heel snel.'", "Onjuist beroep op kenmerk", ["Onjuist beroep op kenmerk", "Verkeerde vergelijking", "Onjuist beroep op autoriteit", "Cirkelredenering"], "Aan één kenmerk wordt te veel betekenis gegeven; andere relevante kenmerken worden genegeerd."],
  ]},
  "nl-schema": { naam: "Argumentatieschema's", items: [
    ["'Hij heeft vast hard gestudeerd, want hij haalde een negen.'", "Oorzaak en gevolg", ["Oorzaak en gevolg", "Voorbeelden", "Vergelijking", "Autoriteit"], "Het gevolg (negen) maakt de oorzaak (hard studeren) waarschijnlijk."],
    ["'Fietsen moet gestimuleerd worden: het is gezond, goedkoop en goed voor het milieu.'", "Voor- en nadelen", ["Voor- en nadelen", "Kenmerk of eigenschap", "Autoriteit", "Vergelijking"], "Voordelen van een handeling onderbouwen dat die wenselijk is."],
    ["'Jongeren lezen steeds minder: in onze klas leest niemand meer een boek, en mijn broer ook niet.'", "Voorbeelden", ["Voorbeelden", "Oorzaak en gevolg", "Kenmerk of eigenschap", "Voor- en nadelen"], "Voorbeelden moeten een algemene uitspraak onderbouwen."],
    ["'In Denemarken werkt een suikertaks goed, dus in Nederland zal die ook werken.'", "Vergelijking", ["Vergelijking", "Voorbeelden", "Autoriteit", "Oorzaak en gevolg"], "Wat in de ene situatie werkt, wordt doorgetrokken naar de andere."],
    ["'Volgens het RIVM is vaccineren veilig.'", "Autoriteit", ["Autoriteit", "Vergelijking", "Voorbeelden", "Kenmerk of eigenschap"], "Beroep op een deskundige bron."],
    ["'Ze is arts, dus ze zal wel zorgvuldig zijn.'", "Kenmerk of eigenschap", ["Kenmerk of eigenschap", "Autoriteit", "Oorzaak en gevolg", "Voorbeelden"], "Een kenmerk (arts zijn) onderbouwt een andere eigenschap (zorgvuldig)."],
  ]},
  "nl-sig": { naam: "Signaalwoorden en verbanden", items: [
    ["desondanks", "Tegenstelling", ["Tegenstelling", "Oorzaak", "Opsomming", "Conclusie"], ""],
    ["kortom", "Conclusie / samenvatting", ["Conclusie / samenvatting", "Tegenstelling", "Voorbeeld", "Voorwaarde"], ""],
    ["doordat", "Oorzaak", ["Oorzaak", "Doel", "Toegeving", "Opsomming"], "Doordat geeft een oorzaak aan; daardoor/waardoor een gevolg."],
    ["zodat", "Gevolg", ["Gevolg", "Oorzaak", "Tegenstelling", "Vergelijking"], ""],
    ["om ... te", "Doel", ["Doel", "Reden", "Voorwaarde", "Opsomming"], ""],
    ["bovendien", "Opsomming", ["Opsomming", "Tegenstelling", "Conclusie", "Toegeving"], ""],
    ["mits", "Voorwaarde", ["Voorwaarde", "Doel", "Tegenstelling", "Toelichting"], ""],
    ["weliswaar", "Toegeving", ["Toegeving", "Opsomming", "Gevolg", "Voorbeeld"], "Weliswaar ... maar: je geeft iets toe en zet er iets tegenover."],
    ["ter illustratie", "Voorbeeld", ["Voorbeeld", "Conclusie", "Oorzaak", "Voorwaarde"], ""],
    ["met andere woorden", "Toelichting / uitleg", ["Toelichting / uitleg", "Tegenstelling", "Gevolg", "Opsomming"], ""],
    ["daarentegen", "Tegenstelling", ["Tegenstelling", "Gevolg", "Opsomming", "Doel"], ""],
    ["aangezien", "Reden", ["Reden", "Doel", "Toegeving", "Voorbeeld"], ""],
    ["evenals", "Vergelijking", ["Vergelijking", "Tegenstelling", "Oorzaak", "Conclusie"], ""],
    ["tenzij", "Voorwaarde", ["Voorwaarde", "Reden", "Opsomming", "Gevolg"], ""],
    ["concluderend", "Conclusie / samenvatting", ["Conclusie / samenvatting", "Voorbeeld", "Toegeving", "Reden"], ""],
  ]},
  "en-sig": { naam: "Engelse signaalwoorden", items: [
    ["however", "Tegenstelling", ["Tegenstelling", "Opsomming", "Conclusie", "Oorzaak"], "Ook bij Arabisch leesexamen: ken de verbanden, ze geven de structuur."],
    ["therefore", "Conclusie / gevolg", ["Conclusie / gevolg", "Tegenstelling", "Voorbeeld", "Toegeving"], ""],
    ["moreover", "Opsomming", ["Opsomming", "Tegenstelling", "Voorwaarde", "Gevolg"], ""],
    ["although", "Toegeving", ["Toegeving", "Gevolg", "Opsomming", "Voorbeeld"], ""],
    ["nevertheless", "Tegenstelling", ["Tegenstelling", "Oorzaak", "Conclusie", "Opsomming"], ""],
    ["consequently", "Gevolg", ["Gevolg", "Toegeving", "Voorbeeld", "Opsomming"], ""],
    ["whereas", "Tegenstelling (vergelijkend)", ["Tegenstelling (vergelijkend)", "Reden", "Opsomming", "Conclusie"], ""],
    ["furthermore", "Opsomming", ["Opsomming", "Gevolg", "Tegenstelling", "Voorwaarde"], ""],
    ["for instance", "Voorbeeld", ["Voorbeeld", "Conclusie", "Tegenstelling", "Oorzaak"], ""],
    ["due to", "Oorzaak", ["Oorzaak", "Doel", "Gevolg", "Opsomming"], ""],
    ["in order to", "Doel", ["Doel", "Oorzaak", "Toegeving", "Voorbeeld"], ""],
    ["unless", "Voorwaarde", ["Voorwaarde", "Opsomming", "Gevolg", "Tegenstelling"], ""],
    ["in short", "Conclusie / samenvatting", ["Conclusie / samenvatting", "Voorbeeld", "Reden", "Tegenstelling"], ""],
    ["despite", "Tegenstelling / toegeving", ["Tegenstelling / toegeving", "Oorzaak", "Opsomming", "Doel"], ""],
    ["hence", "Gevolg / conclusie", ["Gevolg / conclusie", "Voorbeeld", "Tegenstelling", "Voorwaarde"], ""],
  ]},
};

// Kenmerkende aspecten per tijdvak (DUO vakinformatie geschiedenis 2027, bijlage 1)
const KA = {
  1: ["de levenswijze van jagers-verzamelaars", "het ontstaan van landbouw en landbouwsamenlevingen", "het ontstaan van de eerste stedelijke gemeenschappen"],
  2: ["de ontwikkeling van wetenschappelijk denken en het denken over burgerschap en politiek in de Griekse stadstaat", "de klassieke vormentaal van de Grieks-Romeinse cultuur", "de groei van het Romeinse imperium waardoor de Grieks-Romeinse cultuur zich in Europa verspreidde", "de confrontatie tussen de Grieks-Romeinse cultuur en de Germaanse cultuur van Noordwest-Europa", "de ontwikkeling van het jodendom en het christendom als de eerste monotheïstische godsdiensten"],
  3: ["de verspreiding van het christendom in geheel Europa", "het ontstaan en de verspreiding van de islam", "de vrijwel volledige vervanging in West-Europa van de agrarisch-urbane cultuur door een zelfvoorzienende agrarische cultuur, georganiseerd via hofstelsel en horigheid", "het ontstaan van feodale verhoudingen in het bestuur"],
  4: ["de opkomst van handel en ambacht die de basis legde voor het herleven van een agrarisch-urbane samenleving", "de opkomst van de stedelijke burgerij en de toenemende zelfstandigheid van steden", "het conflict in de christelijke wereld over de vraag of de wereldlijke dan wel de geestelijke macht het primaat behoorde te hebben", "de expansie van de christelijke wereld naar buiten toe, onder andere in de vorm van de kruistochten", "het begin van staatsvorming en centralisatie"],
  5: ["het begin van de Europese overzeese expansie", "het veranderende mens- en wereldbeeld van de renaissance en het begin van een nieuwe wetenschappelijke belangstelling", "de hernieuwde oriëntatie op het erfgoed van de klassieke Oudheid", "de protestantse reformatie die splitsing van de christelijke kerk in West-Europa tot gevolg had", "het conflict in de Nederlanden dat resulteerde in de stichting van een Nederlandse staat"],
  6: ["het streven van vorsten naar absolute macht", "de bijzondere plaats in staatkundig opzicht en de bloei in economisch en cultureel opzicht van de Nederlandse Republiek", "wereldwijde handelscontacten, handelskapitalisme en het begin van een wereldeconomie", "de wetenschappelijke revolutie"],
  7: ["rationeel optimisme en 'verlicht denken' dat werd toegepast op alle terreinen van de samenleving: godsdienst, politiek, economie en sociale verhoudingen", "voortbestaan van het ancien régime met pogingen om het vorstelijk bestuur op eigentijdse verlichte wijze vorm te geven (verlicht absolutisme)", "uitbouw van de Europese overheersing, met name in de vorm van plantagekoloniën en de daarmee verbonden trans-Atlantische slavenhandel, en de opkomst van het abolitionisme", "de democratische revoluties in westerse landen met als gevolg discussies over grondwetten, grondrechten en staatsburgerschap"],
  8: ["de industriële revolutie die in de westerse wereld de basis legde voor een industriële samenleving", "discussies over de 'sociale kwestie'", "de moderne vorm van imperialisme die verband hield met de industrialisatie", "de opkomst van emancipatiebewegingen", "voortschrijdende democratisering, met deelname van steeds meer mannen en vrouwen aan het politieke proces", "de opkomst van politiek-maatschappelijke stromingen: liberalisme, nationalisme, socialisme, confessionalisme en feminisme"],
  9: ["de rol van moderne propaganda- en communicatiemiddelen en vormen van massaorganisatie", "het in praktijk brengen van de totalitaire ideologieën communisme en fascisme/nationaalsocialisme", "de crisis van het wereldkapitalisme", "het voeren van twee wereldoorlogen", "racisme en discriminatie die leidden tot genocide, in het bijzonder op de joden", "de Duitse bezetting van Nederland", "verwoestingen op niet eerder vertoonde schaal door massavernietigingswapens en de betrokkenheid van de burgerbevolking bij oorlogvoering", "vormen van verzet tegen het West-Europese imperialisme"],
  10: ["de verdeling van de wereld in twee ideologische blokken in de greep van een wapenwedloop en de daaruit voortvloeiende dreiging van een atoomoorlog", "de dekolonisatie die een eind maakte aan de westerse hegemonie in de wereld", "de eenwording van Europa", "de toenemende westerse welvaart die vanaf de jaren zestig van de twintigste eeuw aanleiding gaf tot ingrijpende sociaal-culturele veranderingsprocessen", "de ontwikkeling van pluriforme en multiculturele samenlevingen"],
};
const TVNAAM = { 1: "Jagers en boeren", 2: "Grieken en Romeinen", 3: "Monniken en ridders", 4: "Steden en staten", 5: "Ontdekkers en hervormers (1500–1600)", 6: "Regenten en vorsten (1600–1700)", 7: "Pruiken en revoluties (1700–1800)", 8: "Burgers en stoommachines (1800–1900)", 9: "De wereldoorlogen (1900–1950)", 10: "Televisie en computer (vanaf 1950)" };

// Tijdvak-quiz voor het CE: tijdvak 5-10
QUIZ["ges-tv"] = { naam: "In welk tijdvak hoort dit aspect? (5–10)", items: [] };
for (let tv = 5; tv <= 10; tv++) KA[tv].forEach((ka) => {
  const opties = new Set([tv]);
  while (opties.size < 4) { const n = 5 + Math.floor(Math.random() * 6); opties.add(n); }
  QUIZ["ges-tv"].items.push([ka.charAt(0).toUpperCase() + ka.slice(1), `Tijdvak ${tv}`, [...opties].sort((a, b) => a - b).map((n) => `Tijdvak ${n}`), `Tijdvak ${tv}: tijd van ${TVNAAM[tv]}.`]);
});

// ---------- begrippensets (kaarten met zelfbeoordeling) ----------
const SETS = {
  "nl-arg": { naam: "Begrippenlijst argumentatie", kaarten: [
    ["Wat is een betoog?", "Tekst waarin de schrijver een beargumenteerd standpunt inneemt, om de lezer te overtuigen."],
    ["Wat is een beschouwing?", "Tekst die interpretaties, verklaringen en opinies ter overweging aanbiedt; de lezer moet nadenken, niet overtuigd worden."],
    ["Wat is een uiteenzetting?", "Tekst die iets uitlegt, beschrijft of verklaart, om te informeren."],
    ["Wat is een standpunt? Wat is een impliciet standpunt?", "Uitspraak die op twijfel of tegenspraak kan stuiten. Impliciet: niet letterlijk in de tekst, wel af te leiden."],
    ["Wat is het verschil tussen argument en tegenargument?", "Argument onderbouwt het standpunt. Tegenargument ontkracht een standpunt of argument."],
    ["Wat is enkelvoudige argumentatie?", "Eén argument en één standpunt."],
    ["Wat is onderschikkende argumentatie?", "Een argument wordt ondersteund door subargumenten. Ook: ketenargumentatie."],
    ["Wat is nevenschikkende argumentatie? Afhankelijk of onafhankelijk?", "Twee of meer argumenten steunen samen het standpunt. Afhankelijk: alleen samen genoeg. Onafhankelijk: elk op zich een argument."],
    ["Noem de zes argumentatieschema's.", "Oorzaak-gevolg, kenmerk/eigenschap, voor- en nadelen, voorbeelden, vergelijking, autoriteit."],
    ["Wat is het verschil tussen een feitelijke en een waarderende uitspraak?", "Feitelijk: claimt waar te zijn, controleerbaar. Waarderend: over goed/slecht, mooi/lelijk, wenselijk/onwenselijk."],
    ["Wanneer is argumentatie aanvaardbaar?", "Argumenten zijn aanvaardbaar en relevant, onderling consistent, en samen toereikend."],
    ["Wanneer is een bron betrouwbaar?", "Deskundig op het terrein, geen belang bij acceptatie, spreekt zichzelf niet tegen."],
    ["Wanneer is een argument relevant?", "Als aanvaarding ervan het standpunt aannemelijker maakt."],
    ["Wat is consistente argumentatie?", "De argumenten spreken elkaar niet tegen."],
    ["Wat is toereikende argumentatie?", "De argumenten samen maken het standpunt aanvaardbaar."],
    ["Wat is een drogreden?", "Onjuist gebruik van een argumentatieschema of een overtreding van een discussieregel."],
  ]},
  "nl-schrijf": { naam: "Opbouw betoog en beschouwing", kaarten: [
    ["Welke 4 onderdelen moet een betoog volgens DUO hebben?", "1 inleiding (aandacht + standpunt), 2 twee argumenten met een citaat uit de bronnen, 3 een tegenargument dat je weerlegt, met citaat, 4 slot met conclusie."],
    ["Welke 4 onderdelen moet een beschouwing volgens DUO hebben?", "1 inleiding (aandacht + verschijnsel + hoofdvraag), 2 visie voorstanders met twee argumenten + citaat, 3 visie tegenstanders met twee argumenten + citaat, 4 samenvattend slot met je eigen visie."],
    ["Hoeveel woorden moet je tekst hebben?", "Minimaal 600, maximaal 750."],
    ["Hoe gebruik je een citaat?", "Tussen aanhalingstekens, passend in je zin, zodat de tekst goed blijft lopen."],
    ["Waar letten ze nog meer op?", "Pakkende titel, aansluiten bij publiek, duidelijke alinea's, signaalwoorden, correcte zinsbouw, stijl, spelling en interpunctie."],
    ["Wat schrijf je boven je tekst?", "De letter van de gekozen opdracht (A, B, C of D)."],
  ]},
  "ml-vz": { naam: "Verzorgingsstaat (alleen schriftelijk)", kaarten: [
    ["Wat is een nachtwakersstaat?", "Overheid zorgt alleen voor veiligheid en orde, bemoeit zich niet met economie of welzijn (19e eeuw)."],
    ["Wat is een verzorgingsstaat?", "Overheid zorgt voor bestaanszekerheid en welzijn van burgers: sociale zekerheid, zorg, onderwijs."],
    ["Waarom groeide de verzorgingsstaat na de Tweede Wereldoorlog?", "Economische groei, solidariteit na de oorlog, invloed sociaaldemocraten en confessionelen, plan-Van Rhijn, Drees (noodwet ouderdomsvoorziening 1947, AOW 1957)."],
    ["Wat is het verschil tussen sociale verzekeringen en sociale voorzieningen?", "Verzekeringen: je betaalt premie (WW, AOW). Voorzieningen: uit belastinggeld, zonder premie, voor wie niet genoeg heeft (bijstand)."],
    ["Wat is het verschil tussen werknemersverzekeringen en volksverzekeringen?", "Werknemersverzekeringen alleen voor werknemers (WW, ZW, WIA). Volksverzekeringen voor iedereen (AOW, Anw, Wlz)."],
    ["Noem de problemen van de verzorgingsstaat.", "Misbruik/oneigenlijk gebruik, bureaucratisering, afhankelijkheid/passiviteit, betaalbaarheid."],
    ["Hoe denken liberalen, socialisten en confessionelen over de verzorgingsstaat?", "Liberaal: beperkt, eigen verantwoordelijkheid. Socialistisch: uitgebreid, gelijkheid. Confessioneel: solidariteit, rol voor maatschappelijke organisaties."],
    ["Wie zijn de sociale partners?", "Werkgevers- en werknemersorganisaties, bijv. VNO-NCW en FNV. Overleg in de SER en de Stichting van de Arbeid."],
    ["Wat is emancipatiebeleid? Wat is positieve discriminatie?", "Beleid voor gelijke kansen voor achtergestelde groepen. Positieve discriminatie: bij gelijke geschiktheid voorkeur voor iemand uit zo'n groep."],
    ["Wat is het verband tussen globalisering en de crisis in de verzorgingsstaat?", "Internationale concurrentie, verplaatsing van werk, druk op lonen en premies, vergrijzing maakt het duurder."],
  ]},
  "ges-ctx": { naam: "Context Nederland 1948–2008", kaarten: [
    ["Wat was de wederopbouw?", "Herstel na WOII met Marshallhulp, industrialisatie, geleide loonpolitiek, samenwerking tussen zuilen."],
    ["Hoe verliep de dekolonisatie van Indonesië?", "Sukarno riep in 1945 de onafhankelijkheid uit; politionele acties 1947–1948; soevereiniteitsoverdracht december 1949."],
    ["Hoe ontstond de Nederlandse verzorgingsstaat?", "Drees: noodwet ouderdomsvoorziening (1947), AOW (1957), later bijstand (1965)."],
    ["Wat veranderde er in de jaren zestig?", "Welvaart, ontzuiling, jongerencultuur, Provo, democratisering, emancipatie, secularisatie, seksuele revolutie."],
    ["Welke migratiegroepen kwamen naar Nederland na 1948?", "Indische Nederlanders en Molukkers, gastarbeiders (Italië, Spanje, Turkije, Marokko), Surinamers (rond 1975), later vluchtelingen."],
    ["Wat was de rol van Nederland in de Europese eenwording?", "Benelux, EGKS 1951, EEG 1957, Verdrag van Maastricht 1992, euro 2002, nee tegen Europese grondwet 2005."],
    ["Hoe veranderde het debat over de multiculturele samenleving rond 2000?", "Kritiek op integratie, opkomst Pim Fortuyn (vermoord 2002), moord op Theo van Gogh (2004)."],
    ["Welke positie had Nederland in de Koude Oorlog?", "Lid van de NAVO (1949), aan de kant van de VS; protesten tegen kruisraketten (1981, 1983)."],
  ]},
  "fil-vaard": { naam: "Filosofische vaardigheden", kaarten: [
    ["Wat is een begripsanalyse?", "Een begrip ontleden: definitie, kenmerken, voorbeelden, tegenvoorbeelden en grensgevallen."],
    ["Wat is een vooronderstelling?", "Een aanname die niet wordt uitgesproken, maar waarop een uitspraak of vraagstuk rust."],
    ["Hoe neem je beargumenteerd een standpunt in?", "Standpunt + argumenten + tegenargumenten wegen + vooronderstellingen en gevolgen van je positie benoemen."],
    ["Wat is het verschil tussen intrinsieke en instrumentele waarde (ook nodig bij dierethiek)?", "Intrinsiek: waardevol op zich. Instrumenteel: waardevol als middel voor iets anders."],
    ["Wat is het verschil tussen antropocentrisme en ecocentrisme? (controleer in je boek)", "Antropocentrisch: de mens staat centraal. Ecocentrisch: de natuur/het ecosysteem als geheel heeft waarde. Check de precieze uitleg in je examenboek."],
  ]},
};
// sets die vragen uit het mondeling hergebruiken
const HERGEBRUIK = {
  "ges-ka": { naam: "Britse Rijk en Duitsland", van: [["ges", "brits"], ["ges", "duits"]] },
  "maw-con": { naam: "Kernconcepten MAW", van: [["maw", "domein"]] },
  "ak-con": { naam: "Aardrijkskunde: alle domeinen", van: [["ak", "overig"]] },
  "ml-mond": { naam: "Rechtsstaat en democratie", van: [["mal", "c1"], ["mal", "c2"]] },
};
function setKaarten(id) {
  if (SETS[id]) return { naam: SETS[id].naam, kaarten: SETS[id].kaarten.map((k, i) => ({ key: `ex.${id}.${i}`, v: k[0], h: k[1] })) };
  const hg = HERGEBRUIK[id]; if (!hg) return null;
  const kaarten = [];
  hg.van.forEach(([vid, oid]) => { const v = vakById(vid); const od = v.onderdelen.find((o) => o.id === oid); kaarten.push(...vragenVoor(v, od)); });
  return { naam: hg.naam, kaarten };
}
function setNaam(id) { return (QUIZ[id] || SETS[id] || HERGEBRUIK[id] || {}).naam || id; }

// ---------- rekentrainer 3F ----------
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const fmt = (x) => (Math.round(x * 100) / 100).toLocaleString("nl-NL");
const REKEN = [
  () => { const p = pick([5, 12, 15, 20, 35, 60, 75]); const y = r(4, 60) * 20; return { v: `Hoeveel is ${p}% van ${y}?`, a: (p / 100) * y, u: `${p}/100 × ${y} = ${fmt(p * y / 100)}`, zonder: true }; },
  () => { const a = r(20, 90) * 10; const pct = pick([10, 20, 25, 40, 50, 15]); const b = a * (1 + pct / 100); return { v: `Een prijs stijgt van €${fmt(a)} naar €${fmt(b)}. Met hoeveel procent is de prijs gestegen?`, a: pct, u: `(${fmt(b)} − ${fmt(a)}) ÷ ${fmt(a)} × 100 = ${pct}%` }; },
  () => { const ex = r(10, 400); return { v: `Een product kost €${ex} zonder btw. De btw is 21%. Wat is de prijs met btw?`, a: ex * 1.21, u: `${ex} × 1,21 = ${fmt(ex * 1.21)}` }; },
  () => { const p = r(20, 250); const k = pick([10, 15, 20, 25, 30, 40]); return { v: `Een jas kost €${p}. Je krijgt ${k}% korting. Wat betaal je?`, a: p * (1 - k / 100), u: `${p} × ${fmt(1 - k / 100)} = ${fmt(p * (1 - k / 100))}` }; },
  () => { const [t, n] = pick([[3, 4], [2, 5], [7, 8], [3, 8], [1, 20], [9, 25], [3, 5]]); return { v: `Schrijf ${t}/${n} als procent.`, a: (t / n) * 100, u: `${t} ÷ ${n} = ${fmt(t / n)} → ${fmt(t / n * 100)}%`, zonder: true }; },
  () => { const c = pick([["km", "m", 1000], ["m", "cm", 100], ["kg", "g", 1000], ["liter", "ml", 1000], ["m²", "cm²", 10000], ["liter", "cm³", 1000], ["uur", "minuten", 60]]); const x = pick([0.25, 0.5, 1.2, 2.5, 3.75, 4, 0.08]); return { v: `Hoeveel ${c[1]} is ${fmt(x)} ${c[0]}?`, a: x * c[2], u: `1 ${c[0]} = ${fmt(c[2])} ${c[1]}, dus ${fmt(x)} × ${fmt(c[2])} = ${fmt(x * c[2])}`, zonder: true }; },
  () => { const s = pick([25000, 50000, 100000, 200000]); const cm = r(2, 18); return { v: `Op een kaart met schaal 1:${s.toLocaleString("nl-NL")} is een weg ${cm} cm lang. Hoeveel km is de weg in het echt?`, a: (cm * s) / 100000, u: `${cm} × ${s.toLocaleString("nl-NL")} = ${(cm * s).toLocaleString("nl-NL")} cm = ${fmt(cm * s / 100000)} km` }; },
  () => { const xs = Array.from({ length: 5 }, () => r(2, 10)); const som = xs.reduce((a, b) => a + b, 0); return { v: `Wat is het gemiddelde van ${xs.join(", ")}?`, a: som / 5, u: `(${xs.join(" + ")}) ÷ 5 = ${som} ÷ 5 = ${fmt(som / 5)}` }; },
  () => { const km = r(30, 300); const min = pick([30, 45, 90, 120, 150]); return { v: `Je rijdt ${km} km in ${min} minuten. Wat is je gemiddelde snelheid in km/u?`, a: km / (min / 60), u: `${min} min = ${fmt(min / 60)} uur. ${km} ÷ ${fmt(min / 60)} = ${fmt(km / (min / 60))} km/u` }; },
  () => { const a = r(1, 5), b = r(1, 5); const tot = (a + b) * r(10, 60); return { v: `€${tot} wordt verdeeld in de verhouding ${a} : ${b}. Hoeveel krijgt de eerste persoon?`, a: (tot / (a + b)) * a, u: `${tot} ÷ (${a}+${b}) = ${fmt(tot / (a + b))} per deel; × ${a} = ${fmt(tot / (a + b) * a)}` }; },
  () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return { v: `Bereken zonder rekenmachine: ${a} + ${b} × ${c}`, a: a + b * c, u: `Eerst vermenigvuldigen: ${b} × ${c} = ${b * c}, dan ${a} + ${b * c} = ${a + b * c}`, zonder: true }; },
  () => { const a = -r(3, 15), b = r(2, 20); return { v: `Het is ${a} °C. De temperatuur stijgt ${b} graden. Hoe warm is het nu?`, a: a + b, u: `${a} + ${b} = ${a + b}`, zonder: true }; },
  () => { const l = r(3, 12), b = r(2, 8), h = r(2, 6); return { v: `Een bak is ${l} dm lang, ${b} dm breed en ${h} dm hoog. Hoeveel liter past erin?`, a: l * b * h, u: `${l} × ${b} × ${h} = ${l * b * h} dm³ = ${l * b * h} liter (1 dm³ = 1 liter)` }; },
  () => { const [t, n] = pick([[3, 8], [1, 4], [2, 5], [7, 20], [5, 8], [1, 25]]); return { v: `Schrijf ${t}/${n} als decimaal getal.`, a: t / n, u: `${t} ÷ ${n} = ${fmt(t / n)}`, zonder: true }; },
  () => { const a = r(12, 48) / 4, b = pick([2, 3, 4, 5]); return { v: `Bereken zonder rekenmachine: ${fmt(a)} × ${b}`, a: a * b, u: `${fmt(a)} × ${b} = ${fmt(a * b)}`, zonder: true }; },
];

// ---------- weergaven ----------
function examensView() {
  stopTimer();
  const vandaag = new Date(); vandaag.setHours(0, 0, 0, 0);
  const scores = state.scores || [];
  app.innerHTML = `
  <a class="terug" href="#">← Start</a>
  <header class="kop"><div class="eyebrow">Mei – juni 2027</div><h1>Schriftelijke examens</h1>
  <p class="lead">12 examens. Bij alle schriftelijke examens mag je een woordenboek Nederlands–Arabisch/Arabisch–Nederlands of een verklarend woordenboek Nederlands gebruiken (DUO, toegestane hulpmiddelen 2027). Oefen er nu al mee.</p></header>
  <div class="rij"><a class="knop" href="#reken">Rekentrainer 3F</a><a class="knop" href="#schrijf-nl">Schrijftrainer</a><a class="knop licht" href="#scores">Scores oude examens</a></div>
  <section><h2>Rooster</h2><div class="lijst">${ROOSTER.map((e) => {
    const d = new Date(...e.d); const dagen = Math.ceil((d - vandaag) / 864e5);
    const vs = scores.filter((s) => s.ex === e.id).slice(-3);
    return `<a class="examrij" href="#ex-${e.id}">
      <span class="datum">${d.toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short" })}<small>${e.t}</small></span>
      <span class="exnaam">${esc(e.vak)}<small>${e.min} min${vs.length ? ` · laatste scores: ${vs.map((s) => s.cijfer).join(", ")}` : ""}</small></span>
      <span class="dagen">${dagen > 0 ? dagen + " d" : ""}</span></a>`;
  }).join("")}</div></section>`;
}

const DOCNAAM = { opgaven: "Opgaven", "tekstboekje-bijlage": "Tekstboekje / bijlage", correctievoorschrift: "Antwoorden (correctievoorschrift)", uitwerkbijlage: "Uitwerkbijlage", kaart: "Kaartbijlage", antwoordblad: "Antwoordblad", "deel 2": "Deel 2" };
const DOCVOLG = ["tekstboekje-bijlage", "kaart", "opgaven", "deel 2", "uitwerkbijlage", "antwoordblad", "correctievoorschrift"];
function echteExamensHTML(e) {
  const bron = (typeof EXAMLINKS !== "undefined" && EXAMLINKS[e.id]) || (typeof DUOLINKS !== "undefined" && DUOLINKS[e.id]);
  if (!bron) return "";
  const rijen = Object.entries(bron).map(([naam, docs]) => `<div class="examrij" style="grid-template-columns:1fr"><span class="exnaam">${esc(naam)}<small>${Object.entries(docs).sort((x, y) => DOCVOLG.indexOf(x[0]) - DOCVOLG.indexOf(y[0])).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(DOCNAAM[k] || k)}</a>`).join(" · ")}</small></span></div>`).join("");
  return `<section class="kaart echt"><h2>Echt oefenexamen maken</h2>
    <p>Dit zijn de <b>echte examens</b> van vorige jaren, precies zoals je ze in mei krijgt. Werkwijze:</p>
    <ol><li>Open het <b>tekstboekje/bijlage</b> en de <b>opgaven</b> (liefst uitprinten).</li><li>Start de timer: <b>${e.min} minuten</b>, net als op het echte examen.</li><li>Kijk na met het <b>correctievoorschrift</b>.</li><li>Zet je cijfer bij <a href="#scores">Scores</a>.</li></ol>
    <div class="simkop"><div class="timer" id="extimer">${e.min}:00</div><button class="knop" id="exstart">Start examentijd</button></div>
    <div class="lijst">${rijen}</div>
    <p class="klein">Bron: examenblad.nl (centrale examens) en duo.nl (college-examens). Alles staat ook op je computer in staatsexamen-havo\\13-oude-examens.${e.id === "fil" ? " Let op: alleen 2026 gaat over het thema 'Mens, dier en natuur'; oudere jaren hebben een ander thema (wel goede oefening voor de vraagstijl)." : ""}${e.id === "ned" ? " Let op: vanaf 2024 zitten de nieuwe vraagtypen erin." : ""}</p>
  </section>`;
}
function examView(id) {
  stopTimer();
  const e = ROOSTER.find((x) => x.id === id); if (!e) return examensView();
  const info = EXAMINFO[id] || [];
  app.innerHTML = `
  <a class="terug" href="#examens">← Alle examens</a>
  <header class="kop"><div class="eyebrow">${new Date(...e.d).toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" })} · ${e.t} · ${e.min} min</div><h1>${esc(e.vak)}</h1></header>
  <section class="kaart"><h3>Wat wordt getoetst</h3><p>${esc(info[0] || "")}</p><p>${esc(info[1] || "")}</p></section>
  ${echteExamensHTML(e)}
  ${(e.sets.length || e.rekenen || e.schrijf) ? `<section><h2>Begrippen trainen</h2><p class="klein">Dit is géén echt examen. Hier oefen je losse begrippen, zodat je ze in de examenteksten herkent.</p><div class="lijst">
    ${e.sets.map((s) => `<a class="knop licht links" href="#${QUIZ[s] ? "quiz" : "set"}-${s}">${QUIZ[s] ? "Quiz: " : "Kaarten: "}${esc(setNaam(s))}</a>`).join("")}
    ${e.rekenen ? `<a class="knop licht links" href="#reken">Rekentrainer 3F</a>` : ""}
    ${e.schrijf ? `<a class="knop licht links" href="#schrijf-${e.schrijf}">Schrijftrainer (${e.min} min)</a>` : ""}
  </div></section>` : ""}
  <section class="kaart"><h3>Aanpak</h3><p>${esc(info[2] || "")}</p></section>`;
  const st = document.getElementById("exstart");
  if (st) st.onclick = () => { piepInit(); startTimer(e.min * 60, document.getElementById("extimer")); st.textContent = "Opnieuw starten"; };
}

function quizView(id) {
  stopTimer();
  const qz = QUIZ[id]; if (!qz) return examensView();
  let goed = 0, n = 0, item = null; const gehad = new Set();
  app.innerHTML = `
  <a class="terug" href="javascript:history.back()">← Terug</a>
  <header class="kop"><div class="eyebrow">Quiz</div><h1>${esc(qz.naam)}</h1></header>
  <div class="kaart vraagkaart">
    <div class="eyebrow" id="teller"></div>
    <p class="vraag" id="vraag"></p>
    <div class="opties" id="opties"></div>
    <p class="hint" id="uitleg" hidden></p>
    <div class="rij"><button class="knop" id="volgende" hidden>Volgende</button></div>
  </div>`;
  const volgende = () => {
    let i; do { i = Math.floor(Math.random() * qz.items.length); } while (gehad.has(i) && gehad.size < qz.items.length);
    if (gehad.size >= qz.items.length) gehad.clear(); gehad.add(i);
    item = qz.items[i];
    const opties = [...item[2]].sort(() => Math.random() - 0.5);
    $("#teller").textContent = `${goed} van ${n} goed`;
    $("#vraag").textContent = item[0];
    $("#opties").innerHTML = opties.map((o) => `<button class="optie" data-o="${esc(o)}">${esc(o)}</button>`).join("");
    $("#uitleg").hidden = true; $("#volgende").hidden = true;
  };
  $("#opties").onclick = (ev) => {
    const b = ev.target.closest(".optie"); if (!b || $("#opties").dataset.klaar === "1") return;
    $("#opties").dataset.klaar = "1"; n++;
    const ok = b.dataset.o === item[1]; if (ok) goed++;
    document.querySelectorAll(".optie").forEach((o) => { if (o.dataset.o === item[1]) o.classList.add("ok"); else if (o === b) o.classList.add("nee"); });
    beoordeel(`quiz.${id}.${item[0]}`, ok ? "g" : "f");
    $("#uitleg").textContent = (ok ? "Goed. " : `Het juiste antwoord: ${item[1]}. `) + (item[3] || ""); $("#uitleg").hidden = false;
    $("#volgende").hidden = false; $("#teller").textContent = `${goed} van ${n} goed`;
  };
  $("#volgende").onclick = () => { $("#opties").dataset.klaar = "0"; volgende(); };
  volgende();
}

function setView(id) {
  stopTimer();
  const s = setKaarten(id); if (!s) return examensView();
  const gehad = new Set(); let q = null, n = 0;
  app.innerHTML = `
  <a class="terug" href="javascript:history.back()">← Terug</a>
  <header class="kop"><div class="eyebrow">Kaarten</div><h1>${esc(s.naam)}</h1></header>
  <div class="kaart vraagkaart">
    <div class="eyebrow" id="teller"></div>
    <p class="vraag" id="vraag"></p>
    <button class="knop licht" id="toon">Toon antwoord</button>
    <p class="hint" id="hint" hidden></p>
    <div class="beoordeel" id="beoordeel"><span class="klein">Wist je het?</span>
      <button class="knop goed" data-w="g">Ja</button><button class="knop twijfel" data-w="t">Twijfel</button><button class="knop fout" data-w="f">Nee</button></div>
  </div>`;
  const volgende = () => {
    q = kies(s.kaarten, gehad); gehad.add(q.key); n++; if (gehad.size >= s.kaarten.length) gehad.clear();
    $("#teller").textContent = `Kaart ${n} · ${s.kaarten.length} kaarten`;
    $("#vraag").textContent = q.v; $("#hint").textContent = q.h; $("#hint").hidden = true;
  };
  $("#toon").onclick = () => { $("#hint").hidden = false; };
  $("#beoordeel").onclick = (e) => { const w = e.target.dataset.w; if (!w) return; beoordeel(q.key, w); volgende(); };
  volgende();
}

function rekenView() {
  stopTimer();
  let som = null, goed = 0, n = 0;
  app.innerHTML = `
  <a class="terug" href="#ex-rek">← Rekenen 3F</a>
  <header class="kop"><div class="eyebrow">Rekenen 3F · wo 26 mei</div><h1>Rekentrainer</h1>
  <p class="lead">Steeds een nieuwe som. Sommen met het label "zonder rekenmachine" oefen je uit je hoofd of op papier.</p></header>
  <div class="kaart vraagkaart">
    <div class="rij"><span class="eyebrow" id="teller">0 van 0 goed</span><span class="tag" id="label" hidden>zonder rekenmachine</span></div>
    <p class="vraag" id="vraag"></p>
    <form id="form" class="rij"><label for="antw" class="klein">Antwoord</label><input id="antw" inputmode="decimal" autocomplete="off" style="max-width:180px"><button class="knop" type="submit">Controleer</button></form>
    <p class="hint" id="uitleg" hidden></p>
    <div class="rij"><button class="knop licht" id="nieuw">Nieuwe som</button></div>
  </div>`;
  const nieuw = () => { som = pick(REKEN)(); $("#vraag").textContent = som.v; $("#label").hidden = !som.zonder; $("#antw").value = ""; $("#uitleg").hidden = true; $("#antw").focus(); };
  $("#form").onsubmit = (ev) => {
    ev.preventDefault();
    const x = parseFloat($("#antw").value.replace(/\s/g, "").replace(/\.(?=\d{3}\b)/g, "").replace(",", "."));
    if (isNaN(x)) return;
    n++; const ok = Math.abs(x - som.a) < 0.011; if (ok) goed++;
    $("#teller").textContent = `${goed} van ${n} goed`;
    $("#uitleg").textContent = (ok ? "Goed! " : `Niet goed. Het antwoord is ${fmt(som.a)}. `) + som.u; $("#uitleg").hidden = false;
  };
  $("#nieuw").onclick = nieuw;
  nieuw();
}

const SCHRIJF = {
  nl: { naam: "Nederlands: betoog of beschouwing", min: 150, lo: 600, hi: 750, dir: "ltr",
    check: ["Letter van de opdracht boven je tekst (A, B, C of D)", "Pakkende en passende titel", "Inleiding: aandacht trekken + standpunt (betoog) of verschijnsel + hoofdvraag (beschouwing)", "Betoog: twee argumenten + één weerlegd tegenargument. Beschouwing: visie voor- én tegenstanders, elk met twee argumenten", "Citaten uit de bronnen tussen aanhalingstekens, passend in de zin", "Slot: conclusie (betoog) of samenvatting met eigen visie (beschouwing)", "Duidelijke alinea's en signaalwoorden", "Spelling, zinsbouw en interpunctie nagelezen"],
    onderwerpen: ["Moet de minimumleeftijd voor sociale media omhoog naar 16 jaar?", "Moet stemmen verplicht worden?", "Moeten jongeren een verplichte maatschappelijke dienstplicht krijgen?", "Is thuiswerken beter dan op kantoor werken?", "Moet fast fashion extra belast worden?", "Moet de overheid meer geld uitgeven aan jeugdzorg?"] },
  en: { naam: "Engels: tekst met mening", min: 120, lo: 250, hi: 350, dir: "ltr",
    check: ["Clear introduction of the topic", "Your own opinion and the opinions of others", "All given elements of the assignment used", "Paragraphs and linking words (however, moreover, therefore)", "Grammar, spelling and punctuation checked", "250–350 words"],
    onderwerpen: ["Should schools ban mobile phones?", "Is social media good or bad for young people?", "Should public transport be free?", "Should everyone learn a second language?", "Is working from home better than working at the office?"] },
  ar: { naam: "Arabisch: schrijfopdracht", min: 120, lo: 200, hi: 0, dir: "rtl",
    check: ["Juiste tekstsoort (e-mail, blog, forumreactie, verslag)", "Alle gevraagde inhoud erin", "Grammatica en spelling nagekeken", "Goede woordkeus en samenhang", "Minimaal 200 woorden"],
    onderwerpen: ["اكتب رسالة إلكترونية إلى صديق عن عطلتك الأخيرة.", "اكتب تعليقاً في منتدى: هل يجب منع الهواتف في المدارس؟", "اكتب تقريراً عن حدث مهم في مدينتك.", "اكتب مدونة عن تجربتك في تعلم لغة جديدة."] },
};
function schrijfView(taal) {
  stopTimer();
  const s = SCHRIJF[taal]; if (!s) return examensView();
  state.teksten = state.teksten || {};
  const onderwerp = pick(s.onderwerpen);
  app.innerHTML = `
  <a class="terug" href="#examens">← Examens</a>
  <header class="kop"><div class="eyebrow">Schrijftrainer · ${s.min} minuten</div><h1>${esc(s.naam)}</h1></header>
  <div class="rij">${Object.keys(SCHRIJF).map((k) => `<a class="knop ${k === taal ? "" : "licht"}" href="#schrijf-${k}">${k === "nl" ? "Nederlands" : k === "en" ? "Engels" : "Arabisch"}</a>`).join("")}</div>
  <section class="kaart"><h3>Oefenonderwerp</h3><p${dirAttr(onderwerp)}>${esc(onderwerp)}</p>
    <p class="klein">Beter nog: neem een echte opdracht uit de oude DUO-schrijfexamens op je computer, met de bronteksten erbij.</p></section>
  <div class="kaart">
    <div class="simkop"><div class="timer" id="timer">${s.min}:00</div><button class="knop" id="start">Start de tijd</button></div>
    <label for="tekst" class="klein">Je tekst (wordt in deze browser bewaard)</label>
    <textarea id="tekst" rows="18" dir="${s.dir}"${s.dir === "rtl" ? ' lang="ar"' : ""}>${esc(state.teksten[taal] || "")}</textarea>
    <div class="rij"><b id="woorden">0 woorden</b><span class="klein" id="woordstatus"></span></div>
  </div>
  <section class="kaart"><h3>Controleer voor je inlevert</h3>
    ${s.check.map((c, i) => `<label class="check"><input type="checkbox" id="chk-${taal}-${i}"> ${esc(c)}</label>`).join("")}
    <p class="klein">Laat je tekst nakijken door een docent of taalcoach. Schrijven kun je niet goed zelf beoordelen.</p></section>`;
  const tel = () => {
    const w = ($("#tekst").value.trim().match(/\S+/g) || []).length;
    $("#woorden").textContent = `${w} woorden`;
    const ok = w >= s.lo && (!s.hi || w <= s.hi);
    $("#woordstatus").textContent = ok ? "binnen de eis" : w < s.lo ? `nog ${s.lo - w} tot het minimum` : `${w - s.hi} te veel`;
    $("#woorden").style.color = ok ? "var(--goed)" : "var(--twijfel)";
    state.teksten[taal] = $("#tekst").value; save();
  };
  $("#tekst").oninput = tel; tel();
  $("#start").onclick = () => { piepInit(); startTimer(s.min * 60, $("#timer")); $("#start").textContent = "Opnieuw starten"; };
}

function scoresView() {
  stopTimer();
  state.scores = state.scores || [];
  const lijst = () => {
    const per = {};
    state.scores.forEach((s) => (per[s.ex] = per[s.ex] || []).push(s));
    return ROOSTER.filter((e) => per[e.id]).map((e) => {
      const xs = per[e.id]; const last3 = xs.slice(-3).map((s) => s.cijfer);
      const gem = last3.reduce((a, b) => a + b, 0) / last3.length;
      return `<div class="kaart"><div class="odkop"><h3>${esc(e.vak)}</h3><span class="tag">gem. laatste ${last3.length}: ${fmt(gem)}</span></div>
        <p class="klein">${xs.map((s) => `${s.jaar ? "examen " + esc(s.jaar) + ": " : ""}<b>${fmt(s.cijfer)}</b> (${esc(s.datum)})`).join(" · ")}</p></div>`;
    }).join("") || `<p class="klein">Nog geen scores. Maak een oud examen met de echte tijd, kijk het na met het correctievoorschrift en vul hier je cijfer in.</p>`;
  };
  app.innerHTML = `
  <a class="terug" href="#examens">← Examens</a>
  <header class="kop"><div class="eyebrow">Alleen echte cijfers</div><h1>Scores oude examens</h1>
  <p class="lead">Houd bij wat je haalt op oude examens. Eén slecht examen zegt weinig; kijk naar het gemiddelde van de laatste drie.</p></header>
  <form class="kaart" id="form">
    <label for="sc-ex">Examen</label><select id="sc-ex">${ROOSTER.map((e) => `<option value="${e.id}">${esc(e.vak)}</option>`).join("")}</select>
    <label for="sc-jaar">Welk oud examen? (bijv. 2023 tijdvak 1)</label><input id="sc-jaar">
    <label for="sc-cijfer">Cijfer</label><input id="sc-cijfer" type="number" min="1" max="10" step="0.1" required>
    <div class="rij"><button class="knop" type="submit">Opslaan</button></div>
  </form>
  <section id="lijst">${lijst()}</section>`;
  $("#form").onsubmit = (ev) => {
    ev.preventDefault();
    const c = parseFloat($("#sc-cijfer").value); if (isNaN(c)) return;
    state.scores.push({ ex: $("#sc-ex").value, jaar: $("#sc-jaar").value.trim(), cijfer: c, datum: new Date().toISOString().slice(0, 10) });
    save(); $("#lijst").innerHTML = lijst(); $("#sc-cijfer").value = ""; $("#sc-jaar").value = "";
  };
}

function examRoute(h) {
  let m;
  if (h === "examens") return examensView(), true;
  if ((m = h.match(/^ex-([\w-]+)$/))) return examView(m[1]), true;
  if ((m = h.match(/^quiz-([\w-]+)$/))) return quizView(m[1]), true;
  if ((m = h.match(/^set-([\w-]+)$/))) return setView(m[1]), true;
  if (h === "reken") return rekenView(), true;
  if ((m = h.match(/^schrijf-(nl|en|ar)$/))) return schrijfView(m[1]), true;
  if (h === "scores") return scoresView(), true;
  return false;
}
