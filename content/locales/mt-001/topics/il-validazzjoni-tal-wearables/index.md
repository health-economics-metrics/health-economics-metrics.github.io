# Il-Validazzjoni tal-Wearables

Il-metriċi tal-validazzjoni jikkwantifikaw kemm il-kejl ta' wearable jaqbel ma' standard tad-deheb kliniku (ECG għar-rata tal-qalb, polisomnografija għall-irqad): **MAPE**, korrelazzjoni ta' konkordanza, ftehim Bland–Altman — flimkien mal-metriċi operazzjonali li jiggejtjaw il-kwalità tad-data fid-dinja reali: **konformità fil-ħin ta' lbies** u **kompletezza tad-data**.

## Għaliex huwa importanti

Il-validazzjoni hija l-prekundizzjoni għal kull ħaġa aktar 'l isfel: apparat li ma jistax jipprova ftehim ma' kejl ta' referenza ma jistax jankra [endpoints diġitali](../l-endpoints-u-l-bijomarkaturi-diġitali/), jappoġġja [kontijiet RPM](../l-ekonomija-tal-monitoraġġ-tal-pazjent-mill-bogħod/), jew iġorr pretensjonijiet kliniċi. Il-limiti aċċettati fil-qasam għar-rata tal-qalb: **MAPE ≤5%** (strett) jew **≤10%** (laxk) kontra l-ECG. Punti ta' referenza mil-letteratura: Oura Gen 3 HR mistrieħ MAPE 1.67% (CCC 0.97); Fitbit Charge 6 MAPE ~5.5% — l-apparati tal-konsumatur issa jaqsmu l-linja tal-grad kliniku, li hija eżattament ir-raġuni li l-kejl jimporta għal kull apparat u għal kull kundizzjoni.

## Il-matematika

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

Il-validazzjoni trid tiġi rrappurtata **għal kull kundizzjoni ta' attività** (mistrieħ, moviment, irqad) u għal kull popolazzjoni — is-sensing ottiku PPG jiddeterjora b'artefatti tal-moviment, kuntatt dgħajjef u tonijiet tal-ġilda aktar skuri, mod ta' falliment dokumentat u rilevanti għall-ekwità.

## Eżempju maħdum

Programm ta' sala virtwali jagħżel wearable ta' monitoraġġ. Kandidat A: MAPE fil-mistrieħ 2.1%, MAPE fl-eżerċizzju 11.4%. Kandidat B: mistrieħ 3.8%, eżerċizzju 6.9%.

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## Rabta mal-inġinerija tas-softwer

L-inġiniera jikkunsmaw data tal-validazzjoni meta jagħżlu sensuri u *jipproduċuha* meta jibnu funzjonijiet ta' kejl — iż-żewġ rwoli jeħtieġu l-istess dixxiplina: ittestja fil-kundizzjoni tal-implimentazzjoni, mhux f'dik tad-demo (l-analoġija tas-softwer: benchmarking fuq il-piż tax-xogħol tal-produzzjoni tiegħek, mhux dak tal-bejjiegħ). Il-ħin ta' lbies u l-kompletezza huma riżultati tal-inġinerija tal-prodott — il-kumdità, il-ħajja tal-batterija, id-disinn tar-ritwal taċ-ċarġjar u l-affidabbiltà tas-sinkronizzazzjoni jiddeterminaw jekk il-gate ta' kontijiet RPM ta' 16-il jum fi 30 jintlaħaqx ([l-ekonomija tal-monitoraġġ tal-pazjent mill-bogħod](../l-ekonomija-tal-monitoraġġ-tal-pazjent-mill-bogħod/)) u jekk is-settijiet ta' data tal-prova jistgħux jiġu analizzati. Ittratta d-data nieqsa bħala sinjal iddisinjat: iddistingwi "mhux liebes", "liebes iżda ma hemmx sinjal", u "sinkronizzazzjoni falliet" fl-iskema mill-ewwel jum — magħfusa f'null, jivvelenaw kull analiżi aktar 'l isfel.

## Nases komuni

- **MAPE aggregat li jaħbi falliment speċifiku għall-kundizzjoni** — in-nassa tal-eżempju maħdum.
- **Popolazzjoni tal-validazzjoni ≠ popolazzjoni tal-implimentazzjoni**: età, ton tal-ġilda, tregħid u obeżità kollha jċaqalqu l-iżball tas-sensur ottiku; iċċekkja d-demografija tal-istudju.
- **Korrelazzjoni rrappurtata fejn jeħtieġ ftehim**: Pearson r għoli bi preġudizzju sistematiku xorta jikklassifika ħażin kontra limiti assoluti — insisti fuq CCC/Bland–Altman.
- **Kompletezza minfuħa b'imputazzjoni**: lakuni mimlija rrappurtati bħala data osservata.

## Sorsi

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
