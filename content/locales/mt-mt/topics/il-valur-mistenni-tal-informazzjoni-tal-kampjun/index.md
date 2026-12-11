# Il-Valur Mistenni tal-Informazzjoni tal-Kampjun (EVSI)

L-EVSI huwa l-valur ta' studju *propost speċifiku* — disinn partikolari, daqs ta' kampjun partikolari — qabel ma jitmexxa, għall-kuntrarju tal-[EVPI](../il-valur-mistenni-tal-informazzjoni-perfetta/), li jagħti prezz lill-eliminazzjoni tal-inċertezza kollha. L-EVSI jwieġeb il-mistoqsija li l-finanzjatur tar-riċerka verament jiffaċċja: "din il-prova, b'dan id-daqs, tiswa l-kost tagħha?"

## Għaliex huwa importanti

L-EVPI jgħidlek il-limitu ta' dak li kwalunkwe riċerka tista' tiswa; qatt ma jgħidlek jekk il-prova quddiemek taqbiżx il-linja. Finanzjatur nazzjonali tar-riċerka li jagħżel bejn pilot ta' 50 pazjent u prova definittiva ta' 500 pazjent jeħtieġ ikun jaf kemm jiswa *kull disinn speċifiku*, mhux biss il-valur tal-onnixxjenza. L-EVSI jipprovdi dak in-numru, u għax jiskala mad-daqs tal-kampjun, iħalli lill-finanzjatur isib id-daqs li jimmassimizza l-benefiċċju nett mistenni minflok jaqta'.

Din hija wkoll ir-raġuni għaliex l-EVSI dejjem ikun anqas jew daqs l-EVPI: kampjun finit jista' jsolvi l-inċertezza biss parzjalment, u studju li jidher li jiswa aktar mill-informazzjoni perfetta huwa sinjal li l-kalkolu huwa żbaljat, mhux riżultat reali.

## Il-matematika

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

Il-forma ġenerali hija aspettazzjoni imbarkata għax ir-riżultat futur tal-istudju huwa nnifsu inċert: trid tieħu medja fuq kull sett ta' data li l-istudju jista' jipproduċi, u għal kull wieħed terġa' tikkalkula l-aħjar deċiżjoni mogħtija t-twemmin aġġornat (posterjuri). L-approssimazzjoni normali b'forma magħluqa tibdel dak il-kost komputazzjonali ma' proporzjon wieħed, valida meta l-parametru inċert u d-data jkunu (bejn wieħed u ieħor) distribwiti normalment u konjugati — konvenjenza, mhux liġi universali. Il-Monte Carlo imbarkat sħiħ huwa l-metodu ġenerali meta dik is-suppożizzjoni ma tgħoddx. Ara [l-analiżi probabilistika tas-sensittività](../l-analiżi-probabilistika-tas-sensittività/) għall-kampjuni tal-PSA li l-EVSI normalment jiġi stmat minnhom.

## Eżempju maħdum

Nibnu fuq l-eżempju maħdum tal-[EVPI](../il-valur-mistenni-tal-informazzjoni-perfetta/) — l-implimentazzjoni ta' assistent AI għad-dokumentazzjoni għal 5,000 kliniku, fejn l-EVPI nstab li huwa £1.2M — u nesprimu l-istess EVPI hawn f'liri sħaħ: **EVPI = £1,200,000**.

Hemm propost studju pilota ta' 50 kliniku. Mill-proporzjon bejn il-varjanza tat-twemmin preċedenti u l-preċiżjoni tal-kejl tal-pilot, id-daqs tal-kampjun ekwivalenti għall-preċedenti joħroġ `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

Il-pilot jiswa £120,000:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

ENBS pożittiv b'mod ċar: iffinanzja l-pilot. Jekk l-istess deċiżjoni ta' akkwist terġa' sseħħ fi 3 trusts reġjonali simili, il-valur tal-pilot jiskala:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## Rabta mal-inġinerija tas-softwer

L-EVSI huwa l-ekonomija ta' kif tagħżel *kemm ikun kbir* pilot jew test A/B, mhux biss jekk għandekx tmexxi wieħed:

- **Id-daqs tal-kampjun bħala deċiżjoni ta' investiment.** Beta ta' 50 utent u implimentazzjoni fi stadji għal 5,000 utent huma "studji" differenti b'EVSI differenti u kostijiet differenti — l-EVSI jħallik tqabbilhom fuq l-istess bażi minflok tassumi li "aktar data dejjem aħjar".
- **L-ENBS, mhux l-EVSI waħdu, huwa t-test ta' kummissjonar.** Studju b'EVSI għoli iżda b'kost li jiekol il-biċċa l-kbira minnu huwa proposta dgħajfa; ir-regola ta' deċiżjoni hija l-benefiċċju nett mistenni tal-kampjunar, eżattament bħalma każ ta' negozju jnaqqas il-kost mill-benefiċċju minflok jirrapporta l-benefiċċju biss.
- **Ir-redditi li jonqsu huma espliċiti.** Għax EVSI(n) jiżdied ma' `n/(n+n0)`, li tirdoppja d-daqs ta' pilot qatt ma tirdoppja l-valur tiegħu — verżjoni formali tal-istint tal-inġinerija li esperiment akbar għandu valur marġinali ta' informazzjoni dejjem jonqos.

## Nases komuni

- **Tapplika l-approssimazzjoni normali barra mis-suppożizzjonijiet tagħha.** Tgħodd biss għal inċertezza ta' parametru wieħed u bejn wieħed u ieħor konjugata; mudell ta' deċiżjoni verament mhux lineari jew b'ħafna parametri jeħtieġ Monte Carlo imbarkat sħiħ, mhux din il-qasira.
- **Tqabbel l-EVSI mal-kost fi flus biss.** L-EVSI jrid jiġi miżun kontra l-kost *sħiħ* tal-istudju, inkluż il-kost tad-dewmien tad-deċiżjoni tiegħu stess — ara [il-kost tad-dewmien](../il-kost-tad-dewmien/) — mhux biss il-fattura tal-istudju.
- **Tittratta EVSI &gt; EVPI bħala sejba reali.** L-EVSI qatt ma jista' jaqbeż l-EVPI mill-kostruzzjoni; kalkolu li jipproduċi dan huwa żball fil-mudell, mhux skoperta.

## Sorsi

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
