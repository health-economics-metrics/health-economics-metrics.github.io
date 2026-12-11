# Raportul incremental cost-eficacitate (ICER)

ICER este costul suplimentar pe unitate suplimentară de efect asupra sănătății atunci când alegeți o opțiune în locul următoarei celei mai bune alternative. Este numărul de titlu al evaluării tehnologiilor medicale. (Când unitatea de efect este QALY, se numește și raport incremental cost-utilitate, ICUR.)

## De ce contează

Sistemele de sănătate nu evaluează niciodată o tehnologie izolat — întotdeauna *incremental*, față de ceea ce s-ar face altfel. NICE compară ICER-ul unei tehnologii cu pragul său de **20.000–30.000 £ per QALY**; institutul american ICER raportează între 50.000 și 200.000 $/QALY; Canada lucrează cu aproximativ 50.000 CAD$/QALY. Dacă produsul vostru „merită” pentru un serviciu național de sănătate este, formal, dacă ICER-ul său trece de pragul local. Vedeți [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/).

## Matematica

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Reguli de interpretare:

- ΔC &lt; 0, ΔE > 0: noua opțiune **domină** — mai ieftină și mai bună; nu este nevoie de raport.
- ΔC > 0, ΔE > 0: calculați ICER, comparați cu pragul λ; adoptați dacă ICER &lt; λ.
- ΔC > 0, ΔE &lt; 0: noua opțiune este dominată — respingeți.
- Raporturile se comportă prost în apropiere de ΔE = 0 — preferați [beneficiul monetar net](../beneficiul-monetar-net/) pentru ierarhizare.

Comparatorul trebuie să fie *următoarea cea mai bună opțiune nedominată*, nu „a nu face nimic” — vedeți [dominanța și frontiera de eficiență](../dominanța-și-frontiera-de-eficiență/).

## Exemplu lucrat

Un serviciu de monitorizare la distanță pentru pacienți cu insuficiență cardiacă, la 1.000 de pacienți/an, față de îngrijirea obișnuită:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

12.000 £/QALY este confortabil sub pragul NICE de 20.000 £ — un argument puternic. Observați cât contează costul *net*: fără compensarea de 600.000 £, ICER ar fi 36.000 £/QALY și cazul probabil ar pica. Compensările de cost și calitatea dovezilor pentru ele sunt locul unde aceste analize se câștigă și se pierd (vedeți [costurile evitate în aval](../costurile-evitate-în-aval/)).

## Legătura cu ingineria software

Disciplina ICER se transferă integral la deciziile de inginerie:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— cost incremental per lansare suplimentară, per oră de inginer economisită, per incident evitat — întotdeauna față de următoarea cea mai bună alternativă, nu față de a nu face nimic. Cele două obiceiuri care merită preluate: (1) *numiți explicit comparatorul*; majoritatea afirmațiilor de ROI pentru instrumente compară în secret cu un om de paie; (2) *compensați mai întâi costurile* — un instrument care costă 100 mii £, dar înlocuiește 80 mii £ din cheltuiala existentă, are ΔC = 20 mii £.

## Capcane

- **Compararea unui ICER între monede fără un pas explicit de conversie**: un ICER calculat în moneda unei țări trebuie convertit printr-o metodă declarată înainte de a fi comparat cu pragul altei țări — vedeți [comparația ICER între monede](../comparația-icer-între-monede/) pentru motivul pentru care alegerea factorului de conversie (paritatea puterii de cumpărare față de cursul de piață) poate inversa singură decizia de adoptare.
- **Manipularea comparatorului**: compararea cu o bază învechită sau artificial slabă umflă ΔE și flatează ICER-ul.
- **Medii în loc de incremente**: costul per QALY al unui program întreg nu este ICER-ul extinderii sau adoptării lui.
- **Venerarea estimării punctuale**: ICER-urile sunt raporturi între două diferențe incerte; raportați incertitudinea prin [PSA și CEAC](../analiza-de-sensibilitate-probabilistică/).
- **ICER negative sunt ambigue** (mai-ieftin-și-mai-bun și mai-scump-și-mai-rău dau același semn) — nu raportați niciodată un ICER negativ fără a spune în ce cadran se află.

## Surse

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
