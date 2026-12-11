# Valoarea unei vieți statistice (VSL)

Valoarea unei vieți statistice (VSL) — numită „valoarea unui deces prevenit” (VPF) în uzul britanic — este suma pe care o *populație* este dispusă colectiv să o plătească pentru a reduce riscul unui deces statistic, derivată din studii privind compromisul salariu-risc (cât salariu în plus cer lucrătorii pentru locuri de muncă mai riscante) și din sondaje de preferințe declarate. Nu este prețul vieții vreunei persoane identificate; este un construct de risc populațional, iar un inginer software care construiește sisteme de reducere a riscului — algoritmi de triaj, dispecerat de ambulanțe, monitorizare a siguranței — trebuie să știe că provine dintr-o tradiție teoretică diferită de [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/).

## De ce contează

VSL/VPF este instrumentul standard de monetizare a reducerilor riscului de mortalitate în analizele cost-beneficiu de reglementare: siguranța transporturilor, reglementarea mediului și unele intervenții de sănătate publică își trec studiile de caz prin el. Green Book al Trezoreriei Britanice publică o cifră VPF derivată din date de pe piața muncii și din sondaje din Marea Britanie, iar Departamentul Transporturilor o folosește direct în evaluarea siguranței rutiere. Aceasta este o tradiție de evaluare cu adevărat diferită de metodologia QALY × prag al disponibilității de a plăti: abordarea pragului evaluează câștigurile de sănătate față de ceea ce un *buget* de sănătate produce în prezent la marjă, în timp ce VSL/VPF evaluează reducerea riscului față de ceea ce oamenii de pe o piață a muncii sau dintr-un sondaj arată că ar plăti pentru ea. Cele două cadre nu pot fi întotdeauna reconciliate, iar folosirea ambelor în același caz fără a recunoaște acest lucru este o eroare analitică frecventă.

## Matematica

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Exemplu lucrat

O regiune de 800.000 de locuitori beneficiază de o intervenție digitală de dispecerat/triaj pentru siguranța rutieră care reduce riscul anual de mortalitate al fiecărei persoane cu 1 la un milion (0,000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

Folosind valoarea britanică a unui deces prevenit, 2.180.000 £ (cifra HM Treasury/DfT, prețuri 2023/24 — Green Book o actualizează anual, reverificați înainte de a o cita într-o analiză reală):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Puțin sub 1,75 milioane £ pe an de beneficiu monetizat de mortalitate, dintr-o reducere de risc pe care majoritatea populației afectate nu ar observa-o niciodată individual.

## Legătura cu ingineria software

Echipele de software critic pentru siguranță — firmware de dispozitive medicale, software pentru vehicule autonome, sisteme de control industrial — se confruntă exact cu această problemă de preț când construiesc argumentul cost-beneficiu pentru o investiție în siguranță: cum puneți un preț pe „prevenirea unei singure defecțiuni catastrofale” când aceasta este rară, gravă și răspândită pe o populație mare de utilizatori? VSL/VPF este un precedent real, documentat public, vechi de decenii, pentru atribuirea unui număr unei reduceri de risc rare, grave, la nivel de populație — aceeași formă de argument ca evaluarea unei investiții SRE față de o întrerupere catastrofală rară, doar că rezultatul este mortalitatea în loc de indisponibilitate.

## Capcane

- **Tratarea VSL drept „prețul unei vieți identificate”**: nu este. VSL/VPF este un construct statistic populațional derivat din compromisuri de reducere a riscului la mulți oameni, nu o evaluare a vieții sau morții vreunei persoane anume.
- **Dubla numărare față de un calcul de beneficiu monetar net bazat pe QALY**: folosirea unei cifre VSL/VPF și a unui calcul separat QALY × prag în același caz, fără a le reconcilia, numără de două ori în tăcere valoarea acelorași decese evitate. Alegeți un singur cadru pentru un caz dat.
- **Transplantarea unei estimări VSL între contexte fără ajustare**: o VSL derivată din piața muncii a unei țări sau din date salariu-risc pentru vârsta activă, aplicată neajustată într-un context de venit diferit sau la altă populație (copii, pensionari), este o problemă metodologică veche și cu adevărat contestată — nu una rezolvată.

## Surse

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
