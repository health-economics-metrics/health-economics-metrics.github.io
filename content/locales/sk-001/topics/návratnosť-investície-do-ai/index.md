# Návratnosť investície do AI

ROI z AI je merateľný výnos vo výsledovke pripísateľný iniciatívam s AI. Vytriezvujúca referencia: výskum MIT „GenAI Divide“ z roku 2025 zistil, že napriek 30–40 miliardám $ podnikových investícií do generatívnej AI **~95 % pilotov neukázalo žiadny merateľný výnos vo výsledovke** — a úspešných 5 % malo identifikovateľné spoločné návyky.

## Prečo na tom záleží

Zdravotné systémy majú pre vzor pilotov AI názov: **pilotitída** — cintorín NHS plný sľubných aplikácií, ktoré sa pilotujú navždy a nerozšíria nikdy. Zistenia MIT čisto sedia na to, čo hodnotenie zdravotníckych technológií už vie: hodnotové tvrdenia potrebujú vopred stanovené koncové ukazovatele, pripísanie potrebuje komparátory a „všetci cítia, že to pomáha“ nie je prínosový riadok. Úspešná menšina v údajoch MIT sa sústreďovala na automatizáciu back office so sledovateľnými nákladovými východiskami a **kúpené nástroje uspeli v ~67 % prípadov oproti zhruba tretine toho pri vlastnom vývoji** — východiská, ktoré patria do každého investičného prípadu AI (pozri [kúpiť či vyvinúť](../kúpiť-či-vyvinúť/)).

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

## Riešený príklad

Nemocničná skupina nasadí AI na dva prípady použitia:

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

Rozdiel nie je v kvalite AI — ale v tom, či prínos mal **východisko, vlastníka a rozpočtový riadok** ([realizácia prínosov](../realizácia-prínosov/)).

## Súvislosť so softvérovým inžinierstvom

Príručka investovania do AI v tvare HTA: **dôkazy odstupňujte ako [úrovne NICE ESF](../rámec-štandardov-dôkazov-nice/)** — dôkazy na úrovni dema pre nástroje s nízkymi stávkami, kontrolované piloty pred výdavkami v celej organizácii, s vopred zaregistrovanými bránami nasadenia (vzor [dočasného zaradenia s termínom z DiGA](../nemecká-rýchla-dráha-diga/)); **odvrátené náklady počítajte tak, ako zdravotnícka ekonómia počíta odvrátený dopyt** — skutočné sú len vtedy, keď sa pohne konkrétny rozpočtový riadok; a **samotný pilot oceňte cez [EVPI](../očakávaná-hodnota-dokonalej-informácie/)** — pilot, ktorý nemôže zmeniť rozhodnutie o nasadení, má hodnotu 0 £. Konkrétne k nástrojom pre vývojárov pozri [produktivitu vývojárov s AI](../produktivita-vývojárov-s-ai/).

## Úskalia

- **Rozptýlenie prínosu**: hodnota rozotretá natenko medzi tisíce používateľov je už z konštrukcie nemerateľná; vyberajte prípady použitia so sústredenými, sledovateľnými východiskami.
- **Kalkulácia len licencií**: skutočnému menovateľu zvyčajne dominujú integrácia, hodnotenie a prepracovanie pracovných postupov.
- **Krádež pripísania**: AI nasadená popri prepracovaní procesu si nárokuje celý rozdiel.
- **Eskalácia utopených pilotov**: predlžovanie neúspešných pilotov, lebo zastavenie znamená priznať zlyhanie — termín ukončenia musí byť dohodnutý vopred.

## Zdroje

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
