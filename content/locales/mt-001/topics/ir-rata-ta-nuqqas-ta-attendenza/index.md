# Ir-Rata ta' Nuqqas ta' Attendenza (DNA)

Ir-rata DNA hija l-perċentwal ta' appuntamenti bbukkjati fejn il-pazjent la jattendi u lanqas jikkanċella. Il-kliniku, il-kamra u l-ħin huma mħallsa; ma jiġri xejn. Hija l-aktar metrika pura ta' ħela fil-kura tas-saħħa — u waħda mill-aktar li jistgħu jiġu msewwija bis-softwer.

## Għaliex huwa importanti

Iċ-ċifri tal-NHS England (2019): appuntamenti mitlufa tat-tabib tal-familja jaqbżu l-15-il miljun fis-sena b'madwar £30 kull wieħed — aktar minn **£216M fis-sena** — u d-DNAs tal-outpatient tal-isptar jammontaw għal ~8M fis-sena (~6.4% tal-appuntamenti) b'medja ta' ~**£160** għal kull ħin mitluf. Minħabba li l-kost marġinali ta' tfakkira huwa ftit ċenteżmi u l-valur irkuprat huwa ħin kliniku mimli b'persunal, it-tnaqqis tad-DNA għandu waħda mill-aħjar aritmetiki tar-ROI fis-saħħa diġitali, u din hija r-raġuni li tfakkiriet bl-SMS, riprenotazzjoni faċli u overbooking predittiv kienu fost l-ewwel rebħiet ippruvati tas-saħħa diġitali.

## Il-matematika

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Eżempju maħdum

Dipartiment tal-outpatients: 200,000 appuntament fis-sena, rata DNA 8%. Servizz ta' tfakkira flimkien ma' riprenotazzjoni (SMS b'riprenotazzjoni bi klikk waħda, informazzjoni dwar it-trasport, formati aċċessibbli) jaqta' d-DNAs għal 5.5%.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Id-daqs tal-effett (2.5 punti) huwa realistiku: RCTs tat-tfakkiriet juru b'mod konsistenti tnaqqis relattiv ta' 25–40% fid-DNA.

## Rabta mal-inġinerija tas-softwer

- **Din hija problema ta' sistemi ta' skedar**: tfakkiriet, riprenotazzjoni self-service, mili awtomatiku tal-lista ta' stennija mill-kanċellazzjonijiet, u mudelli ta' tbassir ta' nuqqas ta' preżenza li jmexxu overbooking immirat. Kull waħda hija inġinerija ordinarja tas-softwer b'każ ekonomiku ċar b'mod mhux tas-soltu.
- **L-analoġija tal-inġinerija**: nuqqas ta' preżenza għal kapaċità riżervata — slots CI bbukkjati iżda vojta, kapaċità cloud riżervata, kmamar tal-laqgħat, panels tal-intervisti. L-ekonomija tittrasferixxi: tfakkira awtomatika rħisa (jew rilaxx awtomatiku ta' riżervazzjonijiet mhux użati) tirkupra kapaċità impenjata għalja.
- **Anteprima tal-etika tat-tbassir**: il-mudelli ta' nuqqas ta' preżenza mħarrġa fuq data tal-attendenza jikkodifikaw il-faqar u l-ostakli ta' aċċess; li tużahom biex *tippreżiedi inqas* lil min aktarx ma jattendix jkabbar l-inugwaljanza, li tużahom biex *tappoġġja* l-attendenza (għajnuna bit-trasport, alternattivi bit-telefon) tnaqqasha. Ara [il-firxa u l-ekwità](../il-firxa-u-l-ekwità/).

## Nases komuni

- **Tgħodd appuntamenti kkanċellati u rriprenotati bħala valur irkuprat darbtejn.**
- **Tivvaluta slots irkuprati li ma jerġgħux jimtlew** — slot vojt b'tfakkira mibgħuta xorta huwa vojt.
- **Tiġri wara DNA żero**: l-aħħar punti tad-DNA huma pazjenti li jiffaċċjaw ostakli reali; approċċi punittivi (ħruġ wara N DNAs) jaqtgħu l-metrika billi jabbandunaw lill-pazjenti.

## Sorsi

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
