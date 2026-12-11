# L-Ekonomija Unitarja tal-Inferenza

L-ekonomija unitarja tal-inferenza tipprezza funzjonijiet tal-AI skont il-komputazzjoni marġinali tagħhom: **kost għal kull token**, imġemma' għal kost għal kull tranżazzjoni, għal kull utent, għal kull episodju kliniku. Id-dinamika definenti: il-prezzijiet tal-LLM niżlu bejn wieħed u ieħor **ordni ta' kobor kull 1–2 snin** b'kapaċità kostanti — rata ta' deflazzjoni li m'għandhiex preċedent fil-kostar tat-teknoloġija tas-saħħa.

## Għaliex huwa importanti

Żewġ konsegwenzi jsegwu mill-kollass tal-prezz. Kummerċjalment, funzjoni tal-AI li hija marġinali llum tista' tkun profittabbli b'mod trivjali fi 18-il xahar — u kompetitur ipprezzat fuq il-kostijiet tal-lum se jiġi mnaqqas taħtu. Għall-evalwazzjoni ekonomika, kwalunkwe mudell tal-kosteffettività għal servizz kliniku megħjun mill-AI li jiffriża l-prezzijiet tal-inferenza tal-2024 **jissovraestima materjalment il-kost kontinwu** — l-analiżi teħtieġ xenarji tat-tnaqqis tal-prezz bl-istess mod li l-mudelli tal-mediċini jittrattaw l-iskadenza tal-privattivi u d-dħul tal-ġeneriċi. (Punti ta' referenza mir-riċerka: tokens ta' output tal-fruntiera ~$15–75/M f'nofs l-2026, mudelli tal-livell nofsani ordni irħas, kapaċità tal-livell GPT-4 niżlet minn ~$20/M fl-2022 għal ~$0.40/M; Epoch AI kejlu tnaqqis ta' 9×–900×/sena skont il-miri tal-kapaċità.)

## Il-matematika

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## Eżempju maħdum

Servizz tal-AI għas-sommarju tal-ħruġ: sommarju medju juża 12,000 token ta' input (kuntest tar-rekord) + 1,200 output, flimkien ma' pass ta' verifika (6,000 ġewwa / 300 barra). B'$3/M ġewwa, $15/M barra:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Dik il-konklużjoni — il-kost tal-inferenza rarament huwa l-limitazzjoni vinkolanti, bil-prezzijiet attwali, għal kompiti kliniċi ta' valur għoli — hija nnifisha s-sejba li tistħoqq tittieħed fil-laqgħat tal-prezzar.

## Rabta mal-inġinerija tas-softwer

Din hija [l-ekonomija unitarja tal-cloud](../l-ekonomija-unitarja-tal-cloud/) speċjalizzata għall-AI, bi tliet noti ta' prattika: **kejjel għal kull unità ta' negozju**, mhux għal kull sejħa tal-API, biex in-numru jidħol direttament fil-mudelli tal-[ICER](../il-proporzjon-inkrementali-tal-kosteffettività/)/[impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/); **oqgħod attent għall-asimmetrija input/output** (l-output tipikament ~4× il-prezz tal-input; l-arkitetturi RAG huma tqal fl-input — l-għażliet tal-arkitettura huma għażliet tal-prezzar); u **ssorterja skont il-livell tal-kompitu** — li tqabbel il-kapaċità tal-mudell mad-diffikultà tal-kompitu (mudelli rħas għall-klassifikazzjoni, tal-fruntiera għas-sinteżi) rutinarjament tnaqqas il-kost imħallat 5–10× b'kwalità ugwali, il-verżjoni tas-softwer tal-użu tal-irħas intervent effettiv ([minimizzazzjoni tal-kost](../l-analiżi-tal-minimizzazzjoni-tal-kost/), ekwivalenza ppruvata).

## Nases komuni

- **Mudelli ta' bosta snin bi prezz iffriżat** — jissovraestima l-kost; iżda wkoll **mudelli ta' dħul b'deflazzjoni preżunta** — gwerra tal-prezz mhix kuntratt; agħmel xenarju għat-tnejn.
- **Tinjora l-ispiża tal-evalwazzjoni**: guardrails, imħallfin u tentattivi mill-ġdid huma tokens reali, spiss il-maġġoranza f'ambjenti regolati.
- **Mijopija għal kull token**: il-latenza, il-limiti tar-rata u l-limitazzjonijiet tat-tieqa tal-kuntest iġorru kostijiet li l-ebda prezz tat-token ma jaqbad.

## Sorsi

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
