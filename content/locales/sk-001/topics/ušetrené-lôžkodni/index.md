# Ušetrené lôžkodni

Lôžkodeň je jeden pacient obsadzujúci jedno nemocničné lôžko jeden deň. „Ušetrené lôžkodni“ — vďaka skoršiemu prepusteniu, zabráneniu prijatiu alebo virtuálnym oddeleniam — sú pracovným koňom prínosov digitálnych obchodných prípadov NHS a najčastejšie nadhodnocovaným prínosom.

## Prečo na tom záleží

Lôžka sú záväzné obmedzenie akútnej starostlivosti: keď sa zaplnia, plánované operácie sa rušia, sanitky stoja v rade a urgentný príjem sa upcháva. Intervencie, ktoré uvoľňujú lôžkodni, majú preto skutočnú hodnotu — ale *druh* hodnoty závisí výlučne od toho, čo sa s uvoľneným lôžkom stane. Finanční riaditelia sa naučili naivné tvrdenia o lôžkodňoch poriadne zrážať; spraviť túto aritmetiku správne je skúška dôveryhodnosti.

## Matematika

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Priemerné plne absorbované náklady akútneho lôžkodňa sa často uvádzajú nad 400 £ (National Cost Collection historicky ~350 £ za nadbytočné lôžkodni) — ale pozri [hraničné a priemerné náklady](../hraničné-a-priemerné-náklady/): priemer takmer nikdy nie je úsporou.

## Riešený príklad

„Virtuálne oddelenie“ s diaľkovým monitorovaním umožní 600 pacientom/rok ísť domov o 2 dni skôr: ušetrených 1 200 lôžkodní.

- **Naivné tvrdenie**: 1 200 × 400 £ = 480 000 £. Nesprávne, ak sa nezatvorí oddelenie.
- **Poctivé tvrdenie**: trust lôžka znova obsadí plánovanými ortopedickými pacientmi. 1 200 lôžkodní ÷ 3-dňový priemerný pobyt = 400 ďalších plánovaných epizód s príjmom ~6 000 £ každá pri platbe za výkony = **2,4 mil. £ dodatočnej financovanej činnosti** (mínus hraničné náklady na ich liečbu), *plus* 400 pacientov z čakacej listiny. Prevádzkové náklady virtuálneho oddelenia (350 000 £) sa od toho odpočítajú.

Uvoľnená kapacita, ktorá sa *znova použije*, má často väčšiu hodnotu než naivné hotovostné tvrdenie — je to však iný druh hodnoty a musí sa tak označiť ([hotovosť uvoľnená a neuvoľnená](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/)).

## Súvislosť so softvérovým inžinierstvom

„Ušetrené serverové dni“ sa správajú rovnako. Vyradenie stále bežiacich prostredí uvoľní hotovosť len vtedy, keď sa inštancie ukončia alebo rezervácie vypršia; kapacita vrátená do fondu má hodnotu hraničných nákladov (~0 pri viazaných výdavkoch). Paralelná disciplína: pri každej tvrdenej úspore pomenujte *mechanizmus* — ukončené, znova naplnené hodnotnou prácou alebo vyparené. Softvér, ktorý skracuje pobyt v nemocnici (koordinácia prepúšťania, diaľkový monitoring, rýchlosť diagnostiky), by mal modelovať všetky tri scenáre a nechať trust vybrať po oddeleniach.

## Úskalia

- **Oceňovanie hraničnej kapacity priemernými nákladmi** — kanonická chyba.
- **Dvojité počítanie**: ušetrené lôžkodni *aj* odvrátené prijatia *aj* skrátenie čakacej listiny z toho istého uvoľneného lôžka.
- **Predpoklad, že ušetrené dni sú tie drahé**: dni ušetrené na konci pobytu sú najlacnejšie (s nízkou akútnosťou).

## Zdroje

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
