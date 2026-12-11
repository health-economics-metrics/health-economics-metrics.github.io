# Zdravju prilagojena pričakovana življenjska doba (HALE)

HALE je povzetek na ravni populacije: število let, ki jih človek lahko pričakuje, da jih bo preživel *v popolnem zdravju*, pri čemer so leta v bolezni ali invalidnosti odšteta. Globalna HALE ob rojstvu je bila približno 61,9 leta ob pričakovani življenjski dobi 73,3 (WHO, podatki 2019) — človeštvo zadnje desetletje življenja v povprečju preživi v manj kot popolnem zdravju.

## Zakaj je to pomembno

HALE je zvezda severnica nacionalne in globalne zdravstvene politike — števec ciljev „zdravega staranja“, vrzel, ki jo razkrije (pričakovana življenjska doba minus HALE), pa je breme, ki ga skušajo zapreti preventiva, zgodnja intervencija in obvladovanje kroničnih bolezni. Strategije digitalnega zdravja na ravni ministrstev se utemeljujejo v pojmih HALE; portfelj aplikacij, presejalnih storitev in programov spremljanja se na koncu sešteje tukaj.

## Matematika

Standardni izračun je **Sullivanova metoda**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Vhodi: standardna tablica umrljivosti ter prevalenca in uteži nezmožnosti za zdravstvena stanja (iz podatkov o svetovnem bremenu bolezni). HALE je povezana z [DALY](../leto-življenja-prilagojeno-nezmožnosti/) — breme DALY populacije in vrzel HALE sta dva pogleda na isto izgubljeno zdravje.

## Praktični primer

Nacionalni digitalni program za hipertenzijo: vključenih 500.000 ljudi, povprečni nadzor krvnega tlaka se izboljša toliko, da se incidenca možganske kapi zniža za 0,2 odstotne točke/leto. Modelirano prek vse življenjske dobe kohorte preprečene kapi prihranijo 15.000 let, uteženih za nezmožnost (YLD z utežjo 0,32 in YLL zaradi smrtnih kapi).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Enajst dni se zdi malo — a v merilu populacije se nacionalne metrike dejansko premikajo prav tako: ministrstva kupujejo milijone drobnih pridobitev na osebo. Ta aritmetika tudi pokaže, zakaj **prevlada doseg**: intervencija, ki je dvakrat učinkovitejša, a ima desetino vključenih, HALE premakne petkrat manj. Glejte [doseg in enakost](../doseg-in-enakost/).

## Povezava s programskim inženirstvom

HALE je vzorec metrike zdravja flote: **pričakovana življenjska doba storitve × delež te dobe, preživet zdravo**. Platformska ekipa lahko za ves svoj nabor izračuna „pričakovano zdravo življenjsko dobo storitev“ — leta, ko naj bi storitev tekla, zmanjšana za čas v degradiranih, opuščenih ali incidentnih stanjih (uteži iz primanjkljaja glede na SLO). Zanesljivost preokvirja iz trenutne razpoložljivosti v zdravje skozi vso življenjsko dobo in usmeri odpravljanje na sisteme, ki HALE nabora vlečejo navzdol.

## Pasti

- **HALE se premika počasi in iz več vzrokov** — nobena posamezna intervencija je merljivo „ne premakne“; uveljavljajte modelirani prispevek, ne nacionalne statistike.
- **Podatki o prevalenci zaostajajo** za leta; nedavne pridobitve se v uradni HALE ne bodo videle.
- **Primerjanje HALE med državami** z različnim merjenjem zdravstvenih stanj je zahrbtno; uporabljajte jo longitudinalno znotraj enega sistema.

## Viri

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
