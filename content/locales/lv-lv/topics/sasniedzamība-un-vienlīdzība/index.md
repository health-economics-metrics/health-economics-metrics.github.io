# Sasniedzamība un vienlīdzība

RE-AIM — Reach (sasniedzamība), Effectiveness (efektivitāte), Adoption (pieņemšana), Implementation (ieviešana), Maintenance (uzturēšana) — ir standarta ietvars intervences *populācijas* ietekmes vērtēšanai. Tā centrālā aritmētika: **sabiedrības veselības ietekme ≈ sasniedzamība × efektivitāte**. Digitālie rīki pievieno vienlīdzības dimensiju: digitālā plaisa nozīmē, ka sasniedzamība ir sistemātiski nevienmērīga, un digitāla pirmā piegāde var paplašināt veselības atšķirības, ko tā cenšas mazināt.

## Kāpēc tas ir svarīgi

Sistemātiski pārskati, kas mVeselībai piemēro RE-AIM, atrod konsekventu rokrakstu: spēcīga sasniedzamība un pieņemšana, **vāja efektivitāte un uzturēšana** — lietotnes viegli izplatās un ātri izdziest. Nacionālam veselības dienestam tas nozīmē, ka iespaidīgs produkts uz vienu lietotāju var būt slikta populācijas investīcija un otrādi: mēreni efektīvs rīks, kas sasniedz miljonus, var dot vairāk nekā spožs, kas sasniedz tūkstošus (skatiet [HALE](../veselībai-koriģēts-paredzamais-mūža-ilgums/) aritmētiku). Vienlīdzība nav blakus ierobežojums, bet vērtības dzinējs: digitālā atstumtība iet līdzi vecumam, trūkumam, invaliditātei un valodai — tieši populācijām ar vislielāko ārstējamo slogu —, tāpēc robežas atstumtajam lietotājam bieži ir *virs vidējā* potenciālais ieguvums. Par formālu statistisku mēru ar sociāli ekonomisko stāvokli saistītai veselības nevienlīdzībai skatiet [koncentrācijas indeksu](../koncentrācijas-indekss/).

## Matemātika

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## Izstrādāts piemērs

Digitāla diabēta profilakses programma, ziņota divējādi:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## Saistība ar programmatūras inženieriju

Sasniedzamība lielā mērā ir inženierijas artefakts: ierīces un operētājsistēmas minimālās prasības, joslas platuma pieņēmumi, valodu atbalsts, piekļūstamības atbilstība (WCAG), identitātes pārbaudes šķēršļi un izplatīšana tikai lietotņu veikalā katrs izgriež populācijas no saucēja — parasti neredzami, jo atstumtie lietotāji analītikā nekad neparādās. Inženierijas prakses, kas kustina vienlīdzību: mēriet *saucēju* (instrumentējiet atbilstošo populāciju, ne tikai lietotājus); budžetējiet veiktspēju vecām ierīcēm un sliktam savienojumam; piegādājiet digitāli atbalstītus ceļus (telefons, īsziņa, kiosks) kā pirmšķirīgas plūsmas, nevis kauna kanālus; un katru paneļa metriku sadaliet pa vienlīdzības dimensijām — nesadalīts vidējais ir vieta, kur slēpjas nevienlīdzība ([GDS pārņemšana](../gds-pakalpojumu-metrikas/) nes to pašu brīdinājumu).

## Biežākās kļūdas

- **Efektivitāte ziņota pabeidzējiem, ietekme apgalvota populācijām** — sasniedzamības locekļi klusi nomesti.
- **Vienlīdzība kā pēcdoma revīzija**, nevis dizaina ieeja; sasniedzamības pievienošana vēlāk ir daudz dārgāka nekā projektēšana tai.
- **Uzturēšanas amnēzija**: RE-AIM vājākā mVeselības dimensija — ietekmes apgalvojumi aiz pierādījumu laika horizonta.
- **Tikai digitālu kanālu ietaupījumi**, kas pārceļ izmaksas uz atstumtiem lietotājiem un priekšējās līnijas darbiniekiem (skatiet [GDS pakalpojumu metrikas](../gds-pakalpojumu-metrikas/)).

## Avoti

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
