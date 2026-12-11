# Analiza stroškov in posledic (CCA)

CCA predstavi stroške ob **razčlenjeni tabeli vseh izidov** — kliničnih, operativnih, izkustvenih —, ne da bi jih stisnila v eno razmerje ali oceno. Odločevalec kompromise tehta izrecno.

## Zakaj je to pomembno

CCA je po okviru standardov dokazov **prednostna ekonomska oblika NICE za večino tehnologij digitalnega zdravja**. Digitalni izdelki imajo raznovrstne učinke (prihranjeni čas, zadovoljstvo, manj neprihodov, majhne klinične pridobitve), ki se upirajo poštenemu seštevanju v eno številko QALY. Namesto da bi vsilila krhko sestavljenko, CCA pokaže celotno knjigo. Za večino poslovnih utemeljitev programske opreme je hkrati najbolj poštena in najbolj prepričljiva oblika, ker vsak deležnik najde svojo odločilno vrstico.

## Matematika

Formule za seštevanje namenoma ni. Rezultat je tabela:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Vsaka vrstica ohrani svoje enote. Pravila: vsaka posledica je vnaprej določena (brez izbiranja po rezultatih); povsod ista [perspektiva](../perspektiva-analize/) in [horizont](../časovni-horizont/); negotovost po vrsticah.

## Praktični primer

Digitalna platforma za predoperativno oceno v primerjavi s telefonskim postopkom, na leto, en zavod:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

Ni enotne ocene — a o odločitvi je lahko razmišljati: 85.000 £ kupi 5.600 sestrskih ur (≈ 15 £/uro, daleč pod katerim koli stroškom osebja), 82 preprečenih odpovedi (vsaka zapravi termin v operacijski dvorani, vreden ~1.200 £) in boljšo izkušnjo. Odbor tudi natanko vidi, česa *ne* dobi: nobenega uveljavljanega učinka na QALY ali umrljivost.

## Povezava s programskim inženirstvom

CCA je formalna različica uravnoteženega kazalnika, ki ga dober predlog platforme že uporablja: strošek ob metrikah DORA, ocenah DevEx, številu incidentov — nesešteto. Disciplina zdravstvene ekonomike, ki jo velja dodati: **vrstice določite vnaprej** (pred pilotom odločite, kaj šteje, da ne morete tiho opustiti metrike, ki se je poslabšala) in **pokažite neugodne vrstice** — CCA s samimi dobrimi novicami je trženje. CCA uporabite, kadar zagovorljive sestavljenke ni, kar je pri razvijalskih orodjih skoraj vedno.

## Pasti

- **Izbirane posledice** — verodostojnost oblike je odvisna od vnaprejšnje določitve.
- **Pretihotapljeno seštevanje**: barvno kodiranje ali „skupne ocene“ znova uvedejo poljubne uteži, ki se jim CCA skuša izogniti.
- **Ohromitev odločanja**: CCA potrebuje odločevalca, ki je pripravljen tehtati kompromise; dodajte priporočilo in utemeljitev.

## Viri

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
