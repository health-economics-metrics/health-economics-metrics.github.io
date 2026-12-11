# Okrnjenost delovne produktivnosti in dejavnosti (WPAI)

WPAI je validiran samoocenjevalni vprašalnik (Reilly, Zbrozek, Dasbach, 1993), ki meri, koliko zdravstvena težava vpliva na plačano delo in vsakdanje dejavnosti, običajno v zadnjih 7 dneh. Izgubo razdeli na *absentizem* — dobesedno zamujeni delovni čas — in *prezentizem* — zmanjšano produktivnost ob fizični prisotnosti na delu; drugi je običajno večji in bolj skrit del stroškov.

## Zakaj je to pomembno

Preprosto štetje bolniških dni vidi le absentizem. Klinik ali delavec z znanjem, ki si nikoli ne vzame prostega dne, a zaradi kronične bolezni dela s 60 % zmogljivosti, v evidenco odsotnosti ne prispeva nič, hkrati pa povzroča veliko, resnično izgubo produktivnosti — WPAI je zasnovan prav za to, da ta nevidni strošek pokaže. Ker gre za validiran instrument in ne za po meri narejeno anketo, so njegovi rezultati uporabni v paketih dokazov o [izidih po poročanju bolnikov](../izidi-o-katerih-poročajo-bolniki/) in v študijah stroškov bolezni, ne da bi moral recenzent mero znova validirati. Kot samoocenjevalni instrument je tudi sam oblika PROM, od drugih pa se loči predvsem po osredotočenosti na delo in dejavnosti namesto na simptome ali kakovost življenja.

## Matematika

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Formula za skupno okrnjenost namenoma ni preprosta vsota: neposredno seštevanje obeh odstotkov bi lahko preseglo 100 %, zato se prezentizem uporabi le na *preostalem* (neodsotnem) deležu delovnega časa.

## Praktični primer

Zaposleni z migreno poroča, da je imel v tednu predvidenih 40 ur, a je 4 ure zamudil:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

Posebej na vprašalniku WPAI vpliv na produktivnost med delom oceni s 3 od 10, torej `Presenteeism% = 30%` (ta korak je surov odgovor iz vprašalnika, ne nekaj, izpeljanega iz drugih številk):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

Za 5-dnevni teden z zaslužkom 800 £ (160 £/dan):

```
Productivity cost = 37/100 × 800 = £296
```

Opazite, da bi naivno štetje bolniških dni zabeležilo le 4 zamujene ure (10 %) — prezentizem po upoštevanju resnično okrnjenost skoraj potroji.

## Povezava s programskim inženirstvom

To se neposredno preslika v metrike zdravja inženirskih ekip:

- **Absentizem** so bolniški dopust in dopust — viden, že spremljan in lahek del.
- **Prezentizem** je izgoreli ali s preklapljanjem konteksta preobremenjeni inženir, ki je na vsakem stoječem sestanku, a deluje z zmanjšano zmogljivostjo — običajno večji in bolj skrit strošek, neviden v podatkih o številu zaposlenih ali prisotnosti. Namesto tega se pokaže kot manjša prepustnost v [DORA](../metrike-dora/) in [metrikah toka](../metrike-toka/) ali kot počasnejše reševanje prav tistega [tehničnega dolga](../tehnični-dolg/), katerega „obresti“ okrnjenost še poglabljajo.
- Inženirski nauk je enak kliničnemu: če merite le odsotnost in to imenujete „izguba produktivnosti“, sistematično podcenite resnični strošek, ker spregledate vse, ki so prisotni, a okrnjeni.

## Pasti

- **Pristranskost spomina pri samoporočanju.** Sedemdnevno okno spominjanja je podvrženo istim popačenjem kot vsako retrospektivno samoporočanje.
- **Obravnavanje lestvice prezentizma 0–10 kot prave fizikalne meritve.** Je ordinalna, pridobljena s samooceno, ne validirana fizikalna količina — obravnavanje razlik na njej kot strogo linearnih ali intervalnih je modelska priročnost, ne validirano fizikalno dejstvo.
- **Združevanje rezultatov med različicami WPAI.** WPAI ima več različic za posamezna stanja — WPAI:GH (splošno zdravje), WPAI:SHP (določena zdravstvena težava) in različice za posamezne bolezni — in rezultatov različnih različic ne smete združevati ali primerjati, ne da bi najprej preverili, da gre za isto različico instrumenta.

## Viri

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
