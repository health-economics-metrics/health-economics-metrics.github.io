# Ekonomika prevencie

Ekonomika zásahu skôr, než choroba vznikne alebo postúpi. Hlavné zistenie je protiintuitívne: **väčšina prevencie peniaze nešetrí** — nakupuje zdravie za dobrú cenu. Prelomová analýza Cohena, Neumanna a Weinsteina v NEJM zistila, že menej než 20 % preventívnych intervencií prináša čisté úspory; ostatné sú v najlepšom prípade nákladovo efektívne.

## Prečo na tom záleží

„Prevencia šetrí peniaze“ je najčastejšie opakované nepravdivé tvrdenie zdravotnej politiky a obchodné prípady postavené na ňom zdravotnícki ekonómovia rozoberajú na prach. Poctivá štruktúra: prevencia stojí peniaze teraz (skríning celých populácií, liečba rizikových faktorov u ľudí, ktorí by nikdy neochoreli) a zdravie vracia neskôr — zvyčajne pri *dobrej* cene za QALY, občas s úsporou, niekedy za hroznú cenu. Vedieť, v ktorom režime ste, je analýza. Rozlíšenie má aj obchodný význam: preventívny produkt predávaný ako „šetrí NHS peniaze“ si pýta audit, ktorým neprejde; predávaný ako „kupuje QALY za 4 000 £“ môže na tých istých faktoch vyhrať. Verziu vnútri trasy pozri v [skoršej intervencii](../skoršia-intervencia/). Pred kalkuláciou preventívneho programu odpovie na otázku veľkosti [populačný pripísateľný podiel](../populačný-pripísateľný-podiel/) — koľko z cielenej záťaže choroby by rizikový faktor, ktorý program rieši, mohol vierohodne odstrániť.

## Matematika

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Paradox prevencie: náklady na zásah sa násobia na celú populáciu; prínosy pripadajú len hŕstke z kontrafaktu.

## Riešený príklad

Aplikácia na zvládanie hypertenzie ponúkaná 100 000 rizikovým dospelým, 25 £/osoba/rok. Za 10 rokov zabráni 400 mozgovým príhodám (každá stojí 45 000 £ diskontovane a stratené 3 QALY).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

Ten istý program, obe pravdy: v hotovosti stráca 2,8 mil. £ a kupuje zdravie za desatinu prahu NICE. Financujte ho pre druhé číslo; nikdy nesľubujte prvé.

## Súvislosť so softvérovým inžinierstvom

Kvalita „shift-left“ je ekonomika prevencie vrátane výhrady. Revízie, testy a statická analýza ukladajú náklady *každej* zmene, aby zachytili problémy v tých niekoľkých, ktoré by postúpili k produkčným incidentom. Krivka nákladov chyby (10–100× po etapách) hrá rolu nákladov mozgovej príhody — a poctivý záver kopíruje zdravotníctvo: shift-left je zvyčajne nákladovo *efektívny*, nie automaticky *šetriaci* náklady, lebo väčšina nahlásených problémov by sa nikdy nestala incidentom (problém hŕstky z kontrafaktu). Spočítajte to: celkové náklady brány za obdobie oproti skutočne odvráteným incidentom × náklady incidentu — rovnaká štruktúra riešeného príkladu, s [NNT](../počet-potrebných-liečených/) ako jednotkou na záchyt.

## Úskalia

- **Tvrdenie o úsporách, keď dôkazy podporujú nákladovú efektívnosť** — definičná chyba obhajoby prevencie v oboch oblastiach.
- **Nediskontované budúce kompenzácie**: prínosy o 15 rokov v nominálnej hodnote.
- **Ignorovanie nákladov naddiagnostiky a nadliečby**: prevencia nachádza aj pseudochorobu — pozri [ekonomiku skríningu](../ekonomika-skríningu/).

## Zdroje

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
