# L-Analiżi tal-Kost-Konsegwenza (CCA)

Is-CCA tippreżenta l-kostijiet maġenb **tabella diżaggregata tar-riżultati kollha** — kliniċi, operazzjonali, esperjenzjali — mingħajr ma tikkombinahom f'proporzjon jew punteġġ wieħed. Min jiddeċiedi jiżen il-kompromessi b'mod espliċitu.

## Għaliex huwa importanti

Is-CCA hija l-**format ekonomiku preferut ta' NICE għall-biċċa l-kbira tat-teknoloġiji tas-saħħa diġitali** taħt l-Evidence Standards Framework. Il-prodotti diġitali jipproduċu effetti eteroġenji (ħin iffrankat, sodisfazzjon, tnaqqis ta' DNA, gwadanji kliniċi żgħar) li jirreżistu aggregazzjoni onesta f'numru wieħed ta' QALY. Minflok iġġiegħel kompost fraġli, is-CCA turi l-ktieb tal-kontijiet kollu. Għall-biċċa l-kbira tal-każijiet ta' negozju tas-softwer, huwa kemm il-format l-aktar onest kif ukoll l-aktar persważiv, għax kull parti interessata tista' ssib ir-ringiela rilevanti għad-deċiżjoni tagħha.

## Il-matematika

Deliberatament m'hemmx formula ta' aggregazzjoni. L-output huwa tabella:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Kull ringiela żżomm l-unitajiet tagħha. Regoli: kull konsegwenza speċifikata minn qabel (mhux għażla selettiva wara r-riżultati); l-istess [perspettiva](../il-perspettiva-tal-analiżi/) u [orizzont](../l-orizzont-taż-żmien/) matul kollox; inċertezza għal kull ringiela.

## Eżempju maħdum

Pjattaforma diġitali ta' valutazzjoni qabel l-operazzjoni kontra proċess ibbażat fuq it-telefon, fis-sena, trust wieħed:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

L-ebda punteġġ wieħed — iżda d-deċiżjoni hija faċli biex tirraġuna dwarha: £85,000 tixtri 5,600 siegħa ta' infermiera (≈ £15 fis-siegħa, ferm taħt kwalunkwe kost ta' persunal), 82 kanċellazzjoni evitata (kull waħda taħli slot ta' teatru li jiswa ~£1,200), u esperjenza aħjar. Kumitat jista' jara wkoll eżattament x'*mhux* qed jikseb: l-ebda effett fuq QALY jew mortalità ddikjarat.

## Rabta mal-inġinerija tas-softwer

Is-CCA hija l-verżjoni formali tal-iskorkard bilanċjat li proposta tajba ta' pjattaforma diġà tuża: kost maġenb metriċi DORA, punteġġi DevEx, għadd ta' inċidenti — mhux aggregati. Id-dixxiplina tal-ekonomija tas-saħħa li għandek iżżid: **speċifika r-ringieli minn qabel** (iddeċiedi x'jgħodd qabel il-pilot, biex ma tkunx tista' twaqqa' bil-kwiet il-metrika li marret għall-agħar), u **uri r-ringieli sfavorevoli** — CCA b'aħbarijiet tajba biss hija marketing. Uża s-CCA meta ma jeżisti l-ebda kompost difensibbli, li għall-għodod tal-iżviluppatur kważi dejjem hekk huwa.

## Nases komuni

- **Konsegwenzi magħżula b'mod selettiv** — l-integrità tal-format tiddependi mill-ispeċifikazzjoni minn qabel.
- **Aggregazzjoni kuntrabandata**: il-kodifikazzjoni bil-kulur jew "punteġġi ġenerali" jerġgħu jintroduċu l-piżijiet arbitrarji li s-CCA teżisti biex tevita.
- **Paraliżi tad-deċiżjoni**: is-CCA teħtieġ persuna li tiddeċiedi lesta tiżen il-kompromessi; ħallatha ma' rakkomandazzjoni u r-raġunament.

## Sorsi

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
