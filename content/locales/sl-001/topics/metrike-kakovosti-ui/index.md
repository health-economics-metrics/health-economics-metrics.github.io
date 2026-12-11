# Metrike kakovosti UI

Metrike pravilnosti izhodov, ki jih ustvari UI: točnost glede na resnico, **zvestoba oziroma utemeljenost** (ali vsako trditev podpira podani kontekst?) in **stopnja halucinacij** (kolikšen delež izhodov vsebuje nepodprto ali napačno vsebino?). V zdravstvu to niso lepotne podrobnosti kakovosti — so stopnje škode.

## Zakaj je to pomembno

Merila na medicinskem področju so pri medicinskih nalogah izmerila stopnje halucinacij **nad 60 % pri neutemeljenih LLM** (nekateri odprti modeli &gt;80 %), utemeljevanje, priklic in načini razmišljanja pa stopnje močno znižajo (npr. način razmišljanja GPT-5 je na enem merilu halucinacije HealthBench zmanjšal s 3,6 % na 1,6 %). Haluciniran odmerek ali izmišljen citat v kliničnem delovnem toku je **dogodek lažne informacije s potjo do škode** — sodi v škodno vejo vsakega ekonomskega modela, ovrednoten kot lažni pozitivi v [ekonomiki presejanja](../ekonomika-presejanja/): vsak sproži poznejše stroške (ukrepanje po napačni informaciji, delo preverjanja, medicinsko-pravna izpostavljenost, razjedeno zaupanje).

## Matematika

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

## Praktični primer

Pomočnik UI za klinično kodiranje obdela 200.000 epizod/leto; revizija pokaže, da 2 % izhodov vsebuje pomembno napako kodiranja; človeški kodirniki jih ujamejo 85 %:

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

## Povezava s programskim inženirstvom

Kakovost modela obravnavajte kot ekonomiko pokritosti s testi, z disciplino zdravstvene ravni: **vrednotitveni nabori so vaša klinična študija** — vnaprej zabeleženi, reprezentativni za *vašo* mešanico primerov, osveževani proti odmiku; **utemeljevanje pri dejstvenih nalogah premaga velikost** (priklic in pozivi, ki zahtevajo citate, so običajno najcenejše razpoložljivo zmanjšanje halucinacij — za njegovo režijo žetonov prim. [ekonomiko enote sklepanja](../ekonomika-enote-sklepanja/)); in **objavite delovno točko**: kot pri [občutljivosti in specifičnosti](../klinično-vrednotenje-ui/) „97 % zvest“ brez porazdelitve nalog in praga zaznavanja ne pomeni nič. Zgornja matematika plasti pregleda je ista aritmetika [NNT/NNH](../število-potrebnih-za-zdravljenje/) kot pri vsaki presejalni zapori.

## Pasti

- **Presaditev z merila v produkcijo**: stopnje halucinacij so močno odvisne od naloge; edino merilo, ki šteje, je vaša mešanica primerov.
- **Neovrednoten človeški pregled**: „klinik preveri vse“ razpolovi korist in se mora pojaviti v stroškovni postavki — čuječnost pa upada (samozadovoljnost ob avtomatizaciji), zato P(neodkrito) z zaupanjem raste.
- **Optimizacija povprečne kakovosti, medtem ko škodo nosi rep**: en izmišljen zapis o alergiji odtehta tisoč nerodnih formulacij; napake utežite po posledicah, po formuli pričakovane škode.

## Viri

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
