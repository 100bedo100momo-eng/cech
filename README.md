# سينما تشيك — CineCheck

تطبيق Expo/React Native عربي RTL لتتبع الأفلام والمسلسلات والسلاسل السينمائية، مع لوحة إحصائيات محلية.

## التشغيل
1. `npm install`
2. إما انسخ `.env.example` إلى `.env` وضع مفتاح TMDB في `EXPO_PUBLIC_TMDB_KEY`، أو أدخل المفتاح من الإعدادات داخل التطبيق. الإدخال داخل التطبيق يحفظه محلياً ولا يتطلب تضمينه في نسخة APK.
3. `npx expo start`

لإنشاء مشروع جديد يدويًا يمكن بدء الخطوات بـ `npx create-expo-app@latest cinecheck --template tabs` ثم نسخ ملفات المشروع وتثبيت الحزم الواردة في `package.json`.

## بناء Android بـ EAS
`npm install -g eas-cli` ثم `eas login`, `eas build:configure`، وبعدها `eas build -p android --profile preview` للحصول على APK تجريبي أو `eas build -p android --profile production` لحزمة AAB. عرّف `EXPO_PUBLIC_TMDB_KEY` في Environment Variables داخل إعدادات EAS.

للحصول على المفتاح: أنشئ حسابًا في themoviedb.org، من إعدادات الحساب افتح API، وقدّم لطلب API key من نوع Developer. بيانات TMDB للاستخدام غير التجاري وفق شروطهم، ويظهر الإسناد في شاشة الإعدادات.

## APK صغير الحجم
الـ workflow في `.github/workflows/android-apk.yml` يبني APK إصدار Release لمعمارية `arm64-v8a` مع R8 وتقليص الموارد، ثم يرفعه كـ GitHub Actions artifact لمدة 30 يوماً. افتح Actions في GitHub، واختر آخر تشغيل ناجح ثم نزّل `cinecheck-android-arm64-apk`. النسخة لا تتضمن مفتاح TMDB؛ أدخله من شاشة الإعدادات بعد التثبيت.
