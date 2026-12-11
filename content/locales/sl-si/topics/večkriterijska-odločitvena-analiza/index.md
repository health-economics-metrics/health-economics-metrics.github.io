# Večkriterijska odločitvena analiza (MCDA)

Večkriterijska odločitvena analiza (MCDA) je točkovalni model z uteženo vsoto, ki se v vrednotenju zdravstvenih tehnologij uporablja, kadar en sam prag ICER oziroma pripravljenosti za plačilo ne zajame vsega, kar je odločevalcu pomembno: enakost, neizpolnjene potrebe, inovativnost, vpliv na proračun, resnost bolezni. Vsako merilo dobi utež po pomembnosti (pridobljeno od deležnikov, uteži se seštejejo v 1), vsaka možnost dobi normirano oceno po merilu (običajno 0–1), skupna ocena pa je utežena vsota — enaka matematična oblika kot ocenjevalni list za izbiro dobavitelja programske opreme.

## Zakaj je to pomembno

MCDA se uporablja v okvirih, kot je EVIDEM, in pri nekaterih organih HTA za presoje zdravil sirot oziroma redkih bolezni, kjer se strogi prag stroška na QALY šteje za preozkega, da bi zajel vse, kar je pri odločitvi pomembno. Delovna skupina ISPOR za dobre prakse MCDA je formalizirala napotke za zagovorljivo pridobivanje uteži in ocen prav zato, ker je neformalno uteženo odločitev lahko sestaviti in lahko prirediti. Kadar ima zdravstvena tehnologija res razsežnosti vrednosti, ki jih en sam [prag pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/) ne more predstaviti — resnost, inovativnost, enakost —, da MCDA odločevalcem izrecno in preverljivo strukturo za njihovo združevanje namesto neizrečene presoje.

## Matematika

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Praktični primer

Odbor HTA oceni digitalno terapijo po štirih merilih:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Uteži se seštejejo v 1,0 (0,4 + 0,3 + 0,2 + 0,1), ocena MCDA pa je 0,71 (0,32 + 0,15 + 0,18 + 0,06). Odbor 0,71 primerja z vnaprej dogovorjenim pragom ali jo razvrsti med konkurenčne tehnologije, ocenjene enako.

## Povezava s programskim inženirstvom

To je natanko ista matematika kot uteženi ocenjevalni list za izbiro dobavitelja, ocenjevalna matrika javnega razpisa ali točkovni model za določanje prioritet funkcij — glejte [zgraditi ali kupiti](../zgraditi-ali-kupiti/), klasično rabo uteženega ocenjevalnega lista pri nakupu programske opreme. Velja ga primerjati tudi z [WSJF in CD3](../wsjf-in-cd3/): WSJF/CD3 je metoda na podlagi *razmerja* (stroški zamude, deljeni z velikostjo ali trajanjem dela), MCDA pa utežena *vsota*. Sta dva strukturno različna odgovora na „kako razvrstiti konkurenčne možnosti“, in vedeti, katerega odločitev res zahteva — seštevno vrednost po neodvisnih merilih ali gostoto vrednosti na enoto redke zmogljivosti —, je pomembneje od tega, katera formula je videti strožja.

## Pasti

- **Pristranskost pri pridobivanju uteži**: kdor določi uteži, dejansko vnaprej določi vrstni red, zato lahko „formula“ politično ali komercialno odločitev opere v objektiven izračun. Dokumentirajte, kdo je uteži določil in kako.
- **Dvojno štetje merila, zajetega že drugje**: ocenjevanje „stroškovne učinkovitosti“ kot enega merila in *hkrati* ločeno „stroškovnega vpliva“ denar preuteži glede na druga merila, ne da bi to kdo nameraval.
- **Lažna natančnost**: utežena ocena z dvema decimalkama (0,71) daje vtis večje strogosti, kot jo osnovne ocene deležnikov na lestvici 0–10 res podpirajo, o razlikah med ocenjevalci pa se pogosto sploh ne poroča.

## Viri

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
