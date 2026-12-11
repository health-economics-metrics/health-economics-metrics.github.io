# Is-Sena ta' Ħajja Aġġustata skont id-Diżabilità (DALY)

DALY hija sena waħda mitlufa ta' ħajja b'saħħitha — il-mera tan-naħa tal-piż tal-[QALY](../is-sena-ta-ħajja-aġġustata-skont-il-kwalità/). Fejn il-QALYs jgħoddu s-saħħa *miksuba*, id-DALYs jgħoddu s-saħħa *mitlufa* minħabba l-mard; l-interventi jiġu vvalutati bid-DALYs **evitati**.

## Għaliex huwa importanti

Id-DALY hija l-istandard tas-saħħa globali (id-WHO, l-istudju Global Burden of Disease, u l-biċċa l-kbira tal-ministeri tas-saħħa f'pajjiżi bi dħul baxx u medju jippjanaw f'DALYs). Jekk is-softwer tiegħek jimmira lejn sistemi tas-saħħa internazzjonali, donaturi jew programmi allinjati mad-WHO, il-lingwa tal-valur hija DALYs evitati, mhux QALYs miksuba. Il-punt ta' referenza storiku ta' WHO-CHOICE: intervent li jevita DALY għal anqas minn darba l-PDG per capita huwa "kosteffettiv ħafna", 1–3 darbiet il-PDG per capita "kosteffettiv" (id-WHO issa tiskoraġġixxi l-użu riġidu ta' dawn il-faxex, iżda jibqgħu omnipreżenti fil-prattika).

## Il-matematika

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Eżempju maħdum

Pjattaforma ta' tfakkiriet għall-iscreening f'reġjun iżżid is-sejbien bikri ta' marda. Fis-sena tipprevjeni 10 imwiet prematuri (kull wieħed jitlef 20 sena meta mqabbel mal-istennija tal-ħajja standard) u tipprevjeni 200 persuna milli jgħixu sena b'kundizzjoni li l-piż tad-diżabilità tagħha huwa 0.2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

Jekk il-pjattaforma tiswa $600,000 fis-sena biex titħaddem, il-kost għal kull DALY evitata huwa 600,000 / 240 = **$2,500**. F'pajjiż bi PDG per capita ta' $8,000, dan huwa ferm taħt il-punt ta' referenza ta' darba l-PDG — "kosteffettiv ħafna" skont it-termini ta' WHO-CHOICE.

## Rabta mal-inġinerija tas-softwer

- Is-saħħa diġitali mmirata lejn finanzjaturi tas-saħħa globali (Gavi, Global Fund, programmi nazzjonali) għandha tesprimi l-impatt bħala **kost għal kull DALY evitata** — hija l-metrika li r-reviżuri tal-għotjiet diġà jaħsbu biha.
- Id-DALY hija wkoll mudell utli ta' *kontabilità tal-piż* għall-inġinerija: inċidenti, builds instabbli u frizzjoni tal-wirt huma "snin mgħixa b'diżabilità" għal bażi ta' kodiċi — inventarju tal-piż peżat skont it-toil jgħidlek fejn ir-rimedjazzjoni tixtri l-aktar "snin b'saħħithom ta' inġinerija", bl-istess mod li t-tabelli tal-piż tal-GBD jidderieġu l-infiq tas-saħħa.

## Nases komuni

- **QALYs miksuba ≠ DALYs evitati numerikament** — piżijiet differenti, tabelli tal-ħajja differenti, konvenzjonijiet differenti (id-DALYs storikament użaw ponderazzjoni skont l-età u diskontar fi ħdan il-miżura). Tikkonvertix b'mod każwali.
- **Tuża limiti ta' multipli tal-PDG bħala timbru ta' approvazzjoni** — id-WHO stess twissi li jinjoraw il-baġits u l-kost ta' opportunità; ara [il-limiti tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/).
- **Tiddikjara DALYs ta' skala popolazzjoni minn effikaċja għal kull utent** mingħajr ma timmultiplika bl-adozzjoni u l-aderenza — ara [il-firxa u l-ekwità](../il-firxa-u-l-ekwità/).

## Sorsi

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
