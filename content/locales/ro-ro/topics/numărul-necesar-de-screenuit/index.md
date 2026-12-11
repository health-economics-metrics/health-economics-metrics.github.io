# Numărul necesar de screenuit (NNS)

NNS este numărul de oameni care trebuie să treacă prin screening — nu doar prin tratament — pentru a preveni **un** rezultat advers pe o perioadă definită de urmărire, având în vedere riscul de bază al populației și reducerea relativă a riscului pe care o obțin detectarea și tratamentul timpuriu. Este analogul NNT la nivel de program de screening: NNT întreabă câți trebuie *tratați* ca să se prevină un rezultat; NNS întreabă câți trebuie să parcurgă întregul traseu *screening-apoi-tratament* ca să se ajungă acolo.

## De ce contează

Rembold a introdus NNS în 1998 tocmai ca programele de screening să poată fi comparate pe același plan cu tratamentele, deoarece reducerea relativă a riscului de titlu a unui test de screening ascunde două lucruri pe care cea a unui tratament nu le ascunde: riscul de bază al populației efectiv invitate la screening și faptul că toți cei testați suportă costul testului și povara fals pozitivelor, nu doar minoritatea care va beneficia. Poarta de cost-eficacitate a UK National Screening Committee (vedeți [economia screeningului](../economia-screeningului/)) se bazează exact pe această distincție — un program de screening cu o reducere relativă a riscului impresionantă într-o populație cu risc de bază scăzut poate avea totuși un NNS de ordinul miilor, moment în care costul programului per rezultat prevenit devine adevărata întrebare.

## Matematica

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Comparați direct cu [NNT](../numărul-necesar-de-tratat/): NNS pliază eficacitatea întregii pâlnii screening → diagnostic → tratament într-un singur număr, în timp ce NNT presupune deja că pacientul este diagnosticat și începe tratamentul.

## Exemplu lucrat

Populația țintă a unui program de screening are un risc de bază de eveniment de 2% pe perioada studiului (`baseline_risk = 0.02`), iar detectarea timpurie obține o reducere relativă a riscului de 25% (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Cifra de 10.000 £ este ceea ce trebuie cântărit față de costul rezultatului însuși și de QALY pe care i-ar fi costat — aceeași comparație pe care o face în general [economia prevenției](../economia-prevenției/) pentru programele de prevenție.

## Legătura cu ingineria software

NNS este „câți utilizatori, evenimente sau cereri trebuie să treacă printr-un flux de detecție sau triaj pentru a prinde un pozitiv real pe care merită să acționăm” — direct relevant pentru sistemele de monitorizare și triaj bazate pe alerte, unde o afecțiune țintă cu prevalență scăzută umflă NNS la fel cum prăbușește valoarea predictivă pozitivă (vedeți [economia screeningului](../economia-screeningului/) și [evaluarea AI clinic](../evaluarea-ai-clinic/)). O regulă de monitorizare care trebuie să proceseze 200 de evenimente pentru fiecare prindere reală merită rulată doar dacă prinderea valorează cel puțin de 200 de ori costul triajului per eveniment — aceeași aritmetică ca în exemplul lucrat din sănătate.

## Capcane

- **Ignorarea dependenței de riscul de bază**: același test sau program de screening are un NNS — și o cost-eficacitate — foarte diferit într-o populație cu risc ridicat față de una cu risc scăzut. Nu citați niciodată un NNS fără a preciza populația pentru care a fost calculat.
- **Numărarea numitorului greșit**: NNS numără oamenii *testați prin screening*, nu pe cei pozitivi sau care încep tratamentul — include deja eficacitatea întregii pâlnii, deci nu trebuie comparat niciodată cu o metrică numărată doar peste pozitivi.
- **Compararea între perioade de urmărire**: o perioadă de urmărire mai scurtă umflă în general NNS, pentru că se observă mai puține evenimente în fereastră. Cifrele NNS sunt comparabile doar când sunt calculate pe aceeași durată de urmărire.

## Surse

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
