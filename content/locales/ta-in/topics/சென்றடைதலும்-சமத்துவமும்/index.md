# சென்றடைதலும் சமத்துவமும்

RE-AIM — Reach, Effectiveness, Adoption, Implementation, Maintenance — ஒரு தலையீட்டின் *மக்கள்தொகைத்* தாக்கத்தைத் தீர்ப்பிடும் நிலையான சட்டகம். அதன் மையக் கணக்கு: **பொதுச் சுகாதாரத் தாக்கம் ≈ சென்றடைதல் × பயனுறுதி**. டிஜிட்டல் கருவிகள் சமத்துவப் பரிமாணம் சேர்க்கின்றன: டிஜிட்டல் பிளவால் சென்றடைதல் முறையாகச் சீரற்றது; டிஜிட்டல்-முதல் வழங்கல் மூடக் கருதும் சுகாதார இடைவெளிகளை விரிக்கலாம்.

## ஏன் இது முக்கியம்

mHealth-க்கு RE-AIM பயன்படுத்தும் முறையான மதிப்பாய்வுகள் ஒரே கையொப்பத்தைக் காண்கின்றன: வலுவான Reach, Adoption; **பலவீன Effectiveness, Maintenance** — செயலிகள் எளிதில் பரவி விரைவில் மங்குகின்றன. தேசிய சுகாதார சேவைக்கு, பயனருக்குக் கவர்ச்சியான தயாரிப்பு மோசமான மக்கள்தொகை முதலீடாகலாம், தலைகீழும்: மில்லியன்களை அடையும் அடக்கமான பயனுள்ள கருவி ஆயிரங்களை அடையும் அருமையானதை விஞ்சலாம் ([HALE](../உடல்நலம்-சரிசெய்த-ஆயுள்-எதிர்பார்ப்பு/) கணக்கைப் பார்க்க). சமத்துவம் பக்கக் கட்டுப்பாடல்ல, மதிப்பு இயக்கி: டிஜிட்டல் விலக்கு வயது, ஏழ்மை, மாற்றுத்திறன், மொழியைத் தொடர்கிறது — மிகவும் சிகிச்சையளிக்கத்தக்க சுமையைச் சுமக்கும் மக்களே — ஆகவே விலக்கப்பட்ட விளிம்புப் பயனருக்குப் பெரும்பாலும் *சராசரிக்கு மேலான* சாத்தியப் பயன். சமூகப்பொருளாதாரத் தொடர்பான சுகாதார ஏற்றத்தாழ்வின் முறையான புள்ளியியல் அளவீட்டுக்கு [செறிவுக் குறியீடு](../செறிவுக்-குறியீடு/) பார்க்க.

## கணிதம்

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## செய்துகாட்டிய எடுத்துக்காட்டு

டிஜிட்டல் நீரிழிவுத்-தடுப்புத் திட்டம், இரு வழிகளில் அறிக்கை:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## மென்பொருள் பொறியியலுடனான தொடர்பு

சென்றடைதல் பெரும்பாலும் பொறியியல் கலைப்பொருள்: சாதன/OS குறைந்தபட்சத் தேவைகள், bandwidth கருதுகோள்கள், மொழி ஆதரவு, அணுகல்தன்மை இணக்கம் (WCAG), அடையாளச்-சரிபார்ப்புத் தடைகள், app-store மட்டும் விநியோகம் ஒவ்வொன்றும் வகுப்பானிலிருந்து மக்கள்தொகைகளைச் செதுக்குகின்றன — பொதுவாகக் கண்ணுக்குத் தெரியாமல், ஏனெனில் விலக்கப்பட்ட பயனர்கள் பகுப்பாய்வில் தோன்றுவதே இல்லை. சமத்துவத்தை நகர்த்தும் பொறியியல் நடைமுறைகள்: *வகுப்பானை* அளவிடுங்கள் (பயனர்களை மட்டுமல்ல, தகுதியுள்ள மக்கள்தொகையைக் கருவியாக்குங்கள்); பழைய சாதனங்களுக்கும் மோசமான இணைப்புக்கும் செயல்திறன் வரவுசெலவிடுங்கள்; உதவு-டிஜிட்டல் பாதைகளை (தொலைபேசி, SMS, kiosk) அவமான அலைவழிகளல்ல, முதல்தர ஓட்டங்களாக வெளியிடுங்கள்; ஒவ்வொரு பலகை அளவீட்டையும் சமத்துவப் பரிமாணங்களால் அடுக்குங்கள் — அடுக்காத சராசரியே ஏற்றத்தாழ்வு ஒளியும் இடம் ([GDS பயன்பாட்டு ஏற்பும்](../gds-சேவை-அளவீடுகள்/) அதே எச்சரிக்கை சுமக்கிறது).

## பொறிகள்

- **முடித்தோரில் பயனுறுதி அறிக்கை, மக்கள்தொகையில் தாக்கக் கோரல்** — சென்றடைதல் உறுப்புகள் அமைதியாக விடப்படுதல்.
- வடிவமைப்பு உள்ளீட்டுக்குப் பதிலாக **சமத்துவத்தைப் பின்யோசனைத் தணிக்கையாக**; சென்றடைதலைப் பின்பொருத்துவது அதற்காக வடிவமைப்பதைவிட மிகச் செலவு.
- **பராமரிப்பு மறதி**: RE-AIM-இன் பலவீன mHealth பரிமாணம் — சான்றின் காலவரம்புக்கப்பால் தாக்கக் கூற்றுகள்.
- செலவை விலக்கப்பட்ட பயனர்கள், முன்னணிப் பணியாளர் மேல் நகர்த்தும் **டிஜிட்டல்-மட்டும் அலைவழிச் சேமிப்புகள்** ([GDS சேவை அளவீடுகள்](../gds-சேவை-அளவீடுகள்/) பார்க்க).

## ஆதாரங்கள்

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
