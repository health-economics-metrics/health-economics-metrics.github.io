# AI தர அளவீடுகள்

AI உருவாக்கிய வெளியீட்டின் சரிமைக்கான அளவீடுகள்: தரை உண்மைக்கெதிரான துல்லியம், **நேர்மை/அடிப்படைப்படுதல்** (ஒவ்வொரு கூற்றும் வழங்கிய சூழலால் ஆதரிக்கப்படுகிறதா?), **hallucination விகிதம்** (எப்பின்ன வெளியீடுகளில் ஆதரவற்ற அல்லது பொய் உள்ளடக்கம்?). சுகாதாரச் சூழல்களில் இவை தர நேர்த்திகளல்ல — தீங்கு விகிதங்கள்.

## ஏன் இது முக்கியம்

மருத்துவக்-கள அளவுகோல்கள் மருத்துவப் பணிகளில் **அடிப்படையற்ற LLM-களுக்கு 60%-க்கும் மேல்** hallucination விகிதங்களை அளந்துள்ளன (சில திறந்த மாதிரிகள் &gt;80%); அடிப்படைப்படுத்தல், retrieval, reasoning முறைகள் விகிதங்களை வியத்தகு முறையில் குறைக்கின்றன (எ.கா. GPT-5-இன் thinking முறை ஒரு அளவுகோலில் HealthBench hallucination-களை 3.6% → 1.6% ஆகக் குறைத்தது). மருத்துவப் பணிப்போக்கில் hallucinate செய்த அளவு அல்லது கற்பனை மேற்கோள் **தீங்குப் பாதை கொண்ட பொய்த்தகவல் நிகழ்வு** — அது எந்தப் பொருளாதார மாதிரியின் தீங்குப் பிரிவிலும், [பரிசோதனைப் பொருளியலின்](../பரிசோதனைப்-பொருளியல்/) தவறான நேர்மறைகள்போல் விலையிடப்பட வேண்டும்: ஒவ்வொன்றும் கீழ்நிலைச் செலவு தூண்டும் (தவறான தகவலில் செயல், சரிபார்ப்பு உழைப்பு, மருத்துவ-சட்ட வெளிப்பாடு, அரிந்த நம்பிக்கை).

## கணிதம்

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

## செய்துகாட்டிய எடுத்துக்காட்டு

AI மருத்துவக்-குறியீட்டு உதவியாளர் ஆண்டுக்கு 200,000 நிகழ்வுகளைச் செயலாக்குகிறது; தணிக்கை 2% வெளியீடுகளில் பொருளுள்ள குறியீட்டுப் பிழை காட்டுகிறது; மனிதக் குறியீட்டாளர்கள் அவற்றில் 85% பிடிக்கின்றனர்:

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

## மென்பொருள் பொறியியலுடனான தொடர்பு

மாதிரித் தரத்தைச் சோதனைக் கவரேஜ் பொருளியல்போல், சுகாதாரத் தர ஒழுக்கமுறையுடன் நடத்துங்கள்: **மதிப்பீட்டுத் தொகுப்புகள் உங்கள் மருத்துவ ஆய்வு** — முன்பதிந்து, *உங்கள்* நோயாளிக் கலவையைப் பிரதிநிதித்து, drift-க்கெதிராகப் புதுப்பித்து; **உண்மைப் பணிகளில் அடிப்படைப்படுத்தல் அளவை வெல்கிறது** (retrieval + மேற்கோள்-கட்டாய prompting பொதுவாகக் கிடைக்கும் மலிவான hallucination குறைப்பு — token மேற்செலவுக்கு [inference அலகுப் பொருளியல்](../inference-அலகுப்-பொருளியல்/) பார்க்க); **இயக்கப் புள்ளியை வெளியிடுங்கள்**: [sensitivity/specificity](../மருத்துவ-ai-மதிப்பீடு/) போலவே, பணிப் பரவலும் கண்டறிதல் வாசலும் இன்றி "97% நேர்மை" பொருளற்றது. மேலுள்ள மதிப்பாய்வு-அடுக்குக் கணிதம் எந்தப் பரிசோதனை வாயிலின் அதே [NNT/NNH](../சிகிச்சையளிக்க-வேண்டிய-எண்ணிக்கை/) கணக்கு.

## பொறிகள்

- **அளவுகோலிலிருந்து உற்பத்திக்கு இடமாற்றம்**: hallucination விகிதங்கள் பணியைச் சார்ந்து பெரிதும் மாறும்; உங்கள் நோயாளிக் கலவையே கணக்கான அளவுகோல்.
- **செலவிடா மனித மதிப்பாய்வு**: "ஒரு மருத்துவர் எல்லாவற்றையும் பார்க்கிறார்" பயனைப் பாதியாக்கும், செலவு வரியில் தோன்ற வேண்டும் — விழிப்பும் தேய்கிறது (தானியக்க மெத்தனம்), ஆகவே P(undetected) நம்பிக்கையுடன் உயர்கிறது.
- **வால் இடர் தீங்கைச் சுமக்கும்போது சராசரித் தரத்தை மேம்படுத்தல்**: ஒரு கற்பனை ஒவ்வாமைக் குறிப்பு ஆயிரம் சிக்கலான சொற்றொடர்களைவிட எடை; எதிர்பார்க்கும்-தீங்குச் சூத்திரப்படி பிழைகளை விளைவால் எடையிடுங்கள்.

## ஆதாரங்கள்

- Hallucination evaluation methods and metrics. <https://www.braintrust.dev/articles/ai-hallucination-evaluations-metrics-methods-2026>
- Medical LLM hallucination statistics. <https://sqmagazine.co.uk/llm-hallucination-statistics/>
- RAG faithfulness metrics. <https://www.getmaxim.ai/articles/measuring-llm-hallucinations-the-metrics-that-actually-matter-for-reliable-ai-apps/>
