# L-Aderenza u l-Persistenza

L-aderenza hija kemm l-użu reali jaqbel mill-qrib mal-użu preskritt (intensità); il-persistenza hija kemm idum l-użu qabel it-twaqqif (tul). L-ispiżerija għandha miżuri standardizzati — **MPR** u **PDC**, b'≥80% bħala l-linja konvenzjonali ta' "aderenti" — u t-terapewtiċi diġitali jirtu kemm il-kunċetti kif ukoll il-problema: l-aderenza hija l-multiplikatur bejn l-effikaċja u l-valur realizzat.

## Għaliex huwa importanti

Min iħallas diġà jaħdem fuq dawn in-numri: PDC ≥80% jitma' l-US Medicare Star Ratings, li jċaqalqu dħul reali ta' min iħallas — l-aderenza hija infrastruttura finanzjarjament portanti, mhux metrika ratba. Għat-terapewtiċi diġitali l-mudell jirrepeti ruħu: id-data ta' DiGA turi volumi qawwija ta' riċetti b'aderenza sostnuta dgħajfa, u l-prezzar DTx ibbażat fuq ir-riżultati (li jasal fil-Ġermanja mill-2026) se jħallas fuq riżultati kkundizzjonati mill-aderenza. It-titjib kunċettwali mir-riċerka tas-saħħa diġitali: **involviment effettiv** — involviment *suffiċjenti* biex jintlaħaq ir-riżultat maħsub — u l-korollarju tiegħu, id-**doża effettiva minima**, stabbilita b'mod empiriku għal kull intervent minflok preżunta li hija "aktar".

## Il-matematika

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## Eżempju maħdum

Prodott diġitali ta' CBT għall-insomnja, preskritt bħala 6 moduli fuq 6 ġimgħat; effikaċja tal-prova 0.025 QALY fost dawk li lestew ≥4 moduli (id-doża effettiva minima stabbilita b'mod empiriku):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

Taħt il-prezzar tal-prestazzjoni stil 2026, l-istess bidla ċċaqlaq id-*dħul* direttament — l-inġinerija tal-aderenza ssir il-pjan kummerċjali.

## Rabta mal-inġinerija tas-softwer

Żewġ vokabularji jikkonverġu fuq kunċett wieħed: l-analitika tas-softwer ([attivazzjoni](../l-attivazzjoni-u-l-adozzjoni/), [stickiness](../il-metriċi-tal-involviment/), [żamma](../iż-żamma-u-t-tluq/)) u l-ispiżerija klinika (MPR, PDC, persistenza) it-tnejn ikejlu l-esponiment għal intervent — immappja l-avvenimenti tal-prodott tiegħek fuq il-vokabularju kliniku u min iħallas jista' jaqra d-dashboards tiegħek. L-inġinerija hija s-sid tal-livi tal-aderenza: loġika tat-tfakkiriet (pings ta' kuljum boloh jgħallmu l-injorar; il-ħin adattiv le), kost tas-sessjoni (modulu ta' 20 minuta jitlesta anqas minn 3×7 minuti), u telemetrija tal-frizzjoni li ssib *fejn* fil-protokoll l-utenti jaqgħu. Instrumenta d-dose-response mill-ewwel jum — l-analiżi tad-doża effettiva minima li tiggejtja l-mudell ekonomiku kollu teħtieġ data marbuta mill-użu mar-riżultat li l-prodott biss jista' jiġbor.

## Nases komuni

- **Tħawwid bejn MPR/PDC**: l-MPR jonfoħ; iddikjara liema stimatur u uża PDC għal kull ħaġa li tħares lejn min iħallas.
- **Aderenza għall-metrika, mhux għat-terapija**: ftuħ magħdud bħala dożi (ara [il-metriċi tal-involviment](../il-metriċi-tal-involviment/)).
- **Miri ta' involviment "aktar huwa aħjar"** fejn l-intervent għandu doża finita — il-gradwazzjoni hija suċċess, l-użu perpetwu le.
- **Pretensjonijiet ta' effikaċja bbażati fuq is-superstiti**: ir-riżultati fost l-aderenti jinkludu effetti ta' selezzjoni (nies aderenti huma differenti); l-istima kawżali onesta teħtieġ randomizzazzjoni jew aġġustament bir-reqqa.

## Sorsi

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
