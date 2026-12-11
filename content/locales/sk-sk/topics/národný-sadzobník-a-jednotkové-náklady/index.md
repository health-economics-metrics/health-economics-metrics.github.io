# Národný sadzobník a jednotkové náklady

NHS platí poskytovateľom za výkony podľa národného cenníka riadeného pravidlami — historicky National Tariff / platba podľa výsledkov, od 1. apríla 2023 nahradená **NHS Payment Scheme (NHSPS)**. Za cenami stojí národná infraštruktúra kalkulácie jednotkových nákladov: **National Cost Collection (NCC)** a kompendium **PSSRU Unit Costs of Health and Social Care**.

## Prečo na tom záleží

Toto sú menovatele každého dôveryhodného obchodného prípadu NHS. Keď tvrdenie hovorí „ambulantná návšteva má hodnotu 160 £“ alebo „hodina sestry Band 6 stojí 31 £“, tie čísla pochádzajú z tejto infraštruktúry — a používanie oficiálnych údajov namiesto vymyslených je to, čo robí nezávislé hodnotenia porovnateľnými a finančné tímy ochotnými spolupracovať. Pre dodávateľa sadzobník definuje aj stranu *príjmov*: činnosť, ktorú váš softvér umožní (ďalšie ambulancie, znovu obsadené lôžka), sa oceňuje cenami schémy.

## Matematika

```
Tariff price per unit of activity (HRG-coded spell, outpatient attendance)
  = national average unit cost (from NCC) × Market Forces Factor (local adjustment)
  under NHSPS: blended fixed + variable ("aligned payment and incentive") elements

NCC unit cost = trust-reported total cost of an activity type / activity volume
                (built on Patient-Level Information and Costing Systems, PLICS)

PSSRU compendium: ~80 standard unit costs (GP consultation, nurse-hour by band,
ED attendance…) — the default source in UK economic evaluations.
```

## Riešený príklad

Váš softvér uvoľní 1 hodinu/deň času sestry Band 6 v roku s 250 pracovnými dňami:

```
PSSRU-based Band 6 cost incl. overheads ≈ £31/hour (check current edition)
Capacity value = 250 × £31 = £7,750/nurse/year (non-cash-releasing)
```

Alebo sestra vybaví 2 kontrolné ambulantné termíny navyše/deň pri hodnote ~160 £ v schéme: 500 × 160 £ = **80 000 £/rok financovanej činnosti** — desaťnásobný rozdiel tvrdenej hodnoty podľa presunu času, všetko z oficiálnych jednotkových nákladov. Obe tvrdenia sú auditovateľné, lebo menovatele sú zverejnené; a o to celé ide.

## Súvislosť so softvérovým inžinierstvom

Ide o vzor **vnútorného cenníka**. Britská zdravotnícka ekonómia funguje, pretože každé hodnotenie používa tie isté zverejnené jednotkové náklady; inžinierskym organizáciám väčšinou chýbajú, takže si každý obchodný prípad vymýšľa vlastné náklady na hodinu inžiniera, incident, nasadenie. Platformový tím môže zverejniť presne takú knihu — zaťažené náklady na hodinu inžiniera podľa úrovne, na incident podľa závažnosti, na minútu buildu — a požadovať jej použitie vo všetkých návrhoch. Systémy preúčtovania a vykazovania nákladov opakujú aj známe zlyhania sadzobníka: ocenenie priemernými nákladmi motivuje k hre s objemom, pevné platby k nedostatočnému poskytovaniu. Vývoj NHSPS od čistej platby za výkony k zmiešanému modelu fixná + variabilná časť je dvadsať rokov poučení o dizajne motivácií pre ceny vnútorných platforiem.

## Úskalia

- **Zastarané údaje**: ceny NCC, PSSRU a NHSPS sa aktualizujú ročne — datujte každé číslo.
- **Cena zo sadzobníka ≠ náklady**: ceny sú národné priemery s úpravami; vaše miestne hraničné náklady sa líšia (pozri [hraničné a priemerné náklady](../hraničné-a-priemerné-náklady/)).
- **Oceňovanie kapacity sadzobníkom bez mechanizmu**, ktorý by dodatočnú činnosť naozaj zrealizoval a zaplatil.

## Zdroje

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
