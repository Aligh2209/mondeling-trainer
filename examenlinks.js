// Echte oude centrale examens (examenblad.nl), alleen documenten die bestaan. Gegenereerd uit de lokale download.
const EXAMLINKS = {
 "ned": {
  "2026 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1001-a-26-2-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1001-a-26-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1001-a-26-2-b"
  },
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1001-a-26-1-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1001-a-26-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1001-a-26-1-b"
  },
  "2025 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1001-a-25-2-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1001-a-25-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1001-a-25-2-b"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1001-a-25-1-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1001-a-25-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1001-a-25-1-b"
  },
  "2024 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1001-a-24-2-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1001-a-24-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1001-a-24-2-b"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1001-a-24-1-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1001-a-24-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1001-a-24-1-b"
  }
 },
 "eng": {
  "2026 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1002-a-26-2-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1002-a-26-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1002-a-26-2-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1002-a-26-2-a"
  },
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1002-a-26-1-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1002-a-26-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1002-a-26-1-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1002-a-26-1-a"
  },
  "2025 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1002-a-25-2-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1002-a-25-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1002-a-25-2-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1002-a-25-2-a"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1002-a-25-1-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1002-a-25-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1002-a-25-1-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1002-a-25-1-a"
  },
  "2024 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1002-a-24-2-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1002-a-24-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1002-a-24-2-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1002-a-24-2-a"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1002-a-24-1-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1002-a-24-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1002-a-24-1-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1002-a-24-1-a"
  }
 },
 "ara": {
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1009-a-26-1-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1009-a-26-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1009-a-26-1-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1009-a-26-1-a"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1009-a-25-1-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1009-a-25-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1009-a-25-1-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1009-a-25-1-a"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1009-a-24-1-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1009-a-24-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1009-a-24-1-b",
   "uitwerkbijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1009-a-24-1-a"
  }
 },
 "ges": {
  "2026 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1021-a-26-2-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1021-a-26-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1021-a-26-2-b"
  },
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1021-a-26-1-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1021-a-26-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1021-a-26-1-b"
  },
  "2025 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1021-a-25-2-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1021-a-25-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1021-a-25-2-b"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1021-a-25-1-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1021-a-25-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1021-a-25-1-b"
  },
  "2024 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1021-a-24-2-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1021-a-24-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1021-a-24-2-b"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1021-a-24-1-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1021-a-24-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1021-a-24-1-b"
  }
 },
 "maw": {
  "2026 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1034-a-26-2-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1034-a-26-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-1034-a-26-2-b"
  },
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1034-a-26-1-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1034-a-26-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-1034-a-26-1-b"
  },
  "2025 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1034-a-25-2-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1034-a-25-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-1034-a-25-2-b"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1034-a-25-1-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1034-a-25-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-1034-a-25-1-b"
  },
  "2024 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1034-a-24-2-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1034-a-24-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-1034-a-24-2-b"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1034-a-24-1-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1034-a-24-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-1034-a-24-1-b"
  }
 },
 "fil": {
  "2026 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-0311-a-26-2-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-0311-a-26-2-o"
  },
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-0311-a-26-1-c",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-0311-a-26-1-o"
  },
  "2025 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-0311-a-25-2-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-0311-a-25-2-o"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-0311-a-25-1-c",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-0311-a-25-1-o"
  },
  "2024 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-0311-a-24-2-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-0311-a-24-2-o"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-0311-a-24-1-c",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-0311-a-24-1-o"
  }
 },
 "ak": {
  "2026 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-0131-a-26-2-c",
   "kaart": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-0131-a-26-2-k",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-0131-a-26-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-2/ha-0131-a-26-2-b"
  },
  "2026 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-0131-a-26-1-c",
   "kaart": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-0131-a-26-1-k",
   "opgaven": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-0131-a-26-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2026/havo/documenten/cse-1/ha-0131-a-26-1-b"
  },
  "2025 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-0131-a-25-2-c",
   "kaart": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-0131-a-25-2-k",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-0131-a-25-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-2/ha-0131-a-25-2-b"
  },
  "2025 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-0131-a-25-1-c",
   "kaart": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-0131-a-25-1-k",
   "opgaven": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-0131-a-25-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2025/havo/documenten/cse-1/ha-0131-a-25-1-b"
  },
  "2024 tijdvak 2": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-0131-a-24-2-c",
   "kaart": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-0131-a-24-2-k",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-0131-a-24-2-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-2/ha-0131-a-24-2-b"
  },
  "2024 tijdvak 1": {
   "correctievoorschrift": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-0131-a-24-1-c",
   "kaart": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-0131-a-24-1-k",
   "opgaven": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-0131-a-24-1-o",
   "tekstboekje-bijlage": "https://www.examenblad.nl/2024/havo/documenten/cse-1/ha-0131-a-24-1-b"
  }
 }
};

// Echte oude DUO-examens (college-examens schriftelijk), van de DUO-oefenpagina
const D = "https://duo.nl/images/";
const DUOLINKS = {
  "mal": { "2026": { opgaven: D + "maatschappijleer-havo-opgave-tv-1-2026.pdf", "tekstboekje-bijlage": D + "maatschappijleer-havo-bijlage-tv-1-2026.pdf", antwoordblad: D + "maatschappijleer-havo-antwoordblad-tv-1-2026.pdf", correctievoorschrift: D + "maatschappijleer-havo-correctievoorschrift-tv-1-2026.pdf" },
           "2025": { opgaven: D + "maatschappijleer-havo-opgave-2025.pdf", "tekstboekje-bijlage": D + "maatschappijleer-havo-bijlage-2025.pdf", correctievoorschrift: D + "maatschappijleer-havo-correctievoorschrift-2025.pdf" },
           "2024": { opgaven: D + "maatschappijleer-opgave-havo-2024.pdf", "tekstboekje-bijlage": D + "maatschappijleer-bijlage-havo-2024.pdf", correctievoorschrift: D + "maatschappijleer-correctievoorschrift-havo-2024.pdf" },
           "2023": { opgaven: D + "maatschappijleer-opgave-havo-2023.pdf", "tekstboekje-bijlage": D + "maatschappijleer-bijlage-havo-2023.pdf", correctievoorschrift: D + "maatschappijleer-correctievoorschrift-havo-2023.pdf" } },
  "ned-s": { "2026": { opgaven: D + "nederlands-havo-2026.pdf" }, "2025": { opgaven: D + "nederlands-havo-2025.pdf" }, "2024": { opgaven: D + "nederlands-havo-2024.pdf" }, "2023": { opgaven: D + "nederlands-havo-2023.pdf" } },
  "eng-s": { "2026": { opgaven: D + "engels-havo-2026.pdf" }, "2025": { opgaven: D + "engels-havo-2025.pdf" }, "2024": { opgaven: D + "engels-havo-2024.pdf" }, "2023": { opgaven: D + "engels-havo-2023.pdf" }, "nakijkregels B1": { correctievoorschrift: D + "correctievoorschrift-2027-b1-schrijfvaardigheid.pdf" } },
  "ara-s": { "2026": { opgaven: D + "arabisch-havo-2026.pdf" }, "2025": { opgaven: D + "arabisch-havo-2025.pdf" }, "2024": { opgaven: D + "arabisch-opgave-havo-2024.pdf" }, "2023": { opgaven: D + "arabisch-havo-2023.pdf" }, "nakijkregels A2+": { correctievoorschrift: D + "correctievoorschrift-2027-a2%2B-schrijfvaardigheid.pdf" } },
  "rek": { "oefenexamen 3F": { opgaven: D + "rekenen-3f-deel-1.pdf", "deel 2": D + "rekenen-3f-deel-2.pdf", correctievoorschrift: D + "rekenen-3f-correctievoorschrift.pdf" } },
};
