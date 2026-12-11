# Tehnični dolg

Tehnični dolg je implicitni prihodnji strošek priročnih preteklih odločitev v kodni bazi: dolgovano sanacijsko delo (**glavnica**) in stalna zavora, ki jo izvaja na dobavo (**obresti**). Metode kvantifikacije, kot je SQALE, ga iz prispodobe spremenijo v ovrednoteno obveznost.

## Zakaj je to pomembno

Nekvantificiran tehnični dolg je tarnanje; kvantificiran je poslovna utemeljitev. Panožna izhodišča (CAST Appmarq, 1.400 aplikacij / 550 milijonov vrstic): zgodovinsko ≈ **3,61 $ glavnice tehničnega dolga na vrstico kode**, tipične kodne baze pa nosijo razmerje dolga 15–20 % stroška ponovne gradnje, ob pogosto uporabljenem zdravem pragu ≤5 % (ocena „A“ v SonarQube). Zdravstvenoekonomski okvir se natančno prilega: dolg je *kronično stanje* — nezdravljen napreduje, njegove „obresti“ se obrestujejo kot počasnejša dobava in višje stopnje napak, sanacija pa za zmogljivost tekmuje z razvojem funkcij natanko tako, kot preventiva tekmuje z zdravljenjem.

## Matematika

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

Glavnica pove obveznost; **obresti** utemeljijo naložbo. Plačati 500 tisoč £ glavnice, da se izognete 40 tisoč £/leto obresti, je slaba kupčija; da se izognete 400 tisoč £/leto, odlična.

## Praktični primer

Integracijska plast kliničnih zapisov s 400 tisoč vrsticami: glavnica SQALE 3.800 ur × 75 £ = **285 tisoč £**; TDR ≈ 12 % (ocena C). Izmerjene obresti: ekipe, ki se dotikajo te plasti, imajo za 40 % daljše čase cikla in 2× večji delež neuspelih sprememb od izhodišča celotnega premoženja. Plast posrka 6.000 razvijalskih ur/leto:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

Ciljanje žarišč je pomembno: obresti dolga se zgostijo tam, kjer je pogostost sprememb × gostota dolga največja — sanacija redko dotaknjenega dolga ne kupi ničesar, kot zdravljenje stanja, ki ne bi nikoli napredovalo ([ekonomika preventive](../ekonomika-preventive/)).

## Povezava s programskim inženirstvom

Uvozi iz zdravstvene ekonomike, ki okrepijo argumente o tehničnem dolgu: premoženje prikažite kot **popis bremena** (v slogu [DALY](../leto-življenja-prilagojeno-nezmožnosti/) — kje so izgubljena zdrava inženirska leta?); odplačevanje pošteno utemeljite z matematiko napredovanja (običajno stroškovno učinkovito, ne stroške varčujoče); sanacijo najslabših sistemov utežite s [primanjkljajem po resnosti](../primanjkljaj-qaly-in-modifikatorji-resnosti/); velike predloge sanacije pa predložite z analizo odbitkov, ki prestane pravila [preprečenih poznejših stroškov](../preprečeni-poznejši-stroški/) — uteženo z verjetnostjo, diskontirano, šteto enkrat.

## Pasti

- **Poročanje le o glavnici**: velika strašljiva številka brez ocene obresti ne utemelji ničesar.
- **Dobesedno jemanje številk, ki jih ustvari orodje**: SQALE šteje kršitve pravil; spregleda arhitekturni dolg (dragi) in šteje malenkosti.
- **Utopija ničelnega dolga**: optimalna raven dolga ni nič — dolg je vzvod; vprašanje je obrestna mera.
- **„Prepis se vsemu izogne“**: predlogi prepisa morajo prestati ista pravila odbitkov — protidejstveni strošek, verjetnost, diskontiranje.

## Viri

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
