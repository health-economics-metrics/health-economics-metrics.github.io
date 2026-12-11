# Pagsusuri ng Epekto sa Badyet (BIA)

Tinatantya ng BIA ang gagawin ng paggamit ng interbensiyon sa **badyet** ng tiyak na nagbabayad sa susunod na 1–5 taon. *Kakayahang bayaran* ang sinasagot nito; *halaga* ang sinasagot ng pagiging sulit. Maaaring napakahusay ng halaga ng teknolohiya pero di pa rin kayang bayaran — o kayang bayaran pero mababa ang halaga. Parehong kailangan ng seryosong pagtatasa.

## Bakit ito mahalaga

Hindi kailanman "ano ang ICER?" ang tanong ng direktor ng pananalapi — "ano ang gagawin nito sa badyet sa susunod na taon?" Itinatakda ng gabay sa mabuting gawain ng ISPOR (pamantayan ng larangan): sariling pananaw ng nagbabayad, 1–5 taong saklaw, taunang daloy ng pera na *walang diskuwento*, makatotohanang kurba ng paggamit, at kawalang-katiyakan sa senaryo (hindi probabilistiko). Hinihingi ng NICE ang impormasyon sa epekto sa badyet kasabay ng pagiging sulit; ang produktong may pambansang epekto sa badyet na higit sa ~£20M/taon sa England ay nagpapasimula ng komersiyal na negosasyon anuman ang ICER.

## Ang matematika

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Mga pangunahing pili sa pagmomodelo: paglaki ng kuwalipikadong populasyon, kurba ng paggamit (hindi kailanman biglaan), kung ano ang napapalitan ng bagong opsiyon, at anumang demand na *nililikha* nito (mas madaling akses → mas maraming user).

## Halimbawang kinuwenta

Isinasaalang-alang ng nagbabayad na sumasakop sa 2M tao ang digital therapeutic na £300/pasyente/taon; 1.5% ng miyembro ang kuwalipikado (30,000); paggamit na 20% → 40% → 60% sa loob ng 3 taon; pinapalitan ng bawat user ang £120/taon ng ibang pangangalaga.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Kahit napakahusay ng ICER ng produkto na £8,000/QALY, kailangang humanap ang nagbabayad ng £3.24M na *bagong pera* pagsapit ng ikatlong taon — nakakalat nang manipis sa ibang linya ng badyet ang napalitang £120 at hindi lalabas bilang pera (tingnan ang [naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/)). Kaya magkahiwalay na hadlang ang halaga bawat yunit at ang kakayahang bayaran.

## Kaugnayan sa software engineering

BIA ang eksaktong kapupunang nakaharap sa CFO ng pahayag ng ROI bawat puwesto: "sulit ito bawat developer, pero kaya ba ang buong organisasyon ngayong taon ng pananalapi?" Imodelo ang antas ng lisensiya, S-curve ng paggamit, napalitang gastos sa tool na lalabas lang bilang pera kapag talagang natapos ang lumang kontrata, at nalikhang paggamit (mas murang CI → mas maraming CI). Ang paglalahad ng 3-taong talahanayan ng epekto sa badyet kasabay ng ROI ang nagpapakapani-paniwala sa pananalapi ng panukala. Ang paghahati ng nailathalang kabuuan ng epekto sa badyet sa mga site, cohort, o taon ng pananalapi — nang magtugma nang eksakto ang mga bahagi sa nailathalang bilang — ay mismong [eksaktong paglalaan ng gastos hanggang sentimo](../eksaktong-paglalaan-ng-gastos-hanggang-sentimo/); ang pagsuma ng maraming linya na bumubuo sa kabuuan ay [pag-roll up ng gastos na ligtas sa pera](../pag-roll-up-ng-gastos-na-ligtas-sa-pera/).

## Mga patibong

- **Pantasya ng biglaang paggamit**: epekto sa unang taon na kinuwenta sa tuluy-tuloy na antas ng paggamit.
- **Pagbibilang ng napalitang gastos bilang pera** gayong nakakalat na kapasidad ito.
- **Pagbalewala sa nalikhang demand** — pinalalaki ng pagbuti ng akses ang paggamit ng kuwalipikadong populasyon.
- **Pagkalito ng saklaw at diskuwento ng BIA at CEA**: sadyang maikli ang saklaw, walang diskuwento, at tiyak sa nagbabayad ang BIA.

## Mga sanggunian

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
