# Il-Valur Mistenni tal-Informazzjoni Perfetta (EVPI)

L-EVPI huwa l-ammont massimu li min jiddeċiedi għandu jħallas biex jelimina l-inċertezza qabel ma jiddeċiedi — il-prezz formali ta' "ejja l-ewwel nagħmlu studju".

## Għaliex huwa importanti

Is-sistemi tas-saħħa kontinwament jiffaċċjaw l-għażla: adotta issa fuq evidenza mhux perfetta, jew iffinanzja aktar riċerka l-ewwel. L-EVPI jagħti numru lit-tieni għażla. Jekk l-EVPI huwa £50,000 u l-prova proposta tiswa £2 miljun, adotta issa. Jekk l-EVPI huwa £20 miljun, il-prova hija affari tajba ħafna. L-istess mistoqsija — "għandna nagħmlu pilot qabel ma nimplimentawh?" — tqum għal kull deċiżjoni dwar għodda tal-intrapriża, u kważi ħadd ma jagħtiha prezz. Biex tagħti prezz lill-għażla li tespandi proġett aktar tard, minflok lill-għażla li tiġbor informazzjoni l-ewwel, ara [il-Valutazzjoni tal-Għażliet Reali](../il-valutazzjoni-tal-għażliet-reali/).

## Il-matematika

L-EVPI huwa d-differenza bejn li tiddeċiedi b'previżjoni perfetta u li tiddeċiedi issa fuq l-aspettattivi:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

L-ewwel terminu: il-medja tal-aħjar ħlas f'kull dinja possibbli (dejjem tagħżel tajjeb). It-tieni terminu: il-ħlas tal-għażla waħda li hija l-aħjar bħala medja (trid timpenja ruħek issa). EVPI ≥ 0 dejjem. L-EVPI tal-popolazzjoni jimmultiplika bin-numru ta' deċiżjonijiet affettwati. Jiġi kkalkulat direttament mill-kampjuni tal-[PSA](../l-analiżi-probabilistika-tas-sensittività/).

## Eżempju maħdum

Implimenta assistent AI għad-dokumentazzjoni għal 5,000 kliniku, jew le. Żewġ dinjiet:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Iddeċiedi issa: E[NMB implimentazzjoni] = 0.6 × 8 − 0.4 × 3 = **+£3.6M** → implimenta.

B'informazzjoni perfetta: fid-dinja A agħżel l-implimentazzjoni (+£8M), fid-dinja B agħżel xejn (£0). Valur mistenni = 0.6 × 8 + 0.4 × 0 = **£4.8M**.

```
EVPI = 4.8M − 3.6M = £1.2M
```

Pilot rigoruż ta' 3 xhur li jiswa £150,000 u li sostanzjalment isolvi f'liema dinja tinsab jistħoqq żgur — u kwalunkwe pilot li jiswa aktar minn £1.2M ma jistħoqqx, hu kemm hu bir-reqqa.

## Rabta mal-inġinerija tas-softwer

L-EVPI huwa l-ekonomija tal-ispike, tal-pilot, tat-test A/B u tal-proof-of-concept. Jagħti żewġ regoli prattiċi:

- **Pilot jistħoqq jiġi ffinanzjat biss jekk id-deċiżjoni tista' verament tinbidel.** Jekk timplimenta irrispettivament mir-riżultat tal-pilot, EVPI = 0 u l-pilot huwa teatru.
- **Illimita l-infiq tal-pilot għall-EVPI.** Il-valur tal-informazzjoni huwa llimitat mill-valur tad-deċiżjoni li tinforma.

L-EVPI parzjali (EVPPI) jestendi dan għal parametri individwali: "kemm jiswa li nikkonfermaw speċifikament in-numru tal-ħin iffrankat?" — li jgħidlek x'għandu jkejjel il-pilot. Biex tagħti prezz lil studju propost *speċifiku* minflok telimina l-inċertezza kollha, ara [EVSI](../il-valur-mistenni-tal-informazzjoni-tal-kampjun/).

## Nases komuni

- **Pilots bla regola ta' deċiżjoni mehmuża** — informazzjoni li ma tistax tbiddel l-għażla hija bla valur mid-definizzjoni.
- **Tinjora l-kost tad-dewmien biex tiġbor informazzjoni**: pilot ta' 6 xhur idewwem 6 xhur ta' benefiċċju ([il-kost tad-dewmien](../il-kost-tad-dewmien/)); il-valur nett tal-pilot = EVPI solvut − kost tad-dewmien − kost tal-pilot.
- **Tittratta l-EVPI bħala tbassir.** Huwa limitu ta' fuq tal-valur tal-informazzjoni, mhux stima ta' x'se jagħti studju speċifiku.

## Sorsi

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
