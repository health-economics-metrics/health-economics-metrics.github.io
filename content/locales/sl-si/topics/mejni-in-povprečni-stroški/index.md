# Mejni in povprečni stroški

Povprečni stroški so skupni stroški, deljeni s številom proizvedenih enot. Mejni stroški so stroški ene *dodatne* enote. Odločitve bi morale temeljiti na mejnih stroških — objavljeni stroški na enoto pa so skoraj vedno povprečja.

## Zakaj je to pomembno

Najpogostejša napaka v poslovnih utemeljitvah digitalnega zdravja je, da se prihranjeni vir vrednoti po **povprečnih** stroških, čeprav je resnični prihranek **mejni** strošek. Bolniški dan v bolnišnici ima povprečni (v celoti obremenjeni) strošek 400 £ in več, vendar sprostitev enega bolniškega dne ne prihrani 400 £ — stavba, ogrevanje in večina stroškov osebja tečejo naprej. Dejansko sproščena gotovina je lahko 50–150 £, razen če sprostite dovolj postelj, da zaprete oddelek.

## Matematika

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Zaradi fiksnih stroškov velja pri zmanjševanju zmogljivosti MC &lt; AC, MC pa se lahko ob prosti zmogljivosti približa nič. Trditve o prihrankih naj uporabljajo:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Praktični primer

Vaša programska oprema skrajša povprečno ležalno dobo in v zavodu sprosti 1.000 bolniških dni/leto.

- **Naivna trditev**: 1.000 × 400 £ povprečnih stroškov = **prihranjenih 400.000 £**. Napačno.
- **Mejna trditev**: variabilni strošek na bolniški dan (hrana, perilo, potrošni material, nekaj prožne zdravstvene nege) ≈ 120 £. Prihranek = 1.000 × 120 £ = **120.000 £**, *poleg tega* pa vrednost sproščene zmogljivosti, če se postelje napolnijo s čakajočimi elektivnimi bolniki (prihodek pri plačilu po storitvah ali krajša čakalna vrsta).
- **Trditev s skokom**: če zavod sprosti 7.300 bolniških dni/leto (oddelek z 20 posteljami), lahko oddelek dejansko zapre: osebje + obratovanje ≈ 1,5 milijona £/leto prave gotovine. Zdaj je račun s povprečnimi stroški bliže resnici.

Ista intervencija, tri zagovorljive številke, odvisno od tega, ali sprememba prestopi stopnico zmogljivosti.

## Povezava s programskim inženirstvom

Ekonomika oblaka je domač teren mejnih stroškov:

- Mejni strošek še enega zagona CI na že rezervirani zmogljivosti je ≈ 0 £, povprečni strošek na zagon (skupna poraba platforme ÷ zagoni) pa je lahko več funtov. Sistemi notranjega zaračunavanja po povprečnih stroških ekipe silijo, da premalo uporabljajo skupno zmogljivost, ki je na robu dejansko zastonj.
- Obratno pa „prihranili smo 30 % računske moči“ sprosti gotovino le, če se instance res ugasnejo ali rezervacije zmanjšajo — programska različica pasti z bolniškimi dnevi. Glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).

## Pasti

- **Vrednotenje zmogljivosti po povprečnih stroških** in njeno prikazovanje kot gotovine (klasika).
- **Predpostavka, da so mejni stroški stalni.** Na mejah zmogljivosti skočijo (zaprtje oddelka, licenčni razredi, zaveze za rezervirane instance).
- **Uporaba mejnih stroškov pri širitvah in povprečnih pri krčenju** v isti utemeljitvi — izberite glede na dejansko odločitev.

## Viri

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
