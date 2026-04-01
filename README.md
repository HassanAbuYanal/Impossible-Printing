# Impossible Printing Website

موقع إلكتروني احترافي ثنائي اللغة (عربي/إنجليزي) لمطبعة Impossible Printing.

## 🚀 التقنيات المستخدمة

- **Frontend:** React 19, Tailwind CSS, Shadcn UI
- **Backend:** FastAPI, MongoDB
- **Icons:** Lucide React

## 📁 هيكل المشروع

```
impossible-printing/
├── frontend/          # تطبيق React
│   ├── src/
│   │   ├── pages/     # الصفحات
│   │   ├── components/# المكونات
│   │   └── lib/       # المساعدات
│   ├── public/        # الملفات العامة
│   └── package.json
└── backend/           # API بـ FastAPI
    ├── server.py
    └── requirements.txt
```

## ⚙️ التثبيت والتشغيل

### Frontend

```bash
cd frontend
yarn install
yarn start
```

الموقع سيعمل على: http://localhost:3000

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

API سيعمل على: http://localhost:8001

## 🔧 الإعدادات

### Frontend (.env)
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=impossible_printing
```

## 📱 الميزات

- ✅ تصميم متجاوب بالكامل
- ✅ دعم RTL/LTR
- ✅ نظام تبديل اللغة
- ✅ نموذج طلب مع تكامل واتساب
- ✅ معرض أعمال
- ✅ إحصائيات ومعلومات
- ✅ Footer كامل

## 📞 معلومات التواصل

- واتساب: +962797760562
- هاتف: +962791873061
- العنوان: الأردن - حي الرشيد، شارع ياجوز

## 📝 ملاحظات

- الموقع يعمل حالياً بدون Backend (frontend only)
- نموذج الطلب يفتح واتساب مباشرة
- لتفعيل Backend، ستحتاج لإعداد MongoDB

---

Built with ❤️ by Emergent AI
