# Kapacita tvoriaca hodnotu (prevádzkový obrat)

Kapacita tvoriaca hodnotu je „prínos z príležitosti“ uvoľneného času: čo teraz nemocnica môže *dosiahnuť* s hodinami, ktoré váš softvér uvoľní. Je to metrika, na ktorej najviac záleží prevádzkovým a medicínskym riaditeľom, lebo hovorí menou, podľa ktorej sú riadení — činnosť, ciele a rýchlosť obratu.

## Prečo na tom záleží

NHS čelí obrovským nedorobkom v čase od odporučenia po liečbu a trusty, ktoré nesplnia národné štandardy čakacích dôb, čelia regulačnej kontrole a zásahom (pozri [od odporučenia po liečbu](../od-odporučenia-po-liečbu/)). Nábor je pomalý a obmedzený; budovy sú pevné. Jedinou rýchlou pákou je vyťažiť z existujúcich zamestnancov a priestorov viac hodnototvornej činnosti. Softvér, ktorý vracia čas špecialistov, nielen „šetrí peniaze“ — *vytvára kapacitu*: ambulancie, ktoré nemohli existovať, vyšetrenia, ktoré nešli naplánovať, bez náboru či stavby.

## Matematika

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

Toto je ocenenie [času zdravotníka](../čas-zdravotníka/) podľa výstupu, rozšírené na líniu služieb a vyjadrené v jednotkách činnosti, v ktorých prevádzkový tím už plánuje.

## Riešený príklad

Špecializované sestry Band 6 vedú predoperačné vyšetrovacie ambulancie. Automatizácia dokumentácie vráti 1 hodinu/deň každej z 25 sestier; do hodiny sa zmestia 2 vyšetrenia.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— bez náboru jedinej sestry a bez postavenia jedinej miestnosti. (Často citovaný model, z ktorého tento článok pôvodne vychádzal, uvádzal pre menšiu kohortu 766 920 £/rok; aritmetický vzorec je rovnaký — číslo rastie s počtom sestier × sedení × sadzba.) Prevádzkové rámovanie pre prevádzkového riaditeľa: predoperačné vyšetrenie prestane obmedzovať operačné zoznamy — klesnú operácie zrušené v ten istý deň, vzrastie využitie sál a tam sa začína *ďalší* riadok prínosov (pozri [optimalizáciu následných zdrojov](../optimalizácia-následných-zdrojov/)).

## Súvislosť so softvérovým inžinierstvom

To isté prerámovanie zachráni tvrdenia o produktivite vývojárov pred mzdovou matematikou: uvoľnený inžiniersky čas vyjadrený ako *dodaná schopnosť, ktorú by si organizácia inak nemohla dovoliť* — funkcie, migrácie, práca na spoľahlivosti —, ocenená tým, čo organizácia na okraji za takú schopnosť platí (sadzby dodávateľov alebo ekvivalent odložených prijatí). Rámovanie pre prevádzkového riaditeľa učí aj niečo o predávaní platformovej práce: prínos vyjadrite v jednotkách, v ktorých je publikum riadené. Prevádzkoví lídri myslia v činnostiach a cieľoch, nie v abstraktných hodinách; inžinierski lídri v položkách plánu a počte ľudí, nie v ušetrených minútach.

## Úskalia

- **Tvrdenia o kapacite bez dopytu**: 12 500 ďalších vyšetrovacích slotov má zmysel len vtedy, ak ich chirurgický tok naplní — overte následné obmedzenie.
- **Hodnota zo sadzobníka bez platobného mechanizmu**: pri zmiešanej platbe nemusí dodatočná činnosť priniesť príjem navyše; hodnotou môže byť skrátenie čakacej listiny (pozri [dopad na čakaciu listinu](../dopad-na-čakaciu-listinu/)).
- **Predkladanie kapacity ako hotovosti** — toto je vlajkový prínos neuvoľňujúci hotovosť; tak ho označte (pozri [hotovosť uvoľnenú a neuvoľnenú](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/)).

## Zdroje

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
