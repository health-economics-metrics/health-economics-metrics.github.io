# Is-Simulazzjoni tal-Koorti Markov

Mudell tal-koorti Markov huwa t-teknika standard tal-mudellar HTA għal interventi li l-effetti tagħhom jiżvolġu fuq bosta perjodi ta' żmien (ċikli), mhux f'daqqa. Koorti ipotetika tibda kompletament fi stat tas-saħħa wieħed, u f'kull ċiklu sett fiss ta' probabbiltajiet ta' tranżizzjoni jċaqalqu frazzjonijiet tal-koorti bejn l-istati; il-kostijiet u l-QALYs jakkumulaw f'kull ċiklu proporzjonalment ma' kemm mill-koorti tokkupa kull stat, u jiġu diskontati lura għall-valur preżenti. Kwalunkwe inġinier tas-softwer li jimmudella każ ta' negozju tas-saħħa diġitali ta' bosta snin — fejn utenti jew pazjenti jiċċaqalqu bejn stati bħal "involut", "waqa'" jew "telaq" maż-żmien — qed jibni l-istess struttura.

## Għaliex huwa importanti

Il-biċċa l-kbira tad-deċiżjonijiet reali tat-teknoloġija tas-saħħa mhumiex tqabbil ta' darba ta' kost u riżultat ta' perjodu wieħed. Kundizzjoni kronika tipprogressa, terġa' tirkadi, twieġeb għat-trattament, jew toqtol, fuq snin — u [analiżi tal-kosteffettività](../l-analiżi-tal-kosteffettività/) ta' perjodu wieħed ma tistax tirrappreżenta dan. Is-sottomissjonijiet ta' NICE, ICER u CADTH għal interventi ta' mard kroniku, evalwati permezz tal-[valutazzjoni tat-teknoloġija tas-saħħa](../il-valutazzjoni-tat-teknoloġija-tas-saħħa/), kważi dejjem jinbnew bħala mudelli tal-koorti Markov b'orizzont tul il-ħajja, għax l-alternattiva — li timmudella kull mogħdija individwali possibbli ta' pazjent — mhix trattabbli fuq skala. Il-mudell Markov fil-livell tal-koorti jpartat xi realiżmu fil-livell individwali (ma jistax faċilment jirrappreżenta memorja ta' stati passati, għalhekk "Markov": il-futur jiddependi biss mill-istat attwali) għal mudell li huwa trasparenti, awditjabbli u mgħaġġel biżżejjed biex jitmexxa eluf ta' drabi f'[analiżi probabilistika tas-sensittività](../l-analiżi-probabilistika-tas-sensittività/).

## Il-matematika

```
One cycle's cohort update (row-vector x transition matrix):
  new_state[j] = sum_i state[i] * transition_matrix[i][j]

One cycle's cost:
  cycle_cost = sum_s state[s] * cost_per_cycle[s]

One cycle's QALYs:
  cycle_qalys = sum_s state[s] * utility[s] * cycle_length_years

Full simulation over `cycles` cycles, discounted at `discount_rate`:
  total_discounted_cost  = sum_{t=0}^{cycles-1} cycle_cost(state_t)  / (1 + discount_rate)^t
  total_discounted_qalys = sum_{t=0}^{cycles-1} cycle_qalys(state_t) / (1 + discount_rate)^t
  where state_0 = initial_distribution, state_{t+1} = advance_cohort(state_t, transition_matrix)
```

Id-diskontar ta' kull ċiklu lura għall-valur preżenti juża eżattament il-formula tad-[diskontar u l-preferenza taż-żmien](../id-diskontar-u-l-preferenza-taż-żmien/), applikata ċiklu b'ċiklu minflok sena b'sena.

## Eżempju maħdum

**Kliniku**: mudell ta' 2 stati — `Well` u `Dead` — fejn 10% tal-koorti tmut f'kull ċiklu u `Dead` huwa assorbenti (il-probabbiltà tiegħu ta' tranżizzjoni lilu nnifsu hija 1.0; li tħalli barra dak il-self-loop tagħmel il-massa tal-koorti tisparixxi wara ċiklu wieħed f'`Dead`). Il-koorti tibda kompletament `Well`, tiswa £1,000 kull ċiklu waqt li `Well` (£0 ladarba `Dead`), u tikseb 0.8 QALY fis-sena waqt li `Well`. Simulata għal 3 ċikli annwali bir-rata ta' diskont ta' NICE ta' 3.5%:

```
Cycle 0: state = [1.00, 0.00] (100% Well)
  cost = £1,000.00, qalys = 0.800, discount factor = 1.000000
  discounted: cost = £1,000.00, qalys = 0.8000

Cycle 1: state = [0.90, 0.10] (90% Well, 10% Dead)
  cost = £900.00, qalys = 0.720, discount factor = 0.966184
  discounted: cost = £869.57, qalys = 0.6957

Cycle 2: state = [0.81, 0.19] (81% Well, 19% Dead)
  cost = £810.00, qalys = 0.648, discount factor = 0.933511
  discounted: cost = £756.14, qalys = 0.6049

Total discounted cost  ≈ £2,625.71
Total discounted QALYs ≈ 2.1006
```

L-istat ta' kull ċiklu huwa l-istat tal-aħħar ċiklu mġorr permezz tal-matriċi ta' tranżizzjoni — 90% tad-90% li għadhom `Well` fiċ-ċiklu 1 jibqgħu `Well` fiċ-ċiklu 2 (0.9 × 0.9 = 0.81), filwaqt li d-19% l-oħra issa mietu (0.9 × 0.1 + 0.1 × 1.0 = 0.19). Innota li l-koorti qatt ma tbattal `Well` kompletament: b'mortalità kostanti ta' 10% għal kull ċiklu u mingħajr dħul mill-ġdid, il-frazzjoni `Well` tonqos b'mod ġeometriku minflok tolqot żero f'xi numru finit ta' ċikli.

## Rabta mal-inġinerija tas-softwer

Għal kif mudell HTA b'ħafna ċikli jintuża fi ħdan valutazzjoni reali, ara [il-valutazzjoni tat-teknoloġija tas-saħħa](../il-valutazzjoni-tat-teknoloġija-tas-saħħa/) — il-każ ta' referenza li jiggverna liema rata ta' diskont, sors ta' utilità u orizzont taż-żmien mudell Markov sottomess irid juża.

Mudell tal-koorti Markov huwa strutturalment magna tal-istati bi tranżizzjonijiet probabilistiċi, mmexxija għal numru fiss ta' tikks, li jiddiskonta l-valur ta' kull tikk. L-istess forma tissimula ż-żamma/it-tranżizzjonijiet tal-istat ta' koorti ta' utenti maż-żmien — ara [il-metriċi DORA](../il-metriċi-dora/) għall-verżjoni tal-affidabbiltà operazzjonali ta' "liema frazzjoni tas-sistema hija fi stat degradat f'dan il-perjodu, u kemm jiswa". Konkretament:

- **Il-mudellar taż-żamma/it-tluq** huwa mudell tal-koorti Markov b'stati bħal "attiv", "f'riskju", "telaq": matriċi fissa ta' tranżizzjoni ta' kull xahar, imħaddma għal 12 jew 24 ċiklu ta' xahar, tgħidlek in-numru mistenni ta' utenti attivi (u d-dħul) f'kull xahar futur, bl-istess mod li `Well`/`Dead` jgħidlek il-persuni mistennija ħajjin.
- **L-ekonomija tal-affidabbiltà u l-inċidenti**: l-istati ta' sistema (b'saħħitha, degradata, wieqfa) jistgħu jiġu mmudellati bl-istess mod, b'"kost għal kull ċiklu" ta' ħsara tal-waqfien li jakkumula waqt li s-sistema tokkupa l-istati degradati/wieqfa — u jikkonverti argument dwar il-frekwenza tal-inċidenti f'argument tal-kost diskontat komparabbli mal-kost tax-xogħol tal-affidabbiltà li kien ibiddel il-probabbiltajiet ta' tranżizzjoni.
- **Stati assorbenti bħala stati terminali**: `Dead` f'mudell kliniku huwa eżattament stat ta' "abbonament ikkanċellat" jew "offline b'mod permanenti" f'mudell tas-softwer — it-tnejn jeħtieġu probabbiltà espliċita ta' tranżizzjoni lilhom infushom ta' 1.0, inkella s-simulazzjoni titlef massa bil-kwiet.

## Nases komuni

- **Probabbiltajiet ta' tranżizzjoni li ma jingħaddux għal 1 f'kull ringiela.** Ringiela li tingħadd għal aktar jew anqas minn 1 bil-kwiet tagħmel il-koorti "tnixxi" jew "tikber" f'massa f'kull ċiklu — dejjem iċċekkja s-somom tar-ringieli qabel tafda l-output ta' mudell, għax xejn mill-istruttura tal-mudell innifsu ma jimmarka l-iżball.
- **Tul taċ-ċiklu goff wisq għad-dinamika reali tal-marda.** Ċiklu annwali għal kundizzjoni li tbiddel l-istat b'mod sinifikanti fi ġimgħat jissottovaluta t-tranżizzjonijiet li jseħħu f'nofs iċ-ċiklu; agħżel tul qasir meta mqabbel ma' kemm malajr jiċċaqlaq verament il-proċess immudellat.
- **Tinsa s-self-loop ta' stat assorbenti.** Stat assorbenti (mewt, waqfien permanenti) jeħtieġ probabbiltà ta' tranżizzjoni lilu nnifsu ta' eżattament 1.0. Ħalliha barra u l-massa tal-koorti f'dak l-istat tevapora wara ċiklu wieħed, u tissottovaluta l-kostijiet kumulattivi jew it-telf tal-QALY.
- **Tittratta l-mudell bħala vvalidat għax jimxi.** Mudell tal-koorti Markov bi probabbiltajiet ta' tranżizzjoni li jidhru plawsibbli xorta jista' jkun strutturalment żbaljat (stati nieqsa, imġiba assorbenti ħażina); ivvalidah kontra punti ta' referenza epidemjoloġiċi magħrufa (eż. is-sopravivenza mudellata f'5 snin taqbel mal-kurvi ppubblikati tas-sopravivenza) qabel tafda l-output.

## Sorsi

- Sonnenberg FA, Beck JR. "Markov models in medical decision making: a practical guide." Medical Decision Making. 1993;13(4):322-38. <https://pubmed.ncbi.nlm.nih.gov/8246705/>
- Briggs A, Sculpher M. "An introduction to Markov modelling for economic evaluation." PharmacoEconomics. 1998;13(4):397-409. <https://pubmed.ncbi.nlm.nih.gov/10178664/>
