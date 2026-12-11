# Populačný pripísateľný podiel (PAF)

PAF je podiel záťaže choroby alebo výsledku v populácii, ktorý možno pripísať konkrétnej expozícii rizikovému faktoru — časť, ktorá by zmizla, keby sa expozícia úplne odstránila. Premieňa „tento rizikový faktor zdvojnásobuje vaše šance“ na populačné číslo, s ktorým sa dá naozaj plánovať: o koľko prípadov a nákladov skutočne stojí za to sa zaujímať.

## Prečo na tom záleží

Levin zaviedol PAF v roku 1953 na úzku, konkrétnu otázku: keby nikto nefajčil, koľko rakoviny pľúc by zmizlo? Tá istá aritmetika dnes dimenzuje národné plánovanie prevencie — od stratégií proti tabaku a obezite po rebríčky rizikových faktorov štúdie WHO Globálne zaťaženie chorobami —, lebo samotné relatívne riziko nič nehovorí o dopade: rizikový faktor môže zdvojnásobiť šancu na zriedkavú udalosť a so záťažou populácie takmer nepohnúť, alebo zvýšiť šancu na častú udalosť len mierne, a pritom vysvetľovať obrovský podiel prípadov. PAF mení „faktor X je nebezpečný“ na „odstránenie faktora X by zabránilo toľkým prípadom ročne“ — číslo, ktoré obchodný prípad preventívneho programu naozaj potrebuje. Koľko stojí na to číslo reagovať, pozri v [ekonomike prevencie](../ekonomika-prevencie/).

## Matematika

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

PAF rastie s prevalenciou expozície aj s relatívnym rizikom — mierne zvýšené relatívne riziko (povedzme 1,5×) pri veľmi bežnej expozícii môže dať väčší PAF než dramatické relatívne riziko (povedzme 5×) pri zriedkavej. A práve preto existuje ako číslo odlišné od relatívneho rizika.

## Riešený príklad

Rizikový faktor je prítomný u 30 % populácie (`prevalence_exposed = 0.3`) a zvyšuje riziko výsledku 2,5-násobne (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Tesne menej než tretina ročnej záťaže tohto výsledku je pripísateľná expozícii — jej úplné odstránenie (teoretický strop; žiadna skutočná intervencia nedosiahne 100 % odstránenie) by každý rok zabránilo zhruba 310 z 1 000 prípadov.

## Súvislosť so softvérovým inžinierstvom

PAF je epidemiologická verzia otázky „koľko z nášho objemu incidentov možno pripísať tejto jednej základnej príčine?“ — rovnaký tvar otázky, aký si tímy kladú pri dimenzovaní konkrétnej triedy nasadení či závislostí oproti všetkým produkčným incidentom, namiesto toho, aby považovali každý incident za rovnako hodný opravy rovnakým spôsobom. Kategória základnej príčiny prítomná vo veľkom podiele nasadení s miernym relatívnym rizikom incidentu môže predbehnúť zriedkavú kategóriu s vysokým relatívnym rizikom v tom, kam najprv sústrediť inžinierske úsilie — presne pohľad PAF, preložený.

## Úskalia

- **Sčítavanie PAF naprieč faktormi**: PAF viacerých faktorov ovplyvňujúcich ten istý výsledok nedávajú 100 % — v súčte ho môžu prevýšiť, lebo faktory sa ovplyvňujú a zdieľajú kauzálne dráhy. Každý PAF berte ako „keby bol odstránený iba tento faktor“, nikdy ako rozdelenie celkového rizika.
- **Prenášanie relatívneho rizika medzi populáciami**: relatívne riziko odhadnuté v jednej populácii (iná východisková prevalencia, iné mätúce faktory) dá zavádzajúci PAF, keď sa uplatní na prevalenciu expozície inej populácie.
- **Zamieňanie PAF s pripísateľným rizikom u exponovaných**: PAF je populačný a závisí od prevalencie expozície; pripísateľné riziko u exponovaných je individuálne a nezávisí od nej. Odpovedajú na rôzne otázky — necitujte jedno ako odpoveď na druhé.

## Zdroje

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
