# தொலை நோயாளிக் கண்காணிப்புப் பொருளியல்

வீட்டில் நோயாளிகளைக் கண்காணிப்பதன் ஈடளிப்பு, செலவு-ஈட்டுப் பொருளியல்: அமெரிக்காவில் வரையறுத்த CPT-குறியீட்டு வருவாய் அடுக்கு; தேசிய சுகாதார சேவைகளில் அனுமதித்-தவிர்ப்பு, மெய்நிகர்-வார்டு பொருளியல், முழு **வீட்டில்-மருத்துவமனை** பதிலீடு வரை.

## ஏன் இது முக்கியம்

சாதனத் தரவு பில் செய்யத்தக்க சுகாதாரமாகும் இடம் RPM. அமெரிக்க Medicare அமைப்பு (2025 தேசியச் சராசரி) வழக்கத்துக்கு மாறாக வெளிப்படையானது:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

இணக்கமான நோயாளி-மாதம் ஏறத்தாழ **$90–130 PMPM** ஆக அடுக்குகிறது. செலவு-ஈட்டுப் பக்கத்தில், வீட்டில்-மருத்துவமனைத் திட்டங்கள் (CMS Acute Hospital Care at Home விலக்கு: 300+ மருத்துவமனைகள்) உள்நோயாளிப் பராமரிப்புடன் ஒப்பிட நிகழ்வுக்கு ~$1,800–$3,000 சேமிப்புடன் குறைந்த மறுஅனுமதிகளும் தொற்றுகளும் காட்டுகின்றன — கண்காணிப்பும் மெய்நிகர் பராமரிப்பும் அமைப்பின் மிக விலையுயர்ந்த வளத்துக்கு, பணியாளர்-உள்ள படுக்கைக்கு, பதிலீடாகலாம் என்பதன் தெளிவான நிரூபணம்.

## கணிதம்

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## செய்துகாட்டிய எடுத்துக்காட்டு

ஓர் அமெரிக்கப் பயிற்சிநிலையம் 400 உயர் இரத்த அழுத்த நோயாளிகளைச் சேர்க்கிறது; வழக்கமான மாதத்தில் 70% 16 நாள் வாசலை எட்டுகின்றனர்; 60%-க்கு மேலாண்மை நிமிடங்கள் பதிவு:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS கண்ணாடி: 80% நிரம்பலில் 50 படுக்கை மெய்நிகர் வார்டு, நாளுக்கு £150 நிகரச் சேமிப்பில் உள்நோயாளி நாள்களைப் பதிலீடு ≈ 50 × 0.8 × 365 × 150 ≈ **ஆண்டுக்கு £2.19M** மொத்தம் — தளம், சாதனங்கள், பணியமர்த்தும் சமூகச் செவிலியர் குழுவுக்கெதிராக.

## மென்பொருள் பொறியியலுடனான தொடர்பு

**uptime, ஒத்திசைவு நம்பகத்தன்மை நேரடியாக வருவாயாகும்** அரிய தயாரிப்பு RPM தளங்கள் (ஒரு வார ஒத்திசைவுத் தோல்வி ஒரு கூட்டத்தின் 16 நாள் வாயிலை உடைக்கிறது); தணிக்கைத் தர நேரக்-கண்காணிப்பு (20 நிமிட விதி) பின்யோசனையல்ல, முதல்தர அம்சம். கட்டுங்கள்: மீட்கத்தக்கபோதே இடரிலுள்ள பில்லிங் மாதங்களை வெளிக்காட்டும் நோயாளிவாரி இணக்கப் பலகைகள்; நேரமுத்திரையிட்ட, திருத்தம்-காட்டும் தரவுத் தடங்கள் (பணம் செலுத்துவோர் தணிக்கை வழக்கம்); எச்சரிக்கைப்-பொருளியல் சரிசெய்தல் — ஒவ்வொரு எச்சரிக்கையும் கண்காணிப்புக் குழுவின் நிமிடங்களை நுகர்கிறது; அவை பில் அலகும் அரிய வளமும் ([பரிசோதனைப் பொருளியல்](../பரிசோதனைப்-பொருளியல்/) வாசல் தேர்வை ஆள்கிறது).

## பொறிகள்

- **சேர்க்கை ≠ வருவாய்**: இணக்கப் பின்னமே எண்; கருதாமல் மாதிரியிடுங்கள்.
- **அமெரிக்கக் குறியீடுகளை NHS வழக்குகளுக்கு இடமாற்றல்** — தேசிய சுகாதார சேவைகள் CPT அடுக்குகளல்ல, அனுமதித் தவிர்ப்பை வாங்குகின்றன; இரண்டாம் மாதிரியை ஓட்டுங்கள்.
- நிலையான செலவுகள் நிலைக்கும் அனுமதிகளுக்கு **சராசரிச் செலவில் ஈட்டுக் கூற்றுகள்** ([எல்லைநிலை vs சராசரிச் செலவு](../எல்லைநிலைச்-செலவு-vs-சராசரிச்-செலவு/) பார்க்க).
- **கண்காணிப்புக் குழு நிறைவு**: எச்சரிக்கை அளவு சேர்க்கையுடன் அளவிடுகிறது; பெரும்பாலான மாதிரிகள் விடும் கட்டுப்பாட்டு வரம்பு பணியாளர் வரி.

## ஆதாரங்கள்

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
