# MI kvalitātes metrikas

Metrikas MI radītas izlaides pareizībai: precizitāte pret patiesības etalonu, **uzticamība/pamatotība** (vai katrs apgalvojums balstās dotajā kontekstā?) un **halucināciju rādītājs** (kāda izlaižu daļa satur nepamatotu vai nepatiesu saturu?). Veselības vidē tās nav kvalitātes smalkumi — tie ir kaitējuma rādītāji.

## Kāpēc tas ir svarīgi

Medicīnas jomas etaloni ir izmērījuši halucināciju rādītājus **virs 60% nepamatotiem LLM** medicīnas uzdevumos (daži atvērtie modeļi &gt;80%), kamēr pamatošanas, izgūšanas un spriešanas režīmi rādītājus krasi samazina (piemēram, GPT-5 domāšanas režīms vienā etalonā samazināja HealthBench halucinācijas 3,6% → 1,6%). Halucinēta deva vai izdomāta atsauce klīniskā darbplūsmā ir **nepatiesas informācijas notikums ar kaitējuma ceļu** — tā pieder jebkura ekonomiskā modeļa kaitējuma pusē, cenota kā [skrīninga ekonomikas](../skrīninga-ekonomika/) viltus pozitīvie: katrs izraisa lejupējas izmaksas (rīcība pēc nepareizas informācijas, pārbaudes darbs, juridiskā atbildība, sagrauta uzticība).

## Matemātika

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

## Izstrādāts piemērs

MI klīniskās kodēšanas asistents gadā apstrādā 200 000 epizožu; revīzija rāda, ka 2% izlaižu satur būtisku kodēšanas kļūdu; cilvēki kodētāji noķer 85% no tām:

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

## Saistība ar programmatūras inženieriju

Modeļa kvalitāti uztveriet kā testu pārklājuma ekonomiku ar veselības līmeņa disciplīnu: **novērtēšanas kopas ir jūsu klīniskais pētījums** — iepriekš reģistrētas, reprezentatīvas *jūsu* gadījumu sastāvam, atsvaidzinātas pret dreifu; **pamatošana pārspēj mērogu faktiskos uzdevumos** (izgūšana + uzvedne ar obligātu atsauci parasti ir lētākais pieejamais halucināciju samazinājums — par tā token pieskaitījumu skatiet [secinājumu vienības ekonomiku](../secinājumu-vienības-ekonomika/)); un **publicējiet darbības punktu**: tāpat kā [jutība un specifiskums](../klīniskā-mi-novērtēšana/), "97% uzticams" neko nenozīmē bez uzdevumu sadalījuma un atklāšanas sliekšņa. Recenzijas slāņa matemātika augstāk ir tā pati [NNT/NNH](../ārstējamo-skaits-viena-ieguvumam/) aritmētika kā jebkuram skrīninga vārtam.

## Biežākās kļūdas

- **Etalona pārstādīšana produkcijā**: halucināciju rādītāji ir ārkārtīgi atkarīgi no uzdevuma; jūsu gadījumu sastāvs ir vienīgais etalons, kas skaitās.
- **Neizcenota cilvēka pārbaude**: "klīnicists visu pārbauda" uz pusi samazina ieguvumu un jāparādās izmaksu rindā — un modrība dilst (automatizācijas pašapmierinātība), tāpēc P(neatklāts) aug ar uzticību.
- **Vidējās kvalitātes optimizēšana, kamēr kaitējumu nes astes risks**: viena izdomāta alerģijas piezīme sver vairāk par tūkstoš neveikliem formulējumiem; kļūdas sveriet pēc sekām saskaņā ar sagaidāmā kaitējuma formulu.

## Avoti

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
