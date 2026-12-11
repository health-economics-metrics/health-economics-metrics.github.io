# EQ-5D

Ang EQ-5D ang pamantayang talatanungan ng EuroQol group para sukatin ang kalidad ng buhay na kaugnay ng kalusugan. Ito ang instrumentong naglalabas ng timbang ng utility sa karamihan ng kuwenta ng [QALY](../taon-ng-buhay-na-inayos-sa-kalidad/) — ito ang pinipiling sukat ng reference case ng NICE para sa matatanda.

## Bakit ito mahalaga

Anumang produktong digital health na gustong mag-angkin ng QALY ay nangangailangan ng utility mula sa napatunayang instrumento, at EQ-5D ang default sa UK at malaking bahagi ng Europa. Sapat itong maikli para isama sa app (5 tanong + biswal na iskala), kaya nakakakolekta ang software ng datos ng kinalabasan na pang-HTA bilang kasamang bunga ng karaniwang paggamit — istrukturang kalamangan kaysa sa mga gamot, na nangangailangan ng hiwalay na pag-aaral.

## Ang matematika

Nagtatanong ang EQ-5D-5L ng isang tanong sa bawat isa sa **5 dimensiyon** — paggalaw, pag-aalaga sa sarili, karaniwang gawain, pananakit/di-ginhawa, pagkabalisa/depresyon — na sinasagot sa **5 antas** (walang problema … matinding problema), at may visual analogue scale na 0–100 (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

Pagkatapos, ang aritmetika ng QALY ay `tagal × utility`.

## Halimbawang kinuwenta

Sinusukat ng app ng rehabilitasyon ng kalamnan at buto ang EQ-5D-5L sa pagsisimula at sa ika-6 na buwan para sa 1,000 user na nakatapos.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Laban sa pagbabago ng control group na 0.03 (likas na paggaling), 0.06 QALY/user ang dagdag na maiuugnay sa app. Sa pera sa £20,000–£30,000/QALY: **£1,200–£1,800 na halaga sa kalusugan bawat user na nakatapos** — ang bilang na sandigan ng negosasyon ng presyo sa nagbabayad. (Karaniwang nasa 0.03–0.08 ang pinakamaliit na mahalagang pagkakaibang klinikal ng EQ-5D index, kaya kapani-paniwala ang 0.06 pero dapat pumasa sa paghahambing sa control; tingnan ang [mga kinalabasang iniulat ng pasyente](../mga-kinalabasang-iniulat-ng-pasyente/).)

## Kaugnayan sa software engineering

- **Isama sa instrumentasyon.** Ilang screen lang ang EQ-5D sa pag-sign up at sa mga follow-up; ebidensiyang pang-HTA ang bunga. Kumuha ng lisensiya sa EuroQol (kailangan, libre para sa ilang gamit).
- **Gamitin ang tamang value set** ng bansang pagdadalhan — magkaibang marka ang parehong sagot sa UK, Germany, at Japan.
- **Aral sa disenyo**: ipinakikita ng EQ-5D kung paanong nagbubunga ng maipaghahambing na iisang index ang maliit na pamantayang survey at nailathalang scoring function. Iyon ang huwaran ng anumang kapani-paniwalang index ng karanasan ng developer — pamantayang instrumento, nailathalang timbang, hindi pakiramdam lang. Tingnan ang [SPACE at DevEx](../space-at-devex/).

## Mga patibong

- **Bago/pagkatapos na walang pinaghahambingan** — pinalalaki ng pagbabalik sa mean at likas na paggaling ang payak na dagdag.
- **Pagkiling sa mga nanatili**: pagsukat lang sa mga user na nagpatuloy (tingnan ang [pagpapanatili at pag-alis](../pagpapanatili-at-pag-alis/)).
- **Paghahalo ng bersiyong 3L at 5L o ng mga value set** sa iba't ibang pag-aaral — sistematikong magkakaiba ang bilang.
- **Epekto ng kisame** sa mga bahagyang apektado: maraming user ang halos 1.0 ang marka sa simula, kaya walang puwang para magpakita ng dagdag.
- **Pagtrato sa value set bilang likas na tama**: ang mga bilang ng utility ay hinango rin sa publiko sa pamamagitan ng time trade-off (o kaugnay na survey na nakabatay sa pagpili) — tingnan ang [Pagkuha ng Utility sa Time Trade-Off (TTO)](../pagkuha-ng-utility-sa-time-trade-off/) kung paano.

## Mga sanggunian

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
