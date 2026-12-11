# Iż-Żamma u t-Tluq

Iż-żamma tkejjel x'frazzjoni ta' koorti ta' utenti għadha attiva N jiem wara li bdiet (kurvi D1/D7/D30); it-tluq huwa l-kumplement tagħha. Il-linja bażi brutali tas-saħħa diġitali: **madwar 90% tal-utenti tal-apps tas-saħħa jabbandunaw fi żmien 30 jum** — iż-żamma D30 tas-saħħa diġitali tkun ~3–4% kontra medja tal-apps kollha ta' ~6%.

## Għaliex huwa importanti

Eysenbach semma dan fl-2005: il-**liġi tal-attrizzjoni** — it-telf ta' utenti b'rati għoljin huwa proprjetà intrinsika u strutturali tal-interventi tal-eHealth, mhux bug tal-implimentazzjoni, bl-attrizzjoni fil-provi tal-eHealth li rutinarjament taqbeż il-50%. Il-konsegwenza ekonomika hija totali: iż-żamma tiddefinixxi t-*tieqa tat-trattament* li fiha jista' jiġi kkunsinnat kwalunkwe benefiċċju, u l-[ekonomija unitarja](../l-ekonomija-unitarja-tal-apps-tas-saħħa/) — CAC imħallas għal kull utent li jibqa' 12-il jum ma jagħti la LTV u lanqas QALYs. Kwalunkwe mudell ekonomiku għal prodott tas-saħħa tal-konsumatur li ma jpeżax il-benefiċċji bil-kurva taż-żamma qed jiddeskrivi prodott li ma jeżistix.

## Il-matematika

```
Retention_Dn = users active on day n / cohort size × 100
Churn rate   = users lost in period / users at period start × 100

Benefit weighting (the health-economics move):
  expected benefit per acquired user = Σ_t retention(t) × benefit rate(t)
  ≈ area under the retention curve × per-time benefit
  — NOT trial benefit × 100% of acquired users

Cost per retained-at-D30 user = CAC / D30 retention
  (at 4% D30, a £5 CAC is really £125 per retained user)
```

## Eżempju maħdum

App tas-saħħa mentali: il-prova wriet 0.02 QALY miksuba għal kull utent li jlesti 8 ġimgħat. Koorti ta' implimentazzjoni ta' 100,000 download, żamma D7 25%, D30 8%, ġimgħa-8 4%:

```
Completers          = 100,000 × 0.04 = 4,000
QALYs delivered     = 4,000 × 0.02 = 80  (not 100,000 × 0.02 = 2,000)
At £20,000/QALY     = £1.6M of health value (not £40M)

Per-download health value = £16 — the number that should set what a
payer will pay per download, and it is 4% of the naive claim.
Retention improvement case: moving week-8 completion 4% → 6% adds
40 QALYs/year ≈ £800k — retention engineering IS health production.
```

## Rabta mal-inġinerija tas-softwer

Iż-żamma hija l-metrika fejn l-inġinerija tal-prodott l-aktar direttament timmanifattura valur tas-saħħa, skont l-aritmetika hawn fuq. Il-prattiki li jċaqalquha huma ordinarji: ħin sal-ewwel valur fl-onboarding, disinn tar-re-engagement, prestazzjoni, u kruċjalment **tlestija ppjanata tad-doża** — programm b'tmiem definit (8 ġimgħat, imbagħad gradwazzjoni) għandu jkejjel it-*tlestija*, mhux DAU perpetwu, biex l-metrika tallinja mal-mudell kliniku minflok mal-mudell tal-attenzjoni ffinanzjat bir-reklami. L-analiżi tas-sopravivenza hija l-kaxxa tal-għodda t-tajba (l-istess matematika Kaplan-Meier bħal [snin ta' ħajja miksuba](../is-snin-ta-ħajja-miksuba/)); aqsam il-kurvi skont il-kanal tal-akkwist, għax it-taħlita tal-kanali tbiddel iż-żamma aktar milli jagħmlu l-biċċa l-kbira tal-funzjonijiet.

## Nases komuni

- **Ħasil bil-maqlub tal-intenzjoni li titratta**: il-provi jirrapportaw lil dawk li lestew; l-ekonomija tal-implimentazzjoni trid tgħodd lil kull min inkiseb (it-twissija ewlenija ta' Eysenbach).
- **Teatru taż-żamma**: utenti "attivi" mmexxija min-notifiki li qatt ma jagħmlu l-azzjoni terapewtika (ara [il-metriċi tal-involviment](../il-metriċi-tal-involviment/)).
- **Tqabbil tal-kurvi bejn definizzjonijiet**: "attiv" definit bħala ftuħ kontra azzjoni sinifikanti jċaqlaq id-D30 b'multipli.
- **Tinjora min jitlaq**: jekk l-aktar morda jitilqu l-aktar malajr, il-benefiċċji għal kull utent jaqgħu waqt li ż-żamma titjieb fost dawk b'saħħithom — qabbad il-kurvi mat-taħlita tal-każijiet (ara [il-firxa u l-ekwità](../il-firxa-u-l-ekwità/)).

## Sorsi

- Eysenbach G. "The law of attrition." JMIR 2005;7(1):e11. <https://www.jmir.org/2005/1/e11/>
- Mobile app retention benchmarks. <https://uxcam.com/blog/mobile-app-retention-benchmarks/>
- Healthcare product benchmarks. <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
