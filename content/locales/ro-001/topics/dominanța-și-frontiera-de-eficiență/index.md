# Dominanța și frontiera de eficiență

O opțiune este **dominată** dacă altă opțiune costă mai puțin *și* oferă mai mult. **Frontiera de eficiență** este ceea ce rămâne după eliminarea opțiunilor dominate: setul de alegeri în care a obține mai mult cere să plătești mai mult.

## De ce contează

Înaintea oricărei dezbateri despre praguri sau bugete, evaluarea tehnologiilor medicale elimină mai întâi opțiunile pe care nimeni nu ar trebui să le aleagă vreodată. Reprezentarea fiecărei opțiuni pe un plan cost-efect și trasarea frontierei este un exercițiu de cinci minute care elimină în mod curent jumătate din lista scurtă. Comparațiile incrementale ([ICER](../raportul-incremental-cost-eficacitate/)) se calculează apoi doar *de-a lungul frontierei*, fiecare opțiune față de următoarea cea mai ieftină nedominată — niciodată față de „a nu face nimic” când există opțiuni intermediare mai bune.

## Matematica

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Procedură: sortați opțiunile după efect; eliminați-le pe cele strict dominate; calculați ICER pe perechi între vecini; eliminați orice opțiune al cărei ICER îl depășește pe cel al următoarei opțiuni mai eficiente (dominanță extinsă); repetați până când ICER-urile cresc monoton.

## Exemplu lucrat

Patru opțiuni pentru reducerea programărilor ratate (efect = programări recuperate/an):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

Apelurile telefonice sunt **strict dominate** de SMS + triaj AI (costă mai mult, recuperează mai puține). Frontiera: nimic → SMS → SMS + AI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

ICER-uri crescătoare → frontieră validă. La circa 160 £ economisite per programare spitalicească recuperată (vedeți [rata neprezentării](../rata-neprezentării/)), ambii pași ai frontierei merită; propunerea cu centrul de apeluri nu ar trebui să ajungă niciodată la comitet.

## Legătura cu ingineria software

Construiți același grafic pentru orice decizie privind instrumentele: cost pe an pe o axă, rezultatul măsurat (ore economisite, incidente evitate, lansări permise) pe cealaltă. Punctele aflate în sus și la stânga frontierei sunt eliminate înainte ca cineva să se certe pe buget. Aceasta transformă selecția furnizorului din dezbateri pe liste de funcții în „sunteți dominați; ședința s-a încheiat”. Dezvăluie și tiparul obișnuit din întreprinderi de a cumpăra cea mai scumpă opțiune pentru un câștig marginal — legitim doar dacă prețul incremental per unitate incrementală este unul pe care organizația l-ar plăti în cunoștință de cauză.

## Capcane

- **Compararea tuturor cu starea de bază** în loc de următoarea opțiune de pe frontieră — aceasta flatează opțiunile scumpe ascunzând cvasi-echivalentele mai ieftine.
- **Scoruri de efect pe o singură dimensiune** care ascund ceea ce contează; dacă două rezultate contează, fie le combinați într-un mod justificabil (vedeți [analiza cost-utilitate](../analiza-cost-utilitate/)), fie arătați două frontiere.
- **Uitarea incertitudinii**: opțiunile de lângă frontieră pot face schimb de locuri în [analiza de sensibilitate](../analiza-de-sensibilitate/).

## Surse

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
