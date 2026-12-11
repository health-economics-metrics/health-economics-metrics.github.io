# Costul de oportunitate

Costul de oportunitate este valoarea celei mai bune alternative la care renunțați atunci când alocați o resursă. Într-un sistem de sănătate cu buget fix, cheltuirea a 1 milion £ pe un lucru înseamnă 1 milion £ de sănătate care *nu* mai este produsă în altă parte.

## De ce contează

Costul de oportunitate este cea mai profundă idee din economia sănătății și cea pe care inginerii software o omit cel mai des. Bugetele de sănătate sunt fixe într-un an dat, așa că o tehnologie nouă nu este niciodată finanțată din bani „în plus” — ea înlocuiește ceva. Întrebarea pe care o pune de fapt un plătitor nu este „este bun lucrul acesta?”, ci „este mai bun decât ceea ce cumpără în prezent aceiași bani?”

De aceea există, de fapt, pragurile de cost-eficacitate: pragul este o estimare a sănătății pe care banii o cumpără la marja sistemului actual. Vedeți [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/).

## Matematica

Nu există o formulă unică; costul de oportunitate este o disciplină a comparației:

```
Opportunity cost of choosing A = value of best forgone alternative B
Net gain from A = value(A) − value(B)
```

Reperul empiric: Claxton et al. (2015) au estimat că NHS produce un QALY pentru aproximativ **13.000 £** la marjă. Astfel, 13.000 £ cheltuite pe o tehnologie care produce mai puțin de un QALY fac națiunea *mai puțin* sănătoasă, chiar dacă tehnologia „funcționează”.

## Exemplu lucrat

Bugetul de transformare al unui trust NHS poate finanța exact una dintre variantele:

- **Opțiunea A**: software de planificare electronică a turelor — economisește 400.000 £/an din cheltuielile cu personalul de agenție.
- **Opțiunea B**: software de coordonare a externărilor — economisește 2.000 de zile-pat/an. La un cost marginal de aproximativ 150 £ per zi-pat eliberată efectiv, aceasta înseamnă 300.000 £/an, plus tratament mai timpuriu pentru pacienții în așteptare.

Finanțarea lui A înseamnă renunțarea la B. Costul de oportunitate al lui A este suma de 300.000 £ a lui B plus beneficiul pentru pacienți; argumentul *net* pentru A este doar diferența, nu cifra de titlu de 400.000 £. Orice studiu de caz care compară o propunere cu „a nu face nimic” în loc de cea mai bună alternativă îi supraestimează valoarea.

## Legătura cu ingineria software

Și capacitatea de inginerie este un buget fix — locuri în foaia de parcurs, nu lire. O echipă de platformă care finanțează instrumentul A ce economisește ore de inginer la 500 £/oră, când instrumentul B oferă același lucru la 200 £/oră, distruge capacitate, exact cum un sistem de sănătate care finanțează un medicament la 40.000 £/QALY înlocuiește îngrijiri la 13.000 £/QALY. Disciplina se transferă direct:

- Numiți întotdeauna comparatorul („față de ce?”).
- Evaluați timpul inginerului prin ceea ce ar produce altfel, nu doar prin salariu.
- Tratați „mai avem buget” drept începutul analizei, nu sfârșitul ei.

## Capcane

- **Compararea cu nimic.** Comparatorul corect este următoarea cea mai bună utilizare a banilor, care rareori este „a nu face nimic”.
- **Presupunerea că timpul economisit are cost de oportunitate zero.** Timpul economisit este valoros doar dacă este realocat către ceva valoros — vedeți [economiile care eliberează numerar față de cele care nu eliberează numerar](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/).
- **Ignorarea înlocuirii.** „Bugetul se va extinde ca să încapă” nu se întâmplă aproape niciodată într-un serviciu național de sănătate în cursul anului.
- **Ignorarea metodei care evaluează o resursă înlocuită.** Pentru productivitatea pierdută în mod specific — din cauza bolii, dizabilității sau plecării unui angajat — vedeți [abordarea capitalului uman față de metoda costurilor de fricțiune](../abordarea-capitalului-uman-față-de-metoda-costurilor-de-fricțiune/), versiunea specifică costurilor de productivitate a acestei idei.

## Surse

- Claxton K, et al. "Methods for the estimation of the NICE cost effectiveness threshold." Health Technology Assessment 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/opportunity-cost/>
