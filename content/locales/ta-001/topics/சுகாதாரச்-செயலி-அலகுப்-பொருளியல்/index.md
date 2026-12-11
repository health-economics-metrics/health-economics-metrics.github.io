# சுகாதாரச் செயலி அலகுப் பொருளியல்

நுகர்வோர் சுகாதாரத் தயாரிப்புகளின் வணிகக் கணக்கு: வாடிக்கையாளர் கையகப்படுத்தல் செலவு (CAC), ஆயுட்கால மதிப்பு (LTV), பயனருக்கான சராசரி வருவாய் (ARPU), உறுப்பினர்-மாத விலையிடல் (PMPM), முதலாளிச் சந்தையின் **ROI, VOI** (value on investment) வேறுபாடு.

## ஏன் இது முக்கியம்

சுகாதாரச் செயலிகள் கட்டமைப்பு நெருக்கடியைச் சந்திக்கின்றன: கையகப்படுத்தல் விலையுயர்ந்தது (ஒழுங்குபடுத்திய கூற்றுகள், நம்பிக்கைத் தடைகள், இணக்கச் செலவு), தக்கவைப்பு எந்த மென்பொருள் துறையிலும் மோசமானது (30 நாளுக்குள் ~90% கைவிடல் — [தக்கவைப்பும் விலகலும்](../தக்கவைப்பும்-விலகலும்/) பார்க்க). ஆகவே நிலையான உயிர்ப்புச் சோதனை — **LTV:CAC ≥ 3:1** — நுகர்வோர் சுகாதாரத்தில் கொடூரக் கடினம்; ஆகவேதான் துறை B2B2C மாதிரிகளுக்கு நகர்கிறது: முதலாளிகள், காப்பீட்டாளர்கள், சுகாதார அமைப்புகள் மக்கள்தொகைக்கு PMPM செலுத்துகின்றனர்; அங்கே வாங்குபவர் விலகும் தனிநபரல்ல.

## கணிதம்

```
CAC   = sales + marketing spend / new paying customers
ARPU  = revenue / active users (per period)
LTV   = ARPU × average lifetime  =  ARPU / churn rate
Viability: LTV : CAC ≥ 3, payback period ≤ 12–18 months

Effective CAC per retained user = CAC / retention(t)
  — at 4% D30 retention, £5 per install = £125 per 30-day-retained user

PMPM revenue = rate × enrolled members × months
  vendor margin = PMPM − cost-to-serve per member per month
  — engagement flips sign: under B2C subscriptions engagement drives
    revenue; under PMPM, engaged members COST more to serve than
    dormant ones, and outcomes contracts flip it back again
```

## செய்துகாட்டிய எடுத்துக்காட்டு

ஒரு B2C உறக்கச் செயலி: £6.99/மாதம், மாத விலகல் 18%, கலவை CAC £38.

```
LTV = 6.99 / 0.18 ≈ £38.8 → LTV:CAC ≈ 1.0 — non-viable

Pivot to employer PMPM: £1.20 PMPM × 40,000 covered lives = £48k/month
Cost-to-serve: infrastructure £0.15 + support £0.10 + content £0.05
  per member ≈ £0.30 → margin ~75%, sales cycle long but churn is
  contract-level (annual), not user-level (daily)

The employer's question shifts the metric: hard-dollar ROI (reduced
claims, absenteeism) is rarely demonstrable for wellness products —
the industry answer is VOI: productivity, recruitment appeal,
engagement — which is honest only when labelled as VOI, not dressed
as ROI (see return-on-investment.md and social-return-on-investment.md).
```

## மென்பொருள் பொறியியலுடனான தொடர்பு

விகிதத்தின் இரு பக்கமும் பொறியியல் தெரிவுகள் வைக்கின்றன: **சேவைச் செலவு** கட்டமைப்பு ([மேக அலகுப் பொருளியல்](../மேக-அலகுப்-பொருளியல்/) — PMPM விளிம்பு உறுப்பினர்வாரி உள்கட்டமைப்புச் செலவில் வாழ்கிறது அல்லது மடிகிறது), **LTV** தக்கவைப்புப் பொறியியல் (ஒவ்வொரு விலகல் புள்ளியும் கணக்கீட்டு வருவாய் — [தக்கவைப்பு](../தக்கவைப்பும்-விலகலும்/) ஆவணத்தின் QALY கணக்குக்குத் துல்லிய வருவாய் இரட்டை உண்டு). சுகாதாரத் தயாரிப்புகளுக்குக் குறிப்பாக, அலகுப்-பொருளியல் பலகை LTV, CAC உடன் மூன்றாம் வரியைச் சுமக்க வேண்டும்: **கையகப்படுத்திய பயனருக்கான சுகாதார மதிப்பு** (தக்கவைப்பு-எடையிட்ட QALY × வாசல்) — பணம் செலுத்துவோரும் DiGA பாணிச் சந்தைகளும் மேன்மேலும் அதன்படி விலையிடுவதாலும், வணிக, மருத்துவ அலகுப் பொருளியல் விலகும் தயாரிப்பு (இலாபகரமாயினும் சுகாதாரத்தில் மந்தம், அல்லது பயனுள்ளதாயினும் நிதியளிக்க இயலா) தனக்கு எச்சிக்கல் என்று அறிய வேண்டியதாலும்.

## பொறிகள்

- **ஆரம்பக்-கூட்ட விலகலிலிருந்து LTV**: விலகல் கீழ்நோக்கி நிலைக்கிறது; ஆனால் உயிர்பிழைப்பும் — ஆரம்ப ஏற்பாளர்கள் அளவாக்கிய கேட்போரைவிடச் சிறப்பாகத் தங்குகின்றனர். கூட்டம் முதிர்ந்த தரவைப் பயன்படுத்துங்கள்.
- **அலைவழிகளிடைக் கலவை CAC**: கட்டண-சமூக CAC-உம் மருத்துவர்-பரிந்துரை CAC-உம் 10× வேறு, எதிர்த் தக்கவைப்பு வடிவங்கள் — பிரியுங்கள், இல்லையேல் தவறாக வழிநடத்தப்படுவீர்.
- **பயன்பாட்டு வரம்புகளற்ற PMPM**: புறமதிப்பு-ஈடுபாட்டு உறுப்பினர்கள் விளிம்பைப் புரட்டலாம்; சராசரியல்ல, பரவலை மாதிரியிடுங்கள்.
- CFO-க்கு **VOI-ஐ ROI-ஆக முன்வைத்தல்** — முதலாளி-நல்வாழ்வுத் துறை பத்தாண்டு உழைத்துப் பெற்ற நம்பகத் தோல்வி.

## ஆதாரங்கள்

- Healthtech unit economics primers. <https://smart-it.io/blog/how-to-calculate-unit-economics-for-healthcare-startups/>
- PMPM pricing frameworks for digital health. <https://www.quintupleaim.com/blog/strategic-pricing-for-digital-health-startups-in-value-based-care-per-member-per-month-pmpm-frameworks>
