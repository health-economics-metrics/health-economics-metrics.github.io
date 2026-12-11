# Porovnanie ICER medzi menami

Porovnanie [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) vypočítaného v mene jednej krajiny s [prahom ochoty platiť](../prahy-ochoty-platiť/) inej krajiny — alebo zlučovanie nákladových údajov zozbieraných v nadnárodnej štúdii — vyžaduje výslovný, auditovateľný krok prevodu meny. Pri nesprávnej metóde prevodu môžu tie isté dôkazy obrátiť rozhodnutie o prijatí, hoci sa na klinických ani nákladových údajoch nič nezmenilo.

## Prečo na tom záleží

Metodické odporúčania ISPOR pre nadnárodné klinické štúdie (Willke et al., *Health Economics*, 1998) odporúčajú prevádzať náklady zdrojov pomocou **parity kúpnej sily (PPP)** — nie trhových výmenných kurzov —, keď sa porovnáva reálna ekonomická hodnota zdrojov medzi krajinami, a trhové devízové kurzy vyhradiť na to, na čo naozaj slúžia: modelovanie skutočných cezhraničných hotovostných platieb. Zamieňanie oboch patrí k najčastejším metodologickým chybám nadnárodného HTA práve preto, že obe vyzerajú ako „výmenný kurz“ pre toho, kto odporúčania nečítal, a tabuľkový procesor vám v chybe nezabráni.

## Matematika

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

Samotné rozhodovacie pravidlo je obyčajné [pravidlo prahu ICER](../prahy-ochoty-platiť/) — `adopt if ICER < λ` —; metodologická otázka, ktorú táto téma rieši, sa týka výlučne toho, *ktorý prevodný koeficient* vytvorí číslo `icer_in_local_currency`, na ktoré sa pravidlo uplatní.

## Riešený príklad

ICER lieku z americkej štúdie je 45 000 $/QALY. Hypotetická dovážajúca krajina si stanovila ilustratívny prah 34 000 £/QALY (hypotetické číslo len pre tento príklad — skutočné prahy sa medzi krajinami líšia, menia sa v čase a vždy treba uviesť zdroj a dátum).

**S prevodným koeficientom PPP 0,72** (ilustratívny, len pre tento príklad): 45 000 $ × 0,72 = 32 400 £/QALY. 32 400 £ &lt; 34 000 £ → **prijať**.

**S trhovým kurzom 0,79** namiesto toho (ilustratívny): 45 000 $ × 0,79 = 35 550 £/QALY. 35 550 £ > 34 000 £ → **zamietnuť**.

Ten istý ICER 45 000 $/QALY vedie pri prevode cez PPP k prijatiu a pri trhovom kurze k zamietnutiu. To je konkrétna ilustrácia, prečo odporúčania ISPOR považujú voľbu prevodného koeficientu za metodologicky závažnú — nie detail zaokrúhľovania a nie niečo, čo sa má nechať skryté vo vzorci tabuľky, ktorý nikto nekontroluje.

## Súvislosť so softvérovým inžinierstvom

Toto je zdravotnícko-ekonomické zrkadlo známej inžinierskej oblasti: správnosti oceňovania vo viacerých menách v komerčnom softvéri (i18n/l10n), kde cenník SaaS nesmie nikdy potichu porovnať sumu v `$` s cenou v `£`. Záruka na úrovni typov, ktorú dáva dobre postavený typ `Money` — porovnávacie metódy odmietajú porovnať nezhodné meny a vynucujú najprv výslovný krok prevodu —, je priamou softvérovou paralelou k metodologickej pointe tu: neporovnávajte neprevedené čísla medzi menami a nenechajte krok prevodu skrytý či nezdokumentovaný.

## Úskalia

- **Tiché porovnávanie súm v rôznych menách**: ad hoc práca v tabuľkách, ktorá odčíta alebo porovná číslo v dolároch s číslom v librách bez kroku prevodu — trieda chýb, ktorú typ `Money` s vedomím meny zachytí už z konštrukcie namiesto tichej chyby.
- **Zamieňanie trhového kurzu s PPP**: najčastejšia metodická chyba nadnárodného HTA podľa ISPOR — tie dve čísla sa môžu podstatne líšiť a odpovedajú na rôzne otázky (reálna ekonomická hodnota oproti skutočnému peňažnému toku).
- **Nedatovanie kurzu alebo indexu PPP**: obe sa v čase menia, takže každý citovaný prevodný koeficient treba datovať tak, ako tento repozitár datuje ostatné referenčné hodnoty (hodnoty uhlíka z Green Book, hodnota odvráteného úmrtia a podobne).

## Zdroje

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
