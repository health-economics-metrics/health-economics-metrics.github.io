# Il-Metriċi tal-Kwalità tal-AI

Metriċi għall-korrettezza tal-output iġġenerat mill-AI: preċiżjoni kontra l-verità bażi, **fedeltà/bażi (groundedness)** (hija kull dikjarazzjoni appoġġjata mill-kuntest mogħti?), u **rata ta' alluċinazzjonijiet** (x'frazzjoni tal-outputs fiha kontenut mhux appoġġjat jew falz?). F'ambjenti tas-saħħa dawn mhumiex finezzi tal-kwalità — huma rati ta' ħsara.

## Għaliex huwa importanti

Punti ta' referenza fil-qasam mediku kejlu rati ta' alluċinazzjonijiet **'il fuq minn 60% għal LLMs mingħajr bażi** fuq kompiti mediċi (xi mudelli miftuħa &gt;80%), filwaqt li l-bażi, l-irkupru u l-modi ta' raġunament jaqtgħu r-rati b'mod drammatiku (eż. il-modalità ta' ħsieb ta' GPT-5 naqqset l-alluċinazzjonijiet ta' HealthBench minn 3.6% → 1.6% f'punt ta' referenza wieħed). Doża alluċinata jew ċitazzjoni ffabbrikata fi fluss ta' xogħol kliniku hija **avveniment ta' informazzjoni falza b'mogħdija ta' ħsara** — tappartjeni fil-parti tal-ħsara ta' kwalunkwe mudell ekonomiku, ipprezzata bħall-pożittivi foloz tal-[ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/): kull waħda tqajjem kost aktar 'l isfel (azzjoni fuq informazzjoni ħażina, xogħol ta' verifika, esponiment mediko-legali, fiduċja miżerjata).

## Il-matematika

```
Hallucination rate = outputs containing unsupported/false content / total outputs
  intrinsic:  contradicts the provided context
  extrinsic:  unverifiable fabrication beyond the context

Faithfulness (RAGAS-style) = supported claims in answer / total claims in answer
Context precision/recall   = retrieval quality feeding the generator

Economic weighting — not all hallucinations cost alike:
  expected harm cost = Σ over error types (rate × P(undetected) ×
                       P(acted upon) × cost per acted-upon error)
  The human-review layer sets P(undetected) — and its cost belongs
  in the model too (reviewer minutes × volume).
```

## Eżempju maħdum

Assistent tal-AI għall-kodifikazzjoni klinika jipproċessa 200,000 episodju fis-sena; il-verifika turi li 2% tal-outputs fihom żball materjali tal-kodifikazzjoni; il-kodifikaturi umani jaqbdu 85% ta' dawn:

```
Errors reaching submission = 200,000 × 0.02 × 0.15 = 600/year
Cost per uncaught error (mis-billing avg + audit exposure) ≈ £250
Expected error cost         = 600 × 250 = £150,000/year
Review cost (2 min × 200k × £0.50/min)  = £200,000/year

Improvement case: retrieval grounding cuts error rate to 0.8%
→ uncaught errors 240, error cost £60,000 (−£90k/yr); review time
  can also drop (sampling instead of full review) — the quality
  investment pays before any speed claim.
```

## Rabta mal-inġinerija tas-softwer

Ittratta l-kwalità tal-mudell bħall-ekonomija tal-kopertura tat-testijiet, b'dixxiplina ta' grad tas-saħħa: **is-settijiet tal-evalwazzjoni huma l-prova klinika tiegħek** — irreġistrati minn qabel, rappreżentattivi tat-taħlita ta' każijiet *tiegħek*, aġġornati kontra d-drift; **il-bażi tegħleb l-iskala għal kompiti fattwali** (irkupru + prompting li jeħtieġ ċitazzjoni normalment huwa l-irħas tnaqqis tal-alluċinazzjonijiet disponibbli — qabbel [l-ekonomija unitarja tal-inferenza](../l-ekonomija-unitarja-tal-inferenza/) għall-ispiża tat-tokens tiegħu); u **ippubblika l-punt tat-tħaddim**: bħas-[sensittività/speċifiċità](../l-evalwazzjoni-tal-ai-klinika/), "97% fidil" ma tfisser xejn mingħajr id-distribuzzjoni tal-kompiti u l-limitu tas-sejbien. Il-matematika tas-saff tar-reviżjoni hawn fuq hija l-istess aritmetika [NNT/NNH](../in-numru-meħtieġ-biex-jiġu-ttrattati/) bħal kwalunkwe gate ta' screening.

## Nases komuni

- **Trapjant mill-punt ta' referenza għall-produzzjoni**: ir-rati ta' alluċinazzjonijiet jiddependu bil-kbir mill-kompitu; it-taħlita ta' każijiet tiegħek hija l-uniku punt ta' referenza li jgħodd.
- **Reviżjoni umana mhux ipprezzata**: "kliniku jiċċekkja kollox" tnaqqas il-benefiċċju bin-nofs u trid tidher fil-linja tal-kost — u l-viġilanza tgħib (kumpjaċenza tal-awtomatizzazzjoni), għalhekk P(mhux misjub) togħla mal-fiduċja.
- **Ottimizzazzjoni tal-kwalità medja waqt li r-riskju tad-denb iġorr il-ħsara**: nota ffabbrikata dwar allerġija tiżen aktar minn elf frażi skomda; peża l-iżbalji skont il-konsegwenza, skont il-formula tal-ħsara mistennija.

## Sorsi

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
