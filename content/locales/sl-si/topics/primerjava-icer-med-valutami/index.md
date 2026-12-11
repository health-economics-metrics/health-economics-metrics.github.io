# Primerjava ICER med valutami

Primerjava [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/), izračunanega v valuti ene države, s [pragom pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/) druge države — ali združevanje stroškovnih podatkov, zbranih v mednarodni študiji — zahteva izrecen in preverljiv korak pretvorbe valut. Če metodo pretvorbe zgrešite, lahko isti dokazi obrnejo odločitev o uvedbi, čeprav se v kliničnih in stroškovnih podatkih ni nič spremenilo.

## Zakaj je to pomembno

Metodološke smernice ISPOR za mednarodne klinične študije (Willke in sod., *Health Economics*, 1998) priporočajo, da se stroški virov pri primerjavi resnične ekonomske vrednosti virov med državami pretvorijo z uporabo **paritete kupne moči (PPP)** — ne s tržnimi tečaji —, tržni devizni tečaji pa se prihranijo za to, čemur dejansko služijo: modeliranju resničnih čezmejnih denarnih tokov. Mešanje obojega je ena najpogostejših metodoloških napak mednarodnih HTA prav zato, ker se tistemu, ki smernic ni prebral, oboje zdi „menjalni tečaj“, preglednica pa vam napake ne prepreči.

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

Samo odločitveno pravilo je običajno [pravilo praga ICER](../pragovi-pripravljenosti-za-plačilo/) — `adopt if ICER < λ` —, metodološko vprašanje te teme pa je v celoti v tem, *kateri pretvorbeni faktor* da številko `icer_in_local_currency`, na kateri se pravilo uporabi.

## Praktični primer

ICER zdravila iz ameriške študije je 45.000 $/QALY. Hipotetična država uvoznica ima ilustrativni prag 34.000 £/QALY (hipotetična številka za ta primer — resnični pragovi se med državami razlikujejo in se s časom spreminjajo ter morajo biti vedno z virom in datumom).

**S pretvorbenim faktorjem PPP 0,72** (ilustrativno, le za ta primer): 45.000 $ × 0,72 = 32.400 £/QALY. 32.400 £ &lt; 34.000 £ → **uvesti**.

**S tržnim tečajem 0,79** namesto tega (ilustrativno): 45.000 $ × 0,79 = 35.550 £/QALY. 35.550 £ > 34.000 £ → **zavrniti**.

Isti ICER 45.000 $/QALY da pri pretvorbi PPP odločitev za uvedbo, pri tržnem tečaju pa zavrnitev. To je konkreten prikaz, zakaj smernice ISPOR izbiro pretvorbenega faktorja štejejo za metodološko pomembno — ne za podrobnost zaokroževanja in ne za nekaj, kar bi pustili skrito v formuli preglednice, ki je nihče ne preveri.

## Povezava s programskim inženirstvom

To je zdravstvenoekonomsko zrcalo dobro znanega inženirskega področja: pravilnosti večvalutnega določanja cen v komercialni programski opremi (i18n/l10n), kjer cenik SaaS nikoli ne sme tiho primerjati zneska v `$` s ceno v `£`. Jamstvo na ravni tipov, ki ga daje dobro zgrajen tip `Money` — primerjalne metode, ki zavrnejo primerjavo neusklajenih valut in vsilijo izrecen korak pretvorbe —, je neposredna programska vzporednica tukajšnji metodološki poanti: ne primerjajte nepretvorjenih številk med valutami in koraka pretvorbe ne pustite implicitnega ali nedokumentiranega.

## Pasti

- **Tiho primerjanje zneskov v različnih valutah**: priložnostno delo HTA v preglednicah, ki odšteje ali primerja dolarsko in funtsko številko brez predhodne pretvorbe — vrsta napake, ki jo pravi tip `Money` z zavedanjem valute ujame po konstrukciji, namesto da ostane tiha.
- **Mešanje tržnega tečaja s PPP**: po smernicah ISPOR najpogostejša metodološka napaka mednarodnih HTA — številki se lahko močno razlikujeta in odgovarjata na različni vprašanji (resnična ekonomska vrednost proti dejanskemu denarnemu toku).
- **Brez datuma uporabljenega tečaja ali indeksa PPP**: oba se s časom spreminjata, zato mora biti vsak navedeni pretvorbeni faktor datiran tako, kot ta repozitorij datira druge referenčne številke (vrednosti ogljika iz Zelene knjige, vrednost preprečene smrtne žrtve in podobno).

## Viri

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
