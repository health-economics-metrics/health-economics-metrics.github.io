# Výsledky hlásené pacientmi (PROM, PREM, MCID)

PROM sú štandardizované nástroje, v ktorých pacienti sami uvádzajú svoj zdravotný stav (príznaky, funkčnosť, kvalitu života); PREM zachytávajú *skúsenosť* so starostlivosťou. **MCID** — minimálny klinicky významný rozdiel — je najmenšia zmena skóre, ktorú pacienti skutočne vnímajú ako prínos: latka, ktorú musí prekonať každé tvrdené zlepšenie.

## Prečo na tom záleží

PROM sú hlavnou menou účinnosti v digitálnom zdravotníctve: aplikácie zriedka pohnú úmrtnosťou, ale vierohodne dokážu pohnúť validovanými skóre príznakov. Nástrojov, na ktorých záleží, je málo a sú štandardizované — **PHQ-9** (depresia, 0–27; pásma závažnosti pri 5/10/15/20), **GAD-7** (úzkosť, 0–21; pásma pri 5/10/15), **EQ-5D** (úžitok pre [QALY](../rok-života-upravený-o-kvalitu/)) — a regulátori, orgány HTA aj platitelia ich prijímajú práve preto, že sú porovnateľné medzi produktmi a štúdiami. MCID je brána poctivosti: MCID pre PHQ-9 ≈ 5 bodov, pre GAD-7 ≈ 4, pre index EQ-5D bežne ~0,03–0,08 — štatisticky významná zmena PHQ-9 o 1,5 bodu na veľkej vzorke je *skutočná, ale klinicky bezvýznamná*, a posudzovateľ dôkazov to povie.

## Matematika

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Riešený príklad

Aplikácia na podporu pri depresii, RCT oproti čakacej listine, 12 týždňov:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Rámovanie cez respondérov a NNT prežije posúdenie tam, kde by priemerný rozdiel pod MCID bol odmietnutý.

## Súvislosť so softvérovým inžinierstvom

PROM sú problém zberu údajov, na ktorý je softvér mimoriadne vhodný: nástroje v aplikácii dosahujú miery vyplnenia a dlhodobú hustotu, aké papier nikdy nedosiahol, a z bežnej produktovej telemetrie robia dôkazy v kvalite HTA ([EQ-5D](../eq-5d/) je päť obrazoviek). Inžinierske pravidlá: validovaný nástroj použite *doslovne* (preformulovanie ho znehodnotí — platí aj licencovanie); merajte podľa protokolu, nie podľa pohodlia angažovanosti (meranie len aktívnych používateľov je skreslenie prežitím — pozri [udržanie](../udržanie-a-odchod-používateľov/)); a verziu údajov nástroja uzamknite ako každú schému — zmena formulácie uprostred štúdie je poškodenie údajov. PREM zodpovedajú nástrojom v štýle CSAT/NPS a platí rovnaké poučenie: kde je publikom platiteľ, štandardizované poráža po domácky vyrobené. Nástroj špecificky pre pracovnú produktivitu pozri vo [WPAI](../zníženie-pracovnej-produktivity-a-aktivity/).

## Úskalia

- **Štatistická významnosť pod MCID** prezentovaná ako klinický prínos — najčastejšie nafúknutie v odbore.
- **Regresia k priemeru**: používatelia sa zapisujú na vrchole príznakov; jednoramenné pred/po obrovsky nadhodnocuje — komparátory sú nevyhnutné.
- **Nakupovanie nástrojov**: spustiť PHQ-9, GAD-7 aj WHO-5 a potom vykázať ten, čo sa pohol — primárny zaregistrujte vopred.
- **Tlak v digitálnych prieskumoch**: postrkovanie používateľov k priaznivým odpovediam nástroj kazí (a posudzovatelia poznajú bázické miery).

## Zdroje

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
