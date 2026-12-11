# Regulatoryong Ebalwasyon ng AI

Ang mga balangkas ng regulasyong namamahala sa AI sa pangangalagang pangkalusugan — ang rehimeng Software as a Medical Device (SaMD) ng FDA na may **Predetermined Change Control Plan (PCCP)**, at mga programa ng ebalwasyon sa totoong mundo gaya ng NHS AI in Health and Care Award — at kung ano ang gastos at pinahihintulutan nila sa ekonomiya.

## Bakit ito mahalaga

Tinutukoy ng regulasyon ang **gastos sa ebidensiya ng pagpasok sa pamilihan** at ang **gastos ng bawat susunod na pagbabago ng modelo** — para sa produktong AI, madalas mas mahalaga ang ikalawa. Brutal sa ekonomiya ang tuluy-tuloy na pagpapahusay sa tradisyonal na paraan ng FDA (i-lock ang modelo; muling magpa-clear sa pagbabago). Binago ng **gabay sa PCCP (pinal noong Disyembre 2024)** ang ekonomiya: maaaring paunang ipaawtorisa ng tagagawa ang *tinukoy* na mga pagbabago ng modelo sa hinaharap — paglalarawan ng planong pagbabago, protokol ng pagbabago (paano pagtitibayin ang bawat isa), at pagtatasa ng epekto — para maipadala ang pinahintulutang pagpapahusay nang walang bagong pagsusumite. Mahigit 1,000 aparatong may AI ang may awtorisasyon ng FDA; sinisiyasat na rin ngayon ng FDA ang pagsubaybay sa pagganap sa totoong mundo (sukatang itinakda nang maaga: baseline na rate ng FP/FN, drift ng kalibrasyon, palatandaan ng paglipat ng domain).

## Ang matematika

Ang PCCP ay ekonomiya ng [DORA lead time](../mga-sukatang-dora/) na inilapat sa mga reguladong modelo:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

Sa huwaran ng NHS AI Award, mas malawak sa katumpakan ang hanay ng sukatan: tinatasa ng mga independiyenteng ebalwasyon sa totoong mundo ang klinikal na pagganap, epekto sa daloy/pagpapatupad, at epektong pang-ekonomiya — ang buong daluyan na [efficacy → effectiveness → pagiging sulit](../produktibidad-ng-developer-sa-ai/) na ginawang institusyon.

## Halimbawang kinuwenta

Nagpaplano ang vendor ng radiology AI ng quarterly na pagpapahusay ng modelo sa loob ng 3 taon (12 update):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

Pagkilala ng regulasyon ang PCCP na **may klinikal na halaga ang dalas ng deployment** — ang pangunahing tanikala ng sanhi ng repo, inendorso ng regulator.

## Kaugnayan sa software engineering

Problema sa software ang mahusay na pag-inhinyero ng PCCP: mga suite ng ebalwasyong itinakda nang maaga, bersiyonadong dataset, awtomatikong daluyan ng beripikasyon, pagsubaybay sa drift — reguladong pinsan ng continuous deployment, kung saan napatunayang protokol ang "deploy gate" sa halip na code review. Mura ang PCCP sa mga koponang may hinog na imprastruktura ng eval ([mga sukatan ng kalidad ng AI](../mga-sukatan-ng-kalidad-ng-ai/)); natutuklasan ng wala na limitasyon ng pagkahinog ng inhinyeriya pala ang limitasyon ng regulasyon. Para sa produktong pumapasok sa NHS, ang kahanay na patong ay DTAC (klinikal na kaligtasan, proteksiyon ng datos, interoperability) dagdag ang mga antas ng ebidensiya ng [NICE ESF](../nice-evidence-standards-framework/) — badyetan lahat bilang [TCO](../kabuuang-gastos-ng-pagmamay-ari/) ng pagpasok sa pamilihan.

## Mga patibong

- **Pangarap na pagpapalawak ng saklaw ng PCCP**: mga *tinukoy* na uri lang ng pagbabago ang paunang awtorisado; kailangan pa rin ng buong pagsusuri ang pagbabago ng arkitektura o bagong nilalayong gamit.
- **Drift sa totoong mundo na di-sinusubaybayan**: awtorisasyon sa pagganap sa paglulunsad + tahimik na drift ng populasyon = produktong gumaganap sa labas ng pinahintulutang saklaw; kapwa inaasahan ng regulator at pagtatanggol sa sarili ang pagsubaybay.
- **Pagkalito sa clearance at halaga**: hindi nangangahulugang may magbabayad ang clearance ng FDA/UKCA — iyon ang hadlang ng [HTA](../pagtatasa-ng-teknolohiyang-pangkalusugan/), hiwalay na pinatatakbo.

## Mga sanggunian

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
