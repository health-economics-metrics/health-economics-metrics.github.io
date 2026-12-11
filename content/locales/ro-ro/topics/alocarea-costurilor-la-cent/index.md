# Alocarea costurilor la cent

Împărțirea unei sume totale de bani — o subvenție comună, o factură de infrastructură, o cifră de impact bugetar — între mai mulți destinatari prin aritmetică procentuală naivă produce în mod curent părți care nu însumează totalul inițial. Alocarea la cent este remediul: o metodă întreagă/zecimală, care lucrează în unități monetare minore (cenți) și garantează că părțile însumează *exact* întregul, oricât de inegal s-ar împărți. Orice inginer software care trebuie să reconcilieze la cent un total împărțit — salarizare, plată de granturi, refacturare de servicii partajate — are nevoie de acest tipar, nu de procente în virgulă mobilă.

## De ce contează

Acesta este un tipar numit și fundamental în ingineria software de întreprindere: *Patterns of Enterprise Application Architecture* de Martin Fowler (2002) documentează `Money` și `Allocate` tocmai pentru că „împarte 100 $ în trei” este o problemă pe care codul naiv o greșește constant, și o greșește în tăcere — eroarea apare doar când cineva reconciliază registrele și găsește părțile cu un cent mai puțin (sau mai mult) față de total. În economia sănătății și finanțele NHS aceasta nu este academică: totalurile de impact bugetar se împart pe locații, ani sau direcții; costurile partajate de infrastructură și licențe se repartizează pe departamente după efective sau pondere de activitate. Fiecare astfel de împărțire trebuie să se reconcilieze exact, pentru că un director financiar căruia i se dau părți ce nu însumează totalul încetează să se mai încreadă în întregul model.

## Matematica

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Metoda exactă nu rotunjește niciodată o parte izolat — rotunjește *întreaga alocare* ca o singură operație, ceea ce face invariantul sumei să țină.

## Exemplu lucrat

Împărțiți 100,00 $ în trei părți egale (`shares = [1, 1, 1]`).

Metoda naivă: 100,00 $ ÷ 3 = 33,333… $, rotunjit independent la cel mai apropiat cent, dă 33,33 $ fiecărui destinatar. Însumat: 33,33 $ × 3 = 99,99 $ — un cent a dispărut, iar nicio linie în parte nu este destul de „greșită” ca să fie observată la inspecție.

Metoda exactă: `base` = 33,33 $ pentru toți trei (9.999 de unități minore în total din `floor(10,000 / 3) = 3,333` cenți fiecare), rămânând un rest de 1 cent (10.000 − 9.999). Acel singur cent rămas merge la destinatarul cu cel mai mare rest fracționar din împărțire — destinatarul concret este un detaliu intern de departajare, nu ceva pe care un apelant să se bazeze. Doi destinatari ajung cu 33,33 $ și unul cu 33,34 $, iar cele trei părți însumează exact 100,00 $.

Aceasta este exact aritmetica de care are nevoie o [analiză a impactului bugetar](../analiza-impactului-bugetar/) ori de câte ori o cifră totală trebuie împărțită pe locații, cohorte sau ani financiari și reconciliată cu totalul publicat — vedeți [agregarea de costuri sigură pentru valute](../agregarea-de-costuri-sigură-pentru-valute/) pentru problema complementară a însumării multor astfel de linii fără derivă.

## Legătura cu ingineria software

Acesta este literalmente „tiparul Money” din arhitectura software de întreprindere — un tipar fundamental și numit pentru exact această clasă de erori, nu un truc de o singură folosință. Eșecuri reale de reconciliere financiară au ajuns în producție din exact această clasă de erori: împărțiri procentuale calculate în `f64`, rotunjite per destinatar și neverificate niciodată față de totalul inițial. Se leagă direct de modulul [costului total de proprietate](../costul-total-de-proprietate/) din acest depozit, care însumează în prezent costuri obișnuite în virgulă mobilă pe ani și opțiuni — aceeași disciplină de exactitate se aplică ori de câte ori un total TCO sau de impact bugetar trebuie repartizat, nu doar însumat.

## Capcane

- **Procent-apoi-rotunjire în loc de cel-mai-mare-rest**: alocarea cu procente în virgulă mobilă și rotunjirea independentă a fiecărui destinatar, ceea ce compune eroarea de rotunjire și rareori însumează totalul, mai ales la mulți destinatari.
- **Ignorarea exponenților de unitate minoră ai monedei**: presupunerea că fiecare monedă are 2 zecimale — yenul japonez are 0, unele monede au 3 —; o împărțire procentuală făcută manual codifică de obicei fix 2 și eșuează în tăcere pentru alte monede; o rutină de alocare exactă citește exponentul din moneda însăși (ISO 4217).
- **Realocarea unui rest deja alocat**: rularea din nou a rutinei de alocare peste ce a rămas dintr-o alocare anterioară, fără verificări de idempotență, ceea ce poate credita dublu același cent aceluiași destinatar.

## Surse

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
