# Iffrankar Iebes li Jinħeles bħala Flus (Difiża kontra d-Defiċit)

L-iffrankar iebes li jinħeles bħala flus huwa linji ta' spejjeż li sptar jista' b'mod attiv **iħassar mill-baġit tax-xahar li jmiss** minħabba s-softwer tiegħek. Għal accountant finanzjarju strett — u għal trust f'defiċit — din hija l-unika klassi ta' benefiċċju li tgħodd bis-sħiħ.

## Għaliex huwa importanti

Ħafna trusts tan-NHS joperaw taħt pjanijiet ta' rkupru tad-defiċit bi skrutinju intens ta' kull linja ta' nfiq. F'dak l-ambjent, il-benefiċċji ta' kapaċità u t-titjib fil-kwalità — reali kemm huma — ma jagħlqux il-vojt; flus biss jagħmlu dan. Prodott tas-softwer li jista' jipprova li jħassar linji tal-baġit huwa *jiffinanzja lilu nnifsu mill-perspettiva tas-CFO*, li jittrasforma l-akkwist: il-konversazzjoni tieqaf tkun "nistgħu naffordjawh?" u ssir "nistgħu naffordjaw li ma nagħmluhx?". Din it-tema hija t-tarf li jħares lejn id-defiċit ta' [flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/).

## Il-matematika

L-aktar mira affidabbli ta' flus iebsin tan-NHS hija l-**persunal temporanju b'rata primjum**. It-trusts ikopru vojt b'persunal intern "Bank" (imħallas b'rati bejn wieħed u ieħor standard) u persunal estern "Agency" (spiss 2–3× ir-rati ta' Agenda for Change, b'limitu iżda ta' spiss miksur għal rwoli skarsi).

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## Eżempju maħdum

Infermiera Band 6 titlef ~siegħa għal kull xift għal piż amministrattiv; id-dokumentazzjoni regolarment tfur lil hinn mit-tmiem tax-xift f'overtime, u s-swali jibbukkjaw kopertura Bank żejda biex jaqdfu d-dokumentazzjoni.

Is-softwer jirritorna dik is-siegħa lix-xift skedat fuq 300 infermiera:

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

Kull lira hija awditjabbli kontra s-sistemi tar-rostering elettroniku u tal-payroll — li huwa eżattament kif il-benefiċċju għandu jiġi ppruvat, kull xahar, permezz tal-[realizzazzjoni tal-benefiċċji](../ir-realizzazzjoni-tal-benefiċċji/). (Mudelli ppubblikati tal-forza tax-xogħol tan-NHS iddikjaraw proporzjonijiet għoljin sa £11+ iffrankati għal kull £1 minfuqa fuq dan il-mekkaniżmu; ittratta kwalunkwe proporzjon bħal dan bħala ipoteżi għad-data tar-rostering tat-trust *tiegħek*, mhux fatt portabbli.)

## Rabta mal-inġinerija tas-softwer

L-ekwivalenti fl-inġinerija tal-primjum tal-aġenzija huma x-xirjiet ta' dwejjaq tal-organizzazzjoni stess: rati ta' kuljum ta' kuntratturi li jkopru vojt fil-kunsinna, overtime mmexxi minn inċidenti, kuntratti ta' appoġġ mgħaġġel, u paniku tal-prezz spot tal-cloud. Softwer tal-produttività li jiddikjara flus iebsin għandu jimmira dawk il-linji bl-istess dixxiplina — semmi l-linja tal-baġit, is-sid, u x-xahar li tiċkien. Kull ħaġa oħra li jagħti hija kapaċità ([kapaċità li tiġġenera valur](../il-kapaċità-li-tiġġenera-valur/)) jew kwalità: reali, ta' valur, u differenti.

## Nases komuni

- **Issejjaħ il-kapaċità "ffrankar"** — il-qattiel immedjat tal-kredibbiltà mal-finanzi; ara t-tassonomija f'[flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/).
- **Proporzjonijiet tal-mudell tal-bejjiegħ ippreżentati bħala fatt lokali** (il-problema ta' £11:£1) — erġa' ibni l-mudell fuq id-data tar-rostering tat-trust stess.
- **Konfużjoni bejn darba u rikorrenti**: kuntratt ikkanċellat jiffranka l-valur tiegħu darba fis-sena, mhux darba; post imħassar jiffranka s-salarju biss sakemm jibqa' mħassar.

## Sorsi

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
