# Dĺžka pobytu (LOS)

Dĺžka pobytu je počet dní od prijatia do prepustenia — základná metrika efektivity toku v lôžkovej starostlivosti. Priemery akútnej starostlivosti vo Veľkej Británii sú okolo 4–5 dní; každý deň navyše spotrebuje vzácne lôžko a vystavuje pacienta nemocničným rizikám.

## Prečo na tom záleží

LOS riadi v ekonomike akútnych nemocníc takmer všetko: kapacitu lôžok, priepustnosť plánovaných výkonov, urgentný tok, personál. Zníženie priemernej LOS aj o zlomky dňa vo veľkom uvoľní obrovskú kapacitu (pozri [ušetrené lôžkodni](../ušetrené-lôžkodni/)). LOS je aj signál kvality oboma smermi — príliš dlhý naznačuje zlyhanie procesu (oneskorená diagnostika, prepúšťacie papiere, čakanie na sociálnu starostlivosť); príliš krátky môže znamenať predčasné prepustenie, čo sa neskôr ukáže ako [opakované prijatia](../miera-opakovaných-prijatí/).

## Matematika

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Littlov zákon spája premenné toku: `beds occupied = admission rate × average LOS` — ten istý zákon, ktorý riadi rady v softvéri (pozri [metriky toku](../metriky-toku/)).

## Riešený príklad

Trust prijíma 40 urgentných internistických pacientov/deň s priemernou LOS 6,0 dňa: trvale obsadených 240 lôžok (40 × 6). Softvér na koordináciu prepúšťania (sledovanie úloh, automatizácia liekov na domov z lekárne, objednávanie prepravy) odreže z neklinického chvosta pobytu v priemere 0,4 dňa.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

5 840 lôžkodní oceňte podľa mechanizmu (znovuobsadenie/zatvorenie/rezerva) podľa [ušetrených lôžkodní](../ušetrené-lôžkodni/). Všimnite si, čo sa pohlo: nie medicína, ale *čakanie* — pacient bol z lekárskeho hľadiska spôsobilý; systém stále robil papiere. To je problém radov a softvér problémy radov zvláda.

## Súvislosť so softvérovým inžinierstvom

LOS je cyklový čas nemocnice a postup zlepšovania je totožný s prácou na toku dodávok: inštrumentujte etapy (prijatie → liečba → lekársky spôsobilý → skutočne prepustený), nájdite, kde sa čas hromadí (sú to odovzdávky), a odstraňujte čakacie stavy namiesto pridávania kapacity. Skupina „lekársky spôsobilý na prepustenie, ale stále na lôžku“ je nemocničnou verziou schváleného, ale nezlúčeného PR. Priame softvérové príležitosti: orchestrácia prepúšťacích úloh, rýchlosť diagnostiky, elektronické predpisovanie liekov pri prepustení, integrácia odporúčaní do sociálnej starostlivosti.

## Úskalia

- **Vykazovanie iba priemeru** — dominujú odľahlé hodnoty; klesajúci priemer môže zakrývať rastúci chvost dlhých pobytov.
- **Žiadna úprava o zloženie prípadov** pri porovnaniach pred/po: prahy prijatia sa menia sezónne aj dlhodobo.
- **Skrátenie LOS, ktoré sa vráti ako opakované prijatie** — tvrdenia o LOS vždy spájajte s údajmi o opakovanom prijatí do 30 dní.

## Zdroje

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
