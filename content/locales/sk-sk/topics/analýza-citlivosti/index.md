# Analýza citlivosti

Deterministická analýza citlivosti (DSA) mení vždy jeden predpoklad v prijateľnom rozsahu, aby sa zistilo, či záver obstojí. Štandardnou vizualizáciou je tornádový diagram: parametre zoradené podľa toho, ako veľmi hýbu výsledkom.

## Prečo na tom záleží

Každý ekonomický model stojí na odhadoch — ušetrený čas, miera prijatia, jednotkové náklady. Hodnotenie zdravotníckych technológií odmieta prijať bodový odhad („návratnosť 340 %“) bez dôkazu, že záver obstojí pri rozumnom nesúhlase so vstupmi. Tornádový diagram povie rozhodujúcemu, *ktorý predpoklad preskúmať*: ak prípad funguje len vtedy, keď je najspornejší parameter na optimistickom konci, každý to hneď vidí.

Toto je najprenositeľnejší zvyk zo zdravotníckej ekonómie do softvérových obchodných prípadov.

## Matematika

Pre každý parameter p s prijateľným rozsahom [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Parametre zoraďte podľa rozkmitu; nakreslite vodorovné pruhy okolo výsledku základného prípadu. Varianty: dvojrozmerná DSA (meníte dva parametre na mriežke), prahová analýza (nájdite hodnotu parametra, pri ktorej sa rozhodnutie obráti).

## Riešený príklad

AI asistent programovania pre 200 vývojárov. Základný prípad: licencia 39 £/vývojár/mesiac; ušetrených 30 min/vývojár/deň; zaťažené náklady 60 £/hodinu; 220 pracovných dní.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Tornádo (vždy jeden parameter):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Prahová analýza: čistý prínos klesne na nulu pri úspore približne **2,1 minúty/deň**. Rozhodnutie je necitlivé na cenu licencie a závisí celkom od odhadu ušetreného času — teda merajte ten, nie zvyšok. (A pamätajte, že výsledok je kapacita, nie hotovosť — pozri [hotovosť uvoľnenú a neuvoľnenú](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).)

## Súvislosť so softvérovým inžinierstvom

Inžinieri tento inštinkt už majú v podobe „čo ak sa v X mýlime?“ — DSA ho len robí systematickým a viditeľným. Tornádový diagram dajte do každého návrhu nástrojov, plánu kapacity a analýzy „postaviť či kúpiť“. Zmení hádky o tom, čí pocit je správny, na dohody o tom, ktorý parameter treba zmerať — často pilotom, ktorého hodnotu možno sama oceniť (pozri [očakávanú hodnotu dokonalej informácie](../očakávaná-hodnota-dokonalej-informácie/)).

## Úskalia

- **Rozsahy zvolené na lichotenie**: ±10 % okolo každého vstupu bez ohľadu na skutočnú neistotu. Odhady ušetreného času si zaslúžia ±80 %; ceny licencií ±10 %.
- **Zmena po jednom prehliada interakcie** — korelované parametre (prijatie a ušetrený čas) potrebujú dvojrozmernú analýzu alebo úplnú [pravdepodobnostnú analýzu citlivosti](../pravdepodobnostná-analýza-citlivosti/).
- **Urobiť analýzu a ignorovať ju**: ak tornádo hovorí, že prípad visí na jednom neistom čísle, ďalším krokom je meranie, nie schválenie.

## Zdroje

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
