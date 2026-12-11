# Saklaw ng Panahon

Ang saklaw ng panahon (time horizon) ay ang panahong binibilang ng pagsusuri ang mga gastos at epekto. Dapat itong sapat na mahaba para masaklaw ang lahat ng makabuluhang pagkakaiba ng mga opsiyong pinaghahambing.

## Bakit ito mahalaga

Kapag maikli ang saklaw, nakakaligtaan mo ang mga huling benepisyo (pag-iwas) at huling gastos (pagpapanatili). Kapag sobrang haba, nalulunod ang lahat sa kawalang-katiyakan. Madalas gumamit ang health technology assessment ng **panghabambuhay** na saklaw para sa mga gamot na may epekto sa pagkamatay; sadyang gumagamit ang [pagsusuri ng epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) ng maikling saklaw na **1–5 taon** dahil ang tanong nito ay kakayahang bayaran, hindi halaga. Ang saklaw ay idinedeklarang pasya sa pagmomodelo, at ang magkakaibang saklaw ay klasikong paraan ng pandaraya sa paghahambing.

## Ang matematika

Ang saklaw ang itaas na hangganan ng pagsusuma sa anumang ebalwasyon:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Dapat iulat ang resulta kasama ang saklaw, at mainam kung ipakita sa maraming saklaw.

## Halimbawang kinuwenta

Ang isang sistema ng elektronikong reseta ay nagkakahalaga ng £2 milyon sa pagpapatupad at £200,000/taon sa pagpapatakbo. Pinipigilan nito ang mga pagkakamali sa gamot na nagkakahalaga ng £600,000/taon (gastos sa paggamot ng naiwasang pinsala).

Netong benepisyo ayon sa saklaw (walang diskuwento, para malinaw):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

"Bumabagsak" ang sistema sa anumang saklaw na wala pang 5 taon at "nagtatagumpay" sa 10. Wala sa dalawa ang tunay na sagot; ang tapat na ulat ay nagsasabi ng break-even at binibigyang-katwiran ang saklaw ayon sa haba ng buhay ng sistema (gaano katagal bago palitan?).

## Kaugnayan sa software engineering

- Ang mga **pagsubok ng tool na sinukat sa isang sprint** ay laging nakakaligtaan ang pagbaba dahil sa pagkatuto (gastos sa unahan) at ang pangmatagalang pagpapanatili (gastos sa huli). Ang mga pilot ng AI coding assistant na sinukat sa ikalawang linggo ay nahuhuli ang rurok ng pagkabago, hindi ang tuluy-tuloy na kalagayan.
- **Haba ng kontrata ≠ saklaw ng benepisyo.** Maaari pa ring suriin ang 1-taong kontratang SaaS sa loob ng 5 taon kung makatotohanang aasahan mong ire-renew — pero sabihin mo.
- Ang **mga kaso ng pagpapalit ng lumang sistema** ay dapat umabot sa kapani-paniwalang katapusan ng buhay ng lumang sistema, hindi sa kung anong bilog na bilang.

## Mga patibong

- **Pamimili ng saklaw**: pagpili ng saklaw na magpapanalo sa iyong opsiyon. Iparehistro ang saklaw bago kuwentahin ang resulta.
- **Magkakaibang saklaw para sa magkakaibang opsiyon** sa iisang paghahambing.
- **Panghabambuhay na saklaw na walang diskuwento o pagsusuri ng kawalang-katiyakan** — kathang-isip ang benepisyo sa ika-30 taon sa buong halaga. Ipares ang mahahabang saklaw sa [pagsusuri ng sensibilidad](../pagsusuri-ng-sensibilidad/).

## Mga sanggunian

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
