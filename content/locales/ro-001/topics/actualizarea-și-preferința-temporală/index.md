# Actualizarea și preferința temporală

Actualizarea convertește costurile și beneficiile viitoare în valori prezente, deoarece un beneficiu de astăzi valorează mai mult decât același beneficiu peste cinci ani.

## De ce contează

Orice evaluare de economie a sănătății și orice studiu de caz serios din sectorul public actualizează fluxurile pe mai mulți ani. Green Book al Trezoreriei Britanice (HM Treasury) impune o rată anuală de preferință temporală socială de 3,5%; cazul de referință NICE actualizează atât costurile, cât și efectele asupra sănătății cu 3,5% pe an (cu o rată de 1,5% în afara cazului de referință pentru terapii aproape curative cu beneficii pe peste 30 de ani). Dacă studiul de caz al software-ului vostru susține „economii de 5 milioane £ în 10 ani”, un evaluator financiar va cere imediat cifra actualizată.

## Matematica

Valoarea prezentă a unei sume viitoare:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

Pentru un beneficiu anual constant B pe n ani (o anuitate):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Exemplu lucrat

Software-ul vostru economisește unui trust NHS 100.000 £ pe an timp de 5 ani, începând la un an după lansare.

Total neactualizat: 500.000 £.

Actualizat cu 3,5%:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

Cifra onestă de titlu este de circa 451.000 £, cu aproximativ 10% mai puțin decât suma naivă. Acum să presupunem că livrarea întârzie cu un an: fiecare termen se mută cu un an mai târziu, iar valoarea prezentă scade la circa 436.000 £ — viziunea actualizării asupra [costului întârzierii](../costul-întârzierii/).

## Legătura cu ingineria software

- **Achitarea datoriei tehnice și migrările de platformă** promit fluxuri de beneficii peste ani; actualizați-le înainte de a le compara cu lucrări care se amortizează în acest trimestru.
- **Costuri la început, beneficii la sfârșit** este forma standard a unei migrări. Actualizarea penalizează această formă, pe bună dreptate: ea atribuie un preț valorii în timp, fără risc, a angajării capacității acum pentru valoare mai târziu.
- **Afirmațiile de tip „economii în anul 5”** merită scepticism dublu — sunt puternic actualizate și foarte incerte (vedeți [analiza de sensibilitate](../analiza-de-sensibilitate/)).

## Capcane

- **Actualizarea costurilor, dar nu și a beneficiilor** (sau invers) — cazul de referință le actualizează pe ambele, la aceeași rată.
- **Folosirea unei rate comerciale (8–12%) într-un caz din sectorul public**, sau a ratei de 3,5% într-unul susținut de capital de risc. Potriviți rata cu decidentul.
- **Confundarea actualizării cu inflația.** Actualizarea se aplică valorilor *reale* (ajustate cu inflația); nu faceți ambele implicit.

## Surse

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
