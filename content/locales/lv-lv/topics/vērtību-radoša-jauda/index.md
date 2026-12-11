# Vērtību radoša jauda (darbības pagrieziens)

Vērtību radoša jauda ir atbrīvotā laika "iespēju ieguvums": ko slimnīca tagad var *paveikt* ar stundām, ko atbrīvo jūsu programmatūra. Tā ir metrika, kas visvairāk svarīga operāciju direktoriem un medicīnas direktoriem, jo runā valūtā, pēc kuras viņus vada — darbība, mērķi un apgrozība.

## Kāpēc tas ir svarīgi

NHS saskaras ar milzīgiem nosūtījumu līdz ārstēšanai uzkrājumiem, un trestiem, kas neizpilda nacionālos gaidīšanas laika standartus, draud regulatora uzraudzība un iejaukšanās (skatiet [no nosūtījuma līdz ārstēšanai](../no-nosūtījuma-līdz-ārstēšanai/)). Pieņemšana darbā ir lēna un ierobežota; ēkas ir nemainīgas. Vienīgā ātrā svira ir iegūt vairāk vērtību radošas darbības no esošā personāla un telpām. Programmatūra, kas atgūst speciālistu laiku, ne tikai "ietaupa naudu" — tā *kaļ jaudu*: pieņemšanas, kas nevarēja pastāvēt, novērtējumus, ko nevarēja ieplānot, bez pieņemšanas vai būvēšanas.

## Matemātika

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

Tā ir [speciālista laika](../speciālista-laiks/) vērtēšana uz izlaides pamata, mērogota līdz pakalpojuma līnijai un izteikta darbības vienībās, kurās operāciju komanda jau plāno.

## Izstrādāts piemērs

6. algu grupas specializētās māsas vada pirmsoperācijas novērtēšanas pieņemšanas. Dokumentēšanas automatizācija katrai no 25 māsām atgūst 1 stundu dienā; katrā stundā ietilpst 2 novērtējumi.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— nepieņemot darbā nevienu māsu un neuzbūvējot nevienu telpu. (Plaši citētais modelis, ko šī tēmas sākotnējā versija pieminēja, mazākai kohortai nosauca £766 920 gadā; aritmētikas modelis ir tas pats — skaitlis mērogojas ar māsas × sesijas × tarifs.) Darbības skatījums operāciju direktoram: pirmsoperācijas novērtējums pārstāj būt operāciju sarakstu ierobežojums — pēdējā brīdī atceltās operācijas samazinās, un zāļu izmantojums aug, un tieši tur sākas *nākamā* ieguvuma rinda (skatiet [lejupējo resursu optimizāciju](../lejupējo-resursu-optimizācija/)).

## Saistība ar programmatūras inženieriju

Tā pati pārformulēšana izglābj izstrādātāju produktivitātes apgalvojumus no algu matemātikas: atbrīvots inženierijas laiks, izteikts kā *piegādāta spēja, ko organizācija citādi nevarētu atļauties* — funkcijas, migrācijas, uzticamības darbs —, novērtēts pēc tā, ko organizācija par šādu spēju maksā robežā (līgumdarbinieku likmes vai atliktas pieņemšanas ekvivalenti). Operāciju direktora skatījums iemāca arī, kā pārdot platformas darbu: izsakiet ieguvumu vienībās, pēc kurām auditoriju vada. Operāciju vadītāji domā darbībā un mērķos, nevis abstraktās stundās; inženierijas vadītāji — ceļveža vienībās un štata vietās, nevis ietaupītās minūtēs.

## Biežākās kļūdas

- **Jaudas apgalvojumi bez pieprasījuma**: 12 500 papildu novērtējuma laiki nozīmīgi tikai tad, ja ķirurģiskā plūsma tos aizpilda — pārbaudiet lejupējo ierobežojumu.
- **Tarifa vērtība bez maksāšanas mehānisma**: jauktā apmaksā papildu darbība var nedot papildu ienākumus; vērtība var būt gaidīšanas saraksta samazinājums (skatiet [ietekmi uz gaidīšanas sarakstu](../ietekme-uz-gaidīšanas-sarakstu/)).
- **Jaudas pasniegšana kā naudu** — tas ir karognesējs naudu neatbrīvojošais ieguvums; apzīmējiet to (skatiet [naudu atbrīvojošus un neatbrīvojošus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/)).

## Avoti

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
