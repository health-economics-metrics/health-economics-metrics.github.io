# Datoria tehnică

Datoria tehnică este costul viitor implicit al deciziilor oportune din trecut dintr-o bază de cod: munca de remediere datorată (**principal**) și frâna continuă pe care o exercită asupra livrării (**dobânda**). Metodele de cuantificare precum SQALE o transformă din metaforă într-o datorie cu cost.

## De ce contează

Necuantificată, datoria tehnică este o văicăreală; cuantificată, este un studiu de caz. Repere din industrie (CAST Appmarq, 1.400 de aplicații / 550 mil. LOC): istoric ≈ **3,61 $ de principal al datoriei tehnice per linie de cod**, bazele de cod tipice având un raport de datorie de 15–20% din costul de reconstrucție, față de un prag de sănătate folosit frecvent de ≤5% (nota „A” din SonarQube). Încadrarea din economia sănătății se potrivește exact: datoria este o *afecțiune cronică* — netratată, progresează, „dobânda” ei se compune ca livrare mai lentă și rate mai mari de defecte, iar remedierea concurează pentru capacitate cu munca la funcționalități exact cum prevenția concurează cu tratamentul.

## Matematica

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

Principalul declară datoria; **dobânda** face argumentul investiției. A plăti 500 mii £ de principal pentru a evita 40 mii £/an dobândă este o afacere proastă; pentru a evita 400 mii £/an, excelentă.

## Exemplu lucrat

Un strat de integrare de dosare clinice de 400 mii LOC: principal SQALE 3.800 de ore × 75 £ = **285 mii £**; TDR ≈ 12% (nota C). Dobândă măsurată: echipele care ating acest strat au timpi de ciclu cu 40% mai lungi și rate de eșec al modificărilor de 2× față de media parcului. Stratul absoarbe 6.000 de ore-dezvoltator/an:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

Țintirea punctelor fierbinți contează: dobânda datoriei se concentrează acolo unde frecvența modificărilor × densitatea datoriei atinge vârful — remedierea datoriei rar atinse nu cumpără nimic, ca tratarea unei afecțiuni care nu ar progresa niciodată ([economia prevenției](../economia-prevenției/)).

## Legătura cu ingineria software

Importurile din economia sănătății care îmbunătățesc argumentele despre datoria tehnică: exprimați parcul ca un **inventar al poverii** (în stil [DALY](../anul-de-viață-ajustat-cu-dizabilitatea/) — unde sunt anii de inginerie sănătoasă pierduți?); justificați plata prin matematica progresiei, onest (de obicei cost-eficientă, nu economisitoare de costuri); ponderați remedierea celor mai slabe sisteme cu [deficitul de severitate](../deficitul-de-qaly-și-modificatorii-de-severitate/); și depuneți propunerile mari de remediere cu o analiză de compensare care rezistă regulilor [costurilor evitate în aval](../costurile-evitate-în-aval/) — ponderată cu probabilitatea, actualizată, numărată o singură dată.

## Capcane

- **Raportare doar a principalului**: un număr mare și înfricoșător fără estimare de dobândă nu justifică nimic.
- **Cifrele de datorie generate de unelte luate literal**: SQALE numără încălcări de reguli; ratează datoria arhitecturală (cea scumpă) și numără fleacuri.
- **Utopia datoriei zero**: nivelul optim de datorie nu este zero — datoria este pârghie; întrebarea este rata dobânzii.
- **„Rescrierea evită totul”**: propunerile de rescriere trebuie să treacă aceleași reguli de compensare — cost contrafactual, probabilitate, actualizare.

## Surse

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
