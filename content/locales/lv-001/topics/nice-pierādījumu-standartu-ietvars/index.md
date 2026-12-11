# NICE pierādījumu standartu ietvars (ESF)

ESF ir NICE ietvars, kas nosaka, **cik daudz pierādījumu digitālās veselības tehnoloģijai vajag atbilstoši tās riskam**. Tas ir tuvākais oficiālajai atbildei uz jautājumu "kas mums jāpierāda, pirms NHS nopērk mūsu lietotni?"

## Kāpēc tas ir svarīgi

ESF (pirmoreiz izdots 2019, atjaunināts 2022, aptverot MI un adaptīvus algoritmus) digitālās veselības tehnoloģijas iedala līmeņos pēc klīniskās funkcijas ar **kumulatīviem** pierādījumu standartiem — 21 standarts 5 grupās (dizaina faktori, vērtība, veiktspēja/efektivitāte, ekonomiskā ietekme, ieviešana):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

Ekonomiskajiem pierādījumiem lielākajai daļai līmeņu pieņemama ir [izmaksu-seku analīze](../izmaksu-seku-analīze/); augstākajā riskā sagaida [izmaksu-lietderības analīzi](../izmaksu-lietderības-analīze/). ESF nosaka jūsu **ieiešanas tirgū pierādījumu izmaksas** — ieplānojiet tās budžetā kā jebkuras citas izstrādes izmaksas.

## Matemātika

Formulu nav — lēmumu tabula. Darbīgais aprēķins ir komerciāls:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Izstrādāts piemērs

Zāļu atgādinājuma lietotnes izstrādātājs apsver devu pielāgošanas ieteikuma funkcijas pievienošanu.

- Kā atgādinājuma lietotne: **B līmenis** — pietiek ar kohortas pētījumu, kas rāda līdzestības uzlabojumu.
- Ar devu ieteikumiem: **C līmenis** — salīdzinošās efektivitātes pierādījumi (visdrīzāk RCT pret parasto aprūpi) plus ekonomiskā analīze.

Ja RCT maksā £600 tūkst. un devu funkcijas papildu ienākumi ir £200 tūkst. gadā, funkcijai jāsaglabā vērtība 3 un vairāk gadus, pirms pierādījumu izmaksas atmaksājas — produkta lēmums, kas izskatās pilnīgi citādi, kad ESF līmenis ir ierēķināts. Daudzas komandas piegādā B līmeņa produktu un C līmeņa apgalvojumu atliek līdz finansējumam.

## Saistība ar programmatūras inženieriju

ESF ir visvieglāk pārnesamais pārvaldības modelis šajā repozitorijā: **uz risku balstītas pierādījumu prasības rīku ieviešanai**. Iekšējā versija: koda formatētājam vajag demonstrāciju (A līmenis); produktivitātes rīkam, kas apgalvo ietaupītas stundas, — mērītu pilotprojektu (B līmenis); MI vārtam, kas automātiski bloķē izvietojumus vai automātiski raksta klīnisko kodu, pirms ieviešanas visā organizācijā vajag kontrolēta pētījuma līmeņa pierādījumus (C līmenis). Samērīgi pierādījumi novērš abas neveiksmes — birokrātiju, kas žņaudz sīkus rīkus, un sajūtas, kas piegādā nozīmīgus. Skatiet arī [DiGA ātro ceļu](../vācijas-diga-ātrais-ceļš/) kā "pagaidu ieviešanas ar pierādījumu termiņu" papildinājumu.

## Biežākās kļūdas

- **Līmeņa nepareiza noteikšana pēc vēlmju domāšanas** — regulatori un pircēji klasificē pēc tā, ko produkts *dara*, nevis pēc tā, ko saka mārketings.
- **Pierādījumi, ko būvē pēc produkta**: RCT pievienošana piegādātam produktam bez instrumentācijas vai klīniskā līdzsvara ir lēna un bieži neiespējama.
- **ESF izpilde un pārējā aizmiršana**: ESF stāv līdzās DTAC (klīniskā drošība, datu aizsardzība, sadarbspēja) un MI gadījumā — regulatora apstiprinājumam; skatiet [MI regulatīvo novērtējumu](../mi-regulatīvā-novērtēšana/).

## Avoti

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
