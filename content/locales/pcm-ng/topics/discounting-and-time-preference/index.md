# Discounting and Time Preference

Discounting dey change future costs and benefits to present value, because benefit today worth pass di same benefit in five years time.

## Why e dey important

Every health economics appraisal and every serious public-sector business case dey discount money wey spread over many years. UK HM Treasury Green Book make am compulsory to use 3.5% social time preference rate per year; NICE reference case dey discount both costs and health effects at 3.5% per year (with 1.5% rate outside di reference case for treatment wey nearly cure and get benefit over 30+ years). If your software business case claim "£5 million savings over 10 years," finance reviewer go ask for di discounted figure sharp sharp.

## Di maths

Present value of money wey go come for future:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

For constant annual benefit B over n years (annuity):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Example wey we work out

Your software dey save NHS trust £100,000 every year for 5 years, e start one year after go-live.

Total without discount: £500,000.

With 3.5% discount:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

Di honest headline na about £451,000, e be roughly 10% less pass di simple sum. Now suppose delivery delay by one year: every term go shift one year later, and di PV go drop to about £436,000 — dat na how discounting dey see [cost of delay](../cost-of-delay/).

## How e take connect with software engineering

- **To pay down tech debt and platform migration** dey promise benefits wey go come after many years; discount dem before you compare with work wey go pay back dis quarter.
- **Cost dey front, benefit dey back** na di normal shape of migration. Discounting dey punish dat shape, and e correct: e dey put price on di risk-free time value of committing capacity now for value later.
- **Claims of "savings for year 5"** deserve double doubt — dem don discount am heavily and e still uncertain well well (see [sensitivity analysis](../sensitivity-analysis/)).

## Mistakes wey pipol dey make

- **To discount cost but no discount benefit** (or di oda way) — di reference case dey discount both, at di same rate.
- **To use commercial rate (8–12%) for public sector case**, or 3.5% for venture-backed one. Match di rate to di pesin wey dey decide.
- **To confuse discounting with inflation.** Discounting dey apply to *real* values (wey don adjust for inflation); no do both for hidden way.

## Sources

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
