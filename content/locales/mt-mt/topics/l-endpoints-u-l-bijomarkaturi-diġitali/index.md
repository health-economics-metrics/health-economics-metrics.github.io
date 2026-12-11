# L-Endpoints u l-Bijomarkaturi Diġitali

Bijomarkatur diġitali huwa miżura oġġettiva fiżjoloġika jew tal-imġiba miġbura permezz ta' sensuri (veloċità tal-mixi mit-telefon, irqad minn wearable, tregħid mill-aċċellerometrija). Endpoint diġitali huwa miżura bħal din elevata għal **riżultat ta' prova** — użata biex turi l-effett tat-trattament. Il-promozzjoni minn "data li l-apparat jibgħat" għal "evidenza li regolatur jaċċetta" tgħaddi minn sellum ta' validazzjoni definit.

## Għaliex huwa importanti

Il-provi tradizzjonali għandhom endpoints episodiċi (żjarat fil-klinika kull 3 xhur) u għaljin; l-endpoints diġitali huma kontinwi, ekoloġiċi (il-ħajja reali, mhux prestazzjoni fil-klinika) u rħas għal kull osservazzjoni — jistgħu jiċkienu l-provi, jindikaw effetti aktar kmieni, u jippermettu studji deċentralizzati. Il-problema hija l-validazzjoni: il-qafas aċċettat (allinjat mal-FDA, tliet pilastri) jeħtieġ **verifika/validazzjoni analitika** (is-sensur ikejjel il-kwantità fiżika b'mod preċiż), **validazzjoni klinika** (il-miżura tirrifletti l-istat kliniku li tiddikjara), u **aspett sinifikanti tas-saħħa** muri (il-pazjenti jinteressahom dak li jaqbad). Endpoint mingħajr it-tlieta huwa telemetrija, mhux evidenza.

## Il-matematika

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Eżempju maħdum

Prova dwar il-marda ta' Parkinson tikkunsidra l-veloċità tal-mixi minn sensur tal-polz kontra punteġġi ġudikati fil-klinika kull kwart:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## Rabta mal-inġinerija tas-softwer

L-endpoints diġitali huma dixxiplina ta' inġinerija tad-data lebsa ħwejjeġ kliniċi: **provenjenza u verżjonar** (aġġornamenti tal-algoritmu f'nofs l-istudju jheddu l-komparabbiltà — il-problema [PCCP](../il-valutazzjoni-regolatorja-tal-ai/) f'forma ta' prova; sakkar il-verżjoni u vvalida bil-pont); **disinn tad-data nieqsa** (il-lakuni fil-ħin ta' lbies huma informattivi, mhux każwali — ara [il-validazzjoni tal-wearables](../il-validazzjoni-tal-wearables/); l-għażliet tal-imputazzjoni huma pretensjonijiet xjentifiċi); u **deċiżjonijiet ta' qsim edge/cloud** li jibdlu liema sinjal mhux ipproċessat jista' jiġi rkuprat aktar tard. Timijiet li jittrattaw il-pipeline tal-kejl bħala softwer regolat mill-ewwel jum — ittestjat, bil-verżjonijiet, dokumentat — jixtru l-kredibbiltà tal-endpoints tagħhom bl-irħis; li tqiegħed il-validazzjoni lura fuq pipeline li mexa malajr huwa fejn imutu l-programmi tal-endpoints diġitali.

## Nases komuni

- **Korrelazzjoni mal-klinika bħala validazzjoni sħiħa**: li taqbel ma' miżura klinika difettuża jipprova eredità, mhux verità; ivvalida kontra l-aspett sinifikanti tas-saħħa.
- **Riskju regolatorju tal-endpoint ġdid**: endpoint bla preċedent jista' jkun superjuri xjentifikament u xorta jgħarraq sottomissjoni — involvi r-regolaturi kmieni (jeżistu programmi ta' kwalifika).
- **Nuqqas ta' tqabbil bejn sensur u popolazzjoni**: validazzjoni fuq poluz żgħażagħ u b'saħħithom, implimentazzjoni f'pazjenti anzjani bi tregħid u differenzi fil-pigmentazzjoni li l-PPG qatt ma ra.
- **Drift tal-karatteristiċi**: it-taħriġ mill-ġdid tal-algoritmu tal-mixi fuq data ġdida jerġa' jiddefinixxi bil-kwiet l-endpoint f'nofs l-istudju.

## Sorsi

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
