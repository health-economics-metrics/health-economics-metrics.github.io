# Il-Valutazzjoni Regolatorja tal-AI

L-oqfsa regolatorji li jiggvernaw l-AI fil-kura tas-saħħa — ir-reġim tal-FDA ta' Softwer bħala Apparat Mediku (SaMD) bi **Pjanijiet ta' Kontroll tal-Bidliet Iddeterminati minn Qabel (PCCPs)**, u programmi ta' evalwazzjoni fid-dinja reali bħall-NHS AI in Health and Care Award — u x'jiswew u x'jippermettu ekonomikament.

## Għaliex huwa importanti

Ir-regolament jiddetermina kemm il-**kost tal-evidenza tad-dħul fis-suq** kif ukoll il-**kost ta' kull aġġornament sussegwenti tal-mudell** — għall-prodotti tal-AI, it-tieni spiss jimporta aktar. Il-modalità tradizzjonali tal-FDA (sakkar il-mudell; erġa' approva għall-bidliet) għamlet it-titjib kontinwu brutali ekonomikament. Il-**gwida PCCP (iffinalizzata Diċembru 2024)** bidlet l-ekonomija: manifattur jista' jawtorizza minn qabel aġġornamenti futuri *speċifikati* tal-mudell — deskrizzjoni tal-modifiki ppjanati, protokoll tal-modifika (kif kull waħda tiġi vvalidata), u valutazzjoni tal-impatt — biex titjib sanzjonat jiġi mibgħut mingħajr sottomissjoni ġdida. Aktar minn 1,000 apparat megħjun mill-AI għandhom awtorizzazzjoni tal-FDA; l-FDA issa tistħarreġ ukoll il-monitoraġġ tal-prestazzjoni fid-dinja reali (metriċi speċifikati minn qabel: rati bażi ta' FP/FN, drift tal-kalibrazzjoni, indikaturi tal-bidla tad-dominju).

## Il-matematika

Il-PCCP hija l-ekonomija tal-[lead time DORA](../il-metriċi-dora/) applikata għal mudelli regolati:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

Għall-mudell tan-NHS AI Award, is-sett ta' metriċi huwa usa' mill-preċiżjoni: evalwazzjonijiet indipendenti fid-dinja reali jivvalutaw il-prestazzjoni klinika, l-effetti tal-fluss tax-xogħol/implimentazzjoni, u l-impatt ekonomiku — il-pipeline sħiħ [effikaċja → effettività → kosteffettività](../il-produttività-tal-iżviluppatur-bl-ai/) istituzzjonalizzat.

## Eżempju maħdum

Bejjiegħ tal-AI għar-radjoloġija jippjana titjib kull kwart tal-mudell fuq 3 snin (12-il aġġornament):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

Il-PCCP hija rikonoxximent regolatorju li **l-frekwenza tad-deployment għandha valur kliniku** — il-katina kawżali ewlenija tar-repożitorju, approvata minn regolatur.

## Rabta mal-inġinerija tas-softwer

L-inġinerija sew tal-PCCP hija problema tas-softwer: suites ta' evalwazzjoni speċifikati minn qabel, settijiet ta' data bil-verżjonijiet, pipelines ta' validazzjoni awtomatizzati, monitoraġġ tad-drift — il-kuġin regolat tad-deployment kontinwu, fejn il-"gate tad-deployment" huwa protokoll ivvalidat minflok reviżjoni tal-kodiċi. Timijiet b'infrastruttura matura tal-evalwazzjoni ([metriċi tal-kwalità tal-AI](../il-metriċi-tal-kwalità-tal-ai/)) jiksbu PCCPs bl-irħis; timijiet mingħajrha jiskopru li l-limitazzjoni regolatorja hija verament limitazzjoni ta' maturità tal-inġinerija. Għall-prodotti li jidħlu fin-NHS, il-munzell parallel huwa DTAC (sigurtà klinika, protezzjoni tad-data, interoperabbiltà) flimkien mal-livelli ta' evidenza ta' [NICE ESF](../il-qafas-tal-istandards-tal-evidenza-ta-nice/) — ibbaġitja kollox bħala [TCO](../il-kost-totali-tas-sjieda/) ta' dħul fis-suq.

## Nases komuni

- **Ħolm ta' espansjoni tal-ambitu tal-PCCP**: tipi *speċifikati* ta' modifiki biss huma awtorizzati minn qabel; bidliet fl-arkitettura jew użi maħsuba ġodda xorta jeħtieġu reviżjoni sħiħa.
- **Drift fid-dinja reali mhux immonitorjat**: awtorizzazzjoni bil-prestazzjoni tat-tnedija + drift siekta tal-popolazzjoni = prodott li jaħdem barra l-envelope approvat; il-monitoraġġ huwa kemm aspettazzjoni regolatorja kif ukoll difiża personali.
- **Tħawwad l-approvazzjoni mal-valur**: approvazzjoni FDA/UKCA ≠ xi ħadd se jħallas — dak huwa l-ostaklu tal-[HTA](../il-valutazzjoni-tat-teknoloġija-tas-saħħa/), li jitmexxa separatament.

## Sorsi

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
