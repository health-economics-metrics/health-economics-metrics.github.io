# Id-Dejn Tekniku

Id-dejn tekniku huwa l-kost futur impliċitu ta' deċiżjonijiet konvenjenti tal-passat f'bażi ta' kodiċi: ix-xogħol ta' rimedjazzjoni li hemm dovut (**kapital**) u t-tkaxkir kontinwu li jeżerċita fuq il-kunsinna (**imgħax**). Metodi ta' kwantifikazzjoni bħal SQALE jikkonvertuh minn metafora għal responsabbiltà bil-kost.

## Għaliex huwa importanti

Mhux ikkwantifikat, id-dejn tekniku huwa tgergir; ikkwantifikat, huwa każ ta' negozju. Il-linji bażi tal-industrija (CAST Appmarq, 1,400 app / 550M LOC): storikament ≈ **$3.61 ta' kapital ta' dejn tekniku għal kull linja ta' kodiċi**, b'bażijiet ta' kodiċi tipiċi li jġorru proporzjon ta' dejn ta' 15–20% tal-kost tar-rikostruzzjoni, meta mqabbel ma' standard tas-saħħa komuni ta' ≤5% (il-grad "A" ta' SonarQube). Il-qafas tal-ekonomija tas-saħħa joqgħod eżattament: id-dejn huwa *kundizzjoni kronika* — mhux ittrattat, jipprogressa, l-"imgħax" tiegħu jikkompunda bħala kunsinna aktar bil-mod u rati ta' difetti ogħla, u r-rimedjazzjoni tikkompeti għall-kapaċità ma' xogħol tal-funzjonijiet eżattament bħalma l-prevenzjoni tikkompeti mat-trattament.

## Il-matematika

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

Il-kapital jiddikjara r-responsabbiltà; l-**imgħax** jagħmel il-każ ta' investiment. Li tħallas £500k ta' kapital biex tevita £40k fis-sena ta' imgħax hija negozjata ħażina; biex tevita £400k fis-sena, eċċellenti.

## Eżempju maħdum

Saff ta' integrazzjoni ta' rekords kliniċi ta' 400k-LOC: kapital SQALE 3,800 siegħa × £75 = **£285k**; TDR ≈ 12% (grad C). Imgħax imkejjel: timijiet li jmissu dan is-saff juru ċikli taż-żmien itwal b'40% u rati ta' falliment tal-bidliet 2× meta mqabbla mal-linja bażi tal-proprjetà. Is-saff jassorbi 6,000 siegħa ta' żviluppatur fis-sena:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

L-immirar tal-hotspots jimporta: l-imgħax tad-dejn jikkonċentra fejn il-frekwenza tal-bidliet × id-densità tad-dejn tilħaq il-quċċata — ir-rimedjazzjoni ta' dejn li rarament jintmess ma tixtri xejn, bħal li tittratta kundizzjoni li qatt ma kienet se tipprogressa ([l-ekonomija tal-prevenzjoni](../l-ekonomija-tal-prevenzjoni/)).

## Rabta mal-inġinerija tas-softwer

L-importazzjonijiet tal-ekonomija tas-saħħa li jtejbu l-argumenti tad-dejn tekniku: esprimi l-proprjetà bħala **inventarju tal-piż** (stil [DALY](../is-sena-ta-ħajja-aġġustata-skont-id-diżabilità/) — fejn huma s-snin b'saħħithom ta' inġinerija mitlufa?); iġġustifika l-ħlas lura bil-matematika tal-progressjoni, b'onestà (normalment kosteffettiv, mhux kost iffrankat); peża r-rimedjazzjoni tal-agħar sistemi skont [in-nuqqas ta' severità](../in-nuqqas-ta-qaly-u-l-modifikaturi-tas-severità/); u ssottometti proposti kbar ta' rimedjazzjoni b'analiżi tal-kumpens li tissodisfa r-regoli tal-[kostijiet aktar 'il quddiem evitati](../kostijiet-aktar-il-quddiem-evitati/) — peżata skont il-probabbiltà, diskontata, magħduda darba.

## Nases komuni

- **Rapportar tal-kapital biss**: numru kbir li jbeżża' mingħajr stima tal-imgħax ma jiġġustifika xejn.
- **Ċifri tad-dejn iġġenerati mill-għodod meħuda litteralment**: SQALE jgħodd ksur tar-regoli; jitlef id-dejn arkitettoniku (it-tip għali) u jgħodd trivjalitajiet.
- **Utopiżmu ta' żero dejn**: il-livell ottimali tad-dejn mhux żero — id-dejn huwa lieva; il-mistoqsija hija r-rata tal-imgħax.
- **"Ir-rikostruzzjoni tevita kollox"**: proposti ta' rikostruzzjoni jridu jissodisfaw l-istess regoli tal-kumpens — kost kontrofattwali, probabbiltà, diskontar.

## Sorsi

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
