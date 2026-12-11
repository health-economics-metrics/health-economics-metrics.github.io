# Rámec štandardov dôkazov NICE (ESF)

ESF je rámec NICE, ktorý určuje, **koľko dôkazov digitálna zdravotnícka technológia potrebuje, úmerne jej riziku**. Je to najbližšie k oficiálnej odpovedi na otázku „čo musíme preukázať, kým NHS našu aplikáciu kúpi?“.

## Prečo na tom záleží

ESF (prvýkrát vydaný 2019, aktualizovaný 2022 o AI a adaptívne algoritmy) triedi digitálne zdravotnícke technológie do úrovní podľa klinickej funkcie s **kumulatívnymi** štandardmi dôkazov — 21 štandardov v 5 skupinách (faktory dizajnu, hodnota, výkonnosť/účinnosť, ekonomický dopad, nasadenie):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

Pre ekonomické dôkazy je [analýza nákladov a dôsledkov](../analýza-nákladov-a-dôsledkov/) pri väčšine úrovní prijateľná; [analýza nákladov a úžitku](../analýza-nákladov-a-úžitku/) sa očakáva pri najvyššom riziku. ESF určuje **dôkazovú cenu vstupu na trh** — rozpočtujte ju ako akýkoľvek iný náklad vývoja.

## Matematika

Žiadne vzorce — rozhodovacia tabuľka. Operatívny výpočet je obchodný:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Riešený príklad

Tvorca aplikácie na pripomínanie liekov zvažuje pridať funkciu odporúčania úpravy dávky.

- Ako pripomienková aplikácia: **úroveň B** — stačí kohortová štúdia ukazujúca zlepšenie adherencie.
- S odporúčaniami dávok: **úroveň C** — porovnávacie dôkazy účinnosti (pravdepodobne randomizovaná štúdia oproti bežnej starostlivosti) plus ekonomická analýza.

Ak randomizovaná štúdia stojí 600 tis. £ a dodatočný príjem funkcie dávkovania je 200 tis. £/rok, funkcia musí svoju hodnotu udržať 3 a viac rokov, kým sa náklady na dôkazy vrátia — produktové rozhodnutie, ktoré po zahrnutí ceny úrovne ESF vyzerá úplne inak. Mnohé tímy vydajú produkt úrovne B a tvrdenie úrovne C odložia do získania financií.

## Súvislosť so softvérovým inžinierstvom

ESF je najprenositeľnejší vzor riadenia v tomto repozitári: **požiadavky na dôkazy odstupňované podľa rizika pri prijímaní nástrojov**. Vnútorná verzia: formátovač kódu potrebuje demonštráciu (úroveň A); nástroj, ktorý tvrdí ušetrené hodiny, potrebuje odmeraný pilot (úroveň B); AI brána, ktorá automaticky blokuje nasadenia alebo píše klinický kód, potrebuje dôkazy v kvalite kontrolovanej štúdie pred nasadením v celej organizácii (úroveň C). Primerané dôkazy zastavia obe zlyhania — byrokraciu dusiacu drobné nástroje aj nasadzovanie dôležitých nástrojov na pocit. Pozri aj [rýchlu dráhu DiGA](../nemecká-rýchla-dráha-diga/) ako doplnok „dočasné prijatie s termínom na dôkazy“.

## Úskalia

- **Nesprávne zaradenie z túžobného myslenia** — regulátori aj kupujúci triedia podľa toho, čo produkt *robí*, nie čo tvrdí marketing.
- **Dôkazy budované po produkte**: dorábať randomizovanú štúdiu na už vydaný produkt bez inštrumentácie a klinickej neistoty je pomalé a často nemožné.
- **Splniť ESF a zabudnúť na zvyšok**: ESF stojí vedľa DTAC (klinická bezpečnosť, ochrana údajov, interoperabilita) a pri AI vedľa regulačného povolenia — pozri [regulačné hodnotenie AI](../regulačné-hodnotenie-ai/).

## Zdroje

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
