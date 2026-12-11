# Il-Firxa u l-Ekwità

RE-AIM — Firxa (Reach), Effettività, Adozzjoni, Implimentazzjoni, Manutenzjoni — huwa l-qafas standard biex jiġi ġġudikat l-impatt fuq il-*popolazzjoni* ta' intervent. L-aritmetika ċentrali tiegħu: **l-impatt fuq is-saħħa pubblika ≈ firxa × effettività**. L-għodod diġitali jżidu dimensjoni ta' ekwità: id-distakk diġitali jfisser li l-firxa hija sistematikament mhux indaqs, u l-kunsinna "diġitali l-ewwel" tista' twessa' l-lakuni tas-saħħa li tipprova tagħlaq.

## Għaliex huwa importanti

Reviżjonijiet sistematiċi li japplikaw RE-AIM għall-mHealth isibu firma konsistenti: Firxa u Adozzjoni qawwija, **Effettività u Manutenzjoni dgħajfa** — l-apps jinfirxu faċilment u jonqsu malajr. Għal servizz tas-saħħa nazzjonali, dan ifisser li prodott impressjonanti għal kull utent jista' jkun investiment fqir għall-popolazzjoni, u bil-maqlub: għodda modestament effettiva li tilħaq miljuni tista' tipproduċi aktar minn waħda brillanti li tilħaq eluf (ara l-aritmetika tal-[HALE](../l-istennija-tal-ħajja-aġġustata-skont-is-saħħa/)). L-ekwità mhux limitazzjoni sekondarja iżda mutur tal-valur: l-esklużjoni diġitali ssegwi l-età, il-faqar, id-diżabilità u l-lingwa — eżattament il-popolazzjonijiet li jġorru l-aktar piż li jista' jiġi ttrattat — għalhekk l-utent marġinali eskluż spiss ikollu potenzjal ta' benefiċċju *'il fuq mill-medja*. Għal miżura statistika formali tal-inugwaljanza tas-saħħa relatata mal-istat soċjoekonomiku, ara [l-Indiċi tal-Konċentrazzjoni](../l-indiċi-tal-konċentrazzjoni/).

## Il-matematika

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

## Eżempju maħdum

Programm diġitali ta' prevenzjoni tad-dijabete, irrappurtat b'żewġ modi:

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

## Rabta mal-inġinerija tas-softwer

Il-firxa hija sostanzjalment artefatt tal-inġinerija: ir-rekwiżiti minimi tal-apparat u s-sistema operattiva, is-suppożizzjonijiet tal-bandwidth, l-appoġġ tal-lingwa, il-konformità tal-aċċessibbiltà (WCAG), l-ostakli tal-verifika tal-identità u d-distribuzzjoni permezz tal-app store biss kull wieħed jaqta' popolazzjonijiet mid-denominatur — normalment b'mod inviżibbli, għax utenti esklużi qatt ma jidhru fl-analitika. Prattiki tal-inġinerija li jċaqalqu l-ekwità: kejjel id-*denominatur* (instrumenta l-popolazzjoni eliġibbli, mhux biss l-utenti); ibbaġitja l-prestazzjoni għal apparati qodma u konnettività fqira; ibgħat mogħdijiet diġitali megħjuna (telefon, SMS, kiosk) bħala flussi tal-ewwel klassi minflok kanali tal-mistħija; u aqsam kull metrika tad-dashboard skont id-dimensjonijiet tal-ekwità — medja mhux maqsuma hija fejn tinħeba l-inugwaljanza ([l-adozzjoni GDS](../il-metriċi-tas-servizz-gds/) ġġorr l-istess twissija).

## Nases komuni

- **Effettività rrappurtata fuq dawk li lestew, impatt iddikjarat fuq popolazzjonijiet** — it-termini tal-firxa jitwaqqgħu bil-kwiet.
- **Ekwità bħala awditu wara** minflok input tad-disinn; li tqiegħed il-firxa lura huwa ħafna aktar għali milli tiddisinja għaliha.
- **Amneżja tal-manutenzjoni**: l-aktar dimensjoni dgħajfa tal-mHealth fir-RE-AIM — pretensjonijiet ta' impatt lil hinn mill-orizzont taż-żmien tal-evidenza.
- **Iffrankar ta' kanali diġitali biss** li jċaqalqu l-kostijiet fuq l-utenti esklużi u l-persunal tal-ewwel linja (ara [il-metriċi tas-servizz GDS](../il-metriċi-tas-servizz-gds/)).

## Sorsi

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
