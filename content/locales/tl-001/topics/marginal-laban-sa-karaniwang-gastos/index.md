# Marginal laban sa Karaniwang Gastos

Ang karaniwang gastos (average cost) ay kabuuang gastos na hinati sa bilang ng yunit na nalikha. Ang marginal na gastos ay ang gastos sa paglikha ng isang *karagdagang* yunit. Dapat ibatay ang pasya sa marginal na gastos — pero halos laging average ang mga nailalathalang gastos bawat yunit.

## Bakit ito mahalaga

Ang pinakakaraniwang pagkakamali sa mga business case ng digital health ay ang pagpapahalaga sa natipid na rekurso sa **karaniwang** gastos nito gayong ang tunay na tipid ay ang **marginal** na gastos. Ang isang araw-kama sa ospital ay may karaniwang (buong inako) na gastos na £400+, ngunit ang paglibre ng isang araw-kama ay hindi nakatitipid ng £400 — tuloy ang gastos sa gusali, pagpapainit, at karamihan sa tauhan. Maaaring £50–£150 lang ang aktuwal na nailalabas na pera maliban kung sapat na kama ang nalibre para magsara ng ward.

## Ang matematika

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Dahil sa mga takdang gastos, MC &lt; AC sa pagbawas ng kapasidad, at maaaring lumapit ang MC sa sero kapag may bakanteng kapasidad. Ang mga pahayag ng tipid ay dapat gumamit ng:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Halimbawang kinuwenta

Pinaiikli ng software mo ang karaniwang haba ng pananatili, naglilibre ng 1,000 araw-kama/taon sa isang trust.

- **Payak na pahayag**: 1,000 × £400 karaniwang gastos = **£400,000 ang natipid**. Mali.
- **Marginal na pahayag**: pabagu-bagong gastos bawat araw-kama (pagkain, labada, gamit-pandalian, kaunting flex sa nursing) ≈ £120. Tipid = 1,000 × £120 = **£120,000**, *dagdag pa* ang halaga ng nalibreng kapasidad kung pupunuin ng mga naghihintay na elective na pasyente (kita sa ilalim ng bayad ayon sa aktibidad, o pagbawas sa listahan ng paghihintay).
- **Pahayag na may biglang hakbang**: kung 7,300 araw-kama/taon ang nalibre (isang ward na 20 kama), talagang maisasara ang ward: tauhan + pagpapatakbo ≈ £1.5 milyon/taong tunay na pera. Ngayon, mas malapit na sa totoo ang matematika ng average cost.

Iisang interbensiyon, tatlong maipagtatanggol na bilang, depende kung tumatawid ang pagbabago sa isang hakbang ng kapasidad.

## Kaugnayan sa software engineering

Likas na teritoryo ng marginal na gastos ang ekonomiya ng cloud:

- Ang marginal na gastos ng isa pang CI run sa kapasidad na nakareserba na ay ≈ £0, samantalang ang karaniwang gastos bawat run (kabuuang gastos sa platform ÷ mga run) ay maaaring ilang libra. Ang mga chargeback system na naniningil sa average ay nagtutulak sa mga koponan na kulang gamitin ang kapasidad na libre naman sa gilid.
- Sa kabilang banda, ang "nakatipid kami ng 30% ng compute" ay naglalabas lang ng pera kung talagang tinapos ang mga instance o binawasan ang reserbasyon — bersiyong software ng patibong ng araw-kama. Tingnan ang [pagtitipid na naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).

## Mga patibong

- **Pagpapahalaga sa kapasidad sa average cost** at pagpapakita nito bilang pera (ang klasiko).
- **Pag-aakalang pare-pareho ang marginal na gastos.** Tumatalon ito sa mga hangganan ng kapasidad (pagsasara ng ward, antas ng lisensiya, reserved instance).
- **Paggamit ng marginal sa pagpapalawak pero average sa pagliit** sa iisang kaso — pumili ayon sa aktuwal na pasya.

## Mga sanggunian

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
