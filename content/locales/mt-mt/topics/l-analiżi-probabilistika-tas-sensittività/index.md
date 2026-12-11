# L-Analiżi Probabilistika tas-Sensittività (PSA)

Il-PSA tassenja distribuzzjoni ta' probabbiltà lil kull parametru inċert, tieħu kampjuni minnhom kollha fl-istess ħin eluf ta' drabi (Monte Carlo), u tirrapporta l-*probabbiltà* li għażla hija l-aħjar għażla — minflok stima waħda.

## Għaliex huwa importanti

Il-każ ta' referenza ta' NICE *jeħtieġ* PSA. L-analiżi deterministika twieġeb "x'jiġri jekk input wieħed huwa żbaljat?"; il-PSA twieġeb "meta nqisu dak kollu li ma nafux f'daqqa, kemm huwa probabbli li qed nieħdu d-deċiżjoni t-tajba?" Ir-riżultat distintiv tagħha, il-**kurva tal-aċċettabbiltà tal-kosteffettività (CEAC)**, tipplottja l-probabbiltà li għażla tkun kosteffettiva kontra l-limitu tar-rieda li tħallas — tittrasforma "l-ICER huwa £24,000/QALY" f'"hemm ċans ta' 78% li din hija l-għażla t-tajba b'£30,000/QALY".

## Il-matematika

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

Ara [il-benefiċċju monetarju nett](../il-benefiċċju-monetarju-nett/) għall-NMB u [il-limiti tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/) għal λ.

## Eżempju maħdum

Każ ta' negozju għal migrazzjoni ta' pjattaforma. Tliet inputs inċerti:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

Għal kull wieħed minn 10,000 kampjun ikkalkula l-benefiċċju nett = tul × annwali − kost (id-diskontar imħolli barra għaċ-ċarezza). Riżultati illustrattivi:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

L-istima waħda qalet "ovvjament iva". Il-PSA tgħid "86% iva, b'denb reali fejn nitilfu £180k+" — li huwa dak li verament jeħtieġ sid ta' portafoll, u jagħti prezz lill-argument li l-ewwel jitmexxa spike ta' skoperta (ara [EVPI](../il-valur-mistenni-tal-informazzjoni-perfetta/)).

## Rabta mal-inġinerija tas-softwer

L-inġiniera diġà jafdaw lil Monte Carlo għat-tbassir tal-kunsinna (il-kampjunar tal-fluss jegħleb l-istimi waħdiena). Estendi l-istess makkinarju għall-flus: distribuzzjonijiet fuq l-adozzjoni, il-ħin iffrankat u s-salarju, imbagħad irrapporta "il-probabbiltà li dan l-investiment fil-pjattaforma jkun nett pożittiv" minflok ROI ta' preċiżjoni falza. Kurva stil CEAC — probabbiltà li tkun l-aħjar għażla bħala funzjoni ta' kif l-organizzazzjoni tivvaluta siegħa ta' inġinier — hija artefatt ġenwinament aħjar għal kumitat ta' finanzjament minn kwalunkwe numru wieħed.

## Nases komuni

- **Distribuzzjonijiet żibel**: PSA b'devjazzjonijiet standard ivvintati hija analiżi deterministika liebsa kowt tal-laboratorju. Ibbaża l-meded fuq data jew fuq elicitazzjoni strutturata tal-esperti.
- **Tinjora l-korrelazzjoni** bejn il-parametri (adozzjoni għolja normalment tikkorrela ma' ħafna ħin iffrankat); kampjunar indipendenti jissottovaluta r-riskju tad-denb.
- **Li tirrapporta biss il-medja** tas-simulazzjoni — il-punt kollu huwa d-distribuzzjoni u l-probabbiltà tad-deċiżjoni.

## Sorsi

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
