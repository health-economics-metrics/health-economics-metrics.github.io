# Diskontiranje in časovna preferenca

Diskontiranje pretvarja prihodnje stroške in koristi v sedanje vrednosti, ker je korist danes vredna več kot enaka korist čez pet let.

## Zakaj je to pomembno

Vsaka zdravstvenoekonomska presoja in vsaka resna poslovna utemeljitev v javnem sektorju diskontira večletne tokove. Zelena knjiga (Green Book) britanskega finančnega ministrstva predpisuje letno stopnjo družbene časovne preference 3,5 %; referenčni primer NICE diskontira tako stroške kot zdravstvene učinke po 3,5 % letno (z nereferenčno stopnjo 1,5 % za skoraj ozdravitvene terapije s koristmi, ki trajajo več kot 30 let). Če vaša poslovna utemeljitev za programsko opremo trdi „5 milijonov £ prihrankov v 10 letih“, bo finančni recenzent takoj vprašal po diskontiranem znesku.

## Matematika

Sedanja vrednost prihodnjega zneska:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

Za stalno letno korist B v n letih (anuiteta):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Praktični primer

Vaša programska oprema zavodu NHS prihrani 100.000 £ letno 5 let, z začetkom leto dni po uvedbi.

Nediskontirani seštevek: 500.000 £.

Diskontirano po 3,5 %:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

Pošten naslovni podatek je približno 451.000 £, kakih 10 % manj od naivne vsote. Zdaj predpostavimo, da dobava zamuja eno leto: vsak člen se premakne za leto dni pozneje in sedanja vrednost pade na približno 436.000 £ — pogled diskontiranja na [stroške zamude](../stroški-zamude/).

## Povezava s programskim inženirstvom

- **Odplačevanje tehničnega dolga in migracije platform** obljubljajo tokove koristi, oddaljene več let; diskontirajte jih, preden jih primerjate z delom, ki se povrne v tem četrtletju.
- **Stroški spredaj, koristi zadaj** je običajna oblika migracije. Diskontiranje to obliko upravičeno kaznuje: ovrednoti netvegano časovno vrednost tega, da zmogljivost vežete zdaj za vrednost pozneje.
- **Trditve o „prihrankih v 5. letu“** si zaslužijo dvojni dvom — so močno diskontirane in zelo negotove (glejte [analizo občutljivosti](../analiza-občutljivosti/)).

## Pasti

- **Diskontiranje stroškov, ne pa koristi** (ali obratno) — referenčni primer diskontira oboje, po isti stopnji.
- **Uporaba komercialne stopnje (8–12 %) v javnem sektorju** ali 3,5 % v primeru, financiranem s tveganim kapitalom. Stopnjo uskladite z odločevalcem.
- **Mešanje diskontiranja z inflacijo.** Diskontiranje velja za *realne* (za inflacijo prilagojene) vrednosti; ne delajte obojega implicitno.

## Viri

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
