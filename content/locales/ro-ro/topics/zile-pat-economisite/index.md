# Zile-pat economisite

O zi-pat este un pacient care ocupă un pat de spital timp de o zi. „Zile-pat economisite” — prin externare mai devreme, evitarea internării sau saloane virtuale — este beneficiul de bază al studiilor de caz digitale NHS și cel mai frecvent supraevaluat.

## De ce contează

Paturile sunt constrângerea care leagă îngrijirea acută: când se umplu, chirurgia electivă este anulată, ambulanțele stau la coadă, iar departamentul de urgență se blochează. Intervențiile care eliberează zile-pat au deci valoare reală — dar *felul* valorii depinde în întregime de ce se întâmplă cu patul eliberat. Directorii financiari au învățat să reducă drastic afirmațiile naive despre zile-pat; a face corect această aritmetică este un test de credibilitate.

## Matematica

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Costul mediu complet absorbit al unei zile-pat acute este adesea citat la peste 400 £ (National Cost Collection istoric ~350 £ pentru zile-pat în exces) — dar vedeți [cost marginal față de cost mediu](../cost-marginal-față-de-cost-mediu/): media nu este aproape niciodată economia.

## Exemplu lucrat

Un „salon virtual” de monitorizare la distanță permite ca 600 de pacienți/an să meargă acasă cu 2 zile mai devreme: 1.200 de zile-pat economisite.

- **Afirmație naivă**: 1.200 × 400 £ = 480.000 £. Greșit, dacă nu se închide un salon.
- **Afirmație onestă**: trustul reocupă paturile cu pacienți ortopedici electivi. 1.200 de zile-pat ÷ durată medie de 3 zile = 400 de episoade elective suplimentare la ~6.000 £ venit fiecare prin plata pe activitate = **2,4 mil. £ de activitate suplimentară finanțată** (minus costul marginal al tratării acestor pacienți), *plus* 400 de pacienți scoși de pe lista de așteptare. Costul de operare al salonului virtual (350.000 £) se scade din aceasta.

Capacitatea eliberată care este *refolosită* valorează adesea mai mult decât afirmația naivă în numerar — dar este un alt fel de valoare și trebuie etichetată ca atare ([numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/)).

## Legătura cu ingineria software

„Zilele-server economisite” se comportă identic. Dezafectarea mediilor mereu pornite eliberează numerar doar când instanțele sunt oprite sau rezervările expiră; capacitatea reabsorbită în pool valorează costul ei marginal (~0 pe cheltuiala deja angajată). Disciplina paralelă: pentru fiecare economie revendicată, numiți *mecanismul* — oprită, reumplută cu muncă valoroasă sau evaporată. Software-ul care reduce durata spitalizării (coordonarea externărilor, monitorizare la distanță, timpul de răspuns al diagnosticelor) ar trebui să modeleze toate cele trei scenarii și să lase trustul să aleagă pe fiecare salon.

## Capcane

- **Evaluarea la cost mediu** a capacității marginale — eroarea canonică.
- **Dubla numărare**: zile-pat economisite *și* internări evitate *și* reducerea listei de așteptare din același pat eliberat.
- **Presupunerea că zilele economisite sunt cele scumpe**: zilele economisite la finalul șederii sunt cele mai ieftine (cu necesar redus de îngrijire).

## Surse

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
