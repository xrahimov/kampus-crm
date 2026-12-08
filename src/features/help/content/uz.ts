import type { HelpContent } from "./types";

export const uz: HelpContent = {
  audiences: {
    CEO: {
      title: "CEO",
      summary:
        "O‘quv markazining egasi; barcha filiallarni, barcha raqamlarni va barcha sozlamalarni ko‘radi.",
      startHere:
        "Siz hammasini ko‘rasiz: pulni, har bir filialni, har bir xodimni va har bir sozlamani. Kunning raqamlarini o‘qish uchun bosh sahifadan boshlang, oy uchun esa Moliya va Hisobotlarga o‘ting. Sozlamalar, Xodimlar va Integratsiyalar bir marta sozlanadi va kamdan-kam o‘zgartiriladi.",
    },
    BRANCH_MANAGER: {
      title: "Filial menejeri",
      summary:
        "Bitta filialni kundalik boshqaradi: lidlar, guruhlar, o‘quvchilar, to‘lovlar va filial moliyasi.",
      startHere:
        "Sizning kuningiz Lidlar, Guruhlar va O‘quvchilar orqali o‘tadi. Shuningdek to‘lov qabul qilishingiz, chiqimlarni kiritishingiz, filialingizning moliya ko‘rsatkichlarini ko‘rishingiz va ish haqini hisoblashingiz mumkin. Bir nechta filialni boshqarsangiz, filialni yuqori paneldan almashtiring.",
    },
    ADMIN: {
      title: "Admin",
      summary:
        "Qabulxonada ishlaydi: lidlarga javob beradi, guruhlarni to‘ldiradi, o‘quvchilarni ro‘yxatga oladi va to‘lov qabul qiladi.",
      startHere:
        "Ishingizning ko‘p qismi Lidlar, Guruhlar va O‘quvchilarda, shuningdek yuqori paneldagi to‘lov tugmasida. Siz imtihon o‘tkazishingiz, SMS yuborishingiz, coin berishingiz hamda Sozlamalarda kurslar, xonalar va maktablarni yuritishingiz ham mumkin.",
    },
    CASHIER: {
      title: "Kassir",
      summary:
        "To‘lov qabul qiladi, chek chiqaradi, chiqimlarni kiritadi va kim qarzdorligini kuzatadi.",
      startHere:
        "Har bir to‘lov uchun yuqori paneldagi to‘lov tugmasidan foydalaning. Bosh sahifada qarzdorlar va to‘lovi yaqin o‘quvchilar ko‘rinadi; Moliyada chiqimlar, kirimlar va ish haqi; Hisobotlarda oyning to‘lovlari.",
    },
    TEACHER: {
      title: "O‘qituvchi",
      summary:
        "Guruhlarga dars beradi: davomat qiladi, baho va uy vazifasi qo‘yadi, materiallar ulashadi va video darslar o‘tkazadi.",
      startHere:
        "Sizga kerak bo‘lgan hamma narsa guruhingiz sahifasida: davomat, baholar, uy vazifasi, materiallar, testlar, coinlar va video dars. “Guruhga dars berish” maqolasidan boshlang; u bitta darsni boshidan oxirigacha kuzatib boradi.",
    },
    STUDENT: {
      title: "O‘quvchi",
      summary:
        "Parolsiz, shaxsiy havola orqali darslarga qo‘shiladi hamda progress, uy vazifasi va to‘lovlarni kuzatadi.",
      startHere:
        "O‘quv markazingiz sizga shaxsiy havola yuboradi. Uni telefon yoki kompyuterda oching va saqlab qo‘ying: bu video darslar, uy vazifasi, materiallar, baholar va to‘lovlar uchun sizning sahifangiz. Hech narsa o‘rnatish shart emas va eslab qoladigan parol yo‘q.",
    },
  },
  articles: {
    gettingStarted: {
      title: "Ishni boshlash",
      summary:
        "Tizimga kirish, tizimda yo‘l topish va har bir sahifada takrorlanadigan boshqaruv elementlari.",
      sections: {
        signIn: {
          title: "Tizimga kirish",
          body: [
            "Administrator sizni Kampusga telefon raqamingiz bilan qo‘shadi. Kampusni kompyuter, planshet yoki telefondagi brauzerda oching; hech narsa o‘rnatish kerak emas. **Birinchi marta Telegramdan kelgan kod bilan kirasiz.** Shundan so‘ng parol tanlaysiz va keyin telefon raqami bilan parol yetarli bo‘ladi.",
            {
              steps: [
                "Kirish sahifasida telefon raqamingizni +998 90 123 45 67 ko‘rinishida yozing va **Telegramdan kod olish** ni bosing.",
                "Telegramda sahifada ko‘rsatilgan botni oching, **Start** ni, keyin **Raqamimni yuborish** ni bosing. Bu faqat birinchi marta kerak va raqam xodim kartangizdagi raqam bilan bir xil bo‘lishi lozim.",
                "Bot shu chatga olti xonali kod yuboradi. Uni kirish sahifasiga yozing va **Tasdiqlash** ni bosing.",
                "Kampus parol tanlashni taklif qiladi. Parolni saqlang yoki **Hozir emas** ni bosib, uni keyinroq ismingiz → Mening hisobim bo‘limida tanlang.",
              ],
            },
            "**Telefon raqam va parol.** Parolingiz bo‘lgach, telefon raqamingiz va parolingizni yozib, **Kirish** tugmasini bosing. Parol noto‘g‘ri bo‘lsa, sahifa buni aytadi; ketma-ket bir necha noto‘g‘ri urinishdan so‘ng kirish qisqa vaqtga to‘xtatiladi. Telegram orqali birinchi marta kirmaguningizcha parol hech narsani ochmaydi: sahifa kod olishni so‘raydi. Telegram kodi keyin ham, xohlagan paytingizda ishlayveradi.",
            "Tizimdan chiqish uchun yuqori o‘ng burchakdagi ismingizni oching va **Chiqish** ni tanlang. Umumiy kompyuterlarda buni albatta qiling.",
            {
              note: "Parolni unutdingizmi? Telegram kodi bilan kiring, ismingiz → Mening hisobim bo‘limini oching va yangi parol qo‘ying; eski parol so‘ralmaydi. Kampus raqamingizni hali bilmasa, koddan keyin sahifa kimligingizni so‘raydi va markazingizga so‘rov yuboradi; menejer sizni kiritgach kirasiz.",
            },
          ],
        },
        layout: {
          title: "Sahifa tuzilishi",
          body: [
            "Chapdagi to‘q rangli yon panelda siz ishlatishingiz mumkin bo‘lgan bo‘limlar turadi: Bosh sahifa, Lidlar, O‘qituvchilar, Guruhlar, O‘quvchilar, Imtihonlar, Sozlamalar, Moliya va Hisobotlar. Huquqi kamroq odamlar kamroq bo‘limni ko‘radi. Telefonda yon panel yuqori chap burchakdagi menyu tugmasi ostiga yashirinadi.",
            "Yuqori panelda har bir sahifada ishlaydigan boshqaruv elementlari turadi: qidiruv maydoni, **To‘lov** tugmasi, filial tanlovi, til, xabarnomalar qo‘ng‘irog‘i va ismingiz.",
            "Ro‘yxatlar hamma joyda bir xil ishlaydi: qidiruv maydoni yozgan sayin saralaydi, ustun sarlavhalari bosilganda tartiblaydi, filtrlar jadval ustida turadi va uzun ro‘yxatlar pastda sahifalarga bo‘linadi. Ko‘p ro‘yxatlarda ko‘rib turganingizni yuklab oladigan **Excel** tugmasi bor.",
          ],
        },
        search: {
          title: "O‘quvchi, lid yoki guruhni topish",
          body: [
            "Yuqori paneldagi qidiruv maydoniga ismning ikki yoki undan ko‘p harfini yoki telefon raqamning bir qismini yozing. Mos keladigan o‘quvchilar, lidlar va guruhlar yozgan sayin paydo bo‘ladi. Ochish uchun Enter ni bosing yoki natijani bosing.",
            "Qidiruv faqat sizga ruxsat berilgan filiallarni qamrab oladi. Sahifa ichida uning ro‘yxatini saralash uchun o‘sha sahifaning o‘z qidiruv maydonidan foydalaning.",
          ],
        },
        branchAndLanguage: {
          title: "Filial va til",
          body: [
            "Har bir kurs, xona, guruh va o‘quvchi biror filialga tegishli. Yuqori paneldagi filial tanlovi sahifalar qaysi filialni ko‘rsatishini belgilaydi. Butun tashkilotni ko‘ra oladigan odamlar **Barcha filiallar** ni ham tanlashi mumkin.",
            "Til tugmasi o‘zbek, rus va ingliz tillari orasida almashtiradi. Tanlov faqat sizniki va keyingi tashrifingizgacha saqlanadi. Sanalar, pul va Excel fayllari siz tanlagan tilga mos bo‘ladi.",
            "Yonidagi mavzu tugmasi **Yorug‘**, **Qorong‘i** va **Qurilmadagidek** ni taklif qiladi: oxirgisi telefon yoki kompyuterga ergashadi, shunda kechqurun qurilma qorayganda ilova ham qorayadi. Tanlov shu qurilmada, kirish sahifasida va o‘quvchilar sahifalarida ham saqlanadi; cheklar va beyjlar doim yorug‘ chop etiladi.",
            "Telefonda yuqori paneldagi filial va til tugmalari faqat belgi ko‘rinishida turadi; nomlarni ko‘rish uchun bosing. Sahifalar, hisoblagichlar va grafiklar ochilganda biroz harakatlanadi: sahifa joyiga ohista tushadi, Bosh sahifadagi raqamlar aylanib chiqadi, siz bosgan ism o‘z sahifasining sarlavhasiga ko‘chadi, keyingi sahifa yuklanayotganda esa logotipdagi yulduz aylanadi. Harakatsiz ekran sizga qulayroq bo‘lsa, telefon yoki kompyuteringizning maxsus imkoniyatlar sozlamalarida **Harakatni kamaytirish** ni yoqing, Kampus bularning barchasini darhol to‘xtatadi.",
          ],
        },
        notifications: {
          title: "Xabarnomalar",
          body: [
            "Yuqori paneldagi qo‘ng‘iroq nechta o‘qilmagan xabaringiz borligini ko‘rsatadi: qabul qilingan to‘lov, veb-formadan kelgan yangi lid, bugun qarzdor bo‘lgan o‘quvchilar, tug‘ilgan kunlar. Oxirgilarini ko‘rish uchun qo‘ng‘iroqni bosing, o‘qilmaganlar filtri bilan to‘liq ro‘yxat uchun esa **Barcha xabarnomalarni ko‘rish** ni bosing.",
          ],
        },
        summary: {
          title: "Kunlik xulosangiz",
          body: [
            "Kampus'ni kun davomida birinchi marta ochganingizda, o‘ng pastki burchakda siz uchun tayyorlangan xulosa paneli ochiladi. Direktor butun markazni, filial menejeri o‘z filialini, o‘qituvchi o‘z guruhlarini ko‘radi. Hech kim o‘zi ocha olmaydigan sahifaning raqamlarini ko‘rmaydi.",
            "Avval **Xulosa** keladi: eng muhim narsalar haqida uchtadan beshtagacha qisqa satr, har biri belgi bilan: yaxshi xabar, e’tibor berish kerak yoki muammo. Pastida xulosa yozilgan raqamlar turadi. Ofis qabul qilingan to‘lovlar, o‘tilgan darslar, kelmaganlar, davomat qilinmagan o‘quvchilar, yangi lidlar va bog‘lanilmagan lidlar, yangi kelgan va ketgan o‘quvchilar hamda qarzdorlarni ko‘radi; bir nechta filiali bor markazda har bir filial uchun alohida satr ham bo‘ladi. O‘qituvchi bugungi darslarni, o‘tilgan darslarni, kim kelmaganini, davomat qilinmagan o‘quvchilarni, tekshiriladigan uy vazifalarini va kelmay qo‘yganlarni ko‘radi. Raqam nomini bossangiz, u bilan ishlash mumkin bo‘lgan sahifa ochiladi.",
            {
              steps: [
                "Yuqorida **Kecha**, **Bugun** yoki **7 kun** ni tanlang.",
                "Ham boshqarsangiz, ham dars bersangiz, **Markaz** va **Guruhlarim** o‘rtasida almashing.",
                "Xulosani yopish uchun **Tushunarli** ni bosing. Shu kuni u boshqa o‘zi ochilmaydi.",
                "O‘zingiz ochishni xohlasangiz, **Kuniga bir marta o‘zi ochilsin** ni o‘chiring.",
                "Telefondagi ilovadan ochilgan sahifa ustida xulosa o‘zi ochilmaydi; uni burchakdagi tugma ochadi.",
              ],
            },
            {
              note: "Raqamlarni har doim Kampus o‘zi sanaydi. Sozlamalar → Integratsiyalar → AI yordamchi bo‘limida Anthropic kaliti bo‘lsa, xulosani shu raqamlar asosida Claude yozadi va u saqlanadi: faqat raqamlar o‘zgargandan keyin qayta yoziladi, bugungi kun uchun yarim soatda ko‘pi bilan bir marta, boshqa davrlar uchun uch soatda bir marta. Kalitsiz Kampus o‘z qoidalari bo‘yicha oddiy satrlar yozadi.",
            },
          ],
        },
        assistantButton: {
          title: "Yordamchi tugmasi",
          body: [
            "O‘ng pastki burchakdagi uchqunli dumaloq tugma har bir sahifada bor. Panelni qayta ochish uchun uni bosing: **Xulosa** xulosangizni ko‘rsatadi, **So‘rash** esa turgan sahifangizdan chiqmasdan savol berish imkonini beradi. Tugma atrofidagi halqa bugungi xulosa hali ochilmaganini bildiradi.",
            "**So‘rash** bo‘limida savol yozing yoki tavsiyalardan birini bosing. Ofis kim qarzdorligini yoki bu oy qancha tushum bo‘lganini so‘rashi mumkin. O‘qituvchi bugun qaysi darslari borligini, qaysi uy vazifalari tekshirishni kutayotganini yoki guruhlarida kim kelmaganini so‘rashi, shuningdek dars uchun mashq yoki ota-onalarga xabar tuzdirishi mumkin. Yordamchi faqat rolingizga ruxsat etilgan narsalarni ko‘radi va ma’lumotlarni hech qachon o‘zgartirmaydi.",
            "Suhbat yon menyudagi **Yordamchi** sahifasidagi suhbatning o‘zi; **Sahifa qilib ochish** sizni o‘sha yerga olib boradi. Panelni yopish uchun Esc yoki dumaloq tugmani bosing.",
          ],
        },
        roles: {
          title: "Kim nima qila oladi",
          body: [
            "Rolingiz nimani ko‘rishingizni va nimani o‘zgartira olishingizni belgilaydi. CEO hammasini ko‘radi; filial menejeri bitta filialni boshqaradi; admin lidlar, guruhlar, o‘quvchilar va to‘lovlar bilan ishlaydi; kassir to‘lov qabul qiladi va moliyani yuritadi; o‘qituvchilar faqat o‘z guruhlarini ko‘radi.",
            "Rolingizga ruxsat berilmagan sahifani ochsangiz, u **Ruxsat yo‘q** deb yozadi. Huquq kerak bo‘lsa, administratoringizdan so‘rang; rollar Sozlamalar → Rollar bo‘limida sozlanadi.",
          ],
        },
        views: {
          title: "O‘qituvchi ko‘rinishi va almashtirgich",
          body: [
            "Agar siz dars bersangiz va yana bir rolingiz bo‘lsa, masalan «O‘qituvchi» va «Filial menejeri», sahifa tepasida ikkala rolingiz yozilgan almashtirgich chiqadi. **O‘qituvchi** tomoni faqat dars uchun keragini ko‘rsatadi: video dars tugmasi bilan keyingi darsingiz, kun darslari, tekshiriladigan uy vazifalari, o‘z guruhlaringiz va o‘quvchilaringiz. Ikkinchi tomon boshqa rolingiz nomi bilan ataladi va o‘sha rolga ruxsat etilgan hamma narsani ko‘rsatadi: lidlar, to‘lovlar, moliya, hisobotlar va sozlamalar.",
            {
              steps: [
                "Almashtirgichda **O‘qituvchi**ni bosing. Kampus «Bugun» sahifasini ochadi, menyu esa Bugun, Tekshirish, Guruhlar va O‘quvchilar bilan qisqaradi; kam kerak bo‘ladigan sahifalar **Yana** ostida turadi.",
                "Hammasini qaytarish uchun ikkinchi tomonni, masalan **Filial menejeri**ni bosing. Bosh sahifa ochiladi.",
                "Tanlovingiz hisobingizda saqlanadi: keyingi safar istalgan qurilmadan kirganingizda Kampus siz qoldirgan ko‘rinishda ochiladi. Telefonda almashtirgich sahifa tepasi ostida alohida qatorda turadi.",
              ],
            },
            "O‘qituvchi ko‘rinishida siz o‘qituvchi sifatida ishlaysiz: butun filialni emas, o‘zingiz dars beradigan guruhlarni ko‘rasiz, ofis sahifalari va tugmalari esa olib qo‘yiladi. Shunday sahifani havola orqali ochsangiz, u buni aytadi va shu yerning o‘zida ko‘rinishni almashtirishni taklif qiladi. Almashtirgich hech kimga huquq qo‘shmaydi: u faqat o‘z huquqlaringizning bir qismini chetga qo‘yadi.",
            {
              note: "O‘qituvchi ko‘rinishi siz o‘qituvchi qilib belgilangan guruhlarni ko‘rsatadi. Darslaringiz ko‘rinmasa, ikkinchi rolingizga o‘ting, guruhni oching, «Tahrirlash»ni bosing va «O‘qituvchilar» bo‘limida o‘zingizni tanlang. Bitta roli bor odamlarda almashtirgich yo‘q: o‘qituvchi doim qisqa o‘qituvchi menyusini ko‘radi.",
            },
          ],
        },
        account: {
          title: "Hisobingiz va uning xavfsizligi",
          body: [
            "Yuqori o‘ng burchakdagi ismingizni ochib **Mening hisobim**ni tanlang. Sahifada parolingiz, Telegram orqali kirish kodi va tizimga kirgan qurilmalaringiz bor.",
            {
              steps: [
                "**Parol.** Administrator hisobingizni yaratganda yoki parolni tiklaganda u vaqtinchalik bo‘ladi: birinchi kirishda o‘z parolingizni tanlaydigan sahifa ochiladi. Uni bu yerda istalgan vaqt o‘zgartirsangiz bo‘ladi; o‘zgartirilganda boshqa barcha qurilmalardan chiqiladi.",
                "**Telegram orqali kirish kodi.** Tugma yoqilgan bo‘lsa, har kirishda paroldan keyin Telegramingizga yuborilgan olti xonali kod so‘raladi. Buning uchun chatingiz Sozlamalar → Bot xabarnomalariga qo‘shilgan bo‘lishi kerak. Rahbar, kassir va administratorlarga tavsiya etiladi.",
                "**Qurilmalar.** Ro‘yxatda qayerda kirganingiz ko‘rinadi. **Boshqa barcha qurilmalardan chiqish** shu qurilmadan tashqari barcha seanslarni yakunlaydi; telefon yoki kompyuter yo‘qolganda foydalaning. Yangi qurilma yoki manzildan kirish Telegramingizga xabar qilinadi.",
              ],
            },
            {
              note: "Administrator hamkasbiga Telegram kodini yoqib, uni barcha qurilmalardan chiqarib yuborishi mumkin: Sozlamalar → Xodimlar bo‘limidagi xodim formasidan.",
            },
            "Sahifa pastidagi **Hisobimni o‘chirishni so‘rash** markazingizdan hisobingizni yopishni so‘raydi. Xodimlarni boshqaradigan har bir kishi qo‘ng‘iroqchada bildirishnoma oladi va sizni Sozlamalar → Xodimlar bo‘limida arxivga o‘tkazadi; shundan keyin tizimga kira olmaysiz. Ismingiz markazning o‘tgan yozuvlarida qoladi: o‘tgan darslaringiz, qabul qilgan to‘lovlaringiz va maoshingiz. **Fikrimdan qaytdim** so‘rovni qaytarib oladi. Hamkasbingiz haqida shunday bildirishnoma kelsa, Sozlamalar → Xodimlar ni ochib, uni arxivga o‘tkazing.",
          ],
        },
        mySalary: {
          title: "Sizning maoshingiz",
          body: [
            "O‘qituvchilar va maosh oladigan boshqa xodimlar o‘ng yuqori burchakdagi ismlari ostida **Mening maoshim**ni topadi. Sahifa oy raqamlarini buxgalterning maosh hisoboti kabi hisoblab ko‘rsatadi: bo‘lsa oylik maosh, har bir guruh o‘z qoidasi bilan (talaba boshiga kurs narxining foizi, o‘tilgan dars uchun yoki talaba uchun to‘lov) va hozirgacha yig‘ilgan summa, keyin shu oydagi bonus, jarima va avanslar.",
            "Buxgalter oy hisobotini ochib tasdiqlamaguncha summa joriy hisob bo‘lib qoladi; sahifa qaysi biri ekanini aytadi. Strelkalar o‘tgan oylarni ko‘rsatadi. Sahifa maosh qoidasi yo‘q desa, administratordan xodim kartangizda maosh usulini belgilashni yoki sizni guruhga o‘qituvchi sifatida qo‘shishni so‘rang.",
          ],
        },
        help: {
          title: "Bu yordamdan foydalanish",
          body: [
            "Yon panelning pastidagi **Yordam** ni istalgan vaqtda oching. Siz uchun yozilgan maqolalarni ko‘rish uchun rolingizni tanlang yoki qidiring: nima qilmoqchi ekaningizni yozing, masalan “pul qaytarish” yoki “dam olish kuni”, shunda mos bo‘limlar ro‘yxati chiqadi. Har bir maqolada u tasvirlagan sahifaga havola bor.",
            "Ko‘p mavzular qisqa video bilan boshlanadi, unda o‘sha qadamlar ekranda ko‘rsatiladi: to‘q rangli kartadagi ijro tugmasini bosing, video shu sahifaning o‘zida ochiladi, ovoz va rasm ostidagi matn bilan. Hamma videolar yordamning bosh sahifasidagi **Video qo‘llanmalar** bo‘limida. Kirish sahifasida kirish haqida video bor. Videolar faqat markazingiz serverida mavjud bo‘lsa ko‘rinadi.",
          ],
        },
      },
    },
    dashboard: {
      title: "Bosh sahifa",
      summary: "Kunning raqamlari, xonalar jadvali va pul, bitta ekranda.",
      sections: {
        setup: {
          title: "Yangi markazni sozlash",
          body: [
            "Markaz yangi bo‘lganda bosh sahifa **Markazni sozlang** kartasi bilan ochiladi: filiallar, kurslar, xonalar, xodimlar, guruhlar, talabalar, to‘lov usullari, Telegram bot va onlayn to‘lov — har biri tayyor bo‘lganda belgi oladi va **Ochish** tugmasi kerakli sahifaga olib boradi. Karta bajarilganlarni sanaydi va hamma qadam belgilangach o‘zi yo‘qoladi.",
            "Uni faqat markaz sozlamalarini o‘zgartira oladiganlar ko‘radi. **Yashirish** uni olib tashlaydi; Sozlamalar → Umumiy bo‘limidagi *Bosh sahifada markazni sozlash ro‘yxatini ko‘rsatish* tugmasi qaytaradi.",
          ],
        },
        kpis: {
          title: "O‘n ikki raqam",
          body: [
            "Bosh sahifa o‘n ikki kartochka bilan ochiladi: faol lidlar, guruhlar, qolgan qarz, qarzdorlar, to‘lovi yaqin, faol o‘quvchilar, guruhdagi o‘quvchilar, sinov darsidagi o‘quvchilar, shu oyda ketganlar, o‘qituvchilar, yaqinlashayotgan imtihonlar va yangi guruhga qabul.",
            "Sahifa ochilganda raqamlar yulduzchalar ortiga yashiriladi, shunda hech kim ularni yelkangiz osha o‘qimaydi. Ko‘rsatish uchun **Raqamlarni ko‘rish** ni bosing. Istalgan kartochkani bossangiz, uning ortidagi ro‘yxat allaqachon saralangan holda ochiladi: qarzdorlar kartochkasi o‘quvchilar ro‘yxatini qarzdor filtri yoqilgan holda ochadi.",
            "Raqamlar yuqori panelda tanlangan filial uchun. Foydalilik belgisi markaz xonalari vaqtining qancha qismi band ekanini ko‘rsatadi va markaz statistikasi hisobotiga olib boradi.",
          ],
        },
        schedule: {
          title: "Xonalar jadvali",
          body: [
            "Kartochkalar ostida Sozlamalar → Umumiy sozlamalarda belgilangan ish vaqtiga nisbatan xonalar jadvali turadi. Har bir guruhning darslari o‘z xonasida, o‘z vaqtida ko‘rinadi; xonasiz guruhlar oxirgi qatorda turadi. Ish vaqtidan tashqaridagi dars, masalan kun 20:00 da tugaganda 20:30 dagi dars, ko‘rinishi uchun jadvalni kengaytiradi; dars jadvali ham shunday qiladi. Hafta kunlarini yorliqlar bilan, vaqt oralig‘ini esa 30 va 60 daqiqa orasida almashtiring.",
            "Undan yangi guruh uchun bo‘sh xona va vaqt topishda yoki hozir kim dars berayotganini ko‘rishda foydalaning. Xonalar Sozlamalar → Xonalar bo‘limida qo‘shiladi; guruh xonasini o‘z jadvalida oladi.",
          ],
        },
        forecast: {
          title: "Tushum prognozi",
          body: [
            "Moliyani ko‘ra oladiganlar **Tushum prognozi** ni ham oladi: shu oy qancha tushishi kerak, to‘lov hisoblanadigan tarzda hisoblanadi (har bir faol a‘zolik, uning narxi yoki chegirmasi, darslarga mutanosib), oy uchun allaqachon to‘langan summaga qarshi, progress chizig‘i va yig‘ilgan foiz bilan. Keyingi oy ham shunday, allaqachon olingan oldindan to‘lovlar bilan ko‘rsatiladi. Olti ustun oylar bo‘yicha hisoblangan va yig‘ilganni qiyoslaydi, jadval shu oy, yig‘ilgan va keyingi oyni kurslar bo‘yicha, filiallar bir nechta bo‘lsa filiallar bo‘yicha ajratadi. Raqamlar yuqoridagi kartochkalar kabi **Raqamlarni ko‘rish** bosilmaguncha yashirin.",
          ],
        },
        finance: {
          title: "Moliya bir qarashda",
          body: [
            "Moliyani ko‘ra oladigan odamlar uchinchi blokni oladi: tanlangan yil va oy uchun to‘lov turlari bo‘yicha tushumlar hamda butun yil uchun har oyga bittadan ustun. Bu Moliya sahifasidagi ma’lumotning o‘zi, qisqa ko‘rinishda. Toraytirish uchun yilni, oyni yoki **Butun yil** ni va to‘lov turini tanlang.",
          ],
        },
      },
    },
    leads: {
      title: "Lidlar",
      summary:
        "Birinchi qo‘ng‘iroqdan guruhdagi o‘quvchigacha: doskalar, ustunlar, formalar va manbalar.",
      sections: {
        board: {
          title: "Lidlar doskasi",
          body: [
            "Lid — kurs haqida so‘ragan, lekin hali guruhga qo‘shilmagan odam. Lidlar doskada ustunlardagi kartochkalar ko‘rinishida turadi, masalan Yangi, Qo‘ng‘iroq qilindi, Sinov darsiga keldi, Qabul qilindi. Har bir filialning o‘z doskalari bor; birini **Doska** tanlovi bilan tanlang.",
            "Birinchi marta **Bo‘lim yaratish** bilan doska yarating va qabulxona ishlaydigan ustunlarni **Qo‘shimcha ustun qo‘shish** bilan qo‘shing. Ustun nomlarini keyin o‘zgartirish mumkin; ustunni faqat bo‘sh bo‘lganda o‘chirish mumkin.",
            "Doska ustidagi filtrlar kartochkalarni dars vaqti, o‘qituvchi va kunlar bo‘yicha toraytiradi. Arxivlangan lidlarni ko‘rish uchun **Arxiv** ni yoqing.",
          ],
        },
        addLead: {
          title: "Lid qo‘shish",
          body: [
            {
              steps: [
                "Lid tegishli ustunda yoki doskaning yuqorisidagi tugmada **Yangi lid qo‘shish** ni bosing.",
                "Ismni va kamida bitta telefon raqamni kiriting. **Telefon raqam qo‘shish** ikkinchisini qo‘shadi.",
                "Lid qayerdan kelganini (**Manba**) va ma’lum bo‘lsa, ma’qul o‘qituvchi, kunlar va dars vaqtini tanlang. Bular keyin guruh tanlashda yordam beradi.",
                "Holat (Yangi, Bog‘lanildi, Bog‘lana olmadi, Yo‘qotilgan) va haroratni (Issiq, Iliq, Sovuq) belgilang hamda kelishilgan narsalarni izohga yozing.",
                "**Saqlash** ni bosing. Kartochka ustunda paydo bo‘ladi.",
              ],
            },
            "Veb-forma orqali kelgan lidlar kartochkada belgilanadi va forma uchun sozlagan manbangiz bilan keladi.",
          ],
        },
        workLeads: {
          title: "Doska bilan ishlash",
          body: [
            "Suhbat oldinga siljiganda kartochkani boshqa ustunga sudrab o‘tkazing yoki kartochka menyusini ochib **Ko‘chirish** ni tanlang. Menyu lidni tahrirlaydi, arxivlaydi yoki o‘chiradi ham. Arxivlash yozuvni saqlab, yashiradi; o‘chirish uni butunlay olib tashlaydi.",
            "Ustundagi hammaga bir xil SMS yuborish uchun ustun menyusini oching va **Bo‘limdagi barcha lidlarga SMS yuborish** ni tanlang. Shablon tanlang yoki matn yozing; har bir lidning ismi avtomatik to‘ldiriladi. Xabarlar faqat SMS shlyuzi sozlangan bo‘lsa yuboriladi; aks holda ular yozib qo‘yiladi, lekin yetkazilmaydi.",
            "**Excel** tugmasi doskani ko‘rib turganingizdek, filtrlar qo‘llangan holda yuklab oladi.",
          ],
        },
        followUp: {
          title: "Kuzatuv: mas‘ul, keyingi aloqa va qo‘ng‘iroqlar ro‘yxati",
          body: [
            "Har bir lidda **Mas‘ul** (uni olib boradigan xodim) va **Keyingi aloqa** sanasi bo‘lishi mumkin. O‘zingiz qo‘shgan lid, boshqa odam tanlanmasa, sizga biriktiriladi; veb-forma va amoCRM’dan kelgan lidlar mas‘ulni kutadi. Kartochkada qizil belgi rejalashtirilgan aloqa necha kun kechikkanini, sariq belgi esa u bugun ekanini ko‘rsatadi.",
            {
              steps: [
                "Doska ustidagi **Bugungi qo‘ng‘iroqlar**ni oching. Unda keyingi aloqasi bugun yoki kechikkan lidlar mas‘uli, rejalashtirilgan sanasi va oxirgi natijasi bilan chiqadi. Mas‘ul bo‘yicha saralang (**Meniki**, **Mas‘ulsiz** yoki hamkasb) yoki kelgusi sanalar va sanasiz lidlarga o‘ting.",
                "Qatorda **Qo‘ng‘iroq qilib yozish**ni, xabar yoki tashrif uchun **Aloqani yozish**ni tanlang. Natijani belgilang: keladi, o‘ylab ko‘radi, javob bermadi, qiziqmaydi, noto‘g‘ri raqam.",
                "Natija lidning yangi holatini va keyingi sanani taklif qiladi (javob bermasa ertaga, o‘ylab ko‘rsa ikki-uch kundan keyin); saqlashdan oldin ikkalasini ham o‘zgartirish mumkin. Boshqa qo‘ng‘iroq rejalashtirilmasa, sanani bo‘sh qoldiring.",
              ],
            },
            "Qator menyusidagi **Tarix** barcha aloqalarni va ularni kim yozganini ko‘rsatadi. Har kuni ertalab to‘qqizdan boshlab qo‘ng‘irog‘i bor mas‘ullar qo‘ng‘iroqchada xabarnoma oladi, chati Bot xabarnomalarida ko‘rsatilgan bo‘lsa, Telegram’da lidlar ro‘yxati bilan xabar ham keladi; mas‘ulsiz lidlar haqida filialda lidlar bilan ishlay oladigan hamma xabardor qilinadi.",
          ],
        },
        trials: {
          title: "Sinov darslari",
          body: [
            "Ko‘p lidlar pul to‘lashdan oldin bir darsda o‘tirib ko‘rishni xohlaydi. Kartochka menyusida **Sinov darsiga yozish** ni tanlang, lid filialidagi guruhni va kunni ko‘rsating, kerak bo‘lsa o‘qituvchi uchun izoh qoldiring. Kartochkada sanasi bilan **Sinov** belgisi chiqadi; tashrif hali oldinda ekan, menyuda **Sinov darsini bekor qilish** bor.",
            "O‘sha kuni mehmon o‘qituvchining **Bugun** sahifasida guruh darsi ostida, alohida «Sinov darsi mehmonlari» blokida **Keldi** va **Kelmadi** tugmalari bilan ko‘rinadi. O‘qituvchi tashrifni belgilaydi; ofis natijani kartochkada ko‘radi (keldi, kelmadi) va keyingi qadamni hal qiladi: kelgan lid odatdagidek guruhga qo‘shiladi va sinov darsi «o‘quvchiga aylandi» deb yopiladi; kelmaganiga qo‘ng‘iroq qilinadi.",
            "Onlayn guruh mehmoni o‘z havolasini oladi: **Sinov darsi** nishoni yonidagi **Tashrifchining dars havolasini nusxalash** ni bosib, uni mehmonga yuboring (Telegram botga yozgan lid uni o‘zi oladi, inboxda nusxasi qoladi). Tashrif kunida havola kichik sahifa ochadi va o‘qituvchi darsni boshlashi bilan mehmonni video darsga kiritadi; qo‘shilish tashrifni **Keldi** deb belgilaydi. Boshqa kunlarda sahifa faqat kun va vaqtni ko‘rsatadi.",
            "**Hisobotlar → Lidlar** oyning sinov darslarini sanaydi va manbalar bo‘yicha qancha yangi lid kelgani, ularda qancha sinov darsi bo‘lgani, qancha mehmon kelgani va qanchasi o‘quvchiga aylanganini ko‘rsatadi — qaysi reklama haqiqatan keladigan odamlarni olib kelishi ko‘rinadi.",
          ],
        },
        toGroup: {
          title: "Lidlarni o‘quvchiga aylantirish",
          body: [
            {
              steps: [
                "Qo‘shilishga rozi bo‘lgan lidlarni har bir kartochkadagi belgilash katakchasi bilan belgilang.",
                "**Lidlarni guruhga qo‘shish** ni bosing va guruh hamda qo‘shilish sanasini tanlang. Oldinda hali sinov darsi bor-yo‘qligiga qarab Yangi yoki Sinov holatini tanlang.",
                "**Saqlash** ni bosing. Har bir lid uchun o‘quvchi yozuvi yaratiladi, o‘quvchi guruhga qo‘shiladi va lid o‘quvchiga aylangan deb belgilanadi.",
              ],
            },
            "O‘quvchi keyinroq guruhdan chiqsa, guruh sahifasidagi qator menyusida **Lidlarga qaytarish** bor, u o‘quvchini doskaga qaytaradi.",
          ],
        },
        waitlist: {
          title: "Kutish ro‘yxati",
          body: [
            "Kimdir kursni istasa, lekin hech bir guruhda bo‘sh joy yoki mos vaqt bo‘lmasa, uni **Kutish ro‘yxati**ga kiriting: lid kartasi menyusidan (**Kutish ro‘yxatiga**) yoki ro‘yxat sahifasidagi tugma bilan, filial, kurs, istalgan kunlar va vaqt hamda eslatma bilan. Ro‘yxat odamlarni qo‘shilgan tartibda saqlaydi; raqam har kimning o‘z kursi navbatidagi o‘rnini ko‘rsatadi.",
            "Shu kurs guruhi ochilganda yoki joy bo‘shaganda guruhni oching va menyusidan **Kutish ro‘yxatiga joy taklif qilish**ni tanlang. Kampus bo‘sh joylarni (jadvaldagi eng kichik xona sig‘imidan hozirgi a’zolar ayirilgani), navbatda kim turganini va Sozlamalar → Umumiy → Avto SMS da «Kutish ro‘yxati taklifi» SMS yoqilganini ko‘rsatadi; tasdiqlangach birinchilar guruhning kunlari, vaqti va boshlanish sanasi bilan xabar oladi (ulangan o‘quvchi bo‘lsa Telegramda ham) va **Taklif qilindi** deb belgilanadi. So‘ng yozuvdagi **Guruhga qo‘shish** odamni guruhga qo‘shadi (lid o‘quvchiga aylanadi, yangi odam o‘quvchi bo‘ladi); **Rad etdi** va **O‘chirish** yozuvni yopadi, **Yana kutishga** uni navbatga qaytaradi.",
          ],
        },
        inbox: {
          title: "Kirish xabarlari",
          body: [
            "Telegram botingizga yozgan va o‘quvchi bo‘lmagan odamlar lidga aylanadi. Lid doskasidagi **Xabarlar** ularning chatlarini, eng yangi xabar yuqorida, ko‘rsatadi; tugmadagi raqam o‘qilmagan xabari bor chatlar soni.",
            {
              steps: [
                "Xabarlar tepasida ko‘rsatilgan havolani (markaz kodi bilan botingiz) Instagram va saytga qo‘ying; ochiq sahifa uni **Telegramda yozing** deb ko‘rsatadi.",
                "Birinchi xabar filialning birinchi doskasidagi birinchi ustunda **Telegram** manbasi va odamning Telegramdagi ismi bilan lid yaratadi; chatda yozilgan telefon raqami lidga qo‘shiladi.",
                "Chatni oching, o‘qing va javob yozing: u odamning Telegramiga boradi. **Lidni ochish** doskadagi kartochkaga o‘tkazadi.",
                "**Chatni yopish** tugagan suhbatni yashiradi; odam yana yozsa, u o‘zi qayta ochiladi.",
              ],
            },
            "Bot yangi chatni bir marta kutib oladi, keyin odamni kutadi. O‘z sahifasidan ulangan o‘quvchi va ota-onalarning chatlari hech qachon lid bo‘lmaydi.",
          ],
        },
        sources: {
          title: "Manbalar",
          body: [
            "**Manba** tugmasi lidlar keladigan joylar ro‘yxatini ochadi: Instagram, Telegram, tanish, banner. Har bir manba qancha lid olib kelgani va ulardan nechtasi o‘quvchiga aylanganini ko‘rsatadi, shunda qaysi reklama ishlayotganini ko‘rasiz. Manbalarni kartochkalarda ishlatishdan oldin shu yerda yarating; endi ishlatilmaydigan manbani tarixini yo‘qotmasdan o‘chirib qo‘yish mumkin.",
            "**Tavsiya dasturi.** Har bir o‘quvchining taklif kodi bor: u shaxsiy sahifasida va Kampusdagi profilida ko‘rinadi. O‘quvchining havolasi orqali ommaviy formani to‘ldirgan do‘st, shuningdek ofis **Taklif qilgan o‘quvchi** ni tanlagan lid yoki o‘quvchi shu o‘quvchiga bog‘lanadi. Do‘sti guruhga qo‘shilganda o‘quvchiga bir marta **Tavsiya** qoidasi bo‘yicha coin beriladi va Sozlamalar → Umumiy bo‘limida bonus belgilangan bo‘lsa, shu summa bonus to‘lov sifatida balansiga tushadi. Taklif havolasi orqali kelgan lidlar markazda **Do‘st** manbasi bo‘lsa, shu manbani oladi. **Hisobotlar → Tavsiya dasturi** oy davomida kim kimni taklif qilgani va bu nima bergani ko‘rsatadi.",
            "**Ommaviy sahifa.** Sozlamalar → Umumiy → Ommaviy sahifa kurslaringiz va narxlar, davom etayotgan yoki qabul olib borayotgan guruhlar jadvali, o‘qituvchilar va yozilish formasi bo‘lgan sahifani tashrif buyuruvchining tilida yoqadi. U o‘z manzilingizning bosh sahifasida (Sozlamalar → Tashkilotlar) va server manzilida sahifa manzili yonida ko‘rsatilgan havolada ochiladi, shuning uchun uni Instagram profilingizga qo‘yish mumkin. Yozilish formasi lid formalaringizdan biri (boshqasini tanlamasangiz, birinchi faoli), shu bois yozilgan har bir kishi lidlar doskasiga tushadi; o‘quvchining taklif havolasi (?ref=) unda ham ishlaydi.",
          ],
        },
        forms: {
          title: "Veb-formalar",
          body: [
            "Sozlamalar → Formalar bo‘limida istalgan odam saytingizda yoki havola orqali to‘ldira oladigan ochiq forma yaratishingiz mumkin: ism va telefon raqam, boshqa hech narsa. Har bir yuborilgan forma siz tanlagan ustunda, siz tanlagan manba bilan lidga aylanadi va lidlar bilan ishlaydigan odamlar xabarnoma oladi. Havolasini nusxalash uchun forma qatorini bosing.",
          ],
        },
      },
    },
    groups: {
      title: "Guruhlar",
      summary:
        "Jadval va o‘qituvchilar bilan guruh yaratish, o‘quvchi qo‘shish va guruh sahifasidagi hamma narsa.",
      sections: {
        list: {
          title: "Guruhlar ro‘yxati",
          body: [
            "Guruhlar filialning har bir guruhini kursi, o‘qituvchisi, kunlari, vaqti, o‘quvchilar soni va sanalari bilan ko‘rsatadi. Yorliqlar ularni holat bo‘yicha ajratadi: faol, arxivlangan, sinov va muzlatilgan. Kurs, o‘qituvchi, kunlar, vaqt yoki xona bo‘yicha saralang yoki nomi bo‘yicha qidiring. **Excel** ro‘yxatni yuklab oladi.",
            "Sahifasini ochish uchun guruh nomini bosing.",
          ],
        },
        create: {
          title: "Guruh yaratish",
          body: [
            {
              steps: [
                "**Yangi guruh** ni bosing.",
                "Nom bering va kursni tanlang. Kurs o‘zi bilan oylik narxini, davomiyligini va baholash tizimini olib keladi; boshqa baholash tizimini faqat shu guruh boshqacha baholansa belgilang.",
                "Kunlarni tanlang: toq kunlar (Du, Cho, Ju), juft kunlar (Se, Pa, Sha), har kuni yoki boshqa to‘plam. Boshlanish va tugash vaqtini hamda xonani belgilang. Kunlar bir xil vaqtda boshlanmasa, masalan dushanba 20:30 va juma 16:30, **Har kun uchun alohida vaqt yoki xona** ni yoqing: har bir dars kuni uchun boshlanish, tugash va xona yoziladigan alohida qator chiqadi. Bunday kunlar uchun **Boshqa** ni tanlab, kunlarni belgilang.",
                "Uchtagacha o‘qituvchi qo‘shing. Har biri uchun rolni (asosiy o‘qituvchi, yordamchi, hamkor o‘qituvchi) va shu guruh uchun qanday haq olishini tanlang: kurs narxidan foiz, har dars uchun haq yoki har o‘quvchi uchun haq.",
                "Boshlanish sanasini belgilang. Kampus tugash sanasini kurs davomiyligidan hisoblashi uchun uni bo‘sh qoldiring.",
                "**Saqlash** ni bosing. Kampus ikki sana orasidagi har bir darsni filialning dam olish kunlarini tashlab o‘tgan holda rejalashtiradi.",
              ],
            },
            "Ishlab turgan guruhning kunlari yoki vaqti o‘zgartirilsa, o‘tgan darslar saqlanadi: forma **Yangi vaqt shu kundan boshlanadi** ni so‘raydi (bugun, xatoni tuzatish uchun avvalgi kunni tanlamasangiz), shu kungacha bo‘lgan darslar davomat va baholari bilan o‘zgarishsiz qoladi, shu kundan keyingi darslar esa yangi kun va vaqtga o‘tadi. Hammaga yangi vaqtni yuborish uchun **O‘quvchilar va ota-onalarga Telegram orqali xabar berish** ni belgilang.",
          ],
        },
        detail: {
          title: "Guruh sahifasi",
          body: [
            "Chap kartochkada kurs, narx, baholash tizimi, filial, davomiylik, jadval, o‘qituvchilar, faol o‘quvchilar va o‘tilgan darslar ko‘rinadi. Uning ostida video dars kartochkasi turadi, “Guruhga dars berish” ga qarang.",
            "Yuqoridagi tugmalar: **Tahrirlash** yaratishdagi formaning o‘zini ochadi; **Yana** da support o‘qituvchilar, o‘qituvchini o‘zgartirish, guruhga dam berish, boshqa filialga o‘tkazish, tugatish va arxivlash turadi.",
            "O‘ng tomonda guruh o‘quvchilari, ular ostida esa yorliqlar: davomat, baho, uy vazifasi, materiallar, test, bilim tahlili, imtihonlar, chegirmalar, coinlar, izohlar, eslatmalar va guruh tarixi. Dars paketlarini sotadigan guruhda yana **Paketlar** yorlig‘i bor.",
            "**Dars paketlari.** O‘quvchilar oy uchun emas, darslar soni uchun to‘lasa, guruh formasida **To‘lov tartibi** → *Dars paketlari* ni tanlang. Paketlar yorlig‘ida paketlarni qo‘shing (nomi, nechta dars, narxi) va o‘quvchiga sotish uchun **Paket sotish** ni bosing: narx chek bilan oddiy to‘lov sifatida qabul qilinadi, darslar esa o‘quvchining hisobiga qo‘shiladi. O‘quvchi kelgan deb belgilangan har bir dars bittasini ishlatadi; o‘quvchilar ro‘yxati, o‘quvchi sahifasi va uning shaxsiy sahifasi nechta qolganini ko‘rsatadi. Darsi qolmagan holda kelgan o‘quvchi shu darslar uchun qarzdor bo‘ladi, keyingi paket avval ularni yopadi. Bitta dars qolganda o‘quvchiga Telegramda xabar boradi.",
          ],
        },
        members: {
          title: "Guruhdagi o‘quvchilar",
          body: [
            "Birini qo‘shish uchun **O‘quvchi qo‘shish** ni bosing: mavjud o‘quvchini ism yoki telefon bo‘yicha toping yoki shu yerning o‘zida yangisini yarating. Qo‘shilgan sanani va, agar bu o‘quvchi boshqa summa to‘lasa, alohida oylik narxni belgilang. **Hisob boshlanishi** ixtiyoriy: bo‘sh qolsa, qo‘shilgan kundan hisoblanadi; boshqa tizimdan o‘tkazilgan, oldingi oylari u yerda yopilgan o‘quvchi uchun keyingi sanani belgilang; sanani keyin qator menyusidan o‘zgartirish mumkin. **Excel orqali qo‘shish** bir vaqtda ko‘pchilikni qo‘shadi; avval shablonni yuklab oling.",
            "Har bir o‘quvchi qatorida holat bor: Yangi, Sinov, Faol, Muzlatilgan, Chiqarilgan yoki Bitirgan. Yangi va sinovdagi o‘quvchilardan hali to‘lov hisoblanmaydi. **O‘quvchilarni faollashtirish** barcha yangi va sinovdagi o‘quvchilarni bir yo‘la faol qiladi; shundan boshlab ularning oylik to‘lovi hisoblanadi.",
            "Qator menyusida kundalik amallar turadi: **To‘lov** shu guruh uchun to‘lov oynasini ochadi; **Holatni o‘zgartirish**; **Bitirtirish**; **Boshqa guruhga ko‘chirish**, u bu yerdagi a’zolikni yopib, u yerda yangisini ochadi; **Guruhdan chiqarish**, u sababni so‘raydi; **Lidlarga qaytarish**; **Xabar (SMS)**. Chiqarilgan o‘quvchilar tarixda qoladi va **Chiqarilganlar** tugmasi bilan ko‘rsatilishi mumkin; balanslar **Balanslar** tugmasi bilan ko‘rinadi.",
          ],
        },
        tabs: {
          title: "Yorliqlar nima uchun",
          body: [
            "**Davomat** va **Baho**: har bir yorliqda bir oy, qatorlarda o‘quvchilar va ustunlarda darslar. **Uy vazifasi** va **Materiallar**: o‘quvchilar shaxsiy sahifasida ko‘radigan narsalar. **Dastur**: kurs mavzulari tartib bilan, guruh qaysilarini o‘tgani va keyingisi qaysi. **Test** va **Bilim tahlili**: guruhga berilgan testlar va o‘quvchilar mavzular bo‘yicha qanday natija ko‘rsatgani. **Imtihonlar**: guruh imtihonlari, qo‘shish tugmasi bilan. **Chegirmalar**: o‘quvchi uchun bir necha oyga pasaytirilgan oylik narx. **Coinlar**: reyting va coin berish. **Izohlar**: alohida o‘quvchilar haqida eslatmalar. **Eslatmalar**: guruh haqida eslatmalar. **Guruh tarixi**: har bir o‘zgarish, kim va qachon qilgani.",
            "**Dastur** o‘quvchilar mustaqil o‘rganadigan dars kontentini ham saqlaydi (mavzudagi **Kontent**): matn, YouTube yoki yuklangan video, fayllar va havolalar, kurs uchun bir marta yoziladi. O‘quvchilar mavzuni uni o‘tgan darsdan keyin oladi; qatordagi tanlov uni faqat shu guruh uchun oldinroq ochadi (hozir yoki sanadan boshlab).",
            "**O‘z-o‘zini tekshirish mashqlari** mavzuda (**Kontent** ichida) yoki uy vazifasida (kartadagi **Mashqlar**) turadi: variant tanlash, to‘g‘ri yoki noto‘g‘ri, bo‘shliqni to‘ldirish, moslashtirish, tartiblash va qisqa javob, har biri javob kaliti bilan. O‘quvchilar ularni o‘z sahifasidan istagancha bajaradi, Kampus darhol tekshiradi va eng yaxshi natijani saqlaydi; kim bajargani va qanday chiqqanini ko‘rasiz.",
            "Har bir mavzuda **Trener uchun so‘zlar** ham bor (**Kontent** ichida): har qatorda bitta so‘z — tarjima — misol. Mavzu ochilgach talabalar ularni o‘z sahifasida kartochka sifatida, intervalli takrorlash bilan o‘rganadi: bilgan so‘z 1, 3, 7, 14 va 30 kundan keyin qaytadi; xato qilingani darhol. Yetti kun ketma-ket mashq so‘z seriyasi coinlarini (Sozlamalar → Coinlar) va nishon beradi.",
            "Mavzular ostidagi **O‘quvchilar progressi** har bir o‘quvchining kurs bo‘yicha yo‘lini ko‘rsatadi: bajarilgan mavzular ulushi, bajarilgan mashqlar va o‘rtacha ball, davomat va uy vazifalari, har bir mavzu uchun bir kvadrat (bajarildi, jarayonda, qoldirildi, hali o‘tilmadi). Mavzu dars o‘tilgach va o‘quvchi mashqlarni bajarib, uy vazifasini topshirgach bajarilgan hisoblanadi; ikkisi ham bo‘lmasa, darsda qatnashgani kifoya. Shu ko‘rsatkichlar o‘quvchi sahifasidagi **Progress** bo‘limida, o‘quvchining shaxsiy sahifasida va ota-onalarga Telegram orqali boradigan haftalik hisobotda ham bor.",
            "O‘qituvchining davomat, baho, uy vazifasi, materiallar va coinlar bilan ishlashi “Guruhga dars berish” da bosqichma-bosqich tasvirlangan.",
          ],
        },
        changes: {
          title: "Dam kunlari, o‘qituvchini o‘zgartirish va tugatish",
          body: [
            "Guruh sahifasida jadval yonidagi **Vaqtni o‘zgartirish** faqat guruhning kunlari, vaqti va xonalarini ochadi; **Tahrirlash** da shu maydonlar qolgan hamma narsa bilan birga turadi. Guruh butunlay yangi vaqtga o‘tganda foydalaning, masalan seshanba, payshanba va shanba 19:30 dan dushanba 20:30 va juma 16:30 ga. Guruhlar ro‘yxati, dars jadvali, Bugun sahifasi, o‘quvchilar sahifalari va eslatmalar har bir kunning o‘z vaqtini ko‘rsatadi. Bitta dars uchun quyidagi dam berishdan foydalaning.",
            "**Dam berish** shu guruh uchun bitta sanadagi darsni olib tashlaydi, masalan o‘qituvchining safari uchun, va o‘quvchilar bilan ota-onalarga darhol Telegram va SMS orqali xabar bera oladi (SMS tugmalari Sozlamalar → Umumiy → Avto SMS bo‘limida). Darsni bekor qilish o‘rniga ko‘chirish uchun yangi sana va vaqtni tanlang. Oyning bekor qilingan va ko‘chirilgan darslari davomat jadvali tepasida ro‘yxat bo‘lib chiqadi, dam kunini o‘sha yerda qaytarish mumkin. Filial bo‘yicha bayramlar esa Sozlamalar → Dam olish kunlari bo‘limiga kiritiladi va har bir guruhga amal qiladi.",
            "Sozlamalar → Umumiy bo'limida **O'quvchilar yakka darslarini o'zlari ko'chirishi yoki bekor qilishi mumkin** yoqilgan bo'lsa, guruhning yagona o'quvchisi kelgusi darsni o'z sahifasidan belgilangan soatlar oldin ko'chirishi yoki bekor qilishi mumkin. Bunday o'zgarishlar shu ro'yxatda **O'quvchi ko'chirdi** yoki **O'quvchi bekor qildi** sifatida ko'rinadi, sizga ham o'quvchilar kabi Telegram orqali xabar beriladi.",
            "O'qituvchilar **Yakka darslar uchun band qilish soatlari**ni o'z hisob sahifasida belgilaydi (ofis buni o'qituvchi sahifasida qila oladi): yakka guruh o'quvchisi o'z sahifasidan qo'shimcha dars band qilishi yoki darsni ko'chirishi mumkin bo'lgan haftalik vaqt oynalari. O'quvchiga ko'rsatiladigan bo'sh vaqtlar shu oynalardan sizning boshqa darslaringiz chiqarib tashlangani; oynalar bo'lmasa, o'quvchilar markaz ish vaqtidagi istalgan bo'sh vaqtni tanlaydi. Band qilingan darslar guruh jadvalida qo'shimcha dars sifatida ko'rinadi, har bir o'quvchi uchun oldindan ko'pi bilan ikkita.",
            "**O‘qituvchini o‘zgartirish** ketayotgan o‘qituvchini bugundan boshlab yangisi bilan almashtiradi; yangi o‘qituvchining ish haqi ulushi bugundan, eskisiniki kechagacha hisoblanadi. **Support o‘qituvchilar** davomat qila oladigan va guruhni ko‘ra oladigan, lekin ish haqi ulushi bo‘lmagan qo‘shimcha o‘qituvchilarni biriktiradi.",
            "Kurs tugaganda **Guruhni tugatish** ni bosing: har bir faol o‘quvchi bitiruvchiga aylanadi va qolgan darslar olib tashlanadi. Bitiruvchilar hisoboti ularni ko‘rsatadi. **Arxivlash** tashlab qo‘yilgan guruhni yashiradi; darslari va tarixi saqlanadi. Arxivlangan guruhlar Arxivlangan yorlig‘ida ko‘rinadi.",
            "**Kutish ro‘yxatiga joy taklif qilish** shu filialda guruh kursini kutayotganlarga, guruhdagi bo‘sh joylar soniga qarab, xabar yuboradi va ularni taklif qilingan deb belgilaydi (Lidlar → Kutish ro‘yxati ga qarang).",
          ],
        },
        timetable: {
          title: "Dars jadvali va ustma-ustlik",
          body: [
            "Guruh jadvali saqlanganda Kampus markazning boshqa joriy guruhlarini tekshiradi: o‘sha kunda vaqti ustma-ust tushgan o‘sha xona yoki bir vaqtda ikki joyda bo‘lgan o‘sha o‘qituvchi. Dialog ustma-ustliklarni (kun, vaqt, xona yoki o‘qituvchi, boshqa guruh) ko‘rsatadi va saqlash kutib turadi; vaqt, xona yoki o‘qituvchini o‘zgartiring yoki ustma-ustlik ataylab bo‘lsa, masalan umumiy zal, **Baribir saqlash** ni bosing. Asosiy menyudagi **Dars jadvali** bitta xona yoki bitta o‘qituvchining haftasini ko‘rsatadi: filialni tanlang, xonalar va o‘qituvchilar o‘rtasida almashing, guruhni ochish uchun blokni bosing. O‘qituvchilar o‘z haftasini ko‘radi.",
          ],
        },
      },
    },
    today: {
      title: "Kuningiz telefonda",
      summary:
        "«Bugun» keyingi darsingiz va uning video dars tugmasi bilan ochiladi, pastida kun darslari bir bosishda davomat bilan, tekshiriladigan uy vazifalari va o‘quvchilaringiz turadi; Kampus telefonga ilova kabi o‘rnatiladi.",
      sections: {
        day: {
          title: "«Bugun» nimani ko‘rsatadi",
          body: [
            "O‘qituvchilar tizimga kirganidan so‘ng **Bugun** sahifasiga tushadi. Unda siz dars beradigan yoki support qiladigan guruhlarning kun darslari vaqt tartibida, kurs, xona va mavzu bilan ko‘rsatiladi. Mavzusi yo‘q darsda kurs dasturining keyingi mavzusi **Olish** tugmasi bilan ko‘rsatiladi; davomat belgilanganda u o‘zi olinadi. Yuqoridagi strelkalar kunni oldinga yoki orqaga suradi; ofis bu yerda filialning barcha guruhlarini ko‘radi.",
            "Boshqa kunda va ofis uchun sahifa oxirida hozirgi vaqtdan keyingi **keyingi dars** va qarz summasi bilan **guruhlaringizdagi qarzdorlar** turadi. Darsdan keyin bir og‘iz eslatish yordam beradi; to‘lovni administrator qabul qiladi.",
          ],
        },
        desk: {
          title: "Keyingi dars eng tepada",
          body: [
            "O‘qituvchi uchun bugungi sahifa hozir ketayotgan yoki keyingi darsning to‘q rangli kartasi bilan boshlanadi: u qachon boshlanishi (necha daqiqadan keyin, ertaga yoki qaysi kuni), vaqti, guruhi va o‘quvchilari. Sahifa ochiq turganda vaqt sanab boriladi.",
            {
              steps: [
                "Guruh qo‘ng‘irog‘ini ochish uchun kartadagi **Video darsni boshlash**ni bosing; o‘quvchilar havolani darhol oladi. Qo‘ng‘iroq allaqachon ochiq bo‘lsa, tugmada **Darsga qo‘shilish** yoziladi.",
                "**O‘quvchilar havolalari** har bir o‘quvchining shaxsiy havolasini nusxalash yoki yuborish uchun ochadi. **Guruhni ochish** davomat, uy vazifalari, materiallar va baholar turgan guruh sahifasiga olib boradi.",
                "Yonidagi **Tekshiriladigan uy vazifalari** sizni kutayotgan javoblar sonini ko‘rsatadi va birinchilarini nomma-nom yozadi; **Vazifalarni tekshirish** tekshirish navbatini ochadi.",
                "**Keyingi darslar** yaqin darslaringizni sanaydi. **O‘quvchilarim** har bir o‘quvchini va uning oxirgi beshta belgilangan darsini nuqtalar bilan ko‘rsatadi: yashil — keldi, qizil — kelmadi, sariq — sababli.",
              ],
            },
            "Telefonda kuningizning to‘rt sahifasi — Bugun, Tekshirish, Guruhlar va O‘quvchilar — ekran pastidagi qatorda turadi.",
          ],
        },
        attendance: {
          title: "Bir bosishda davomat",
          body: [
            {
              steps: [
                "Dars kartasida o‘quvchi ismiga bir marta bosing — keldi, ikkinchi marta — kelmadi, uchinchi marta — sababli, yana bir marta — tozalash.",
                "**Hamma keldi** hali belgilanmaganlarning hammasini bir bosishda belgilaydi; so‘ng kelmaganlarga bosing.",
                "Belgilar darhol saqlanadi va guruhning davomat jadvalidagi belgilar kabi hisoblanadi: ularga tangalar, avto-SMS va davomat foizi ergashadi.",
              ],
            },
            {
              note: "Agar markazda «davomat faqat dars vaqtida» yoqilgan bo‘lsa, belgilar faqat dars kunida qabul qilinadi.",
            },
          ],
        },
        homework: {
          title: "Kartadan uy vazifasi",
          body: [
            "Har bir dars kartasida uning vazifasi ko‘rinadi: matn, muddat, nechta javob kelgani va nechtasi tekshirishni kutayotgani. **Uy vazifasi berish** uni ikki maydonda yozadi; javoblarni tekshirish yoki fayl biriktirish uchun guruhning «Uy vazifalari» bo‘limini oching.",
          ],
        },
        scan: {
          title: "Beyjik bo‘yicha davomat",
          body: [
            "Har bir o‘quvchining QR kodli chop etiladigan beyjigi bor (O‘quvchilar → Beyjik). Dars kartasidagi **Beyjik skanerlash** kamerani ochadi: beyjikni ko‘rsating, o‘quvchi shu darsda bor deb belgilanadi, tovush va ro‘yxatda qator bilan (bor, allaqachon belgilangan, dars yo‘q, beyjik emas). Bugun sahifasi tepasidagi tugma kirish eshigida butun kun uchun shunday ishlaydi: har bir beyjik o‘quvchining hozir ketayotgan yoki bugungi keyingi darsiga mos keladi.",
            "USB yoki Bluetooth qo‘l skaneri ham ishlaydi: u kodni maydonga o‘zi yozadi va Enter bosadi, shuning uchun kirishdagi planshetga kamera kerak emas. Bunday belgilar boshqa belgilar kabi hisoblanadi: coinlar, avto SMS va davomat foizi ularga ergashadi, o‘qituvchi esa jadvaldagi belgini tuzatishi mumkin.",
          ],
        },
        install: {
          title: "Kampus telefoningizda",
          body: [
            {
              steps: [
                "Android’da Kampusni Chrome’da oching, menyuni ochib **Ilovani o‘rnatish** (yoki **Bosh ekranga qo‘shish**)ni tanlang.",
                "iPhone’da uni Safari’da oching, **Ulashish**, so‘ng **Bosh ekranga qo‘shish**ni bosing.",
                "Shundan so‘ng Kampus o‘z belgisidan to‘liq ekranda ochiladi va o‘qituvchilar uchun birinchi sahifa «Bugun» bo‘ladi.",
              ],
            },
          ],
        },
      },
    },
    teaching: {
      title: "Guruhga dars berish",
      summary:
        "O‘qituvchining darsi boshidan oxirigacha: davomat, baholar, uy vazifasi, materiallar, video va coinlar.",
      sections: {
        day: {
          title: "Sizning guruhlaringiz",
          body: [
            "Tizimga kirganingizdan so‘ng **Bugun** sahifasiga tushasiz — kun darslari bir bosishda davomat bilan; Guruhlar sahifasida faqat siz dars beradigan yoki support qiladigan guruhlar ko‘rinadi. Bugungi dars haqida hamma narsani bitta sahifada topish uchun guruhni oching. Menyungiz qisqa: Bugun, Tekshirish, Guruhlar va O‘quvchilar; Dars jadvali, E‘lonlar, Imtihonlar va Yordamchi **Yana** ostiga yig‘ilgan; Kampusning qolgan qismi ofis uchun.",
            "Imtihon jadvali faqat administrator uni o‘qituvchilar uchun yoqqan bo‘lsa ko‘rinadi. To‘lovlar va o‘quvchi balanslari, administrator buni sozlamagan bo‘lsa, sizga ko‘rinmaydi.",
            "Markazingiz ruxsat bergan bo‘lsa, guruh sahifasida jadval yonida **Vaqtni o‘zgartirish** tugmasi chiqadi: dars kunlarini tanlang va har bir kunga o‘z boshlanish va tugash vaqtini bering, masalan dushanba 20:30 va juma 16:30. O‘tgan darslaringiz o‘zgarmaydi, yangi vaqt bugundan boshlanadi, o‘quvchilarga esa Telegram orqali xabar berish mumkin. Boshqa guruhning xonasi yoki o‘zingizning boshqa darslaringiz bilan to‘qnashadigan vaqt qabul qilinmaydi; bunda ofisga murojaat qiling.",
          ],
        },
        attendance: {
          title: "Davomat qilish",
          body: [
            {
              steps: [
                "Guruhni oching va **Davomat** yorlig‘ida qoling. Joriy oy bo‘lmasa, yuqorida oyni tanlang.",
                "Bugungi ustunni toping. O‘quvchi katagini bir marta bossangiz keldi, yana bossangiz kelmadi, uchinchi marta bossangiz sababli, yana bir marta bossangiz belgi tozalanadi.",
                "Jadval ustidagi **Mavzu** qatoriga dars mavzusini yozing va bo‘lsa, dars fayliga havolani qo‘ying. O‘quvchilar mavzuni o‘z sahifasida ko‘radi.",
              ],
            },
            "Markaz “faqat dars vaqtida yo‘qlama” ni yoqqan bo‘lsa, kataklar faqat dars davom etayotganda ochiladi; adminlarga bu cheklov yo‘q. Jadvalda bo‘lmagan darsni yozish uchun **Qo‘shimcha dars** dan foydalaning va sana hamda vaqtni tanlang.",
            {
              note: "Davomat o‘quvchining davomat foizini, kelmagan bola haqida ota-onaga avto-SMSni va darsga kelgani uchun avtomatik coinlarni, agar ular yoqilgan bo‘lsa, ishga tushiradi.",
            },
            "Dars mavzusini belgilaganda **O'quvchilar uchun izoh** ham yozishingiz mumkin: nima o'tildi, nimani takrorlash, nima olib kelish kerak. U o'quvchilar sahifasida shu dars ostida ko'rinadi va ularga Telegram orqali boradi; video darsda **Dars** panelida ham shu izoh bor. Dars tugagach o'quvchilar uni 1 dan 5 gacha yulduz bilan baholaydi va bir qator izoh qo'shishi mumkin; o'rtacha baho davomat jadvalida dars sanasi yonida ko'rinadi, ismlar va izohlar esa shu oynada ochiladi.",
          ],
        },
        grades: {
          title: "Baholar",
          body: [
            "**Baho** yorlig‘ida xuddi shunday jadval bor. Katakni bosing va bahoni guruhning baholash tizimida kiriting: kursga qarab CEFR darajasi, IELTS bali, 1 dan 5 gacha yoki 0 dan 100 gacha. Har bir o‘quvchining o‘rtacha bahosi o‘ng tomonda hisoblanadi. Baholar o‘quvchining shaxsiy sahifasida va progress yorlig‘ida ko‘rinadi.",
            "**Baholar jurnali** yorlig‘i hamma narsani har bir talaba uchun bitta yakuniy bahoga birlashtiradi: dars baholari, uy vazifasi (qabul qilingan ish rubrika bali yoki 100% sifatida, qaytarilgan yoki bajarilmagan ish 0% sifatida hisoblanadi), mashqlar, testlar va imtihonlar. Har bir qismning o‘rtachasi olinadi, so‘ng Sozlamalar → Kurslar → Baho vaznlari bo‘limida belgilangan vaznlar bo‘yicha hisoblanadi (odatiy: 30% darslar, 30% uy vazifasi, 20% testlar, 20% imtihonlar; beshta son yig‘indisi 100). Hali yozuvi yo‘q qism hisobga olinmaydi, yakuniy baho guruh baholash shkalasining darajasiga o‘giriladi.",
          ],
        },
        homework: {
          title: "Uy vazifasi",
          body: [
            "Har darsga bitta uy vazifasi. O‘quvchilar shaxsiy havolasidan javob beradi; siz har bir javobni shu yerda qabul qilasiz yoki qaytarasiz.",
            {
              steps: [
                "**Uy vazifasi** yorlig‘ida **Vazifa berish** ni bosing, darsni tekshiring (oyna oxirgi o‘tilgan darsda ochiladi) va vazifani yozing. Nutq mashqi uchun **Og‘zaki vazifa** ni belgilang: o‘quvchi javobini o‘z sahifasida ovozli yozib oladi. Xohlasangiz, havola yoki fayl va muddat qo‘shing.",
                "Har bir vazifa kartochkasi nechta o‘quvchi javob bergani va nechta javobni qabul qilganingizni ko‘rsatadi. Javoblarni o‘qish uchun kartochkani oching; har birida o‘quvchining matni va fayli bor.",
                "Tekshirishni kutayotgan javobda ikkala tugma ham bor: **Qabul qilish** yoki **Qaytarish** ni bosing, kerak bo‘lsa, o‘quvchi uchun izoh bilan; og‘zaki vazifada o‘quvchi yozuvi shu yerda eshitiladi va o‘z ovozli javobingizni yozib olishingiz mumkin. Qaytarilgan javob o‘quvchiga “bajarish kerak” holatida qaytadi.",
              ],
            },
            "Telegramga ulangan o‘quvchilar vazifa berilganda, o‘zgartirilganda, qabul qilinganda yoki qaytarilganda xabar oladi. Uy vazifasi uchun avtomatik coinlar yoqilgan bo‘lsa, qabul qilingan javob coinlarni o‘zi beradi.",
            "**Yangi topshiriq** butun guruh uchun, darsga bog‘lamay, loyiha yoki insho beradi: nomi, vazifa, muddat va ballari bilan mezonlar **rubrikasi**. O‘quvchilar uy vazifasi kabi o‘z sahifasidan javob beradi; javobni qabul qilganda yoki qaytarganda har bir mezonga ball qo‘yasiz, o‘quvchi ballarni rubrika yonida ko‘radi. Topshiriqlar tekshirish navbatida ham chiqadi.",
          ],
        },
        checking: {
          title: "Tekshirish navbati",
          body: [
            "Menyudagi **Tekshirish** barcha guruhlaringizdan sizni kutayotgan uy vazifasi javoblarini, eng eskisi birinchi, bir joyga yig‘adi: vazifa va o‘quvchining matni yoki yozuvi. Menyu bandidagi raqam – kutayotgan javoblar soni.",
            "Klaviaturadan ishlang: **J** va **K** (yoki strelkalar) javoblar orasida o‘tadi, **A** tanlanganini qabul qiladi, **R** qaytarish uchun izoh oynasini ochadi, **Enter** qaytarishni yuboradi, **Esc** oynani yopadi. Har bir qaror o‘quvchiga guruh sahifasidagidek xabar beradi, qabul qilingan javob coin olib keladi.",
          ],
        },
        stream: {
          title: "Guruh lentasi",
          body: [
            "**Lenta** yorlig‘i guruhning devori. Darslar orasida guruh bilishi kerak bo‘lgan narsani yozing: nimaga tayyorlanish, havola, eslatma. Doim ko‘rinib turishi kerak bo‘lgan post uchun **Yuqoriga mahkamlash**ni belgilang. Talabalar uni o‘z sahifasida o‘qiydi va izoh qoldira oladi; siz post ostida javob berasiz, izohni o‘chirasiz yoki postga izohlarni yopasiz. Har bir yangi post talabalarning Telegramiga ham boradi.",
          ],
        },
        chat: {
          title: "Guruh bilan chat",
          body: [
            "Guruh sahifasidagi **Chat** yorlig‘i siz, ofis va guruh o‘quvchilari o‘rtasidagi suhbat. Eslatma yozing yoki savolga javob bering; o‘quvchilar buni o‘z sahifasida, Telegramni ulaganlar esa botdan xabar sifatida ham o‘qiydi. Chatni guruhdagi hamma ko‘radi, shuning uchun shaxsiy masalalarni izoh yoki qo‘ng‘iroqqa qoldiring.",
            "O‘quvchi o‘z sahifasidan yoki shunchaki botga yozib javob beradi: xabar shu chatga **Telegram orqali** belgisi bilan tushadi, markaz botining xabarnomalarini oladigan o‘qituvchilarga nusxasi Telegramga keladi. Yorliqni ochish chatni o‘qilgan deb belgilaydi; arxivlangan guruh chati o‘qiladi, lekin hech kim yoza olmaydi.",
            "Xabar yonidagi uch nuqta amallarni ochadi. **Shikoyat qilish** guruh o‘qituvchilari va ofisga xabar bu yerda bo‘lmasligi kerakligini bildiradi; **… xabarlarini yashirish** bitta o‘quvchining xabarlarini, chat ustidagi **Yana ko‘rsatish** ni bosguningizcha, faqat sizda yashiradi; **Xabarni o‘chirish** xabarni chatdan hamma uchun olib tashlaydi. O‘z xabarlaringizni doim o‘chira olasiz, guruh o‘qituvchisi (yoki guruhlarni tahrirlash huquqi bor xodim) esa istalgan xabarni o‘chiradi. Xabar ustidan shikoyat tushganda qo‘ng‘iroqchada bildirishnoma olasiz, chat ustidagi qator nechta xabar qaror kutayotganini aytadi, xabar ostida esa shikoyatlar sabablari bilan turadi: **O‘chirish** yoki **Qoldirish** ni bosing. Har bir shikoyat, o‘chirish va qaror amallar jurnaliga yoziladi.",
          ],
        },
        materials: {
          title: "Materiallar",
          body: [
            "**Materiallar** yorlig‘ida guruh uchun fayllar va havolalar turadi: darslik bobi, taqdimot, yozuv. Birini muayyan dars uchun yoki butun guruh uchun qo‘shing. O‘quvchilar ularni o‘z sahifasidan ochadi va yuklab oladi. Video darslar yozuvlari bu yerga o‘zi tushadi va Sozlamalar → Integratsiyalar → Video darslar bo‘limida belgilangan kunlar o‘tgach o‘chiriladi.",
            "Yozuv ostida uni qancha o‘quvchi ochgani va qanchasi oxirigacha ko‘rgani ko‘rinadi. Sozlamalar → Integratsiyalar → Video darslar bo‘limida **Yozuvlarning striming nusxalarini tayyorlash** yoqilsa, har bir yangi yozuv fonda bir necha sifatga o‘giriladi: u iPhone’da va zaif internetda ham ochiladi; tayyor bo‘lgach qatorda «moslashuvchan sifatda uzatiladi» yozuvi chiqadi.",
          ],
        },
        video: {
          title: "Video darslar",
          body: [
            "Guruh sahifasidagi video dars kartochkasi qo‘ng‘iroq davom etayotgan-etmayotganini va bugungi dars vaqtini ko‘rsatadi.",
            {
              steps: [
                "**Video darsni boshlash** ni bosing. Brauzeringiz kamera va mikrofonga ruxsat so‘raydi; ikkalasiga ham ruxsat bering, oldindan ko‘rinishni tekshiring va **Darsga qo‘shilish** ni bosing.",
                "Siz boshlashingiz bilan o‘quvchilar shaxsiy havolasidan qo‘shiladi; ularning sahifasi ularni o‘zi kiritadi. Xodimlar guruh sahifasidan **Qo‘shilish** bilan qo‘shila oladi.",
                "Qo‘ng‘iroqda ekraningizni ko‘rsatishingiz, faylni hammaga ko‘rsatishingiz, bir kishining yoki hammaning mikrofonini o‘chirishingiz, ko‘tarilgan qo‘llarni ko‘rishingiz, chatda yozishingiz va darsni yozib olishingiz mumkin. Yozuv guruh materiallarida saqlanadi.",
                "Tugatganingizda **Hamma uchun yakunlash** ni bosing. O‘quvchilar faqat siz yangi dars boshlaganingizdan keyin qayta qo‘shila oladi.",
              ],
            },
            "**Dars havolasini nusxalash** (pastki paneldagi zanjir belgili tugma, **Chiqish** yonida) butun guruh uchun bitta havolani nusxalaydi: darsdan chiqmasdan uni guruhning Telegram chatiga tashlashingiz mumkin; ekran yoki fayl ko‘rsatayotganingizda ham xuddi shunday ishlaydi. Havola **Qatnashchilar** bo‘limida ham turadi: u yerdan uni o‘qib berish yoki belgilab olish mumkin. Havolani ochgan o‘quvchi avval tizimga kiradi, so‘ng shu guruhdagi o‘z sahifasiga tushadi va **Darsga qo‘shilish** ni bosadi. Havola har bir darsda bir xil va unda sir yo‘q: shu guruhda o‘qimaydigan kishi kirgach, dars boshqa guruh uchun ekanini ko‘radi. Darsda yolg‘iz bo‘lganingizda yuqoridagi qator ham shu tugmani taklif qiladi.",
            "Kimdir ulana olmasa, uning tarmog‘i to‘g‘ridan-to‘g‘ri qo‘ng‘iroqlarni to‘sayotgan bo‘lishi mumkin; administrator Sozlamalar → Integratsiyalar → Video darslar bo‘limida relay server qo‘sha oladi.",
            "**Doska** (qalam tugmasi) hammaning ekraniga umumiy doskani chiqaradi: qalam yoki o‘chirg‘ich bilan chizing, kerak bo‘lganda o‘quvchilarga chizishga ruxsat bering, qaytaring va tozalang; **Materiallarga saqlash** doska rasmini dars ostida saqlaydi.",
            "**Xonalar** o‘quvchilarni guruh ishi uchun 2-6 kichik xonaga bo‘ladi, belgilangan vaqtga yoki siz yopgunizcha. Xonadagilar faqat bir-birini ko‘radi va eshitadi; istalgan xonaga kirishingiz, odamlarni o‘tkazishingiz, barcha xonalarga bir xabar yuborishingiz va bir tugma bilan hammani qaytarishingiz mumkin.",
            "**Dars** qo‘ng‘iroq davomida bugungi mavzu, materiallar va uy vazifasi bilan yon panelni ochadi; mavzuni shu yerda kiritishingiz mumkin, o‘quvchilar materiallarni yangi oynada ochadi.",
            "**Faylni hammaga ko‘rsatish** (paneldagi taqdimot ekrani tugmasi yoki **Dars** paneli) materialni hammaning ekraniga chiqaradi, telefon va planshetda ham. **Shu qurilmadagi faylni ko‘rsatish** tugmasini bosib PDF, rasm, audio yoki video faylni (20 MB gacha) tanlang yoki ro‘yxatdagi material yonidagi tugmani bosing; tanlangan fayl dars materiallariga saqlanadi. PDF sahifalarini siz varaqlaysiz, hamma siz bilan birga ko‘radi. Qalam sahifa yoki rasm ustiga chizadi, har bir sahifaning chizmalari o‘zida qoladi. Video yoki audio fayl sizning pleyeringiz bilan bir vaqtda ijro etiladi: ijro, pauza yoki o‘tkazishni bossangiz, hammaning pleyeri shuni takrorlaydi. Har kim lupa tugmasi bilan sahifani o‘zi uchun kattalashtira oladi. YouTube havolasi pleyer bo‘lib ochiladi va uni har kim o‘zi ishga tushiradi; boshqa havolalar hamda Word yoki PowerPoint fayllari ochish tugmasi bilan ko‘rsatiladi, shuning uchun slaydlarni xonada ko‘rsatish uchun PDF qilib saqlang. **Ko‘rsatishni to‘xtatish** materialni hamma ekranlardan oladi.",
            "Kompyuterda Chrome yoki Edge orqali ekran ko‘rsatganda brauzer varag‘ini tanlang va **Varaq ovozini ham ulashish** belgisini qo‘ying: o‘quvchilar varaq ovozini mikrofoningiz bilan birga eshitadi, yozuvda ham u saqlanadi.",
            "**Ekranni ko‘rsatish** to‘xtatmaguningizcha kamerangiz o‘rniga ekraningizni yuboradi. U hammaning ekranida katta joyni egallaydi, ochiq doska yoki ko‘rsatilgan fayl esa siz boshlaganda yopiladi; ularni ekraningiz ustidan ochsangiz, boshqalar endi ekraningizni ko‘rmayotgani haqida satr chiqadi, **Ekranimni ko‘rsatish** tugmasi uni qaytaradi. Ko‘rsatish boshlanmasa, sababi dars tepasida **Yana urinish** tugmasi bilan yoziladi: Mac’da brauzerga Tizim sozlamalari → Maxfiylik va xavfsizlik → Ekran va tizim ovozini yozish bo‘limida ruxsat kerak (brauzeringizni yoqing va uni qayta ishga tushiring); boshqa hollarda boshqa oynani yoki butun ekranni tanlang. Tasvir ko‘pi bilan Full HD o‘lchamida yuboriladi va katta guruhda kichrayadi, chunki kompyuteringiz har bir qatnashchiga alohida nusxa yuboradi; olti kishidan katta guruh uchun **Faylni hammaga ko‘rsatish** internetingizga yengilroq. Darsning o‘z varag‘i brauzer ro‘yxatida yo‘q, butun kompyuter ovozi esa faqat brauzer undan dars ovozlarini chiqarib tashlay oladigan joyda ulashiladi, shuning uchun hech kim o‘zini kechikib eshitmaydi.",
            "**Kichik oyna** (paneldagi «rasm ichida rasm» tugmasi; kompyuterda Chrome va Edge): hamma narsaning ustida turadigan kichik oyna, unda dars qatnashchilari, mikrofon va kamera tugmalari, **Darsga qaytish** va **Chiqish** bor. Dars paytida boshqa varaqqa o‘tsangiz, u o‘zi ochiladi va qaytganingizda yopiladi, buning uchun mikrofoningiz yoki kamerangiz ishlatilayotgan bo‘lishi kerak; tugma uni qo‘lda ochadi va yopadi, masalan boshqa dasturda ishlayotganingizda. Ekraningizni ko‘rsatayotganingizda unda o‘quvchilar va ko‘tarilgan qo‘llar ko‘rinadi. O‘zi ochilmasligi uchun Chrome’da manzil chap tomonidagi belgini bosing va Kampus uchun **Avtomatik «rasm ichida rasm»** ni o‘chiring. Safari’da tugma tugmalarsiz bitta tasvirni ustda ko‘rsatadi; Firefox, telefon va planshetlarda kichik oyna yo‘q.",
            "Planshet yoki telefonda brauzer ekranni ko‘rsata olmaydi: Android brauzerlari qaysi versiyada bo‘lishidan qat’i nazar buni veb-sahifaga bermaydi, Apple esa faqat iPadOS va iOS 27 dan ruxsat beradi (Google Meet telefonda buni qila oladi, chunki u o‘rnatilgan ilova). Shuning uchun ekran tugmasi buni tushuntiradi va o‘rniga ishlaydiganini taklif qiladi: doska, **Faylni hammaga ko‘rsatish** yoki **Kamerani almashtirish** — planshetning orqa kamerasini yoqadi, shunda kitob yoki sahifani hujjat kamerasidek ko‘rsatasiz. Qurilmada bir nechta kamera bo‘lsa, shu tugma har doim panelda turadi. Xonadagi qolgan hamma narsa sensor bilan ishlaydi: rasmni bosib katta ko‘rsating, doskaga barmoq yoki qalam bilan chizing.",
            "**So‘rovnoma**: 2-6 javobli tez savol bering. O‘quvchilar javobni bosadi va o‘zgartira oladi; siz sonlarni va kim nimani tanlaganini darhol ko‘rasiz, o‘quvchilar natijani so‘rovnomani yopganingizdan keyin ko‘radi. Natijalar guruh sahifasida oxirgi video dars ostida saqlanadi.",
            "O‘quvchilar qo‘l ko‘tarishi mumkin; navbat ularning rasmida raqam bilan va **Qatnashchilar** → **Ko‘tarilgan qo‘llar** ro‘yxatida ko‘rinadi, u yerda qo‘lni tushirish mumkin. Ism yonidagi yulduzcha shu odamni hammaning ekranida katta ko‘rsatadi. **Diqqat rejimi** (ramka tugmasi) o‘quvchilarga faqat sizni, ko‘rsatilgan odamni va ulashilgan ekranni ko‘rsatadi; ular bir-birini eshitishda davom etadi. Hamma reaksiya yubora oladi; o‘quvchilar **sekinroq** yoki **tezroq** deb ham ayta oladi, buni faqat siz yuqorida son sifatida ko‘rasiz.",
            "Darsga tegishli qo‘ng‘iroqdan keyin **Oxirgi video dars** qatorini oching va **Qo‘ng‘iroqdan davomat**ni bosing. Kampus Sozlamalar → Integratsiyalar → Video darslarda belgilangan daqiqa (standart 10) davomida onlayn bo‘lganlarni keldi, qolganlarni kelmadi deb taklif qiladi va kechikib qo‘shilganlarni belgilaydi. Noto‘g‘risini o‘zgartiring va **Darsga qo‘llash**ni bosing; belgilar odatdagi davomat qoidalari bo‘yicha qo‘yiladi.",
            "Bitta o'quvchili guruhda Sozlamalar → Integratsiyalar → Video darslar bo'limida belgilangan daqiqalar davomida (**Yakka darsda o'quvchi kelmaganini yozishdan oldin kutish daqiqalari**, odatda 15; qo'ng'iroq boshlanishi va dars boshlanishidan kechrog'idan hisoblanadi) qo'ng'iroqda yolg'iz kutgan bo'lsangiz, Kampus o'quvchiga \"kelmadi\" qo'yadi, o'quvchi va ota-onasiga Telegram orqali xabar beradi va xonada sizga banner ko'rsatadi. O'quvchi keyin kelsa, bahoni **Qo'ng'iroq bo'yicha davomat** orqali o'zgartiring.",
          ],
        },
        links: {
          title: "O‘quvchilarning shaxsiy havolalari",
          body: [
            "Har bir o‘quvchining shu guruh uchun bitta shaxsiy havolasi bor; u video dars, darslar, uy vazifasi, materiallar, baholar va to‘lovlar turadigan sahifasini ochadi. Hammasini ko‘rish, birini nusxalash, hammasini nusxalash yoki telefon raqami bor har bir o‘quvchiga SMS orqali yuborish uchun video kartochkasidagi **O‘quvchilar havolalari** ni bosing. Havola begonaga o‘tib ketsa, o‘sha o‘quvchi uchun yangisini yarating; eskisi darhol ishlamay qoladi.",
            "Shaxsiy havola o‘quvchi sahifasini kirishsiz ochadi, shuning uchun har birini faqat o‘z o‘quvchisiga yuboring. Butun guruhga xabar uchun video dars ichidagi **Dars havolasini nusxalash** dan foydalaning: u havola avval har kimdan tizimga kirishni so‘raydi.",
          ],
        },
        coins: {
          title: "Coin berish",
          body: [
            "Coinlar o‘quvchilarni rag‘batlantiradi hamda reyting va marketplace ga asos bo‘ladi. **Coinlar** yorlig‘ida **Coin berish** ni bosing, o‘quvchini va markaz sozlagan ro‘yxatdan sababni tanlang; har bir sababning maksimumi bor. Davomat, uy vazifasi, test natijalari va tug‘ilgan kun uchun avtomatik coinlarni administrator sozlaydi va sizdan hech narsa talab qilmaydi.",
            "Talabalar coinlardan tashqari **nishonlar** ham to‘plashadi: birinchi qabul qilingan uy vazifasi, o‘nta uy vazifasi, ketma-ket o‘nta darsga qatnashish, mukammal oy, o‘nta mashq, benuqson mashq, 90 % va undan yuqori test, 100 coin. Ular yozuvlar shunga yetishi bilan avtomatik beriladi, talabaning sahifasida va profilining Progress yorlig‘ida ko‘rinadi va Telegramiga xabar qilinadi.",
          ],
        },
        tests: {
          title: "Testlar",
          body: [
            "**Test** yorlig‘ida guruhingizga berilgan testlar ro‘yxati turadi. O‘quvchilar ularni qog‘ozda yoki sinfda topshiradi; siz har bir o‘quvchining natijasini test sahifasida **Natija kiritish** orqali kiritasiz. Keyin **Bilim tahlili** yorlig‘i guruh fan, test va sana bo‘yicha qanday natija ko‘rsatganini ko‘rsatadi, shunda qaysi mavzularni takrorlash kerakligini ko‘rasiz.",
          ],
        },
      },
    },
    students: {
      title: "O‘quvchilar",
      summary:
        "O‘quvchilar ro‘yxati, o‘quvchi profili, uning guruhlari, ota-onasi, tarixi va ketishi.",
      sections: {
        list: {
          title: "O‘quvchilar ro‘yxati",
          body: [
            "O‘quvchilar hammani rasmi, bahosi, keyingi to‘lov sanasi, telefoni, guruhlari va balansi bilan ko‘rsatadi. Kurs, maktab, o‘qituvchi, guruh, guruhdagi holat (faol, yangi, muzlatilgan, sinov darsidan ketganlar, guruhsiz) yoki to‘lov holati (to‘lov vaqti yaqinlashgan, qarzdor, qarzdor bo‘lmagan, ortiqcha to‘lov) bo‘yicha saralang. **Arxiv** ko‘rinishi ketgan o‘quvchilarni ko‘rsatadi.",
            "Yuqoridagi tugmalar: **Yangi qo‘shish**, ro‘yxat uchun **Excel**, **Excel orqali import**, saralangan o‘quvchilarga **SMS yuborish** va ro‘yxatdagi har bir o‘quvchi uchun QR kodli beyjik chop etadigan **Beyjiklar**.",
          ],
        },
        bulk: {
          title: "Bir vaqtda ko‘pchilik ustida amal",
          body: [
            "O‘quvchilar ro‘yxatidagi har bir qatorda belgilash katakchasi bor, sarlavhadagi katakcha butun sahifani belgilaydi. Nimadir belgilanishi bilan tanlanganlar ustidagi amallar paneli chiqadi: **Guruhga qo‘shish** (hammasi uchun bitta guruh, qo‘shilish sanasi va holat), **Chegirma berish** (har birining tanlangan guruhdagi a‘zoligiga chegirmali narx va oylar), **SMS yuborish**, faqat belgilanganlar bilan **Excel** va **Arxivlash**, arxiv ko‘rinishida esa **Tiklash**. Amal tegishli bo‘lmagan o‘quvchilar, masalan guruhda allaqachon borlar, o‘tkazib yuboriladi va natija qatorida sanaladi.",
            "Lidlar doskasi ham shunday ishlaydi: kartochkalarni belgilang, so‘ng doska ustidagi panelda **Guruhga qo‘shish**, ustunga **Ko‘chirish**, **SMS yuborish**, **Arxivlash** yoki **Tiklash**.",
          ],
        },
        add: {
          title: "O‘quvchi qo‘shish",
          body: [
            {
              steps: [
                "**Yangi qo‘shish** ni bosing. Ism familiya, telefon va tug‘ilgan sanani kiriting; jinsi, izoh va o‘quvchi qayerdan kelganini qo‘shing.",
                "O‘quvchini darhol guruhga qo‘yish uchun **Guruhga qo‘shish** ni oching: ro‘yxatni filial, o‘qituvchi yoki kurs bo‘yicha toraytiring, guruhni, qo‘shilish sanasini va holatni (Yangi, Sinov yoki Faol) tanlang.",
                "Bo‘lsa, **Ota-ona telefon raqamini qo‘shish** va **Maktab qo‘shish** ni oching. Ota-onalar davomat va to‘lovlar haqida SMS olishi mumkin.",
                "**Saqlash** ni bosing. Profil ochiladi.",
              ],
            },
            "Qo‘shilishga rozi bo‘lgan lidlarni lidlar doskasidan aylantirgan ma’qul, bu o‘quvchini yaratadi va manbani saqlab qoladi; “Lidlar” ga qarang.",
          ],
        },
        signInRequests: {
          title: "Kirish so‘rovlari",
          body: [
            "Telefon raqami hali Kampusda bo‘lmagan odam ham uni kirish sahifasida Telegram kodi bilan tasdiqlashi mumkin. U ichkariga kiritilmaydi: ismini yozadi, filialni tanlaydi, guruhini ko‘rsatishi mumkin va kutadi. O‘quvchi qo‘sha oladigan xodimlarga bildirishnoma keladi, O‘quvchilar sahifasining tepasida esa qator chiqadi: **kishi Telegram orqali kirdi va ruxsat kutmoqda**. Xodimlarning kirish sahifasida qoldirilgan so‘rovlar Sozlamalar → Xodimlar sahifasida, xodim qo‘sha oladiganlarga ko‘rinadi.",
            {
              steps: [
                "O‘sha qatordagi **Ko‘rish** ni bosing yoki bildirishnomani oching.",
                "Ism, telefon va izohni tekshiring. Telefonni Telegram tasdiqlagan; bu odam kimligini esa o‘zingiz hal qilasiz.",
                "**Kiritish** ni bosing va bu kimligini tanlang: **Yangi o‘quvchi** (filial va, xohlasangiz, guruh bilan), **Mavjud o‘quvchi** (telefon o‘sha o‘quvchining kartasiga yoziladi) yoki **O‘quvchining ota-onasi** (telefon ota-ona raqami sifatida qo‘shiladi). Xodimlar sahifasidan kelgan so‘rov siz tanlagan lavozimli yangi xodimga aylanadi.",
                "Yana **Kiritish** ni bosing. Bot odamga xabar beradi va u shu telefon bilan kiradi.",
              ],
            },
            "**Rad etish** ham odamga xabar beradi va so‘rovni **Rad etilganlar** bo‘limiga o‘tkazadi; u yerdan keyinroq baribir kiritish mumkin. Shu telefon Kampusning istalgan joyida qo‘shilsa, so‘rov o‘zi yopiladi. Sozlamalar → Umumiy sozlamalar bo‘limida **O‘qituvchi o‘quvchi qo‘sha oladi** yoqilgan bo‘lsa, so‘rovlarni o‘qituvchilar ham ko‘radi: ular yangi o‘quvchi qo‘sha oladi, telefonni mavjud kartaga yozish uchun esa o‘quvchilarni tahrirlash huquqi kerak.",
          ],
        },
        profile: {
          title: "O‘quvchi profili",
          body: [
            "Yuqori kartochkada balans, baho, ID, telefon, tug‘ilgan sana, o‘quvchi ilova ishlatishi-ishlatmasligi va QR kod ko‘rinadi. Pasport raqami yoki allergiya kabi qo‘shimcha ma’lumot **O‘quvchiga qo‘shimcha ma’lumot qo‘shish** ostiga kiritiladi.",
            "Tugmalar: **Guruhga qo‘shish**, **To‘lov qilish**, **Pul qaytarish**, **Beyjik chiqarish**, **Tahrirlash** va **Qora ro‘yxatga olish**. Pastda yorliqlar: guruhlar, progress, test natijalari, izoh va eslatmalar, SMS, tarix, ota-onasi va qo‘ng‘iroqlar.",
          ],
        },
        groupsTab: {
          title: "Guruhlar va balans",
          body: [
            "**Guruhlar** yorlig‘i har bir guruh uchun o‘quvchining holati, qo‘shilgan sanasi, oylik narxi va shu guruhdagi balansi bilan kartochka ko‘rsatadi. Har bir kartochkadagi taqvim o‘tilgan darslar va davomatni belgilaydi. Kartochkadan to‘lov qilishingiz, o‘quvchini boshqa guruhga ko‘chirishingiz yoki chiqarishingiz mumkin. Kartochkalar ostida har bir to‘lov, qaytarish va chek bilan to‘lov tarixi turadi.",
            "O‘quvchining balansi har bir guruh uchun alohida: har oy guruh narxi (yoki o‘quvchining alohida narxi, yoki chegirma) hisoblanadi va to‘lovlar ayiriladi. Manfiy balans o‘quvchi qarzdor ekanini bildiradi; bosh sahifa bunday o‘quvchilarni qarzdor deb sanaydi.",
          ],
        },
        moreTabs: {
          title: "Progress, izohlar, ota-onasi va qo‘ng‘iroqlar",
          body: [
            "**O‘quvchi progressi** davomat foizini, o‘rtacha bahoni va imtihon natijalarini oy va guruh bo‘yicha ko‘rsatadi. **Test natijalari** topshirishlar va mavzu bo‘yicha aniqlikni ko‘rsatadi. **Izoh va eslatmalar** xodimlar sezgan narsalarni saqlaydi; izohni guruh sahifasidan ham qo‘shish mumkin. **SMS** shu o‘quvchiga yuborilgan har bir xabarni ko‘rsatadi. **O‘quvchi tarixi** yaratilishidan oxirgi to‘lovgacha har bir o‘zgarishning vaqt chizig‘i. **Ota-onasi** da SMS olishi mumkin bo‘lgan, telefonli ota-onalar turadi. **Qo‘ng‘iroqlar** telefoniya integratsiyasi yozib olgan qo‘ng‘iroqlarni ko‘rsatadi va bir bosishda qo‘ng‘iroq qilish uchun **Qo‘ng‘iroq qilish** tugmasi bor.",
          ],
        },
        familyInstalments: {
          title: "Bo‘lib to‘lash va aka-uka, opa-singillar",
          body: [
            "Oylik to‘lovni **ikki yoki uch qismga** bo‘lish mumkin, har birining o‘z muddati bor. Qismlar belgilangach, o‘quvchi sahifasidagi guruh kartasi ularni ko‘rsatadi; qism faqat muddati o‘tgach qarz hisoblanadi, shuning uchun muddati kelmagan qism uchun o‘quvchi qarzdorlar qatoriga tushmaydi va har bir qismdan ikki kun oldin Telegram orqali xabar oladi (Sozlamalar → SMS bo‘limida **To‘lov qismi muddati yaqin** matni yoqilgan bo‘lsa, SMS ham).",
            {
              steps: [
                "O‘quvchi sahifasini oching va «Guruhlar» bo‘limida guruhni toping.",
                "Karta menyusida **Oylik to‘lovni bo‘lish**ni tanlang va oyni ko‘rsating.",
                "Ikki yoki uch qismni muddati va summasi bilan belgilang (**Teng bo‘lish** summalarni oylik to‘lovga teng bo‘ladigan qilib to‘ldiradi) va saqlang. **Bo‘lishni bekor qilish** butun to‘lovni yana oy boshidan muddatli qiladi.",
              ],
            },
            "**Aka-uka va opa-singillar** o‘quvchi sahifasidagi **Oila** kartasida bog‘lanadi: **Aka-uka yoki opa-singilni bog‘lash**, o‘quvchini tanlang va markaz bersa, oilaviy chegirma foizini kiriting. Foiz oila a‘zolarining barcha guruhlari oylik narxidan keyingi hisoblanadigan oydan boshlab oddiy chegirma sifatida chegiriladi va guruhning «Chegirmalar» bo‘limida ham ko‘rinadi; **Oilani tahrirlash** uni o‘zgartiradi, **Oiladan chiqarish** bir o‘quvchi uchun to‘xtatadi. Keyinchalik boshqa guruhga qo‘shilgan oila a‘zosi u yerda ham chegirma oladi.",
          ],
        },
        importExport: {
          title: "Excel import va eksport",
          body: [
            "**Excel orqali import** bir vaqtda ko‘p o‘quvchi qo‘shadi: shablonni yuklab oling, ustun sarlavhalarini saqlagan holda har bir o‘quvchi uchun bir qator to‘ldiring, faylni yuklang va natijani o‘qing, u nechta qator import qilingani va qaysilari nima sababdan o‘tkazib yuborilganini aytadi. Guruh sahifasidan bitta guruhga ko‘p o‘quvchi qo‘shish ham xuddi shunday ishlaydi.",
            "Istalgan ro‘yxatdagi **Excel** ko‘rib turganingizni joriy filtrlar bilan, interfeys tilida yuklab oladi.",
            "Xonalar, kurslar va xodimlar uchun ham Sozlamalar sahifalarida shunday **Excel orqali import** bor, guruhlar uchun Guruhlar sahifasida, ota-onalar uchun O‘quvchilar sahifasidagi **Import** menyusida; shunda Kampus’ga o‘tayotgan markaz bir nechta fayldan yuklanadi. Har bir oynaning o‘z shabloni bor va CSV ham qabul qilinadi. Paroli bo‘lmagan xodimlarga vaqtinchalik parol yaratilib, importdan keyin bir marta ko‘rsatiladi.",
          ],
        },
        leaving: {
          title: "Arxivlash va qora ro‘yxatga olish",
          body: [
            "**Arxivlash** o‘quvchini har bir guruhdan chiqaradi va arxivga o‘tkazadi; keyin uni tiklash mumkin. **Qora ro‘yxatga olish** xuddi shunday qiladi va bundan tashqari qora ro‘yxatdan chiqarilmaguncha o‘quvchini biror guruhga qo‘shishga yo‘l qo‘ymaydi; undan qaytib kelmasligi kerak bo‘lgan odamlar uchun foydalaning. Ikkalasi ham ro‘yxatdagi qator menyusida va profilda bor. O‘quvchini qolganlarini saqlab, bitta guruhdan chiqarish guruh sahifasida qilinadi.",
          ],
        },
      },
    },
    payments: {
      title: "To‘lovlar va cheklar",
      summary:
        "To‘lovni kiritish, chek chop etish, pul qaytarish, chegirmalar, to‘lovlar jurnali va onlayn to‘lash.",
      sections: {
        balance: {
          title: "Hisoblash qanday ishlaydi",
          body: [
            "Guruhdagi har bir faol o‘quvchidan har oyning birinchi kunida guruhning oylik narxi hisoblanadi, to‘liq bo‘lmagan birinchi oy uchun esa mutanosib ravishda. A’zolikdagi alohida narx yoki chegirma shu o‘quvchi uchun guruh narxining o‘rnini bosadi. To‘lovlar balansni kamaytiradi; manfiy balans qarzdir. Yangi va sinovdagi o‘quvchilardan faollashtirilguncha to‘lov hisoblanmaydi.",
            "Bosh sahifa qarzdorlar va to‘lovi yaqinlarni sanaydi; o‘quvchilar ro‘yxati to‘lov holati bo‘yicha saralaydi; Moliya sahifasi qarzi bor o‘quvchilarni ko‘rsatadi.",
          ],
        },
        record: {
          title: "To‘lovni kiritish",
          body: [
            {
              steps: [
                "Yuqori panelda **To‘lov** ni bosib o‘quvchini ism yoki telefon bo‘yicha toping, yoki o‘quvchi profilida **To‘lov qilish** ni, yoki guruh sahifasida o‘quvchi qatoridagi **To‘lov** ni bosing.",
                "To‘lov turini (naqd, karta, o‘tkazma, Sozlamalar → Umumiy sozlamalarda sozlanganidek) va, o‘quvchi bir nechta guruhda bo‘lsa, guruhni tanlang. Oyna balans va oylik narxni ko‘rsatadi.",
                "Summani kiriting yoki oylik narxni olish uchun **To‘ldirish** ni bosing. To‘lov qaysi oy uchun ekanini va to‘lov sanasini tanlang, kerak bo‘lsa, izoh yozing. Bonus to‘lov **Bonus** bilan belgilanadi.",
                "**Saqlash** ni bosing. Balans yangilanadi, to‘lov tarixda paydo bo‘ladi va, markaz har to‘lovdan keyin chek chop etsa, chek chop etish uchun ochiladi.",
              ],
            },
            "To‘lovlar uchun avto-SMS sozlangan bo‘lsa, o‘quvchi (va ota-onasi) summa yozilgan xabar oladi. Bot xabarnoma ro‘yxatidagi xodimlar Telegram xabari oladi.",
          ],
        },
        receipt: {
          title: "Chek",
          body: [
            "Har bir to‘lovning cheki bor: uni to‘lov tarixidagi **Chek** havolasidan oching va **Chop etish** ni bosing. Unda markazning nomi, manzili va telefoni, o‘quvchi, guruh, summa, oy, to‘lov turi va kassir QR kod bilan ko‘rsatiladi. Chekda nima ko‘rinishi va logotip qayerda turishi Sozlamalar → Chek sozlamalari bo‘limida jonli ko‘rinish bilan sozlanadi.",
          ],
        },
        refund: {
          title: "Pul qaytarish",
          body: [
            "Pul qaytarish faqat Sozlamalar → Umumiy sozlamalarda **Pul qaytarish funksiyasi** tugmasi yoqilgan bo‘lsa mumkin. O‘quvchi profilida **Pul qaytarish** ni bosing, to‘lovni tanlang, summani (o‘sha to‘lovdan qolgan miqdorgacha) va sababni kiriting. Qaytarish to‘lov tarixida va to‘lovlar jurnalida ko‘rinadi, balans esa qayta oshadi.",
          ],
        },
        openingBalances: {
          title: "Boshlang'ich qoldiqlar va to'g'rilashlar",
          body: [
            "Kampus'ga o'tayotgan o'quv markazi o'quvchilarning qarzlari va oldindan to'lovlarini ham olib o'tadi. O'quvchi profilida **Qoldiqni to'g'rilash** ni bosing, guruhni tanlang, o'quvchi qarzdor yoki ortiqcha puli borligini belgilang, summa, turi (**Boshlang'ich qoldiq** yoki **To'g'rilash**), sana va izohni kiriting. Summa to'lov kabi balansga qo'shiladi: qarz darhol qarzdorlar ro'yxatida, eslatmalarda va hisobotlarda ko'rinadi, qator esa to'lov tarixi ostida paydo bo'ladi va pul qaytarish huquqi bor xodim uni o'chira oladi.",
            "Ko'p o'quvchi uchun birdaniga: O'quvchilar sahifasida **Boshlang'ich qoldiqlarni import qilish** ni bosing, shablonni yuklab oling va har bir o'quvchi va guruh uchun bir qator to'ldiring. Qarz manfiy, o'quvchining ortiqcha puli musbat son bilan yoziladi; «qarz» nomli ustun ham ishlaydi (musbat son = qarzdor). O'quvchi Kampus ID, telefon yoki aniq ism bo'yicha, guruh nomi bo'yicha topiladi (o'quvchi bitta guruhda bo'lsa, guruh shart emas), «filial» ustuni boshqa filialni ko'rsatishi mumkin. Birinchi yuklash faqat oldindan ko'rsatadi: qaysi qatorlar mos kelgani va qaysilari o'tkazib yuborilishi; **Import qilish** bosilmaguncha hech narsa yozilmaydi. O'quvchining boshlang'ich qoldig'i bo'lgan guruh o'tkazib yuboriladi, shuning uchun bir xil faylni ikki marta yuklash hech kimning qarzini ikki baravar qilmaydi.",
            "Ko‘chishning ixtiyoriy ikkinchi bosqichi: **Arxivdagi o‘quvchilarni import qilish** oldingi tizimda allaqachon ketgan o‘quvchilarni oladi, har biri uchun guruh, kelgan va ketgan sanalar hamda sabab bilan bir qator; har biri yopilgan a‘zolikka ega arxivdagi o‘quvchi bo‘ladi, shunda ketganlar hisoboti va arxiv birinchi kundan to‘liq bo‘ladi. **To‘lovlar tarixini import qilish** oldingi tizimda qilingan to‘lovlarni oladi, har biri uchun o‘quvchi, guruh, summa, sana va usul bilan bir qator; ular o‘quvchining to‘lovlari ostida **Oldingi tizimdagi to‘lovlar** sifatida faqat ma‘lumot uchun ko‘rinadi va balans, qarz yoki hisobotlarni o‘zgartirmaydi. Ikkalasi ham avval ko‘rib chiqishni ko‘rsatadi, allaqachon bor qatorlarni o‘tkazib yuboradi va o‘quvchini Kampus ID, telefon yoki aniq ism bo‘yicha topadi.",
          ],
        },
        discounts: {
          title: "Chegirmalar",
          body: [
            "Chegirma — bitta o‘quvchi uchun bir necha oyga pasaytirilgan oylik narx. Guruh sahifasida **Chegirmalar** yorlig‘ini oching, **Chegirma berish** ni bosing, o‘quvchini, chegirmali narxni, oylar sonini va izohni tanlang. Yorliq necha oy qolganini ko‘rsatadi. Chegirmani olib tashlash uni joriy oydan tugatadi; o‘tgan oylar hisoblanganicha qoladi.",
          ],
        },
        log: {
          title: "To‘lovlar jurnali",
          body: [
            "Sozlamalar → To‘lovlar tashkilot bo‘yicha har bir to‘lov va qaytarishni sana, o‘quvchi, guruh, summa, to‘lov turi va qabul qilgan kassir bilan ko‘rsatadi. Sanalar, to‘lov turi va kassir bo‘yicha saralang; **Excel** uni yuklab oladi. Hisobotlar → To‘lovlar va O‘quvchi to‘lovlari xuddi shu ma’lumotni o‘qituvchi, xodim va o‘quvchi bo‘yicha jamlaydi.",
          ],
        },
        online: {
          title: "Onlayn to‘lash",
          body: [
            "Sozlamalar → Integratsiyalar bo‘limida Payme yoki Click sozlangan bo‘lsa, o‘quvchilar shaxsiy sahifasida **Onlayn to‘lash** ni ko‘radi: ular oy va summani tanlab, karta bilan to‘laydi. Provayder to‘lovni tasdiqlaydi va u Kampusda Payme yoki Click to‘lov turi bilan, o‘quvchi tarixida va jurnalda o‘zi paydo bo‘ladi.",
          ],
        },
      },
    },
    debts: {
      title: "Qarzdorlar",
      summary:
        "Qarz birinchi minusdan to‘lovgacha: ro‘yxat, qo‘ng‘iroqlar va va’dalar, avtomatik eslatmalar.",
      sections: {
        list: {
          title: "Qarzdorlar ro‘yxati",
          body: [
            "**Qarzdorlar** filialdagi balansi minusga tushgan har bir o‘quvchini ko‘rsatadi: summa, qarz necha kundan beri turibdi (birinchi to‘lanmagan oydan hisoblanadi), berilgan va’da, oxirgi marta kim gaplashgani va natijasi. O‘quvchi balansi minusga tushishi bilan paydo bo‘ladi va to‘lagach ro‘yxatdan chiqadi; qo‘lda hech narsa ochish yoki yopish kerak emas.",
            "Ro‘yxat ustidagi kartochkalar qarzdorlar sonini, umumiy qarzni, to‘lashga va’da berganlar va qo‘ng‘iroq kutayotganlar sonini ko‘rsatadi. **Ko‘rsatish** ro‘yxatni ochiq, va’da bergan, qo‘ng‘iroq kerak yoki yopilganlargacha qisqartiradi; qidiruv ism yoki telefonni topadi. **Excel** ro‘yxatni ekrandagidek yuklab beradi.",
          ],
        },
        contact: {
          title: "Qo‘ng‘iroqlar, va’dalar va eslatmalar",
          body: [
            {
              steps: [
                "Qator menyusini ochib **Qo‘ng‘iroq qilib natijani yozish** (telefon raqamlari havola) yoki tashrif, SMS yoki izoh uchun **Aloqani yozish**ni tanlang.",
                "O‘quvchi bilan qanday bog‘langaningizni va natijani belgilang: javob bermadi, to‘lashga va’da berdi, rad etdi, noto‘g‘ri raqam yoki boshqa.",
                "Va’da uchun sanani va kelishilgan bo‘lsa summani kiriting. Holatda **Va’da bergan** belgisi chiqadi, avtomatik eslatmalar shu kungacha to‘xtaydi.",
                "**Telegramda eslatish** o‘quvchining Telegrami ulangan bo‘lsa, markaz boti orqali darhol xabar yuboradi.",
              ],
            },
            "Qarz to‘langach holat **Va’da bajarildi** yoki **To‘landi** deb yopiladi. Va’da qilingan kun o‘tib qarz qolsa, holat yana ochiladi, va’da bajarilmagan deb belgilanadi, filial menejerlariga xabar boradi va qatorga **Qo‘ng‘iroq** belgisi qo‘yiladi. **Tarix** barcha aloqalar va avtomatik xabarlarni ko‘rsatadi.",
          ],
        },
        cadence: {
          title: "Avtomatik eslatmalar",
          body: [
            "Har bir markaz Sozlamalar → Markaz sozlamalari → **Qarz eslatmalari** bo‘limida o‘z tartibini belgilaydi: qarzdor necha kundan keyin Telegram xabari oladi, keyin SMS (Auto SMS sozlamalaridagi qarzdor matni, tugma yoqilgan bo‘lsa) va qo‘ng‘iroqsiz necha kundan keyin filial menejerlari qo‘ng‘iroqchada vazifa oladi. Bo‘sh qoldirilgan maydon bosqichni o‘chiradi. Va’da bergan o‘quvchiga va’da kunigacha eslatilmaydi.",
          ],
        },
      },
    },
    absences: {
      title: "Kelmayotganlar",
      summary:
        "O‘quvchi ketib qolishidan oldin payqash: kim kelmay qo‘ydi, kim qo‘ng‘iroq qildi va nima dedi.",
      sections: {
        list: {
          title: "Kelmayotganlar ro‘yxati",
          body: [
            "**Kelmayotganlar** guruhga kelmay qo‘ygan har bir faol o‘quvchini ko‘rsatadi: guruh va uning o‘qituvchisi, sabab (ketma-ket qoldirilgan darslar yoki uzoq vaqt bitta ham «keldi» belgisi yo‘qligi), qaysi kundan beri, oxirgi kelgan darsi, kim oxirgi marta bog‘langani va natijasi. O‘quvchi davomati qoidalarga tushgan zahoti ro‘yxatda paydo bo‘ladi va yana «keldi» deb belgilansa yoki guruhdan chiqsa ro‘yxatdan chiqadi; hech narsa qo‘lda ochilmaydi va yopilmaydi.",
            "Ro‘yxat ustidagi kartochkalar ro‘yxatdagilarni, hali qo‘ng‘iroq qilinmaganlarni va har bir qoidaga tushganlarni sanaydi. **Ko‘rsatish** ro‘yxatni ochiq, qo‘ng‘iroq qilinmagan yoki yopilganlarga toraytiradi; **Sabab** bitta qoidani tanlaydi; qidiruv ism yoki telefonni topadi. **Excel** ro‘yxatni ko‘ringanicha yuklab beradi. Yangi holatlar har kuni ertalab filial menejerlariga qo‘ng‘iroqchada bildiriladi, dushanba ertalab esa xodimlar Telegramiga har bir filial bo‘yicha xulosa keladi.",
          ],
        },
        contact: {
          title: "Qo‘ng‘iroqlar va natijalar",
          body: [
            {
              steps: [
                "Qator menyusini ochib **Qo‘ng‘iroq qilib natijani yozish**ni (telefon raqamlari — havola) yoki tashrif, xabar yoki izoh uchun **Aloqani yozish**ni tanlang.",
                "O‘quvchi bilan qanday bog‘langaningizni va natijani ko‘rsating: javob bermadi, qaytadi, kasal, guruhdan ketmoqda yoki boshqa; istasangiz izoh qo‘shing.",
                "Qatorda oxirgi aloqa va kim qilgani ko‘rinadi, shunda bitta oilaga ikki marta qo‘ng‘iroq qilinmaydi. **Tarix** barcha aloqalarni ko‘rsatadi.",
              ],
            },
            "Ketishini aytgan o‘quvchi kimdir guruh sahifasida uning a’zoligini tugatmaguncha ro‘yxatda qoladi; qaytgan o‘quvchi keyingi «keldi» belgisi bilan **Qaytdi** deb yopiladi.",
          ],
        },
        rules: {
          title: "Qoidalar",
          body: [
            "Har bir markaz o‘z qoidalarini Sozlamalar → Markaz sozlamalari → **Kelmayotganlar nazorati** bo‘limida belgilaydi: necha dars ketma-ket qoldirilgach o‘quvchi ro‘yxatga tushadi (belgilanmagan darslar va sababli qoldirishlar hisobga olinmaydi) va necha kun «keldi» belgisi bo‘lmasa — faqat guruh shu vaqt ichida kamida ikki marta yig‘ilgan bo‘lsa, shuning uchun o‘qituvchisi davomat qo‘ymaydigan guruh ham ro‘yxatga tushadi. Bo‘sh qoldirilgan maydon qoidani o‘chiradi.",
          ],
        },
      },
    },
    announcements: {
      title: "E‘lonlar",
      summary: "Guruhga, filialga yoki butun markazga bir xabar va uni kim o‘qigani.",
      sections: {
        post: {
          title: "E‘lon joylash",
          body: [
            {
              steps: [
                "Menyudan **E‘lonlar**ni oching va **Yangi e‘lon**ni bosing.",
                "Kimga ekanini tanlang: bir **guruh**, butun **filial** yoki **butun markaz** (butun markazga faqat hamma filialni ko‘radiganlar yoza oladi). O‘qituvchilar o‘z guruhlariga yozadi.",
                "Sarlavha va matn yozing. Talabalar telefoniga ham borishi kerak bo‘lsa **SMS orqali ham yuborish**ni belgilang; bu markazning SMS balansini sarflaydi.",
                "**Joylash**ni bosing. E‘lon darhol har bir manzildagi talabaning shaxsiy sahifasida paydo bo‘ladi, talaba va ota-onalarning ulangan Telegram chatlari uni oladi.",
              ],
            },
            "Hali guruhda bo‘lgan talaba (yangi, sinov, faol yoki muzlatilgan) manzil hisoblanadi. E‘lonni o‘chirish uni sahifalardan olib tashlaydi; yuborilgan xabarlar qoladi.",
          ],
        },
        reach: {
          title: "Kim o‘qidi",
          body: [
            "Har bir e‘londa u qancha talabaga ketgani, qanchasi sahifasida ochgani, Telegramga qancha xabar navbatga qo‘yilgani va so‘ralgan bo‘lsa qancha SMS ko‘rinadi. Talabalar e‘lonlarni o‘z sahifasidagi **Yangiliklar** bo‘limida ko‘radi, yangilari yuqorida, ochilmaganlari belgili; bo‘limni ochish ularni o‘qilgan deb belgilaydi.",
          ],
        },
      },
    },
    exams: {
      title: "Imtihonlar",
      summary:
        "Guruh imtihonlari va mock imtihonlar: rejalashtirish, arizalar, ballar va natijalar.",
      sections: {
        list: {
          title: "Imtihonlar ro‘yxati",
          body: [
            "Imtihonlarda ikkita yorliq bor: bitta guruh uchun o‘tkaziladigan **Guruh imtihonlari** va bir nechta guruh o‘quvchilari uchun pullik ochiq bo‘lgan **Mock imtihonlar**. Holat (boshlanmagan, yakunlangan), guruh va sanalar bo‘yicha saralang. Har bir qatorda sana, vaqt, imtihon oluvchi, xona va o‘quvchilar soni ko‘rinadi. Qator menyusi natijalar varag‘ini ochadi, imtihonni yakunlaydi yoki qayta ochadi, yoki o‘chiradi.",
            "O‘qituvchilar imtihon jadvalini faqat administrator buni Sozlamalar → Umumiy sozlamalarda yoqqan bo‘lsa ko‘radi.",
          ],
        },
        groupExam: {
          title: "Guruh imtihoni",
          body: [
            {
              steps: [
                "**Imtihon qo‘shish** ni bosing va **Guruh imtihoni** turini qoldiring. Nom bering, guruhni tanlang va u oldingi imtihonni takrorlasa, **Qayta topshirish** ni belgilang.",
                "Sanani hamda boshlanish va tugash vaqtini belgilang. **Qo‘shimcha ma’lumotlar** ostida imtihon oluvchi va xonani tanlang.",
                "Baholash tizimini (odatda kursniki) yoki o‘tish bali va maksimal ball bilan **Maxsus** ni tanlang.",
                "**Saqlash** ni bosing. Guruhning har bir faol o‘quvchisi varaqda bo‘ladi.",
              ],
            },
            "Xuddi shu imtihonni guruhning **Imtihonlar** yorlig‘idan, guruh allaqachon tanlangan holda yaratish mumkin.",
          ],
        },
        mockExam: {
          title: "Mock imtihon",
          body: [
            "**Mock imtihon** turini tanlang. Sana va baholashdan tashqari narx va sig‘imni belgilang, so‘ng qaysi guruhlar yozilishi mumkinligini tanlang: kurs, filiallar va o‘quvchi o‘qigan minimal oylar bo‘yicha saralab, guruhlarni tanlang. O‘quvchilar natijalar sahifasidan **O‘quvchi yozish** bilan yoziladi; varaq arizalarni sig‘imga nisbatan ko‘rsatadi.",
          ],
        },
        grading: {
          title: "Natijalarni kiritish",
          body: [
            {
              steps: [
                "Imtihonning **Natijalar** ini oching. Har bir o‘quvchida kelgan-kelmagan tugmasi, ball maydoni va izoh bor.",
                "Kelmagan o‘quvchilarni belgilang; qolganlari uchun ballni kiriting. Daraja va o‘tdi yoki o‘tmadi natijasi baholash tizimi yoki o‘tish balidan hisoblanadi.",
                "**Natijalarni saqlash** ni bosing. Imtihon ochiq ekan, qaytib kelib ballarni o‘zgartirishingiz mumkin.",
                "Ballar yakuniy bo‘lganda **Yakunlash** ni bosing. Yakunlash, agar o‘sha avto-SMS yoqilgan bo‘lsa, natija SMSini yuboradi va varaqni qulflaydi; **Qayta ochish** qulfni ochadi.",
              ],
            },
            "Natijalar o‘quvchining progress yorlig‘ida va shaxsiy sahifasida Natijalar ostida ko‘rinadi.",
          ],
        },
      },
    },
    testsAndCoins: {
      title: "Testlar va coinlar",
      summary:
        "Savollar banki, testlar va natijalar; coin qoidalari, coin berish, reyting va marketplace.",
      sections: {
        bank: {
          title: "Savollar banki",
          body: [
            "Sozlamalar → Test sozlamalarida savollar banki turadi: fan va mavzuli, variantli savollar. **Savol qo‘shish** ni bosing, savolni yozing, javob variantlarini qo‘shing va to‘g‘risini belgilang. Savollarni qidirish va fan hamda mavzu bo‘yicha saralash mumkin. Testda ishlatilgan savolni o‘chirib bo‘lmaydi.",
          ],
        },
        tests: {
          title: "Test yaratish",
          body: [
            {
              steps: [
                "**Testlar** yorlig‘ida **Test yaratish** ni bosing. Nom bering va fanni tanlang.",
                "Vaqt chegarasini, foizdagi o‘tish balini va, bo‘lsa, muddatni belgilang.",
                "Testni topshiradigan guruhlarni belgilang va bankdan savollarni har bir savol uchun ball bilan tanlang.",
                "Qoralama sifatida saqlang, tayyor bo‘lganda **Faollashtirish** ni bosing. Natijalari bor testning savollari qulflangan holda qoladi; davr tugaganda uni **Yopish** bilan yoping.",
              ],
            },
          ],
        },
        attempts: {
          title: "Natijalarni kiritish",
          body: [
            "O‘quvchilar testni sinfda topshiradi; natijani xodimlar kiritadi. Testni oching va **Natija kiritish** ni bosing, o‘quvchi va guruhni tanlang va ballni kiriting. Test qatori topshirishlar sonini va o‘rtacha aniqlikni ko‘rsatadi. Natijalar guruhning **Bilim tahlili** yorlig‘ida, o‘quvchining **Test natijalari** yorlig‘ida va o‘quvchining shaxsiy sahifasida ko‘rinadi. Test natijalari uchun avtomatik coinlar yoqilgan bo‘lsa, o‘tilgan test coinlarni o‘zi beradi.",
          ],
        },
        coinRules: {
          title: "Coin qoidalari",
          body: [
            "Sozlamalar → Coin sozlamalari avtomatik coin tizimini yoqadi yoki o‘chiradi va har bir hodisa nechta coin berishini belgilaydi: darsga kelish, qabul qilingan uy vazifasi, o‘tilgan test va tug‘ilgan kun. Pastda o‘qituvchilar coin berishda tanlashi mumkin bo‘lgan qo‘lda beriladigan sabablar turadi, har birining maksimumi bilan, masalan “Darsda faol, 5 tagacha”. Avtomatik tizimni o‘chirish qo‘lda coin berishga ta’sir qilmaydi.",
          ],
        },
        giveCoins: {
          title: "Coin berish",
          body: [
            "Guruh sahifasining **Coinlar** yorlig‘ida **Coin berish** ni bosing, o‘quvchini, sababni va sabab maksimumi doirasida coin sonini izoh bilan tanlang. Yorliq guruh o‘quvchilarini coinlar bo‘yicha saralab ko‘rsatadi. Berilgan yoki sarflangan har bir coin kim bergani va nima uchun ekani bilan yozib boriladi.",
          ],
        },
        marketplace: {
          title: "Reyting va marketplace",
          body: [
            "Hisobotlar → Coinlar da uchta yorliq bor. **Reyting** o‘quvchilarni hafta, oy yoki butun davr uchun, filial, kurs yoki guruh bo‘yicha coinlar bo‘yicha saralaydi, har bir o‘quvchining tarixi bilan. **Marketplace** — o‘quvchilar coinga sotib olishi mumkin bo‘lgan mahsulotlar ro‘yxati, kategoriyalarga bo‘lingan, narxi va zaxirasi bilan. **Xarid so‘rovlari** o‘quvchilar so‘ragan narsalarni ko‘rsatadi, ularni xodimlar **Yangi so‘rov** bilan kiritadi; coinlarni yechib, mahsulotni topshirish uchun so‘rovni tasdiqlang yoki rad eting.",
          ],
        },
      },
    },
    finance: {
      title: "Moliya",
      summary:
        "Kirim va chiqimlar, oylik reja, bo‘limlar, avanslar, bonuslar, jarimalar va ish haqi.",
      sections: {
        overview: {
          title: "Asosiy ko‘rsatkichlar",
          body: [
            "Moliya filial, yil, oy va to‘lov turi filtrlari bilan ochiladi, so‘ng asosiy ko‘rsatkichlar: tushumlar, chiqimlar, foyda, aktiv balans (o‘quvchilar hali qarz bo‘lgan summa), LTV (bir o‘quvchidan siz bilan bo‘lgan davrdagi o‘rtacha daromad), CAC (har bir yangi o‘quvchi uchun marketing xarajati), marketing samaradorligi va o‘rtacha to‘lov. Halqa diagramma tushumlarni to‘lov turi bo‘yicha bo‘ladi, ustunli diagramma esa yil aylanmasini oyma-oy ko‘rsatadi.",
          ],
        },
        plan: {
          title: "Oylik reja",
          body: [
            "Reja kartochkasi shu oyda har bir faol o‘quvchining oylik to‘lovidan kutilgan summani erishilgan summa bilan solishtiradi. **Tasir vaqti** tugmasi to‘lovlar qilingan oyda yoki tegishli bo‘lgan oyda hisoblanishini o‘zgartiradi. Faol qarzdorlik va oldindan to‘lovlar uning yonida ko‘rsatiladi.",
          ],
        },
        categories: {
          title: "Chiqimlar va kirimlar",
          body: [
            "Ko‘rsatkichlar ostida har birining shu oydagi jami summasi bilan chiqim va kirim bo‘limlari turadi: ijara, maoshlar, kommunal to‘lovlar, reklama yoki kitob sotuvi kabi qo‘shimcha daromad. Yangisini qo‘shish uchun **Bo‘lim** ni bosing.",
            {
              steps: [
                "Yozuvlarini ko‘rish uchun bo‘limni oching.",
                "**Chiqim kiritish** ni yoki kirim uchun **Yangi qo‘shish** ni bosing. Summani, to‘lov turini, sanani, kimga to‘langanini va izohni kiriting.",
                "**Saqlash** ni bosing. Yozuv darhol asosiy ko‘rsatkichlarda va oylik jami summalarda hisobga olinadi.",
              ],
            },
            "Yozuvlarni bo‘lim sahifasidan tahrirlash yoki o‘chirish mumkin; har bir o‘zgarish amallar jurnalida qoladi.",
          ],
        },
        staffMoney: {
          title: "Avanslar, bonuslar, jarimalar, marketing va investitsiyalar",
          body: [
            "**Xodimlarga bonus va jarimalar** kartochkalari hamda Avanslar, Marketing va Investitsiyalar bo‘limlari bir xil turdagi daftarlar, har birining o‘z formasi bor. Avans, bonus yoki jarima xodimga bog‘lanadi va o‘sha oydagi ish haqiga tushadi: bonuslar qo‘shiladi, jarimalar va avanslar ayiriladi. Marketing yozuvlari CAC ko‘rsatkichiga kiradi. Investitsiyalar operatsion ko‘rsatkichlardan alohida saqlanadi.",
          ],
        },
        payroll: {
          title: "Ish haqi",
          body: [
            "**Ish haqi hisobotlari** kartochkasi har oyning ish haqini ko‘rsatadi. Hisoblash uchun oyni oching: har bir xodim uchun bitta qator, doimiy oylik, kurs narxidan foiz × o‘quvchilar, dars haqi × o‘tilgan darslar, talaba ulushi × o‘quvchilar bilan, bonuslar qo‘shilib, jarimalar va avanslar ayirilgan holda, har bir qator ostida guruhlar bo‘yicha taqsimot bilan.",
            {
              steps: [
                "Har bir qatorni tekshiring; maosh hisoblash usuli va stavkalar xodim profilidan va guruhdagi o‘qituvchi ulushlaridan olinadi.",
                "Davomatni, guruh o‘qituvchisini yoki bonusni tuzatgandan keyin **Qayta hisoblash** ni bosing; allaqachon tasdiqlangan qatorlar o‘z summasini saqlab qoladi.",
                "Har bir qator to‘g‘ri bo‘lganda **Tasdiqlash** ni bosing. Tasdiqlash uchun ish haqi huquqi kerak; CEO da u har doim bor.",
                "**Excel** oyni buxgalter uchun eksport qiladi.",
              ],
            },
            "O‘qituvchiga guruhning dam kuni uchun haq to‘lanishi yoki faqat o‘zi kelgan darslar uchun to‘lanishi, hamda o‘qituvchilar o‘z maoshini ko‘rishi Sozlamalar → Umumiy sozlamalardagi tugmalar orqali belgilanadi.",
          ],
        },
        cashClose: {
          title: "Kassa kunining yopilishi",
          body: [
            "Yon menyudagi **Kassa** (to‘lov qabul qiladigan har kimda bor) kassir kunini yopadi. Yopilishda shu kuni bitta filialda siz kiritgan hamma narsa to‘lov turlari bo‘yicha ko‘rinadi: to‘lovlar, qaytarishlar, boshqa kirimlar va kassadan to‘langan chiqimlar. Kutilgan naqd pul Sozlamalar → Umumiy → To‘lov turlari bo‘limida naqd deb belgilangan turlardan yig‘iladi; farq — sanalgan pul minus kutilgan.",
            {
              steps: [
                "**Kunni yopish** tugmasini bosing, filial va kunni tekshiring.",
                "Raqamlarni cheklar bilan solishtiring, naqd pulni sanab **Sanalgan naqd** maydoniga kiriting. Raqamlar farq qilsa, izoh yozing.",
                "Oynadagi **Kunni yopish** tugmasini bosing. Yopilish farqi bilan ro‘yxatda paydo bo‘ladi; qatoridagi printer tugmasi (**Chop etish**) raqamlar va topshirish uchun ikki imzo qatori bo‘lgan varaqni ochadi.",
                "Rahbar pulni olganda **Qabul qilish** tugmasini bosadi. Qabul qilingan kunni qayta yopib bo‘lmaydi; hali qabul qilinmaganini — mumkin, yangi raqamlar eskisini almashtiradi.",
              ],
            },
            "Rahbarlar barcha kassirlarning yopilishlarini ko‘radi, Moliya sahifasi ularni sanaydi; kassir faqat o‘zinikini ko‘radi. Har bir yopilish xodimlar Telegram lentasiga va amallar jurnaliga kim yopgani va kim qabul qilgani bilan tushadi.",
          ],
        },
      },
    },
    reports: {
      title: "Hisobotlar",
      summary: "Har bir hisobot nimaga javob beradi va uni qanday eksport qilish mumkin.",
      sections: {
        index: {
          title: "Hisobotlar sahifasi",
          body: [
            "Hisobotlar — kartochkalar sahifasi, har bir hisobot uchun bittadan. Har bir hisobotning yuqorisida filtrlar (filial, davr va hisobotga kerak bo‘lgan narsalar) va jadvalni ko‘rib turganingizdek, interfeys tilida yuklab oladigan **Excel** tugmasi bor.",
          ],
        },
        money: {
          title: "To‘lov hisobotlari",
          body: [
            "**To‘lovlar**: oyning jami to‘lovlari, o‘z vaqtida to‘langan, kechikib to‘langan, chegirmalar, bonuslar va qaytarilganlar, so‘ng o‘qituvchi bo‘yicha jadval va pulni qabul qilgan xodim bo‘yicha yana bitta jadval. **O‘quvchi to‘lovlari**: davrning har bir to‘lovi o‘quvchi, guruh va o‘qituvchi bo‘yicha, to‘lovlarni qamrab olgan oy o‘rniga qilingan vaqti bo‘yicha hisoblaydigan **To‘lov sanasi bo‘yicha** tugmasi bilan.",
          ],
        },
        students: {
          title: "O‘quvchilar hisobotlari",
          body: [
            "**Ketgan o‘quvchilar**: ketish darajasi, nechta ketgani, yo‘qotilgan daromad va o‘rtacha o‘qish muddati, ketganlar oy, sabab, kurs, o‘qituvchi va filial bo‘yicha; **Sabablarni sozlash** xodimlar o‘quvchini chiqarishda tanlaydigan ketish sabablari ro‘yxatini tahrirlaydi. **Bitiruvchilar**: kim bitirgani, ular bilan nima bo‘lganini yozish uchun IELTS, CEFR, universitet va ishga joylashish maydonlari bilan. Bitiruvchi qatoridagi **Sertifikat berish** uning sertifikatini yaratadi: markaz logotipi, o‘quvchi ismi, kurs nomi va darajasi va QR kodli raqamlangan blank; **Chop etish** uni PDF qilib saqlaydi yoki chop etadi, kodni skanerlagan yoki havolani ochgan har kim sertifikat haqiqiyligini ko‘radi. **Bekor qilish** uni qaytarib oladi; ochiq sahifa shuni ko‘rsatadi. O‘quvchi havolani Telegramda oladi va o‘z sahifasidagi Natijalar bo‘limida ko‘radi. **O‘quvchilar**: markaz bo‘yicha davomat va o‘zlashtirish.",
          ],
        },
        center: {
          title: "Markaz, lidlar, xodimlar va coinlar",
          body: [
            "**Markaz statistikasi**: oy, hafta yoki kun uchun xonalar guruhlarga nisbatan, bandlik bilan; bosh sahifadagi belgi shu yerga olib boradi. **Lid hisobotlari**: qancha lid kelgani, qaysi manbalardan va nechtasi o‘quvchiga aylangani, voronka va diagrammalar ko‘rinishida. **Xodimlar davomati**: kim kelgani, kim kechikkani va kim kelmagani, FaceID terminallaridan yoki qo‘lda kiritilgan belgilardan, kunlik, haftalik va oylik, har bir kishining ish jadvali bilan. **Coinlar**: reyting, marketplace va xarid so‘rovlari.",
          ],
        },
        excel: {
          title: "Excel",
          body: [
            "Har bir hisobotda va ko‘pchilik ro‘yxatlarda **Excel** bor. Fayl siz belgilagan filtrlarni va ustun nomlarini sizning tilingizda saqlaydi. Uni Excel, Numbers yoki Google Sheets da oching.",
          ],
        },
      },
    },
    staffAndRoles: {
      title: "Xodimlar va rollar",
      summary:
        "O‘qituvchilar va boshqa xodimlarni qo‘shish, maosh hisoblash usullari, huquqli rollar va arxivlash.",
      sections: {
        teachers: {
          title: "O‘qituvchilar va xodimlar",
          body: [
            "O‘qituvchilar o‘qituvchilar va support o‘qituvchilar yorliqlari, qidiruv va rol filtri bilan dars beruvchi xodimlarni ko‘rsatadi; profilini, guruhlarini va ish haqi qatorlarini ko‘rish uchun o‘qituvchini oching. Sozlamalar → Xodimlar tizimga kiradigan hammani, shu jumladan adminlar va kassirlarni, rol filtri bilan ko‘rsatadi. Ikkala sahifa ham odamlarni bir xil forma bilan qo‘shadi va tahrirlaydi.",
          ],
        },
        add: {
          title: "Xodim qo‘shish",
          body: [
            {
              steps: [
                "O‘qituvchilar sahifasida **Yangi o‘qituvchi** ni yoki Sozlamalar → Xodimlar da **Yangi xodim** ni bosing.",
                "Rasm, ism familiya, telefon raqam, jinsi, tug‘ilgan sana va ishga olingan sanani qo‘shing.",
                "Parolni bo‘sh qoldiring: odam birinchi marta Telegram kodi bilan kiradi va parolini o‘zi tanlaydi. Unga kirish sahifasini ochib, telefon raqamini yozishni va **Telegramdan kod olish** ni bosishni ayting. Shu yerda siz qo‘ygan yoki **Yaratish** bilan olingan parol vaqtinchalik bo‘lib, faqat o‘sha birinchi Telegram kirishidan keyin ishlaydi.",
                "Odam ishlaydigan filiallarni va rollarini tanlang. Bir odamda bir nechta rol bo‘lishi mumkin; huquqlari qo‘shiladi.",
                "Maosh hisoblash usuli va stavkani tanlang (quyida qarang), so‘ng **Saqlash** ni bosing.",
              ],
            },
            "O‘z rollaringizni o‘zgartira olmaysiz va o‘zingizni arxivlay olmaysiz; buni boshqa administrator qiladi.",
          ],
        },
        salary: {
          title: "Maosh hisoblash usullari",
          body: [
            "**Oylik**: doimiy maosh. **Foiz**: odam dars beradigan guruhlardagi har bir o‘quvchi uchun kurs narxidan ulush. **Dars haqi**: har bir o‘tilgan dars uchun haq. **Talaba ulushi**: har bir o‘quvchi uchun haq. Profildagi usul va stavka odatiy qiymatlar; har bir guruh o‘z o‘qituvchilari uchun boshqa ulush belgilashi mumkin. Moliyadagi ish haqi oyni shulardan hisoblaydi.",
          ],
        },
        roles: {
          title: "Rollar va huquqlar",
          body: [
            "Sozlamalar → Rollar rollar ro‘yxatini va har birida nechta huquq borligini ko‘rsatadi; huquqlarini ko‘rish va belgilash uchun rolni oching: har bir bo‘limda ko‘rish, yaratish, tahrirlash va o‘chirish, davomat qilish, to‘lov qabul qilish, pul qaytarish va chegirma berish, ish haqini tasdiqlash, SMS yuborish, sozlamalarni tahrirlash va jurnallarni o‘qish. O‘rnatilgan rollar: CEO, admin, filial menejeri, kassir, o‘qituvchi, support o‘qituvchi, marketolog va kuzatuvchi.",
            "O‘z rolingizni yaratish uchun **Yangi rol** ni bosing, masalan faqat lid qo‘shishi va to‘lov qabul qilishi mumkin bo‘lgan qabulxona xodimi, va huquqlarini belgilang. Faqat o‘zingizda bor huquqlarni bera olasiz. CEO rolini qisqartirib bo‘lmaydi.",
          ],
        },
        archive: {
          title: "Kimdir ketganda",
          body: [
            "Odamning qatoridagi yoki profilidagi **Arxivlash** uni tizimdan chiqaradi, ro‘yxatlardan yashiradi va tarixini, guruhlarini hamda ish haqi qatorlarini saqlab qoladi. Arxivlangan o‘qituvchining guruhlari ishlashda davom etadi; o‘qituvchisini guruh sahifasida o‘zgartiring. Odamni keyin xuddi shu telefon raqam bilan tiklash mumkin.",
          ],
        },
      },
    },
    settings: {
      title: "Sozlamalar",
      summary:
        "Markaz nomi va ish vaqti, qoidalar, filiallar, kurslar, xonalar, dam olish kunlari, SMS, cheklar, formalar va jurnallar.",
      sections: {
        general: {
          title: "Umumiy sozlamalar",
          body: [
            "Sozlamalar → Umumiy sozlamalarda ikkita yorliq bor. **Markaz sozlamalari** da yuqori panelda va cheklarda ko‘rinadigan tashkilot nomi, xonalar jadvalida ishlatiladigan ish vaqti va vaqt intervali, qoidalar, filiallar va to‘lov usullari turadi. **Auto SMS sozlamalari** qaysi hodisalar qaysi shablon bilan SMS yuborishini tanlaydi: tug‘ilgan kun, imtihon natijasi, to‘lov, darsga kelmaslik, to‘lovi yaqin qolganlik, qarzdorlik ogohlantirishi, birinchi dars oldidagi kun va boshqalar.",
            "Filiallar: har bir kurs, xona va guruh biror filialga tegishli. **Yangi filial** bilan filial qo‘shing; uni nofaol qilish har bir tanlovdan yashiradi va yozuvlarini saqlab qoladi. Naqd, karta va o‘tkazma kabi to‘lov usullari to‘lov oynasidagi tanlovlardir.",
          ],
        },
        switches: {
          title: "Qoidalar",
          body: [
            "**O‘quvchining ortiqcha to‘lovi keyingi oylarga bo‘lib yuborilsin**: oylik narxdan ortiq summa keyingi oylarni qoplaydi. **Pul qaytarish funksiyasi**: pul qaytarish tugmasini ko‘rsatadi. **To‘lovdan so‘ng chek chiqsin**: to‘lov saqlanganda chekni ochadi. **Davomatga izoh yozish**. **Ustozlar va support ustozlar imtihon jadvalini ko‘rsin**. **Faqat dars vaqtida yo‘qlama qilish mumkin**: admin va CEO uchun cheklov yo‘q. **O‘qituvchiga oylik maoshi ko‘rinsin**. **Guruhga dam berilganida o‘qituvchiga oylik yozilsin** va **O‘qituvchiga faqat kelgan darslar uchun oylik yozilsin** ish haqini o‘zgartiradi. **O‘qituvchi o‘quvchi qo‘sha oladi** o‘z guruhlariga. **O‘qituvchi o‘z guruhining dars kunlari va vaqtini o‘zgartira oladi**: dastlab o‘chiq; yoqilsa, guruhning o‘z o‘qituvchisi guruh sahifasida **Vaqtni o‘zgartirish** tugmasini ko‘radi, xona yoki o‘qituvchi to‘qnashuvi ustidan saqlay olmaydi, o‘zgarish esa guruh tarixiga yoziladi. Qolganlari support o‘qituvchilar va guruhli support uchrashuvlariga tegishli.",
          ],
        },
        catalog: {
          title: "Kurslar, xonalar, dam olish kunlari, maktablar",
          body: [
            "**Kurslar**: kursning nomi, filiali, oylik narxi, oylardagi davomiyligi, rangi va baholash tizimi bor; guruhlar kurslardan yaratiladi. Baholash tizimlari (CEFR, IELTS, 1 dan 5 gacha, 0 dan 100 gacha yoki o‘zingizniki) xuddi shu sahifada sozlanadi. Kurs qatori menyusidagi **Dastur** uning mavzularini saqlaydi, har bir qatorda bir mavzu, o‘qitish tartibida; davomat belgilanganda guruh darslari keyingi o‘tilmagan mavzuni oladi, guruhning «Dastur» yorlig‘i jarayonni ko‘rsatadi, dars mavzusi oynasida esa mavzuni ro‘yxatdan tanlash mumkin. **Xonalar**: har bir filial uchun nom va sig‘im; bosh sahifadagi jadval ulardan tuziladi. **Dam olish kunlari**: filial bo‘yicha dars rejalashtirilmaydigan bayramlar. **Maktablar**: o‘quvchilar o‘qiydigan maktablar, o‘quvchi formasi va filtrlar uchun.",
          ],
        },
        sms: {
          title: "SMS shablonlari",
          body: [
            "Sozlamalar → SMS shablonlarida SMS yuborish oynasi va avto-SMS uchun kategoriyalarga bo‘lingan tayyor matnlar turadi. Shablonda har bir qabul qiluvchi uchun to‘ldiriladigan o‘zgaruvchilar ishlatilishi mumkin: o‘quvchi ismi, guruh, sana, summa, qarz, ball va markaz nomi. **Eskizdan import qilish** Eskiz hisobingizda tasdiqlangan shablonlarni nusxalaydi. SMS shlyuzining o‘zi Integratsiyalar bo‘limida sozlanadi; ungacha xabarlar yozib qo‘yiladi, lekin yetkazilmaydi.",
          ],
        },
        receipt: {
          title: "Chek sozlamalari",
          body: [
            "Sozlamalar → Chek sozlamalari chop etiladigan chekda nima ko‘rinishini belgilaydi: manzil va telefon, qaysi qismlar ko‘rinishi, logotip qayerda turishi va pastki qism matni, jonli ko‘rinish bilan. Unga yuqori paneldagi ismingiz orqali ham o‘tish mumkin.",
          ],
        },
        forms: {
          title: "Veb-formalar",
          body: [
            "Sozlamalar → Formalar ochiq lid formalarini yaratadi; har birining havola nomi, lid bo‘limi va manbasi bor. Yuborilgan formalar qanday kelishini “Lidlar” da ko‘ring.",
          ],
        },
        logs: {
          title: "Jurnallar",
          body: [
            "**Tizimga kirishlar**: kim, qaysi manzildan kirgani va muvaffaqiyatsiz urinishlar. **Amallar tarixi**: xodimlar qilgan har bir o‘zgarish, yangilari yuqorida, yozuv turi va odam bilan; tur, odam va sanalar bo‘yicha saralang. **Yuborilgan SMS lar**: har bir xabar holati bilan. **Qo‘ng‘iroqlar**: telefoniya integratsiyasidan qo‘ng‘iroqlar jurnali. **To‘lovlar**: to‘lovlar jurnali. Jurnallarni tahrirlab bo‘lmaydi.",
          ],
        },
        migration: {
          title: "SOFF CRM’dan import",
          body: [
            "Ko‘p o‘zbek markazlari SOFF CRM’da ishlaydi va uning har bir ro‘yxatida EXCEL tugmasi bor. Sozlamalar → **SOFF CRM’dan import** shu fayllarni birma-bir oladi: faylni tashlang, Kampus bu qaysi ro‘yxat ekanini aytadi (xodimlar, guruhlar, o‘quvchilar yoki o‘quvchi to‘lovlari), qaysi ustun qayerga tushishini va qaysilarini e‘tiborsiz qoldirishini ko‘rsatadi va yozishdan oldin ko‘rib chiqishni beradi. Tartib: xodimlar (har biri bir marta ko‘rsatiladigan vaqtinchalik parol oladi), guruhlar (kurs va o‘qituvchi nomi bo‘yicha topiladi, shuning uchun avval kurslarni yarating), o‘quvchilar (guruhlari shu oyning 1-sanasidan a‘zolik bo‘ladi, balansi boshlang‘ich qoldiq bo‘ladi, shuning uchun o‘tgan davr uchun hech kimga hisob yozilmaydi) va o‘quvchi to‘lovlari (har bir o‘quvchi ostida **Oldingi tizimdagi to‘lovlar** sifatida saqlanadi, balansni o‘zgartirmaydi). Fayl allaqachon olib kelgan qatorlar o‘tkazib yuboriladi, shuning uchun faylni tuzatib qayta yuklash mumkin.",
            "Butun markazni bir yo‘la ko‘chirish ham mumkin, buni serverni yurituvchi kishi qiladi: skript eski tizimning saqlangan nusxasini o‘qiydi (har bir filial: o‘quvchilar ota-onalari va izohlari bilan, arxivdagi o‘quvchilar, guruhlar haqiqiy qo‘shilgan va chiqqan sanalari bilan, qoldiqlar, to‘lovlar tarixi, davomat, lidlar, xarajat va kirimlar, avanslar, bonus va jarimalar, imtihonlar) va markazga bir yo‘la yozadi. Avval sinov tarzida ishga tushiriladi: hech narsa o‘zgarmaydi, nima qilinishi ko‘rsatiladi. Markazda bor yozuvlar topiladi va ikkinchi marta qo‘shilmaydi, hech kimga xabar yuborilmaydi, markaz ko‘chadigan paytda esa hammasini yangilash uchun skriptni yana ishga tushirish mumkin (`docs/DEPLOY.md`, 11-bo‘lim).",
          ],
        },
      },
    },
    integrations: {
      title: "Integratsiyalar",
      summary:
        "SMS, Telegram, AmoCRM, telefoniya, FaceID, video darslar va onlayn to‘lovlarni ulash.",
      sections: {
        overview: {
          title: "Integratsiyalar qanday ishlaydi",
          body: [
            "Sozlamalar → Integratsiyalar Kampus bog‘lana oladigan tashqi xizmatlarni ko‘rsatadi. Har birida **Yoqilgan** tugmasi va o‘z maydonlari bor; kirish ma’lumotlari shu yerda saqlanadi, hech qachon serverdagi fayllarda emas. Kampusga murojaat qiladigan xizmatlar (Telegram, telefoniya, FaceID, Payme, Click) provayder sozlamalariga qo‘yiladigan, siz belgilagan maxfiy kalit bilan himoyalangan webhook manzilini ko‘rsatadi. Xizmat yoqilmaguncha Kampus o‘rnatilgan o‘rinbosardan foydalanadi: SMS lar yozib qo‘yiladi, lekin yuborilmaydi, qo‘ng‘iroqlar jurnalga tushadi, lekin qilinmaydi.",
          ],
        },
        sms: {
          title: "SMS shlyuzi (Eskiz)",
          body: [
            "Eskiz hisobingizning e-mail, parol va jo‘natuvchi nomini kiriting va uni yoqing. Shundan boshlab SMS yuborish oynasi, ustun yoki ro‘yxatga ommaviy SMS, avto-SMS hodisalari va o‘quvchilarning video havolalari SMS orqali yetkaziladi. Yuborilgan xabarlar va ularning holati Sozlamalar → Yuborilgan SMS lar bo‘limida.",
          ],
        },
        telegram: {
          title: "Telegram bot",
          body: [
            "BotFather orqali bot yarating, uning tokeni va nomini qo‘ying, webhook maxfiy kalitini belgilang va uni yoqing. Shundan keyin ikki narsa ishlaydi. Sozlamalar → Bot xabarnoma ro‘yxatidagi xodimlar to‘lovlar va yangi o‘quvchilar haqida Telegram xabari oladi: har bir xodim botga **/id** yuboradi, siz esa u olgan ID ni u xabar olishi kerak bo‘lgan filiallar bilan kiritasiz. O‘quvchilar va ota-onalar o‘quvchining shaxsiy sahifasida **Telegramni ulash** ni bosadi va dars boshlanishiga taxminan o‘ttiz daqiqa qolganda eslatma, o‘qituvchi video darsni boshlaganda xabar, uy vazifasi xabarlari, yangi materiallar, qarz eslatmalari va to‘lov tasdiqlarini oladi. Har yakshanba kechqurun shu chatlar haftalik hisobot oladi: qatnashilgan va qoldirilgan darslar, baholar, bajarilgan uy vazifalari, coinlar va keyingi to‘lov sanasi bilan balans (Telegram kartasidagi **Yakshanba kuni kechqurun ota-onalarga haftalik hisobot** tugmasi). Har bir onlayn dars tugaganidan yarim soat o‘tib o‘sha chatlar qisqa xulosa oladi: mavzu, o‘quvchi darsda bo‘lgan-bo‘lmagani va berilgan uyga vazifa muddati bilan (**Har bir onlayn darsdan keyin ota-onalarga xulosa** tugmasi). Ulangan chatlar botga yozishi ham mumkin: **Balans** har bir guruh bo‘yicha balans va coinlarni aytadi, **To‘lov** to‘lanadigan summa uchun Payme va Click havolalarini yuboradi (onlayn to‘lov sozlangan bo‘lsa), **Bugun darsga kelmaydi** esa bugungi darsda yuborilgan sabab bilan sababli qoldirilgan deb belgilaydi — o‘qituvchi buni «Bugun» ekranida va davomat jadvalida nuqta sifatida ko‘radi.",
            "Markaz o‘z botini yaratishi shart emas. Server egasi o‘z Telegram kartasida **Bu serverdagi barcha markazlar uchun umumiy** ni yoqishi mumkin; shunda o‘z boti bo‘lmagan har bir markaz o‘quvchilarni ulash, xodimlar ID si va barcha xabarlar uchun shu botdan foydalanadi, bu haqda uning Telegram kartasidagi eslatma aytadi. Keyinroq o‘z botini kiritgan markaz o‘zi unga o‘tadi.",
          ],
        },
        amocrm: {
          title: "AmoCRM",
          body: [
            "AmoCRM hisobingizdan integratsiya ID, maxfiy kalit, avtorizatsiya kodi va sub-domenni kiriting va **Ulanishni tekshirish** ni bosing. Yoqilganda har bir yangi lid fon vazifasi orqali AmoCRM ga yuboriladi.",
            "Lidlar teskari tomonga ham yurishi mumkin (A-115): amoCRM da sahifada ko‘rsatilgan manzil va webhook maxfiy kalitingiz bilan webhook qo‘shing, “Bitim qo‘shildi” ni belgilang. amoCRM da qo‘shilgan har bir bitim, masalan Instagram yozishmasidan kelgani, shu yerda tanlangan ustunda, ko‘rsatilgan manba bilan (“Instagram”, o‘zgartirilmasa) lid bo‘ladi, izohida bitimga havola bo‘ladi. Kampus o‘zi amoCRM ga yuborgan bitim taniladi va qayta import qilinmaydi; raqami doskada bor lid esa o‘tkazib yuboriladi.",
          ],
        },
        telephony: {
          title: "Telefoniya",
          body: [
            "Webhook maxfiy kalitini belgilang va ATS ingizni webhook manziliga yo‘naltiring. Tugagan qo‘ng‘iroqlar telefon raqami bo‘yicha moslashtirilib, Sozlamalar → Qo‘ng‘iroqlar bo‘limida va o‘quvchining **Qo‘ng‘iroqlar** yorlig‘ida ko‘rinadi. O‘quvchi profilidagi **Qo‘ng‘iroq qilish** tugmasi ATS dan raqam terishni so‘raydi.",
          ],
        },
        faceId: {
          title: "FaceID va xodimlar davomati",
          body: [
            "Qurilma maxfiy kalitini va necha daqiqa kechikish hisoblanishini belgilang hamda terminallarni webhook ga yo‘naltiring. Har bir IN va OUT hodisasi o‘sha telefon raqamli xodim uchun kirish yoki chiqish belgisiga aylanadi. Hisobotlar → Xodimlar davomati kunlik, haftalik va oylik davomatni ko‘rsatadi hamda har bir kishining ish jadvalini belgilash va qo‘lda kirish belgisini kiritish imkonini beradi.",
          ],
        },
        telegramLogin: {
          title: "Telegram orqali kirish",
          body: [
            "Kampusga hamma bir xil kiradi: telefon raqami va parol bilan, birinchi marta esa Telegram botidan kelgan kod bilan. Buning uchun markazga faqat Telegram kartasida yoqilgan boti (yoki serverning umumiy boti) kerak; qo‘shimcha kalitlar yo‘q. Odam kirish sahifasida telefonini yozadi, botga **Raqamimni yuborish** tugmasi bilan raqamini bir marta yuboradi va bot uning chatiga olti xonali kod jo‘natadi. Kampus shu telefonga ega xodim, o‘quvchi yoki ota-onaning hisobini ochadi; qolganlar kutish ro‘yxatiga tushadi (O‘quvchilar → Kirish so‘rovlari bo‘limiga qarang).",
            "**Eski usul, Telegramning o‘z kirish sahifasi,** kalitlari saqlangan joyda ishlayveradi: u shakl ostidagi kichik havola. Unga quyidagi qadamlar kerak; undan foydalanmaydigan markaz ularni o‘tkazib yuborishi mumkin.",
            {
              steps: [
                "Telegramda **@BotFather**ni oching, ilovasini ishga tushirish uchun **Open** tugmasini bosing, botingizni tanlang va **Login Widget**ni oching.",
                "Botni **OpenID Connect** orqali kirishga o‘tkazing. Telegram tasdiqlashni so‘raydi, chunki bu o‘zgarishni ortga qaytarib bo‘lmaydi va botning eski kirish vidjeti ishlamay qoladi. Kampus eskisidan foydalanmaydi.",
                "**Redirect URI** qo‘shing: saytingiz manzili va **/api/v1/student-auth/telegram/callback**. **Trusted Origin** sifatida saytingiz manzilini qo‘shing.",
                "**Client ID** va **Client Secret**ni shu yerdagi Telegram kartasiga ko‘chirib, saqlang.",
                "**/student** sahifasini ochib, shakl ostidagi **Boshqa yo‘l: Telegramning o‘z sahifasi orqali kirish** havolasini bosing. Telegram botingiz nomi yozilgan kirish sahifasini ko‘rsatishi kerak.",
              ],
            },
            "Server egasi o‘z botini barcha markazlarga ulashgan bo‘lsa, uning kirish kalitlari o‘sha markazlarga ham xizmat qiladi, shuning uchun o‘z boti yo‘q markazga bu qadamlar kerak emas. Sayt boshqa manzilga ko‘chsa, BotFather’dagi ikkala manzilni ham o‘zgartiring.",
            "**Xodimlar.** Xodim birinchi marta Telegram orqali kiradi: kod bilan yoki Telegram sahifasida; ungacha uning paroli hech narsani ochmaydi. Shundan so‘ng u parolini o‘zi tanlaydi va keyin ikkala usul ham ishlaydi. Telegramdan umuman foydalanib bo‘lmasa, server egasi serverda STAFF_PASSWORD_LOGIN=on ni o‘rnatib, parollarga yo‘l ochishi mumkin. Sozlamalar → Umumiy sozlamalar bo‘limidagi **Xodimlar faqat Telegram orqali kiradi** tugmalari olib tashlandi: endi hech kim bitta usul bilan cheklanmaydi.",
            "Har bir o‘quvchi kartasida **Kampus ilovasiga kirish** bo‘limi bor: kim o‘quvchi yoki ota-ona sifatida kiradi, qanday ulangan, hamma joydan chiqarish va kirishni olib tashlash tugmalari.",
          ],
        },
        video: {
          title: "Video darslar",
          body: [
            "Video darslar ommaviy STUN serverlar orqali sozlamasiz ishlaydi. Ba’zi mobil yoki ofis tarmoqlaridagi o‘quvchilar ulana olmasa, shu yerda TURN relay server qo‘shing (server o‘rnatmasi bittasini o‘z ichiga oladi). Bitta qo‘ng‘iroqda ruxsat etilgan eng ko‘p odam sonini va dars yozuvlari o‘chirilguncha necha kun saqlanishini belgilang. **“Keldi” hisoblanishi uchun onlayn daqiqalar** o‘quvchi keldi deb taklif qilinishi uchun qo‘ng‘iroqda qancha bo‘lishi kerakligini belgilaydi. **Yakka darsda o'quvchi kelmaganini yozishdan oldin kutish daqiqalari** bitta o'quvchili guruhlarga tegishli: o'qituvchi qo'ng'iroqda shuncha vaqt yolg'iz qolsa, o'quvchiga \"kelmadi\" qo'yiladi va Telegram orqali xabar beriladi; 0 o'chiradi.",
          ],
        },
        onlinePayments: {
          title: "Payme va Click",
          body: [
            "Payme Business kassangiz yoki Click merchant kabinetingizdan merchant ma’lumotlarini kiriting va har bir forma ostidagi ko‘rsatmada tasvirlanganidek, webhook manzilini u yerda belgilang. Yoqilgach, o‘quvchilar shaxsiy sahifasida **Onlayn to‘lash** ni ko‘radi va tasdiqlangan to‘lovlar Kampusda Payme yoki Click to‘lov turi bilan to‘lov sifatida paydo bo‘ladi.",
          ],
        },
        fiscal: {
          title: "Fiskal cheklar",
          body: [
            "O'zbekistonda onlayn kassalar OFD provayderi orqali ishlaydi. Buxgalterdan markaz qaysi provayderdan foydalanishini so'rang va uning API manzili va kalitini, STIR, kassa ID, QQS stavkasi va ta'lim xizmatlarining MXIK kodini kiriting. **Har bir to'lovga chekni avtomatik berish** yoqilganda kassadagi har bir to'lov va qaytarish fonda fiskal chek oladi; uning raqami va fiskal belgisi chop etilgan kvitansiyada ko'rinadi, to'lovlar ro'yxatidagi **Fiskal chek** ustuni esa Navbatda, Berildi yoki Xato holatini qayta yuborish tugmasi bilan ko'rsatadi. API manzilsiz yoqilsa, cheklarni Kampus sinov provayderi beradi — shartnoma imzolanishidan oldin jarayonni sinab ko'rish mumkin. Payme va Click orqali to'lovlarni o'sha provayderlar o'zlari fiskallashtiradi.",
          ],
        },
        instagram: {
          title: "Instagram xabarlari",
          body: [
            "Kingston kabi markazlar lidlarning ko'pini Instagram'dan oladi. Integratsiya ulangach markazning Instagram professional akkauntiga yozilgan har bir xabar **Lidlar → Kirish qutisi**ga Telegram suhbatlari yoniga tushadi, yozgan odam Instagram manbali lid bo'ladi, xodimlar Kampus'dan javob beradi; javob Meta Graph API orqali ketadi. Ulash uchun Meta for Developers'da Instagram messaging bilan ilova kerak: unda forma ostidagi vebhuk manzilini (vebhuk siringiz bilan) va verify tokenni ko'rsating, so'ng ilova sirini va uzoq muddatli sahifa tokenini kartaga nusxalang. Meta ilovani boshqa akkauntlarning xabarlarini o'qishga ruxsat berishdan oldin tekshiradi, bu haftalar oladi; ungacha vebhukni qo'lda sinab ko'rish mumkin.",
          ],
        },
        ai: {
          title: "AI yordamchi",
          body: [
            "Yon menyudagi **Yordamchi** markaz haqidagi savollarga oddiy so'zlar bilan javob beradi: kim qarzdor, qancha faol o'quvchi bor, bu oy qancha tushum bo'ldi, bugun nima bor, yoki yuboriladigan SMS qoralamasi. Yordamchi faktlarni Kampus'dan ekranlardagi qoidalar bilan qidiradi: kassir qarzdorlarni ko'radi, o'qituvchi ko'rmaydi; ma'lumotlarni hech qachon o'zgartirmaydi. U ikki narsa bo'yicha javob beradi: markazning Kampus'dagi ishi (o'quvchilar, guruhlar, darslar, to'lovlar, qarzlar, o'quvchi va ota-onalarga xabarlar, Kampus'da biror ishni qanday bajarish) va o'qitishga oid savollar (mavzuni tushuntirish, dars rejasi, javoblari bilan mashq va test savollari, o'quvchi javobini tekshirish, o'qitish usullari). Boshqa mavzudagi savolga, masalan yangiliklar, ko'ngilochar mavzular yoki shaxsiy maslahat, bir jumla bilan rad javobi beradi. Sozlamalar → Integratsiyalar → AI yordamchi bo'limiga Anthropic API kaliti joylangach Claude orqali ishlaydi (kalitni kai yoki markaz egasi console.anthropic.com da yaratadi va foydalanish uchun Anthropic'ga to'laydi). Kalitsiz sahifa sinov rejimida ishlaydi: haqiqiy ma'lumotlaringiz bo'yicha tayyor iboralar, jarayonni sinab ko'rish uchun.",
            "Xuddi shu yordamchi har bir sahifaning o‘ng pastki burchagidagi dumaloq tugma ortida ishlaydi va kunlik xulosaning xulosa qismini yozadi (“Ishni boshlash” maqolasiga qarang). Undan Bosh sahifa yoki Bugun sahifasi bor har bir xodim foydalanadi, ya’ni o‘qituvchilar ham, har biri faqat o‘z guruhlari bo‘yicha. Kalit bilan har bir savol va har bir yangi yozilgan xulosa markazning Anthropic balansidan to‘lanadi. Raqamlar o‘zgarmaguncha xulosa saqlanadi va qayta ko‘rsatiladi, shuning uchun xulosani ikkinchi marta ochish hech narsa turmaydi.",
          ],
        },
        jobs: {
          title: "Fon vazifalari",
          body: [
            "Avto-SMS, Telegram xabarlari, AmoCRM ga yuborishlar hamda tug‘ilgan kunlar va qarzdorlar bo‘yicha kunlik tekshiruvlar navbatda turadi va ularni ilova yonida ishlaydigan worker bajaradi. Worker ishlamayotgan bo‘lsa, ularni qo‘lda bajarish uchun Integratsiyalar sahifasida **Navbatdagi vazifalarni bajarish** ni bosing.",
          ],
        },
      },
    },
    organizations: {
      title: "Bu serverdagi tashkilotlar",
      summary:
        "Faqat server egasi uchun: bitta Kampusda har biri o‘z rahbari bilan bir nechta o‘quv markazini yuritish.",
      sections: {
        what: {
          title: "Tashkilot nima",
          body: [
            "Bitta Kampus serveri bir nechta o‘quv markazini yurita oladi. Har biri o‘z filiallari, xodimlari, o‘quvchilari, kurslari, sozlamalari, rollari va integratsiyalariga ega tashkilot; bir markazdagi hech kim boshqasining hech narsasini ko‘rmaydi. Serverning birinchi rahbari (CEO) uning **egasi**: Sozlamalar → Tashkilotlar bo‘limini faqat shu hisob ko‘radi. Server egasi bo‘lish boshqa hech narsa qo‘shmaydi; o‘z markazi ichida u oddiy CEO.",
          ],
        },
        create: {
          title: "Markaz yaratish",
          body: [
            {
              steps: [
                "Sozlamalar → Tashkilotlar ni oching va **Tashkilot qo‘shish** ni bosing.",
                "Markaz nomini va filiallarini, har birini alohida qatorda, kiriting.",
                "Rahbarning to‘liq ismi, telefon raqami va birinchi parolini kiriting. Bu telefon raqamida serverda hali hisob bo‘lmasligi kerak.",
                "**Yaratish** ni bosing va yangi rahbarga telefon raqami va parolini og‘zaki ayting; u birinchi kirishdan keyin parolni o‘zgartirishi kerak.",
              ],
            },
            "Yangi markaz filiallari, bitta naqd to‘lov usuli va standart rollar bilan boshlanadi. Qolgan hamma narsani (kurslar, xonalar, xodimlar, o‘quvchilar) uning rahbari ichkaridan, har qanday markaz kabi qo‘shadi; uni «Ishni boshlash» maqolasiga yo‘naltiring.",
          ],
        },
        domain: {
          title: "Markazning o‘z manzili",
          body: [
            "Markaz server manzili o‘rniga o‘z manzili orqali kirishi mumkin, masalan kingston.kampus.uz: kirish sahifasida markazning nomi va logotipi ko‘rinadi, Kampus o‘quvchilarga yuboradigan havolalar shu manzilga olib boradi. Domen shu serverga yo‘naltirilgach, sayt egasi markaz qatoriga nomni kiritadi (**O‘z manzili**); sertifikat birinchi kirishda o‘zi beriladi. Server manzili barcha markazlar uchun ishlashda davom etadi.",
            {
              note: "Maydon faqat xost nomini qabul qiladi (https:// va slesh yo‘q), har markazga bitta manzil. Domen Kampusda emas, registrator saytida serverga yo‘naltiriladi; qadamlar o‘rnatish qo‘llanmasida.",
            },
          ],
        },
        status: {
          title: "Server holati va ogohlantirishlar",
          body: [
            "Ro‘yxat tepasidagi **Server holati** bloki server o‘zi haqida bilganini ko‘rsatadi: ilova va ma’lumotlar bazasi, SMS, Telegram xabarlari va jadval bo‘yicha vazifalarni yuboradigan worker (so‘nggi ishga tushishi), vazifalar navbati (kutayotgan, muddati o‘tgan va bajarilmagan vazifalar, so‘nggi xato bilan), tungi zaxira nusxa (fayl, hajm, yoshi va nusxalar diskidagi bo‘sh joy), yuklangan fayllar va yozuvlar turadigan disk hamda so‘nggi 24 soatdagi server xatolari. Qator yashil, kulrang (diqqat) yoki qizil bo‘ladi; **Hozir tekshirish** hammasini birdan yangilaydi.",
            "Ogohlantirishlar Telegramga boradi: **Telegramga ogohlantirishlar** blokida chat ID ni kiriting va **Saqlash** ni bosing; xabarni markazingizning o‘z Telegram boti yuboradi, shuning uchun u Sozlamalar → Integratsiyalar da sozlangan bo‘lishi kerak. **Sinov xabari yuborish** yo‘l ishlayotganini tasdiqlaydi. Keyin server o‘zini har besh daqiqada tekshiradi va worker uch daqiqa jim bo‘lganda, vazifa bajarilmaganda, zaxira nusxa 26 soatdan eski bo‘lganda yoki muvaffaqiyatsiz chiqqanda, diskda 2 GB dan kam joy qolganda (512 MB dan kam bo‘lsa qizil) yoki chorak soatda besh va undan ko‘p server xatosi bo‘lganda yozadi. Ochiq muammo har olti soatda takrorlanadi, u yo‘qolganda bu haqda xabar keladi.",
            "Undan pastda **Ilova nosozliklari** bloki telefon ilovasi so‘nggi 30 kunda o‘zi haqida nima xabar berganini ko‘rsatadi: kodidagi xato, chizilmagan ekran (odam **Nimadir noto‘g‘ri ketdi** yozuvi va **Qayta urinish** tugmasini ko‘rgan) yoki yopilmasdan tugagan ish. Bir xil nosozlik bitta qator bo‘lib turadi: necha marta va necha kishida yuz bergani bilan; ilova versiyalari, qurilmalar, ekranlar va koddagi joyini ko‘rish uchun qatorni oching. Xabarda odam yozgan yoki ko‘rgan narsa hech qachon bo‘lmaydi, tokenlar va telefon raqamlari undan kesib tashlanadi. Xabarlar shu serverda 90 kun saqlanadi va boshqa hech qayerga yuborilmaydi. Bir soat ichida ilova uch marta yoki undan ko‘p yopilsa yoki ekranni chiza olmasa, o‘sha Telegram chatiga xabar keladi.",
            "Undan ham pastda **Ilova yangilanishlari** bloki App Store yoki Google Play’da yangi yig‘masiz o‘rnatilgan ilovalarga yuborilgan kichik tuzatishlarni va odamlardagi ilovalar nimada ishlayotganini ko‘rsatadi. Yangilanish kompyuterda tayyorlanib, serverga ko‘chiriladi; har bir ilova ishga tushganda uni so‘raydi, bildirmasdan yuklab oladi va keyingi ishga tushishdan boshlab ishlatadi, lekin hech qachon dars o‘rtasida emas. Yangilanish faqat o‘zi uchun tayyorlangan ilova yig‘masiga mos keladi: tizim kodi boshqa bo‘lgan yig‘maga server yangilik yo‘q deb javob beradi va u do‘konni kutadi. Sonlar ilovaning so‘nggi yetti kundagi ishga tushishlarini ko‘rsatadi; ular bilan birga na odam, na qurilma saqlanadi.",
            {
              note: "Zaxira nusxa qatori backup konteyneri shu versiyada birinchi marta ishga tushgandan keyin to‘ladi; serverni yangilagandan keyin bu konteynerni bir marta qayta ishga tushiring (qanday qilish o‘rnatish qo‘llanmasida yozilgan).",
            },
          ],
        },
        console: {
          title: "Foydalanish, to‘xtatish va eksport",
          body: [
            "Sozlamalar → Tashkilotlar har bir markaz uchun xodimlar, o‘quvchilar (faol va arxivdagi) va guruhlar sonini, yuklangan fayllari qancha joy olishini, undan oxirgi marta kim qachon kirganini va qaysi integratsiyalar yoqilganini ko‘rsatadi. Qator menyusida **Ma‘lumotlarni eksport qilish** bor: markazning barcha yozuvlari (filiallar, parolsiz xodimlar, kurslar, guruhlar, o‘quvchilar, to‘lovlar, davomat, baholar, lidlar, moliya va boshqalar) bitta JSON fayl bo‘lib, markaz egasi saqlab qo‘yishi yoki boshqa joyga ko‘chirishi uchun. **To‘xtatish** markazni yopadi: undan hech kim kira olmaydi, kirganlar chiqariladi, ma‘lumotlari **Davom ettirish** bosilguncha o‘z joyida qoladi. O‘z markazingizni to‘xtata olmaysiz. Ikkala amal ham harakatlar jurnaliga yoziladi.",
          ],
        },
        reviewers: {
          title: "Ilovalar do‘koni tekshiruvchilari uchun kirish",
          body: [
            "Apple va Google Kampus ilovasini o‘z do‘konlariga qo‘yishdan oldin unga kirib ko‘radi, har bir yangi versiyani ham qayta ko‘radi. Ularning tekshiruvchilari birinchi kirish uchun kerak bo‘ladigan Telegram kodini ola olmaydi. Sozlamalar → Tashkilotlar sahifasidagi **Ilovalar do‘koni tekshiruvchilari uchun kirish** bo‘limida **Tekshiruvchi uchun kirish qo‘shish** tugmasini bosing, **Xodim** yoki **O‘quvchi**ni tanlang, o‘z markazingizdagi demo akkauntning telefonini va kamida 8 ta belgili parolni kiriting. Bu parol darhol, o‘zi ishlaydi; xuddi shu telefon va parolni do‘konning tekshiruv shakliga kiriting.",
            "Faqat hech kim ishlatmaydigan akkauntni tanlash mumkin: Telegram orqali o‘zi kirgan odam rad etiladi, raqami boshqa o‘quvchida ham bor o‘quvchi ham. Shu odam uchun qayta saqlash parolni almashtiradi va tekshiruvchini tizimdan chiqaradi. **Olib tashlash** kirishni tugatadi: xodim akkaunti yana avval Telegramni talab qiladi, o‘quvchining tekshiruvchi akkaunti esa o‘chiriladi, o‘quvchi kartasi qoladi. Har bir o‘zgarish harakatlar jurnaliga yoziladi.",
            {
              note: "Tekshiruvchi o‘sha o‘qituvchi yoki o‘quvchi ko‘rgan narsani ko‘radi. Haqiqiy odamlar ma’lumotini ochadigan akkauntni emas, demo guruhli demo o‘qituvchi va demo o‘quvchini tanlang.",
            },
          ],
        },
        afterwards: {
          title: "Keyin",
          body: [
            "Ro‘yxatda har bir markazning filiallari, rahbari, xodimlar va o‘quvchilar soni ko‘rinadi; qator menyusi markaz nomi va o‘z manzilini tahrirlaydi. Har bir markaz bitta manzildan kiradi va o‘z integratsiyalarini o‘zi sozlaydi: o‘z Telegram boti, SMS hisobi, Payme yoki Click merchanti va webhook maxfiy kalitlari, chunki umumiy webhook manzillari markazlarni ular ko‘rsatgan maxfiy kalit yoki merchant ma’lumotlari orqali ajratadi. Telegram bundan mustasno: o‘z Telegram kartangizda **Bu serverdagi barcha markazlar uchun umumiy** ni yoqing, o‘z boti bo‘lmagan markazlar sizning botingizdan foydalanadi.",
            {
              note: "Markazni o‘chirib bo‘lmaydi; u Kampusdan foydalanishni to‘xtatsa, xodimlari va o‘quvchilarini ichkaridan arxivlang.",
            },
          ],
        },
      },
    },
    studentPortal: {
      title: "Shaxsiy sahifangiz",
      summary:
        "O‘quvchilar uchun: video darslarga qo‘shilish, uy vazifasi, materiallar, baholar, to‘lovlar va Telegram, hammasi bitta havoladan.",
      sections: {
        link: {
          title: "Havolangiz",
          body: [
            "O‘quv markazingiz sizga SMS orqali yoki o‘qituvchingiz orqali shaxsiy havola beradi. Uni telefon, planshet yoki kompyuterdagi istalgan brauzerda oching; hech narsa o‘rnatish kerak emas va parol yo‘q. Tez topish uchun uni xatcho‘p qilib yoki bosh ekranga saqlab qo‘ying: Android’da Chrome sahifa tepasida **O‘rnatish** ni taklif qiladi (yoki menyusida **Bosh ekranga qo‘shish**); iPhone’da Safari’da **Ulashish → Bosh ekranga qo‘shish** dan foydalaning. Belgi **My Kampus** deb nomlanadi, sahifa ilova kabi ochiladi va internet bo‘lmaganda ham oxirgi jadval, uyga vazifa va balansingizni ko‘rsatadi.",
            "Sahifa sizni ismingiz bilan kutib oladi va guruhingizni, o‘qituvchingizni va to‘rtta raqamni ko‘rsatadi: davomatingiz, o‘rtacha bahongiz, nechta dars o‘tilgani va coinlaringiz.",
            {
              note: "Havola faqat sizniki: u baholaringiz va to‘lovlaringizni ko‘rsatadi. Uni boshqalarga bermang. Yo‘qotib qo‘ysangiz, o‘qituvchingizdan yangisini so‘rang; shunda eskisi ishlamay qoladi.",
            },
          ],
        },
        signIn: {
          title: "Tizimga kirish",
          body: [
            "Havola o‘rniga markazingiz manzilidagi **/student** sahifasida kirishingiz mumkin. Birinchi marta telefon raqamingizni yozing va **Telegramdan kod olish** ni bosing: sahifada ko‘rsatilgan botni oching, **Start** ni, keyin **Raqamimni yuborish** ni bosing va bot yuborgan olti xonali kodni yozing. Bu raqam markazdagi profilingizda (ota-onalar uchun ota-ona kartasida) bo‘lsa, Kampus **Mening Kampusim** sahifasini ochadi: barcha guruhlaringiz, keyingi dars va u ketayotganda **Qo‘shilish** tugmasi, balansingiz va bajarilmagan uy vazifalari. Ota-onalar har bir farzandini ko‘radi.",
            "Birinchi kirishdan so‘ng Kampus **parol tanlashni** taklif qiladi. Parol bo‘lsa, keyingi safar telefon raqami va parol yetarli. Telegram kodi ham ishlayveradi va parolni unutsangiz, qaytib kirish yo‘li shu. Parolni keyinroq **Mening Kampusim** sahifasidan tanlash yoki o‘zgartirish mumkin.",
            {
              note: "Raqamingiz markazda hali bo‘lmasa, Kampus ismingiz va guruhingizni so‘raydi hamda markazga so‘rov yuboradi. O‘qituvchi yoki menejer sizni kiritgach, bot xabar beradi; shunda qayta kiring. Birovning telefonidan foydalanyapsizmi? Tugatgach, pastdagi **Chiqish** ni bosing.",
            },
            "Bosh sahifangiz pastidagi **Hisobimni o‘chirish** kirish hisobingizni darhol va barcha qurilmalarda o‘chiradi: parolingiz, Telegram hisobingiz bilan bog‘lanish va botning sizga yuboradigan xabarlari. O‘quv markazi o‘z o‘quvchilari haqida saqlaydigan ma’lumotlar (ism, davomat, baholar, to‘lovlar) markazda qoladi. Keyinroq Telegramdan kod olib yana kirishingiz mumkin. Shu manzildagi **/delete-account** sahifasi nima o‘chirilishi va nima qolishini aytadi, **/privacy** esa maxfiylik siyosati.",
          ],
        },
        family: {
          title: "Butun oila uchun bir sahifa",
          body: [
            "Markazda ikki-uch farzandi bo‘lgan ota-onalar **ota-onalar sahifasi**ni so‘rashi mumkin: hamma farzand, ularning guruhlari, keyingi dars, balans va o‘qilmagan e‘lonlar bir havolada, har bir farzandning o‘z sahifasiga **Sahifani ochish** tugmasi bilan. Markaz havolani farzandlardan istalganining kartasidan yasaydi va SMS orqali yuboradi yoki qo‘lda beradi.",
            {
              note: "Oila havolasi farzandlaringizning baholari va to‘lovlarini ko‘rsatadi, shuning uchun uni boshqalarga bermang. Tarqalsa markaz yangisini beradi, eskisi ishlamay qoladi.",
            },
          ],
        },
        lesson: {
          title: "Video darsga qo‘shilish",
          body: [
            {
              steps: [
                "Havolangizni darsdan bir necha daqiqa oldin oching. Yuqori kartochka keyingi dars vaqtini ko‘rsatadi va o‘qituvchini kutadi. Dars boshlanguncha kamerangiz o‘chiq turadi; oldindan sinab ko‘rish uchun **Kamera va mikrofonni tekshirish** ni bosing.",
                "O‘qituvchi boshlaganda kartochka o‘zi o‘zgaradi. Brauzer so‘raganda kamera va mikrofonga ruxsat bering, tasviringizni tekshiring va **Darsga qo‘shilish** ni bosing.",
                "Darsda kamera va mikrofoningizni yoqib-o‘chirishingiz, qo‘l ko‘tarishingiz, chatga yozishingiz va kim borligini ko‘rishingiz mumkin. O‘qituvchi mikrofoningizni o‘chirishi mumkin; siz uni qayta yoqa olasiz. Kompyuterda Chrome yoki Edge’da boshqa varaqqa o‘tganingizda dars kichik oynada ustda qoladi; «rasm ichida rasm» tugmasi uni qo‘lda ochadi.",
                "Dars tugaganda **Chiqish** ni bosing yoki o‘qituvchi uni yakunlashini kuting.",
              ],
            },
            "O‘qituvchi butun guruhga bitta **dars havolasi** ham yuborishi mumkin. Uni oching, tizimga kiring, shunda u sizni shu sahifaning o‘ziga olib keladi va siz **Darsga qo‘shilish** ni bosasiz. Kampus ilovasi o‘rnatilgan telefon yoki planshetda havola ilovada ochiladi. Agar dars boshqa guruh uchun deb yozilsa, siz markazdagi profilingizdagi raqamdan boshqa telefon raqami bilan kirgansiz.",
            "Tasvir ulanmasa, internetingizni tekshiring va **Qayta qo‘shilish** ni bosing. Ba’zi tarmoqlarda o‘qituvchingizning markazi relay yoqishi kerak; ularga ayting.",
          ],
        },
        lessons: {
          title: "Darslar va jadval",
          body: [
            "**Darslar** yorlig‘i har bir darsni sanasi, mavzusi, kelgan-kelmaganingiz va bahongiz bilan ko‘rsatadi. **Jadval** yorlig‘i guruhingiz yig‘iladigan kunlar va vaqtlarni hamda guruh qachongacha o‘qishini ko‘rsatadi.",
            "Agar yakka tartibda o'qisangiz va markazingiz ruxsat bergan bo'lsa, Jadval bo'limida keyingi darslaringiz **Ko'chirish** va **Darsni bekor qilish** tugmalari bilan ko'rinadi. Ular markaz belgilagan soatlar darsgacha qolguncha ishlaydi; keyin dars o'tilgan hisoblanadi. Markazning ish vaqtida, o'qituvchi bo'sh bo'lgan yangi sana va vaqtni tanlang; o'qituvchiga darhol xabar beriladi. O'qituvchi yangi vaqtsiz olib tashlagan dars **Yangi vaqt kutayotgan darslar** ostida chiqadi, u yerda vaqtni o'zingiz tanlaysiz.",
            "Dars tugagach uni **Bahoyingiz** ustunida 1 dan 5 gacha yulduz bilan baholashingiz va nima yaxshi bo'lgani yoki bo'lmagani haqida bir qator yozishingiz mumkin; keyin o'zgartirsa bo'ladi. O'tkazib yuborilgan darsga baho qo'yilmaydi. O'qituvchining dars haqidagi izohi, bo'lsa, mavzu ostida ko'rinadi.",
            "O'qituvchingiz band qilish soatlarini belgilagan bo'lsa, Jadval bo'limida **Qo'shimcha dars band qilish** ham bor: keyingi ikki haftadagi bo'sh vaqtlari (boshqa darslar band qilgan vaqtlar chiqarib tashlanadi); bir bosish darsni band qiladi va o'qituvchiga xabar beriladi. Bir vaqtda ikkita band qilingan dars kutishi mumkin. Darsni ko'chirganda ham avval shu bo'sh vaqtlar taklif qilinadi.",
            "Boshqa mamlakatda yashasangiz, sahifangizda **Vaqt mintaqangiz** ni belgilang (yoki qurilmangiz mintaqasini taklif qilgan tugmani bosing). Sahifadagi dars sanalari va vaqtlari, keyingi dars qatori va eslatmalar sizning vaqtingizda, mintaqa nomi bilan keladi; markaz o‘z soati bilan ishlaydi. Xodimlar ham buni o‘quvchi kartangizda belgilashi mumkin.",
          ],
        },
        homework: {
          title: "Uy vazifasi",
          body: [
            {
              steps: [
                "**Uy vazifasi** yorlig‘ini oching. Yorliqdagi raqam sizni nechta vazifa kutayotganini bildiradi.",
                "Har bir vazifada dars, matn, o‘qituvchidan havola yoki fayl va muddat ko‘rsatiladi.",
                "**Javob berish** ni bosing, javobingizni yozing va kerak bo‘lsa, fayl biriktiring, so‘ng **Yuborish** ni bosing. **Og‘zaki** vazifada «Yozib olish» ni bosing, gapiring, «To‘xtatish» ni bosing, eshitib ko‘ring va yuboring; o‘qituvchi o‘z yozuvi bilan javob berishi mumkin.",
                "O‘qituvchi javobni qabul qiladi yoki izoh bilan qaytaradi. Qaytarilgan vazifa “bajarish kerak” holatida qaytadi; **Qayta javob berish** ni bosing.",
              ],
            },
            "**Topshiriq** – butun guruh uchun kattaroq vazifa, masalan loyiha yoki insho, muddati va nimaga qarab baholanishi jadvali bilan. Javob bermaguningizcha u bosh sahifadagi **Bajariladigan uy vazifalari** ro‘yxatida ham turadi. Unga ham shu tarzda javob bering; o‘qituvchi tekshirgach har bir qator uchun ballingizni va jamini ko‘rasiz.",
          ],
        },
        chat: {
          title: "O‘qituvchi bilan chat",
          body: [
            "**Chat** yorlig‘i guruhning o‘qituvchi bilan suhbati; yorliqdagi raqam o‘qilmagan xabarlar soni. Savolingizni yozib **Yuborish** ni bosing (Enter yuboradi, Shift+Enter yangi qator ochadi). Chatni butun guruh ko‘radi, shuning uchun hamma o‘qishi mumkin bo‘lgan narsani yozing.",
            "Telegram ulangan bo‘lsa, o‘qituvchi xabarlari botdan ham keladi va javobni shu yerda yozishingiz mumkin: botga yozgan va uning buyrug‘i bo‘lmagan har qanday xabar chatga tushadi. Bir nechta guruhda bo‘lsangiz, bot qaysi guruhni nazarda tutganingizni bir marta so‘raydi va ularni tugma sifatida taklif qiladi; keyin xabarlaringiz, boshqasini tanlamaguningizcha, o‘qituvchisi oxirgi yozgan guruhga boradi.",
            "Xabar yonidagi uch nuqta amallarni ochadi. **Shikoyat qilish** o‘qituvchilar va markaz ofisiga xabar chatda bo‘lmasligi kerakligini bildiradi; nimasi noto‘g‘riligini yozib qo‘yishingiz mumkin. **… xabarlarini yashirish** bitta guruhdoshingiz xabarlarini sizga ko‘rsatmay qo‘yadi (faqat sizda; chat ustidagi **Yana ko‘rsatish** ularni qaytaradi). **Xabarni o‘chirish** o‘z xabaringizni chatdan hamma uchun olib tashlaydi. O‘qituvchilar xabarlari ustidan shikoyat qilish mumkin, lekin ularni yashirib bo‘lmaydi.",
          ],
        },
        materials: {
          title: "Materiallar",
          body: [
            "**Materiallar** yorlig‘ida o‘qituvchi ulashgan narsalar turadi: fayllar, havolalar va video darslar yozuvlari. Ko‘rish uchun **Ochish** ni, nusxasini saqlab qolish uchun **Yuklab olish** ni bosing. Yozuvlar cheklangan muddat saqlanadi.",
            "Yozuv sahifaning o‘zida ochiladi. Pleyer ostidan tezlikni tanlang (u eslab qolinadi); qaytib kelganingizda, hatto boshqa qurilmada ham, video to‘xtagan joyingizdan davom etadi.",
          ],
        },
        course: {
          title: "Kurs",
          body: [
            "**Kurs** bo‘limida kursingiz mavzulari tartib bilan turadi. Mavzu uni o‘tgan darsdan keyin yoki o‘qituvchi oldinroq ochganda ochiladi; qulf hali ochilmaganini va belgilangan bo‘lsa ochilish kunini ko‘rsatadi. Ochiq mavzu o‘qituvchi tayyorlagan narsalarni ko‘rsatadi: o‘qish uchun matn, video, yuklab olish uchun fayllar va havolalar.",
            "Kurs yorlig‘ining yuqorisida **So‘z treneri** ochiq mavzulardan qancha so‘z o‘rganganingizni, qanchasini takrorlash kerakligini va kunlar seriyangizni ko‘rsatadi. **Mashq qilish** har bir so‘zni ko‘rsatadi; tarjimani ko‘rish uchun kartochkaga bosing, so‘ng bilgan-bilmaganingizni ayting. Bilgan so‘zlar har safar uzoqroq oraliqdan keyin, xato qilinganlar tezroq qaytadi. Coin va nishon uchun yetti kun ketma-ket mashq qiling.",
            "Mavzu kontenti ostida **mashqlar** bo‘lishi mumkin: **Bajarish** tugmasini bosing, javob bering va **Tekshirish**ni bosing. Kampus har bir topshiriqni darhol baholaydi va xato qilgan joyda to‘g‘ri javobni ko‘rsatadi; istagancha qayta bajarishingiz mumkin, eng yaxshi natija saqlanadi. Uy vazifasida ham mashqlar bo‘lishi mumkin.",
            "Bo‘lim tepasidagi **Sizning progressingiz** kursning qanchasini bajarganingizni, bajarilgan mashqlar va o‘rtacha balingizni ko‘rsatadi. Mavzu dars o‘tilgach va siz mashqlarni bajarib, uy vazifasini topshirgach bajarilgan hisoblanadi; **Bajarish kerak** yozuvi hali mashqlari kutayotgan mavzuni bildiradi.",
          ],
        },
        money: {
          title: "To‘lovlar",
          body: [
            "**To‘lovlar** yorlig‘i balansingizni, oylik to‘lovni, keyingi to‘lov sanasini va qilgan har bir to‘lovingizni ko‘rsatadi. Qizil qator qarzdor ekaningizni bildiradi; markazda to‘lang yoki, **Onlayn to‘lash** taklif qilingan bo‘lsa, kartangiz bilan: oy va summani tanlang, **Payme orqali to‘lash** yoki **Click orqali to‘lash** ni bosing, provayder sahifasida yakunlang va qaytib keling. To‘lov tasdiqlanishi bilan shu yerda paydo bo‘ladi.",
            "**Do‘stingizni taklif qiling** kartasida taklif kodingiz va ulashish uchun havola ko‘rinadi. Do‘stingiz shu havola orqali yozilib guruhga qo‘shilsa, siz coin olasiz, markaz belgilagan bo‘lsa, balansingizga bonus ham tushadi. Karta qo‘shilgan do‘stlaringizni sanaydi.",
          ],
        },
        tests: {
          title: "Testlar",
          body: [
            "**Testlar** yorlig‘i o‘qituvchi guruhga bergan testlarni ko‘rsatadi: savollar soni, vaqt chegarasi, muddat va o‘tish bali. Yorliqdagi raqam hozir topshirish mumkin bo‘lgan testlar soni.",
            {
              steps: [
                "**Boshlash** tugmasini bosing. Testda vaqt chegarasi bo‘lsa, soat shu zahoti ishga tushadi va sahifani yopsangiz ham ketaveradi, shuning uchun vaqtingiz bo‘lganda boshlang.",
                "Har bir savolda bitta variantni tanlang. Sahifa yopilgan bo‘lsa, **Davom etish** sizni o‘sha soatga qaytaradi.",
                "**Topshirish** tugmasini bosing. Ball, foiz va o‘tgan-o‘tmaganingiz darhol ko‘rinadi; o‘tsangiz, markazingiz test natijalari uchun beradigan coinlarni olasiz.",
              ],
            },
            "Har bir testni bir marta topshirish mumkin. Natija **Natijalar** yorlig‘ida ham ko‘rinadi, o‘qituvchi esa uni har qanday test natijasi kabi ko‘radi.",
          ],
        },
        results: {
          title: "Natijalar",
          body: [
            "**Natijalar** yorlig‘i imtihonlaringiz va testlaringizni sana, ball va o‘tgan-o‘tmaganingiz bilan ko‘rsatadi. “Hali baholanmagan” deb belgilangan natijalar o‘qituvchi ularni kiritganda yangilanadi.",
            "Ko‘rsatkichlaringiz ostida **Nishonlar** olgan yutuqlaringizni sana bilan, hali ochilmaganlarini esa ularni olish sharti bilan ko‘rsatadi. Yangi nishon haqida Telegramingizga ham xabar keladi.",
            "Natijalar yuqorisida **Bahoyingiz** kurs bo‘yicha yakuniy bahoyingizni va u nimadan tashkil topganini ko‘rsatadi: dars baholari, uy vazifasi, mashqlar, testlar va imtihonlar o‘rtachasi, har biri o‘z vazni bilan. Hali bo‘sh qismlar hisobga olinmaydi.",
          ],
        },
        stream: {
          title: "Lenta",
          body: [
            "**Lenta** yorlig‘i o‘qituvchingizning guruhga yozgan postlarini ko‘rsatadi: yangilari birinchi, mahkamlanganlari yuqorida. Post ostiga **Javob** bilan izoh yozing; o‘z izohingizni o‘chira olasiz. Postda izohlar yopilgani aytilsa, yangisini qo‘shib bo‘lmaydi.",
          ],
        },
        telegram: {
          title: "Telegram",
          body: [
            "Sahifangizda **Telegramni ulash** ni bosing va ochilgan botda Start ni bosing. Shundan boshlab har bir darsdan oldin eslatma, o‘qituvchi video darsni boshlaganda xabar, uy vazifasi xabarlari, yangi materiallar va to‘lov tasdiqlarini olasiz. Ota-onalar **Yana bir telefon ulash** bilan o‘z telefonini ulashi mumkin. Uzish uchun botga **/stop** yuboring.",
            "Telegramsiz yoki u bilan birga sahifangizda **Bildirishnomalarni yoqish** ni bosing: shu eslatma va xabarlar sahifa yopiq bo‘lsa ham shu telefon yoki kompyuterga bildirishnoma bo‘lib keladi. Bu o‘rnatilgan My Kampus ilovasida eng yaxshi ishlaydi; **O‘chirish** ularni shu qurilmada to‘xtatadi.",
          ],
        },
        weekly: {
          title: "Ota-onalar uchun haftalik hisobot",
          body: [
            "Har yakshanba kechqurun ulangan Telegram chatlari tugagan hafta haqida chat tilida qisqa hisobot oladi. Har bir guruh bo‘yicha unda o‘tilgan va qatnashilgan darslar, qoldirilgan va sababli darslar, olingan baholar, qancha uy vazifasi berilgani va topshirilgani, keyin shu haftada yig‘ilgan coinlar jami bilan va keyingi to‘lov sanasi bilan balans yoki balans manfiy bo‘lsa, qarz summasi ko‘rsatiladi.",
            "Har bir **onlayn darsdan** keyin, qo‘ng‘iroq tugaganidan yarim soatcha o‘tib, qisqa xulosa ham keladi: mavzu, darsda bo‘lgan-bo‘lmaganingiz va berilgan uyga vazifa muddati bilan. Davomat keyinroq belgilansa, xulosa shuni aytadi.",
            "Guruhda shu haftada dars bo‘lmagan bo‘lsa, bu bir qatorda aytiladi. **Yana bir telefon ulash** orqali ulangan ota-onalar o‘quvchi bilan bir xil hisobotni oladi.",
            {
              note: "Markaz hisobotni Sozlamalar → Integratsiyalar bo‘limidagi Telegram kartasidagi **Yakshanba kuni kechqurun ota-onalarga haftalik hisobot** tugmasi bilan yoqadi. Tugma o‘chiq bo‘lsa, bot eslatma va xabarlarni yuboradi, lekin yakshanba hisoboti bo‘lmaydi.",
            },
          ],
        },
      },
    },
    microphoneCamera: {
      title: "Mikrofon va kamera",
      summary:
        "Darsda sizni eshitishmasa yoki ko‘rishmasa: iPhone, iPad, Android telefon va kompyuterda mikrofon va kameraga qayerda ruxsat beriladi.",
      sections: {
        first: {
          title: "Dars uchun nima kerak",
          body: [
            "Video darsga qurilmangizning ikkita ruxsati kerak: **mikrofon** va **kamera**. Kampus ularni darsni ochganingizda so‘raydi. Bir marta «yo‘q» deb javob berilgan bo‘lsa, qurilma qayta so‘ramaydi va tugmani qo‘lda yoqish kerak. Bu sahifa o‘sha tugma har bir qurilmada qayerda ekanini ko‘rsatadi.",
            "Darsga kirishdan oldin tekshirish ekrani tasviringizni va ikkita tugmani ko‘rsatadi: mikrofon va kamera. Biror narsa taqiqlangan bo‘lsa, u aynan nima ekanini, mikrofon, kamera yoki ikkalasi, va qayerda ruxsat berilishini aytadi. Kampus ilovasida u yerga **Sozlamalarni ochish** tugmasi olib boradi. Brauzerda gapirayotganingizda tasviringiz atrofida rangli ramka paydo bo‘ladi: mikrofon ishlayapti.",
            {
              note: "Ularsiz ham kirib, ko‘rib va eshitib o‘tirish mumkin. Dars ochilmaguncha sizni hech kim eshitmaydi va ko‘rmaydi, keyin ham faqat mikrofon va kamera tugmalaringiz yoniq bo‘lganda.",
            },
          ],
        },
        iphone: {
          title: "iPhone va iPadda Kampus ilovasi",
          body: [
            {
              steps: [
                "Darsni birinchi marta ochganingizda iPhone yoki iPad ikki marta so‘raydi: mikrofon va kamera haqida. Ikkalasida ham **Ruxsat berish** (ruscha telefonda **Разрешить**) tugmasini bosing.",
                "Kampus ular taqiqlangan deb yozsa, **Sozlamalarni ochish** tugmasini bosing. Qurilma Sozlamalarida Kampus sahifasi ochiladi. Boshqa sahifa ochilsa, **Sozlamalar → Ilovalar → Kampus** (ruscha: **Настройки → Приложения → Kampus**) ga o‘ting; eski versiyalarda Kampus Sozlamalar ro‘yxatining eng pastida turadi.",
                "**Mikrofon** va **Kamera** (ruscha: **Микрофон**, **Камера**) tugmalarini yoqing.",
                "Kampusga qayting va darsni qayta oching.",
              ],
            },
            "Xuddi shu tugmalar barcha ilovalarning umumiy ro‘yxatida ham bor: **Sozlamalar → Maxfiylik va xavfsizlik → Mikrofon** va **Kamera** (ruscha: **Настройки → Конфиденциальность и безопасность**).",
            {
              note: "Tugmalar kulrang bo‘lib, o‘zgarmasa, qurilmada Ekran vaqti cheklovlari yoqilgan: **Sozlamalar → Ekran vaqti → Kontent va maxfiylik cheklovlari → Mikrofon** bo‘limida o‘zgartirishga ruxsat bering (ruscha: **Экранное время → Контент и конфиденциальность → Микрофон → Разрешить изменения**). Bolaning qurilmasida buni ota-ona qiladi.",
            },
          ],
        },
        android: {
          title: "Androidda Kampus ilovasi",
          body: [
            {
              steps: [
                "Darsni birinchi marta ochganingizda Android mikrofon va kamera haqida so‘raydi. Ikkalasida ham **Ilovadan foydalanilganda** (ruscha telefonda **При использовании приложения**) ni tanlang.",
                "Kampus ular taqiqlangan deb yozsa, **Sozlamalarni ochish** tugmasini bosing: Kampusning **Ilova haqida** (ruscha: **О приложении**) sahifasi ochiladi. Kampus belgisini bosib turib, **Ilova haqida** ni tanlasa ham bo‘ladi.",
                "**Ruxsatlar** (ruscha: **Разрешения**), keyin **Mikrofon** ni oching va **Faqat ilovadan foydalanilganda ruxsat berilsin** (ruscha: **Разрешить только во время использования приложения**) ni tanlang. **Kamera** uchun ham shunday qiling.",
                "Kampusga qayting va darsni qayta oching.",
              ],
            },
            "Android 12 va undan yangisida barcha ilovalar uchun birdan ishlaydigan yana ikkita tugma bor. Yuqori panelni ikki marta pastga torting va **Mikrofonga ruxsat** hamda **Kameraga ruxsat** (ruscha: **Доступ к микрофону**, **Доступ к камере**) tugmalarini toping. Biri o‘chiq bo‘lsa, sizni hech bir ilova eshitmaydi va ko‘rmaydi: uni yoqing.",
            {
              note: "Samsung, Xiaomi va boshqa telefonlarda so‘zlar biroz farq qiladi, lekin yo‘l bir xil: Sozlamalar, Ilovalar, Kampus, Ruxsatlar.",
            },
          ],
        },
        phoneBrowser: {
          title: "Telefon va planshetda Safari yoki Chrome",
          body: [
            "Ilovasiz dars brauzerda o‘tadi: iPhone va iPadda Safari, Androidda Chrome. Dars ochilganda brauzer so‘raydi; **Ruxsat berish** (ruscha: **Разрешить**) ni bosing. So‘ramasa, unga avval «yo‘q» deb javob berilgan.",
            {
              steps: [
                "iPhone va iPad: **Sozlamalar → Ilovalar → Safari** ni oching va **Veb-saytlar uchun sozlamalar** (ruscha: **Настройки для веб-сайтов**) bo‘limigacha tushing. **Kamera** va **Mikrofon** uchun **So‘rash** yoki **Ruxsat berish** (ruscha: **Спросить**, **Разрешить**) ni tanlang.",
                "Dars sahifasini yangilang va Safari so‘raganda **Ruxsat berish** ni bosing.",
                "Android: Chrome’da manzilning chap tomonidagi belgini, keyin **Ruxsatlar** (ruscha: **Разрешения**) ni bosing va **Mikrofon** hamda **Kamera** ni yoqing. So‘ng sahifani yangilang.",
                "Telefonda Chrome’ning o‘zida ruxsat bo‘lmasa: **Sozlamalar → Ilovalar → Chrome → Ruxsatlar**, va **Mikrofon** hamda **Kamera** ga ruxsat bering.",
              ],
            },
            {
              note: "Telegram yoki Instagram ichida ochilgan havola mikrofonni umuman ololmasligi mumkin. Uni Safari yoki Chrome’da oching: o‘sha oynaning yuqorisidagi menyuda **Safari’da ochish** yoki **Chrome’da ochish** bor.",
            },
          ],
        },
        computer: {
          title: "Kompyuterdagi brauzer",
          body: [
            {
              steps: [
                "Birinchi marta brauzer manzil ostida kichik oyna ko‘rsatadi: sayt mikrofon va kamerangizdan foydalanmoqchi. **Ruxsat berish** ni bosing (ruscha Chrome’da: **Разрешать при посещении сайта**).",
                "Qachondir «Bloklash» ni bosgan bo‘lsangiz: Chrome, Edge va Yandex Brauzerda manzilning chap tomonidagi belgini bosing va **Mikrofon** hamda **Kamera** ni yoqing.",
                "Sahifani yangilang: **F5**, Mac’da **⌘R**.",
              ],
            },
            "Mac’dagi Safari: **Safari → kampus.center uchun sozlamalar…** menyusini oching va **Kamera** hamda **Mikrofon** uchun **Ruxsat berish** ni tanlang. Firefox: manzilning chap tomonidagi belgini bosing, mikrofon va kamera yonidagi **Bloklangan** belgisini olib tashlang va sahifani yangilang.",
            {
              note: "Dars faqat **https://** bilan boshlanadigan manzilda ishlaydi. Markazingiz bergan manzil aynan shunday.",
            },
          ],
        },
        system: {
          title: "Windows va Mac: kompyuterning o‘z tugmalari",
          body: [
            "Brauzer saytga ruxsat bergan bo‘lsa-yu, ovoz yoki tasvir baribir bo‘lmasa, kompyuterning o‘zi brauzerga mikrofon yoki kamerani bermayotgan bo‘lishi mumkin.",
            {
              steps: [
                "Windows 10 va 11: **Пуск → Параметры → Конфиденциальность и защита → Микрофон** (inglizcha: **Start → Settings → Privacy & security → Microphone**). **Доступ к микрофону** va **Разрешить классическим приложениям доступ к микрофону** ni yoqing. **Камера** bo‘limida ham shunday qiling.",
                "Mac: **Apple menyusi → Системные настройки → Конфиденциальность и безопасность → Микрофон** (inglizcha: **System Settings → Privacy & Security → Microphone**), va brauzeringizni yoqing. **Камера** bo‘limida ham, ekranni ko‘rsatsangiz **Запись экрана и системного звука** bo‘limida ham shunday qiling. Shundan so‘ng Mac brauzerni yopib, qayta ochishni so‘raydi.",
                "Ko‘p noutbuklarda mikrofon yoki kamerani o‘chiradigan tugma yoki pardacha bor: F tugmalaridan biridagi ustiga chizilgan mikrofon, obyektiv ustidagi pardacha. Ularni tekshiring.",
              ],
            },
            {
              note: "Windows’da kameradan bir vaqtda faqat bitta dastur foydalana oladi. Tasviringiz qora bo‘lib qolsa, Zoom, Teams, Telegram yoki «Kamera» dasturini yoping.",
            },
          ],
        },
        otherApps: {
          title: "Ovozni boshqa ilova olib qo‘yganda",
          body: [
            "Telefon va planshetda telefon qo‘ng‘irog‘i, Telegram’da yozayotgan ovozli xabaringiz, Siri yoki budilnik davom etguncha mikrofonni darsdan olib qo‘yadi. Kampusga qaytganingizda ovoz qaytadi.",
            "iPhone va iPaddagi Kampus ilovasida dars ovozi boshqa ilovalar ovozi bilan birga ishlaydigan qilib sozlangan (1.0.0 versiyaning 7-yig‘masidan boshlab), shuning uchun ekranni ko‘rsatayotganingizda boshqa ilovadagi video yoki musiqa mikrofoningizni o‘chirmasligi kerak. Qurilma baribir ovozni olib qo‘ygan bo‘lsa, darsda sizni shu haqdagi xabar kutib turadi.",
            {
              note: "Telefondagi brauzerda ochilgan dars siz brauzerdan boshqa ilovaga o‘tganingizda ovoz va tasvirni uzatmay qo‘yishi mumkin. Telefon yoki planshetdan dars o‘tish yoki ekranni ko‘rsatish uchun Kampus ilovasidan foydalaning.",
            },
          ],
        },
        screenShare: {
          title: "Ekranni ko‘rsatish",
          body: [
            "Ekranni ko‘rsatish alohida ruxsat talab qiladi va qurilma uni har safar so‘raydi.",
            {
              steps: [
                "iPhone va iPad, Kampus ilovasida: **Ekranni ko‘rsatish** ni bosing, ro‘yxatdan **Kampus** ni tanlang va **Start Broadcast** (ruscha: **Начать вещание**) ni bosing. To‘xtatmaguningizcha ekrandagi hamma narsa boshqalarga ko‘rinadi.",
                "Android, Kampus ilovasida: **Ekranni ko‘rsatish** ni, keyin telefon savolida **Boshlash** (ruscha: **Начать**) ni bosing. Ko‘rsatish davom etguncha yuqorida bildirishnoma turadi.",
                "Kompyuter: **Ekranni ko‘rsatish** ni bosing, varaq, oyna yoki butun ekranni tanlang va **Ulashish** (ruscha: **Поделиться**) ni bosing. Mac’da brauzerga yuqorida aytilgan **Запись экрана и системного звука** ruxsati kerak.",
              ],
            },
          ],
        },
        headset: {
          title: "Quloqchinlar va bir nechta mikrofon",
          body: [
            "Bluetooth quloqchin ulanganda mikrofon quloqchinga o‘tadi. Sizni yomon eshitishsa yoki umuman eshitishmasa, quloqchinni o‘chirib yoqing yoki uni yechib, qurilmaning o‘ziga gapiring.",
            "Bir nechta mikrofoni bor kompyuter asosiy deb tanlanganidan foydalanadi. Chrome’da: manzilning chap tomonidagi belgi, keyin **Sayt sozlamalari** (ruscha: **Настройки сайтов**), keyin **Mikrofon**, va yuqorida keraklisini tanlang. Windows’da: **Параметры → Система → Звук → Ввод**. Mac’da: **Системные настройки → Звук → Вход**.",
          ],
        },
        stillNot: {
          title: "Baribir ishlamasa",
          body: [
            {
              steps: [
                "Darsdan chiqib, qayta kiring.",
                "Ilova yoki brauzerni butunlay yopib, qayta oching.",
                "Kampus ilovasini yoki brauzerni yangilang.",
                "Qurilmani o‘chirib yoqing.",
                "Nosozlik qayerda ekanini bilish uchun boshqa qurilma yoki boshqa brauzerda sinab ko‘ring.",
              ],
            },
            "So‘ng o‘qituvchingizga yoki markazga tekshirish ekranida nima yozilganini so‘zma-so‘z va qaysi qurilmadan foydalanayotganingizni ayting. Darsdagi xabar **sound** so‘zi va ikkita son bilan tugasa, ularni ham yuboring: ular qurilma nima qilganini bildiradi.",
          ],
        },
      },
    },
  },
};
