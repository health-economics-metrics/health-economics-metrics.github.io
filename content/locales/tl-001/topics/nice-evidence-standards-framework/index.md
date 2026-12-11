# NICE Evidence Standards Framework (ESF)

Ang ESF ay balangkas ng NICE na nagtatakda kung **gaano karaming ebidensiya ang kailangan ng digital health technology, ayon sa panganib nito**. Ito ang pinakamalapit sa opisyal na sagot sa "ano ang dapat naming patunayan bago bilhin ng NHS ang app namin?"

## Bakit ito mahalaga

Inuuri ng ESF (unang inilabas 2019, binago 2022 para sakupin ang AI at adaptive na algoritmo) ang mga digital health technology sa mga antas ayon sa klinikal na tungkulin, na may **naiipong** pamantayan ng ebidensiya — 21 pamantayan sa 5 pangkat (salik ng disenyo, halaga, pagganap/bisa, epektong pang-ekonomiya, deployment):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

Para sa ebidensiyang pang-ekonomiya, tinatanggap ang [cost-consequence analysis](../cost-consequence-analysis/) sa karamihan ng antas; inaasahan ang [cost-utility analysis](../cost-utility-analysis/) sa pinakamataas na panganib. Tinutukoy ng ESF ang **gastos sa ebidensiya ng pagpasok sa pamilihan** — badyetan ito gaya ng anumang gastos sa pagbuo.

## Ang matematika

Walang pormula — talahanayan ng pasya. Komersiyal ang gumaganang kuwenta:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Halimbawang kinuwenta

Isinasaalang-alang ng gumagawa ng app ng paalala sa gamot ang pagdaragdag ng feature na rekomendasyon sa pagbabago ng dosis.

- Bilang app ng paalala: **Antas B** — sapat ang cohort study na nagpapakita ng pagbuti ng pagsunod.
- May rekomendasyon sa dosis: **Antas C** — ebidensiya ng paghahambing na bisa (malamang RCT laban sa karaniwang pangangalaga) dagdag ang pagsusuring pang-ekonomiya.

Kung £600k ang RCT at £200k/taon ang dagdag na kita ng feature sa dosis, kailangang manatiling mahalaga ang feature nang 3+ taon bago mabawi ang gastos sa ebidensiya — pasya sa produktong lubos na nag-iiba ang itsura kapag pinresyuhan ang antas ng ESF. Maraming koponan ang nagpapadala ng produktong Antas B at isinasayugto ang pahayag na Antas C sa pondo.

## Kaugnayan sa software engineering

Ang ESF ang pinakanalilipat na huwaran ng pamamahala sa repo na ito: **kahingiang ebidensiya ayon sa antas ng panganib para sa paggamit ng tool**. Panloob na bersiyon: demo lang ang kailangan ng code formatter (Antas A); nasukat na pilot ang kailangan ng tool ng produktibidad na nag-aangkin ng natipid na oras (Antas B); ebidensiyang antas-kontroladong-pagsubok bago ipakalat sa buong organisasyon ang kailangan ng AI gate na kusang humaharang ng deploy o sumusulat ng klinikal na code (Antas C). Pinipigilan ng proporsiyonal na ebidensiya ang dalawang pagkabigo — burokrasyang sumasakal sa maliliit na tool, at kutob na nagpapadala ng mabigat ang kahihinatnan. Tingnan din ang [DiGA fast-track](../ang-diga-fast-track-ng-germany/) para sa kapupunang "pansamantalang paggamit na may deadline ng ebidensiya."

## Mga patibong

- **Maling pag-uuri ng antas dahil sa pag-asa** — inuuri ng regulator at mamimili ang *ginagawa* ng produkto, hindi ang sinasabi ng marketing.
- **Ebidensiyang binuo pagkatapos ng produkto**: mabagal at madalas imposibleng idikit ang RCT sa naipadalang produkto na walang instrumentasyon o equipoise.
- **Pagtugon sa ESF at pagkalimot sa iba**: katabi ng ESF ang DTAC (klinikal na kaligtasan, proteksiyon ng datos, interoperability) at, para sa AI, clearance ng regulator — tingnan ang [regulatoryong ebalwasyon ng AI](../regulatoryong-ebalwasyon-ng-ai/).

## Mga sanggunian

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
