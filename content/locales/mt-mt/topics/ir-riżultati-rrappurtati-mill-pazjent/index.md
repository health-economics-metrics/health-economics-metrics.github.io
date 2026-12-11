# Ir-Riżultati Rrappurtati mill-Pazjent (PROMs, PREMs, MCID)

Il-PROMs huma strumenti standardizzati fejn il-pazjenti jirrapportaw l-istat ta' saħħithom stess (sintomi, funzjoni, kwalità tal-ħajja); il-PREMs jaqbdu l-*esperjenza* tal-kura. L-**MCID** — id-differenza klinikament importanti minima — hija l-iżgħar bidla fil-punteġġ li l-pazjenti verament jipperċepixxu bħala ta' benefiċċju: il-linja li kull titjib iddikjarat irid jaqbeż.

## Għaliex huwa importanti

Il-PROMs huma l-munita primarja tal-effikaċja għas-saħħa diġitali: l-apps rarament iċaqalqu l-mortalità, iżda jistgħu b'mod kredibbli jċaqalqu punteġġi ta' sintomi vvalidati. L-istrumenti li jimportaw huma ftit u standardizzati — **PHQ-9** (dipressjoni, 0–27; faxex ta' severità f'5/10/15/20), **GAD-7** (ansjetà, 0–21; faxex f'5/10/15), **EQ-5D** (utilità għall-[QALYs](../is-sena-ta-ħajja-aġġustata-skont-il-kwalità/)) — u r-regolaturi, il-korpi HTA u min iħallas jaċċettawhom preċiżament għax huma komparabbli bejn prodotti u provi. L-MCID hija l-bieb tal-onestà: MCID tal-PHQ-9 ≈ 5 punti, GAD-7 ≈ 4, l-indiċi EQ-5D normalment ~0.03–0.08 — bidla statistikament sinifikanti ta' 1.5 punt tal-PHQ-9 fuq kampjun kbir hija *reali iżda klinikament bla tifsira*, u reviżur tal-evidenza se jgħid hekk.

## Il-matematika

```
PROM scoring: instrument-specific sums (e.g., PHQ-9 = Σ 9 items × 0–3)

MCID estimation:
  anchor-based:      score change among patients who report "somewhat better"
  distribution-based: ≈ 0.5 × SD of baseline scores (rough heuristic)

Response rate framing (for trials and dossiers):
  responder = patient improving ≥ MCID (or ≥50% for PHQ-9 convention)
  NNT = 1 / (responder rate_treatment − responder rate_control)
  — see number-needed-to-treat.md
```

## Eżempju maħdum

App ta' appoġġ għad-dipressjoni, RCT kontra lista ta' stennija, 12-il ġimgħa:

```
PHQ-9 change: app −6.2 points, control −2.1 → adjusted difference −4.1
MCID check: 4.1 < 5 → mean difference below MCID; report responders instead:
  responders (≥5-point drop): app 48%, control 22% → ARR 26%
  NNT = 1/0.26 ≈ 4 — four users treated per additional clinical response

Economic bridge: responders' EQ-5D gain 0.06 sustained 6 months
  = 0.03 QALYs; per 1,000 users: 260 extra responders × 0.03 = 7.8 QALYs
  ≈ £156,000–£234,000 of health value at NICE thresholds
```

Il-qafas tar-responders/NNT jibqa' wara r-reviżjoni fejn id-differenza medja taħt l-MCID kienet tiġi miċħuda.

## Rabta mal-inġinerija tas-softwer

Il-PROMs huma problema ta' ġbir ta' data li s-softwer jinsab f'qagħda unika biex isolviha: strumenti fl-app jiksbu rati ta' tlestija u densità lonġitudinali li l-karta qatt ma kisbet, u jittrasformaw it-telemetrija rutinarja tal-prodott f'evidenza ta' grad HTA ([EQ-5D](../eq-5d/) huwa ħames skrins). Regoli tal-inġinerija: uża l-istrument ivvalidat *kelma b'kelma* (il-bidla fil-kliem tinvalidah — japplika l-liċenzjar); skeda l-kejl skont il-protokoll, mhux skont il-konvenjenza tal-involviment (li tkejjel utenti attivi biss huwa preġudizzju tas-superstiti — ara [iż-żamma](../iż-żamma-u-t-tluq/)); u sakkar il-verżjoni tad-data tal-istrument bħal kwalunkwe skema — bidla fil-kliem f'nofs l-istudju hija korruzzjoni tad-data. Il-PREMs jikkorrispondu għal strumenti stil CSAT/NPS, u tapplika l-istess lezzjoni: standardizzat jegħleb lil dak magħmul id-dar kull fejn l-udjenza hija min iħallas. Għal strument speċifiku għall-produttività tax-xogħol, ara [WPAI](../indeboliment-tal-produttività-fix-xogħol-u-tal-attività/).

## Nases komuni

- **Sinifikat statistiku taħt l-MCID** ippreżentat bħala benefiċċju kliniku — l-inflazzjoni l-aktar komuni fil-qasam.
- **Rigressjoni lejn il-medja**: l-utenti jidħlu fil-quċċata tas-sintomi; qabel/wara ta' driegħ wieħed jissovraestima bil-kbir — il-komparaturi mhumiex negozjabbli.
- **Xiri ta' strumenti**: tħaddem PHQ-9, GAD-7 u WHO-5, imbagħad tirrapporta dak li ċċaqlaq — irreġistra l-primarju minn qabel.
- **Pressjoni tal-istħarriġ tal-kunsens diġitali**: li timbotta lill-utenti lejn tweġibiet favorevoli tħassar l-istrument (u r-reviżuri jafu r-rati bażi).

## Sorsi

- MCID estimation review (EQ-5D). <https://pmc.ncbi.nlm.nih.gov/articles/PMC10526144/>
- PROMs vs PREMs primer. <https://www.forcetherapeutics.com/blog/whats-the-difference-between-pros-proms-pro-pms-and-prems>
- Kroenke K, et al. PHQ-9 validation literature. <https://pubmed.ncbi.nlm.nih.gov/11556941/>
