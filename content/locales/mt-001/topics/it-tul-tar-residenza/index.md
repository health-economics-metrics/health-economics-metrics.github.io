# It-Tul tar-Residenza (LOS)

It-tul tar-residenza huwa n-numru ta' jiem mir-rikoveru fl-isptar sal-ħruġ — il-metrika ewlenija tal-effiċjenza tal-fluss tal-kura tal-pazjenti interni. Il-medji akuti tar-Renju Unit huma madwar 4–5 ijiem; kull jum żejjed jikkonsma sodda skarsa u jesponi lill-pazjent għal riskji miksuba fl-isptar.

## Għaliex huwa importanti

Il-LOS imexxi kważi kollox fl-ekonomija tal-isptar akut: il-kapaċità tas-sodod, il-fluss elettiv, il-fluss ta' emerġenza, il-persunal. It-tnaqqis tal-LOS medju anke bi frazzjonijiet ta' jum fuq skala kbira jeħles kapaċità enormi (ara [jiem-sodda ffrankati](../jiem-sodda-ffrankati/)). Il-LOS huwa wkoll sinjal ta' kwalità fiż-żewġ direzzjonijiet — twil wisq jissuġġerixxi falliment fil-proċess (dijanjostika mdewma, karti tal-ħruġ, stennija tal-kura soċjali); qasir wisq jista' jfisser ħruġ prematur, li jidher aktar tard bħala [rikoveri ripetuti](../ir-rata-tar-rikoveru-ripetut/).

## Il-matematika

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Il-Liġi ta' Little tgħaqqad il-varjabbli tal-fluss: `beds occupied = admission rate × average LOS ` — l-istess liġi li tiggverna l-kjuwijiet tas-softwer (ara [il-metriċi tal-fluss](../il-metriċi-tal-fluss/)).

## Eżempju maħdum

Trust jirċievi 40 pazjent mediku ta' emerġenza kuljum b'LOS medju ta' 6.0 ijiem: 240 sodda okkupati b'mod permanenti (40 × 6). Softwer ta' koordinazzjoni tal-ħruġ (segwitu tal-kompiti, awtomatizzazzjoni tal-mediċini tal-ħruġ mill-ispiżerija, prenotazzjoni tat-trasport) jaqta' d-denb mhux kliniku tar-residenzi b'0.4 jum bħala medja.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

Agħti valur lill-5,840 jum-sodda skont il-mekkaniżmu (jimtlew/jingħalqu/jibqgħu vojta) skont [jiem-sodda ffrankati](../jiem-sodda-ffrankati/). Innota x'iċċaqlaq: mhux il-mediċina, iżda l-*istennija* — il-pazjent kien b'saħħtu medikament; is-sistema kienet għadha tagħmel il-karti. Dik hija problema ta' kjuwijiet, u s-softwer tajjeb fi problemi ta' kjuwijiet.

## Rabta mal-inġinerija tas-softwer

Il-LOS huwa ċ-ċiklu taż-żmien tal-isptar, u l-playbook tat-titjib huwa identiku għax-xogħol tal-fluss tal-kunsinna: instrumenta l-istadji (rikoveru → trattament → medikament f'kundizzjoni → verament maħruġ), sib fejn il-ħin jakkumula (huma l-handoffs), neħħi l-istati ta' stennija minflok żżid il-kapaċità. Il-koorti "medikament f'kundizzjoni għall-ħruġ iżda għadha tokkupa sodda" hija l-verżjoni tal-isptar ta' PR approvat iżda mhux magħqud. Opportunitajiet diretti għas-softwer: orkestrazzjoni tal-kompiti tal-ħruġ, ħin ta' risposta dijanjostika, riċetti elettroniċi tal-mediċini tal-ħruġ, integrazzjoni tar-riferiment għall-kura soċjali.

## Nases komuni

- **Rapportar tal-medja biss** — il-valuri estremi jiddominaw; medja li tinżel tista' taħbi denb li qed jikber ta' residenzi twal.
- **L-ebda aġġustament tat-taħlita tal-każijiet** f'pretensjonijiet ta' qabel/wara: il-limiti tar-rikoveru jinbidlu staġjonalment u sekulari.
- **Tnaqqis tal-LOS li jerġa' jidher bħala rikoveru ripetut** — dejjem qabbad pretensjonijiet tal-LOS ma' data tar-rikoveru ripetut fi 30 jum.

## Sorsi

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
