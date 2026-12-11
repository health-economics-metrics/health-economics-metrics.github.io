# Pridobljena leta življenja (LYG)

Pridobljena leta življenja so dodatno preživetje, pripisljivo intervenciji, brez prilagoditve za kakovost: ploščina med krivuljama preživetja z njo in brez nje. Enakovredno pridobljeno leto življenja (evLYG) je sodobna različica, ki vsako podaljšanje življenja šteje enako.

## Zakaj je to pomembno

LYG je najbolj surov zdravstveni izid: koliko dlje ljudje živijo? Pomemben je, ko manjkajo podatki o kakovosti, ko primerjate pred občinstvom, skeptičnim do QALY, in v onkologiji, kjer so krivulje preživetja glavni rezultat študij. **evLYG** (uporablja ga ameriški inštitut ICER poleg stroška na QALY) obstaja iz etičnega razloga: QALY leto podaljšanega življenja vrednoti po bolnikovi koristnosti, zato podaljšanje življenja osebe z invalidnostjo „šteje manj“ — evLYG vsako dodano leto vrednoti z nespremenljivo koristnostjo in to diskriminacijo odpravi.

## Matematika

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

Oboje se v ekonomskih modelih [diskontira](../diskontiranje-in-časovna-preferenca/).

## Praktični primer

Algoritem za zgodnje opozarjanje na sepso v bolnišnici: modeliranje kaže, da zgodnejši antibiotiki preprečijo 12 smrti/leto; povprečna starost teh bolnikov daje vsakemu 8 preostalih let življenja s koristnostjo 0,7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

Pri 20.000 £ na QALY okvir QALY to preživetje vrednoti na 1,34 milijona £/leto, okvir evLYG pa na 1,63 milijona £. Razlika je natanko etična sodba o tem, ali je leto življenja s koristnostjo 0,7 vredno 70 % „polnega“. Resne vloge poročajo oboje.

## Povezava s programskim inženirstvom

- Analiza preživetja je skupna orodjarna: krivulje Kaplan–Meier za bolnike in za *storitve* (čas do odpovedi, čas do odliva) so ista matematika. „Pridobljena leta storitve“ iz naložbe v zanesljivost = ploščina med krivuljama preživetja sistema z njo in brez nje — poštenejši okvir kot točkovne trditve MTTF.
- evLYG nosi tudi opozorilo za zasnovo metrik v inženirstvu: vsaka metrika produktivnosti, ki učinek uteži s faktorjem „kakovosti ekipe“, bo sistematično podcenjevala izboljšave pri omejenih ali težave imajočih ekipah — včasih namenoma želite enakovredno različico.

## Pasti

- **Mediana proti povprečnemu preživetju**: ekonomski modeli potrebujejo povprečje (ploščino pod krivuljo); študije pogosto v naslovu navajajo mediano. Pri asimetričnih porazdelitvah se zelo razlikujeta.
- **Ekstrapolacija prek obdobja spremljanja v študiji** prevladuje v modeliranih LYG pri kroničnih boleznih — navedite model ekstrapolacije in ga preizkusite z [analizo občutljivosti](../analiza-občutljivosti/).
- **Trditve o preprečenih smrtih iz opazovalnih podatkov prej/potem** brez prilagoditve za mešanico primerov in dolgoročne trende.

## Viri

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
