# Aktivácia a prijatie

Miera aktivácie je podiel registrácií, ktoré dosiahnu prvú zmysluplnú hodnotu (akciu „aha“ — prvé zapísané meranie, prvú dokončenú lekciu). Prijatie je populačná verzia: podiel *oprávnenej* populácie, ktorá si produkt vôbec osvojí. Spolu sú to vstupné brány lievika hodnoty: získanie → prijatie → aktivácia → [udržanie](../udržanie-a-odchod-používateľov/) → výsledok.

## Prečo na tom záleží

Neaktivovaní používatelia sú čistý náklad: výdavky na získanie, zriadenie, plocha podpory — a nulová klinická hodnota. Referencie kladú aktiváciu zdravotníckeho softvéru *pod* medziodvetvový priemer (≈24 % oproti ≈37 % aktivácie nových používateľov v jednej sade referencií SaaS; dokončenie úvodného kontrolného zoznamu ~20 %), čo odráža náročnejšie zaúčanie (identita, súhlas, klinická bezpečnosť). Prijatie nesie populačné stávky: v [rámci RE-AIM](../dosah-a-rovnosť/) dopad na verejné zdravie ≈ dosah × účinnosť — skvelá aplikácia, ktorú si osvojí 3 % oprávnenej populácie, pohne populačným ukazovateľom v rozsahu tých 3 %. Pri predpisovaných digitálnych terapeutikách je brána prijatia viditeľná v národných údajoch: **~81 % nemeckých predpisov DiGA sa aktivuje** — jedna z piatich predpísaných a zaplatených liečb sa nikdy nezačne (pozri [rýchlu dráhu DiGA](../nemecká-rýchla-dráha-diga/)).

## Matematika

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Riešený príklad

Zadávateľ ponúkne aplikáciu na prevenciu cukrovky 80 000 oprávneným obyvateľom:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## Súvislosť so softvérovým inžinierstvom

Aktivácia je inžiniersky najlepšie uchopiteľná etapa lievika: trenie pri overovaní identity, toky súhlasu, dizajn prázdnych stavov a čas do prvej hodnoty sú kód, nie politika (mediánový čas do hodnoty v zdravotníctve ≈ 1 deň 7 hodín v referenčných údajoch — každá jeho hodina je vystavenie odchodu). Prijatie je problém distribučných systémov: integrácia do odporúčacích trás (moment predpisu), pozvánky podporené všeobecným lekárom (prenos dôvery) a prístupnosť (jazyk, digitálne zručnosti — pozri [dosah a rovnosť](../dosah-a-rovnosť/)). Model hodnoty lievika vyššie generuje obchodný prípad pre oboje: vynásobte faktory, nájdite obmedzenie a opravu oceňte oproti populačnej hodnote, ktorú uvoľní.

## Úskalia

- **Aktivácia definovaná pohodlne** (overený e-mail) namiesto klinického významu (prvá terapeutická akcia) — nafukuje metriku a pretrháva reťazec hodnoty.
- **Hry s menovateľom prijatia**: „z tých, čo navštívili stránku“ oproti skutočne oprávnenej populácii — zadávateľov zaujíma tá druhá.
- **Efekty výberu**: ľahko aktivovateľní používatelia sú najmenej chorí a najmenej znevýhodnení; zlepšenia lievika môžu rozširovať medzery rovnosti pri zlepšujúcich sa priemeroch.

## Zdroje

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
