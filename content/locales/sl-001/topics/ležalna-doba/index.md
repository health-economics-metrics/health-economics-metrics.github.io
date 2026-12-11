# Ležalna doba (LOS)

Ležalna doba je število dni od sprejema v bolnišnico do odpusta — osrednja metrika učinkovitosti toka v bolnišnični oskrbi. Povprečja akutne oskrbe v Združenem kraljestvu so okoli 4–5 dni; vsak odvečni dan porabi redko posteljo in bolnika izpostavi tveganjem, pridobljenim v bolnišnici.

## Zakaj je to pomembno

LOS poganja skoraj vse v ekonomiki akutnih bolnišnic: posteljno zmogljivost, elektivno prepustnost, urgentni tok, kadrovanje. Zmanjšanje povprečne LOS že za delčke dneva v velikem merilu sprosti ogromno zmogljivost (glejte [prihranjene bolniške dni](../prihranjeni-bolniški-dnevi/)). LOS je tudi znak kakovosti v obe smeri — predolga kaže na napake procesa (zapoznela diagnostika, odpustna dokumentacija, čakanje na socialno oskrbo); prekratka lahko pomeni prezgodnji odpust, ki se pozneje pokaže kot [ponovni sprejemi](../stopnja-ponovnih-sprejemov/).

## Matematika

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Littlov zakon povezuje spremenljivke toka: `beds occupied = admission rate × average LOS` — isti zakon, ki vlada vrstam v programski opremi (glejte [metrike toka](../metrike-toka/)).

## Praktični primer

Zavod sprejme 40 nujnih internističnih bolnikov/dan s povprečno LOS 6,0 dneva: stalno zasedenih 240 postelj (40 × 6). Programska oprema za usklajevanje odpustov (sledenje nalogam, avtomatizacija zdravil za domov, naročanje prevoza) skrajša neklinični rep bivanj v povprečju za 0,4 dneva.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

5.840 bolniških dni ovrednotite po mehanizmu (ponovno polnjenje, zaprtje ali rezerva) po [prihranjenih bolniških dneh](../prihranjeni-bolniški-dnevi/). Opazite, kaj se je premaknilo: ne medicina, temveč *čakanje* — bolnik je bil medicinsko sposoben za odpust; sistem je še urejal papirje. To je problem čakalnih vrst, programska oprema pa je pri njih dobra.

## Povezava s programskim inženirstvom

LOS je bolnišnični čas cikla in priročnik izboljšav je enak delu s tokom dobave: instrumentirajte faze (sprejem → zdravljenje → medicinsko sposoben → dejansko odpuščen), poiščite, kje se čas nabira (pri predajah), in odstranite čakalna stanja namesto dodajanja zmogljivosti. Skupina „medicinsko sposobnih za odpust, ki še zasedajo posteljo“ je bolnišnična različica potrjenega, a nezdruženega PR. Neposredne programske priložnosti: orkestracija odpustnih nalog, hitrejša diagnostika, e-predpisovanje odpustnih zdravil, vključitev napotitev v socialno oskrbo.

## Pasti

- **Poročanje le povprečja** — prevladujejo osamelci; padajoče povprečje lahko skriva rastoč rep dolgih bivanj.
- **Brez prilagoditve za mešanico primerov** v trditvah prej/potem: pragovi za sprejem se spreminjajo sezonsko in dolgoročno.
- **Skrajšanje LOS, ki se vrne kot ponovni sprejem** — trditve o LOS vedno združite s podatki o ponovnih sprejemih v 30 dneh.

## Viri

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
