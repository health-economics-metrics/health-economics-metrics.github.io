# QALY iztrūkums un smaguma modifikatori

QALY iztrūkums mēra, cik daudz nākotnes veselības slimība atņem pacientiem salīdzinājumā ar vispārējo populāciju. NICE to lieto, lai piemērotu **smaguma modifikatorus**: jo slimāka populācija, jo vērtīgāks katrs iegūtais QALY — līdz 1,7 reizēm virs standarta sliekšņa.

## Kāpēc tas ir svarīgi

Kopš NICE 2022. gada rokasgrāmatas smagums ir skaidrs veselības ieguvumu vērtības reizinātājs, kas aizstāj veco mūža beigu piemaksu. Tehnoloģiju smagai slimībai vērtē pret efektīvo slieksni līdz ~£51 000 par QALY, nevis £30 000. Ja jūsu programmatūra apkalpo smagi skartu populāciju (progresējusi sirds mazspēja, smaga psihiska slimība), smaguma modifikators var būt atšķirība starp finansējamu un nefinansējamu ekonomisko pamatojumu — un, lai to pieprasītu, vajag iztrūkuma matemātiku.

## Matemātika

Divi mēri, aprēķināti atlikušajā mūžā ar pašreizējo aprūpes standartu:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

NICE 2022 svari (piemēro to mēru, kas dod lielāku svaru):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Svars reizina ΔE (vai līdzvērtīgi slieksni): efektīvais λ pie ×1,2 kļūst £24 tūkst.–£36 tūkst., bet pie ×1,7 — £34 tūkst.–£51 tūkst.

## Izstrādāts piemērs

Pacienti ar agresīvu slimību, vidējais vecums 60. Vispārējā populācija 60 gadu vecumā sagaida 14,2 diskontētus QALY; ar šo slimību pašreizējā aprūpē — 2,1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

Jūsu uzraudzības platformas ICER ir £26 000 par QALY — virs standarta £20 tūkst.–£30 tūkst. viduspunkta sprieduma, uz robežas. Ar ×1,2 svaru: efektīvais ICER = 26 000 / 1,2 ≈ **£21 700 par QALY** — komfortabli finansējams. Iztrūkuma aprēķins tikko izkustināja lēmumu.

## Saistība ar programmatūras inženieriju

Smaguma svēršana ir formāla versija tam, ko inženierijas organizācijas dara instinktīvi: vairāk tērē par uzlabojuma vienību sliktākajā stāvoklī esošām sistēmām. Pārnesamais modelis — aprēķiniet katra pakalpojuma "SLO iztrūkumu" (cik tālu zem sagaidāmās veselīgās bāzes tas darbojas, absolūti un proporcionāli) un atbilstoši sveriet uzlabojumu vērtību. Tas ar aritmētiku, nevis argumentiem pamato, kāpēc degošā mantotā sistēma saņem vairāk investīciju par ietaupītu stundu nekā veselīga. Tas nes arī to pašu pārvaldības mācību: publicējiet svarus *pirms* prioritāšu sapulces, citādi katra komanda pieprasīs smagumu.

## Biežākās kļūdas

- **Iztrūkuma rēķināšana pret nepareizu bāzi**: to mēra ar *pašreizējo aprūpes standartu*, nevis neārstētu dabisko norisi.
- **Jutība pret vecumu**: iztrūkums stipri atkarīgs no populācijas vecuma (jaunākiem pacientiem ir vairāk QALY, ko zaudēt → lielāks absolūtais iztrūkums); lietojiet faktiskās ārstētās populācijas vecuma sadalījumu.
- **Pieņēmums, ka modifikators darbojas citur** — tas ir NICE (Anglijas) mehānisms; citas HTA iestādes smagumu apstrādā citādi (vai nemaz).

## Avoti

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
