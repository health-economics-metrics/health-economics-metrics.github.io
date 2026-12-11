# Cost marginal față de cost mediu

Costul mediu este costul total împărțit la unitățile produse. Costul marginal este costul producerii unei unități *suplimentare*. Deciziile trebuie luate pe baza costului marginal — dar costurile unitare publicate sunt aproape întotdeauna medii.

## De ce contează

Cea mai frecventă greșeală din studiile de caz de sănătate digitală este evaluarea unei resurse economisite la costul **mediu**, când economia reală este costul **marginal**. O zi-pat de spital are un cost mediu (complet absorbit) de peste 400 £, dar eliberarea unei zile-pat nu economisește 400 £ — clădirea, încălzirea și majoritatea costurilor de personal continuă. Banii eliberați efectiv pot fi de 50–150 £, cu excepția cazului în care se eliberează suficiente paturi pentru a închide un salon.

## Matematica

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Costurile fixe fac ca MC &lt; AC pentru reducerile de capacitate, iar MC poate tinde spre zero când există capacitate nefolosită. Afirmațiile despre economii trebuie să folosească:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Exemplu lucrat

Software-ul vostru reduce durata medie de spitalizare, eliberând 1.000 de zile-pat/an într-un trust.

- **Afirmația naivă**: 1.000 × 400 £ cost mediu = **400.000 £ economisite**. Greșit.
- **Afirmația marginală**: costul variabil per zi-pat (hrană, spălătorie, consumabile, o parte din flexibilitatea asistenței) ≈ 120 £. Economie = 1.000 × 120 £ = **120.000 £**, *plus* valoarea capacității eliberate dacă paturile sunt ocupate din nou cu pacienți electivi în așteptare (venit prin plata pe activitate sau reducerea listei de așteptare).
- **Afirmația de salt în trepte**: dacă trustul eliberează 7.300 de zile-pat/an (un salon de 20 de paturi), poate închide efectiv salonul: personal + operare ≈ 1,5 milioane £/an în numerar real. Acum matematica pe cost mediu este mai aproape de adevăr.

Aceeași intervenție, trei cifre care pot fi susținute, în funcție de faptul dacă schimbarea trece un prag de capacitate.

## Legătura cu ingineria software

Economia cloud este un teritoriu nativ al costului marginal:

- Costul marginal al unei rulări CI în plus pe capacitate deja rezervată este ≈ 0 £, în timp ce costul mediu per rulare (cheltuiala totală a platformei ÷ rulări) poate fi de câteva lire. Sistemele de refacturare care taxează costul mediu împing echipele să folosească prea puțin capacitatea partajată, care este de fapt gratuită la marjă.
- Invers, „am economisit 30% din calcul” eliberează numerar doar dacă instanțele sunt efectiv oprite sau rezervările reduse — versiunea software a capcanei zilei-pat. Vedeți [economiile care eliberează numerar față de cele care nu eliberează](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/).

## Capcane

- **Evaluarea capacității la cost mediu** și prezentarea ei drept numerar (clasicul).
- **Presupunerea că costul marginal este constant.** El sare în trepte la limitele de capacitate (închideri de saloane, niveluri de licență, angajamente de instanțe rezervate).
- **Folosirea costului marginal pentru deciziile de extindere, dar a celui mediu pentru restrângere** în același caz — alegeți în funcție de decizia concretă.

## Surse

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
