# Daudzkritēriju lēmumu analīze (MCDA)

Daudzkritēriju lēmumu analīze (MCDA) ir svērtas summas vērtēšanas modelis, ko lieto veselības tehnoloģiju novērtējumā, kad viens ICER/gatavības maksāt slieksnis neaptver visu, kas lēmuma pieņēmējam rūp: vienlīdzību, neapmierinātu vajadzību, inovāciju, budžeta ietekmi, slimības smagumu. Katram kritērijam piešķir svaru, kas atspoguļo tā nozīmi (noskaidrotu no ieinteresētajām pusēm, svaru summa 1), katrs variants katrā kritērijā saņem normalizētu punktu (parasti 0–1), un kopējais vērtējums ir svērtā summa — tāda pati matemātiskā forma kā programmatūras piegādātāja izvēles punktu kartei.

## Kāpēc tas ir svarīgi

MCDA lieto tādos ietvaros kā EVIDEM un dažas HTA iestādes reto slimību zāļu novērtējumos, kur stingra izmaksu par QALY sliekšņa pieeja tiek uzskatīta par pārāk šauru, lai aptvertu visu svarīgo lēmumā. ISPOR MCDA jaunās labās prakses darba grupa formalizēja labās prakses vadlīnijas, kā svarus un punktus noskaidrot aizstāvami, tieši tāpēc, ka neformāli svērtu lēmumu ir viegli izveidot un viegli ar to spēlēties. Kad veselības tehnoloģijai patiesi ir vērtības dimensijas, ko viens [gatavības maksāt slieksnis](../gatavības-maksāt-sliekšņi/) nevar attēlot — smagums, inovācija, vienlīdzība —, MCDA lēmuma pieņēmējiem dod skaidru, auditējamu struktūru to apvienošanai, nevis neizteiktu spriedumu.

## Matemātika

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Izstrādāts piemērs

HTA komiteja vērtē digitālu terapiju pēc četriem kritērijiem:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Svaru summa ir 1,0 (0,4 + 0,3 + 0,2 + 0,1), un MCDA vērtējums ir 0,71 (0,32 + 0,15 + 0,18 + 0,06). Komiteja 0,71 salīdzina ar iepriekš saskaņotu slieksni vai ranžē pret tāpat vērtētām konkurējošām tehnoloģijām.

## Saistība ar programmatūras inženieriju

Tā ir tieši tā pati matemātika kā svērtai piegādātāja izvēles punktu kartei, iepirkuma pieprasījuma vērtēšanas matricai vai funkciju prioritizēšanas modelim — skatiet [būvēt pret pirkt](../būvēt-pret-pirkt/), klasisku svērtas punktu kartes lietojumu programmatūras iepirkumā. Vērts to pretstatīt arī [WSJF un CD3](../wsjf-un-cd3/): WSJF/CD3 ir *attiecībā* balstīta prioritizēšanas metode (kavējuma izmaksas, dalītas ar darba apjomu vai ilgumu), bet MCDA ir svērta *summa*. MCDA un WSJF/CD3 ir divas strukturāli atšķirīgas atbildes uz "kā ranžēt konkurējošas iespējas", un svarīgāk zināt, kuru konkrētais lēmums patiešām prasa — saskaitāmu vērtību pa neatkarīgiem kritērijiem vai vērtības blīvumu uz trūcīgas jaudas vienību —, nekā to, kura formula izskatās stingrāka.

## Biežākās kļūdas

- **Svaru noskaidrošanas nobīde**: kas nosaka svarus, faktiski iepriekš nosaka reitingu, tāpēc "formula" var atmazgāt politisku vai komerciālu lēmumu kā objektīvu aprēķinu. Dokumentējiet, kurš un kā noteica svarus.
- **Citur jau aptverta kritērija dubulta uzskaite**: "rentabilitātes" vērtēšana kā vienu kritēriju, vienlaikus atsevišķi vērtējot arī "izmaksu ietekmi", naudai piešķir pārlieku svaru pret citiem kritērijiem, nevienam to neparedzot.
- **Viltus precizitāte**: svērts vērtējums ar divām zīmēm aiz komata (0,71) liek domāt par lielāku stingrību, nekā pamatā esošie 0–10 vērtējumi atļauj, un vērtētāju savstarpējo mainīgumu šajos vērtējumos bieži neziņo vispār.

## Avoti

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
