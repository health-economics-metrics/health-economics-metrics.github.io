# Agregarea de costuri sigură pentru valute

Însumarea multor linii de bani — facturi lunare, costuri pe locație, cifre multianuale de impact bugetar — cu numere obișnuite în virgulă mobilă binară (`f64`) acumulează mici erori de reprezentare, deoarece majoritatea fracțiilor zecimale (1.234,56 $, de exemplu) nu pot fi reprezentate exact în virgulă mobilă binară. Fiecare eroare în parte este minusculă, dar un model mare care însumează sute sau mii de linii pe mai mulți ani poate deriva cu fracțiuni de cent — iar deriva depinde de *ordinea* adunărilor, ceea ce o face nereproductibilă. O agregare valutară făcută în aritmetică zecimală exactă (sau întreagă în unități minore) însumează exact, potrivindu-se cu modul în care sistemele contabile și registrele în partidă dublă trebuie să se reconcilieze la cent.

## De ce contează

Aceasta este o clasă fundamentală și bine documentată de erori software: lucrarea lui Goldberg din 1991 din ACM Computing Surveys „What Every Computer Scientist Should Know About Floating-Point Arithmetic” este referința standard pentru motivul exact pentru care virgula mobilă binară nu poate reprezenta exact majoritatea valorilor monetare zecimale și pentru care însumarea multora compune eroarea. Modelele de economie a sănătății și finanțe NHS însumează în mod curent mulți ani și multe categorii de cost — [costul total de proprietate](../costul-total-de-proprietate/) și [analiza impactului bugetar](../analiza-impactului-bugetar/) agregă ambele un număr mare de linii de cost `f64` pe orizonturi multianuale. Când un model trebuie reconciliat la cent — un audit care recalculează totalul manual trebuie să obțină cifra *identică* —, aritmetica însăși trebuie să fie zecimală exactă, nu în virgulă mobilă.

## Matematica

```
Naive rollup:              total = Σ f64(line_item_i)         — order-dependent drift
Currency-safe rollup:      total = Σ Decimal(line_item_i)      — exact, reproducible

Applying a percentage adjustment (e.g. a contingency buffer):
  adjusted = total × multiplier                — exact Decimal result, may carry
                                                  more decimal places than the
                                                  currency's minor-unit exponent
  rounded  = round(adjusted, currency_exponent, rounding_rule)  — the rounding rule
                                                  (half-up vs half-even/banker's
                                                  rounding) must be stated explicitly
```

Observați disciplina în doi pași: înmulțirea unei sume `Decimal` exacte cu un multiplicator poate produce mai multe zecimale decât folosește efectiv moneda (trei zecimale dintr-o sumă cu două zecimale înmulțită cu un multiplicator cu două zecimale, de exemplu) — acea precizie intermediară *nu* este rotunjită automat; doar un pas explicit de rotunjire, cu o regulă declarată, o readuce la exponentul real de unitate minoră al monedei.

## Exemplu lucrat

Douăsprezece facturi lunare identice de 1.234,56 $ fiecare, însumate în aritmetică zecimală exactă: 1.234,56 $ × 12 = **14.814,72 $**, exact. Contrastați cu însumarea literalului `f64` `1234.56` de douăsprezece ori în dublă precizie IEEE-754, care poate deriva cu fracțiuni de cent în funcție de ordinea însumării — o clasă de erori reală și documentată, nu o problemă pentru un model construit pe aritmetică `Money` zecimală exactă.

Aplicați acum un tampon standard de contingență de 5% la impactul bugetar (un multiplicator de 1,05×) acelui total de 14.814,72 $: 14.814,72 $ × 1,05 = 15.555,456 $ — trei zecimale, pentru că înmulțirea este exactă și nu este rotunjită automat la cele două zecimale ale monedei. Rotunjirea explicită la 2 zecimale prin rotunjire bancară (la par) dă exact **15.555,46 $**.

## Legătura cu ingineria software

Aceasta este lecția directă și fundamentală din spatele „software-ul financiar folosește `Decimal`, nu `float`” — se leagă explicit de modulele [costului total de proprietate](../costul-total-de-proprietate/) și [analizei impactului bugetar](../analiza-impactului-bugetar/) din acest depozit, ambele însumând în prezent costuri obișnuite în virgulă mobilă; argumentul de corectitudine nu cere migrarea imediată a acelor modele, dar precizează exact *când* un sistem trebuie reconciliat la cent și deci nu trebuie să folosească virgula mobilă binară pentru aritmetica banilor. Vedeți și [alocarea costurilor la cent](../alocarea-costurilor-la-cent/) pentru problema complementară a împărțirii (nu a însumării) totalurilor fără a pierde cenți.

## Capcane

- **Conversia la `float` în mijlocul lanțului**: scoaterea unei valori monetare într-un număr în virgulă mobilă la jumătatea unui calcul (unele biblioteci `Money` numesc chiar această metodă de conversie ceva de genul „lossy” ca avertisment explicit) renunță în tăcere la garanția de exactitate pentru fiecare calcul din aval.
- **„Decimal este prea lent ca să merite”**: respingerea aritmeticii zecimale exacte ca supraîncărcare inutilă când corectitudinea și auditabilitatea — nu debitul brut — contează pentru raportarea financiară.
- **Aplicarea unui procent de contingență fără a declara regula de rotunjire**: rotunjirea în sus la jumătate față de la par (bancară) poate schimba ultimul cent; convenția de rotunjire trebuie să fie ea însăși o alegere declarată și auditabilă — vedeți [analiza cost-beneficiu](../analiza-cost-beneficiu/) pentru ghidul Green Book al Trezoreriei privind ajustările de contingență și bias de optimism, exact genul de cifră la care se aplică acest pas de rotunjire.

## Surse

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` pattern.
- Goldberg D. "What Every Computer Scientist Should Know About Floating-Point Arithmetic." ACM Computing Surveys, 1991.
- HM Treasury, The Green Book — optimism-bias and contingency guidance for budget-impact modelling. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
