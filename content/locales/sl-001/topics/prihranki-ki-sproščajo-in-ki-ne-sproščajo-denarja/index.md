# Prihranki, ki sproščajo in ki ne sproščajo denarja

Prihranki, ki sproščajo denar, zmanjšajo dejansko porabo — proračunska postavka se skrči. Prihranki, ki denarja ne sproščajo, sprostijo čas ali zmogljivost, ki se *ponovno porabi*, namesto da bi se privarčevala. Finančni direktorji zdravstvenih sistemov ju obravnavajo kot različni vrsti in tako ju obravnavajte tudi vi.

## Zakaj je to pomembno

To je najostrejši preizkus poštenosti, ki doleti vsako digitalno poslovno utemeljitev v nacionalni zdravstveni službi. Okviri koristi NHS vsako uveljavljano korist izrecno uvrstijo med tiste, ki sproščajo denar, tiste, ki ga ne sproščajo, ali kvalitativne. Večina „prihrankov“ digitalnega zdravja — prihranjene minute klinikov na bolnika, hitrejša dokumentacija — denarja ne sprošča: so dragoceni, a primanjkljaja ne zmanjšajo. Finančni direktor zavoda z vrzeljo v financiranju lahko porabi le gotovino. Glejte tudi [trde prihranke, ki sproščajo denar](../trdi-prihranki-ki-sproščajo-denar/).

## Matematika

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

Isti fizični dogodek (prihranjena ura) pade v eno ali drugo kategorijo glede na to, kaj se zgodi potem:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Praktični primer

Programska oprema vsaki od 100 medicinskih sester prihrani 30 minut na izmeno. To je 100 × 0,5 × 5 izmen/teden × 46 tednov ≈ 11.500 ur/leto. Pri delodajalčevem strošku sestre razreda Band 5 približno 25 £/uro je mamljiv naslovni znesek 287.500 £/leto.

Poštena razdelitev:

- 20 % časa pride tja, kjer oddelki zdaj plačujejo dodatek za bančno ali agencijsko osebje za pokrivanje prekoračene dokumentacije: 2.300 ur × 35 £ agencijske postavke = **80.500 £, ki sproščajo denar** (izmene se res ne naročijo).
- 60 % se preusmeri v neposredno oskrbo bolnikov: 6.900 ur × 25 £ = **172.500 £ zmogljivosti, ki ne sprošča denarja** — resnična vrednost, poročana ločeno in nikoli imenovana „prihranki“.
- 20 % se razblini v odmore in prekinitve: **0 £**. Uveljavljati to bi bila izmišljotina.

Poslovna utemeljitev, ki predstavi 80,5 tisoč £ gotovine + 172,5 tisoč £ zmogljivosti, je verodostojna. Tisto, ki predstavi 287,5 tisoč £ „prihrankov“, zavrne prvi računovodja, ki jo prebere.

## Povezava s programskim inženirstvom

Enaka logika velja za donosnost pomočnikov za kodiranje z UI: „30 minut na razvijalca na dan“ je zmogljivost, ki denarja ne sprošča, razen če se število zaposlenih, poraba za pogodbenike ali stroški oblaka dejansko znižajo. Kategorije poročajte ločeno:

- Sproščajo denar: preklicani angažmaji pogodbenikov, ukinjene licence orodij, manjša poraba v oblaku.
- Zmogljivost: funkcije, dobavljene prej (vrednost prek [stroškov zamude](../stroški-zamude/)), skrčen zaostanek.
- Nič: prihranjene minute, ki se razdrobijo v preklapljanje konteksta.

Spremljajte tudi, *kam je sproščeni čas dejansko šel* — uresničevanje koristi ([benefits-realization.md](../uresničevanje-koristi/)) obstaja, ker uveljavljani prirastki zmogljivosti ob reviziji pogosto izpuhtijo.

## Pasti

- **Množenje minut s plačo in imenovanje tega prihranek** — kanonični greh.
- **Vrednotenje sproščenega časa po povprečnem obremenjenem strošku**, ko je mejna raba tega časa malo vredna — glejte [mejne in povprečne stroške](../mejni-in-povprečni-stroški/).
- **Štetje iste ure dvakrat**: kot gotovine (opuščena izmena) in kot zmogljivosti (dodatni obravnavani bolniki).

## Viri

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
