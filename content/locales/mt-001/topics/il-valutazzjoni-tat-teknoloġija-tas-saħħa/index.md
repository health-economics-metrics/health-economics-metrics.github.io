# Il-Valutazzjoni tat-Teknoloġija tas-Saħħa (HTA)

L-HTA hija l-proċess formali u istituzzjonalizzat li bih is-sistemi tas-saħħa jiddeċiedu jekk teknoloġija — mediċina, apparat jew softwer — tistħoqqx titħallas. Tikkombina evidenza ta' effettività klinika ma' evalwazzjoni ekonomika taħt metodoloġija ppubblikata u obbligatorja.

## Għaliex huwa importanti

Jekk tbigħ lil servizz tas-saħħa nazzjonali, korp HTA jista' litteralment jiddeċiedi l-aċċess tiegħek għas-suq. Li tkun taf il-proċess lokali huwa li tkun taf ir-regolatur veru tiegħek tal-valur:

- **NICE (l-Ingilterra)**: valutazzjonijiet statutorji taħt *każ ta' referenza* definit — QALYs minn [EQ-5D](../eq-5d/), [perspettiva](../il-perspettiva-tal-analiżi/) NHS+PSS, [diskontar](../id-diskontar-u-l-preferenza-taż-żmien/) ta' 3.5%, [PSA](../l-analiżi-probabilistika-tas-sensittività/) meħtieġa — ġudikati kontra £20k–£30k/QALY b'[modifikaturi tas-severità](../in-nuqqas-ta-qaly-u-l-modifikaturi-tas-severità/); teknoloġiji speċjalizzati ħafna sa £100k+ b'ponderazzjoni.
- **ICER (US, mhux governattiv)**: rapporti tal-evidenza b'*punt ta' referenza tal-prezz tal-benefiċċju tas-saħħa* — il-prezz li bih prodott ikun kosteffettiv b'$100k–$150k għal kull QALY/evLYG — użat bħala lieva fin-negozjati; flimkien ma' "twissijiet ta' affordabbiltà" tal-impatt fuq il-baġit.
- **Il-Kanada (CADTH → CDA-AMC)**: reviżjonijiet tar-rimborż b'≈CAD$50k/QALY; storikament talbu tnaqqis fil-prezz f'~95% tas-sottomissjonijiet.

## Il-matematika

Is-setgħa tal-HTA mhix formula iżda **metodu obbligatorju**: kull sottomissjoni tikkalkula l-istess [ICER](../il-proporzjon-inkrementali-tal-kosteffettività/) taħt l-istess regoli tal-każ ta' referenza, biex ir-riżultati jkunu komparabbli bejn prodotti u snin. Il-każ ta' referenza jispeċifika l-miżura tar-riżultat, l-istrument tal-utilità, il-perspettiva, l-għażla tal-komparatur, ir-rata ta' diskont, l-orizzont taż-żmien u l-analiżi tal-inċertezza — u jneħħi kull grad ta' libertà li sponsor jista' jimmanipula.

## Eżempju maħdum

Terapewtika diġitali tissottometti għal evalwazzjoni stil NICE:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

L-analiżi preferuta tal-isponsor stess uriet £9,000/QALY; il-każ ta' referenza imbottaha għal £15,000 billi sforza l-komparatur onest. Dik id-differenza hija *għaliex* jeżistu l-każijiet ta' referenza.

## Rabta mal-inġinerija tas-softwer

L-artefatt trasferibbli huwa l-**każ ta' referenza intern**: metodu wieħed obbligatorju għall-każijiet ta' negozju kollha ta' għodod/pjattaformi — komparatur iddikjarat, kostijiet unitarji standard (ara [it-tariffa nazzjonali u l-kostijiet unitarji](../it-tariffa-nazzjonali-u-l-kostijiet-unitarji/) għall-mudell), rata ta' diskont fissa, analiżi tas-sensittività meħtieġa, mudell standard. "Dossier AMCP għall-għodod" sottomess lil kunsill tal-pjattaforma jagħmel il-proposti komparabbli u l-manipulazzjoni viżibbli, eżattament bħalma tagħmel l-HTA għall-mediċina. Ibda iżgħar minn NICE: mudell ta' żewġ paġni flimkien ma' ktieb tal-prezzijiet ippubblikat jegħleb l-ebda standard xejn.

Għal kif mudell HTA b'ħafna ċikli verament jiġi simulat koorti ċiklu b'ċiklu, ara [is-simulazzjoni tal-koorti Markov](../is-simulazzjoni-tal-koorti-markov/).

## Nases komuni

- **Tittratta l-HTA bħala formalità wara l-approvazzjoni regolatorja** — l-approvazzjoni CE/UKCA/FDA tgħid li prodott huwa sikur; l-HTA tiddeċiedi jekk *jistħoqqx jinxtara*. Ostaklu differenti, evidenza differenti.
- **Tibni l-mudell ekonomiku wara l-prova** — il-ġenerazzjoni tal-evidenza għandha tiġi ddisinjata lura mir-rekwiżiti tal-każ ta' referenza.
- **Tinjora d-differenzi bejn ġurisdizzjonijiet**: ICER li jista' jiġi ffinanzjat fl-Istati Uniti b'$120k/QALY jfalli f'NICE b'£30k; ippjana l-evidenza u l-prezzar għal kull suq.

## Sorsi

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
