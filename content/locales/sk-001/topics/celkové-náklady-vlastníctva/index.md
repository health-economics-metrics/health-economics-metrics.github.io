# Celkové náklady vlastníctva (TCO)

TCO sú plné náklady systému počas celej jeho životnosti: obstaranie či vývoj, integrácia, prevádzka, údržba, podpora, školenie a vyradenie. Nepríjemný základ: **údržba tvorí 50–80 % TCO softvéru** — zhruba tri štvrtiny celoživotných nákladov prídu *po* spustení.

## Prečo na tom záleží

Hodnotenie zdravotníckych technológií sa dávno naučilo, že cena lieku nie sú jeho náklady — podávanie, monitorovanie a zvládanie vedľajších účinkov patria do modelu. Softvérové obchodné prípady, ktoré počítajú len náklady vývoja či licencie, opakujú chybu naivnej ceny lieku a systematicky podhodnocujú nákladovú stranu každého [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) a [dopadu na rozpočet](../analýza-dopadu-na-rozpočet/), do ktorých vstupujú. Pri obstarávaní NHS je disciplína TCO to, čo robí tvrdenie digitálneho produktu o nákladovej efektívnosti poctivým — a je to miesto, kde lacno vyzerajúce možnosti prehrávajú.

## Matematika

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## Riešený príklad

Dve možnosti systému elektronického záznamu vitálnych funkcií, 5-ročný horizont:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

Inžiniersky odhad možnosti vlastného vývoja (900 tis. £) tvoril len 44 % jeho skutočného TCO — a samotné odhady vývoja sa typicky prekračujú o 30–40 % (pozri [kúpiť či vyvinúť](../kúpiť-či-vyvinúť/)). Pokiaľ vlastné riešenie neprinesie podstatne odlišné *výsledky*, platí logika [minimalizácie nákladov](../analýza-minimalizácie-nákladov/) a SaaS vyhráva o ~940 tis. £.

## Súvislosť so softvérovým inžinierstvom

Inžinieri pri obhajovaní vlastného vývoja podceňujú údaje o údržbe z vlastného odboru: pravidlo ročnej údržby 15–20 % nákladov vývoja znamená, že každý systém za 1 mil. £ potichu viaže 150–200 tis. £/rok budúcej kapacity — záväzok, ktorý patrí do tej istej mentálnej súvahy ako [technický dlh](../technický-dlh/). TCO je zároveň nákladovou polovicou každej metriky v tomto repozitári: náklady na nasadenie, [jednotková ekonomika cloudu](../jednotková-ekonomika-cloudu/) a disciplína menovateľa, ktorú HTA vynucuje od sponzorov liekov. Keď niekto spochybňuje cenu vášho produktu, porovnanie TCO vrátane skutočných prevádzkových nákladov doterajšieho riešenia býva najsilnejším prerámovaním, aké máte. Viacročné číslo TCO ako to vyššie je súčtom mnohých nákladových položiek v čase — pozri [menovo bezpečné zrátavanie nákladov](../menovo-bezpečné-zrátavanie-nákladov/), prečo má byť taký súčet v presnej desatinnej aritmetike namiesto pohyblivej rádovej čiarky, keď model musí sedieť na penny, a [rozdeľovanie nákladov na centy](../rozdeľovanie-nákladov-na-centy/) na rozdelenie súčtu TCO medzi nákladové strediská bez straty penny.

## Úskalia

- **Ukotvenie na náklady spustenia**: porovnávanie možností podľa nákladov v roku 0, keď sa do 3. roka poradie obráti.
- **Klam bezplatnej vnútornej práce**: vlastná údržba ocenená nulou, lebo „tím je už zaplatený“ — pozri [náklady príležitosti](../náklady-príležitosti/).
- **Ignorovanie nákladov odchodu**: prenos dát von, ukončenie zmluvy a súbežný chod sú miesta, kde „lacný“ SaaS zdražie.
- **Porušenie rovnakého horizontu**: porovnávanie trojročného TCO SaaS s desaťročnou amortizáciou vývoja (pozri [časový horizont](../časový-horizont/)).

## Zdroje

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
