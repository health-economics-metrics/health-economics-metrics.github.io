# Hraničné a priemerné náklady

Priemerné náklady sú celkové náklady delené vyrobenými jednotkami. Hraničné náklady sú náklady na výrobu jednej *dodatočnej* jednotky. Rozhodovať by sa malo podľa hraničných nákladov — no zverejňované jednotkové náklady sú takmer vždy priemery.

## Prečo na tom záleží

Najčastejšou chybou obchodných prípadov digitálneho zdravotníctva je ocenenie ušetreného zdroja **priemernými** nákladmi, keď skutočná úspora sú náklady **hraničné**. Lôžkodeň v nemocnici má priemerné (plne absorbované) náklady vyše 400 £, ale uvoľnenie jedného lôžkodňa neušetrí 400 £ — budova, kúrenie a väčšina personálnych nákladov pokračujú ďalej. Skutočne uvoľnená hotovosť môže byť 50–150 £, ak sa neuvoľní toľko lôžok, že sa zatvorí celé oddelenie.

## Matematika

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Pre fixné náklady je pri znižovaní kapacity MC &lt; AC a pri voľnej kapacite sa MC môže blížiť k nule. Tvrdenia o úsporách by mali používať:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Riešený príklad

Váš softvér skráti priemernú dĺžku pobytu a v truste uvoľní 1 000 lôžkodní/rok.

- **Naivné tvrdenie**: 1 000 × 400 £ priemerných nákladov = **ušetrených 400 000 £**. Nesprávne.
- **Hraničné tvrdenie**: variabilné náklady na lôžkodeň (strava, pranie, spotrebný materiál, časť flexibilného ošetrovania) ≈ 120 £. Úspora = 1 000 × 120 £ = **120 000 £**, *plus* hodnota uvoľnenej kapacity, ak sa lôžka opäť obsadia čakajúcimi plánovanými pacientmi (príjem z platby za výkony alebo skrátenie čakacej listiny).
- **Skokové tvrdenie**: ak trust uvoľní 7 300 lôžkodní/rok (20-lôžkové oddelenie), môže oddelenie naozaj zatvoriť: personál + prevádzka ≈ 1,5 milióna £/rok skutočnej hotovosti. Vtedy je matematika priemerných nákladov bližšie k pravde.

Tá istá intervencia, tri obhájiteľné čísla — podľa toho, či zmena prekročí kapacitný skok.

## Súvislosť so softvérovým inžinierstvom

Cloudová ekonomika je rodné územie hraničných nákladov:

- Hraničné náklady ďalšieho behu CI na už rezervovanej kapacite sú ≈ 0 £, hoci priemerné náklady na beh (celkové výdavky na platformu ÷ počet behov) môžu byť v librách. Systémy preúčtovania, ktoré fakturujú priemerné náklady, nútia tímy málo využívať zdieľanú kapacitu, ktorá je na okraji v skutočnosti zadarmo.
- Naopak „ušetrili sme 30 % výpočtového výkonu“ uvoľní hotovosť len vtedy, keď sa inštancie naozaj vypnú alebo rezervácie znížia — softvérová verzia pasce lôžkodňa. Pozri [úspory uvoľňujúce a neuvoľňujúce hotovosť](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).

## Úskalia

- **Oceňovanie kapacity priemernými nákladmi** a jej prezentovanie ako hotovosti (klasika).
- **Predpoklad, že hraničné náklady sú konštantné.** Skáču na hraniciach kapacity (zatvorenie oddelenia, licenčné pásma, záväzky rezervovaných inštancií).
- **Použitie hraničných nákladov pri rozširovaní, ale priemerných pri zužovaní** v tom istom prípade — vyberajte podľa skutočného rozhodnutia.

## Zdroje

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
