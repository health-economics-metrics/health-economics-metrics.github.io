# Donosnost naložbe v UI

Donosnost UI je merljiv donos v izkazu poslovnega izida, pripisljiv pobudam UI. Streznitveno merilo: raziskava MIT „GenAI Divide“ iz 2025 je ugotovila, da kljub 30–40 milijardam $ naložb podjetij v generativno UI **~95 % pilotov ni pokazalo merljivega donosa** — uspešnih 5 % pa je imelo prepoznavne skupne navade.

## Zakaj je to pomembno

Zdravstveni sistemi imajo za vzorec pilotov UI ime: **pilotitis** — pokopališče obetavnih aplikacij v NHS, ki so jih pilotirali večno in nikoli razširili. Ugotovitve MIT se lepo preslikajo na to, kar vrednotenje zdravstvenih tehnologij že ve: trditve o vrednosti potrebujejo vnaprej določene končne točke, pripisovanje potrebuje primerjalnike, „vsi imajo občutek, da pomaga“ pa ni postavka koristi. Uspešna manjšina v podatkih MIT je bila zbrana pri avtomatizaciji zalednih opravil s sledljivimi izhodiščnimi stroški, **kupljena orodja pa so uspela v ~67 % primerov, notranje gradnje pa v približno tretjini tega** — izhodišča, ki sodijo v vsako naložbeno utemeljitev UI (glejte [zgraditi ali kupiti](../zgraditi-ali-kupiti/)).

## Matematika

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## Praktični primer

Bolnišnična skupina uvede UI za dva primera rabe:

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

Razlika ni v kakovosti UI — temveč v tem, ali je korist imela **izhodišče, lastnika in proračunsko postavko** ([uresničevanje koristi](../uresničevanje-koristi/)).

## Povezava s programskim inženirstvom

Priročnik za naložbe v UI po vzoru HTA: **dokaze stopnjujte kot [razrede NICE ESF](../okvir-standardov-dokazov-nice/)** — dokazi ravni predstavitve za orodja z nizkimi zastavki, nadzorovani piloti pred porabo v vsej organizaciji, z vnaprej zabeleženimi vrati uvajanja (vzorec začasne uvrstitve z rokom po [DiGA](../nemški-hitri-postopek-diga/)); **preprečene stroške štejte tako, kot zdravstvena ekonomika šteje preprečeno povpraševanje** — resnični so le, ko se premakne določena proračunska postavka; in **sam pilot ovrednotite z [EVPI](../pričakovana-vrednost-popolne-informacije/)** — pilot, ki ne more spremeniti odločitve o uvedbi, je vreden 0 £. Za del o razvijalskih orodjih glejte [produktivnost razvijalcev z UI](../produktivnost-razvijalcev-z-ui/).

## Pasti

- **Razpršitev koristi**: vrednost, tanko razmazana po tisočih uporabnikov, je že po zasnovi nemerljiva; izbirajte primere rabe z zgoščenimi, sledljivimi izhodišči.
- **Štetje le licenc**: integracija, vrednotenje in preoblikovanje delovnih tokov običajno prevladujejo v pravem imenovalcu.
- **Kraja pripisovanja**: UI, uvedena ob preoblikovanju procesa, si pripiše celotno razliko.
- **Stopnjevanje potopljenega pilota**: podaljševanje neuspelih pilotov, ker bi ustavitev priznala neuspeh — datum konca mora biti dogovorjen vnaprej.

## Viri

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
