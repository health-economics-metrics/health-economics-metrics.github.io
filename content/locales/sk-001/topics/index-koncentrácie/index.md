# Index koncentrácie

Index koncentrácie (Wagstaff, Paci, van Doorslaer, 1991) je štandardná štatistická miera nerovnosti zdravotnej premennej súvisiacej so socioekonomickým postavením v rozsahu od -1 do 1. Záporná hodnota znamená, že zdravotná premenná je sústredená medzi socioekonomicky znevýhodnenými, kladná, že je sústredená medzi lepšie situovanými, a nula, že neexistuje konzistentný socioekonomický gradient — z podozrenia o nerovnom rozdelení robí jediné porovnateľné číslo.

## Prečo na tom záleží

Program môže v súhrne vyzerať účinne, a pritom prínos dodávať takmer výlučne ľuďom, ktorí už na tom boli lepšie. Presne takéto distribučné obavy sleduje opisne [dosah a rovnosť](../dosah-a-rovnosť/) — dosah rozvrstvený po kvintiloch deprivácie, medzera rovnosti medzi najvyššou a najnižšou skupinou —, no rozvrstvená tabuľka sa nestlačí do jedinej trendovej čiary a ťažko sa porovnáva medzi dvoma úplne odlišnými intervenciami meranými v rôznych mierkach. Index koncentrácie rieši oba problémy: počíta sa rovnako pre akúkoľvek zdravotnú premennú oproti akémukoľvek socioekonomickému poradiu, takže národná zdravotná služba môže sledovať, či sa nerovnosť konkrétnej digitálnej služby medzi vydaniami rozširuje alebo zužuje, a môže porovnať distribučnú spravodlivosť zavedenia aplikácie povedzme so skríningovým programom na tej istej normalizovanej škále.

## Matematika

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

Toto je „pohodlný kovariančný vzorec“ (O'Donnell, van Doorslaer, Wagstaff, Lindelow, Svetová banka 2008) — štandardná praktická skratka na výpočet indexu koncentrácie priamo zo spárovaných pozorovaní bez toho, aby sa najprv kreslila a integrovala plocha pod koncentračnou krivkou.

## Riešený príklad

Skóre dobrého zdravia podľa sebahodnotenia (1 = najhoršie, 4 = najlepšie) pozorované v štyroch rovnako veľkých socioekonomických kvartiloch, každý zastúpený poradím stredu kvartilu:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

Kladná hodnota `0.25` znamená, že toto skóre zdravia je sústredené medzi socioekonomicky zvýhodnenou skupinou — respondenti s vyšším skóre sa nakláňajú k lepšie situovanému koncu poradia.

## Súvislosť so softvérovým inžinierstvom

Je to to isté meranie nerovnosti založené na kovariancii, aké sa používa v ekonómii vo všeobecnosti (príbuzný Giniho koeficientu), a zodpovedá meraniu, či sú prínosy softvérového produktu sústredené medzi už zvýhodnenými segmentmi používateľov namiesto spravodlivého rozloženia — priame rozšírenie [dosahu a rovnosti](../dosah-a-rovnosť/) (rozmeru „dosahu“ v RE-AIM) na formálnu štatistickú mieru namiesto opísanej medzery. Kde dosah a rovnosť vykazuje dopad po vrstvách, index koncentrácie stláča celé rozdelenie do jedného čísla so znamienkom, vhodného ako jediné sledované KPI naprieč vydaniami — praktické na panel, kde sa úplné rozvrstvenie nezmestí.

## Úskalia

- **Posun znamienkovej konvencie**: znamienko závisí od toho, ako sú definované zdravotná premenná aj poradie — otočenie ktorejkoľvek otočí znamienko, preto treba použitú konvenciu pri každej vykázanej hodnote vždy výslovne uviesť.
- **Poradia hraníc namiesto poradí stredov**: pri zoskupených socioekonomických údajoch (napr. kvintiloch) treba použiť zlomkové poradie každej skupiny v jej *strede*, nie na hranici, inak je index skreslený.
- **Čítanie „blízko nuly“ ako „žiadna nerovnosť“**: index koncentrácie blízko nuly znamená „žiadny konzistentný socioekonomický gradient“, nie „žiadna nerovnosť“ v absolútnom zmysle — nerovnosti v opačných smeroch sa môžu vyrušiť.

## Zdroje

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
