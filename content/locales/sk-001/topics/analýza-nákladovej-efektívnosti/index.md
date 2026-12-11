# Analýza nákladovej efektívnosti (CEA)

CEA porovnáva náklady alternatívnych intervencií oproti jedinému výsledku meranému v **prirodzených jednotkách** — roky života, zistené prípady, odvrátené prijatia, mmHg zníženého krvného tlaku. Jej výstupom sú náklady na jednotku výsledku.

## Prečo na tom záleží

CEA je pracovný kôň porovnávania, keď všetky možnosti cielia na ten istý výsledok. Odpovedá na otázku „ktorý z týchto spôsobov dosiahnutia X je najlepším využitím peňazí?“ — ale *nie* na „oplatí sa X vôbec dosahovať?“ (na to treba [analýzu nákladov a prínosov](../analýza-nákladov-a-prínosov/)) a *nie* na „ako sa X porovnáva s nesúvisiacimi prioritami?“ (na to treba [analýzu nákladov a úžitku](../analýza-nákladov-a-úžitku/) a generický výsledok ako QALY).

## Matematika

Porovnávacou štatistikou je [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) v prirodzených jednotkách:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Postup: definujte jednotku výsledku; všetky možnosti oceňte z tej istej [perspektívy](../perspektíva-analýzy/) za rovnaký [časový horizont](../časový-horizont/); odstráňte dominované možnosti ([hranica efektívnosti](../dominancia-a-hranica-efektívnosti/)); vypočítajte prírastkové pomery pozdĺž hranice.

## Riešený príklad

Tri spôsoby, ako nájsť nediagnostikovanú fibriláciu predsiení v populácii 100 000 ľudí:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Či sa 5 556 £ za dodatočný prípad „oplatí“, závisí od hodnoty nájdeného prípadu (následná prevencia mozgovej príhody) — CEA možnosti zoradí, ale rozhodnutie o prijatí potrebuje toto vonkajšie ocenenie. Všimnite si, že *priemerné* náklady na prípad pri nositeľnom zariadení (900 tis./610 = 1 475 £) vyzerajú dobre; *prírastkových* 5 556 £ je poctivé číslo pre rozhodnutie o rozšírení.

## Súvislosť so softvérovým inžinierstvom

CEA je správna šablóna vždy, keď možnosti majú spoločný výsledok: náklady na odstránený nestabilný test pri troch prístupoch k náprave; náklady na odvrátený incident medzi dodávateľmi observability; náklady na úspešné nasadenie medzi architektúrami CI. Disciplína, ktorú vynucuje — jedna priznaná jednotka výsledku, prírastkové (nie priemerné) pomery, dominované možnosti vyradené najprv —, zlikviduje väčšinu zlých porovnaní dodávateľov ešte pred rokovaním o cene.

## Úskalia

- **Porovnávanie možností s rôznymi výsledkami** („nájdené prípady“ oproti „spokojnosti“) v jednej CEA — na to treba [analýzu nákladov a dôsledkov](../analýza-nákladov-a-dôsledkov/) alebo generický výsledok.
- **Priemerné pomery nákladovej efektívnosti** tam, kde treba prírastkové (príklad s nositeľným zariadením vyššie).
- **Jednotky výsledku vybrané na lichotenie**: „vygenerované upozornenia“ sú výstup, nie výsledok; trvajte na jednotkách, ktoré nesú hodnotu.

## Zdroje

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
