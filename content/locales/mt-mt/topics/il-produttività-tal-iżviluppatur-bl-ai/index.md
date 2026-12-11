# Il-Produttività tal-Iżviluppatur bl-AI

Metriċi għal dak li l-għajnuna tal-kodifikazzjoni bl-AI verament tagħmel lill-output tal-inġinerija: rati ta' aċċettazzjoni tas-suġġerimenti, aċċellerazzjonijiet fi studji kkontrollati, fluss ta' PRs, u żamma tal-kodiċi. Il-bażi tal-evidenza hija ġenwinament kontradittorja — li tagħmilha studju tal-każ perfett tad-distinzjoni bejn effikaċja u effettività li l-ekonomija tas-saħħa nbniet biex tittratta.

## Għaliex huwa importanti

Iż-żewġ studji kkontrollati l-aktar ikkwotati jipponta f'direzzjonijiet opposti:

- **Peng et al. 2023 (RCT ta' GitHub Copilot)**: l-iżviluppaturi lestew kompitu ġdid ta' server HTTP **55.8% aktar malajr** b'Copilot (1s11m kontra 2s41m, n=95).
- **RCT ta' METR 2025**: żviluppaturi open-source b'esperjenza li ħadmu fuq *ir-repożitorji maturi tagħhom stess* kienu **19% aktar bil-mod** b'għodod tal-AI tal-bidu tal-2025 (16-il żviluppatur, 246 kompitu) — filwaqt li *emmnu* li kienu 20% aktar mgħaġġla.

It-tnejn huma studji tajbin. Il-kontradizzjoni hija s-sejba: l-effikaċja f'kompitu ġdid ma titrasferixxix għall-effettività f'bażi ta' kodiċi matura, u l-benefiċċju *perċepit* ma jistax jissostitwixxi l-benefiċċju mkejjel. Il-mediċina għandha ismijiet għaż-żewġ fenomeni (provi spjegattivi kontra pragmatiċi; il-problema tal-plaċebo) u makkinarju biex jittrattahom.

## Il-matematika

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## Eżempju maħdum

Organizzazzjoni ta' 500 żviluppatur tippilota assistent b'kontroll xieraq (timijiet imqabbla, 3 xhur, metriċi rreġistrati minn qabel):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

Id-distakk ta' 3× bejn il-perċepit u l-imkejjel huwa s-sejba tal-METR li taħdem fid-dinja reali; li tibbaġitja fuq rapportar proprju kien jittripla l-linja tal-benefiċċju.

## Rabta mal-inġinerija tas-softwer

L-importazzjonijiet tal-ekonomija tas-saħħa għal kull min jevalwa għodod tal-AI: mexxi **provi pragmatiċi** (il-bażi tal-kodiċi tiegħek, l-inġiniera tiegħek, biljetti reali — mhux kompiti ta' demo tal-bejjiegħ); ittratta r-**rata ta' aċċettazzjoni bħala proxy, mhux riżultat** (hija l-[PPV](../l-evalwazzjoni-tal-ai-klinika/) tas-suġġerimenti mill-perspettiva tal-iżviluppatur — aċċettazzjoni għolja b'żamma baxxa hija dijanjosi żejda); qabbad kull gwadann ta' fluss ma' **verifika tal-istabbiltà** (DORA 2025: l-AI tgħolli l-fluss, tagħmel ħsara lill-istabbiltà — intervent b'effetti sekondarji jeħtieġ analiżi tal-benefiċċju nett, skont [il-metriċi DORA](../il-metriċi-dora/)); u kklassifika l-benefiċċju b'onestà bħala kapaċità ([flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/)).

## Nases komuni

- **Trapjant ta' studju tal-bejjiegħ**: numri minn RCT fuq xogħol ġdid applikati għal xogħol f'bażi ta' kodiċi antika — eżattament l-iżball li l-istudju ta' METR kixef.
- **Rapportar proprju bħala kejl**: id-distakk ta' perċezzjoni ta' 20 punt perċentwali huwa l-akbar preġudizzju magħruf f'din il-letteratura.
- **Inflazzjoni tal-attività**: aktar PRs u aktar kodiċi huma Attività, mhux riżultati ([SPACE](../space-u-devex/)); qabbad ma' xogħol mill-ġdid u CFR.
- **Tinjora l-kurva tat-tagħlim**: kejl fit-tieni ġimgħa jaqbad effetti tan-novità f'xi direzzjoni; kejjel fi stat stabbli ([l-orizzont taż-żmien](../l-orizzont-taż-żmien/)).

## Sorsi

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
