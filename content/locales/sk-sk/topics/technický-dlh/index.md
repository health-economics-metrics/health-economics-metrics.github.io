# Technický dlh

Technický dlh je implicitný budúci náklad účelových rozhodnutí z minulosti v kódovej základni: dlžná nápravná práca (**istina**) a trvalá brzda, ktorou pôsobí na dodávku (**úrok**). Metódy vyčíslenia ako SQALE z metafory robia ocenený záväzok.

## Prečo na tom záleží

Nevyčíslený technický dlh je nárek; vyčíslený je obchodný prípad. Odvetvové referencie (CAST Appmarq, 1 400 aplikácií / 550 mil. riadkov kódu): historicky ≈ **3,61 $ istiny technického dlhu na riadok kódu**, pričom typické kódové základne nesú pomer dlhu 15–20 % nákladov prestavby oproti bežne používanej latke zdravia ≤5 % (známka „A“ v SonarQube). Zdravotnícko-ekonomický rámec sedí presne: dlh je *chronický stav* — neliečený postupuje, jeho „úrok“ sa zložene prejavuje pomalšou dodávkou a vyššou chybovosťou a náprava súperí o kapacitu s vývojom funkcií presne tak, ako prevencia súperí s liečbou.

## Matematika

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

Istina vyjadruje záväzok; investičný argument tvorí **úrok**. Zaplatiť 500 tis. £ istiny, aby ste sa vyhli úroku 40 tis. £/rok, je zlý obchod; aby ste sa vyhli 400 tis. £/rok, je výborný.

## Riešený príklad

Integračná vrstva klinických záznamov so 400 tis. riadkami kódu: istina SQALE 3 800 hodín × 75 £ = **285 tis. £**; TDR ≈ 12 % (známka C). Nameraný úrok: tímy, ktoré sa dotýkajú tejto vrstvy, majú o 40 % dlhšie časy cyklu a 2× vyššiu mieru zlyhania zmien než základ celého parku. Vrstva pohltí 6 000 vývojárskych hodín/rok:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

Na zacielení horúcich miest záleží: úrok z dlhu sa sústreďuje tam, kde vrcholí frekvencia zmien × hustota dlhu — náprava zriedka dotýkaného dlhu nekúpi nič, ako liečba stavu, ktorý by nikdy nepostúpil ([ekonomika prevencie](../ekonomika-prevencie/)).

## Súvislosť so softvérovým inžinierstvom

Dovozy zo zdravotníckej ekonómie, ktoré argumenty o technickom dlhu povyšujú: vyjadrite park ako **inventár záťaže** (v štýle [DALY](../rok-života-upravený-o-postihnutie/) — kde sú stratené zdravé inžinierske roky?); splácanie zdôvodňujte matematikou postupu, poctivo (zvyčajne nákladovo efektívne, nie šetriace náklady); nápravu najhorších systémov vážte [deficitom závažnosti](../deficit-qaly-a-modifikátory-závažnosti/); a veľké návrhy nápravy predkladajte s analýzou kompenzácií, ktorá prežije pravidlá [odvrátených následných nákladov](../odvrátené-následné-náklady/) — vážené pravdepodobnosťou, diskontované, počítané raz.

## Úskalia

- **Vykazovanie iba istiny**: veľké strašidelné číslo bez odhadu úroku nič nezdôvodňuje.
- **Údaje o dlhu z nástrojov brané doslova**: SQALE počíta porušenia pravidiel; prehliada architektonický dlh (ten drahý) a počíta drobnosti.
- **Utópia nulového dlhu**: optimálna úroveň dlhu nie je nula — dlh je páka; otázkou je úroková sadzba.
- **„Prepis sa tomu všetkému vyhne“**: návrhy na prepis musia prejsť rovnakými pravidlami kompenzácií — kontrafaktuálne náklady, pravdepodobnosť, diskontovanie.

## Zdroje

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
