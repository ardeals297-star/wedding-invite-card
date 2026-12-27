# Wedding Invitation Card (animated template)

Ek simple, animated digital wedding invitation website. Ye GitHub Pages par free mein chalti hai, aur phone ke browser mein khulti hai.
A simple animated digital wedding invitation website. It runs free on GitHub Pages and opens in any phone browser.

**Live link (after publishing):** https://ardeals297-star.github.io/wedding-invite-card/

Ye ek template hai. Abhi naam (Aarav & Diya), date aur venue sirf example hain. Apni details `config.js` mein badal lijiye.
This is a template. The names, date and venue are examples. Change your own details in `config.js`.

---

## Kya kya dikhta hai / What the page shows

1. **Cover:** ribbon (gift) par tap karein, wo khul jaata hai.
2. **Names, date, venue:** dulhe-dulhan ke naam, date aur jagah.
3. **Mandap arch:** couple ki photo ke liye jagah (ya design).
4. **Our invitation:** seal par tap karein, poora invitation message khulega.
5. **Save the Date:** calendar, jisme shaadi ki date pe dil ka nishaan hoga.

---

## Apni details kaise badlein (Android phone se bhi) / How to edit on Android

Aapko koi coding app ki zaroorat nahi. GitHub browser mein hi text edit hota hai.
You do not need any coding app. GitHub lets you edit text right in the browser.

1. Phone ke browser (Chrome) mein GitHub kholiye, login karke repo kholiye:
   `https://github.com/ardeals297-star/wedding-invite-card`
2. File list mein **`config.js`** par tap kariye.
3. Upar right side mein **pencil (Edit) icon** dabaiye.
4. Sirf quotes `" "` ke andar ka text badliye. Baaki kuch mat chhediye.

   | Kya badalna hai | Kahan (config.js mein) | Example |
   |---|---|---|
   | Dulhe-dulhan ke naam | `coupleNames` | `"Riya & Kabir"` |
   | Shaadi ki date | `weddingDate` | `"2027-11-21"` (saal-mahina-din) |
   | Time | `time` | `"7:30 PM onwards"` |
   | Jagah ka naam | `venue` | `"Sharma Farmhouse"` |
   | Address | `venueAddress` | `"Village Road, Jaipur"` |
   | RSVP line | `rsvpLine` | `"RSVP by 1 Nov: +91 98xxxxxx"` |
   | Invitation message | `invitationText` | apna message likhiye |
   | Photo | `coverPhoto` | `"couple.jpg"` (neeche dekhein) |
   | Rang | `accentColor` | `"#b5496b"` (hex code) |

5. Neeche **"Commit changes"** green button dabaiye.
6. 1-2 minute ruk kar link refresh kariye. Naya text dikhega.

**Date ka dhyan rakhein:** `YYYY-MM-DD` hi likhna hai, jaise `2027-04-18` (18 April 2027). Calendar isi se banta hai.

### Photo kaise dalein / How to add a photo

1. Repo ke main page par **Add file** > **Upload files** dabaiye.
2. Apni photo chuniye (chhoti size ki, 1-2 MB tak). File ka naam aise rakhein: `couple.jpg`
3. Neeche **Commit changes** dabaiye.
4. `config.js` kholkar `coverPhoto` ko `""` se badal kar `"couple.jpg"` likhiye, phir Commit karein.

Photo na dalni ho to `coverPhoto` ko khaali `""` hi rehne dijiye. Tab design wala arch dikhega.

---

## Dhyan dene wali baatein / Good to know

- Ye sirf ek static (fixed) website hai. Ismein koi login ya database nahi hai, RSVP ka response is page se nahi aayega. RSVP ke liye `rsvpLine` mein apna number/email likhiye.
- Animation aur design original hain: CSS aur SVG shapes se bane hain. Ye kisi brand ke logo ya art ki copy nahi hai.
- Ye ek coded animated template hai, koi AI generator nahi.
- Internet chahiye: Google ke fonts (Great Vibes, Cormorant Garamond) load hote hain.

## Files / Files ki list

| File | Kaam |
|---|---|
| `config.js` | **Sirf yahan badlein.** Saari details |
| `index.html` | Page ka structure (chhedne ki zaroorat nahi) |
| `styles.css` | Animation aur design |
| `app.js` | Config padhkar page bharta hai |
| `README.md` | Ye guide |

---

## Developers ke liye / For developers (English)

- Zero dependencies: plain HTML, CSS and JavaScript. No build step.
- Works on GitHub Pages as a static site (root folder, `main` branch).
- Test locally: open `index.html` in a browser, or run any static server in this folder.
- Colours come from `accentColor`; derived shades are set in `app.js`.
