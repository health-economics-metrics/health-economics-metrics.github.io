# Epekto sa Listahan ng Paghihintay

Ginagawa ng epekto sa listahan ng paghihintay ang natipid na klinikal na kapasidad na mga pasyenteng naalis (o napabilis) sa listahan. Ang pag-convert ng natipid na oras sa dagdag na puwang sa klinika ay tuwirang nagpapaliit sa listahan ng trust — ang pinakanahahawakang paraan para ipakita sa sistemang pangkalusugan kung *para saan* ang nalibreng kapasidad.

## Bakit ito mahalaga

Ang listahan ng elective na paghihintay ang tatak na hamon ng NHS pagkatapos ng pandemya (pambansang sukatang politikal ang laki nito), at bawat trust ay may programa sa elective recovery laban dito. Abstrakto ang business case na "nakatitipid ng 2,000 oras ng nars"; ang nagsasabing "lumilikha ng 4,000 dagdag na puwang, nakatitingin sa 3,800 naghihintay, pinaliliit ang listahan ng espesyalidad nang 9%" ay kuwentong madadala ng Chief Operating Officer sa lupon. Ang epekto sa listahan ang likas na *yunit ng pagtutuos* para sa [kapasidad na hindi naglalabas ng pera](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).

## Ang matematika

```
Extra slots        = hours released / slot duration × utilization
Patients seen      = extra slots × (1 − DNA rate)
List reduction     = patients seen − induced new demand
Waiting-time gain  = queueing improvement from higher service rate
                     (for stable queues, cutting the backlog N by ΔN at
                     service rate μ pulls everyone forward ~ΔN/μ)
```

Halaga sa kalusugan ng mas maikling paghihintay: mas kaunting linggo ang ginugugol ng pasyente sa mas mababang utility bago gamutin — ang aritmetika ng QALY sa [pagsangguni hanggang gamutan](../mula-pagsangguni-hanggang-gamutan/).

## Halimbawang kinuwenta

Nakatitipid ang software ng ambient documentation ng 45 min/araw sa bawat isa sa 20 nars ng klinika. Sa 250 araw: 20 × 0.75 × 250 = 3,750 oras/taon.

```
Slots (30 min, 85% usable) = 3,750 / 0.5 × 0.85 = 6,375 slots
Patients seen (7% DNA)     = 6,375 × 0.93       ≈ 5,929/year
```

Para sa espesyalidad na may listahang 12,000 pasyente at 24,000 appointment/taon na kapasidad na tugma sa demand, binabawasan ng ~5,900 dagdag na appointment ang average na paghihintay nang humigit-kumulang isang-kapat — malaki ang pag-usad ng trust tungo sa 18-linggong pamantayan nang hindi kumukuha ng tauhan. Sa ~£160 na halaga ng scheme bawat pagbisita, ~£949,000/taon ang aktibidad (tingnan ang [pambansang taripa at gastos bawat yunit](../pambansang-taripa-at-gastos-bawat-yunit/)) — pero ilahad muna ang balangkas ng *listahan ng paghihintay*; iyon ang batayan ng pamamahala sa sistema.

## Kaugnayan sa software engineering

Backlog ang listahan ng paghihintay, at nalilipat sa magkabilang direksiyon ang ekonomiya ng pag-ubos ng backlog. Mula kalusugan tungo software: pahalagahan ang pagbawas ng backlog ayon sa tagal ng paghihintay ng *user* sa halaga, hindi sa bilang ng naisarang aytem ([gastos ng pagkaantala](../gastos-ng-pagkaantala/) bawat nakapilang aytem). Mula software tungo kalusugan: sinasabi ng Little's Law na lumiliit lang ang listahan kapag mas mataas ang rate ng serbisyo kaysa rate ng pagdating — walang pagbabago sa paghihintay kung kinakain ng dumaraming referral ang dagdag na kapasidad, kaya imodelo rin ang pagdating. At sa dalawang larangan, magprayoridad ayon sa halagang tinimbang sa kalubhaan (mga kategorya ng klinikal na pagkaapurahan ↔ [severity modifier](../kakulangan-sa-qaly-at-mga-severity-modifier/)), hindi first-in-first-out.

## Mga patibong

- **Hindi pasyente ang puwang**: nakalilimutan ang rate ng DNA at ang di-magagamit na pira-pirasong nalibreng oras.
- **Nalikhang demand**: nakaaakit ng referral ang nakikitang dagdag na kapasidad; mas maliit ang netong epekto kaysa gross.
- **Pag-angkin ng pera**: halagang kapasidad ang epekto sa listahan; hiwalay na linya ang pahayag ng pera (naiwasang outsourcing ng backlog) — tingnan ang [naiiwasang gastos sa outsourcing](../naiiwasang-gastos-sa-outsourcing/).

## Mga sanggunian

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
