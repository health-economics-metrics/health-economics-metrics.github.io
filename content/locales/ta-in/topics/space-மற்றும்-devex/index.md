# SPACE மற்றும் DevEx

SPACE (Satisfaction &amp; well-being, Performance, Activity, Communication &amp; collaboration, Efficiency &amp; flow) மற்றும் DevEx (பின்னூட்டச் சுழல்கள், அறிவாற்றல் சுமை, ஓட்ட நிலை) ஆகியவை உருவாக்குநர் உற்பத்தித்திறனை **பலபரிமாணமாக** அளக்கும் சட்டகங்கள் — எந்த ஒற்றை அளவீடும் யதார்த்தத்துடன் மோதலில் நிலைப்பதில்லை என்ற கண்டுபிடிப்புக்கு இத்துறையின் விடை.

## ஏன் இது முக்கியம்

சுகாதார விளைவு ஆய்வு பல பத்தாண்டுகள் முன்னரே கற்ற அதே கடினப் பாடத்தை இரு சட்டகங்களும் பதிக்கின்றன: ஒற்றை எண் (குறியீட்டு வரிகள்; இரத்த அழுத்தம்) பலபரிமாண யதார்த்தத்தைத் தவறாகக் காட்டுகிறது; அதை மேம்படுத்துவது மேம்பாட்டையல்ல, விளையாட்டையே உருவாக்குகிறது. SPACE குறைந்தது மூன்று பரிமாணங்களின் அளவீடுகளை இணைக்கவும், telemetry-ஐச் சுயஅறிக்கையுடன் கலக்கவும் பரிந்துரைக்கிறது — எக்குறியீடும் கணிக்கும் முன் [EQ-5D](../eq-5d/) ஐந்து பரிமாணங்களைச் சித்திரிப்பதுடன் கட்டமைப்பில் ஒத்தது; [PROM-கள்](../நோயாளி-அறிக்கையிடும்-விளைவுகள்/) மருத்துவ அளவீடுகளுடன் இருப்பதற்கும் அதே காரணம். திருப்தி/நல்வாழ்வு மென்மையான அலங்காரமுமல்ல: அது [பணியாளர் தக்கவைப்புப்](../பணியாளர்-தக்கவைப்பு/) பொருளியலுக்கு உணவளிக்கிறது — அங்கே விலகல் மாதச் சம்பளங்களில் விலையிடப்படுகிறது.

## கணிதம்

இரு சட்டகங்களும் சூத்திரங்களல்ல; அளவீட்டு வடிவமைப்புகள்:

```
SPACE rule: ≥ 3 dimensions, ≥ 1 perceptual (survey) + ≥ 1 system (telemetry) metric

DevEx dimensions and example pairings:
  feedback loops  → CI duration (telemetry) + "waiting feels slow" (survey)
  cognitive load  → docs findability, onboarding time + perceived effort
  flow state      → meeting/interrupt density + self-reported focus

Derived indices (e.g., DX's DXI) map survey composites to time:
vendor claim ≈ 13 min/dev/week per index point — treat as a vendor
benchmark to validate locally, not a constant of nature.
```

## செய்துகாட்டிய எடுத்துக்காட்டு

ஒரு தளக் குழு 300 உருவாக்குநர்களுக்கான DevEx முதலீட்டை (CI விரைவாக்கம் + ஆவண மறுசீரமைப்பு) நியாயப்படுத்துகிறது:

```
Baseline: CI p75 = 28 min; survey "I lose focus waiting for builds": 62% agree
After:    CI p75 = 9 min;  agreement 24%

Time reclaimed (telemetry): 6 builds/day × 19 min × 0.4 usable = ~45 min/day/dev
Capacity value: 300 × 0.75h × 220d × £60/h ≈ £2.97M/year (non-cash-releasing —
see cash-releasing-vs-non-cash-releasing.md; the 0.4 usability factor is the
fragmentation discount from practitioner-time.md)
Perceptual corroboration is what makes the telemetry claim credible — either
alone is gameable; together they triangulate.
```

## மென்பொருள் பொறியியலுடனான தொடர்பு

இவ்வாவணம் *தானே* மென்பொருள் பக்கம்; பரிமாற்றம் சுகாதாரப் பொருளியலை நோக்கி ஓடுகிறது. "தரம் சரிசெய்த பொறியாளர் ஆண்டு" — நிலையான அனுபவக் குறியீட்டால் எடையிட்ட நேரம் — என்பது பொறியியல் திறனுக்குப் பயன்படுத்திய [QALY](../தரம்-சரிசெய்த-வாழ்நாள்-ஆண்டு/)-இன் கட்டுமானம்; அது QALY விதிகளையும் சுவீகரிக்கிறது: சரிபார்த்த கருவியிலிருந்து எடைகள் (இணக்கமான கணக்கெடுப்பு, வெளியான மதிப்பீட்டு முறை), ஒப்பீட்டுக்கு *முன்* பெறப்பட்டவை; விரும்பிய கருவியைப் புகழ ஒருபோதும் மெருகேற்றப்படாதவை. [SF-6D vs EQ-5D](../eq-5d/) பாடமும் பொருந்தும்: வெவ்வேறு கருவிகள் முறையாக வேறு எண்கள் தருகின்றன; ஆகவே விற்பனையாளர்களின் கருவிகளிடையே DevEx குறியீடுகளை ஒருபோதும் ஒப்பிடாதீர்கள்.

## பொறிகள்

- **ஒற்றை அளவீட்டுக்குச் சரிதல்**: SPACE-ஐ ஒரே மதிப்பெண்ணாகச் சுருக்கும் பலகைகள், சட்டகம் தடுக்கவே உள்ள சிக்கலை மீண்டும் உருவாக்குகின்றன.
- **செயல்பாட்டு அளவீடுகளை விளைவுகளாக**: commit-கள், PR-கள், story point-கள் Activity — மிக எளிதில் திரிக்கத்தக்கது என SPACE வெளிப்படையாக எச்சரிக்கும் பரிமாணம் (சுகாதார ஒப்புமை: மீட்பையல்ல, சிகிச்சைகளை எண்ணுதல்).
- **கணக்கெடுப்புச் சோர்வும் Hawthorne விளைவுகளும்**: காலாண்டு இலேசான கருவிகள் வாராந்திர விசாரணையை வெல்கின்றன.
- **குழுக்களை ஒப்பிடுதல்**: நோயாளிக் கலவைச் சரிசெய்தலற்ற மருத்துவமனைத் தரவரிசைப் பட்டியல்போல — சூழல் வேறுபாடுகள் (களம், மரபுச் சுமை, on-call) ஆதிக்கம் செலுத்துகின்றன.

## ஆதாரங்கள்

- Forsgren N, et al. "The SPACE of Developer Productivity." ACM Queue 2021. <https://queue.acm.org/detail.cfm?id=3454124>
- Noda A, Forsgren N, Storey MA, Greiler M. "DevEx: What Actually Drives Productivity." ACM Queue 2023. <https://queue.acm.org/detail.cfm?id=3595878>
