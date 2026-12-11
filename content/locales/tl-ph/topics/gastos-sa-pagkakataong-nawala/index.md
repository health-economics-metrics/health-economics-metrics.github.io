# Gastos sa Pagkakataong Nawala

Ang gastos sa pagkakataong nawala (opportunity cost) ay ang halaga ng pinakamahusay na alternatibong isinusuko mo kapag inilaan mo ang isang rekurso. Sa isang sistemang pangkalusugan na may takdang badyet, ang paggastos ng £1 milyon sa isang bagay ay nangangahulugang £1 milyong kalusugang *hindi* nalikha sa ibang lugar.

## Bakit ito mahalaga

Ang opportunity cost ang pinakamalalim na ideya sa ekonomiyang pangkalusugan, at ang pinakamadalas laktawan ng mga software engineer. Takda ang badyet sa kalusugan sa anumang taon, kaya hindi kailanman pinopondohan ang bagong teknolohiya mula sa "sobrang" pera — may napapalitan ito. Ang tanong na talagang itinatanong ng nagbabayad ay hindi "mabuti ba ito?" kundi "mas mabuti ba ito kaysa sa kasalukuyang nabibili ng parehong pera?"

Ito ang dahilan kung bakit may mga hangganan ng pagiging sulit (cost-effectiveness threshold): ang hangganan ay tantya ng kalusugang nabibili ng pera sa gilid ng kasalukuyang sistema. Tingnan ang [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/).

## Ang matematika

Walang iisang pormula; ang opportunity cost ay isang disiplina ng paghahambing:

```
Opportunity cost of choosing A = value of best forgone alternative B
Net gain from A = value(A) − value(B)
```

Ang empirikal na batayan: tinantya nina Claxton et al. (2015) na ang NHS ay lumilikha ng isang QALY sa humigit-kumulang **£13,000** sa gilid. Kaya ang £13,000 na ginastos sa teknolohiyang lumilikha ng mas mababa sa isang QALY ay nagpapababa sa kalusugan ng bansa, kahit "gumagana" ang teknolohiya.

## Halimbawang kinuwenta

Kayang pondohan ng badyet sa pagbabago ng isang NHS trust ang eksaktong isa sa mga ito:

- **Opsiyon A**: software sa e-rostering — nakatitipid ng £400,000/taon sa gastos sa ahensiyang tauhan.
- **Opsiyon B**: software sa koordinasyon ng paglabas ng pasyente — nakatitipid ng 2,000 araw-kama/taon. Sa marginal na gastos na mga £150 bawat araw-kamang talagang nalibre, £300,000/taon iyon, bukod pa sa mas maagang paggamot sa mga naghihintay na pasyente.

Ang pagpopondo sa A ay pagsuko sa B. Ang opportunity cost ng A ay ang £300,000 ng B + benepisyo sa pasyente; ang *netong* katwiran para sa A ay ang pagkakaiba lamang, hindi ang pambungad na £400,000. Ang anumang business case na ikinukumpara ang panukala sa "walang gagawin" sa halip na sa pinakamahusay na alternatibo ay pinalalaki ang halaga nito.

## Kaugnayan sa software engineering

Takdang badyet din ang kapasidad ng inhinyeriya — mga puwang sa roadmap, hindi libra. Ang platform team na nagpopondo sa tool A na nakatitipid ng oras ng inhinyero sa £500/oras gayong naihahatid ng tool B ang pareho sa £200/oras ay sumisira ng kapasidad, gaya ng sistemang pangkalusugan na ang pagpopondo sa gamot na £40,000/QALY ay pumapalit sa pangangalagang £13,000/QALY. Tuwirang nalilipat ang disiplina:

- Laging pangalanan ang pinaghahambingan ("kumpara sa ano?").
- Pahalagahan ang oras ng inhinyero ayon sa kung ano ang malilikha nito, hindi sa suweldo lamang.
- Ituring ang "may natitira pa kaming badyet" bilang simula ng pagsusuri, hindi wakas.

## Mga patibong

- **Paghahambing sa wala.** Ang tamang pinaghahambingan ay ang susunod na pinakamahusay na gamit ng pera, na bihirang "walang gagawin."
- **Pag-aakalang walang opportunity cost ang natipid na oras.** May halaga lang ang natipid na oras kung ililipat sa mahalagang gawain — tingnan ang [pagtitipid na naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).
- **Pagbalewala sa pagpapalit.** Halos hindi kailanman totoo sa pambansang serbisyong pangkalusugan sa loob ng taon na "lalaki ang badyet para magkasya."
- **Pagbalewala kung aling paraan ang nagpapahalaga sa napalitang rekurso.** Para sa nawalang produktibidad — dahil sa sakit, kapansanan, o umalis na empleyado — tingnan ang [paraang human capital laban sa friction cost](../paraang-human-capital-laban-sa-friction-cost-method/), ang bersiyon ng ideyang ito na tiyak sa gastos sa produktibidad.

## Mga sanggunian

- Claxton K, et al. "Methods for the estimation of the NICE cost effectiveness threshold." Health Technology Assessment 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/opportunity-cost/>
