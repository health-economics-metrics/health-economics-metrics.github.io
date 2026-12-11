# Regulativno vrednotenje UI

Regulativni okviri, ki urejajo UI v zdravstvu — režim FDA za programsko opremo kot medicinski pripomoček (SaMD) z **vnaprej določenimi načrti nadzora sprememb (PCCP)** in programi vrednotenja v resničnem svetu, kot je nagrada NHS AI in Health and Care Award — ter kaj ekonomsko stanejo in omogočajo.

## Zakaj je to pomembno

Regulacija določa tako **dokazni strošek vstopa na trg** kot **strošek vsake poznejše posodobitve modela** — pri izdelkih UI je drugo pogosto pomembnejše. Zaradi tradicionalnega načina FDA (zakleni model; za spremembe znova pridobi odobritev) je bilo nenehno izboljševanje ekonomsko kruto. **Smernice PCCP (dokončane decembra 2024)** so ekonomiko spremenile: proizvajalec lahko vnaprej pridobi dovoljenje za *določene* prihodnje posodobitve modela — opis načrtovanih sprememb, protokol sprememb (kako bo vsaka preverjena) in oceno vpliva —, tako da dovoljene izboljšave izidejo brez nove vloge. Odobritev FDA ima več kot 1.000 pripomočkov z UI; FDA zdaj preučuje tudi spremljanje delovanja v resničnem svetu (vnaprej določene metrike: izhodiščni deleži lažnih pozitivov in negativov, odmik kalibracije, kazalniki premika področja).

## Matematika

PCCP je ekonomika [časa dobave po DORA](../metrike-dora/), uporabljena na reguliranih modelih:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

Pri vzorcu nagrade NHS za UI je nabor metrik širši od točnosti: neodvisna vrednotenja v resničnem svetu ocenjujejo klinično delovanje, učinke na delovni tok in uvedbo ter ekonomski vpliv — celoten institucionaliziran cevovod [učinkovitost → uspešnost → stroškovna učinkovitost](../produktivnost-razvijalcev-z-ui/).

## Praktični primer

Dobavitelj UI za radiologijo načrtuje četrtletne izboljšave modela v 3 letih (12 posodobitev):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP je regulativno priznanje, da ima **pogostost uvedb klinično vrednost** — osrednja vzročna veriga tega repozitorija, potrjena s strani regulatorja.

## Povezava s programskim inženirstvom

Dobro zasnovati PCCP je programski problem: vnaprej določeni nabori vrednotenj, različicirani podatkovni nabori, samodejni cevovodi validacije, spremljanje odmika — regulirani sorodnik neprekinjene dostave, kjer so „vrata uvedbe“ validiran protokol namesto pregleda kode. Ekipe z zrelo infrastrukturo vrednotenja ([metrike kakovosti UI](../metrike-kakovosti-ui/)) dobijo PCCP poceni; ekipe brez nje odkrijejo, da je regulativna omejitev v resnici omejitev inženirske zrelosti. Pri izdelkih, ki vstopajo v NHS, je vzporedni sklad DTAC (klinična varnost, varstvo podatkov, interoperabilnost) in razredi dokazov [NICE ESF](../okvir-standardov-dokazov-nice/) — vse vključite v proračun kot [TCO](../skupni-strošek-lastništva/) vstopa na trg.

## Pasti

- **Sanje o širjenju obsega PCCP**: vnaprej so dovoljene le *določene* vrste sprememb; spremembe arhitekture ali nove predvidene rabe še vedno zahtevajo popoln pregled.
- **Nespremljan odmik v resničnem svetu**: odobritev pri delovanju ob zagonu + tihi odmik populacije = izdelek, ki deluje zunaj odobrenega okvira; spremljanje je regulativno pričakovanje in samoobramba.
- **Zamenjava odobritve z vrednostjo**: odobritev FDA/UKCA ≠ kdo bo plačal — to je ovira [HTA](../vrednotenje-zdravstvenih-tehnologij/), ki se teče posebej.

## Viri

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
