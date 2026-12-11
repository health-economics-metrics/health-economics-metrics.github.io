# Ekonomika diaľkového monitorovania pacientov

Ekonomika úhrad a kompenzácií nákladov pri monitorovaní pacientov doma: v USA definovaný príjmový zásobník kódov CPT; v národných zdravotných službách ekonomika zabránenia prijatiam a virtuálnych oddelení až po plnú náhradu v podobe **nemocnice doma**.

## Prečo na tom záleží

RPM je miesto, kde sa údaje zo zariadení stávajú účtovateľnou zdravotnou starostlivosťou. Štruktúra amerického Medicare (národné priemery 2025) je nezvyčajne explicitná:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

Compliantný pacientomesiac sa poskladá na zhruba **90–130 $ PMPM**. Na strane kompenzácií nákladov programy nemocnice doma (výnimka CMS Acute Hospital Care at Home: vyše 300 nemocníc) ukazujú ~1 800 – 3 000 $ úspory na epizódu oproti hospitalizácii pri nižšom počte opakovaných prijatí a infekcií — najjasnejší dôkaz, že monitorovanie plus virtuálna starostlivosť môže nahradiť najdrahší zdroj v systéme, personálom obsadené lôžko.

## Matematika

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## Riešený príklad

Americká prax zapíše 400 pacientov s hypertenziou; prah 16 dní splní v typickom mesiaci 70 %; minúty manažmentu sú zaznamenané pre 60 %:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

Zrkadlo v NHS: virtuálne oddelenie s 50 lôžkami pri obsadenosti 80 %, nahrádzajúce dni hospitalizácie s čistou úsporou 150 £/deň ≈ 50 × 0,8 × 365 × 150 ≈ **2,19 mil. £/rok** hrubého — oproti platforme, zariadeniam a komunitnému ošetrovateľskému tímu, ktorý ho obsluhuje.

## Súvislosť so softvérovým inžinierstvom

Platformy RPM sú zriedkavý produkt, kde sa **dostupnosť a spoľahlivosť synchronizácie priamo menia na príjem** (týždeň zlyhaných synchronizácií rozbije 16-dňovú bránu celej kohorte) a kde je auditovateľné sledovanie času (pravidlo 20 minút) funkciou prvej triedy, nie dodatočným nápadom. Stavajte na: panely dodržiavania po pacientoch, ktoré ukážu ohrozené účtovacie mesiace, kým sa dajú zachrániť; časovo označené stopy údajov odolné voči manipulácii (audity platiteľov sú bežné); a ladenie ekonomiky upozornení — každé upozornenie spotrebúva minúty monitorovacieho tímu, ktoré sú zároveň účtovanou jednotkou aj vzácnym zdrojom (voľbu prahu riadi [ekonomika skríningu](../ekonomika-skríningu/)).

## Úskalia

- **Zápis ≠ príjem**: rozhodujúcim číslom je podiel compliantných; modelujte ho, nepredpokladajte.
- **Americké kódy transplantované do prípadov NHS** — národné zdravotné služby kupujú zabránenie prijatiam, nie zásobníky CPT; použite druhý model.
- **Tvrdenia o kompenzácii pri priemerných nákladoch** za prijatia, ktorých fixné náklady zostávajú (pozri [hraničné a priemerné náklady](../hraničné-a-priemerné-náklady/)).
- **Nasýtenie monitorovacieho tímu**: objem upozornení rastie so zápisom; personálny riadok je záväzné obmedzenie, ktoré väčšina modelov vynecháva.

## Zdroje

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
