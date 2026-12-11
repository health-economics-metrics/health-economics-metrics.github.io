# Analiza minimizacije stroškov (CMA)

CMA primerja le stroške in izbere najcenejšo možnost — upravičeno *le*, kadar je dokazano, da so izidi alternativ enakovredni.

## Zakaj je to pomembno

CMA je najpreprostejša in najbolj zlorabljena analiza. Vse delo opravi trditev o enakovrednosti: če se izidi resnično ne razlikujejo (biopodobno zdravilo proti izvirniku; dva dobavitelja iste storitve, ki izpolnjujeta isto specifikacijo), je strošek edino vprašanje in CMA je pravilna. Strogost je v tem, da enakovrednost *najprej dokažete* — običajno s študijo neinferiornosti z vnaprej določeno mejo —, kar pa je natanko korak, ki ga kupci običajno preskočijo.

## Matematika

```
Given evidence that Effect_A ≈ Effect_B (within a pre-specified margin δ):
Choose min(Cost_A, Cost_B)

Costs measured from the same perspective, over the same horizon,
including switching/transition costs.
```

Če enakovrednosti ni mogoče dokazati, je CMA neveljavna — namesto nje uporabite [CEA](../analiza-stroškovne-učinkovitosti/)/[CUA](../analiza-stroškov-in-koristnosti/).

## Praktični primer

Zavod izbira med dvema platformama za video posvete. Trimesečni vzporedni pilot pokaže stopnji dokončanja 94,1 % in 93,8 % ter zadovoljstvo bolnikov 4,4 in 4,4 — razlike so znotraj vnaprej dogovorjene δ 2 odstotnih točk. Izidi: enakovredni. Stroški v 3 letih:

```
                     Platform A     Platform B
Licences             £360,000       £210,000
Integration          £80,000        £150,000
Training/support     £60,000        £90,000
Total                £500,000       £450,000
```

Platforma B zmaga za 50.000 £ — *vključno* z višjimi stroški integracije. Brez pilota bi trditev o enakovrednosti slonela na prospektih dobaviteljev, razlika 1 točke v stopnji dokončanja (≈ tisoči neuspelih posvetov/leto) pa bi 50.000 £ daleč zasenčila.

## Povezava s programskim inženirstvom

CMA je formalna oblika nabave blaga: dva ponudnika CI z enakimi SLO, dve objektni shrambi z enako specifikacijo trajnosti. Zdravstvenoekonomski nauk je *vrstni red korakov*: najprej dokažite enakovrednost (primerjalni test na vaši obremenitvi, pilot po vaših SLO, z vnaprej dogovorjeno mejo), nato primerjajte skupne stroške z migracijo vred. „V bistvu sta enaka, B je cenejši“ brez prvega koraka je način, kako organizacije kupijo orodje, ki je 10 % cenejše in 40 % slabše. Posledica: ko se dobavitelj prepira o ceni, naj pristane na enakovrednost — ta zavezuje tudi v drugi smeri.

## Pasti

- **Predpostavljena enakovrednost** — temeljni greh; odsotnost dokaza o razliki ni dokaz enakovrednosti (piloti s premajhno močjo enakovrednost „pokažejo“ zastonj).
- **Izpuščeni stroški zamenjave** — migracija, ponovno usposabljanje in vzporedno delovanje sodijo na stroškovno stran.
- **Enakovrednost pri napačnih izidih**: enakovredna pri merjeni metriki, različna pri tisti, ki šteje (dostopnost, repna zakasnitev, izhod podatkov).

## Viri

- York Health Economics Consortium glossary: cost-minimization analysis. <https://yhec.co.uk/glossary/cost-minimisation-analysis/>
- Briggs AH, O'Brien BJ. "The death of cost-minimization analysis?" Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11288052/>
