# L-Approċċ tal-Kapital Uman kontra l-Metodu tal-Kost tal-Frizzjoni

Dawn huma ż-żewġ metodi li jikkompetu biex jivvalutaw il-produttività mitlufa — minħabba mard, diżabilità jew mewt — fi studji tal-kost tal-mard u tal-kost-benefiċċju. L-Approċċ tal-Kapital Uman (HCA) jivvaluta l-produzzjoni kollha mitlufa għat-tul sħiħ tal-assenza bir-rata tal-paga; il-Metodu tal-Kost tal-Frizzjoni (FCM) jivvalutaha biss għall-perjodu iqsar li impjegatur verament jeħtieġ biex jerġa' jistabbilixxi l-produzzjoni. L-għażla bejniethom tbiddel stima ta' kost indirett b'darbtejn jew aktar.

## Għaliex huwa importanti

Il-kostijiet indiretti (ta' produttività) huma waħda mil-linji l-aktar kontestati fl-ekonomija tas-saħħa preċiżament għax iż-żewġ metodi standard ma jaqblux b'mod daqshekk qawwi. L-HCA jittratta kull jum ta' assenza bħala jum ta' produzzjoni li l-ekonomija verament titlef, ivvalutat bil-paga sħiħa għat-tul sħiħ — jew, għal mewt jew diżabilità permanenti, għall-ħajja tax-xogħol li fadal. L-FCM jargumenta li f'ekonomija bi qgħad u kapaċità mhux użata fis-suq tax-xogħol, il-biċċa l-kbira ta' assenza twila fil-fatt ma tnaqqasx il-produzzjoni nazzjonali ladarba impjegatur ikun ħarreġ sostitut jew qassam mill-ġdid ix-xogħol; il-"perjodu ta' frizzjoni" biss — iż-żmien biex il-produzzjoni terġa' lura għal-livell preċedenti — jirrappreżenta telf reali. L-FCM għalhekk jipproduċi sistematikament stimi aktar baxxi u konservattivi ta' kost indirett mill-HCA, u ż-żewġ metodi mhumiex noti f'qiegħ il-paġna li jistgħu jinbidlu: huma teoriji ekonomiċi differenti dwar x'tfisser "produttività mitlufa". Din hija wkoll ir-raġuni għaliex il-[każ ta' referenza ta' NICE](../il-valutazzjoni-tat-teknoloġija-tas-saħħa/) jeskludi l-kostijiet ta' produttività b'mod awtomatiku, u jirrapportahom, jekk jirrapportahom, bħala analiżi ta' sensittività separata mill-perspettiva soċjali minflok iħallathom mal-ICER tal-każ ta' referenza — ara [il-perspettiva tal-analiżi](../il-perspettiva-tal-analiżi/).

## Il-matematika

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

Id-diżgwid kollu bejn iż-żewġ metodi jinsab fil-`min()`: l-HCA qatt ma jillimita `days_lost`, għalhekk il-kost jibqa' jikber għall-assenza kollha, filwaqt li l-FCM jillimita l-jiem magħduda għall-perjodu ta' frizzjoni, hi kemm hi twila l-assenza reali.

## Eżempju maħdum

Impjegat ikun barra mix-xogħol għal `days_lost = 180` jum, u jaqla' `daily_wage = £150`.

**Approċċ tal-Kapital Uman**:

```
HCA_cost = 150 × 180 = £27,000
```

**Metodu tal-Kost tal-Frizzjoni**, bl-użu ta' perjodu ta' frizzjoni ta' `friction_period_days = 85` (il-punt ta' referenza storiku Olandiż tal-iMTA, skont l-istima perjodika mill-ġdid tal-gwida):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

Il-£12,750 tal-FCM huma anqas minn nofs il-£27,000 tal-HCA għall-*istess* assenza — l-għażla tal-metodu waħdu tbiddel materjalment każ ta' kost tal-mard, qabel ma tintmiss kwalunkwe suppożizzjoni oħra.

## Rabta mal-inġinerija tas-softwer

Dan jikkorrispondi direttament għal kif tim jivvaluta l-ħruġ ta' inġinier:

- **Kost ta' attrizzjoni stil HCA**: tivvaluta t-telf bħala s-salarju sħiħ tal-inġinier li telaq għal kemm iż-żmien li l-post jibqa' vojt. Din hija l-verżjoni naive tal-biċċa l-kbira tal-mudelli ta' kost ta' attrizzjoni, u tesaġera t-telf għall-istess raġuni li l-HCA tesaġera t-telf ta' produttività — tassumi li l-kapaċità vojta kienet produttiva bis-sħiħ il-ħin kollu u li xejn ieħor ma assorbixxa l-vojt. Ara [iż-żamma tal-ħaddiema](../iż-żamma-tal-forza-tax-xogħol/), li tikkwantifika l-katina ta' reklutaġġ/introduzzjoni/kopertura tal-postijiet vojta li dan il-metodu jidħol fiha.
- **Kost ta' attrizzjoni stil FCM**: tivvaluta t-telf biss għaż-żmien reali biex timla l-post u ġġib sostitut f'ritmu — il-"perjodu ta' frizzjoni" tal-inġinerija. Dan huwa n-numru aktar difensibbli għal każ ta' negozju, eżattament bħalma l-FCM huwa l-għażla aktar konservattiva fi studju tal-kost tal-mard.
- Id-dixxiplina sottostanti hija l-istess bħal fil-[kost ta' opportunità](../il-kost-ta-opportunità/): ivvaluta riżors imneħħi b'dak li verament jintilef, mhux b'tul ewlieni mmultiplikat b'rata.

## Nases komuni

- **Tħallat l-HCA u l-FCM fl-istess analiżi, jew tirrapporta wieħed biss mingħajr ma tiżvela l-għażla.** L-istess data ta' assenza tista' tipproduċi differenza ta' 2x+ fil-kost irrappurtat skont il-metodu; l-għażla trid tiġi ddikjarata, mhux midfuna.
- **Tuża l-HCA għal każ mill-perspettiva soċjali mingħajr ma timmarkah bħala analiżi ta' sensittività.** Il-każ ta' referenza ta' NICE jeskludi b'mod espliċitu l-kostijiet ta' produttività; stima HCA mill-perspettiva soċjali tappartjeni f'analiżi ta' xenarju, mhux fl-ICER ewlieni.
- **Tapplika wieħed mill-metodi għal xogħol mhux imħallas jew barra mis-suq (eż. kura) mingħajr aġġustament.** Iż-żewġ metodi jassumu l-paga bħala prossimu tal-valur, li ma jittrasferixxix b'mod nadif għal xogħol bla paga tas-suq.

## Sorsi

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
