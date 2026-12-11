# Anul de viață ajustat cu calitatea (QALY)

Un QALY este un an de viață trăit în sănătate perfectă. Combină *cât timp* trăiesc oamenii cu *cât de bine* trăiesc, astfel încât un an în sănătate precară contează mai puțin de un QALY — făcând comparabile pe o singură scară intervenții de sănătate complet diferite.

## De ce contează

QALY este moneda comună a evaluării tehnologiilor medicale. NICE (Anglia) evaluează câștigurile de sănătate la **20.000–30.000 £ per QALY**: o intervenție care cumpără QALY mai ieftin decât acest prag este în mod normal recomandată; una care îi cumpără mai scump este în mod normal respinsă. Acest singur număr este modul în care un serviciu național de sănătate compară pe aceeași axă un medicament oncologic, o proteză de șold și o aplicație de triaj. Dacă software-ul vostru poate revendica credibil QALY — prin prevenirea deteriorării, accelerarea tratamentului sau îmbunătățirea siguranței —, puteți atribui un preț valorii sale pentru sănătate în aceeași monedă ca medicina însăși.

## Matematica

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Ponderile de utilitate provin din instrumente validate, cel mai frecvent [EQ-5D](../eq-5d/). *Câștigul* QALY al unei intervenții este diferența dintre fluxurile QALY cu și fără ea, [actualizate](../actualizarea-și-preferința-temporală/) cu 3,5%/an în cazul de referință NICE.

## Exemplu lucrat

Un pacient așteaptă tratament cardiac într-o stare cu utilitate 0,6. Tratamentul îl readuce la utilitatea 0,85.

- **Tratat acum**: 1 an la 0,85 = 0,85 QALY în acest an.
- **Tratat după o întârziere de 6 luni**: 0,5 × 0,6 + 0,5 × 0,85 = 0,725 QALY.
- **Pierdere QALY per pacient din cauza întârzierii**: 0,85 − 0,725 = **0,125 QALY**.

Monetizat la pragul NICE: 0,125 × 20.000–30.000 £ = **2.500–3.750 £ de valoare de sănătate pierdută per pacient per întârziere de 6 luni**. Dacă software-ul care accelerează traseul elimină acea întârziere pentru 400 de pacienți/an, valoarea de sănătate este de 50 QALY ≈ **1,0–1,5 milioane £/an** — înainte de a număra vreo economie operațională.

## Legătura cu ingineria software

- **Trasee mai rapide = QALY mai devreme.** Orice scurtează [timpul de la trimitere la tratament](../de-la-trimitere-la-tratament/) transformă dezutilitatea din timpul de așteptare în câștig de sănătate, evaluat ca mai sus.
- **Siguranță = QALY păstrați.** Erorile de medicație și diagnosticele ratate prevenite sunt pierderi de QALY evitate.
- **QALY este și un șablon de proiectare a metricilor**: un compus cantitate × calitate, cu ponderi de calitate obținute dintr-un instrument standardizat. Un „an de inginer ajustat cu calitatea” (timp × pondere din sondaj DevEx) este aceeași construcție — vedeți [SPACE și DevEx](../space-și-devex/).
- Pentru a transforma QALY în bani într-un studiu de caz, folosiți [beneficiul monetar net](../beneficiul-monetar-net/); pentru a-i transforma într-o decizie, folosiți [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/).

## Capcane

- **Inventarea ponderilor de utilitate.** Ponderile trebuie să provină din instrumente validate (EQ-5D) și seturi de valori publicate, nu din intuiție.
- **Revendicarea de QALY fără un mecanism cauzal.** „Aplicația noastră îmbunătățește starea de bine” nu este o afirmație QALY; „elimină X săptămâni de așteptare într-o stare cu utilitate 0,6” este.
- **Dubla numărare**: revendicarea atât a câștigului QALY, cât și a economiilor din aceeași deteriorare evitată cere grijă ca acestea să fie într-adevăr separate.
- **Puncte oarbe de echitate**: QALY evaluează un an de prelungire a vieții prin utilitatea de bază, ceea ce poate dezavantaja persoanele cu dizabilități — motivul pentru care ICER (SUA) raportează și evLYG (vedeți [anii de viață câștigați](../anii-de-viață-câștigați/)).

## Surse

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
