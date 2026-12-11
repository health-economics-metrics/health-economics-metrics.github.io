# Rentabilitatea investiției în AI

ROI în AI este randamentul P&amp;L măsurabil atribuibil inițiativelor AI. Reperul care trezește la realitate: cercetarea MIT din 2025 „GenAI Divide” a constatat că, în ciuda investițiilor de întreprindere de 30–40 de miliarde $ în GenAI, **~95% dintre piloturi nu au arătat vreun randament P&amp;L măsurabil** — iar cele 5% reușite aveau obiceiuri comune identificabile.

## De ce contează

Sistemele de sănătate au un nume pentru tiparul piloturilor AI: **pilotită** — cimitirul NHS al aplicațiilor promițătoare pilotate la nesfârșit și niciodată scalate. Constatările MIT se suprapun curat pe ceea ce evaluarea tehnologiilor medicale știe deja: afirmațiile de valoare au nevoie de obiective stabilite în prealabil, atribuirea are nevoie de comparatori, iar „toată lumea simte că ajută” nu este o linie de beneficiu. Minoritatea reușită din datele MIT s-a concentrat în automatizarea de back-office cu baze de cost urmăribile, iar **instrumentele achiziționate au reușit în ~67% din cazuri, față de aproximativ o treime din această rată pentru construcțiile interne** — informații anterioare care au locul în orice argument de investiție AI (vedeți [construiește vs cumpără](../construiește-vs-cumpără/)).

## Matematica

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## Exemplu lucrat

Un grup spitalicesc implementează AI pentru două cazuri de utilizare:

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

Diferența nu este calitatea AI — este dacă beneficiul avea **o bază de referință, un proprietar și o linie de buget** ([realizarea beneficiilor](../realizarea-beneficiilor/)).

## Legătura cu ingineria software

Manualul în formă HTA pentru investiția AI: **etapizați dovezile ca [nivelurile ESF NICE](../cadrul-nice-de-standarde-de-dovezi/)** — dovezi la nivel de demonstrație pentru instrumente cu miză mică, piloturi controlate înainte de cheltuieli la nivel de organizație, cu porți de lansare preînregistrate (tiparul [DiGA](../calea-rapidă-diga-din-germania/) de listare provizorie cu termen); **numărați costul evitat așa cum economia sănătății numără cererea evitată** — real doar când se mișcă o linie de buget anume; și **evaluați pilotul însuși cu [EVPI](../valoarea-așteptată-a-informației-perfecte/)** — un pilot care nu poate schimba decizia de lansare valorează 0 £. Pentru felia instrumentelor de dezvoltare, vedeți [productivitatea dezvoltatorilor cu AI](../productivitatea-dezvoltatorilor-cu-ai/).

## Capcane

- **Difuzia beneficiului**: valoarea răspândită subțire la mii de utilizatori este nemăsurabilă prin construcție; alegeți cazuri de utilizare cu baze concentrate și urmăribile.
- **Costuri doar de licență**: integrarea, evaluarea și redesignul fluxurilor domină de obicei numitorul real.
- **Furtul atribuirii**: AI implementat odată cu redesignul proceselor revendică întreaga diferență.
- **Escaladare din costul scufundat al pilotului**: prelungirea piloturilor eșuate pentru că oprirea ar admite eșecul — data de expirare trebuie convenită dinainte.

## Surse

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
