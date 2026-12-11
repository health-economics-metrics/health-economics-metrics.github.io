# Pagsusuri ng Pagpapaliit ng Gastos (CMA)

Gastos lang ang ikinukumpara ng CMA at pinipili ang pinakamura — lehitimo *lamang* kapag napatunayang magkatumbas ang kinalabasan ng mga alternatibo.

## Bakit ito mahalaga

CMA ang pinakasimple at pinaka-inaabusong pagsusuri. Ang pahayag ng pagkakatumbas ang gumagawa ng lahat: kung talagang walang pagkakaiba ang kinalabasan (biosimilar laban sa orihinal; dalawang supplier ng parehong serbisyong tumutugon sa iisang espesipikasyon), gastos lang ang tanong at tama ang CMA. Nasa *pagpapatunay* ng pagkakatumbas ang higpit — karaniwan sa pamamagitan ng non-inferiority na pag-aaral na may margin na itinakda nang maaga — na siyang eksaktong hakbang na karaniwang nilalaktawan ng mamimili.

## Ang matematika

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

Kung hindi mapatutunayan ang pagkakatumbas, di-balido ang CMA — gamitin ang [CEA](../pagsusuri-ng-pagiging-sulit/)/[CUA](../cost-utility-analysis/).

## Halimbawang kinuwenta

Pumipili ang isang trust sa dalawang platform ng video consultation. Ipinakita ng 3-buwang magkasabay na pilot na 94.1% laban sa 93.8% ang rate ng pagkumpleto, 4.4 laban sa 4.4 ang kasiyahan ng pasyente — pasok sa pinagkasunduang δ na 2 porsiyentong punto. Kinalabasan: magkatumbas. Gastos sa 3 taon:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Panalo ang Platform B nang £50,000 — *kasama* ang mas mataas na gastos ng integrasyon. Kung walang pilot, sa brosyur ng vendor lang nakasalalay ang pahayag ng pagkakatumbas, at ang 1-puntong pagkakaiba sa rate ng pagkumpleto (≈ libo-libong bigong konsultasyon/taon) ay lulunod sa £50,000.

## Kaugnayan sa software engineering

CMA ang pormal na hugis ng pagbili ng commodity: dalawang CI provider na tumutugon sa magkaparehong SLO, dalawang object store na iisa ang espesipikasyon ng durability. Ang aral ng ekonomiyang pangkalusugan ay ang *pagkakasunod-sunod*: patunayan muna ang pagkakatumbas (benchmark sa iyong workload, pilot laban sa iyong SLO, margin na pinagkasunduan nang maaga), saka ikumpara ang kabuuang gastos kasama ang migration. Ang "halos pareho lang sila, mas mura ang B" nang walang unang hakbang ang paraan kung paano nakabibili ang organisasyon ng tool na 10% mas mura at 40% mas masama. Kaakibat: kapag presyo ang idinidiin ng vendor, ipapahayag sa kanila ang pagkakatumbas — may bisa rin iyon sa kabilang direksiyon.

## Mga patibong

- **Ipinagpalagay na pagkakatumbas** — ang pangunahing kasalanan; ang kawalan ng ebidensiya ng pagkakaiba ay hindi ebidensiya ng pagkakatumbas ("ipinakikita" ng kulang sa lakas na pilot ang pagkakatumbas nang libre).
- **Pag-alis ng gastos sa paglipat** — kabilang sa panig ng gastos ang migration, muling pagsasanay, at magkasabay na pagpapatakbo.
- **Pagkakatumbas sa maling kinalabasan**: magkatumbas sa nasukat, magkaiba sa mahalaga (accessibility, tail latency, paglabas ng datos).

## Mga sanggunian

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
