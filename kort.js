// Eén korte kernzin per vraag: het idee in één oogopslag.
const KORT = {
  // Voordracht
  "Voor wie is je voordracht bedoeld? Hoe heb je daar rekening mee gehouden?": "Noem je publiek + één ding dat je daarom anders deed.",
  "Hoe is je voordracht opgebouwd?": "Inleiding = aandacht, kern = inhoud, slot = onthouden. Zeg wat jij in elk deel deed.",
  "Is je voordracht een betoog of een beschouwing? Wat is het verschil?": "Betoog = overtuigen. Beschouwing = laten nadenken.",
  "Welke retorische middelen heb je gebruikt?": "Trucs om je publiek te raken. Noem er twee en zeg wat ze deden.",
  "Wat is je sterkste argument? Waarom?": "Sterk = het klopt, past bij je standpunt en heeft bewijs.",
  "Wat zou een tegenstander zeggen? Hoe weerleg je dat?": "Eerst 'dat klopt…', dan 'maar…' en waarom jij toch gelijk hebt.",
  "Welke bronnen heb je gebruikt? Zijn ze betrouwbaar?": "Betrouwbaar = deskundig, geen belang, spreekt zichzelf niet tegen.",
  "Wat is volgens jou de belangrijkste oorzaak van het probleem in je onderwerp?": "Kies één oorzaak en bewijs hem met één feit.",
  "Welke oplossing stel je voor, en wat zijn de nadelen daarvan?": "Oplossing → nadeel → waarom toch.",
  // Gedicht
  "Lees het gedicht voor. Waar gaat het over?": "Wat gebeurt er + welke stemming. Twee zinnen.",
  "Welk rijm zie je? Wat is het rijmschema?": "Geef elke eindklank een letter: aabb, abab of abba.",
  "Heeft het gedicht een vast metrum?": "Tik de klemtonen mee: vast patroon of vrij vers?",
  "Zie je een enjambement? Wat is het effect?": "Zin loopt door naar de volgende regel → nadruk op het woord daarna.",
  "Welke dichtsoort is dit?": "Tel de regels: 14 = sonnet, 4 = kwatrijn, 3 korte = haiku.",
  "Hoe zijn de strofen opgebouwd?": "Strofe = alinea van een gedicht. 4 regels = kwatrijn.",
  "Welke beeldspraak vind je? Leg uit.": "Met 'als' = vergelijking, zonder 'als' = metafoor.",
  "Welke stijlfiguren zie je?": "Bewuste trucs voor nadruk: herhaling, contrast, overdrijving.",
  "Waar zit de wending in het gedicht?": "Waar de toon omslaat; vaak bij 'maar' of na regel 8.",
  "Wat is volgens jou de boodschap van het gedicht? Waaraan zie je dat?": "Jouw uitleg + één regel als bewijs.",
  "Wat betekent de titel voor het gedicht?": "Past de titel bij de inhoud, of geeft hij een extra betekenis?",
  // Literatuurgeschiedenis
  "Wat kenmerkt de Tachtigers (rond 1880-1900)?": "Kunst om de kunst, eigen gevoel. Tegen brave, belerende poëzie.",
  "Wat is naturalisme? Noem een schrijver.": "De mens wordt bepaald door erfelijkheid en milieu. Couperus.",
  "Wie zijn de 'Grote Drie' van na de Tweede Wereldoorlog?": "Hermans, Reve, Mulisch: schrijven over oorlog en schuld.",
  "Wat waren de Vijftigers?": "Dichters rond 1950 die alles vrij maakten: klank en beeld.",
  "Wat is postmodernisme in literatuur?": "Geen vaste waarheid: spel met vorm, meerdere vertellers.",
  "Zet je 8 boeken in volgorde van verschijnen. Welke periode ligt het verst weg?": "Ken per boek: jaar + periode + één kenmerk.",
};
const KORT_BOEK = [
  [/^Vertel in 1 minuut waar '/, "Wie → waar → probleem → wat gebeurt → einde."],
  [/^Wat is het thema van '/, "Thema = waar het boek over gaat, in één woord (schuld, eenzaamheid)."],
  [/^Welke motieven komen in '/, "Motief = iets dat steeds terugkomt en het thema helpt."],
  [/^Wie vertelt het verhaal in '/, "Ik-verteller, hij/zij-verteller of alwetend + wat dat met de lezer doet."],
  [/^Hoe is de tijd in '/, "Op volgorde of met flashbacks? Hoe lang duurt het verhaal?"],
  [/^Waar speelt '/, "Plek + sfeer, en waarom juist daar."],
  [/^Beschrijf de hoofdpersoon van '/, "Karakter + verandert hij of zij?"],
  [/^Wat betekent de titel '/, "Letterlijke en figuurlijke betekenis."],
  [/^Welk genre is '/, "Soort boek: oorlogsroman, psychologische roman…"],
  [/^In welke periode van de literatuurgeschiedenis past '/, "Jaar → periode → één kenmerk dat je terugziet."],
  [/^Wat vond je van '/, "Mening + waarom + voorbeeld uit het boek."],
  [/^Vergelijk '/, "Eén punt: overeenkomst én verschil."],
];
function kortVoor(v) {
  if (KORT[v]) return KORT[v];
  const b = KORT_BOEK.find(([re]) => re.test(v));
  return b ? b[1] : "";
}
