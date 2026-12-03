# Diplomatic Liberty — Yangilangan Rasmiy Veb-sayt Loyihasi

Ushbu loyiha **Jahon iqtisodiyoti va diplomatiya universiteti (JIDU / UWED)** qoshidagi **«Diplomatic Liberty»** talabalar klubi uchun yangilangan dizayn va **Google Forms** integratsiyasiga ega modulli veb-saytdir.

## Papka Tuzilmasi

```text
Diplomatic-Liberty-Website/
├── index.html                  # Asosiy sahifa tuzilmasi
├── css/
│   ├── variables.css           # Ranglar palitrasi (#0B1F3A, #6E1D2F, #C5A059) va shriftlar
│   └── style.css               # Yangilangan dizayn stillari va mobil moslashuv
├── js/
│   ├── data.js                 # Google Form sozlamalari, hamkor logotiplar, vazirliklar va jamoa
│   └── main.js                 # Interaktiv funksiyalar va Google Formaga to'g'ridan-to'g'ri yuborish
├── assets/
│   ├── logos/                  # Klub va hamkorlar logotiplari
│   │   ├── diplomatic-liberty.jpg
│   │   ├── jidu-yoshlar-ittifoqi.png
│   │   ├── jidu-university.png
│   │   ├── uwed-students-council.png
│   │   └── logo-placeholder.svg
│   └── team/                   # Jamoa a'zolari rasmlari
│       └── avatar-placeholder.svg
└── README.md                   # Ushbu qo'llanma
```

## Google Formani Ulash Tartibi (Volontyorlik Arizalari Uchun)

1. [Google Forms](https://docs.google.com/forms) da volontyorlik anketasini yarating (7 ta maydon: *F.I.Sh., Fakultet/OTM, Bosqich, Kontakt, Vazirlik, Ko'nikmalar, Motivatsiya*).
2. Formaning yuqori o'ng burchagidagi **⋮ → Get pre-filled link** tugmasini bosing, maydonlarga namuna matn kiritib **Get link** ni bosing.
3. Saytdagi **«Google Form sozlash»** tugmasini bosib olingan havolani joylashtiring — tizim `formResponse` manzili va barcha `entry.XXXXXXX` kodlarini avtomatik ajratib oladi.
4. Doimiy saqlash uchun hosil bo'lgan `googleForm: { ... }` kodini `js/data.js` fayliga nusxalab qo'ying. Shundan so'ng saytda to'ldirilgan har bir ariza to'g'ridan-to'g'ri Google Form (va Google Sheets) jadvaliga kelib tushadi.
