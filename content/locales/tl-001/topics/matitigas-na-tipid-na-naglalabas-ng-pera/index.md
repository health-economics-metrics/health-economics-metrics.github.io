# Matitigas na Tipid na Naglalabas ng Pera (Pagtatanggol sa Depisit)

Ang matitigas na tipid na naglalabas ng pera ay mga linya sa badyet na aktibong **mabubura ng ospital sa badyet sa susunod na buwan** dahil sa software mo. Sa mahigpit na accountant — at sa trust na may depisit — ito lang ang uri ng benepisyong lubos na binibilang.

## Bakit ito mahalaga

Maraming trust ng NHS ang nasa ilalim ng plano sa pagbawi ng depisit na may matinding pagsisiyasat sa bawat linya ng gastos. Sa ganoong kalagayan, hindi isinasara ng benepisyong kapasidad at pagpapahusay ng kalidad — gaano man katotoo — ang agwat; pera lang. Ang produktong software na makapagpapatunay na nagbubura ito ng linya ng badyet ay *kusang napopondohan sa pananaw ng CFO*, na nagbabago sa pagbili: hindi na "kaya ba natin ito?" kundi "kaya ba nating hindi ito gawin?" Ito ang matalas na dulong nakaharap sa depisit ng [naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).

## Ang matematika

Ang pinakamaaasahang target na tunay na pera ng NHS ay ang **premium na pansamantalang tauhan**. Tinatakpan ng mga trust ang kakulangan gamit ang panloob na "Bank" na tauhan (halos karaniwang rate) at panlabas na "Agency" (madalas 2–3× ng rate ng Agenda for Change, may takda pero madalas nilalampasan para sa kakaunting papel).

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## Halimbawang kinuwenta

Nawawalan ang nars na Band 6 ng ~1 oras/shift sa gawaing administratibo; madalas lumalampas sa shift ang dokumentasyon tungo sa overtime, at nagbu-book ang mga ward ng dagdag na Bank para humabol.

Ibinabalik ng software ang oras na iyon sa nakaiskedyul na shift sa 300 nars:

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

Masusuri ang bawat libra laban sa mga sistema ng e-rostering at payroll — na siyang eksaktong paraan ng pagpapatunay sa benepisyo, buwan-buwan, sa pamamagitan ng [pagsasakatuparan ng benepisyo](../pagsasakatuparan-ng-benepisyo/). (May mga nailathalang modelo ng manggagawa ng NHS na nag-angkin ng ratio na kasintaas ng £11+ na natitipid bawat £1 sa mekanismong ito; ituring ang anumang ganitong ratio bilang haka para sa datos ng rostering ng *iyong* trust, hindi nalilipat na katotohanan.)

## Kaugnayan sa software engineering

Ang katumbas sa inhinyeriya ng premium ng ahensiya ay ang sariling pagbili ng organisasyon sa kagipitan: day rate ng kontratista para takpan ang kakulangan, overtime dahil sa insidente, kontrata ng pinabilis na suporta, at taranta sa spot price ng cloud. Dapat targetin ng software ng produktibidad na nag-aangkin ng tunay na pera ang mga linyang iyon sa parehong disiplina — pangalanan ang linya ng badyet, ang may-ari, at ang buwang liliit ito. Lahat ng iba pang hatid nito ay kapasidad ([kapasidad na lumilikha ng halaga](../kapasidad-na-lumilikha-ng-halaga/)) o kalidad: tunay, mahalaga, at iba.

## Mga patibong

- **Pagtawag sa kapasidad na "tipid"** — agad na pumapatay ng kredibilidad sa pananalapi; tingnan ang taksonomiya sa [naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).
- **Ratio ng modelo ng vendor na inilalahad bilang lokal na katotohanan** (ang problemang £11:£1) — buuin muli ang modelo sa sariling datos ng rostering ng trust.
- **Pagkalito sa minsanan at paulit-ulit**: minsan bawat taon, hindi minsan lang, ang tipid ng kinanselang kontrata; nakatitipid lang ng suweldo ang binurang puwesto habang nananatiling bura.

## Mga sanggunian

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
