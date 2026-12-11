# Secinājumu vienības ekonomika

Secinājumu vienības ekonomika MI funkcijas novērtē pēc to robežskaitļošanas: **izmaksas par token**, apkopotas izmaksās par transakciju, par lietotāju, par klīnisko epizodi. Noteicošā dinamika: LLM cenas pie nemainīgas spējas ir kritušās aptuveni **par kārtu ik pēc 1–2 gadiem** — deflācijas temps bez precedenta veselības tehnoloģiju izmaksu aprēķinos.

## Kāpēc tas ir svarīgi

No cenu sabrukuma izriet divas sekas. Komerciāli MI funkcija, kas šodien ir tikko rentabla, pēc 18 mēnešiem var būt triviāli peļņu nesoša — un konkurentu, kas cenu rēķina pēc šodienas izmaksām, pārspēs. Ekonomiskajā novērtējumā jebkurš MI atbalstīta klīniskā pakalpojuma rentabilitātes modelis, kas iesaldē 2024. gada secinājumu cenas, **būtiski pārspīlē turpmākās izmaksas** — analīzei vajag cenu krituma scenārijus, tāpat kā zāļu modeļiem vajag patenta beigas un ģenēriķu ienākšanu. (Atskaites punkti no pētījuma: 2026. gada vidū priekšējo modeļu izvades token ~$15–75 par miljonu, vidēja līmeņa modeļi par kārtu lētāk, GPT-4 līmeņa spēja nokritusies no ~$20 par miljonu 2022. gadā līdz ~$0,40 par miljonu; Epoch AI izmērīja 9×–900× kritumu gadā atkarībā no spējas atskaites punkta.)

## Matemātika

```
Cost per call     = input tokens × input rate + output tokens × output rate
Cost per unit     = Σ calls per unit of business output (per triage episode,
                    per drafted letter, per consultation summary)

Blended reality   = base call + retries + RAG context (input-heavy)
                    + evaluation/guardrail calls (often 20–50% overhead)

Price-decline scenario for multi-year models:
  cost_t = cost_0 × d^t, test d ∈ {0.3, 0.5, 0.7}/year in sensitivity analysis
```

## Izstrādāts piemērs

MI izrakstīšanas kopsavilkuma pakalpojums: vidējais kopsavilkums izmanto 12 000 ievades token (ieraksta konteksts) + 1 200 izvades, plus pārbaudes gājienu (6 000 ievadē / 300 izvadē). Pie $3 par miljonu ievadē un $15 par miljonu izvadē:

```
Draft:   12,000 × 3/1M + 1,200 × 15/1M  = $0.036 + $0.018 = $0.054
Verify:   6,000 × 3/1M +   300 × 15/1M  = $0.018 + $0.0045 ≈ $0.023
Per summary ≈ $0.077 → per 100,000 summaries/year ≈ $7,700

Against ~20 clinician-minutes saved per summary (≈ £25), inference is
0.25% of the value created — the economics are dominated by everything
EXCEPT the tokens: integration, evaluation, governance, adoption.
```

Šis secinājums — secinājumu izmaksas pie pašreizējām cenām reti ir saistošais ierobežojums augstvērtīgiem klīniskiem uzdevumiem — pats ir atklājums, ko vērts nest uz cenu sanāksmēm.

## Saistība ar programmatūras inženieriju

Tā ir [mākoņa vienības ekonomika](../mākoņa-vienības-ekonomika/), specializēta MI, ar trim prakses piezīmēm: **mēriet uz biznesa vienību**, nevis uz API izsaukumu, lai skaitlis tieši iespraustos [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) un [budžeta ietekmes](../budžeta-ietekmes-analīze/) modeļos; **vērojiet ievades un izvades asimetriju** (izvade parasti ~4 reizes dārgāka par ievadi; RAG arhitektūrām dominē ievade — arhitektūras izvēles ir cenu izvēles); un **maršrutējiet pēc uzdevuma līmeņa** — modeļa spējas pieskaņošana uzdevuma grūtībai (lēti modeļi klasificēšanai, priekšējie sintēzei) regulāri samazina jauktās izmaksas 5–10 reizes pie vienādas kvalitātes, programmatūras versija lētākās efektīvās intervences lietošanai ([izmaksu minimizācija](../izmaksu-minimizācijas-analīze/), ekvivalence pierādīta).

## Biežākās kļūdas

- **Iesaldētu cenu daudzgadu modeļi** — pārspīlē izmaksas; bet arī **pieņemtas deflācijas ienākumu modeļi** — cenu karš nav līgums; modelējiet abus scenārijus.
- **Novērtēšanas pieskaitījuma ignorēšana**: aizsargsliedes, vērtētāji un atkārtojumi ir reāli token, regulētās vidēs bieži vairākums.
- **Token tuvredzība**: latentumam, ātruma ierobežojumiem un konteksta loga ierobežojumiem ir izmaksas, ko neviena token cena neaptver.

## Avoti

- Epoch AI, LLM inference price trends. <https://epoch.ai/data-insights/llm-inference-price-trends>
- LLM pricing comparisons. <https://www.silicondata.com/blog/llm-cost-per-token>
