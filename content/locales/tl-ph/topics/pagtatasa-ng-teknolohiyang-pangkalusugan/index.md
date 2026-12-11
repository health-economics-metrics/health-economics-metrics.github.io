# Pagtatasa ng Teknolohiyang Pangkalusugan (HTA)

Ang HTA ay pormal at institusyonal na proseso kung paano nagpapasya ang sistemang pangkalusugan kung sulit bayaran ang isang teknolohiya — gamot, aparato, o software. Pinagsasama nito ang ebidensiya ng klinikal na bisa at pang-ekonomiyang ebalwasyon sa ilalim ng nailathala at sapilitang metodolohiya.

## Bakit ito mahalaga

Kung nagbebenta ka sa pambansang serbisyong pangkalusugan, maaaring literal na pasyahan ng lupon ng HTA ang akses mo sa pamilihan. Ang pag-alam sa lokal na proseso ay pag-alam sa tunay mong regulator ng halaga:

- **NICE (England)**: statutory na pagtatasa sa ilalim ng tinukoy na *reference case* — QALY mula sa [EQ-5D](../eq-5d/), [pananaw](../pananaw-ng-pagsusuri/) na NHS+PSS, 3.5% [diskuwento](../pagdidiskuwento-at-pagpili-sa-panahon/), kailangan ang [PSA](../probabilistikong-pagsusuri-ng-sensibilidad/) — hinahatulan laban sa £20k–£30k/QALY na may [severity modifier](../kakulangan-sa-qaly-at-mga-severity-modifier/); hanggang £100k+ na may pagtimbang ang mga highly specialized technology.
- **ICER (US, di-pampamahalaan)**: ulat ng ebidensiya na may *batayang presyo ng benepisyong pangkalusugan* — presyo kung saan sulit ang produkto sa $100k–$150k bawat QALY/evLYG — ginagamit bilang pingga sa negosasyon; dagdag ang "affordability alert" sa epekto sa badyet.
- **Canada (CADTH → CDA-AMC)**: pagsusuri ng reimbursement sa ≈CAD$50k/QALY; noon, humiling ng pagbaba ng presyo sa ~95% ng isinumite.

## Ang matematika

Ang lakas ng HTA ay hindi pormula kundi **iniuutos na paraan**: kinukuwenta ng bawat pagsusumite ang parehong [ICER](../incremental-cost-effectiveness-ratio/) sa parehong tuntunin ng reference case, kaya maihahambing ang resulta sa mga produkto at taon. Itinatakda ng reference case ang sukat ng kinalabasan, instrumento ng utility, pananaw, pagpili ng pinaghahambingan, rate ng diskuwento, saklaw ng panahon, at pagsusuri ng kawalang-katiyakan — inaalis ang bawat kalayaang madadaya ng sponsor.

## Halimbawang kinuwenta

Nagsumite ang isang digital therapeutic sa ebalwasyong estilong NICE:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

£9,000/QALY ang ipinakita ng sariling piniling pagsusuri ng sponsor; itinulak ito ng reference case sa £15,000 sa pagpilit ng tapat na pinaghahambingan. Ang agwat na iyon *ang dahilan* kung bakit may reference case.

## Kaugnayan sa software engineering

Ang nalilipat na artepakto ay ang **panloob na reference case**: iisang iniuutos na paraan para sa lahat ng business case ng tool/platform — idineklarang pinaghahambingan, pamantayang gastos bawat yunit (tingnan ang [pambansang taripa at gastos bawat yunit](../pambansang-taripa-at-gastos-bawat-yunit/) para sa huwaran), takdang rate ng diskuwento, kailangang pagsusuri ng sensibilidad, pamantayang template. Ang "AMCP-dossier para sa tool" na isinusumite sa konseho ng platform ay nagpapahambing sa mga panukala at naglalantad sa pandaraya, gaya ng ginagawa ng HTA sa medisina. Magsimula nang mas maliit kaysa NICE: mas mabuti ang dalawang-pahinang template at nailathalang aklat ng presyo kaysa walang pamantayan.

Para sa kung paano talaga sinisimulahan nang cohort bawat siklo ang modelong HTA na maraming siklo, tingnan ang [simulasyon ng Markov cohort](../simulasyon-ng-markov-cohort/).

## Mga patibong

- **Pagtrato sa HTA bilang pormalidad pagkatapos ng clearance** — sinasabi ng CE/UKCA/FDA na ligtas ang produkto; pinagpapasyahan ng HTA kung *sulit bilhin*. Ibang hadlang, ibang ebidensiya.
- **Pagbuo ng modelong pang-ekonomiya pagkatapos ng pagsubok** — dapat idisenyo ang pagbuo ng ebidensiya nang paurong mula sa mga kahingian ng reference case.
- **Pagbalewala sa pagkakaiba ng hurisdiksiyon**: ang ICER na mapopondohan sa US sa $120k/QALY ay bumabagsak sa NICE sa £30k; magplano ng ebidensiya at presyo bawat pamilihan.

## Mga sanggunian

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
