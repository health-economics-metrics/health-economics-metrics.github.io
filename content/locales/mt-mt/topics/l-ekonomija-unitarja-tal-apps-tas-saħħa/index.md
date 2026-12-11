# L-Ekonomija Unitarja tal-Apps tas-Saħħa

L-aritmetika kummerċjali tal-prodotti tas-saħħa tal-konsumatur: il-kost tal-akkwist tal-klijent (CAC), il-valur tul il-ħajja (LTV), id-dħul medju għal kull utent (ARPU), il-prezzar għal kull membru fix-xahar (PMPM), u d-distinzjoni fis-suq tal-impjegaturi bejn **ROI u VOI** (valur fuq investiment).

## Għaliex huwa importanti

L-apps tas-saħħa jiffaċċjaw għafsa strutturali: l-akkwist huwa għali (pretensjonijiet regolati, barrieri ta' fiduċja, kostijiet ta' konformità) filwaqt li ż-żamma hija l-agħar minn kwalunkwe vertikali tas-softwer (~90% abbandun fi 30 jum — ara [iż-żamma u t-tluq](../iż-żamma-u-t-tluq/)). It-test standard tal-vijabbiltà — **LTV:CAC ≥ 3:1** — għalhekk huwa brutalment iebes fis-saħħa tal-konsumatur, li hija r-raġuni li l-industrija temigra lejn mudelli B2B2C: impjegaturi, assiguraturi u sistemi tas-saħħa li jħallsu PMPM għal popolazzjonijiet, fejn ix-xerrej mhux l-individwu li jitlaq.

## Il-matematika

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## Eżempju maħdum

App tal-irqad B2C: £6.99 fix-xahar, tluq fix-xahar 18%, CAC imħallat £38.

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## Rabta mal-inġinerija tas-softwer

L-għażliet tal-inġinerija jistabbilixxu ż-żewġ naħat tal-proporzjon: il-**kost tas-servizz** huwa arkitettura ([l-ekonomija unitarja tal-cloud](../l-ekonomija-unitarja-tal-cloud/) — il-marġni PMPM jgħix jew imut fuq il-kost tal-infrastruttura għal kull membru), u l-**LTV** huwa inġinerija taż-żamma (kull punt ta' tluq huwa dħul aritmetiku — il-matematika tal-QALY tat-tema taż-[żamma](../iż-żamma-u-t-tluq/) għandha tewmi eżatt tad-dħul). Għall-prodotti tas-saħħa speċifikament, id-dashboard tal-ekonomija unitarja għandu jġorr it-tielet linja maġenb LTV u CAC: **il-valur tas-saħħa għal kull utent miksub** (QALYs peżati biż-żamma × limitu) — għax is-swieq ta' min iħallas u stil DiGA dejjem aktar jipprezzaw fuqha, u għax prodott li l-ekonomija unitarja kummerċjali u klinika tiegħu jiddevjaw (profittabbli iżda inert għas-saħħa, jew effettiv iżda ma jistax jiġi ffinanzjat) jeħtieġ jaf liema problema għandu.

## Nases komuni

- **LTV mit-tluq tal-koorti bikrin**: it-tluq jistabbilizza 'l isfel; iżda wkoll superstiti — l-adotturi bikrin jibqgħu aħjar mill-udjenzi skalati. Uża data ta' koorti maturi.
- **CAC imħallat bejn kanali**: il-CAC tar-reklami soċjali mħallsa u dak tar-riferiment minn klinik ivarjaw b'10×, bi profili ta' żamma opposti — issegmenta jew tiġi mqarraq.
- **PMPM mingħajr limiti tal-użu**: membri bi involviment estrem jistgħu jaqilbu l-marġni; immudella d-distribuzzjoni, mhux il-medja.
- **VOI ippreżentat bħala ROI** lil CFO — il-falliment ta' kredibbiltà li l-industrija tal-benessri tal-impjegaturi qattgħet għaxar snin taqla'.

## Sorsi

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
