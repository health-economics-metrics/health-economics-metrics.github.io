# Naudu atbrīvojoši un naudu neatbrīvojoši ietaupījumi

Naudu atbrīvojoši ietaupījumi samazina faktiskos izdevumus — budžeta rinda kļūst mazāka. Naudu neatbrīvojoši ietaupījumi atbrīvo laiku vai jaudu, ko *izmanto no jauna*, nevis ieliek bankā. Veselības sistēmas finanšu direktori tos uztver kā dažādas sugas, un tā vajadzētu arī jums.

## Kāpēc tas ir svarīgi

Šī ir asākā godīguma pārbaude, ko piemēro jebkuram digitālam biznesa pamatojumam nacionālā veselības dienestā. NHS ieguvumu ietvari katru apgalvoto ieguvumu nepārprotami iedala naudu atbrīvojošā, naudu neatbrīvojošā vai kvalitatīvā. Lielākā daļa digitālās veselības "ietaupījumu" — klīnicista minūtes uz pacientu, ātrāka dokumentēšana — naudu neatbrīvo: vērtīgi, bet deficītu nesamazina. Tresta finanšu direktors ar finansējuma iztrūkumu var tērēt tikai naudu. Skatiet arī [stingri naudu atbrīvojošus ietaupījumus](../stingri-naudu-atbrīvojoši-ietaupījumi/).

## Matemātika

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

Viens un tas pats fizisks notikums (ietaupīta stunda) nonāk vienā vai otrā kategorijā atkarībā no tā, kas notiek pēc tam:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Izstrādāts piemērs

Programmatūra katrai no 100 māsām ietaupa 30 minūtes maiņā. Tas ir 100 × 0,5 × 5 maiņas nedēļā × 46 nedēļas ≈ 11 500 stundas gadā. Pie 5. algu grupas darba devēja izmaksām aptuveni £25 stundā vilinošais virsraksts ir £287 500 gadā.

Godīgais sadalījums:

- 20% laika nonāk tur, kur nodaļas pašlaik maksā banku vai aģentūru piemaksu, lai segtu dokumentēšanas pārtēriņu: 2 300 stundas × £35 aģentūras likme = **£80 500 naudu atbrīvojoši** (maiņas patiešām netiek rezervētas).
- 60% pārvirza tiešai pacientu aprūpei: 6 900 stundas × £25 = **£172 500 naudu neatbrīvojošas jaudas** — reāla vērtība, ziņota atsevišķi, nekad nesaukta par "ietaupījumu".
- 20% izkūst pārtraukumos un traucējumos: **£0**. To apgalvot būtu fikcija.

Biznesa pamatojums, kas uzrāda £80,5 tūkst. naudas un £172,5 tūkst. jaudas, ir ticams. Tādu, kas uzrāda £287,5 tūkst. "ietaupījumu", noraida pirmais grāmatvedis, kas to izlasa.

## Saistība ar programmatūras inženieriju

Tāda pati loģika valda MI kodēšanas asistenta ROI: "30 minūtes izstrādātājam dienā" ir naudu neatbrīvojoša jauda, ja vien štata vietu skaits, līgumdarbinieku izdevumi vai mākoņa izmaksas faktiski nesamazinās. Kategorijas ziņojiet atsevišķi:

- Naudu atbrīvojoši: atcelti līgumdarbinieku angažējumi, izslēgtas rīku licences, samazināti mākoņa izdevumi.
- Jauda: ātrāk piegādātas funkcijas (vērtība caur [kavējuma izmaksām](../kavējuma-izmaksas/)), nodedzināts uzkrājums.
- Nekas: ietaupītas minūtes, kas sašķīst kontekstu pārslēgšanā.

Sekojiet arī tam, *kur atbrīvotais laiks faktiski aizgāja* — ieguvumu realizācija ([benefits-realization.md](../ieguvumu-realizācija/)) pastāv tāpēc, ka apgalvotie jaudas ieguvumi revīzijā bieži iztvaiko.

## Biežākās kļūdas

- **Minūšu reizināšana ar algu un saukšana par ietaupījumu** — kanoniskais grēks.
- **Atbrīvotā laika vērtēšana par vidējām pilnajām izmaksām**, kad šī laika robežizmantojums ir mazvērtīgs — skatiet [robežizmaksas un vidējās izmaksas](../robežizmaksas-un-vidējās-izmaksas/).
- **Vienas stundas skaitīšana divreiz**: kā naudu (novērsta maiņa) un kā jaudu (vairāk apskatītu pacientu).

## Avoti

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
