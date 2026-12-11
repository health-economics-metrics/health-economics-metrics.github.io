# EQ-5D

EQ-5D este chestionarul standardizat al grupului EuroQol pentru măsurarea calității vieții legate de sănătate. Este instrumentul care produce ponderile de utilitate din majoritatea calculelor [QALY](../anul-de-viață-ajustat-cu-calitatea/) — cazul de referință NICE îl numește măsura preferată pentru adulți.

## De ce contează

Orice produs de sănătate digitală care vrea să revendice QALY are nevoie de utilități dintr-un instrument validat, iar EQ-5D este alegerea implicită în Marea Britanie și în mare parte din Europa. Este suficient de scurt pentru a fi integrat într-o aplicație (5 întrebări + o scală vizuală), ceea ce înseamnă că produsele software pot colecta date de rezultat la nivel de evaluare a tehnologiilor ca efect secundar al utilizării normale — un avantaj structural față de medicamente, care au nevoie de studii dedicate.

## Matematica

EQ-5D-5L pune o întrebare în fiecare din **5 dimensiuni** — mobilitate, autoîngrijire, activități obișnuite, durere/disconfort, anxietate/depresie —, fiecare cu **5 niveluri** de răspuns (fără probleme … probleme extreme), plus o scală analogică vizuală 0–100 (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

Aritmetica QALY continuă apoi ca `duration × utility`.

## Exemplu lucrat

O aplicație de recuperare musculoscheletală măsoară EQ-5D-5L la înscriere și la 6 luni pentru 1.000 de utilizatori care o finalizează.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Față de o schimbare de 0,03 în grupul de control (recuperare naturală), câștigul atribuibil este 0,06 QALY/utilizator. Monetizat la 20.000–30.000 £/QALY: **1.200–1.800 £ de valoare de sănătate per utilizator care finalizează** — numărul care ancorează negocierea prețului aplicației cu un plătitor. (Diferențele minime importante clinic pentru indicele EQ-5D sunt de obicei în intervalul 0,03–0,08, deci 0,06 este plauzibil, dar trebuie să depășească comparația cu controlul; vedeți [rezultatele raportate de pacient](../rezultate-raportate-de-pacient/).)

## Legătura cu ingineria software

- **Instrumentați-l.** EQ-5D la înscriere și la intervale de urmărire înseamnă câteva ecrane de interfață; răsplata sunt dovezi la nivel de evaluare a tehnologiilor. Obțineți licența de la EuroQol (obligatorie, gratuită pentru unele utilizări).
- **Folosiți setul de valori corect** pentru țara de implementare — aceleași răspunsuri primesc scoruri diferite în Marea Britanie, Germania sau Japonia.
- **Lecție de design**: EQ-5D arată cum un sondaj mic standardizat plus o funcție de scorare publicată produc un indice unic comparabil. Acesta este tiparul și pentru orice indice credibil al experienței dezvoltatorului — instrument standardizat, ponderi publicate, nu impresii ad-hoc. Vedeți [SPACE și DevEx](../space-și-devex/).

## Capcane

- **Înainte/după fără comparator** — regresia spre medie și recuperarea naturală umflă câștigurile naive.
- **Bias de supraviețuire**: măsurarea doar a utilizatorilor care au rămas implicați (vedeți [retenția și abandonul](../retenția-și-abandonul/)).
- **Amestecarea versiunilor 3L și 5L sau a seturilor de valori** între studii — numere sistematic diferite.
- **Efecte de plafon** la populații ușor afectate: mulți utilizatori au scoruri apropiate de 1,0 la început, fără loc pentru a demonstra câștig.
- **Tratarea unui set de valori ca autojustificat**: numerele de utilitate returnate de un set de valori au fost la rândul lor obținute de la public prin sondaje cu schimb de timp (sau metode similare bazate pe alegere) — vedeți [elicitarea utilității prin schimb de timp (TTO)](../elicitarea-utilității-prin-schimb-de-timp/).

## Surse

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
