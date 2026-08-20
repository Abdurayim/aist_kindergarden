# AIST Private Kindergarten — ochilish taklifnomasi

Statik sayt: HTML + CSS + JavaScript. Hech qanday build yoki paket kerak emas.

## Ishga tushirish

**Live Server (tavsiya etiladi).** VS Code'da `index.html` faylini o'ng tugma bilan
bosing → **Open with Live Server**. Yoki pastdagi status panelidagi **Go Live**
tugmasini bosing. Brauzer o'zi ochiladi (odatda `http://localhost:5500`).

`index.html` ni Finder'da ikki marta bosib ochish ham ishlaydi, lekin ba'zi
brauzerlar `file://` rejimida mahalliy mp3 faylini ijro etishga ruxsat bermaydi —
shuning uchun Live Server afzalroq.

## Logotiplar

Kindergarten logotiplarining PNG fayllarini shu nomlar bilan `img/` ichiga qo'ying:

| Fayl | Nima |
|---|---|
| `img/aist-kindergarten-horizontal.png` | gorizontal logotip (qalqon + AIST + Private Kindergarten) |
| `img/aist-kindergarten-logomark.png`   | faqat qalqon (logomark), muhr va footer uchun |

Fayl topilmasa, sayt avtomatik ravishda o'rnini bosuvchi SVG logotipni chizadi —
sayt baribir ishlaydi, lekin haqiqiy PNG bilan ancha chiroyli ko'rinadi.

> Diqqat: `frontend/img/aist-*.png` — bu **maktab** (Ahmad International School)
> logotipi, bog'cha logotipi emas. Ularni bu yerga nusxalamang.

## Musiqa

`audio/invitation.mp3` faylini qo'ysangiz — konvert ochilganda o'sha kuy chalinadi
(silliq fade-in bilan, takrorlanib turadi).

Fayl bo'lmasa yoki brauzer uni ijro eta olmasa, sayt Web Audio API orqali
yumshoq bayramona kuyni o'zi sintez qiladi. Ovozni o'ng yuqoridagi tugma
orqali o'chirib/yoqib bo'ladi.

## Tahrirlash

| Nima | Qayerda |
|---|---|
| Sana/vaqt hisoblagichi | `js/main.js` → `var TARGET = new Date('2026-09-15T10:00:00+05:00')` |
| Manzil va xarita havolalari | `js/main.js` → `var ADDRESS` |
| Telefon raqami | `index.html` → `.contact-section` (`tel:` havolasi va ko'rinadigan matn — ikkalasini ham) |
| Instagram havolasi | `index.html` → `.btn-insta` |
| Matnlar, dastur jadvali | `index.html` |
| Ranglar (navy / gold) | `css/style.css` → `:root` |
