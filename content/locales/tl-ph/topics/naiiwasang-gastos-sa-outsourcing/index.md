# Naiiwasang Gastos sa Outsourcing

Kapag hindi maabot ng trust ang target sa sariling kapasidad, bumibili ito ng kapasidad sa premium na rate: weekend overtime sa sariling tauhan, o outsourcing ng mga pamamaraan sa pribadong tagapagbigay. Kasama sa pang-ekonomiyang halaga ng software na naglilibre ng kapasidad ang **naiiwasang gastos ng premium na gawaing iyon**.

## Bakit ito mahalaga

Sa ilalim ng presyon ng elective recovery, karaniwang nagbabayad ang mga trust ng spot price ng pribadong sektor (madalas 1.2–1.5× ng presyo ng scheme ng NHS) o premium na rate ng waiting-list initiative sa sariling consultant para sa weekend na listahan. Di tulad ng karaniwang pahayag ng kapasidad, **naglalabas ng pera** ang naiwasang outsourcing: talagang hindi ilalabas ang invoice sa pribadong tagapagbigay. Kaya isa ito sa pinakamalakas na linya ng benepisyo ng software na nagpapataas ng panloob na output — at isa sa pinakamadaling patunayan, dahil nakikita nang linya ng badyet ang gastos sa outsourcing.

## Ang matematika

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Kailangan ng pahayag na talagang masalo ng nalibreng panloob na kapasidad ang aktibidad: dapat bakante lahat ng sesyon sa theatre, kama, at tauhan (ang nagtatakdang limitasyon ang namamahala — teorya ng limitasyon muli).

## Halimbawang kinuwenta

Nag-a-outsource ang trust ng 800 operasyon sa katarata/taon sa £900 bawat isa: £720,000/taon na panlabas na gastos, laban sa presyo ng scheme na ~£750.

Pinataas ng software sa pag-iiskedyul ng theatre (pag-optimize ng listahan, pagpuno ng puwang mula sa kanselasyon, pagsubaybay ng oras ng pagpapalit) ang paggamit ng panloob na theatre nang sapat para maibalik ang 500 pamamaraan:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

£90,000/taon ang gastos sa software → neto ≈ **+£185,000/taon na maiipong pera**, dagdag pa ang benepisyo sa panloob na kalidad at pagsasanay dahil nananatili sa loob ang gawain.

## Kaugnayan sa software engineering

Ang tuwirang kahanay ay ang **premium ng kontratista at consultancy**: kapag hindi matugunan ng panloob na kapasidad ang mga pangako, bumibili ang organisasyon ng panlabas na kapasidad sa 1.5–3× ng buong panloob na rate. Dapat angkinin ng puhunan sa platform at produktibidad na nagpapataas ng panloob na output ang naiwasang gastos sa kontratista gaya sa itaas — panlabas na day rate bawas panloob na marginal na gastos, pinarami sa gawaing naibalik — dahil isa ito sa iilang tunay na naglalabas ng pera sa business case ng produktibidad ng developer. Parehong paalala: dapat talagang umiiral ang panloob na kapasidad at nakaiskedyul sa ibinalik na gawain, kung hindi, kathang-isip ang pahayag.

## Mga patibong

- **Pag-angkin ng pagbabalik nang walang buong tanikala ng kapasidad** — walang naibabalik kung libre ang siruhano pero walang puwang sa theatre (o libre ang inhinyero pero walang bandwidth ang product management).
- **Paghahambing ng presyong outsourced sa panloob na average cost** sa halip na marginal — kakatwa, minamaliit nito ang tipid; tumatakbo pa rin ang takdang gastos sa alinman.
- **Di-pagkakapantay ng kalidad/kasalimuotan**: madalas ang mga simpleng kaso ang ina-outsource; binabago ng pagbabalik sa mga ito ang panloob na case mix at gastos bawat yunit.

## Mga sanggunian

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
