// Visuele antwoordopbouw per vraagsoort + voorbeeldantwoorden.
// Voorbeeldantwoorden bevatten geen verzonnen cijfers: waar een feit nodig is staat [uit je bron].

const ANTWOORDMODELLEN = [
  { soort: "Vergelijken", test: /verschil|vergelijk|tegenover|overeenkomst/i, kleur: "#2f5fb3",
    stappen: [["Kant A", "Wat is het eerste begrip / de eerste visie?"], ["Kant B", "Wat is het tweede?"], ["Het verschil", "Zeg in één zin waar het verschil zit."], ["Voorbeeld", "Maak het concreet met een voorbeeld."]] },
  { soort: "Standpunt geven", test: /vind je|jouw standpunt|jouw mening|eens|oplossing|wat zou|zou je|sterkste argument|tegenstander/i, kleur: "#0f7a63",
    stappen: [["Standpunt", "Zeg direct wat je vindt."], ["Reden", "Waarom? Je belangrijkste argument."], ["Feit of voorbeeld", "Onderbouw met iets uit je bron of de praktijk."], ["Conclusie", "Herhaal je standpunt in één zin."]] },
  { soort: "Oorzaak en gevolg", test: /waarom|waardoor|hoe kwam|oorzaak|ontstond|leidde/i, kleur: "#9b3d2e",
    stappen: [["Oorzaak", "Wat was de oorzaak (of oorzaken)?"], ["Hoe werkte het", "Leg uit hoe de oorzaak tot het gevolg leidde."], ["Gevolg", "Wat was het resultaat?"], ["Voorbeeld / jaartal", "Bewijs het met een voorbeeld of jaartal."]] },
  { soort: "Begrip uitleggen", test: /^(wat is|wat zijn|wat betekent|wat bedoel|leg .*uit|geef de omschrijving)/i, kleur: "#6b4bb3",
    stappen: [["Definitie", "De officiële omschrijving (zo letterlijk mogelijk)."], ["Eigen woorden", "Zeg het nog een keer simpel."], ["Voorbeeld", "Een voorbeeld uit het nieuws of je eigen leven."], ["Verband", "Hoe hangt het samen met het onderwerp of de vraag?"]] },
  { soort: "Opsommen", test: /^(noem|welke|op welke|hoe is .*opgebouwd)/i, kleur: "#a86a00",
    stappen: [["Hoeveel?", "Zeg eerst hoeveel het er zijn: 'Er zijn er vier.'"], ["Noem ze", "Noem ze in een vaste volgorde."], ["Kort uitleggen", "Bij elk één zin uitleg."], ["Voorbeeld", "Geef bij minstens één een voorbeeld."]] },
];
const STANDAARDMODEL = { soort: "Uitleggen", kleur: "#2b7a8c",
  stappen: [["Kern", "Beantwoord de vraag direct in één zin."], ["Uitleg", "Leg uit waarom of hoe."], ["Voorbeeld", "Maak het concreet."], ["Afronding", "Rond af met een korte conclusie."]] };
function antwoordModel(vraag) {
  return ANTWOORDMODELLEN.find((m) => m.test.test(vraag)) || STANDAARDMODEL;
}
function antwoordModelHTML(vraag) {
  const m = antwoordModel(vraag);
  return `<div class="model" style="--mk:${m.kleur}">
    <div class="modelkop">Zo bouw je je antwoord op · <b>${m.soort}</b></div>
    <div class="stappen">${m.stappen.map(([t, u], i) => `<div class="stap"><span class="nr">${i + 1}</span><b>${t}</b><span>${u}</span></div>`).join('<span class="pijl" aria-hidden="true">→</span>')}</div>
  </div>`;
}

// Uitleg onder een vraag: kort zichtbaar, de rest inklapbaar
function hintHTML(v, h) {
  const k = typeof kortVoor === "function" ? kortVoor(v) : "";
  const u = typeof UITLEG !== "undefined" ? (UITLEG[v] || (typeof boekUitleg === "function" ? boekUitleg(v) : null)) : null;
  const vb = VOORBEELD[v];
  const arb = typeof arHTML === "function" ? arHTML(v) : "";
  const meer = [];
  if (u && u.waarom) meer.push(`<details class="meer"><summary>Snap je het nog niet? Meer uitleg</summary><p>${esc(u.waarom)}</p></details>`);
  if (!isAr(v)) meer.push(`<details class="meer"><summary>Zo bouw je je antwoord op</summary>${antwoordModelHTML(v)}</details>`);
  if (vb && !arb) meer.push(`<details class="meer"><summary>Voorbeeldantwoord</summary><p>${esc(vb)}</p></details>`);
  if (u && u.varianten) meer.push(`<details class="meer"><summary>Dezelfde vraag anders gesteld</summary><ul>${[v].concat(u.varianten).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`);
  return `${arb || (k ? `<div class="kort"><b>Kort:</b> ${esc(k)}</div>` : "")}
    <div class="punten"><span${dirAttr(h)}>${esc(h)}</span></div>
    ${meer.join("")}`;
}

// Voorbeeldantwoorden (sleutel = vraagtekst)
const VOORBEELD = {
  "Voor wie is je voordracht bedoeld? Hoe heb je daar rekening mee gehouden?":
    "\"Mijn voordracht is bedoeld voor jongeren en ouders die niet weten hoe de jeugdzorg werkt. Daarom heb ik moeilijke woorden uitgelegd, zoals 'wachtlijst' en 'jeugdhulp', en ben ik begonnen met een herkenbaar voorbeeld van een gezin dat hulp zoekt. Zo houd ik het concreet voor mijn publiek.\"",
  "Hoe is je voordracht opgebouwd?":
    "\"Ik begin met een inleiding: een vraag aan het publiek en mijn onderwerp. In de kern bespreek ik eerst het probleem, daarna de oorzaken en daarna mogelijke oplossingen. In het slot vat ik samen en geef ik mijn standpunt. Ik gebruik signaalwoorden als 'ten eerste' en 'kortom' zodat je de opbouw kunt volgen.\"",
  "Is je voordracht een betoog of een beschouwing? Wat is het verschil?":
    "\"Mijn voordracht is een betoog, omdat ik jullie wil overtuigen dat er meer geld en mensen naar de jeugdzorg moeten. Bij een beschouwing laat je verschillende kanten zien zonder de luisteraar te willen overtuigen; bij een betoog verdedig je één standpunt met argumenten.\"",
  "Welke retorische middelen heb je gebruikt?":
    "\"Ik begon met een retorische vraag: 'Wat zou jij doen als je kind maanden op hulp moet wachten?' Daarnaast gebruikte ik een voorbeeld uit het nieuws, een citaat van een deskundige en herhaling van mijn kernzin. Ook let ik op oogcontact en pauzes.\"",
  "Wat is je sterkste argument? Waarom?":
    "\"Mijn sterkste argument is dat te lang wachten op hulp de problemen van een kind groter maakt. Dat is sterk omdat het over de gevolgen voor kinderen zelf gaat en omdat de inspecties in 2025 vaststelden dat ongeveer 1.500 kwetsbare jongeren te lang wachten op een jeugdbeschermer of hulp. Het raakt iedereen, ook mensen die zelf geen ervaring met jeugdzorg hebben.\"",
  "Wat zou een tegenstander zeggen? Hoe weerleg je dat?":
    "\"Een tegenstander zou zeggen: 'Er gaat al veel geld naar de jeugdzorg.' Dat klopt: het kabinet geeft gemeenten vanaf 2026 zelfs 414 miljoen euro per jaar extra. Maar gemeenten hadden in 2023 en 2024 samen al een tekort van bijna 1,5 miljard, en de wachtlijst voor een vaste jeugdbeschermer liep in 2025 nog op van 1.358 naar 1.499 kinderen. Geld alleen lost het dus niet op; er zijn ook genoeg mensen nodig.\"",
  "Welke bronnen heb je gebruikt? Zijn ze betrouwbaar?":
    "\"Ik heb cijfers van het CBS gebruikt, het rapport van de Inspectie Gezondheidszorg en Jeugd en de Inspectie Justitie en Veiligheid uit februari 2025, en een Kamerbrief van december 2025. Ik vind ze betrouwbaar omdat ze deskundig zijn, recent zijn en geen belang hebben bij één bepaalde uitkomst. Een blog van één ouder heb ik alleen als voorbeeld gebruikt, niet als bewijs.\"",
  "Wat is volgens jou de belangrijkste oorzaak van het probleem in je onderwerp?":
    "\"Volgens mij is de belangrijkste oorzaak het tekort aan jeugdzorgmedewerkers. Daardoor ontstaan wachtlijsten, en hoe langer een kind wacht, hoe zwaarder de hulp later moet zijn. Dat blijkt ook uit de inspecties: bij twee instellingen die het konden meten, begon de hulp gemiddeld pas na zes maanden. En 84% van de gemeenten noemt de hoge werkdruk een belangrijk probleem. Andere oorzaken, zoals veel regels, maken het erger, maar het personeelstekort is de kern.\"",
  "Welke oplossing stel je voor, en wat zijn de nadelen daarvan?":
    "\"Ik stel voor om het werk in de jeugdzorg aantrekkelijker te maken, met betere salarissen en minder papierwerk, zodat er meer mensen gaan werken. Een nadeel is dat het geld kost en dat het tijd duurt voordat nieuwe mensen opgeleid zijn. Toch vind ik het de moeite waard, want snelle hulp voorkomt duurdere problemen later.\"",
};
