## 🎯 Current Objective
افزودن مسیر مستقل «ثبت اطلاعات» با دکمه جدید روی کارت پروژه در صفحه رویدادها؛ دکمه «مشاهده» فعلی و مسیر «ثبت رویداد» کاملاً دست‌نخورده بمانند. ثبت و ویرایش اطلاعات طراحی، الگو‌سازی و نمونه‌دوزی با استفاده از سیستم اطلاعات پروژه موجود، بدون دیتابیس موازی.

## 🗺️ Technical Spec & Architecture Map (DO NOT DELETE)
- تصمیم قطعی UI: دکمه جدید «ثبت اطلاعات» به کارت اضافه شود؛ دکمه «مشاهده» فعلی (navigate به `print-output/:projectId`) تغییر نکند. مسیر ثبت رویداد نیز خارج از scope است.
- تصمیم ذخیره‌سازی: از `28_InformationTypes`, `29_InformationTypeColumns`, `30_ProjectInformation`, `31_ProjectInformationHistory` و API موجود استفاده شود؛ شیت یا API CRUD موازی ایجاد نشود. ایجاد/configuration نوع اطلاعات باید tenant-scoped و با مجوز مناسب باشد.
- مخزن عملیاتی Frontend: `Saeidesl/PRSPRO2-PRODUCTION`؛ مبنا `main`؛ شاخه فاز: `feat/project-information-register-20261128`.
- مخزن عملیاتی Backend: `Saeidesl/PRSPRO2BACKEND-PRODUCTION`؛ مبنا `main`؛ در Discovery فقط بررسی شد. TODO5 بک‌اند `Ready for the next feature` است.
- صفحه رویداد: `pages/events.html` و `js/modules/events.js`؛ افزودن action مستقل به render کارت پروژه. handler `.event-queue-view-button` و `print-output/:projectId` دست‌نخورده باقی بماند؛ دکمه جدید فقط به route جدید هدایت شود.
- لایه API Frontend: `js/core/api.js`؛ استفاده از API wrapper موجود (token، error handling، caching/invalidation) الزامی است.
- Backend موجود: `Router.js` و `EventService.js`؛ کنترل Tenant/permissions و دسترسی پروژه در سرویس‌های فعلی. هر API جدید باید از Router، AccessControlService و الگوی Response موجود استفاده کند.
- ذخیره‌سازی: هیچ Sheet اختصاصی ساخته نشود. از InformationType موجود با ستون‌های تعریف‌شده و `30_ProjectInformation` استفاده شود؛ نیاز به آماده‌سازی نوع اطلاعات مشخص با کد ثابت و ستون‌های فرم (از طریق مجوز `SYSTEM_SETTINGS`) پیش از بهره‌برداری، مگر اینکه به‌صورت امن در backend provision شود.
- قرارداد داده پیشنهادی: ProjectID (کلید ارتباطی/unique)، کد، عنوان، طراح، الگو ساز، نمونه دوز، تعداد، جنس پارچه، سایز بندی، شروع الگو سازی، پایان الگو سازی، شروع نمونه دوزی، پایان نمونه دوزی، تاریخ تایید توسط مدیر، تاریخ ارسال به برش. ProjectID ممکن است ستون فنی باشد و در UI نمایش داده نشود؛ کد و عنوان نیز از نظر business rule نیاز به تطبیق با داده پروژه دارد.
- رفتار UI: دکمه مستقل «ثبت اطلاعات» به کارت پروژه اضافه شود و صفحه مستقل باز کند؛ «مشاهده» حفظ شود. در بازکردن، وجود رکورد بررسی شود؛ رکورد موجود به فرم populate شود و قابل ویرایش باشد؛ در غیر این صورت فرم خالی. Save برای رکورد موجود update و برای رکورد جدید insert؛ جلوگیری از رکورد تکراری.
- محدوده: دکمه جدید و route/page مستقل؛ دکمه/مسیر «مشاهده»، ثبت رویداد، فرم رویداد و workflow کاملاً دست‌نخورده.
- مشخصات سایزبندی و قالب ذخیره‌سازی آن در Task 2 باید با داده/الگوهای فعلی پروژه (رنگ/سایز یا اطلاعات مرکزی) سازگار بررسی شود؛ فرض اولیه ذخیره ساختار قابل بازسازی JSON است، تصمیم قطعی بعد از بررسی.
- فایل‌های معماری/کد در Discovery: `pages/events.html`, `js/modules/events.js`, Backend `Router.js`, `EventService.js`, `DatabaseSetup.js` و repository patterns. بررسی اولیه ساختار UI و event service انجام شد؛ ردیابی کامل API/schema و مجوزها در Macro-task بعدی.

## 📋 Macro-Task Queue & Implementation Log
- [x] Task 1 — Discovery & Planning: بازبینی branch و معماری موجود، تثبیت scope و مسیر reuse.
  - *Log:* Frontend branch `feat/project-information-register-20261128` در commit `b67334661367bb764a954868d983e8b022992133` بررسی شد؛ `js/core/router.js` و `js/modules/events.js` مسیر و handler دکمه `.event-queue-view-button` را تأیید می‌کنند که به `print-output/:projectId` می‌رود و باید حفظ شود. Backend `main` در commit `98917163a1681f8878f37f9e8b7f49a8ed0b191e` بازبینی شد؛ `Router.js` مسیرهای GET `/projects/:id/information`, GET `/projects/:id/information/:typeId`, POST `/projects/:id/information/:typeId` موجود هستند. ذخیره `ProjectInformationService.saveWithLock` با مجوز `PROJECT_EDIT` محافظت شده و tenant/project validation، revision، history و audit را در سرویس اعمال می‌کند. Sheets موجود `28_InformationTypes`, `29_InformationTypeColumns`, `30_ProjectInformation`, `31_ProjectInformationHistory` و repositoryهای مربوطه استفاده شوند؛ Sheet جدید لازم نیست. `TODO5.md` scope را به دکمه جدید «ثبت اطلاعات» و route/page مستقل اصلاح کرد (commit `6b00af0c20791cfe8921e13327b7919d78e075ad`); «مشاهده» و مسیر ثبت رویداد خارج از scope هستند.

- [x] Task 2 — Data Model, Backend API & Save/Load Contract: reuse API/DB موجود و تشخیص type از GET پروژه.
  - *Log:* API list پروژه اطلاعات types/columns/Value/Revision را برمی‌گرداند؛ save از POST موجود با ExpectedRevision و PROJECT_EDIT استفاده می‌کند. نوع اطلاعات با کد ثابت DESIGN_SAMPLING_INFO نیازمند provision توسط مدیر (نوع SINGLE و ستون‌های ۱۴ فیلد) است؛ فرم برای نبود آن خطای راهنما نشان می‌دهد و از CRUD مدیریتی در UI کاربر عادی استفاده نمی‌کند.
  - *Log:* API GET `/projects/:id/information` و GET/POST `/projects/:id/information/:typeId` در Router موجود؛ POST به `ProjectInformationService.saveWithLock` با `PROJECT_EDIT` می‌رسد. GET type list `/information-types` از `SYSTEM_SETTINGS` یا `EVENT_TYPE_MANAGE` محافظت می‌شود، بنابراین نباید در runtime فرم به این API تکیه کند. اطلاعات فرم شامل کد/عنوان/طراح/الگو‌ساز/نمونه‌دوز/تعداد/جنس/سایزبندی/چهار تاریخ شروع و پایان/تاریخ تایید/تاریخ ارسال به برش است.
- [ ] Task 3 — Frontend مسیر مستقل و دکمه جدید (IN PROGRESS): route/page مستقل و action کارت؛ حفظ مشاهده و ثبت رویداد.
- [ ] Task 4 — Integration, Regression & Operational Acceptance: تست مجوز، load/save/edit، tenant isolation، responsive و CI؛ توقف برای تست PO.



### تعریف مرکزی مورد نیاز (پیش از تست)
- Code: `DESIGN_SAMPLING_INFO`؛ Cardinality: `SINGLE`؛ ۱۴ ستون فعال با Codeهای دقیق: `CODE`, `TITLE`, `DESIGNER`, `PATTERN_MAKER`, `SAMPLE_SEWER`, `QUANTITY`, `FABRIC`, `SIZE_BREAKDOWN`, `PATTERN_START`, `PATTERN_END`, `SAMPLE_START`, `SAMPLE_END`, `MANAGER_APPROVAL_DATE`, `CUTTING_SENT_DATE`.
- DataType ستون‌ها: همه `text` به‌جز `QUANTITY`=`number`, `SIZE_BREAKDOWN`=`textarea` و ۸ ستون تاریخ=`date` (شروع/پایان الگو، شروع/پایان نمونه، تایید مدیر، ارسال برش؛ فقط ۶ ستون تاریخ). ستون‌ها به ترتیب بالا ایجاد شوند و همگی ACTIVE باشند.
