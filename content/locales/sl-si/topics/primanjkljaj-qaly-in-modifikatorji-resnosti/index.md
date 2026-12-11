# Primanjkljaj QALY in modifikatorji resnosti

Primanjkljaj QALY meri, koliko prihodnjega zdravja bolezen bolnikom odvzame v primerjavi s splošno populacijo. NICE ga uporablja za uporabo **modifikatorjev resnosti**: bolj ko je populacija bolna, več je vreden vsak pridobljeni QALY — do 1,7-kratnika standardnega praga.

## Zakaj je to pomembno

Od priročnika NICE iz leta 2022 je resnost izrecen množitelj vrednosti zdravstvenih pridobitev in nadomešča staro premijo ob koncu življenja. Tehnologija za hudo bolezen se presoja po dejanskem pragu do ~51.000 £/QALY namesto 30.000 £. Če vaša programska oprema služi hudo prizadeti populaciji (napredovalo srčno popuščanje, huda duševna bolezen), je modifikator resnosti lahko razlika med utemeljitvijo, ki se financira, in tisto, ki se ne — in za njegovo uveljavljanje potrebujete matematiko primanjkljaja.

## Matematika

Dve meri, izračunani za preostalo življenje ob sedanjem standardu oskrbe:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

Uteži NICE 2022 (velja mera, ki da višjo utež):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Utež pomnoži ΔE (ali enakovredno prag): dejanska λ postane 24–36 tisoč £ pri ×1,2 in 34–51 tisoč £ pri ×1,7.

## Praktični primer

Bolniki z agresivno boleznijo, povprečna starost 60 let. Splošna populacija pri 60 letih pričakuje 14,2 diskontiranih QALY; z boleznijo ob sedanji oskrbi 2,1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

ICER vaše platforme za spremljanje je 26.000 £/QALY — nad običajno sredino presoje 20–30 tisoč £, na meji. Z utežjo ×1,2: dejanski ICER = 26.000 / 1,2 ≈ **21.700 £/QALY** — udobno za financiranje. Izračun primanjkljaja je pravkar premaknil odločitev.

## Povezava s programskim inženirstvom

Uteževanje resnosti je formalna različica nečesa, kar inženirske organizacije počnejo po nagonu: za enoto izboljšave porabijo več pri sistemih v najslabšem stanju. Prenosljiv vzorec — za vsako storitev izračunajte „primanjkljaj SLO“ (koliko pod pričakovanim zdravim izhodiščem teče, absolutno in sorazmerno) in temu primerno utežite vrednost odprave. To z aritmetiko namesto z argumenti utemelji, zakaj goreči stari sistem dobi več naložb na prihranjeno uro kot zdrav. Nosi tudi isti nauk o upravljanju: uteži objavite *pred* sestankom o prioritetah, sicer bo vsaka ekipa uveljavljala resnost.

## Pasti

- **Izračun primanjkljaja glede na napačno izhodišče**: meri se ob *sedanjem standardu oskrbe*, ne ob nezdravljenem naravnem poteku.
- **Občutljivost na starost**: primanjkljaj je močno odvisen od starosti populacije (mlajši bolniki lahko izgubijo več QALY → višji absolutni primanjkljaj); uporabite starostno porazdelitev dejansko zdravljene populacije.
- **Predpostavka, da modifikator velja drugod** — to je mehanizem NICE (Anglija); drugi organi HTA resnost obravnavajo drugače (ali sploh ne).

## Viri

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
