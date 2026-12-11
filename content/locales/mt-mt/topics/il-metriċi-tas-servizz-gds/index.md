# Il-Metriċi tas-Servizz GDS

Il-Service Manual tal-Government Digital Service (GDS) tar-Renju Unit jimponi erba' KPIs għal kull servizz diġitali tal-gvern: **kost għal kull tranżazzjoni, sodisfazzjon tal-utent, rata ta' tlestija, u adozzjoni diġitali**. Flimkien huma l-ekonomija minima ta' servizz diġitali pubbliku — u l-mudell li s-servizzi diġitali tan-NHS jirtu.

## Għaliex huwa importanti

Il-metriċi tal-GDS jikkodifikaw il-każ ta' negozju tal-bidla tal-kanal li ffinanzja għaxar snin ta' diġitalizzazzjoni tal-gvern: id-Digital Efficiency Report sab li t-tranżazzjonijiet diġitali huma ~20× irħas mit-telefon u ~50× irħas minn wiċċ imb wiċċ (ċifri tal-gvern lokali: web £0.15, telefon £2.83, wiċċ imb wiċċ £8.62). Iżda l-iffrankar jimmaterjalizza biss meta n-nies *ilestu* l-vjaġġ diġitali (rata ta' tlestija) *minflok* il-kanal għali (adozzjoni) — l-erba' KPIs huma mudell ekonomiku wieħed, mhux erba' dashboards.

## Il-matematika

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Eżempju maħdum

Servizz ta' ġestjoni tal-appuntamenti tan-NHS: 2M tranżazzjoni fis-sena, bħalissa 70% telefon (£3.20/sejħa) / 30% diġitali (£0.25). Disinn mill-ġdid jgħolli l-adozzjoni diġitali għal 55% u t-tlestija minn 84% għal 93%:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## Rabta mal-inġinerija tas-softwer

Dawn l-erba' KPIs huma eżempju ta' grad ta' produzzjoni ta' [tabella tal-kost-konsegwenza](../l-analiżi-tal-kost-konsegwenza/): metrika waħda tal-kost, tliet metriċi tar-riżultat, qatt ma jingħaqdu f'punteġġ. Għall-inġiniera tal-prodott, il-lezzjonijiet operazzjonali: **ir-rata ta' tlestija hija problema ta' instrumentazzjoni tal-lembut** (kull punt ta' abbandun jista' jinstab u jissewwa); **il-kost għal kull tranżazzjoni huwa [ekonomija unitarja tal-cloud](../l-ekonomija-unitarja-tal-cloud/)** flimkien mal-kostijiet tal-kanal assistit mill-persunal; **l-adozzjoni hija metrika ta' ekwità moħbija** — l-utenti li ma jistgħux jew ma jridux jibdlu l-kanali huma b'mod sproporzjonat anzjani, b'diżabilità u mċaħħda, għalhekk għeluq aggressiv tal-kanali jittrasforma "ffrankar" fi ħsara fl-aċċess (ara [il-firxa u l-ekwità](../il-firxa-u-l-ekwità/)). Il-pubblikazzjoni tal-KPIs (GOV.UK tagħmel dan, għal kull servizz) hija nnifisha mekkaniżmu: it-trasparenza tiddixxiplina t-tbassir bl-istess mod li jagħmlu l-verifiki tar-[realizzazzjoni tal-benefiċċji](../ir-realizzazzjoni-tal-benefiċċji/).

## Nases komuni

- **Adozzjoni bil-qawwa**: li tagħlaq il-linja tat-telefon tgħolli l-adozzjoni u tixħet id-domanda ta' falliment fuq il-persunal tal-ewwel linja; kejjel il-kost totali tas-sistema.
- **Tlestija mkejla mill-paġna 2**: li tibda l-lembut wara l-punt ta' waqgħa tfaħħar ir-rata.
- **Kost għal kull tranżazzjoni li jinjora l-appoġġ diġitali assistit** u t-trattament tad-domanda ta' falliment.
- **Stħarriġ ta' sodisfazzjon biss wara tlestija b'suċċess** — dawk mhux sodisfatti l-aktar qatt ma jaslu għall-istħarriġ.

## Sorsi

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
