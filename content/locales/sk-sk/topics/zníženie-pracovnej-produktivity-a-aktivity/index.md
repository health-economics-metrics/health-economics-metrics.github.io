# Zníženie pracovnej produktivity a aktivity (WPAI)

WPAI je validovaný sebahodnotiaci dotazník (Reilly, Zbrozek, Dasbach, 1993), ktorý meria, ako veľmi zdravotný problém ovplyvňuje platenú prácu a každodenné aktivity, zvyčajne za posledných 7 dní. Stratu delí na *absentizmus* — doslova vymeškaný pracovný čas — a *prezentizmus* — zníženú produktivitu pri fyzickej prítomnosti v práci; druhá zložka býva väčším a skrytejším nákladom.

## Prečo na tom záleží

Jednoduché počítanie dní práceneschopnosti vidí len absentizmus. Klinik či vedomostný pracovník, ktorý si nikdy neberie voľno, ale pre chronické ochorenie pracuje na 60 % kapacity, do evidencie absencií neprispeje ničím, a pritom spôsobuje veľkú, reálnu stratu produktivity — WPAI je navrhnutý práve na odhalenie tohto neviditeľného nákladu. Keďže ide o validovaný nástroj, nie dotazník šitý na mieru, jeho skóre sa dajú použiť v dôkazných balíkoch [výsledkov hlásených pacientmi](../výsledky-hlásené-pacientmi/) a v štúdiách nákladov chorôb bez toho, aby recenzent musel mieru znova validovať. Ako sebahodnotiaci nástroj je sám formou PROM, od ostatných sa líši najmä zameraním na prácu a aktivitu namiesto príznakov či kvality života.

## Matematika

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Vzorec celkového zníženia zámerne nie je jednoduchý súčet: priamym sčítaním oboch percent by sa dalo presiahnuť 100 %, preto sa prezentizmus uplatňuje len na *zostávajúci* (neabsentný) podiel pracovného času.

## Riešený príklad

Zamestnanec s migrénou uvádza, že mal v týždni naplánovaných 40 hodín, ale 4 hodiny vymeškal:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

Samostatne hodnotí vplyv na produktivitu počas práce v dotazníku WPAI ako 3 z 10, teda `Presenteeism% = 30%` (tento krok je surová odpoveď z dotazníka, nie niečo odvodené z iných čísel):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

Za 5-dňový týždeň so zárobkom 800 £ (160 £/deň):

```
Productivity cost = 37/100 × 800 = £296
```

Všimnite si, že naivné počítanie dní práceneschopnosti by zaznamenalo len 4 vymeškané hodiny (10 %) — zložka prezentizmu po započítaní skutočné zníženie takmer strojnásobí.

## Súvislosť so softvérovým inžinierstvom

Toto sa priamo premieta do metrík zdravia inžinierskych tímov:

- **Absentizmus** je práceneschopnosť a dovolenka — viditeľná, už sledovaná a ľahká časť.
- **Prezentizmus** je vyhorený alebo prepínaním kontextu preťažený inžinier, ktorý je na každom stand-upe, no pracuje so zníženou kapacitou — spravidla väčší a skrytejší náklad, neviditeľný v údajoch o počte ľudí či dochádzke. Prejaví sa namiesto toho nižšou priepustnosťou v [DORA](../metriky-dora/) a [metrikách toku](../metriky-toku/) alebo pomalším riešením práve toho [technického dlhu](../technický-dlh/), ktorého „úrok“ zníženie ďalej prehlbuje.
- Inžinierske poučenie je rovnaké ako klinické: merať len absenciu a nazývať to „stratou produktivity“ systematicky podhodnocuje skutočné náklady, lebo prehliada všetkých, ktorí sú prítomní, ale obmedzení.

## Úskalia

- **Skreslenie spätnej pamäte pri sebahodnotení.** Sedemdňové okno spomínania podlieha rovnakým skresleniam ako každé retrospektívne sebahodnotenie.
- **Považovanie škály prezentizmu 0–10 za skutočné fyzikálne meranie.** Je ordinálna, získaná sebahodnotením, nie validovaná fyzikálna veličina — brať rozdiely na nej ako striktne lineárne či intervalové je modelovacia pohodlnosť, nie overený fyzikálny fakt.
- **Zlučovanie skóre naprieč variantmi WPAI.** WPAI má viac verzií špecifických pre ochorenia — WPAI:GH (všeobecné zdravie), WPAI:SHP (konkrétny zdravotný problém) a varianty pre jednotlivé choroby — a skóre z rôznych variantov by sa nemali zlučovať ani porovnávať bez toho, aby ste najprv overili, že ide o tú istú verziu nástroja.

## Zdroje

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
