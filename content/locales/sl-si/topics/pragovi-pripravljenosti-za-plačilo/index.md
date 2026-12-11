# Pragovi pripravljenosti za plačilo

Prag pripravljenosti za plačilo (WTP) je največ, kar bo odločevalec plačal na enoto zdravstvene pridobitve — črta, ki [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/) spremeni v odločitev sprejeti ali zavrniti.

## Zakaj je to pomembno

Pri pragu zdravstvena ekonomika neha biti merjenje in postane politika. Vsak nacionalni sistem ga ima, izrecnega ali prikritega, in če poznate lokalno številko, natanko veste, kako ovrednotiti trditev o zdravstveni vrednosti:

| Organ | Prag (po raziskavi, 2024–2025) |
|---|---|
| NICE (Anglija) | 20.000–30.000 £ na QALY; empirični povprečni odločitveni prag ≈ 24.400 £ (2022–24); modifikatorji resnosti dvignejo dejanski strop na ~36–51 tisoč £; visoko specializirane tehnologije do 100 tisoč £ in več |
| ICER (ZDA, nevladni) | cenovna merila 100.000–150.000 $ na QALY/evLYG; poroča razpon 50–200 tisoč $ |
| Kanada (CADTH / CDA-AMC) | delovni prag ≈ 50.000 CAD$ na QALY |
| WHO-CHOICE (zgodovinski, globalni) | 1–3× BDP na prebivalca na preprečeni DALY (danes odsvetovano kot pregrobo) |
| Empirična ponudbena stran v ZK (Claxton in sod.) | ≈ 13.000 £ na QALY, dejansko izrinjen na robu NHS |

## Matematika

Prag λ vstopa v vsako odločitveno pravilo:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Dve teoriji o tem, kaj λ *je*:

- **Stran povpraševanja**: koliko je družba pripravljena plačati za zdravje (vrednostna sodba).
- **Stran ponudbe**: zdravje, ki ga proračun na robu trenutno ustvarja (empirična količina — Claxtonovih ~13 tisoč £/QALY). Če λ, uporabljena pri odločanju, presega vrednost na strani ponudbe, odobritev nove tehnologije izrine več zdravja, kot ga doda.

## Praktični primer

Vaša digitalna terapija prinese 0,05 QALY na zdravljenega bolnika pri neto strošku (cena minus odbitki) 800 £.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- Anglija: pod 20 tisoč £ → financirati. Najvišja zagovorljiva cena: pri λ = 20.000 £ je price_max = 0,05 × 20.000 + odbitki = 1.000 £ + odbitki.
- Ameriški komercialni okvir pri 150 tisoč $/QALY: cena na podlagi vrednosti je precej višja.
- Prag države z BDP na prebivalca 4.000 $: isti izdelek mora neto stati manj kot ~200 $.

Isti izdelek, trije trgi, tri cene — prag *je* cenovni model. To je določanje cen na podlagi vrednosti, izvedeno nazaj iz λ.

## Povezava s programskim inženirstvom

Vsaka inženirska organizacija ima prikrito λ: mejo, pri kateri financira orodja na prihranjeno inženirsko uro. Če jo izrazite izrecno — „financiramo vse pod 40 £ na verodostojno prihranjeno inženirsko uro“ —, omogočite primerjavo naložb v platforme v obliki lestvice, natanko tako kot lestvice stroškov na QALY razvrščajo zdravstveno porabo. Prenese se tudi nauk ponudbene strani: vaša resnična notranja λ je to, kar vaš *trenutni* zaostanek ustvarja na robu, ne to, kar vodstvo pravi, da je vreden čas.

## Pasti

- **Nakupovanje pragov** med jurisdikcijami ali navajanje stropa HST za običajen izdelek.
- **Obravnavanje λ kot najnižje cene**: preseči prag je nujno, ne zadostno — [vpliv na proračun](../analiza-vpliva-na-proračun/) lahko še vedno potopi izdelek, ki je na enoto cenovno sprejemljiv.
- **Prezrtje, da se pragovi premikajo**: modifikatorji resnosti NICE (2022) in redni pregledi spreminjajo dejansko λ; trditve datirajte.
- **Primerjava ICER s pragom v drugi valuti brez predhodne pretvorbe**: glejte [primerjavo ICER med valutami](../primerjava-icer-med-valutami/) — metoda pretvorbe (pariteta kupne moči ali tržni tečaj) je metodološko pomembna, ne podrobnost zaokroževanja.
- **Mešanje vrednotenja na podlagi λ s tradicijo VSL/VPF s trga dela**: izhajata iz različnih teoretskih tradicij (metodologija, omejena z zdravstvenim proračunom, nasproti razkritim preferencam iz kompromisov med plačo in tveganjem) in nista vedno združljivi — za alternativni pristop vrednotenja življenja z razkritimi preferencami glejte [vrednost statističnega življenja](../vrednost-statističnega-življenja/).

## Viri

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
