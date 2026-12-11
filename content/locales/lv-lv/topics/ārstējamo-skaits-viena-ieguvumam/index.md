# Ārstējamo skaits viena ieguvumam (NNT)

NNT ir pacientu skaits, kam jāsaņem intervence, lai **viens** papildu pacients gūtu labumu noteiktā laika posmā. Tas procentuālos riska samazinājumus — kas maldina — pārvērš pūles uz ieguvumu vienībās, par ko ikviens spēj spriest.

## Kāpēc tas ir svarīgi

"Samazina sirdslēkmes par 25%!" izklausās izšķiroši. Ja bāzes risks 5 gados ir 4%, absolūtais samazinājums ir 1 procentpunkts, tātad **100 cilvēkiem zāles jālieto 5 gadus, lai 1 gūtu labumu** — un visi 100 maksā izmaksas un blakusparādības. NNT ir pretlīdzeklis relatīvā riska mārketingam, tāpēc uz pierādījumiem balstītā medicīna sāk ar to. Statīni primārajai profilaksei: NNT ≈ 50–100 5 gados par vienu novērstu sirdslēkmi. Tā spoguļattēls, **NNH** (kaitējumam nepieciešamais skaits), skaita, cik ārstēto uz vienu cietušo.

## Matemātika

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Vienmēr norādiet laika posmu un bāzes populāciju — bez abiem NNT ir bezjēdzīgs.

## Izstrādāts piemērs

Kritienu prognozēšanas sistēma slimnīcā atzīmē augsta riska pacientus intervencei (gultas sensori, pārskats, uzraudzība). Pētījums: kritieni ar traumu samazinās no 3,2% līdz 2,4% uzņemšanu.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Ievērojiet, kā NNT saglabā apgalvojumu godīgu: "samazina kritienus par 25%" un "novērš vienu kritienu uz 125 ārstētiem pacientiem" ir tas pats rezultāts ar atšķirīgu pārliecināšanas spēku.

## Saistība ar programmatūras inženieriju

NNT ir pareizā vienība jebkuram vārtam vai pārbaudei, kas darbojas ar daudziem vienumiem, lai noķertu nedaudzus: **"cik PR jāiziet caur MI recenzijas vārtu, lai noķertu vienu produkcijā nonākošu defektu."** Ja vārts recenzē 400 PR par katru īstu ķērienu (NNT = 400) ar 4 izstrādātāja uzmanības minūtēm katrs, viens ķēriens maksā ~27 izstrādātāja stundas — tagad salīdziniet to ar novērstā incidenta izmaksām. NNH atbilst viltus pozitīviem: cik PR uz *viltus* atzīmi, un cik katra maksā uzmanībā un uzticībā? Skrīninga stila rīkiem (linteriem, drošības skeneriem, anomāliju noteikšanai) vajadzētu tikt piegādātiem ar NNT/NNH aritmētiku — skatiet [skrīninga ekonomiku](../skrīninga-ekonomika/), kāpēc zema izplatība padara šos skaitļus nežēlīgus. [Nepieciešamais skrīninga apjoms](../nepieciešamais-skrīninga-apjoms/) ir analogs rādītājs līmeni augstāk, visai "skrīnē un tad ārstē" programmai, nevis ārstēšanai vien.

## Biežākās kļūdas

- **Nav laika posma**: "NNT = 50" neko nenozīmē; "NNT = 50 5 gados" ir apgalvojums.
- **Bāzes riska pārstādīšana**: augsta riska pētījuma populācijā aprēķināts NNT zema riska ieviešanas populācijā sabrūk.
- **NNH ignorēšana** — vārts ar NNT 400 un NNH 3 ir traucējumu ģenerators, nevis drošības sistēma.

## Avoti

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
