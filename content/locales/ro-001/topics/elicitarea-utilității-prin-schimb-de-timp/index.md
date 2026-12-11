# Elicitarea utilității prin schimb de timp (TTO)

TTO este o metodă standard de a obține direct de la un respondent valoarea de utilitate a unei stări de sănătate, în loc de a o inventa. Este una dintre metodele de elicitare — alături de jocul standard și de experimentele cu alegeri discrete — care produc seturile de valori din spatele instrumentelor precum [EQ-5D](../eq-5d/) și, prin urmare, din spatele majorității calculelor [QALY](../anul-de-viață-ajustat-cu-calitatea/) din aval.

## De ce contează

Fiecare pondere de utilitate care alimentează un calcul QALY a trebuit să provină de undeva. TTO este modul: pentru o stare considerată mai bună decât moartea, respondentul este întrebat câți ani `X` în sănătate deplină ar considera echivalenți cu `T` ani în starea afectată (`X < T`); utilitatea este `X / T`. Pentru o stare pe care unii respondenți o consideră mai rea decât moartea, formula standard nu mai funcționează (nu poate reprezenta curat utilități sub zero), așa că se aplică în schimb un TTO extins. Un inginer software sau un analist care tratează o pondere de utilitate drept o intrare dată, fără să știe că a fost nevoie de un protocol validat de elicitare pentru a o produce, se află la un pas de un număr pe care nu îl poate apăra dacă este contestat.

## Matematica

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — ani `X` în sănătate deplină judecați echivalenți cu `T` ani în starea afectată. `time_traded_for_death` / `total_duration` — în formularea mai-rău-decât-moartea, ani `a` dintr-o viață rămasă de `T` ani pe care respondentul i-ar schimba pentru moarte imediată, preferând `T − a` ani în sănătate deplină urmați de moarte în locul a `T` ani în starea mai rea decât moartea. Rezultatul este negativ, ancorat astfel încât moartea = 0.

## Exemplu lucrat

**Standard**: un respondent se află într-o stare afectată timp de 10 ani și îi este indiferent față de 7 ani în sănătate deplină: utilitate = 7 / 10 = **0,7**.

**Mai rău decât moartea**: pe o viață rămasă de 10 ani, respondentul ar schimba 2 ani pentru moarte imediată — preferă 8 ani în sănătate deplină urmați de moarte în locul a 10 ani în starea mai rea decât moartea: utilitate = −2 / (10 − 2) = −2 / 8 = **−0,25**.

## Legătura cu ingineria software

Aceeași problemă pe care o întâmpină un sondaj DevEx sau de implicare când le cere oamenilor să evalueze ceva pe o scală neexaminată de la 0 la 10 se aplică aici invers: TTO există tocmai pentru că „doar întrebați oamenii să dea o notă” nu este în sine o metodă validată de elicitare. Înainte de a construi un indice compus — un scor DevEx, un indice de implicare, o scală de epuizare — pe baza unui număr autoevaluat, întrebați ce l-a produs și dacă metoda a fost validată, aceeași întrebare pe care economiștii sănătății o pun unei ponderi de utilitate înainte de a intra într-un QALY.

## Capcane

- **Generalizarea valorilor individuale**: valorile TTO sunt obținute de la un *eșantion* din public (sau din pacienți), nu de la persoana a cărei îngrijire se decide — folosirea valorii TTO a unui singur respondent ca și cum s-ar generaliza este o eroare de eșantionare.
- **Formulare greșită pentru stare**: formula TTO standard presupune că starea este clar mai bună decât moartea; aplicarea ei la o stare pe care unii respondenți ar considera-o mai rea decât moartea, fără trecere la formularea extinsă, produce în tăcere o utilitate greșită (pozitivă).
- **Durate incomparabile**: valorile TTO obținute cu durate de viață rămasă `T` diferite pentru comparația mai-rău-decât-moartea nu sunt direct comparabile fără a verifica dacă designul studiului a păstrat `T` constant.

## Surse

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
