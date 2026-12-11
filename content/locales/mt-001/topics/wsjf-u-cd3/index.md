# WSJF u CD3

CD3 (il-Kost tad-Dewmien Diviż bit-Tul) u WSJF (Weighted Shortest Job First) huma regoli ta' prijoritizzazzjoni li jiskedaw ix-xogħol skont id-**densità tal-valur**: kemm kost tad-dewmien jitneħħa għal kull unità ta' kapaċità skarsa kkunsmata. Taħt kapaċità kondiviża u fissa, "l-ogħla CD3 l-ewwel" hija matematikament is-sekwenza ottimali biex jitnaqqas il-kost totali tad-dewmien.

## Għaliex huwa importanti

Kull backlog hija problema ta' razzjonament: ħafna oġġetti li jistħoqqilhom, pipeline wieħed. L-ekonomija tas-saħħa solviet l-istess problema għall-baġits tas-saħħa b'tabelli tal-klassifika tal-kosteffettività — ikklassifika l-interventi skont is-saħħa miksuba għal kull lira, iffinanzja 'l isfel mil-lista sakemm il-baġit jintemm. Is-CD3 hija l-istess loġika għall-kapaċità tal-kunsinna: benefiċċju għal kull unità tar-*riżors ristrett*, iffinanzjat fl-ordni tal-klassifika. Li tikseb is-sekwenza tajba huwa flus b'xejn — l-istess xogħol, l-istess kapaċità, inqas kost totali tad-dewmien.

## Il-matematika

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

Is-CD3 b'munita ġenwina ([il-kost tad-dewmien](../il-kost-tad-dewmien/)) hija strettament aktar b'saħħitha mill-punti bla unità tal-WSJF — il-WSJF huwa għas-CD3 dak li l-punteġġ b'ħafna kriterji huwa għall-[analiżi tal-kost-utilità](../l-analiżi-tal-kost-utilità/) sħiħa: jintuża meta l-monetizzazzjoni mhix prattika, u jista' jiġi manipulat meta l-punteġġi m'għandhom l-ebda ankra.

## Eżempju maħdum

Tliet funzjonijiet, tim wieħed:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

L-ordni CD3: B, C, A. Qabbel il-kost totali tad-dewmien ma' "l-akbar CoD l-ewwel" (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

L-istess funzjonijiet, l-istess tim — is-sekwenzar waħdu jiffranka £80,000. L-intuwizzjoni: oġġetti żgħar u urġenti jmorru l-ewwel għax jerħu l-kost tad-dewmien tagħhom bil-ħlas baxx; l-oġġett il-kbir jitlef ftit billi jistenna għal żmien qasir.

## Rabta mal-inġinerija tas-softwer

Għal portafolli ta' softwer tal-kura tas-saħħa, iddenomina s-CoD fl-unitajiet li jgħallem dan ir-repożitorju: QALYs/ġimgħa × limitu + £/ġimgħa operazzjonali, u l-backlog isir komparabbli direttament ma' kif is-sistema tas-saħħa tikklassifika kull ħaġa oħra li tixtri. Żewġ noti ta' prattika: (1) it-tul ifisser *ħin tal-kalendarju li jokkupa l-limitazzjoni*, mhux sforz — oġġett ta' ġimagħtejn li jeħtieġ jumejn tat-tim tal-konġestjoni huwa irħas milli jidher (ara [l-ottimizzazzjoni tar-riżorsi aktar 'l isfel](../l-ottimizzazzjoni-tar-riżorsi-aktar-l-isfel/)); (2) l-isptarijiet iħaddmu l-istess regola b'mod impliċitu meta jordnaw il-listi tat-teatru skont il-fluss peżat bl-urġenza — il-kategoriji ta' prijoritizzazzjoni klinika huma CD3 peżat bis-severità (ara [in-nuqqas ta' QALY u l-modifikaturi tas-severità](../in-nuqqas-ta-qaly-u-l-modifikaturi-tas-severità/)).

## Nases komuni

- **Teatru tal-punteġġ WSJF**: dibattiti Fibonacci bla unità jikkonverġu fuq min jargumenta l-aktar bil-qawwa; ankra tal-anqas l-oġġetti fil-quċċata tal-backlog fis-CoD reali.
- **Manipulazzjoni tat-tul**: tqassim ta' oġġetti biex tkabbar il-klassifika CD3 — tajjeb meta l-qsim jagħti valur b'mod indipendenti, frodi meta le.
- **Tinjora l-profili tal-urġenza**: is-CoD f'forma ta' skadenza (dati regolatorji) tiksser is-suppożizzjoni tar-rata stabbli; skedah dawk skont il-fattibbiltà tad-data, imbagħad is-CD3 għall-bqija.
- **Klassifikazzjoni mill-ġdid kontinwa**: is-CD3 hija għal deċiżjonijiet ta' sekwenzar fil-mument tal-impenn, mhux għal tħallit ta' kuljum ta' xogħol li għaddej (ara [il-metriċi tal-fluss](../il-metriċi-tal-fluss/) dwar il-WIP).

## Sorsi

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
