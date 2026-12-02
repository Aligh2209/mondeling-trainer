// Leergids Engels, Arabisch en rekenen.
// Bronnen: syllabus moderne vreemde talen havo CE 2027; DUO-vakinformatie Engels, Arabisch en rekenen havo 2027.

const LEES_MVT = [
  { id: "leesvaard", t: "De vijf leesvaardigheden van het centraal examen", w: "mei",
    u: ["De syllabus noemt vijf dingen die je moet kunnen: 1) aangeven welke informatie relevant is voor een gegeven vraag of behoefte, 2) de hoofdgedachte van een tekst(gedeelte) aangeven, 3) de betekenis van belangrijke elementen van een tekst aangeven, 4) relaties tussen delen van een tekst aangeven, 5) conclusies trekken over intenties, opvattingen en gevoelens van de schrijver.",
        "Tekstsoorten: advertentie, krantenartikel, nieuwsbericht van internet, brief, e-mail, folder, informatiebulletin, ingezonden stuk, recensie, interview, passage uit een literaire tekst. Functie: informatief, persuasief (overtuigend), expressief of diverterend (vermakend).",
        "Thema's: mensen en relaties, dieren, dagelijks leven, media, verkeer, gezondheid, studie, beroep, misdaad, sport, vakantie, landen en volken, natuur, milieu, politiek, economie, kunst, geschiedenis, wetenschap, actuele verschijnselen.",
        "Volgens de syllabus heb je bij een N-term van 0 maar 60% van de opgaven goed nodig voor een voldoende.",
        "Open vragen beantwoord je in het Nederlands, tenzij er iets anders staat (DUO-vakinformatie). Een woordenboek naar en van de doeltaal mag (DUO, toegestane hulpmiddelen)."],
    b: [["Persuasief", "Bedoeld om te overtuigen."], ["Expressief", "Bedoeld om gevoelens of mening te uiten."], ["Diverterend", "Bedoeld om te vermaken."], ["N-term", "Getal waarmee de omzetting van score naar cijfer wordt bijgesteld."]],
    j: [], q: [["Noem de vijf leesvaardigheden.", "Relevante informatie vinden, hoofdgedachte, betekenis van elementen, relaties tussen tekstdelen, intenties/opvattingen/gevoelens van de schrijver."], ["In welke taal beantwoord je open vragen?", "In het Nederlands, tenzij anders vermeld."], ["Hoeveel procent goed is (bij N=0) genoeg voor een voldoende?", "60%."]], yt: "leesvaardigheid examen moderne vreemde talen tips" },
  { id: "strat", t: "Leesstrategie voor het examen", w: "mei",
    u: ["Dit is aanpak, geen DUO-stof. 1) Lees titel, inleiding en de vraag eerst. 2) Zoek het deel van de tekst waar de vraag over gaat (vaak staat het alineanummer erbij). 3) Lees dat deel precies; let op signaalwoorden. 4) Kies het antwoord dat de tekst zegt, niet wat jij denkt.",
        "Je hoeft niet elk woord te kennen. Raad onbekende woorden uit de context; gebruik het woordenboek alleen als het woord nodig is voor het antwoord (het kost tijd).",
        "Meerkeuze: streep eerst fout af. Let op antwoorden die wel waar zijn maar niet in de tekst staan, of die te sterk/te algemeen zijn.",
        "Train dagelijks: 20–30 minuten lezen in de taal (Engels: BBC, The Guardian; Arabisch: Al Jazeera, BBC Arabic), en elke week een oud examen met de echte tijd."],
    b: [], j: [], q: [["Waarom lees je eerst de vraag?", "Dan weet je wat je moet zoeken en lees je gericht."], ["Wat doe je met een onbekend woord?", "Uit de context raden; woordenboek alleen als het nodig is voor het antwoord."]], yt: "reading exam strategy tips" },
];

GIDS.eng = {
  naam: "Engels",
  bron: "Syllabus moderne vreemde talen havo CE 2027 en DUO-vakinformatie Engelse taal en literatuur havo 2027.",
  intro: "Leesexamen in mei op niveau B2 (150 minuten, di 25 mei). Schrijfexamen B1 op 13 mei (120 minuten, 250–350 woorden, telt 0,3). Mondeling in juli: posterpresentatie + gesprek over een casus (samen 0,3) en literatuur (0,4). Je literatuurdossier met samenvattingen moet vóór 1 april bij DUO zijn.",
  hoofdstukken: [
  { id: "ce", titel: "Leesexamen (mei, B2)", w: "mei", onderwerpen: LEES_MVT.concat([
    { id: "signal", t: "Engelse signaalwoorden", w: "mei",
      u: ["Signaalwoorden laten zien hoe zinnen en alinea's samenhangen. Op het examen vragen ze vaak naar dat verband. Oefen ook met de quiz 'Engelse signaalwoorden' in je trainer."],
      b: [["however, nevertheless, yet, on the other hand", "Tegenstelling"], ["although, even though, despite, in spite of", "Toegeving / tegenstelling"], ["therefore, thus, hence, consequently, as a result", "Gevolg / conclusie"], ["because, since, as, due to, owing to", "Oorzaak / reden"], ["moreover, furthermore, in addition, besides", "Opsomming"], ["for instance, for example, such as", "Voorbeeld"], ["in order to, so that", "Doel"], ["whereas, while", "Tegenstelling (vergelijkend)"], ["unless, provided that, if", "Voorwaarde"], ["in short, to sum up, in conclusion", "Samenvatting / conclusie"]],
      j: [], q: [["Welk verband geeft 'nevertheless'?", "Tegenstelling."], ["Welk verband geeft 'consequently'?", "Gevolg."], ["Wat is het verschil tussen 'despite' en 'because of'?", "Despite: toegeving/tegenstelling. Because of: oorzaak."]], yt: "English linking words signal words" },
  ])},
  { id: "schrijf", titel: "Schrijfexamen (13 mei, B1)", w: "mei", onderwerpen: [
    { id: "tekst", t: "Een tekst van 250–350 woorden", w: "mei",
      u: ["Je schrijft een tekst over een gegeven onderwerp, waarin je je eigen mening en die van anderen weergeeft, aan de hand van gegeven elementen. Gebruik ze allemaal.",
          "Beoordeling: inhoud, grammaticale correctheid, spelling/lay-out/interpunctie, woordkeus en samenhang (coherentie). Minimaal 250, maximaal 350 woorden. Woordenboek mag.",
          "Opbouw: introductie van het onderwerp → mening van anderen → jouw mening met redenen → afsluiting. Gebruik linking words. Oefen met de schrijftrainer en de DUO-schrijfexamens 2023–2026. Lees de nakijkregels B1 (map 10)."],
      b: [["Coherentie", "Samenhang: de tekst loopt logisch, met linking words."]],
      j: [["do 13 mei 2027", "09.00–11.00: schrijfexamen Engels"]],
      q: [["Waar letten ze op bij het schrijfexamen?", "Inhoud, grammatica, spelling/lay-out/interpunctie, woordkeus, coherentie."], ["Hoeveel woorden?", "250 tot 350."]], yt: "opinion essay English B1 structure" },
  ]},
  { id: "mond", titel: "Mondeling en literatuurdossier (juli)", w: "juli", onderwerpen: [
    { id: "dossier", t: "Literatuurdossier", w: "juli",
      u: ["Kies 4 romans, 3 korte verhalen en 3 gedichten. Volledig en oorspronkelijk Engelstalig, geen scholieren- of verkorte versies.",
          "Eén roman mag een toneelstuk zijn; één roman mag een young adult-boek of graphic novel zijn. Minimaal één roman of het toneelstuk van vóór 1900. Eén titel per auteur. Variatie in genres, auteurs en periodes. Fantasy en thrillers mogen niet (DUO-vakinformatie).",
          "Voor de romans is er een advieslijst met auteurs (bijlage 6); korte verhalen, gedichten en YA/graphic novels kies je verplicht uit de lijsten in bijlage 7.",
          "Per roman een samenvatting van 10–16 regels in het Engels. Alles op papier, in tweevoud, vóór 1 april 2027 naar DUO."],
      b: [["Bijlage 6", "Advieslijst auteurs voor romans."], ["Bijlage 7", "Verplichte keuzelijsten voor korte verhalen, gedichten en YA/graphic novels."]],
      j: [["vóór 1 april 2027", "Dossier + samenvattingen in tweevoud naar DUO"]],
      q: [["Wat moet er in je Engelse dossier?", "4 romans (1 mag toneelstuk, 1 mag YA/graphic novel, min. 1 van vóór 1900), 3 korte verhalen, 3 gedichten."], ["Hoe lang is een samenvatting per roman?", "10 tot 16 regels, in het Engels."]], yt: "English literature dossier havo" },
    { id: "mondeling", t: "Het mondeling Engels", w: "juli",
      u: ["Voorbereiding: 20 minuten met een Engelse tekst (casus); aantekeningen mag.",
          "Posterpresentatie: 4 minuten presenteren, 1 minuut vragen. Poster minimaal A3, titel, illustraties, maximaal 10 trefwoorden. Geen aantekeningen, geen PowerPoint. Onderwerp met directe relatie met Engelse taal en cultuur (bijv. Hadrian's Wall, Presidential Elections USA) of een boek/schrijver van je lijst.",
          "Gesprek over de casus: 8 minuten. Begrijpen, reageren, actief meedoen; uitspraak telt mee; luistervaardigheid wordt hier beoordeeld.",
          "Literatuur: 12 minuten in het Engels: auteur en periode, genre, inhoud, structuur, titel, motto, thema, plaats, tijd, ruimte, personages, rijm/metrum/beeldspraak in de gedichten, en je leeservaringen.",
          "Oefen met het mondeling Engels in je trainer."],
      b: [["Weging", "Presentatie + casus = 0,3; literatuur = 0,4; schrijfexamen = 0,3."]],
      j: [], q: [["Hoe lang duurt de presentatie en wat mag niet?", "4 min + 1 min vragen; geen aantekeningen, geen PowerPoint, max 10 trefwoorden op de poster."], ["Waarover gaan de literatuurvragen?", "Auteur/periode, genre, inhoud, structuur, titel, thema, setting, personages, rijm/metrum/beeldspraak, leeservaring."]], yt: "poster presentation English tips" },
  ]},
  ]
};

GIDS.ara = {
  naam: "Arabisch",
  bron: "Syllabus moderne vreemde talen havo CE 2027 en DUO-vakinformatie Arabische taal en literatuur havo 2027.",
  intro: "Leesexamen in mei: volgens de syllabus toetst het examen Arabisch havo overwegend B1-opgaven, aangevuld met A2- en B2-opgaven (di 1 juni, 150 minuten). Open vragen beantwoord je in het Nederlands. Schrijfexamen A2+ op 25 mei (120 minuten, minimaal 200 woorden). Mondeling: presentatie + casus in het Arabisch (0,4) en literatuur in het Arabisch of Nederlands (0,3). Voor jou als moedertaalspreker zit de uitdaging vooral in correct Nederlands antwoorden en het lezen van de boeken.",
  hoofdstukken: [
  { id: "ce", titel: "Leesexamen (1 juni)", w: "mei", onderwerpen: LEES_MVT.map((o) => Object.assign({}, o, { id: "a" + o.id })).concat([
    { id: "antw", t: "Antwoorden in het Nederlands", w: "mei",
      u: ["Je begrijpt de Arabische tekst makkelijk, maar je verliest punten als je antwoord in het Nederlands onduidelijk of onvolledig is.",
          "Tips: geef precies wat gevraagd wordt; gebruik de woorden van de vraag; vertaal niet woord voor woord maar geef de betekenis; let op het maximum aantal woorden; schrijf correct Nederlands.",
          "Oefen met oude examens Arabisch havo (examenblad.nl): maak de open vragen en vergelijk je antwoord met het correctievoorschrift."],
      b: [], j: [["di 1 juni 2027", "13.30–16.00: leesexamen Arabisch"]],
      q: [["Waarom kun je bij Arabisch punten verliezen terwijl je de tekst begrijpt?", "Omdat de open antwoorden in het Nederlands moeten, en die moeten volledig en duidelijk zijn."]], yt: "examen Arabisch havo" },
  ])},
  { id: "schrijf", titel: "Schrijfexamen (25 mei, A2+)", w: "mei", onderwerpen: [
    { id: "tekst", t: "Schrijfopdrachten van minimaal 200 woorden", w: "mei",
      u: ["Een of meer schrijfopdrachten, bijvoorbeeld een informele e-mail, een blogbijdrage, een forumreactie, een verslag van een gebeurtenis of een berichtje aan een collega.",
          "Beoordeling: inhoud, grammaticale correctheid, spelling/lay-out/interpunctie, woordkeus, samenhang, en het aantal woorden (minimaal 200).",
          "Let op de tekstsoort: een informele e-mail heeft een andere aanhef en toon dan een forumreactie. Oefen met de DUO-schrijfexamens (map 03-arabisch) en lees de nakijkregels A2+ (map 10)."],
      b: [], j: [["di 25 mei 2027", "09.00–11.00: schrijfexamen Arabisch"]],
      q: [["Noem drie mogelijke tekstsoorten.", "Informele e-mail, blogbijdrage, forumreactie (ook verslag, bericht aan collega)."], ["Wat is het minimum aantal woorden?", "200."]], yt: "كتابة رسالة إلكترونية غير رسمية" },
  ]},
  { id: "mond", titel: "Mondeling en literatuurdossier (juli)", w: "juli", onderwerpen: [
    { id: "dossier", t: "Literatuurdossier: 4 boeken", w: "juli",
      u: ["Kies 4 boeken uit de keuzelijst (bijlage 5 van de vakinformatie). Eén boek mag vervangen worden door minimaal 5 gedichten. Volledig en oorspronkelijk Arabischtalig.",
          "Variatie: één titel per auteur per genre, werken van vroeger en nu.",
          "Op je lijst per boek: schrijver, titel, jaar van eerste publicatie, aantal bladzijden; in chronologische volgorde. Gebruik het voorblad (bijlage 4).",
          "Op papier, in tweevoud, vóór 1 april 2027 naar DUO. Neem de lijst (en uitgeprinte gedichten) mee naar het examen."],
      b: [], j: [["vóór 1 april 2027", "Dossier in tweevoud naar DUO"]],
      q: [["Wat zet je per boek op je lijst?", "Schrijver, titel, jaar eerste publicatie, aantal bladzijden; chronologisch."], ["Mag je een boek vervangen?", "Ja, één boek door minimaal 5 gedichten."]], yt: "الأدب العربي الحديث" },
    { id: "mondeling", t: "Het mondeling Arabisch", w: "juli",
      u: ["Voorbereiding: 20 minuten met een Arabische tekst en/of afbeelding; aantekeningen mag.",
          "Posterpresentatie in het Arabisch: 3 tot 4 minuten, daarna 1 minuut vragen. Poster minimaal A3, maximaal 10 trefwoorden, geen aantekeningen, geen PowerPoint. Onderwerp met directe relatie met het Arabische taalgebied, of een boek/schrijver van je lijst.",
          "Gesprek over de casus: 10 minuten in het Arabisch. De examinator kan vragen een stukje voor te lezen; uitspraak kan meetellen.",
          "Literatuur: 10 minuten, in het Arabisch of in het Nederlands (je keuze telt niet mee voor het cijfer).",
          "Oefen met het mondeling Arabisch in je trainer."],
      b: [["Weging", "Presentatie + casus = 0,4; literatuur = 0,3; schrijfexamen = 0,3."]],
      j: [], q: [["In welke taal mag het literatuurgesprek?", "Arabisch of Nederlands, naar keuze."], ["Wat mag niet bij de presentatie?", "Aantekeningen en PowerPoint; max 10 trefwoorden op de poster."]], yt: "عرض تقديمي باللغة العربية نصائح" },
  ]},
  ]
};

GIDS.rek = {
  naam: "Rekenen 3F",
  bron: "DUO-vakinformatie rekenen havo 2027 (incl. Bijlage 1 beschrijving examenstof). De syllabus rekenen 3F op Examenblad.nl heb ik niet kunnen downloaden; de onderverdeling hieronder volgt de vier domeinen van DUO met standaard 3F-stof.",
  intro: "Eén schriftelijk examen op papier: wo 26 mei, 13.30–15.30 (120 minuten), 45 korte opgaven. Ongeveer 1/3 zonder rekenmachine, 2/3 met. Contextloze opgaven (kale sommen) en contextopgaven (situaties, tabellen, grafieken, maateenheden). Het cijfer telt niet mee voor slagen, maar je moet het examen maken. Neem een eenvoudige rekenmachine mee; Casio fx-991EX en TI-30XPro mogen niet. Oefen met de rekentrainer en oefenen.facet.onl (MBO-examens rekenen).",
  hoofdstukken: [
  { id: "dom", titel: "De vier domeinen", w: "mei", onderwerpen: [
    { id: "getallen", t: "Getallen (±30%)", w: "mei",
      u: ["Notatie en betekenis van positieve en negatieve gehele getallen, decimale getallen en breuken; getallen met elkaar in verband brengen; bewerkingen uitvoeren, ook zonder rekenmachine.",
          "Belangrijk zonder rekenmachine: volgorde van bewerkingen (eerst vermenigvuldigen/delen, dan optellen/aftrekken), breuken vereenvoudigen, decimaal ↔ breuk ↔ procent, afronden en schatten."],
      b: [["Volgorde van bewerkingen", "Haakjes → machten → vermenigvuldigen/delen → optellen/aftrekken."], ["Breuk → decimaal", "Teller delen door noemer (3/8 = 0,375)."], ["Schatten", "Afronden om snel te controleren of je antwoord kan kloppen."]],
      j: [], q: [["Bereken: 4 + 3 × 5", "19."], ["Schrijf 3/8 als decimaal getal.", "0,375."]], yt: "rekenen 3F getallen breuken" },
    { id: "verhoud", t: "Verhoudingen (±30%)", w: "mei",
      u: ["Procenten, verhoudingen, verhoudingstabellen, schaal, breuken als deel van een geheel. Veel contextopgaven: korting, btw, rente, procentuele toe- en afname.",
          "Procentuele verandering = (nieuw − oud) ÷ oud × 100%."],
      b: [["Procentuele verandering", "(nieuw − oud) ÷ oud × 100%."], ["Btw 21%", "Prijs × 1,21."], ["Korting k%", "Prijs × (1 − k/100)."], ["Schaal 1:x", "1 cm op de kaart = x cm in het echt."], ["Verhoudingstabel", "Tabel waarin je beide kanten met hetzelfde getal vermenigvuldigt of deelt."]],
      j: [], q: [["Een prijs gaat van €80 naar €100. Hoeveel procent stijging?", "25%."], ["Kaart 1:50.000, afstand 4 cm. Hoeveel km?", "2 km."]], yt: "rekenen 3F procenten verhoudingen" },
    { id: "meten", t: "Meten en meetkunde (±20%)", w: "mei",
      u: ["Maateenheden omrekenen (lengte, oppervlakte, inhoud, gewicht, tijd), omtrek, oppervlakte en inhoud berekenen, snelheid, kaarten en plattegronden."],
      b: [["Lengte", "km → hm → dam → m → dm → cm → mm: steeds ×10."], ["Oppervlakte", "m² → dm² → cm²: steeds ×100."], ["Inhoud", "m³ → dm³ → cm³: steeds ×1000. 1 dm³ = 1 liter; 1 cm³ = 1 ml."], ["Snelheid", "Afstand ÷ tijd (km/u)."], ["Oppervlakte rechthoek / driehoek / cirkel", "l × b / ½ × b × h / π × r²."]],
      j: [], q: [["Hoeveel cm² is 1 m²?", "10.000 cm²."], ["Een bak van 5 × 4 × 3 dm: hoeveel liter?", "60 liter."]], yt: "rekenen 3F meten eenheden omrekenen" },
    { id: "verband", t: "Verbanden", w: "mei",
      u: ["Informatie uit tabellen, grafieken en diagrammen halen en interpreteren; verbanden en formules gebruiken; trends herkennen."],
      b: [["Lijngrafiek", "Verloop in de tijd."], ["Staafdiagram", "Hoeveelheden vergelijken."], ["Cirkeldiagram", "Verdeling van een geheel (percentages)."], ["Formule", "Rekenregel, bijv. kosten = 2,50 × aantal + 5."]],
      j: [], q: [["Welk diagram gebruik je voor de verdeling van een geheel?", "Cirkeldiagram."], ["Kosten = 2,50 × aantal + 5. Wat kost 8 stuks?", "€25."]], yt: "rekenen 3F grafieken tabellen verbanden" },
  ]},
  ]
};
