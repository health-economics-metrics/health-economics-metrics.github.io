# दूर से मरीज निगरानी अर्थशास्त्र

घर पर मरीज निगरानी के प्रतिपूर्ति आ लागत-घटाव अर्थशास्त्र: अमेरिका में परिभाषित CPT-कोड आमदनी ढेर; राष्ट्रीय स्वास्थ्य सेवा में भर्ती-टालल आ वर्चुअल-वार्ड अर्थशास्त्र पूरा **घर-पर-अस्पताल** प्रतिस्थापन तक।

## ई काहे महत्वपूर्ण बा

RPM ऊ जगह ह जहाँ उपकरण आँकड़ा बिल लायक स्वास्थ्य सेवा बन जाला। अमेरिकी Medicare ढाँचा (2025 राष्ट्रीय औसत) असामान्य रूप से साफ बा:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

अनुपालन वाला मरीज-महीना लगभग **$90–130 PMPM** बनेला। लागत-घटाव पक्ष पर, घर-पर-अस्पताल कार्यक्रम (CMS Acute Hospital Care at Home छूट: 300+ अस्पताल) भर्ती देखभाल के बनिस्बत प्रति प्रकरण ~$1,800–$3,000 बचत देखावेलें, कम दोबारा भर्ती आ संक्रमण के साथ — सबसे साफ सबूत कि निगरानी आउर वर्चुअल देखभाल प्रणाली के सबसे महँग संसाधन, स्टाफ वाला बेड, के जगह ले सकेला।

## गणित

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

## हल कइल उदाहरण

एगो अमेरिकी प्रैक्टिस 400 उच्च रक्तचाप मरीज जोड़ेले; आम महीना में 70% 16-दिन सीमा पूरा; 60% खातिर प्रबंधन मिनट दर्ज:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS प्रतिबिंब: 80% भराव पर 50 बेड के वर्चुअल वार्ड भर्ती-दिन के जगह £150 शुद्ध बचत/दिन ≈ 50 × 0.8 × 365 × 150 ≈ **सालाना £21.9 लाख** सकल — प्लेटफॉर्म, उपकरण आ ओकरा के चलावे वाला सामुदायिक नर्सिंग टीम के बनिस्बत।

## सॉफ्टवेयर इंजीनियरिंग से संबंध

RPM प्लेटफॉर्म ऊ दुर्लभ उत्पाद ह जहाँ **अपटाइम आ सिंक विश्वसनीयता सीधे आमदनी में बदलेला** (एक हफ्ता फेल सिंक समूह के 16-दिन द्वार तोड़ेला) आ जहाँ ऑडिट-स्तर समय-ट्रैकिंग (20-मिनट नियम) पहिला दर्जा के फीचर ह, बाद के जोड़ ना। एकरा खातिर बनाईं: प्रति-मरीज अनुपालन डैशबोर्ड जवन जोखिम वाला बिलिंग महीना के बचावे लायक घरी देखावे; समय-अंकित, छेड़छाड़-साफ आँकड़ा निशान (भुगतानकर्ता ऑडिट नियमित); आ अलर्ट-अर्थशास्त्र ट्यूनिंग — हर अलर्ट निगरानी टीम के मिनट खाला, जवन बिल इकाई आ दुर्लभ संसाधन दुनू ह (सीमा चुनाव [जाँच अर्थशास्त्र](../जाँच-अर्थशास्त्र/) शासित करेला)।

## आम गलती

- **नामांकन ≠ आमदनी**: अनुपालन अंश संख्या ह; मॉडल करीं, मान मत लीं।
- **अमेरिकी कोड NHS केस में रोपल** — राष्ट्रीय स्वास्थ्य सेवा भर्ती-टालल खरीदेले, CPT ढेर ना; दोसर मॉडल चलाईं।
- **जेकर तय लागत रह जाला ओह भर्ती खातिर औसत लागत पर घटाव दावा** (देखीं [सीमांत बनाम औसत लागत](../सीमांत-बनाम-औसत-लागत/))।
- **निगरानी-टीम संतृप्ति**: अलर्ट मात्रा नामांकन के साथ बढ़ेला; स्टाफ पंक्ति बाँधे वाली बाधा ह जेकरा जादातर मॉडल छोड़ेलें।

## स्रोत

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
