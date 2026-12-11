# Utang na Teknikal

Ang technical debt ay ang pahiwatig na gastos sa hinaharap ng mga madaliang pasya noon sa codebase: ang utang na gawaing pag-aayos (**principal**) at ang patuloy na hilang idinudulot nito sa paghahatid (**interes**). Ginagawa itong may presyong pananagutan mula sa metapora ng mga paraan ng pagsukat gaya ng SQALE.

## Bakit ito mahalaga

Kapag di-nasukat, reklamo ang tech debt; kapag nasukat, business case. Mga batayan sa industriya (CAST Appmarq, 1,400 app / 550M LOC): noon, ≈ **$3.61 na principal ng utang na teknikal bawat linya ng code**, na ang karaniwang codebase ay may debt ratio na 15–20% ng gastos sa muling pagbuo, laban sa karaniwang antas ng kalusugan na ≤5% (grado "A" ng SonarQube). Tugmang-tugma ang balangkas ng ekonomiyang pangkalusugan: *talamak na kondisyon* ang utang — kung di gagamutin, lumalala, naiipon ang "interes" bilang mas mabagal na paghahatid at mas mataas na depekto, at nakikipag-agawan ang pag-aayos sa kapasidad laban sa feature gaya ng pag-iwas laban sa paggamot.

## Ang matematika

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

Isinasaad ng principal ang pananagutan; **interes** ang gumagawa ng kaso ng puhunan. Masamang palitan ang magbayad ng £500k na principal para makaiwas ng £40k/taon na interes; napakahusay para makaiwas ng £400k/taon.

## Halimbawang kinuwenta

Integration layer ng klinikal na rekord na 400k LOC: principal sa SQALE 3,800 oras × £75 = **£285k**; TDR ≈ 12% (grado C). Nasukat na interes: 40% na mas mahaba ang cycle time at 2× ang change-failure rate ng mga koponang humahawak sa layer kumpara sa baseline ng buong ari-arian. 6,000 oras ng developer/taon ang sinisipsip ng layer:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

Mahalaga ang pagtutok sa hotspot: naiipon ang interes ng utang kung saan rurok ang dalas ng pagbabago × densidad ng utang — walang binibili ang pag-aayos ng utang na bihirang galawin, gaya ng paggamot ng kondisyong hindi kailanman lalala ([ekonomiya ng pag-iwas](../ekonomiya-ng-pag-iwas/)).

## Kaugnayan sa software engineering

Mga angkat mula sa ekonomiyang pangkalusugan na nagpapahusay sa argumento ng tech debt: ipahayag ang ari-arian bilang **imbentaryo ng pasanin** (estilong [DALY](../taon-ng-buhay-na-inayos-sa-kapansanan/) — nasaan ang nawawalang malulusog na taon ng inhinyeriya?); bigyang-katwiran ang pagbabayad gamit ang matematika ng paglala, nang tapat (karaniwang sulit, hindi nakatitipid); timbangin ang pag-aayos ng pinakamalalang sistema ayon sa [kakulangan sa kalubhaan](../kakulangan-sa-qaly-at-mga-severity-modifier/); at isumite ang malalaking panukala ng pag-aayos na may pagsusuri ng offset na pumapasa sa mga tuntunin ng [naiwasang gastos sa kalaunan](../naiwasang-gastos-sa-kalaunan/) — tinimbang sa probabilidad, nadiskuwento, binilang nang minsan.

## Mga patibong

- **Principal lang ang iniuulat**: walang binibigyang-katwiran ang malaking nakakatakot na bilang na walang tantya ng interes.
- **Literal na pagtanggap sa bilang ng utang mula sa tool**: binibilang ng SQALE ang paglabag sa tuntunin; nakakaligtaan ang utang sa arkitektura (ang mahal) at binibilang ang walang kuwenta.
- **Utopiyang walang utang**: hindi sero ang pinakamainam na antas — leverage ang utang; ang tanong ay ang rate ng interes.
- **"Iniiwasan lahat ng muling pagsulat"**: dapat pumasa ang panukalang muling pagsulat sa parehong tuntunin ng offset — counterfactual na gastos, probabilidad, diskuwento.

## Mga sanggunian

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
