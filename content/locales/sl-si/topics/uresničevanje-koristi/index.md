# Uresničevanje koristi

Upravljanje uresničevanja koristi (BRM) je disciplina prepoznavanja, določanja izhodišč, spremljanja in *dokazovanja*, da so se koristi, obljubljene v poslovni utemeljitvi, po dobavi res uresničile. Pri britanskih javnih naložbah živi znotraj **modela petih utemeljitev** Zelene knjige ministrstva za finance; v medicini je njen sorodnik spremljanje po dajanju na trg.

## Zakaj je to pomembno

Poslovne utemeljitve so obljube; uresničevanje koristi je revizija. Vrednotenja velikih digitalnih programov NHS so večkrat ugotovila, da se napovedane koristi niso nikoli uresničile — in ko koristi niso sproščale denarja, za finančni izid zavoda niso storile ničesar. Odgovor Zelene knjige: vsak predlog porabe mora prestati **pet utemeljitev** (strateško, ekonomsko, komercialno, finančno, upravljavsko), uresničevanje koristi pa je v upravljavski utemeljitvi načrtovano *pred odobritvijo* — z imenovanimi lastniki, zajetimi izhodišči in določenimi datumi merjenja. Brez tega ostane „programska oprema je prihranila 30 minut na sestro“ za vedno dobaviteljeva izmišljotina.

## Matematika

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Praktični primer

Poslovna utemeljitev elektronskega urnika je na leto obljubila: 450 tisoč £ manjšo porabo za agencije (gotovina), 8.000 ur vodij oddelkov (zmogljivost), boljšo skladnost zapolnjenosti izmen (kvalitativno). Dvanajst mesecev po zagonu:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

64-odstotna uresničitev ni neuspeh — je *znanje*. Neizmerjene utemeljitve vedno trdijo, da so dosegle 100 %.

## Povezava s programskim inženirstvom

Inženirske organizacije naložbe v platforme odobravajo na podlagi napovedanih koristi in jih skoraj nikoli ne revidirajo — natanko patologija, ki jo BRM odpravlja. Lahka prenesena različica: vsak predlog nad pragom imenuje lastnike koristi, izhodiščne metrike in datum pregleda po 6 mesecih; stopnje uresničitve se vrnejo v to, koliko organizacija diskontira naslednjo napoved te ekipe (ali dobavitelja). To je tudi odgovor na skepso do orodij UI: [ugotovitev MIT, da ~95 % pilotov generativne UI ni pokazalo merljivega donosa v izkazu poslovnega izida](../donosnost-naložbe-v-ui/), je rezultat uresničevanja koristi — piloti, ki so donos *prinesli*, so imeli sledljive postavke koristi z lastniki. Napovej → izmeri → umeri znova je ista zanka kot piloti, ovrednoteni z [EVPI](../pričakovana-vrednost-popolne-informacije/), le v merilu portfelja.

## Pasti

- **Brez izhodišča pred zagonom** — usodna, nepopravljiva opustitev.
- **Koristi sirote**: brez imenovanega lastnika podatkov nihče ne zbira in vsak pregled pravi „v glavnem na pravi poti“.
- **Dvojno štete koristi med programi**, ki uveljavljajo isto sproščeno zmogljivost — vodite register koristi za celoten portfelj.
- **Gledališče uresničevanja**: merjenje lahkih kvalitativnih zmag, medtem ko gotovinske postavke tiho ostanejo nepregledane.

## Viri

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
