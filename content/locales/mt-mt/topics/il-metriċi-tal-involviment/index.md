# Il-Metriċi tal-Involviment

Il-metriċi tal-involviment ikejlu kemm l-utenti verament jużaw app tas-saħħa: il-"stickiness" DAU/MAU, il-frekwenza u t-tul tas-sessjonijiet, l-użu tal-funzjonijiet. Fis-saħħa diġitali, l-involviment mhux vanità — huwa **doża**: l-espożizzjoni li minnha jrid jgħaddi kwalunkwe effett kliniku.

## Għaliex huwa importanti

Mediċina li tibqa' fil-flixkun ma tfejjaq lil ħadd; app li tibqa' mhux installata jew mhux miftuħa hija l-istess mod ta' falliment. Kull pretensjoni ekonomika tas-saħħa għal prodott tas-saħħa tal-konsumatur timmultiplika permezz tal-involviment — l-effikaċja murija fi provi tkejlet f'ċertu livell ta' użu, u l-valur fid-dinja reali jiskala ma' kemm l-użu tal-implimentazzjoni joqrob lejn dak il-livell. Punti ta' referenza standard tal-prodott: DAU/MAU ta' madwar **20% jitqies b'saħħtu** għall-apps mobbli b'mod ġenerali, &gt;25% eċċezzjonali; l-apps tas-saħħa spiss jimxu aktar baxxi.

## Il-matematika

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## Eżempju maħdum

L-istudju ewlieni ta' app tal-pressjoni tad-demm wera tnaqqis sistoliku ta' 6 mmHg fost utenti li rreġistraw ≥4 qari fil-ġimgħa. Fl-implimentazzjoni fuq 50,000 utent irreġistrat:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

Din il-multiplikazzjoni — permezz tal-lembut tal-involviment sad-doża effettiva — hija l-aktar post komuni wieħed fejn l-ekonomija tas-saħħa diġitali tintefaħ.

## Rabta mal-inġinerija tas-softwer

L-inġiniera huma s-sidien tal-lembut tal-involviment, li jagħmilhom sidien ta' varjabbli *kliniku*: il-frizzjoni tal-onboarding, l-istrateġija tan-notifiki, il-ħin tat-tagħbija u r-reżiljenza offline kollha jċaqalqu d-doża kkunsinnata. Żewġ implikazzjonijiet tad-disinn: instrumenta l-**azzjoni klinikament sinifikanti** (qari rreġistrat, lezzjonijiet lesti), mhux il-ftuħ — DAU mibni fuq sessjonijiet li jaqbżu min-notifika huwa frodi tad-doża; u ittratta l-miri tal-involviment bħala miri ta' *biżżejjed*, mhux massimizzazzjoni — app li tikseb ir-riżultat tagħha f'5 minuti fil-ġimgħa u titwarrab hija klinikament ideali u metrikament "fqira" (ara l-involviment effettiv f'[aderenza u persistenza](../l-aderenza-u-l-persistenza/)). Agħti valur lix-xogħol tal-involviment innifsu permezz tal-mudell tal-effett fuq il-popolazzjoni hawn fuq: gwadann ta' 2 punti fis-sehem tad-doża effettiva huwa linja ta' QALY li tista' tiġi kkwantifikata.

## Nases komuni

- **L-involviment bħala riżultat**: l-użu huwa mezz; ir-riżultat huwa l-[PROM](../ir-riżultati-rrappurtati-mill-pazjent/) jew l-endpoint kliniku.
- **Medji fuq użu bimodali**: il-popolazzjonijiet tal-apps tas-saħħa jinqasmu f'utenti dedikati u fatati; il-medji ma jiddeskrivu lil ħadd — aqsamhom f'koorti.
- **Inflazzjoni tad-doża b'disinni skuri**: strikkjet u notifiki ta' ħtija jgħollu l-metriċi u jistgħu jagħmlu ħsara lill-popolazzjonijiet anzjużi li l-apps tas-saħħa jaqdu; il-prodotti kliniċi jġorru etika klinika.
- **Provenjenza tal-punti ta' referenza tal-bejjiegħa**: il-biċċa l-kbira tal-punti ta' referenza tal-involviment ippubblikati ġejjin minn bejjiegħa tal-analitika, mhux minn reviżjoni bejn il-pari; ikkalibra kontra l-provi tiegħek stess.

## Sorsi

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
