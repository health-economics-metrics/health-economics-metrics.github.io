# It-Tqassim tal-Kost bil-Ċenteżmi Eżatti

It-tqassim ta' ammont totali ta' flus — għotja kondiviża, fattura tal-infrastruttura, ċifra tal-impatt fuq il-baġit — bejn bosta riċevituri permezz ta' aritmetika naive tal-perċentwali rutinarjament jipproduċi partijiet li ma jerġgħux jingħaddu għat-total oriġinali. It-tqassim bil-ċenteżmi eżatti huwa s-soluzzjoni: metodu bi numri sħaħ/deċimali, li jaħdem fl-unitajiet minuri tal-munita (ċenteżmi), li jiggarantixxi li l-partijiet jingħaddu *eżattament* għall-intier, hu kemm hu mhux indaqs id-diviżjoni. Kwalunkwe inġinier tas-softwer li jrid jirrikonċilja total maqsum sa ċenteżmu — payroll, żborż ta' għotja, chargeback ta' servizz kondiviż — jeħtieġ dan il-mudell, mhux perċentwali bil-punt li jvarja.

## Għaliex huwa importanti

Dan huwa mudell ewlieni bl-isem fl-inġinerija tas-softwer tal-intrapriża: *Patterns of Enterprise Application Architecture* (2002) ta' Martin Fowler jiddokumenta `Money` u `Allocate` preċiżament għax "aqsam $100 fi tliet partijiet" hija problema li kodiċi naive jagħmel ħażin il-ħin kollu, u jagħmel ħażin bil-kwiet — l-iżball joħroġ biss meta xi ħadd jirrikonċilja l-kotba u jsib il-partijiet ċenteżmu anqas (jew aktar) mit-total. Fix-xogħol tal-ekonomija tas-saħħa u l-finanzi tan-NHS dan mhux akkademiku: it-totali tal-impatt fuq il-baġit jinqasmu bejn siti, snin jew direttorati; il-kostijiet kondiviżi tal-infrastruttura u l-liċenzjar jitqassmu bejn dipartimenti skont in-numru ta' persunal jew is-sehem tal-attività. Kull wieħed minn dawn il-qsim irid jaqbel eżattament, għax direttur finanzjarju li jingħatawlu partijiet li ma jingħaddux għat-total jieqaf jafda l-mudell kollu.

## Il-matematika

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Il-metodu eżatt qatt ma jirranka parti waħidha — jirranka l-*allokazzjoni kollha* bħala operazzjoni waħda, li huwa dak li jagħmel l-invarjant tas-somma jgħodd.

## Eżempju maħdum

Aqsam $100.00 fi tliet partijiet indaqs (`shares = [1, 1, 1]`).

Metodu naive: $100.00 ÷ 3 = $33.333…, arrotondat b'mod indipendenti għall-eqreb ċenteżmu jagħti $33.33 lil kull riċevitur. Magħdud: $33.33 × 3 = $99.99 — ċenteżmu sparixxa, u l-ebda linja waħda mhi "ħażina" biżżejjed biex tinnotaha b'daqqa t'għajn.

Metodu eżatt: `base` = $33.33 għat-tlieta (9,999 unità minuri totali minn `floor(10,000 / 3) = 3,333` ċenteżmu kull wieħed), li jħalli bqija ta' ċenteżmu wieħed (10,000 − 9,999). Dak iċ-ċenteżmu li fadal imur għal min għandu l-akbar bqija frazzjonali fid-diviżjoni — liema riċevitur speċifiku huwa dettall intern ta' tie-break, mhux xi ħaġa li min isejjaħ għandu jiddependi fuqu. Żewġ riċevituri jispiċċaw b'$33.33 u wieħed b'$33.34, u t-tliet partijiet jingħaddu eżattament għal $100.00.

Din hija eżattament l-aritmetika li [analiżi tal-impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) teħtieġ kull meta ċifra totali tal-impatt fuq il-baġit trid tinqasam bejn siti, koorti jew snin finanzjarji u tiġi rrikonċiljata mat-total ippubblikat — ara [l-għadd sikur tal-munita tal-kostijiet](../l-għadd-sikur-tal-munita-tal-kostijiet/) għall-problema komplementari tal-għadd ta' ħafna linji bħal dawn mingħajr drift.

## Rabta mal-inġinerija tas-softwer

Dan huwa litteralment "il-mudell Money" mill-arkitettura tas-softwer tal-intrapriża — mudell ewlieni bl-isem għal eżattament din il-klassi ta' bugs, mhux trick ta' darba. Fallimenti reali tar-rikonċiljazzjoni finanzjarja ġew mibgħuta preċiżament minn din il-klassi ta' bugs: qsim perċentwali kkalkulat f'`f64`, arrotondat għal kull riċevitur, u qatt iċċekkjat kontra t-total oriġinali. Jingħaqad direttament mal-modulu tal-[kost totali tas-sjieda](../il-kost-totali-tas-sjieda/) ta' dan ir-repożitorju, li bħalissa jgħodd kostijiet bil-punt li jvarja sempliċi bejn snin u għażliet — l-istess dixxiplina tal-eżattezza tapplika kull meta total tat-TCO jew tal-impatt fuq il-baġit irid jitqassam minflok sempliċiment jingħadd.

## Nases komuni

- **Perċentwal imbagħad arrotondament minflok l-akbar bqija**: allokazzjoni bil-perċentwali bil-punt li jvarja u arrotondament ta' kull riċevitur b'mod indipendenti, li jikkompunda l-iżball ta' arrotondament u rarament jerġa' jingħadd għat-total, speċjalment fuq ħafna riċevituri.
- **Tinjora l-esponenti tal-unitajiet minuri tal-munita**: tassumi li kull munita għandha 2 postijiet deċimali — il-Yen Ġappuniż għandu 0, xi muniti għandhom 3 — qsim bil-perċentwal magħmul bl-idejn normalment jikkodifika 2 u bil-kwiet jinkiser għal muniti oħra; rutina ta' allokazzjoni eżatta taqra l-esponent mill-munita nnifisha (ISO 4217).
- **Tqassam mill-ġdid bqija diġà allokata**: li tħaddem ir-rutina ta' allokazzjoni mill-ġdid fuq dak li fadal minn allokazzjoni preċedenti, mingħajr verifiki tal-idempotenza, li tista' tikkredita l-istess ċenteżmu darbtejn lill-istess riċevitur.

## Sorsi

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
