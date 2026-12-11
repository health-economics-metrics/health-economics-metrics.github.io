# Numărul necesar de tratat (NNT)

NNT este numărul de pacienți care trebuie să primească o intervenție pentru ca **un** pacient în plus să beneficieze, într-un interval de timp declarat. Transformă reducerile procentuale de risc — care induc în eroare — în unități de efort-pe-beneficiu pe care oricine le poate înțelege.

## De ce contează

„Reduce infarcturile cu 25%!” sună decisiv. Dacă riscul de bază este de 4% în 5 ani, reducerea absolută este de 1 punct procentual, deci **100 de oameni trebuie să ia medicamentul 5 ani pentru ca 1 să beneficieze** — și toți 100 suportă costurile și efectele adverse. NNT este antidotul la marketingul pe risc relativ, motiv pentru care medicina bazată pe dovezi începe cu el. Statine în prevenția primară: NNT ≈ 50–100 în 5 ani pentru fiecare infarct evitat. Oglinda lui, **NNH** (numărul necesar pentru a dăuna), numără câți sunt tratați pentru fiecare persoană vătămată.

## Matematica

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Precizați întotdeauna intervalul de timp și populația de bază — NNT nu are sens fără ambele.

## Exemplu lucrat

Un sistem de predicție a căderilor într-un spital semnalează pacienții cu risc ridicat pentru intervenție (senzori de pat, revizuire, supraveghere). Studiu: căderile cu leziuni scad de la 3,2% la 2,4% din internări.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Observați cum NNT păstrează afirmația onestă: „reduce căderile cu 25%” și „previne o cădere la 125 de pacienți tratați” sunt același rezultat, cu putere de convingere diferită.

## Legătura cu ingineria software

NNT este unitatea potrivită pentru orice filtru sau verificare care acționează asupra multor elemente ca să prindă puține: **„numărul de PR-uri care trebuie să treacă prin filtrul de revizuire AI pentru a prinde un defect destinat producției”.** Dacă filtrul revizuiește 400 de PR-uri pentru fiecare prindere reală (NNT = 400), cu 4 minute de atenție a dezvoltatorului pe fiecare, o prindere costă ~27 de ore-dezvoltator — comparați acum cu costul incidentului pe care îl previne. NNH corespunde fals pozitivelor: câte PR-uri pentru fiecare semnalare *falsă* și cât costă fiecare în atenție și încredere? Instrumentele de tip screening (lintere, scanere de securitate, detectare de anomalii) ar trebui livrate cu aritmetica NNT/NNH — vedeți [economia screeningului](../economia-screeningului/) pentru motivul pentru care prevalența scăzută face aceste cifre brutale. [Numărul necesar de screenuit](../numărul-necesar-de-screenuit/) este cifra analogă cu un nivel mai sus, pentru un întreg program screening-apoi-tratament, nu doar pentru un tratament.

## Capcane

- **Fără interval de timp**: „NNT = 50” nu înseamnă nimic; „NNT = 50 în 5 ani” este o afirmație.
- **Transplantarea riscului de bază**: NNT calculat într-o populație de studiu cu risc ridicat se prăbușește într-o populație de implementare cu risc scăzut.
- **Ignorarea NNH** — un filtru cu NNT 400 și NNH 3 este un generator de neplăceri, nu un sistem de siguranță.

## Surse

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
