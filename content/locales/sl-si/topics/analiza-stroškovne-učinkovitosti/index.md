# Analiza stroškovne učinkovitosti (CEA)

CEA primerja stroške alternativnih intervencij z enim samim izidom, merjenim v **naravnih enotah** — leta življenja, odkriti primeri, preprečeni sprejemi, mmHg znižanja krvnega tlaka. Njen rezultat je strošek na enoto izida.

## Zakaj je to pomembno

CEA je delovni konj primerjav, kadar vse možnosti merijo na isti izid. Odgovarja na „kateri od teh načinov doseganja X je najboljša raba denarja?“ — *ne* pa na „ali se X sploh splača doseči?“ (za to je potrebna [analiza stroškov in koristi](../analiza-stroškov-in-koristi/)) in *ne* na „kako se X primerja z nepovezanimi prioritetami?“ (za to sta potrebni [analiza stroškov in koristnosti](../analiza-stroškov-in-koristnosti/) in splošni izid, kot je QALY).

## Matematika

Primerjalna statistika je [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/) v naravnih enotah:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Postopek: določite enoto izida; stroške vsake možnosti ocenite z iste [perspektive](../perspektiva-analize/) za isti [časovni horizont](../časovni-horizont/); izločite dominirane možnosti ([meja učinkovitosti](../dominiranost-in-meja-učinkovitosti/)); izračunajte inkrementalna razmerja vzdolž meje.

## Praktični primer

Trije načini za odkrivanje nediagnosticirane atrijske fibrilacije v populaciji 100.000 ljudi:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Ali se 5.556 £ na dodatni primer „splača“, je odvisno od vrednosti odkritega primera (poznejše preprečevanje kapi) — CEA možnosti razvrsti, odločitev o uvedbi pa potrebuje to zunanje vrednotenje. Opazite, da je *povprečni* strošek na primer pri nosljivi napravi (900 tisoč/610 = 1.475 £) videti dober; *inkrementalnih* 5.556 £ je poštena številka za odločitev o širitvi.

## Povezava s programskim inženirstvom

CEA je prava predloga, kadar imajo možnosti skupni izid: strošek na odpravljen nestabilen test pri treh pristopih k odpravi; strošek na preprečen incident med ponudniki opazljivosti; strošek na uspešno uvedbo med arhitekturami CI. Disciplina, ki jo vsiljuje — ena navedena enota izida, inkrementalna (ne povprečna) razmerja, dominirane možnosti izločene najprej —, pokonča večino slabih primerjav dobaviteljev, še preden se začne pogovor o ceni.

## Pasti

- **Primerjanje možnosti z različnimi izidi** („odkriti primeri“ proti „zadovoljstvu“) v eni CEA — za to je potrebna [analiza stroškov in posledic](../analiza-stroškov-in-posledic/) ali splošni izid.
- **Povprečna razmerja stroškovne učinkovitosti**, predstavljena tam, kjer so potrebna inkrementalna (zgornji primer nosljive naprave).
- **Enote izida, izbrane za laskanje**: „ustvarjena opozorila“ so učinek, ne izid; vztrajajte pri enotah, ki nosijo vrednost.

## Viri

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
