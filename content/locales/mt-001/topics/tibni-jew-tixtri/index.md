# Tibni jew Tixtri

"Tibni jew tixtri" hija tqabbil strutturat ta' żvilupp apposta kontra akkwist kummerċjali, fuq [TCO](../il-kost-totali-tas-sjieda/) diskontat, ħin tal-kunsinna u riskju. Il-priors empiriċi huma fuq naħa waħda: **il-kostijiet attwali tal-bini tipikament jaqbżu l-projezzjonijiet bi 30–40%**, is-soluzzjonijiet mixtrija jiġu implimentati 40–60% aktar malajr, u r-riċerka tal-MIT tal-2025 dwar il-GenAI sabet li għodod tal-AI mixtrija rnexxew ~67% tal-ħin filwaqt li bini interni rnexxew madwar terz ta' dik il-frekwenza.

## Għaliex huwa importanti

Is-sistemi tas-saħħa jiffaċċjaw din id-deċiżjoni kontinwament ("tagħmel jew tikkummissjona" fil-lingwa tan-NHS), u l-organizzazzjonijiet tal-inġinerija sistematikament jiżbaljaw fid-direzzjoni tal-bini — għax min jibni jistma l-bini, mhux it-[TCO](../il-kost-totali-tas-sjieda/), u għax il-bini huwa aktar divertenti. Il-qafas ekonomiku jisforza t-tqabbil onest: iż-żewġ għażliet ipprezzati fuq l-istess orizzont, it-tnejn aġġustati għar-riskju, u d-*differenza fil-ħin ipprezzata bħala [kost tad-dewmien](../il-kost-tad-dewmien/)* — it-terminu li l-aktar spiss jiddeċiedi t-tweġiba u l-aktar spiss jitħalla barra.

## Il-matematika

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## Eżempju maħdum

Trust jeħtieġ sistema ta' kunsens elettroniku. Tixtri: £150k fis-sena SaaS, ħaj fi 3 xhur. Tibni: stmat £600k + £120k fis-sena manutenzjoni, ħaj fi 12-il xahar.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Il-bini jibqa' tajjeb meta l-kapaċità hija differenzjanti (l-algoritmu ewlieni tal-prodott tiegħek), meta l-ebda bejjiegħ ma jilħaq limitazzjoni iebsa (sigurtà klinika, residenza tad-data), jew meta r-riskju ta' lock-in mill-bejjiegħ huwa sever u pprezzat.

## Rabta mal-inġinerija tas-softwer

Id-dixxiplina tal-ekonomija tas-saħħa li tista' tiġi trasferita hija tripla: **aġġustament tar-riskju bbażat fuq il-prior** (iż-żieda ta' 30–40% tal-baġit maqbuża hija l-preġudizzju tal-ottimiżmu tal-Green Book tas-softwer — applikaha mekkanikament, argumenta għall-eċċezzjonijiet minflok minnhom); **onestà dwar il-komparatur** (l-alternattiva għall-bini mhix "xejn", hija l-aħjar xirja disponibbli — ara [il-kost ta' opportunità](../il-kost-ta-opportunità/)); u **test ta' ekwivalenza qabel it-tqabbil tal-kost** (jekk ix-xiri u l-bini verament jilħqu l-istess speċifikazzjoni, din hija [analiżi tal-minimizzazzjoni tal-kost](../l-analiżi-tal-minimizzazzjoni-tal-kost/) u l-irħis jirbaħ; jekk le, id-differenza fir-riżultat trid tiġi vvalutata, mhux affermata).

## Nases komuni

- **Tqabbil tal-prezz tal-lista tal-bejjiegħ ma' stimi tal-bini mhux aġġustati għar-riskju** — tifħir doppju lejn il-bini.
- **Xogħol intern bi prezz żero** ("it-tim diġà hawn").
- **Lock-in mhux ipprezzat fiż-żewġ direzzjonijiet**: kostijiet ta' ħruġ mill-bejjiegħ, iżda wkoll il-bus-factor u t-tul tal-manutenzjoni tal-bini.
- **Bini mmexxi mill-identità**: "dan huwa ewlieni għalina" ddikjarat għal plumbing — ittestja d-differenzjazzjoni skont jekk il-klijenti kienux jinnotaw.

## Sorsi

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
