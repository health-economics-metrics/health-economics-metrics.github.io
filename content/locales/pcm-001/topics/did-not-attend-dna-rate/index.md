# Did-Not-Attend (DNA) Rate

DNA rate na di percentage of booked appointments where di patient no come and no cancel. Dem don pay for di clinician, di room, and di slot; nothing happen. Na di purest waste metric for healthcare — and one of di ones wey software fit fix pass.

## Why e dey important

NHS England figures (2019): missed GP appointments pass 15 million per year at ~£30 each — over **£216M per year** — and hospital outpatient DNAs dey around 8M per year (~6.4% of appointments) at average of ~**£160** per missed slot. Because di marginal cost of reminder na few pennies and di value wey you recover na fully staffed clinical slot, DNA reduction get some of di best ROI arithmetic for digital health, na why SMS reminders, easy rebooking, and predictive overbooking dey among di first digital health wins wey dem prove.

## Di maths

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Example wey we work out

Outpatient department: 200,000 appointments per year, DNA rate 8%. Reminder plus rebooking service (SMS with one-tap rebook, transport info, accessible formats) cut DNAs to 5.5%.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Di effect size (2.5 points) realistic: reminder RCTs dey consistently show 25–40% relative DNA reduction.

## How e take connect with software engineering

- **Dis na scheduling systems problem**: reminders, self-service rebooking, auto backfill of waiting list from cancellations, and no-show prediction models wey drive targeted double booking. Each na ordinary software engineering with unusually sharp economic case.
- **Di engineering version**: no-shows for reserved capacity — CI slots wey dem book but dey idle, reserved cloud capacity, meeting rooms, interview panels. Di economics transfer: cheap automatic nudge (or auto-release of reservations wey nobody use) dey recover expensive committed capacity.
- **Prediction ethics preview**: no-show models wey dem train on attendance data dey encode deprivation and access barriers; to use dem to *push down* pipol wey likely no go attend dey increase inequality, to use dem to *support* attendance (transport help, telephone alternatives) dey reduce am. See [reach and equity](../reach-and-equity/).

## Mistakes wey pipol dey make

- **To count cancelled-and-rebooked as recovered value twice.**
- **To value recovered slots wey dem no refill** — empty slot wey you send reminder for still empty.
- **To chase DNA reach zero**: di last points of DNA na patients wey dey face real barriers; punishing approach (to discharge pesin after N DNAs) dey cut di metric by abandoning di patients.

## Sources

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
