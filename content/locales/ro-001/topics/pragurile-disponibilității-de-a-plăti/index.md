# Pragurile disponibilității de a plăti

Un prag al disponibilității de a plăti (WTP) este suma maximă pe care un decident o va plăti pe unitate de câștig de sănătate — linia care transformă un [ICER](../raportul-incremental-cost-eficacitate/) într-o decizie de adoptare/respingere.

## De ce contează

Pragul este locul în care economia sănătății încetează să fie măsurare și devine politică. Fiecare sistem național are unul, explicit sau implicit, iar cunoașterea cifrei locale vă spune exact cum să evaluați o afirmație de valoare pentru sănătate:

| Organism | Prag (conform cercetării, 2024–2025) |
|---|---|
| NICE (Anglia) | 20.000–30.000 £ per QALY; prag de decizie empiric mediu ≈ 24.400 £ (2022–24); modificatorii de severitate ridică plafonul efectiv la ~36–51 mii £; tehnologiile ultraspecializate până la peste 100 mii £ |
| ICER (SUA, neguvernamental) | repere de preț 100.000–150.000 $ per QALY/evLYG; raportează intervalul 50–200 mii $ |
| Canada (CADTH / CDA-AMC) | prag de lucru ≈ 50.000 CAD$ per QALY |
| WHO-CHOICE (istoric, global) | 1–3× PIB pe cap de locuitor per DALY evitat (descurajat acum ca prea grosier) |
| Partea empirică a ofertei în UK (Claxton et al.) | ≈ 13.000 £ per QALY efectiv înlocuit la marja NHS |

## Matematica

Pragul λ intră în fiecare regulă de decizie:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Două teorii despre ce *este* λ:

- **Partea cererii**: cât este dispusă societatea să plătească pentru sănătate (o judecată de valoare).
- **Partea ofertei**: sănătatea pe care bugetul o produce în prezent la marjă (o mărime empirică — circa 13 mii £/QALY la Claxton). Dacă λ folosit în decizii depășește rata de pe partea ofertei, aprobarea de tehnologii noi înlocuiește mai multă sănătate decât adaugă.

## Exemplu lucrat

Terapeutica voastră digitală oferă 0,05 QALY per pacient tratat, la un cost net (preț minus compensări) de 800 £.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- Anglia: sub 20 mii £ → finanțabil. Prețul maxim justificabil: la λ = 20.000 £, price_max = 0,05 × 20.000 + compensări = 1.000 £ + compensări.
- Încadrarea comercială din SUA la 150 mii $/QALY: prețul bazat pe valoare este mult mai mare.
- Un prag de țară bazat pe PIB pe cap de locuitor de 4.000 $: același produs trebuie să coste sub ~200 $ net.

Același produs, trei piețe, trei prețuri — pragul *este* modelul de preț. Acesta este preț bazat pe valoare, rulat invers pornind de la λ.

## Legătura cu ingineria software

Orice organizație de inginerie are un λ implicit: ștacheta de la care finanțează instrumente pe oră de inginer economisită. Explicitarea lui — „finanțăm orice sub 40 £ per oră credibilă de inginer economisită” — permite compararea în clasament a investițiilor de platformă, exact cum clasamentele de cost-per-QALY ierarhizează cheltuielile de sănătate. Lecția de pe partea ofertei se transferă și ea: adevăratul vostru λ intern este ceea ce produce la marjă backlogul vostru *actual*, nu cât spune conducerea că valorează timpul.

## Capcane

- **Cumpărarea pragului** între jurisdicții sau citarea plafonului HST pentru un produs obișnuit.
- **Tratarea λ ca preț minim**: trecerea pragului este necesară, nu suficientă — [impactul bugetar](../analiza-impactului-bugetar/) poate scufunda un produs accesibil pe unitate.
- **Ignorarea faptului că pragurile se mișcă**: modificatorii de severitate NICE (2022) și revizuirile periodice schimbă λ efectiv; datați-vă afirmațiile.
- **Compararea unui ICER cu un prag în altă monedă fără conversie prealabilă**: vedeți [comparația ICER între monede](../comparația-icer-între-monede/) — metoda de conversie (paritatea puterii de cumpărare față de cursul de piață) are consecințe metodologice, nu este un detaliu de rotunjire.
- **Confundarea evaluării bazate pe λ cu tradiția VSL/VPF de pe piața muncii**: provin din tradiții teoretice diferite (metodologie constrânsă de bugetul de sănătate față de preferința revelată din compromisul salariu-risc) și nu pot fi întotdeauna reconciliate — pentru abordarea alternativă prin preferință revelată la evaluarea vieții, vedeți [valoarea unei vieți statistice](../valoarea-unei-vieți-statistice/).

## Surse

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
