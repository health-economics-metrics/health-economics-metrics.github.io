# Opportunity Cost

Opportunity cost na di value of di best oda option wey you lef when you commit resource. For health system wey get fixed budget, if you spend £1 million on one tin, e mean say £1 million worth of health *no* go dey produced somewhere else.

## Why e dey important

Opportunity cost na di deepest idea for health economics, and na di one wey software engineers dey skip pass. Health budget dey fixed for any year, so nobody dey ever fund new technology from "extra" money — e dey push anoda tin comot. Di question wey payer dey really ask no be "dis tin good?" but "dis tin beta pass wetin di same money dey buy now?"

Na why cost-effectiveness threshold even dey at all: di threshold na estimate of di health wey money dey buy for di margin of di current system. See [how much pipol dey willing to pay](../willingness-to-pay-thresholds/).

## Di maths

No single formula dey; opportunity cost na way to dey compare tins:

```
Opportunity cost of choosing A = value of best forgone alternative B
Net gain from A = value(A) − value(B)
```

Di benchmark from real data: Claxton and im pipol (2015) estimate say NHS dey produce one QALY for about **£13,000** at di margin. So if you spend £13,000 on technology wey dey produce less pass one QALY, e dey make di nation health *worse*, even if di technology "dey work."

## Example wey we work out

NHS trust transformation budget fit fund only one of dis:

- **Option A**: e-rostering software — e dey save £400,000 every year for agency staff money.
- **Option B**: software for coordinating discharge — e dey save 2,000 bed days every year. At marginal cost of about £150 per bed day wey truly free, dat na £300,000 every year, plus earlier treatment for patients wey dey wait.

If you fund A, e mean say you don lef B. Di opportunity cost of A na B im £300,000 + benefit to patients; di *net* case for A na only di difference, no be A im big £400,000. Any business case wey compare proposal with "make we do nothing" instead of di best alternative dey blow im value pass how e be.

## How e take connect with software engineering

Engineering capacity na fixed budget too — na roadmap slots, no be pounds. Platform team wey fund tool A wey dey save engineer-hours at £500 per hour when tool B dey deliver di same at £200 per hour dey destroy capacity, exactly like health system wey fund £40,000/QALY drug dey push comot £13,000/QALY care. Di discipline dey transfer direct:

- Always name wetin you dey compare am with ("versus wetin?").
- Value engineer time based on wetin e for produce otherwise, no be only salary.
- Take "we still get budget remain" as di beginning of di analysis, no be di end.

## Mistakes wey pipol dey make

- **To compare with nothing.** Di correct comparator na di next-best use of di money, wey rarely be "do nothing."
- **To assume say saved time no get opportunity cost.** Time wey you save only get value if you use am do anoda valuable tin — see [savings wey dey release cash vs di ones wey no dey release am](../savings-wey-dey-release-cash-vs-di-ones-wey-no-dey-release-am/).
- **To ignore displacement.** "Di budget go expand make e fit" hardly ever be true for national health service inside di year.
- **To ignore which method dey value di resource wey comot.** For lost productivity specifically — from sickness, disability, or staff wey leave — see [human capital approach vs friction cost method](../human-capital-approach-vs-friction-cost-method/), di version of dis idea for productivity cost.

## Sources

- Claxton K, et al. "Methods for the estimation of the NICE cost effectiveness threshold." Health Technology Assessment 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/opportunity-cost/>
