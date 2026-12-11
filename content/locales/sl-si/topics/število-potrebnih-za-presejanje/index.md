# Število potrebnih za presejanje (NNS)

NNS je število ljudi, ki jih je treba presejati — ne le zdraviti —, da se v določenem obdobju spremljanja prepreči **en** neugoden izid, glede na izhodiščno tveganje populacije in relativno zmanjšanje tveganja, ki ga dosežeta zgodnje odkritje in zdravljenje. Je ustreznica NNT na ravni presejalnega programa: NNT vpraša, koliko jih je treba *zdraviti*, da se prepreči en izid; NNS vpraša, koliko jih mora skozi celotno pot *presej in nato zdravi*.

## Zakaj je to pomembno

Rembold je NNS uvedel leta 1998 prav zato, da bi presejalne programe lahko primerjali na isti podlagi kot zdravljenja, saj naslovno relativno zmanjšanje tveganja pri presejalnem testu skriva dvoje, česar pri zdravljenju ne: izhodiščno tveganje populacije, dejansko vabljene na presejanje, in dejstvo, da strošek testa in breme lažnih pozitivov nosijo vsi presejani, ne le manjšina, ki ima nato korist. Sito stroškovne učinkovitosti britanskega nacionalnega odbora za presejanje (glejte [ekonomiko presejanja](../ekonomika-presejanja/)) temelji natanko na tem razlikovanju — presejalni program z impresivnim relativnim zmanjšanjem tveganja v populaciji z nizkim izhodiščnim tveganjem ima lahko še vedno NNS v tisočih, in takrat postane pravo vprašanje strošek programa na preprečeni izid.

## Matematika

```
NNS = 1 / (baseline_risk × relative_risk_reduction)

baseline_risk           = probability of the outcome in the screened
                           population over the follow-up period (0–1)
relative_risk_reduction = proportional risk reduction achieved by
                           screening-enabled early treatment (0–1)

Program cost per outcome prevented = NNS × cost_per_screen
```

Primerjajte neposredno z [NNT](../število-potrebnih-za-zdravljenje/): NNS učinkovitost celotnega lijaka presej → diagnosticiraj → zdravi strne v eno številko, NNT pa že predpostavlja, da je bolnik diagnosticiran in začenja zdravljenje.

## Praktični primer

Ciljna populacija presejalnega programa ima v obdobju študije 2-odstotno izhodiščno tveganje za dogodek (`baseline_risk = 0.02`), zgodnje odkritje pa doseže 25-odstotno relativno zmanjšanje tveganja (`relative_risk_reduction = 0.25`):

```
NNS = 1 / (0.02 × 0.25) = 1 / 0.005 = 200

200 people must be screened to prevent one outcome.

At £50 per screen:
Programme cost per outcome prevented = 200 × £50 = £10,000
```

Prav to številko 10.000 £ je treba pretehtati proti strošku samega izida in QALY, ki bi jih stal — enaka primerjava, kot jo [ekonomika preventive](../ekonomika-preventive/) dela za preventivne programe na splošno.

## Povezava s programskim inženirstvom

NNS je „koliko uporabnikov, dogodkov ali zahtev mora skozi tok zaznavanja ali triaže, da se ujame en pravi pozitiv, vreden ukrepanja“ — neposredno pomembno za spremljanje in triažo na podlagi opozoril, kjer nizka prevalenca ciljnega stanja napihne NNS tako, kot sesuje pozitivno napovedno vrednost (glejte [ekonomiko presejanja](../ekonomika-presejanja/) in [klinično vrednotenje UI](../klinično-vrednotenje-ui/)). Nadzorno pravilo, ki mora za en pravi ulov obdelati 200 dogodkov, se splača le, če je ulov vreden vsaj 200-kratnik stroška triaže na dogodek — enaka aritmetika kot v zdravstvenem primeru zgoraj.

## Pasti

- **Prezrtje odvisnosti od izhodiščnega tveganja**: isti test ali program ima v visoko in nizko tvegani populaciji zelo različen NNS — in stroškovno učinkovitost. NNS nikoli ne navajajte brez populacije, za katero je izračunan.
- **Štetje napačnega imenovalca**: NNS šteje *presejane*, ne pozitivnih ali tistih, ki začnejo zdravljenje — učinkovitost celega lijaka je že v njem, zato ga nikoli ne primerjajte z metriko, šteto le na pozitivnih.
- **Primerjava med različnimi obdobji spremljanja**: krajše obdobje običajno napihne NNS, ker je v oknu opaženih manj dogodkov. Številke NNS so primerljive le pri enakem trajanju spremljanja.

## Viri

- Rembold CM. "Number needed to screen: development of a statistic for disease screening." BMJ. 1998;317(7154):307-12.
