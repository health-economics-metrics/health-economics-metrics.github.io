# Pag-iwas sa Pagpunta sa Emergency

Binibilang ng pag-iwas sa emergency ang mga pagbisita sa ED (A&amp;E) at emergency na pagpasok na napigilan ng interbensiyon sa unahan — triage app, malayuang pagsubaybay, virtual ward, paglihis sa urgent care. Ginagawa nitong may presyong pahayag ang "nahuli natin nang mas maaga."

## Bakit ito mahalaga

Ang emergency care ang pinakamahal na karaniwang setting ng sistema (nasa saklaw na £250–£400 ang gastos bawat pagbisita sa ED ayon sa National Cost Collection / PSSRU; libo-libo ang emergency na pagpasok), at ang siksikan sa ED ay nagbubunga ng pagkaantala ng ambulansiya at kanseladong elective. Anumang ligtas na lumulutas ng pangangailangan sa unahan — payo sa pag-aalaga sa sarili, same-day na primary care, tugon sa komunidad — ay bumibili sa sistema ng kapasidad sa pinakanahihirapang punto nito. Ito ang karaniwang linya ng benepisyo para sa mga symptom checker, serbisyong triage na estilong 111, at [malayuang pagsubaybay sa pasyente](../ekonomiya-ng-malayuang-pagsubaybay-sa-pasyente/).

## Ang matematika

```
Avoided attendances = population × (baseline rate − intervention rate)
Gross saving        = avoided attendances × unit cost per attendance
                      (+ avoided admissions × admission cost, counted separately)

Net saving          = gross saving − intervention cost − cost of new pathway usage
                      (redirected demand isn't free: a 111 call, a GP slot,
                       a virtual-ward day all have unit costs)
```

Kailangan ng pinaghahambingan ang pahayag ng sanhi: may takbo at pag-iiba ayon sa panahon ang rate ng pagpunta, kaya walang pinatutunayan ang bago/pagkatapos lang.

## Halimbawang kinuwenta

Serbisyo ng malayuang pagsubaybay sa COPD para sa 3,000 pasyenteng mataas ang panganib. Ipinakikita ng matched-control na ebalwasyon na bumaba ang pagpunta sa ED dahil sa paglala mula 0.9 tungo 0.7 bawat pasyente-taon, at ang emergency na pagpasok mula 0.5 tungo 0.42.

```
Avoided attendances = 3,000 × 0.2  = 600 × £300   = £180,000
Avoided admissions  = 3,000 × 0.08 = 240 × £3,800 = £912,000
Gross                                              £1,092,000/year

Costs: monitoring service £600,000; extra community-nurse responses £150,000
Net ≈ +£342,000/year — plus the QALY gains of exacerbations treated earlier.
```

Pansining nangingibabaw ang linya ng pagpasok: bihirang bayaran ng pag-iwas sa pagbisita lang ang serbisyo ng pagsubaybay; nasa pag-iwas sa *pagpasok* ang pera.

## Kaugnayan sa software engineering

Ito ang **ekonomiya ng pag-iwas sa insidente**. Ang halaga ng observability, canary deploy, at maagang babala ay ang naiwasang "pagpunta sa emergency" — page, war room, sev-1 — bawat isa ay may buong gastos (oras ng inhinyero × rate + epekto sa customer). Parehong tuntunin sa pagmomodelo: i-net ang gastos ng bagong daanan sa unahan (hindi libre ang pag-triage ng alerto), mag-ingat sa pagpapalit (pagkabalisa sa kalusugan, hindi kalusugan, ang alertong lumilikha ng trabaho nang walang napipigilang insidente), at patunayan ang counterfactual gamit ang control (may takbo at bumabalik sa mean ang rate ng insidente ng koponan, gaya ng pagpunta sa ED).

## Mga patibong

- **Pagbabalik sa mean**: kusang bumubuti ang mga pangkat na mataas ang panganib na pinili sa masamang taon; mahalaga ang matched control o disenyong stepped-wedge.
- **Demand na dulot ng suplay**: maaaring *dagdagan* ng madaling digital triage ang kabuuang kontak (bumababa ang hadlang sa paghingi ng tulong) habang bumababa ang bahagi ng ED — bilangin ang kabuuang gastos ng sistema.
- **Pagpapahalaga sa pagbisita sa average cost** gayong hindi bumababa ang takdang gastos ng ED — tingnan ang [marginal laban sa average cost](../marginal-laban-sa-karaniwang-gastos/).

## Mga sanggunian

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
