# Indeks koncentracije

Indeks koncentracije (Wagstaff, Paci, van Doorslaer, 1991) je standardna statistična mera socialno-ekonomsko pogojene neenakosti zdravstvene spremenljivke, z vrednostmi od -1 do 1. Negativna vrednost pomeni, da je zdravstvena spremenljivka zgoščena med socialno-ekonomsko prikrajšanimi, pozitivna, da je zgoščena med bolje preskrbljenimi, nič pa, da ni doslednega socialno-ekonomskega gradienta — sum o neenakomerni porazdelitvi spremeni v eno samo primerljivo številko.

## Zakaj je to pomembno

Program je lahko v skupnem videti učinkovit in kljub temu koristi skoraj v celoti prinese ljudem, ki so bili že prej na boljšem. Porazdelitvena vprašanja te vrste opisno spremlja [doseg in enakost](../doseg-in-enakost/) — doseg, razslojen po kvintilih prikrajšanosti, vrzel med najvišjo in najnižjo skupino —, a razslojene tabele ni mogoče stisniti v eno trendno črto in dveh povsem različnih intervencij, merjenih na različnih lestvicah, z njo ni lahko primerjati. Indeks koncentracije reši oboje: izračuna se enako za katero koli zdravstveno spremenljivko glede na katero koli socialno-ekonomsko razvrstitev, zato lahko nacionalna zdravstvena služba spremlja, ali se neenakost določene digitalne storitve od izdaje do izdaje veča ali manjša, in na isti normirani lestvici primerja porazdelitveno pravičnost uvedbe aplikacije z, denimo, presejalnim programom.

## Matematika

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

To je „priročna kovariančna formula“ (O'Donnell, van Doorslaer, Wagstaff, Lindelow, Svetovna banka 2008) — standardna praktična bližnjica za izračun indeksa koncentracije neposredno iz parov opažanj, brez prejšnjega risanja in integriranja pod krivuljo koncentracije.

## Praktični primer

Samoocena dobrega zdravja (1 = najslabše, 4 = najboljše), opažena v štirih enako velikih socialno-ekonomskih kvartilih, vsak predstavljen s srednjim rangom kvartila:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

Pozitivna vrednost `0.25` pomeni, da je ta zdravstvena ocena zgoščena v socialno-ekonomsko privilegirani skupini — anketiranci z višjimi ocenami se nagibajo k bolje preskrbljenemu koncu razvrstitve.

## Povezava s programskim inženirstvom

To je isto merjenje neenakosti na podlagi kovariance, kot se uporablja v ekonomiki na splošno (sorodnik Ginijevega koeficienta), in se preslika na merjenje, ali so koristi programskega izdelka zgoščene v že privilegiranih segmentih uporabnikov namesto pravično razpršene — neposredna razširitev [dosega in enakosti](../doseg-in-enakost/) (razsežnosti „doseg“ v RE-AIM) v formalno statistično mero namesto opisane vrzeli. Kjer doseg in enakost poročata učinek po slojih, indeks koncentracije celotno porazdelitev stisne v eno predznačeno številko, primerno za en sam spremljani kazalnik čez izdaje — praktično za nadzorno ploščo, na kateri popolna razslojena razčlenitev ni mogoča.

## Pasti

- **Odmik dogovora o predznaku**: predznak je odvisen od tega, kako sta opredeljena zdravstvena spremenljivka in rang — obrnitev katere koli obrne predznak, zato je treba uporabljeni dogovor vedno izrecno navesti ob vsaki poročani vrednosti.
- **Mejni namesto srednjih rangov**: pri združenih ali pasovnih socialno-ekonomskih podatkih (npr. kvintilih) je treba uporabiti ulomljeni rang vsake skupine na njeni *sredini*, ne na meji, sicer je indeks pristranski.
- **Branje „blizu nič“ kot „ni neenakosti“**: indeks koncentracije blizu nič pomeni „ni doslednega socialno-ekonomskega gradienta“, ne „ni neenakosti“ v absolutnem smislu — neenakosti v nasprotnih smereh se lahko izničijo.

## Viri

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
