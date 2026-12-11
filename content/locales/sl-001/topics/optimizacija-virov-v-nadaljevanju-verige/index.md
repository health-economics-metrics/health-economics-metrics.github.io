# Optimizacija virov v nadaljevanju verige

Prihranek ure izkušenemu zdravstvenemu delavcu — družinskemu zdravniku, višjemu specializantu, specialistu — pogosto prepreči zastoje celotne multidisciplinarne ekipe (MDT) sester, administratorjev in terapevtov, ki čakajo na klinične potrditve. Vrednost odprave ozkega grla je prepustnost vseh, ki so za njim.

## Zakaj je to pomembno

Zdravstvo teče po verigah potrjevanja: odpusti čakajo na podpis specialista, načrti zdravljenja na pregled MDT, napotnice na triažo. Ko vloga, ki potrjuje, zamuja, strošek ni ura enega človeka — je mrtvi ali blokirani čas vseh odvisnih vlog in čas bolnika v negotovosti (dodatni [bolniški dnevi](../prihranjeni-bolniški-dnevi/), daljše [čakanje RTT](../od-napotitve-do-zdravljenja/)). To je teorija omejitev, uporabljena na kliničnih poteh: ura, prihranjena *na omejitvi*, je vredna mejno prepustnost celotnega sistema; ura, prihranjena drugje, veliko manj.

## Matematika

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Omejitev poiščite empirično: kje delo čaka najdlje? Do čigavega nabiralnika vodijo zamude?

## Praktični primer

Odpusti na oddelku vsako jutro potrebujejo pregled specialista. Specialist porabi 90 minut/dan za zbiranje podatkov, raztresenih po sistemih; pregledi so končani ob 14.00 in 6 odpustov/dan se zaključi prepozno za ta dan — vsak stane preprečljiv bolniški dan.

Nadzorna plošča za odpuste (laboratorij, zdravila, opozorila v enem pogledu) zbiranje skrajša na 20 minut; pregledi so končani ob 11.30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Specialistovih lastnih 70 minut je *najmanjši* del vrednosti — v tem je smisel te metrike. Bolniške dni ovrednotite po mehanizmu (glejte [prihranjene bolniške dni](../prihranjeni-bolniški-dnevi/)), ure osebja pa kot zmogljivost.

## Povezava s programskim inženirstvom

To so pregled kode, potrditev arhitekture in nabiralnik glavnega inženirja. Ko pet inženirjev en dan čaka na edino osebo, ki lahko potrdi zasnovo, strošek ni ura pregledovalca, temveč pet inženirskih dni in dan [stroškov zamude](../stroški-zamude/) pri samem delu. Orodja, ki stisnejo nalogo potrjevalne vloge (boljši kontekst pregleda, samodejne predhodne kontrole, plošče, ki zberejo, kar potrjevalec potrebuje), kupijo prepustnost sistema, ne udobja posameznika. Merite čas prevzema oziroma čakanja na omejitvi (glejte [metrike toka](../metrike-toka/)) — to je programska ustreznica prepada odpustov ob 14.00.

## Pasti

- **Optimizacija neomejitve**: čudovito orodje za vlogo, za katero nič ne čaka, prinese skoraj ničelno sistemsko vrednost.
- **Selitev omejitve**: odblokirajte specialista in omejitev se preseli (v lekarno, prevoz) — preden uveljavljate celoten dobiček prepustnosti, modelirajte *naslednjo* omejitev.
- **Štetje ur v nadaljevanju verige kot gotovine**: sproščen blokiran čas je zmogljivost, za katero velja običajni [preizkus prerazporeditve](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).

## Viri

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
