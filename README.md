# תיווך יוקרה — אתר נדל״ן

אתר תיווך נדל״ן יוקרתי בעברית (RTL), בנוי על React + Vite + TypeScript + Tailwind + Supabase.
האתר מותאם לאחסון שיתופי ב‑Hostinger.

## מאפיינים

- עיצוב כהה ויוקרתי (charcoal + cream + gold)
- ניהול נכסים מלא דרך פאנל ניהול מאובטח (Supabase Auth)
- העלאת תמונות מרובות ל‑Supabase Storage
- עדכוני realtime — שינויים בפאנל הניהול מופיעים מיד באתר הציבורי
- וואטסאפ צף, סינון נכסים, גלריית תמונות עם lightbox
- תמיכה מלאה ב‑RTL, פונטים עבריים (Secular One + Assistant)

## דרישות מקדימות

- Node.js 18 ומעלה
- חשבון Supabase (תוכנית חינמית מספיקה)
- חשבון Hostinger (או כל אחסון סטטי אחר)

---

## 1) הקמת פרויקט Supabase

1. גש ל‑[supabase.com](https://supabase.com) וצור פרויקט חדש.
2. פתח את ה‑SQL Editor.
3. הדבק את התוכן של `supabase/schema.sql` והרץ.
4. עבור ל‑**Authentication → Users → Add user**, צור משתמש מנהל אחד (אימייל + סיסמה). אין הרשמה ציבורית.
5. צור Storage Bucket:
   - **Storage → New bucket** → שם: `property-images` → סמן Public.
   - אחרי היצירה, בלשונית **Policies** הוסף שלוש פוליסות:
     - **Select** — תנאי: `bucket_id = 'property-images'` (אנונימי)
     - **Insert** — תנאי: `bucket_id = 'property-images'` (authenticated)
     - **Delete** — תנאי: `bucket_id = 'property-images'` (authenticated)
6. עבור ל‑**Project Settings → API** והעתק:
   - `URL` → לתוך `VITE_SUPABASE_URL`
   - `anon public` → לתוך `VITE_SUPABASE_ANON_KEY`

---

## 2) הגדרת משתני סביבה

צור קובץ `.env` בשורש (העתק מ‑`.env.example`):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
VITE_WHATSAPP_NUMBER=972501234567
VITE_AGENT_NAME=שם הסוכן
```

`VITE_WHATSAPP_NUMBER` משמש כברירת מחדל אם לא הוזן טלפון בפרופיל הסוכן.

---

## 3) הרצה מקומית

```bash
npm install
npm run dev
```

האתר ירוץ על `http://localhost:5173`. הכניסה לפאנל הניהול: `/admin`.

---

## 4) בנייה לפרודקשן

```bash
npm run build
```

הפלט יישמר בתיקיית `dist/`. סקריפט הבנייה גם מעתיק את `index.html` ל‑`404.html`
כך ש‑React Router יעבוד גם בגישה ישירה ל‑URL בשרת ש‑.htaccess לא נטען בו.

---

## 5) העלאה ל‑Hostinger

1. היכנס ל‑hPanel של Hostinger ופתח את **File Manager**.
2. עבור לתיקיית `public_html` (או תיקיית הדומיין הרלוונטי).
3. מחק כל קובץ קיים מהתקנת ברירת המחדל.
4. העלה את **כל התוכן של `dist/`** (לא את התיקייה עצמה — את הקבצים שבתוכה).
5. ודא שקובץ `.htaccess` הועלה (הוא נסתר — הפעל "Show hidden files" ב‑File Manager).
6. גש לדומיין בדפדפן — האתר אמור לעלות.

### הערות

- האתר משתמש ב‑**HashRouter**. כל הניתוב מתבצע בצד הלקוח דרך `#/`, מה שמבטיח עבודה תקינה גם באחסון סטטי ללא הגדרות מיוחדות.
- `.htaccess` מאפשר ביצועים טובים יותר (גזיפ + cache) ושכתוב URL כגיבוי אם תרצה לעבור ל‑BrowserRouter בעתיד.

---

## 6) שימוש בפאנל הניהול

1. גש ל‑`https://your-domain.com/#/admin`.
2. הזן את האימייל והסיסמה של המנהל (זה שיצרת ב‑Supabase Auth).
3. לאחר הכניסה:
   - **נכסים**: הוסף, ערוך, מחק נכסים. שינוי סטטוס (פעיל / בתהליך / נמכר). סימון נכסים מובחרים שיופיעו בדף הבית.
   - **פרופיל סוכן**: ערוך שם, תפקיד, ביוגרפיה, טלפון, אימייל, תמונה, סטטיסטיקות ומספר רישיון.

כל השינויים מתעדכנים באתר באופן מיידי דרך Supabase Realtime.

---

## 7) מבנה הפרויקט

```
src/
├── components/
│   ├── admin/         # פאנל ניהול
│   ├── home/          # רכיבי דף הבית
│   ├── layout/        # Navbar, Footer
│   ├── properties/    # רכיבי נכסים
│   └── ui/            # רכיבים גנריים (WhatsApp, Toast, Modal…)
├── hooks/             # useProperties, useAuth, useAgentProfile
├── lib/               # Supabase client, utilities
├── pages/             # דפי הראוטר
├── types/             # TypeScript types
├── App.tsx
└── main.tsx
supabase/
└── schema.sql         # סכמת בסיס הנתונים
public/
├── .htaccess          # SPA fallback ל‑Hostinger
└── favicon.svg
```

---

## 8) פתרון בעיות

- **לבן/ריק אחרי העלאה**: בדוק ש‑`VITE_SUPABASE_URL` ו‑`VITE_SUPABASE_ANON_KEY` הוגדרו לפני `npm run build`. משתני `VITE_*` נצרבים בזמן הבנייה.
- **לא מצליח להעלות תמונות**: ודא שיצרת bucket בשם `property-images` ושסימנת Public, ושהפוליסות (Insert) פתוחות ל‑authenticated.
- **שגיאת RLS**: רוץ שוב את `schema.sql` (הוא idempotent — בטוח להפעיל פעמיים).

---

## רישיון

קוד זה נכתב עבור הלקוח. כל הזכויות שמורות.
