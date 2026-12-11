# Haba ng Pananatili (LOS)

Ang haba ng pananatili ay ang bilang ng araw mula pagpasok hanggang paglabas sa ospital — ang pangunahing sukatan ng kahusayan ng daloy sa inpatient. Mga 4–5 araw ang average ng acute sa UK; bawat labis na araw ay kumakain ng kakaunting kama at naglalantad sa pasyente sa mga panganib na nakukuha sa ospital.

## Bakit ito mahalaga

Pinatatakbo ng LOS ang halos lahat sa ekonomiya ng acute na ospital: kapasidad ng kama, dami ng elective, daloy ng emergency, tauhan. Napakalaking kapasidad ang nailalabas ng pagbawas ng average na LOS kahit bahagi ng araw sa malawak na antas (tingnan ang [natipid na araw-kama](../natipid-na-araw-kama/)). Senyales din ng kalidad ang LOS sa magkabilang direksiyon — ang masyadong mahaba ay nagpapahiwatig ng pagkabigo ng proseso (naantalang diagnostic, papeles ng paglabas, paghihintay sa social care); ang masyadong maikli ay maaaring maagang paglabas na lumilitaw kalaunan bilang [muling pagpapaospital](../rate-ng-muling-pagpapaospital/).

## Ang matematika

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Pinag-uugnay ng Little's Law ang mga variable ng daloy: `beds occupied = admission rate × average LOS` — ang parehong batas na namamahala sa mga pila ng software (tingnan ang [mga sukatan ng daloy](../mga-sukatan-ng-daloy/)).

## Halimbawang kinuwenta

Tumatanggap ang trust ng 40 emergency na medikal na pasyente/araw sa average na LOS na 6.0 araw: 240 kamang laging okupado (40 × 6). Binabawasan ng software ng koordinasyon sa paglabas (pagsubaybay ng gawain, awtomasyon ng gamot na iuuwi, pag-book ng sasakyan) ang di-klinikal na buntot ng pananatili nang 0.4 araw sa average.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

Pahalagahan ang 5,840 araw-kama ayon sa mekanismo (punan/isara/bakante) ayon sa [natipid na araw-kama](../natipid-na-araw-kama/). Pansinin kung ano ang gumalaw: hindi medisina kundi *paghihintay* — medikal na handa na ang pasyente; nagpapapeles pa ang sistema. Problema iyon sa pila, at mahusay ang software sa problema sa pila.

## Kaugnayan sa software engineering

LOS ang cycle time ng ospital, at magkapareho ang playbook ng pagpapahusay sa daloy ng paghahatid: instrumentuhan ang mga yugto (pagpasok → gamutan → medikal na handa → talagang nakalabas), hanapin kung saan naiipon ang oras (sa mga handoff), alisin ang mga estado ng paghihintay sa halip na magdagdag ng kapasidad. Ang grupong "medikal na handang lumabas pero nasa kama pa" ang bersiyon ng ospital ng PR na aprobado pero hindi pa na-merge. Tuwirang oportunidad sa software: pag-orkestra ng gawain sa paglabas, bilis ng diagnostic, e-prescribing ng gamot sa paglabas, integrasyon ng referral sa social care.

## Mga patibong

- **Mean lang ang iniuulat** — nangingibabaw ang mga outlier; maaaring itago ng bumababang mean ang lumalaking buntot ng matatagal.
- **Walang pagsasaayos sa case mix** sa mga pahayag na bago/pagkatapos: nagbabago ang hangganan ng pagpasok ayon sa panahon at sa paglipas ng taon.
- **Pagbawas ng LOS na bumabalik bilang muling pagpapaospital** — laging ipares ang pahayag ng LOS sa 30-araw na datos ng muling pagpasok.

## Mga sanggunian

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
