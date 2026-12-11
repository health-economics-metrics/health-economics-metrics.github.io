# Jednotková ekonomika zdravotných aplikácií

Komerčná aritmetika spotrebiteľských zdravotných produktov: náklady na získanie zákazníka (CAC), celoživotná hodnota (LTV), priemerný príjem na používateľa (ARPU), cena za člena na mesiac (PMPM) a rozlíšenie medzi **ROI a VOI** (hodnota z investície) na trhu zamestnávateľov.

## Prečo na tom záleží

Zdravotné aplikácie čelia štrukturálnemu zovretiu: získavanie je drahé (regulované tvrdenia, bariéry dôvery, náklady na súlad) a udržanie je najhoršie zo všetkých softvérových vertikál (~90 % opustí do 30 dní — pozri [udržanie a odchod](../udržanie-a-odchod-používateľov/)). Štandardný test životaschopnosti — **LTV:CAC ≥ 3:1** — je preto v spotrebiteľskom zdraví kruto náročný, a tak odvetvie migruje k modelom B2B2C: zamestnávatelia, poisťovne a zdravotné systémy platiace PMPM za populácie, kde kupujúcim nie je odchádzajúci jednotlivec.

## Matematika

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## Riešený príklad

Aplikácia na spánok pre koncových zákazníkov: 6,99 £/mesiac, mesačný odchod 18 %, zmiešané CAC 38 £.

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## Súvislosť so softvérovým inžinierstvom

Inžinierske voľby určujú obe strany pomeru: **náklady na obsluhu** sú architektúra ([jednotková ekonomika cloudu](../jednotková-ekonomika-cloudu/) — marža PMPM žije a zomiera na nákladoch infraštruktúry na člena) a **LTV** je inžinierstvo udržania (každý bod odchodu je aritmetický príjem — matematika QALY v dokumente o [udržaní](../udržanie-a-odchod-používateľov/) má presné príjmové dvojča). Konkrétne pri zdravotných produktoch by panel jednotkovej ekonomiky mal popri LTV a CAC niesť tretí riadok: **zdravotná hodnota na získaného používateľa** (QALY vážené udržaním × prah) — pretože trhy platiteľov a v štýle DiGA podľa nej čoraz viac oceňujú a pretože produkt, ktorého komerčná a klinická jednotková ekonomika sa rozchádzajú (ziskový, ale zdravotne nečinný, alebo účinný, ale nefinancovateľný), potrebuje vedieť, ktorý problém má.

## Úskalia

- **LTV z odchodu skorých kohort**: odchod sa smerom nadol stabilizuje; ale pozor aj na skreslenie prežitím — prví osvojitelia sa udržia lepšie než rozšírené publikum. Použite údaje dozreté po kohortách.
- **CAC zmiešané naprieč kanálmi**: CAC z platených sociálnych sietí a z odporúčaní klinikov sa líšia 10-násobne s opačnými profilmi udržania — segmentujte, inak vás to zmätie.
- **PMPM bez stropov využitia**: extrémne angažovaní členovia dokážu obrátiť marže; modelujte rozdelenie, nie priemer.
- **VOI prezentované ako ROI** finančnému riaditeľovi — zlyhanie dôveryhodnosti, ktoré si odvetvie wellness pre zamestnávateľov desaťročie zarábalo.

## Zdroje

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
