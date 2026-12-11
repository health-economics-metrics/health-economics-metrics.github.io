# Deficit QALY a modifikátory závažnosti

Deficit QALY meria, koľko budúceho zdravia choroba pacientom berie v porovnaní so všeobecnou populáciou. NICE ho používa na uplatnenie **modifikátorov závažnosti**: čím chorejšia populácia, tým väčšiu hodnotu má každý získaný QALY — až do 1,7-násobku štandardného prahu.

## Prečo na tom záleží

Od manuálu NICE z roku 2022 je závažnosť výslovným násobiteľom hodnoty zdravotných ziskov a nahrádza starú prémiu pre koniec života. Technológia pre vážne ochorenie sa posudzuje oproti efektívnemu prahu až ~51 000 £/QALY namiesto 30 000 £. Ak váš softvér slúži vážne postihnutej populácii (pokročilé srdcové zlyhávanie, ťažké duševné ochorenie), modifikátor závažnosti môže rozhodnúť medzi financovateľným a nefinancovateľným ekonomickým prípadom — a na jeho uplatnenie potrebujete matematiku deficitu.

## Matematika

Dve miery vypočítané počas zostávajúceho života pri súčasnom štandarde starostlivosti:

```
Absolute shortfall     = QALYs_general_population − QALYs_with_condition
Proportional shortfall = Absolute shortfall / QALYs_general_population
```

Váhy NICE 2022 (uplatní sa miera, ktorá dá vyššiu váhu):

```
Weight ×1.0: absolute < 12 and proportional < 0.85
Weight ×1.2: absolute ≥ 12 or proportional ≥ 0.85
Weight ×1.7: absolute ≥ 18 or proportional ≥ 0.95
```

Váha násobí ΔE (alebo ekvivalentne prah): efektívna λ sa stane 24–36 tis. £ pri ×1,2 a 34–51 tis. £ pri ×1,7.

## Riešený príklad

Pacienti s agresívnym ochorením, priemerný vek 60 rokov. Všeobecná populácia vo veku 60 očakáva 14,2 diskontovaného QALY; s ochorením pri súčasnej starostlivosti 2,1.

```
Absolute shortfall     = 14.2 − 2.1 = 12.1  (≥ 12 → qualifies for ×1.2)
Proportional shortfall = 12.1 / 14.2 = 0.852 (≥ 0.85 → also ×1.2)
```

ICER vašej monitorovacej platformy je 26 000 £/QALY — nad bežným stredom prahu 20–30 tis. £, na hrane. S váhou ×1,2: efektívny ICER = 26 000 / 1,2 ≈ **21 700 £/QALY** — pohodlne financovateľné. Výpočet deficitu práve zmenil rozhodnutie.

## Súvislosť so softvérovým inžinierstvom

Váženie závažnosti je formálna verzia toho, čo inžinierske organizácie robia inštinktívne: na jednotku zlepšenia minú viac pri najhoršie postavených systémoch. Prenositeľný vzor — vypočítajte „SLO deficit“ každej služby (o koľko beží pod očakávaným zdravým základom, absolútne a pomerne) a podľa toho vážte hodnotu nápravy. Aritmetikou namiesto argumentov to zdôvodňuje, prečo horiaci starý systém dostáva viac investícií na ušetrenú hodinu než zdravý. Nesie to aj rovnaké poučenie o riadení: váhy zverejnite *pred* prioritizačnou poradou, inak si každý tím nárokuje závažnosť.

## Úskalia

- **Výpočet deficitu oproti nesprávnemu základu**: meria sa pri *súčasnom štandarde starostlivosti*, nie pri neliečenom prirodzenom priebehu.
- **Citlivosť na vek**: deficit veľmi závisí od veku populácie (mladší pacienti majú viac QALY na stratenie → vyšší absolútny deficit); použite vekové rozdelenie skutočne liečenej populácie.
- **Predpoklad, že modifikátor platí inde** — je to mechanizmus NICE (Anglicko); iné orgány hodnotenia riešia závažnosť inak (alebo vôbec).

## Zdroje

- Analysis of NICE severity modifier decisions, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Mtech Access, NICE HTA decision modifiers explainer. <https://mtechaccess.co.uk/nice-hta-decision-modifier/>
