# Oras ng Practitioner

Ang oras ng practitioner ang pinakakakaunting rekurso sa karamihan ng sistemang pangkalusugan. Ang pagsukat sa halaga ng pagtitipid ng ilang minuto bawat araw ng klinisyan ay nangangailangan ng paglipat mula sa payak na matematika ng sahod tungo sa **opportunity cost at kapasidad ng sistema**: sa pambansang serbisyong pangkalusugan, matigas na bottleneck sa operasyon ang oras ng practitioner, hindi linya ng gastos na lumuluwag.

## Bakit ito mahalaga

Hindi ka mabilis makagagawa ng dagdag na GP, consultant, o espesyalistang nars — 5–15 taon ang pagsasanay, at talamak ang bakante. Kaya ang isang oras na natipid ay hindi "naiwasang sahod" (binabayaran pa rin ang practitioner); ito ay *nalibreng kapasidad ng bottleneck*, at ang halaga ng kapasidad na iyon ay ang nililikha ng bottleneck. Kaya ang "nakatitipid ng 10 minuto bawat konsultasyon" ang kapwa pinakakaraniwan at pinakamaling pinepresyuhang linya sa digital health.

## Ang matematika

Tatlong antas ng pagpapahalaga, mula sa di-gaanong tapat tungo sa tapat:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Bawas sa pagkakapira-piraso: mahinang muling nagagamit ang oras na natipid sa mumunting piraso na mas maliit sa magagamit na yunit (hal., 3 minutong nakakalat sa klinika); maglapat ng isinasaad na salik ng paggamit.

## Halimbawang kinuwenta

Nakatitipid ang ambient scribing sa isang GP ng 2 minuto bawat konsultasyon, 30 konsultasyon/araw: 60 minuto/araw, o **220 oras/taon bawat GP** sa 220 araw ng trabaho.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

Sa pederasyong may 50 GP, ang kapasidad batay sa output ay ~£2.3M/taon — basta tunay ang minuto (sinukat, hindi sinabi lang ng vendor), buo (buong konsultasyon, hindi piraso), at muling naitalaga (tingnan ang [naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/)).

## Kaugnayan sa software engineering

Ganoon din ang oras ng senior na inhinyero: bottleneck itong dinadaanan ng disenyo, review, at insidente, kaya pahalagahan sa hinaharangan ng bottleneck, hindi sa suweldo. Parehong tatlong-antas na pagpapahalaga ang lumalapat sa anumang pahayag na "nakatitipid ang AI ng X minuto bawat developer" — pinabubango ng matematika ng sahod ang maliliit na bilang; ang tapat na tanong ay kung nabubuo ang minuto sa magagamit na bloke at kung ano ang talagang nalilikha ng nalibreng kapasidad. Tingnan ang [pag-optimize ng rekurso sa ibaba ng daloy](../pag-optimize-ng-rekurso-sa-ibaba-ng-daloy/) para sa multiplier kapag ang natipid na oras ay sa taong hinihintay ng lahat.

## Mga patibong

- **Minuto × suweldo = tipid** — ang kanonikal na pagpapalobo; kapasidad ito, at sa isinasaad na paggamit lang.
- **Pagbalewala sa problema ng yunit**: hindi isang libreng oras ang 12 × 5-minutong tipid.
- **Pagpapahalagang pantay sa lahat ng papel**: maraming beses na mas mahalaga ang oras ng bottleneck sa daanan kaysa oras ng papel na walang hinaharangan.

## Mga sanggunian

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
