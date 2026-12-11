# Dominasyon at ang Hangganan ng Kahusayan

**Nadodomina** ang isang opsiyon kung may ibang opsiyong mas mura *at* mas marami ang naihahatid. Ang **hangganan ng kahusayan** (efficiency frontier) ang natitira matapos alisin ang mga nadodomina: ang hanay ng piliang kailangang magbayad nang higit para makakuha nang higit.

## Bakit ito mahalaga

Bago ang anumang debate tungkol sa hangganan o badyet, inaalis muna ng health technology assessment ang mga opsiyong hindi dapat piliin ninuman. Limang minutong gawain ang pagplot ng bawat opsiyon sa patag ng gastos laban sa epekto at pagguhit ng hangganan, at karaniwang napapatay nito ang kalahati ng shortlist. Pagkatapos, kinukuwenta ang mga paghahambing na incremental ([ICER](../incremental-cost-effectiveness-ratio/)) *sa hangganan lang*, bawat opsiyon laban sa sunod na pinakamurang hindi nadodomina — hindi kailanman laban sa "walang gagawin" kapag may mas mahusay na panggitnang opsiyon.

## Ang matematika

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Pamamaraan: ayusin ang mga opsiyon ayon sa epekto; alisin ang tahasang nadodomina; kuwentahin ang ICER ng magkakatabi; alisin ang opsiyong mas mataas ang ICER kaysa sa sunod na mas epektibong opsiyon (extended dominance); ulitin hanggang tuluy-tuloy na tumataas ang mga ICER.

## Halimbawang kinuwenta

Apat na opsiyon para bawasan ang di-nasipot na appointment (epekto = nabawing appointment/taon):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

**Tahasang nadodomina** ang mga tawag sa telepono ng SMS + AI triage (mas mahal, mas kaunti ang nababawi). Hangganan: wala → SMS → SMS + AI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

Tumataas ang ICER → balidong hangganan. Sa ~£160 na natitipid bawat nabawing appointment sa ospital (tingnan ang [rate ng di-pagsipot](../rate-ng-hindi-pagsipot/)), sulit gawin ang parehong hakbang; hindi dapat umabot sa komite ang panukalang phone bank.

## Kaugnayan sa software engineering

Gumawa ng parehong tsart para sa anumang pasya sa tool: gastos bawat taon sa isang axis, nasukat na kinalabasan (natipid na oras, naiwasang insidente, naipahintulot na deploy) sa kabila. Ang mga puntong nasa itaas-kaliwa ng hangganan ay inaalis bago pa magtalo tungkol sa badyet. Binabago nito ang pagpili ng vendor mula sa debate sa checklist ng feature tungo sa "nadodomina ka; tapos na ang pulong." Inilalantad din nito ang karaniwang gawi ng pagbili ng pinakamahal para sa maliit na dagdag — lehitimo lang kung ang incremental na presyo bawat incremental na yunit ay sadyang babayaran ng organisasyon.

## Mga patibong

- **Paghahambing ng lahat sa baseline** sa halip na sa sunod na opsiyon sa hangganan — pinabubango nito ang mahal sa pagtatago ng mas murang halos katumbas.
- **Markang iisang-dimensiyon** na nagtatago ng mahalaga; kung dalawang kinalabasan ang binibilang, pagsamahin nang maipagtatanggol (tingnan ang [cost-utility analysis](../cost-utility-analysis/)) o magpakita ng dalawang hangganan.
- **Pagkalimot sa kawalang-katiyakan**: maaaring magpalit ng puwesto ang mga opsiyong malapit sa hangganan sa ilalim ng [pagsusuri ng sensibilidad](../pagsusuri-ng-sensibilidad/).

## Mga sanggunian

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
