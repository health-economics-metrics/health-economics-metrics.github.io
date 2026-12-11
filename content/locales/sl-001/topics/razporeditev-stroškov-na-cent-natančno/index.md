# Razporeditev stroškov na cent natančno

Delitev skupnega zneska — skupne subvencije, računa za infrastrukturo, številke o vplivu na proračun — med več prejemnikov z naivno odstotno aritmetiko redno da dele, ki se ne seštejejo nazaj v izvirni skupni znesek. Rešitev je razporeditev na cent natančno: celoštevilska oziroma decimalna metoda v najmanjših valutnih enotah (centih), ki zagotovi, da se deli seštejejo *natanko* v celoto, ne glede na to, kako neenakomerno se deli. Vsak programski inženir, ki mora razdeljeni znesek uskladiti na cent — plače, izplačilo subvencij, medsebojno zaračunavanje skupnih storitev —, potrebuje ta vzorec, ne odstotkov v plavajoči vejici.

## Zakaj je to pomembno

To je poimenovan, temeljni vzorec v inženirstvu poslovne programske opreme: Martin Fowler ga v *Patterns of Enterprise Application Architecture* (2002) opiše z `Money` in `Allocate` prav zato, ker naivna koda problem „razdeli 100 $ na tri dele“ nenehno rešuje napačno in to tiho — napaka pride na dan šele, ko nekdo usklajuje knjige in ugotovi, da so deli za cent manjši (ali večji) od celote. V zdravstveni ekonomiki in financah NHS to ni akademsko: zneski vpliva na proračun se delijo po lokacijah, letih ali direktoratih; skupni stroški infrastrukture in licenc se razdeljujejo po oddelkih glede na število zaposlenih ali delež dejavnosti. Vsaka taka delitev se mora natančno ujemati, ker finančni direktor, ki dobi dele, ki se ne seštejejo v celoto, preneha zaupati celotnemu modelu.

## Matematika

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Natančna metoda dela nikoli ne zaokroži ločeno — zaokroži *celotno razporeditev* kot eno operacijo, in prav to drži invarianto vsote.

## Praktični primer

Razdelite 100,00 $ na tri enake dele (`shares = [1, 1, 1]`).

Naivna metoda: 100,00 $ ÷ 3 = 33,333… $, neodvisno zaokroženo na najbližji cent da vsakemu prejemniku 33,33 $. Vsota: 33,33 $ × 3 = 99,99 $ — en cent je izginil in nobena posamezna postavka ni dovolj „napačna“, da bi jo opazili s pregledom.

Natančna metoda: `base` = 33,33 $ za vse tri (skupaj 9.999 najmanjših enot iz `floor(10,000 / 3) = 3,333` centov na vsakega), z ostankom 1 centa (10.000 − 9.999). Ta preostali cent gre prejemniku z največjim ulomljenim ostankom pri deljenju — kateri to je, je notranja podrobnost razreševanja izenačenj, na katero se klicatelj ne sme zanašati. Dva prejemnika dobita 33,33 $, eden 33,34 $ in trije deli se seštejejo natanko v 100,00 $.

To je natanko aritmetika, ki jo potrebuje [analiza vpliva na proračun](../analiza-vpliva-na-proračun/), kadar je treba skupni znesek razdeliti po lokacijah, kohortah ali proračunskih letih in ga uskladiti z objavljenim skupnim zneskom — za spremljevalni problem seštevanja številnih takih postavk brez odmika glejte [valutno varno seštevanje stroškov](../valutno-varno-seštevanje-stroškov/).

## Povezava s programskim inženirstvom

To je dobesedno „vzorec Money“ iz arhitekture poslovne programske opreme — temeljni, poimenovani vzorec prav za ta razred napak, ne enkratna zvijača. Resnične napake finančnega usklajevanja so prišle v produkcijo prav iz tega razreda: odstotne delitve, izračunane v `f64`, zaokrožene po prejemnikih in nikoli preverjene proti izvirni vsoti. Neposredno se povezuje z modulom tega repozitorija o [skupnem strošku lastništva](../skupni-strošek-lastništva/), ki trenutno sešteva navadne stroške v plavajoči vejici po letih in možnostih — enaka disciplina natančnosti velja, kadar je treba skupni TCO ali vpliv na proračun razporediti, ne le sešteti.

## Pasti

- **Najprej odstotek, nato zaokrožanje namesto največjega ostanka**: razporejanje z odstotki v plavajoči vejici in neodvisno zaokrožanje po prejemnikih kopiči napako zaokroževanja in se redko sešteje v celoto, zlasti pri veliko prejemnikih.
- **Prezrtje eksponentov najmanjših valutnih enot**: predpostavka, da ima vsaka valuta 2 decimalni mesti — japonski jen jih ima 0, nekatere valute 3 —; ročna odstotna delitev običajno vkodira 2 in pri drugih valutah tiho odpove; rutina za natančno razporeditev eksponent prebere iz same valute (ISO 4217).
- **Ponovno razporejanje že razporejenega ostanka**: ponoven zagon razporeditve na ostanku prejšnje brez preverjanja idempotentnosti lahko isti cent dvakrat dodeli istemu prejemniku.

## Viri

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
