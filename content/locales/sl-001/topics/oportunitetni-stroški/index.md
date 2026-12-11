# Oportunitetni stroški

Oportunitetni stroški so vrednost najboljše alternative, ki se ji odrečete, ko namenite neki vir. V zdravstvenem sistemu z omejenim proračunom porabiti 1 milijon £ za eno stvar pomeni, da zdravja za 1 milijon £ *ne* ustvarite nekje drugje.

## Zakaj je to pomembno

Oportunitetni stroški so najgloblja zamisel zdravstvene ekonomike in tista, ki jo programski inženirji najpogosteje preskočijo. Zdravstveni proračuni so v posameznem letu omejeni, zato se nova tehnologija nikoli ne financira iz „dodatnega“ denarja — vedno nekaj izrine. Vprašanje, ki ga plačnik dejansko postavlja, ni „ali je to dobro?“, temveč „ali je to boljše od tega, kar isti denar kupuje zdaj?“

Zato pragovi stroškovne učinkovitosti sploh obstajajo: prag je ocena zdravja, ki ga denar kupi na robu obstoječega sistema. Glejte [pragove pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/).

## Matematika

Enotne formule ni; oportunitetni stroški so disciplina primerjanja:

```
Opportunity cost of choosing A = value of best forgone alternative B
Net gain from A = value(A) − value(B)
```

Empirično merilo: Claxton in sod. (2015) so ocenili, da NHS na robu proizvede eno QALY za približno **13.000 £**. Zato 13.000 £, porabljenih za tehnologijo, ki ustvari manj kot eno QALY, naredi narod *manj* zdrav, tudi če tehnologija „deluje“.

## Praktični primer

Proračun za preobrazbo bolnišničnega zavoda NHS (trust) lahko financira natanko eno od:

- **Možnost A**: programska oprema za elektronske urnike — prihrani 400.000 £/leto pri stroških agencijskega osebja.
- **Možnost B**: programska oprema za usklajevanje odpustov — prihrani 2.000 bolniških dni/leto. Pri mejnih stroških približno 150 £ na dejansko sproščen bolniški dan je to 300.000 £/leto, poleg tega pa zgodnejše zdravljenje čakajočih bolnikov.

Financirati A pomeni odreči se B. Oportunitetni stroški A so 300.000 £ iz B + korist za bolnike; *neto* argument za A je le razlika, ne pa naslovnih 400.000 £. Vsaka poslovna utemeljitev, ki predlog primerja z „ne storiti ničesar“ namesto z najboljšo alternativo, precenjuje njegovo vrednost.

## Povezava s programskim inženirstvom

Tudi inženirska zmogljivost je omejen proračun — mesta v načrtu razvoja, ne funti. Platformska ekipa, ki financira orodje A, s katerim se inženirske ure prihranijo po 500 £/uro, čeprav orodje B doseže isto za 200 £/uro, uničuje zmogljivost, natanko tako kot zdravstveni sistem, ki s financiranjem zdravila za 40.000 £/QALY izrine oskrbo za 13.000 £/QALY. Disciplina se prenese neposredno:

- Vedno poimenujte primerjalnik („v primerjavi s čim?“).
- Čas inženirjev vrednotite po tem, kar bi sicer ustvarili, ne le po plači.
- „Proračun nam še ostaja“ obravnavajte kot začetek analize, ne kot njen konec.

## Pasti

- **Primerjanje z ničimer.** Pravilni primerjalnik je naslednja najboljša raba denarja, ki je redko „ne storiti ničesar“.
- **Predpostavka, da ima prihranjeni čas ničelne oportunitetne stroške.** Prihranjeni čas je vreden le, če se preusmeri v nekaj koristnega — glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).
- **Prezrtje izrinjanja.** „Proračun se bo že razširil“ v nacionalni zdravstveni službi med letom skoraj nikoli ne drži.
- **Prezrtje tega, katera metoda vrednoti izrinjeni vir.** Posebej za izgubljeno produktivnost — zaradi bolezni, invalidnosti ali odhoda zaposlenega — glejte [pristop človeškega kapitala in metodo frikcijskih stroškov](../pristop-človeškega-kapitala-in-metoda-frikcijskih-stroškov/), različico te zamisli za stroške produktivnosti.

## Viri

- Claxton K, et al. "Methods for the estimation of the NICE cost effectiveness threshold." Health Technology Assessment 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/opportunity-cost/>
