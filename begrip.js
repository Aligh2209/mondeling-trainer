// Begrijpen in plaats van uit je hoofd leren:
// - UITLEG[vraag].waarom: het idee achter het antwoord
// - UITLEG[vraag].varianten: dezelfde vraag anders gesteld (zoals een examinator dat doet)
// - GIDSLINK: welk leergids-onderwerp bij een mondeling-onderdeel hoort

const UITLEG = {
  "Voor wie is je voordracht bedoeld? Hoe heb je daar rekening mee gehouden?": {
    waarom: "Elke tekst of voordracht is voor een bepaald publiek (de doelgroep). Een goede spreker past zijn woorden, voorbeelden en toon aan dat publiek aan: voor jongeren andere voorbeelden dan voor beleidsmakers. De examinator wil zien dat je bewust keuzes hebt gemaakt, niet zomaar iets hebt verteld. Dus: noem je publiek én noem minstens één keuze die je daardoor maakte.",
    varianten: ["Wie is je doelgroep?", "Aan wie heb je gedacht toen je deze voordracht maakte?", "Waarom heb je juist dit voorbeeld gekozen voor dit publiek?", "Zou je de voordracht anders houden voor volwassenen? Hoe?"] },
  "Hoe is je voordracht opgebouwd?": {
    waarom: "Elke goede tekst heeft drie delen, en elk deel heeft een functie. De inleiding zorgt dat mensen gaan luisteren en weten waarover het gaat. De kern geeft de inhoud: bij een betoog je argumenten, bij een beschouwing de verschillende kanten. Het slot zorgt dat mensen onthouden wat je wilde zeggen (conclusie of standpunt). Als je de functie van elk deel snapt, kun je elke vraag over opbouw beantwoorden: je beschrijft wat jij in elk deel deed en waarom.",
    varianten: ["Hoe ben je begonnen en waarom zo?", "Wat was de functie van je slot?", "Waarom heb je de argumenten in deze volgorde gezet?", "Hoe zorgde je dat het publiek je kon volgen?", "Wat stond er in de kern van je voordracht?"] },
  "Is je voordracht een betoog of een beschouwing? Wat is het verschil?": {
    waarom: "Het verschil zit in het doel. Een betoog wil overtuigen: één standpunt, met argumenten ervoor. Een beschouwing wil laten nadenken: meerdere kanten, de luisteraar oordeelt zelf. Herken je het doel, dan weet je ook welke tekstsoort het is. Vraag jezelf: wilde ik mensen ergens van overtuigen? Dan is het een betoog.",
    varianten: ["Wat was het doel van je voordracht?", "Wilde je het publiek overtuigen, of laten nadenken?", "Hoe zou je voordracht eruitzien als het een beschouwing was?", "Welke tekstsoort heb je gekozen en waarom?"] },
  "Welke retorische middelen heb je gebruikt?": {
    waarom: "Retorische middelen zijn trucs om je publiek te bereiken en te overtuigen: een retorische vraag, een voorbeeld, een citaat van een deskundige, herhaling, een persoonlijk verhaal, en ook oogcontact, gebaren en stem. De examinator wil weten welke je gebruikte én waarom: wat moest het bij het publiek doen? Bijvoorbeeld: een retorische vraag aan het begin om ze te laten meedenken.",
    varianten: ["Hoe heb je geprobeerd het publiek te overtuigen?", "Waarom begon je met een vraag?", "Wat deed je om de aandacht vast te houden?", "Welk middel werkte volgens jou het best, en waarom?"] },
  "Wat is je sterkste argument? Waarom?": {
    waarom: "Een argument is sterk als het relevant is (het ondersteunt echt je standpunt), aanvaardbaar (het klopt, liefst met een betrouwbare bron) en als het je publiek raakt. Zo beoordeel je argumenten ook op het leesexamen. Dus bij elk argument kun je de vraag beantwoorden: klopt het, past het bij mijn standpunt, en wat is het bewijs?",
    varianten: ["Welk argument overtuigt het meest, denk je?", "Als je maar één argument mocht noemen, welk zou het zijn?", "Waarom is dit argument sterker dan je andere argumenten?", "Hoe weet je dat je argument klopt?"] },
  "Wat zou een tegenstander zeggen? Hoe weerleg je dat?": {
    waarom: "Een sterk betoog laat zien dat je ook de andere kant kent. Weerleggen betekent: laten zien waarom het tegenargument niet klopt of minder zwaar weegt. Truc: eerst toegeven wat waar is ('Dat klopt…'), daarna laten zien waarom jouw punt toch belangrijker is ('maar…'). Dit is ook precies wat in je schrijfexamen moet: een tegenargument dat je weerlegt.",
    varianten: ["Wat is het belangrijkste argument tegen jouw standpunt?", "Wat zou je zeggen tegen iemand die het niet met je eens is?", "Heb je ook naar de andere kant gekeken?", "Is er iets waarin tegenstanders gelijk hebben?"] },
  "Welke bronnen heb je gebruikt? Zijn ze betrouwbaar?": {
    waarom: "Een bron is betrouwbaar als hij deskundig is, geen belang heeft bij de uitkomst en zichzelf niet tegenspreekt. Dat zijn dezelfde drie eisen als in de begrippenlijst van DUO voor het leesexamen. Officiële instanties (CBS, inspectie) zijn meestal betrouwbaarder dan een blog. Recent is beter dan oud.",
    varianten: ["Waar heb je je informatie vandaan?", "Hoe weet je dat die cijfers kloppen?", "Waarom vertrouw je deze bron?", "Heb je ook bronnen gezien die het ergens anders over zeggen?"] },
  "Wat is volgens jou de belangrijkste oorzaak van het probleem in je onderwerp?": {
    waarom: "Problemen hebben bijna altijd meerdere oorzaken. De examinator wil zien dat je die kent, er één als belangrijkste kunt kiezen en die keuze kunt onderbouwen met een feit. Denk in een keten: oorzaak → wat dat veroorzaakt → het probleem dat we zien.",
    varianten: ["Hoe is dit probleem ontstaan?", "Waarom zijn er wachtlijsten?", "Wat moet er eerst veranderen?", "Zijn er nog andere oorzaken?"] },
  "Welke oplossing stel je voor, en wat zijn de nadelen daarvan?": {
    waarom: "Een goede oplossing pakt de oorzaak aan, niet alleen het gevolg. Door zelf de nadelen te noemen laat je zien dat je eerlijk en kritisch nadenkt; daarna leg je uit waarom het toch de moeite waard is. Structuur: oplossing → hoe die de oorzaak aanpakt → nadeel → waarom toch.",
    varianten: ["Wat zou jij doen als je minister was?", "Hoe kan dit probleem worden opgelost?", "Wat kost jouw oplossing?", "Waarom is jouw oplossing beter dan die van anderen?"] },
};

// Mondeling-onderdeel → leergids-onderwerp (route #gids-<vak>-<id>, of #gids-<vak>)
const GIDSLINK = {
  "ned.voordracht": "gids-ned-voordr", "ned.poezie": "gids-ned-poezie", "ned.literatuur": "gids-ned-boeken",
  "eng.presentatie": "gids-eng-mondeling", "eng.casus": "gids-eng-mondeling", "eng.literatuur": "gids-eng-dossier",
  "ara.presentatie": "gids-ara-mondeling", "ara.casus": "gids-ara-mondeling", "ara.literatuur": "gids-ara-dossier",
  "ges.tv14": "gids-ges", "ges.brits": "gids-ges-b1", "ges.duits": "gids-ges-d1", "ges.rechtsstaat": "gids-ges-r1",
  "maw.casus": "gids-maw-mond", "maw.domein": "gids-maw-kern1",
  "mal.c1": "gids-mal-structuur", "mal.c2": "gids-mal-begins", "mal.rest": "gids-mal-pluri",
  "fil.casus": "gids-fil-ethiek", "fil.domeinen": "gids-fil-antro",
  "ak.casus": "gids-ak-kaart", "ak.overig": "gids-ak",
  "pws.presentatie": "gids-pws-poster", "pws.vragen": "gids-pws-beoord",
};

// Kies welke formulering je krijgt: soms de originele, soms een variant
function formulering(v) {
  const u = UITLEG[v] || (typeof boekUitleg === "function" ? boekUitleg(v) : null);
  if (!u || !u.varianten || Math.random() < 0.35) return v;
  return u.varianten[Math.floor(Math.random() * u.varianten.length)];
}
function waaromHTML(v) {
  const u = UITLEG[v] || (typeof boekUitleg === "function" ? boekUitleg(v) : null);
  if (!u) return "";
  return `<div class="waarom"><div class="modelkop">Waarom is dit het antwoord? (begrijpen, niet stampen)</div><p>${esc(u.waarom)}</p>
    ${u.varianten ? `<div class="modelkop" style="margin-top:8px">Dezelfde vraag kan ook zo gesteld worden</div><ul>${[v].concat(u.varianten).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
}
