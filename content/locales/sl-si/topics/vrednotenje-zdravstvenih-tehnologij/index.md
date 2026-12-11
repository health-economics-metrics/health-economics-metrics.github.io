# Vrednotenje zdravstvenih tehnologij (HTA)

HTA je formalen, institucionaliziran postopek, s katerim zdravstveni sistemi odločajo, ali je za tehnologijo — zdravilo, pripomoček ali programsko opremo — vredno plačati. Dokaze o klinični učinkovitosti združuje z ekonomskim vrednotenjem po objavljeni, obvezni metodologiji.

## Zakaj je to pomembno

Če prodajate nacionalni zdravstveni službi, lahko organ HTA dobesedno odloči o vašem dostopu do trga. Poznati lokalni postopek pomeni poznati svojega resničnega regulatorja vrednosti:

- **NICE (Anglija)**: zakonske presoje po določenem *referenčnem primeru* — QALY iz [EQ-5D](../eq-5d/), [perspektiva](../perspektiva-analize/) NHS+PSS, [diskontiranje](../diskontiranje-in-časovna-preferenca/) po 3,5 %, obvezna [PSA](../verjetnostna-analiza-občutljivosti/) — presojano po 20–30 tisoč £/QALY z [modifikatorji resnosti](../primanjkljaj-qaly-in-modifikatorji-resnosti/); visoko specializirane tehnologije do 100 tisoč £ in več z uteževanjem.
- **ICER (ZDA, nevladni)**: poročila o dokazih z *merilom cene za zdravstveno korist* — ceno, pri kateri bi bil izdelek stroškovno učinkovit pri 100.000–150.000 $ na QALY/evLYG — ki se uporablja kot pogajalski vzvod; poleg tega „opozorila o cenovni dostopnosti“ glede vpliva na proračun.
- **Kanada (CADTH → CDA-AMC)**: pregledi za povračilo pri ≈50 tisoč CAD$/QALY; zgodovinsko so pri ~95 % vlog zahtevali znižanje cene.

## Matematika

Moč HTA ni formula, temveč **predpisana metoda**: vsaka vloga izračuna isti [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/) po istih pravilih referenčnega primera, zato so rezultati primerljivi med izdelki in leti. Referenčni primer določa mero izida, instrument koristnosti, perspektivo, izbiro primerjalnika, diskontno stopnjo, časovni horizont in analizo negotovosti — in tako odvzame vsako prostostno stopnjo, ki bi jo vlagatelj lahko prirejal.

## Praktični primer

Digitalna terapija gre v vrednotenje po vzoru NICE:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

Vlagateljeva lastna prednostna analiza je pokazala 9.000 £/QALY; referenčni primer jo je z vsiljenim poštenim primerjalnikom potisnil na 15.000 £. Ta vrzel je *razlog*, da referenčni primeri obstajajo.

## Povezava s programskim inženirstvom

Prenosljiv izdelek je **notranji referenčni primer**: ena predpisana metoda za vse poslovne utemeljitve orodij in platform — naveden primerjalnik, standardni stroški na enoto (za vzorec glejte [nacionalno tarifo in stroške na enoto](../nacionalna-tarifa-in-stroški-na-enoto/)), fiksna diskontna stopnja, obvezna analiza občutljivosti, standardna predloga. „Dosje AMCP za orodja“, predložen svetu platforme, naredi predloge primerljive in prirejanje vidno, natanko tako kot HTA pri zdravilih. Začnite manjše kot NICE: dvostranska predloga in objavljen cenik premagata popolno odsotnost standarda.

Kako se večciklični model HTA dejansko simulira po kohortah in ciklih, glejte v [simulaciji Markovove kohorte](../simulacija-markovove-kohorte/).

## Pasti

- **Obravnavanje HTA kot formalnosti po regulativni odobritvi** — oznaka CE/UKCA/FDA pove, da je izdelek varen; HTA odloči, ali ga je *vredno kupiti*. Druga ovira, drugi dokazi.
- **Gradnja ekonomskega modela po študiji** — ustvarjanje dokazov je treba zasnovati vzvratno iz zahtev referenčnega primera.
- **Prezrtje razlik med jurisdikcijami**: ICER, ki se v ZDA financira pri 120 tisoč $/QALY, pri NICE s 30 tisoč £ pade; dokaze in cene načrtujte po trgih.

## Viri

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
