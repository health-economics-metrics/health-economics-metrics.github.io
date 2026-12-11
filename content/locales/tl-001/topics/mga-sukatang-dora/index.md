# Mga Sukatang DORA

Ang mga sukatang DORA (DevOps Research and Assessment) ay apat na sukat ng pagganap sa paghahatid ng software — dalas ng deployment, lead time ng pagbabago, change failure rate, at oras ng pagbawi sa bigong deployment — dagdag ang pagiging maaasahan bilang ikalima. Sila ang pinakanapatunayang batayan ng paghahatid sa larangan, at bawat isa ay may tuwirang basa sa ekonomiyang pangkalusugan.

## Bakit ito mahalaga

Iniuugnay ng isang dekadang pananaliksik ng DORA ang mga sukatang ito sa pagganap ng organisasyon. Mga pangkat sa ulat ng 2024: nagde-deploy kapag kailangan (maraming beses/araw) ang mga **elite**, wala pang isang araw mula commit hanggang production, ~5% ng pagbabago ang bumabagsak, at nakababawi sa loob ng isang oras; buwanan o mas madalang mag-deploy ang mga **mahina**, inaabot ng buwan, ~40% ng pagbabago ang bumabagsak, at linggo ang pagbawi. Para sa sistemang pangkalusugan, hindi ito palamuting bilang ng IT: tinutukoy nito kung gaano kabilis umaabot sa pasyente ang klinikal na halaga at gaanong panganib ang dala ng bawat pagbabago.

## Ang matematika

```
Deployment frequency    = production deployments / time
Lead time for changes   = t(deploy) − t(commit), median
Change failure rate     = failed changes / total changes × 100
Recovery time (MTTR)    = t(restored) − t(failure), median
Reliability             = SLO attainment (availability, latency, correctness)
```

Mga salin sa ekonomiyang pangkalusugan:

```
Lead time     → cost-of-delay.md: weeks in the pipeline × CoD (£ or QALYs/week)
Failure rate  → adverse-event rate of software change: CFR × cost per incident
Recovery time → downtime harm: MTTR × (lost clinical activity + safety exposure)/hr
Reliability   → benefit discount: a service at 99% availability delivers ≈ 0.99
                of its modelled benefit — the software analogue of adherence
```

## Halimbawang kinuwenta

Koponan ng software sa daloy ng pasyente ng isang trust, bago at pagkatapos ng puhunan sa delivery engineering:

```
                    Before      After
Deploys             monthly     weekly
Lead time           6 weeks     4 days
CFR                 25%         8%
MTTR                2 days      2 hours
```

Nagpapadala ang koponan ng ~30 pagpapahusay/taon na may average na halagang £4,000/linggo bawat isa ([CoD](../gastos-ng-pagkaantala/)). Hinihila pasulong ng pagbawas ng lead time na ~5.4 linggo ang daloy ng benepisyo ng bawat isa: 30 × 5.4 × 4,000 ≈ **£648,000/taon** na halagang mas maagang naihatid. Pagbuti ng CFR: 30 × (0.25 − 0.08) = ~5 mas kaunting bigong pagbabago/taon × £15,000 average na gastos ng insidente (downtime ng klinikal na sistema, pag-aayos) = **£76,500/taon**. Pinahahalagahan ang puhunan sa paghahatid sa parehong salapi ng anumang klinikal na interbensiyon.

## Kaugnayan sa software engineering

Ito *na* ang panig ng software — ang koneksiyong sulit sabihin ay ang pabaligtad na pagmamapa: ang mga sukatang DORA ay mga sukatang operasyonal ng ospital na iba ang suot. Lead time ↔ [pagsangguni hanggang gamutan](../mula-pagsangguni-hanggang-gamutan/); change failure rate ↔ [muling pagpapaospital](../rate-ng-muling-pagpapaospital/) (trabahong bumalik); MTTR ↔ tugon sa emergency; dalas ng deployment ↔ dami ng klinika. Nalilipat sa magkabilang direksiyon ang mga paraan ng pagpapahusay dahil parehong sistema ng pila sa ilalim ng limitasyon sa kaligtasan. Pansinin din ang natuklasan ng DORA 2025 sa AI: kaugnay na ngayon ng mas mataas na throughput pero *mas masamang* katatagan ang paggamit ng AI — interbensiyong may bisa at side effect, na humihingi ng mismong pagsusuri ng netong benepisyo na itinuturo ng repo na ito (tingnan ang [produktibidad ng developer sa AI](../produktibidad-ng-developer-sa-ai/)).

## Mga patibong

- **Pandaraya sa sukatan**: bilang ng deploy na pinalobo ng walang-lamang release; CFR na pinababa sa hindi pagbibilang ng hotfix bilang bigo. Tukuyin nang tumpak ang mga pangyayari, gaya ng pagtukoy ng HTA sa endpoint.
- **League table sa mga koponan**: mga gawi ang inihahambing ng pangkat ng DORA, hindi mga koponang magkaiba ang panganib; maaaring ang "high" ang pinakamainam sa klinikal na sistema kung saan padaskol ang "elite."
- **Pag-optimize ng isang sukatan**: ang bilis na walang CFR/pagiging maaasahan ang palitan ng throughput at katatagan — laging iulat ang apat nang magkasama ([talahanayang cost-consequence](../cost-consequence-analysis/) ang mga ito, hindi marka).

## Mga sanggunian

- DORA research and reports. <https://dora.dev/>
- 2024 DORA benchmarks summary. <https://octopus.com/devops/metrics/dora-metrics/>
- DORA 2025 State of AI-assisted Software Development. <https://dora.dev/dora-report-2025/>
