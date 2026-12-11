# Ir-Redditu fuq l-Investiment fl-AI

Ir-ROI tal-AI huwa r-redditu tal-P&amp;L li jista' jitkejjel attribwibbli għal inizjattivi tal-AI. Il-punt ta' referenza li jqajjem il-kawtela: ir-riċerka "GenAI Divide" tal-MIT tal-2025 sabet li minkejja $30–40B ta' investiment tal-intrapriża fil-GenAI, **~95% tal-pilots ma wrew l-ebda redditu fil-P&amp;L li jista' jitkejjel** — u l-5% b'suċċess kellhom drawwiet li jistgħu jiġu identifikati.

## Għaliex huwa importanti

Is-sistemi tas-saħħa għandhom isem għall-mudell tal-pilot tal-AI: **pilotitis** — iċ-ċimiterju tan-NHS ta' apps promettenti ppilotati għal dejjem u qatt skalati. Is-sejbiet tal-MIT jaqblu b'mod nadif ma' dak li l-valutazzjoni tat-teknoloġija tas-saħħa diġà taf: il-pretensjonijiet ta' valur jeħtieġu endpoints speċifikati minn qabel, l-attribuzzjoni teħtieġ komparaturi, u "kulħadd iħoss li qed tgħin" mhix linja ta' benefiċċju. Il-minoranza b'suċċess fid-data tal-MIT ikkonċentrat f'awtomatizzazzjoni tal-back-office b'linji bażi tal-kost li jistgħu jiġu segwiti, u **għodod mixtrija rnexxew ~67% tal-ħin meta mqabbla ma' bini interni b'madwar terz ta' dak** — priors li jappartjenu f'kull każ ta' investiment fl-AI (ara [tibni jew tixtri](../tibni-jew-tixtri/)).

## Il-matematika

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## Eżempju maħdum

Grupp ta' sptar jimplimenta l-AI għal żewġ każijiet ta' użu:

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

Id-differenza mhix il-kwalità tal-AI — hija jekk il-benefiċċju kellux **linja bażi, sid, u linja fil-baġit** ([realizzazzjoni tal-benefiċċji](../ir-realizzazzjoni-tal-benefiċċji/)).

## Rabta mal-inġinerija tas-softwer

Il-playbook f'forma ta' HTA għall-investiment fl-AI: **qiegħed l-evidenza bħal-[livelli ESF ta' NICE](../il-qafas-tal-istandards-tal-evidenza-ta-nice/)** — evidenza ta' grad ta' demo għal għodod b'riskju baxx, pilots ikkontrollati qabel nefqa fl-organizzazzjoni kollha, b'gates ta' implimentazzjoni rreġistrati minn qabel (il-mudell ta' [DiGA](../il-fast-track-diga-tal-ġermanja/) ta' elenkar provviżorju b'limitu ta' żmien); **għodd l-evitar tal-kost bl-istess mod li l-ekonomija tas-saħħa tgħodd l-evitar tad-domanda** — reali biss meta linja speċifika tal-baġit tiċċaqlaq; u **agħti prezz lill-pilot innifsu bl-[EVPI](../il-valur-mistenni-tal-informazzjoni-perfetta/)** — pilot li ma jistax ibiddel id-deċiżjoni ta' implimentazzjoni jiswa £0. Għall-biċċa tal-għodod tal-iżviluppatur speċifikament, ara [il-produttività tal-iżviluppatur bl-AI](../il-produttività-tal-iżviluppatur-bl-ai/).

## Nases komuni

- **Diffużjoni tal-benefiċċju**: valur mifrux irqaq fuq eluf ta' utenti ma jistax jitkejjel mill-kostruzzjoni; agħżel każijiet ta' użu b'linji bażi kkonċentrati u li jistgħu jiġu segwiti.
- **Kostar tal-liċenzja biss**: l-integrazzjoni, l-evalwazzjoni u d-disinn mill-ġdid tal-fluss tax-xogħol normalment jiddominaw id-denominatur veru.
- **Serq tal-attribuzzjoni**: l-AI implimentata flimkien ma' disinn mill-ġdid tal-proċess tiddikjara d-delta kollu.
- **Eskalazzjoni tal-pilot mgħarraq**: li testendi pilots falluti għax li twaqqafhom jirrikonoxxi falliment — id-data tat-tmiem trid tiġi miftiehma minn qabel.

## Sorsi

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
