# Nemški hitri postopek DiGA

DiGA (Digitale Gesundheitsanwendungen) je nemška zakonska pot „aplikacij na recept“ — prvi nacionalni sistem na svetu, v katerem zdravniki predpisujejo odobrene zdravstvene aplikacije, obvezno zavarovanje pa jih mora povrniti. Je vodilni živi poskus plačevanja digitalnih terapij v nacionalnem merilu.

## Zakaj je to pomembno

DiGA je na vprašanje, ki si ga postavlja vsako podjetje digitalnega zdravja — „kdo bo dejansko plačal?“ —, odgovorila z zakonom (DVG, 2019). Zasnova je izjemna:

- **Hitra odločitev**: BfArM (regulator) mora odločiti v 3 mesecih.
- **Začasna uvrstitev**: aplikacije so lahko uvrščene 12 mesecev, *medtem ko še ustvarjajo dokaze* — in med odločilno študijo služijo.
- **Rok za dokaze**: s primerjalno študijo — običajno randomizirano — dokazati „pozitiven učinek na oskrbo“ (medicinska korist ali za bolnika pomembna strukturna oziroma procesna izboljšava), sicer izbris. Približno polovica začasnih uvrstitev ne postane stalnih.
- **Cena**: ceno prvega leta proizvajalec določi prosto; nato se pogaja z zvezo zavarovalnic. Mediana začetnih 3-mesečnih cen je okoli 500 €; od 2026 prihajajo elementi cen po uspešnosti.

Preverba tržne resničnosti (raziskave do konca 2024): ~68 uvrščenih aplikacij, več kot 1 milijon receptov skupaj, ~81 % receptov aktiviranih, ~234 milijonov € skupne porabe zavarovalnic — resničen trg, a skromen glede na navdušenje, privrženost po aktivaciji pa ostaja šibka točka.

## Matematika

Komercialni model, ki ga izračuna vsak ustanovitelj DiGA:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Praktični primer

Aplikacija za obvladovanje depresije je začasno uvrščena po 450 € na četrtletje:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Začasno leto financira ustvarjanje dokazov — osrednja novost poti. Primerjajte s tradicionalnim zaporedjem (najprej dokazi, prihodki leta pozneje), ki strada prav izdelke, ki jih želi DiGA omogočiti.

## Povezava s programskim inženirstvom

Vzorec DiGA — **začasna uvedba z vnaprej zabeleženo metriko uspeha in samodejnim potekom** — je neposredno prenosljiv v upravljanje inženirskih orodij: orodje dajte produkcijskim uporabnikom za 12 mesecev, vnaprej zabeležite metriko (izmerjeni prihranjeni čas, manj incidentov), in naj samodejno poteče, če dokazi ne prispejo. Reši paradoks pilotov (orodja, ki za dokaz vrednosti potrebujejo obseg, obsega nikoli ne dobijo), ne da bi nepreverjeni tehnologiji podelil trajen položaj. Podatki o 81-odstotni aktivaciji in nizki privrženosti nosijo tudi produktni nauk: recept (ali ukaz vodstva) prinese namestitve; trajno rabo prinese le kakovost izdelka — glejte [privrženost in vztrajnost](../privrženost-in-vztrajnost/).

## Pasti

- **Obravnavanje uvrstitve kot ciljne črte** — recepti zahtevajo zaupanje predpisovalca; veliko uvrščenih DiGA ima zanemarljiv obseg.
- **Premajhna moč odločilne študije** zaradi varčevanja v letu s prihodki — lažni prihranek, ki pojasni velik del 50-odstotne stopnje neuspeha.
- **Prenos modela brez plačnika**: DiGA deluje, ker je povračilo zakonsko; kopija brez obveznega plačila je le pilotni program.

## Viri

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
