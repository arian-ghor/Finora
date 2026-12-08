 <p align="center">
  <a href="#english">🇬🇧 English</a>
  &nbsp; | &nbsp;
  <a href="#فارسی">🇮🇷 فارسی</a>
</p>

---

<a id="english"></a>

# FINORA | Personal Finance Manager

<p align="center">
  <strong>Smart Money Management with a Beautiful Design and a Unique Experience</strong>
</p>

## 🌟 About the Project

**Finora** is a web-based personal finance management system developed using Python and the Django framework.

The platform is designed to simplify the management of income, expenses, bank accounts, transactions, and financial reports.

In addition to its financial management features, Finora offers a modern, minimalist, and elegant user interface with a premium black-and-gold color scheme.

## 📸 Screenshots

Finora supports both Dark Mode and Light Mode.

### 🖤 Dashboard – Dark Mode

![Finora Dashboard Dark Mode](screenshots/dashboard-dark.png)

### 🤍 Transactions – Light Mode

![Finora Transactions Light Mode](screenshots/transactions-light.png)

## 🎨 UI/UX Redesign

One of the major development milestones of Finora was the extensive redesign of its user interface and user experience (UI/UX).

The goal was to create a modern, consistent, attractive, and user-friendly environment.

### 🖤 Dark Mode

- Dark and black backgrounds.
- Gold accents to highlight important elements.
- Light text colors for better readability.
- Consistent design across cards, tables, forms, and navigation.
- Dark Mode as the default theme for new users.

### 🤍 Light Mode

- White and light-colored backgrounds.
- Gold accents and visual elements.
- Clean, minimal, and uncluttered layouts.
- Consistent styling and readability across the interface.

### ⚙️ Theme Management and Customization

- Switch between Light Mode and Dark Mode.
- Automatically save the user's theme preference in the browser.
- Preserve the selected theme after page reloads.
- Apply theme changes consistently across different pages.
- Smooth transitions when switching themes.

## 🖥️ Page Design Improvements

- Redesigned main dashboard.
- Modern sidebar for quick navigation.
- Redesigned topbar and navigation menus.
- Improved page layouts and structure.
- Consistent visual design across the entire platform.
- Improved display on different screen sizes.

## 📊 Financial Dashboard Redesign

- Redesigned statistics cards.
- Improved bank account balance presentation.
- Better visualization of income and expenses.
- Improved financial overview.
- Redesigned transaction tables and lists.
- Improved charts and statistical information.

## 💳 Bank Accounts and Transactions

- Redesigned bank account cards.
- Improved transaction forms.
- Better presentation of income and expenses.
- Consistent design for money transfer sections.
- Improved filters and data categorization.
- Enhanced readability of financial information.

## 📈 Charts and Financial Reports

- Redesigned financial charts.
- Chart colors synchronized with Light and Dark themes.
- Improved income and expense visualization.
- Better readability of statistical data.
- Improved periodic financial reports.

## 🔤 Typography and Readability

- Improved heading and text hierarchy.
- Refined font sizes and weights.
- Better spacing and text layout.
- Enhanced readability of financial information.
- Consistent typography across different pages.

## ⚙️ Settings and User Interface

- Redesigned settings page.
- Added Light Mode and Dark Mode selection.
- Improved forms and settings controls.
- Redesigned login and authentication pages.
- Improved the overall user experience.

## 🧩 Design File Architecture

The project's styling structure is organized in a modular architecture:

| File | Description |
|---|---|
| `tokens.css` | Design colors and variables |
| `base.css` | Global and foundational styles |
| `components.css` | Reusable UI components |
| `layout.css` | Page layouts and navigation |
| `pages.css` | Page-specific styles |
| `theme.js` | Theme management and persistence |
| `charts.js` | Chart appearance and color management |

## ✨ Main Features

- User registration, login, and logout.
- Separate financial data for each user.
- Bank card and cash balance management.
- Income and expense tracking.
- Create and manage financial categories.
- Transfer money between bank cards and cash balances.
- Automatic bank account balance calculations.
- Weekly and monthly financial dashboards.
- Income and expense summaries by category.
- Recent transaction history.
- Financial charts.
- Persian (Jalali) date input and display.
- Persian language and right-to-left (RTL) interface.
- Responsive design for different screen sizes.

## 🛠️ Technologies Used

- **Python** – Main programming language
- **Django** – Web development framework
- **HTML5** – Page structure
- **CSS3** – Styling and visual design
- **JavaScript** – Frontend interactions
- **SQLite** – Local database
- **Git & GitHub** – Version control and source code hosting

---

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or newer
- Git
- Internet connection for installing dependencies

### 1. Clone the Repository

```bash
git clone https://github.com/arian-ghor/Finora.git
cd Finora
```

### 2. Create a Virtual Environment

On Windows:

```powershell
py -m venv .venv
```

### 3. Install Dependencies

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 4. Apply Database Migrations

```powershell
.\.venv\Scripts\python.exe manage.py migrate
```

### 5. Create Demo Data

```powershell
.\.venv\Scripts\python.exe manage.py seed_demo
```

### 6. Run the Development Server

```powershell
.\.venv\Scripts\python.exe manage.py runserver
```

Open the following address in your browser:

[http://127.0.0.1:8000/](http://127.0.0.1:8000/)

### 7. Demo Account

Use the following credentials to access the demo account:

```text
Username: demo
Password: demo1234
```

## 🧪 Running Tests

To run the project's tests:

```powershell
.\.venv\Scripts\python.exe manage.py test
```

## 📝 Important Notes

- The project uses SQLite for local development and does not require a separate database server.
- The `db.sqlite3` file is created locally.
- The Persian date picker and dashboard charts depend on internet access to load some required external resources.
- The current version is prepared for local development. Security and deployment settings should be configured before production release.

---

## 🎯 Design Vision

Finora aims to combine practical personal finance management with a modern and professional visual experience.

The project focuses on transforming a basic interface into an elegant, organized, minimalist, and user-friendly financial environment while preserving the core backend structure, database models, and application logic.

<p align="center">
  <strong>FINORA</strong><br>
  Smart Money Management with a Beautiful Design and a Unique Experience.
</p>

---

<a id="فارسی"></a>

# فینورا | سامانه مدیریت امور مالی شخصی

<p align="center">
  <strong>مدیریت هوشمند پول با طراحی زیبا و تجربه‌ای متفاوت</strong>
</p>

## 🌟 درباره پروژه

**فینورا (Finora)** یک سامانه تحت وب برای مدیریت امور مالی شخصی است که با استفاده از زبان برنامه‌نویسی Python و فریم‌ورک Django توسعه داده شده است.

این سامانه با هدف ساده‌سازی مدیریت درآمدها، هزینه‌ها، حساب‌های بانکی، تراکنش‌ها و گزارش‌های مالی طراحی شده است.

علاوه بر قابلیت‌های مدیریت مالی، فینورا دارای رابط کاربری مدرن، مینیمال و زیبا با ترکیب رنگی مشکی و طلایی است.

## 📸 تصاویر پروژه

فینورا از دو حالت تاریک و روشن پشتیبانی می‌کند.

### 🖤 داشبورد – حالت تاریک

![داشبورد فینورا در حالت تاریک](screenshots/dashboard-dark.png)

### 🤍 تراکنش‌ها – حالت روشن

![صفحه تراکنش‌های فینورا در حالت روشن](screenshots/transactions-light.png)

## 🎨 بازطراحی رابط کاربری (UI/UX)

یکی از مهم‌ترین مراحل توسعه فینورا، بازطراحی گسترده رابط کاربری و تجربه کاربری آن بود.

هدف این بازطراحی، ایجاد محیطی مدرن، یکپارچه، جذاب و کاربرپسند بود.

### 🖤 حالت تاریک (Dark Mode)

- استفاده از پس‌زمینه‌های تیره و مشکی.
- استفاده از رنگ طلایی برای برجسته‌سازی بخش‌های مهم.
- استفاده از رنگ‌های روشن برای خوانایی بهتر متن‌ها.
- طراحی یکپارچه کارت‌ها، جدول‌ها، فرم‌ها و منوها.
- انتخاب حالت تاریک به‌عنوان تم پیش‌فرض کاربران جدید.

### 🤍 حالت روشن (Light Mode)

- استفاده از پس‌زمینه‌های سفید و روشن.
- استفاده از رنگ طلایی در عناصر طراحی.
- طراحی ساده، مینیمال و خلوت.
- حفظ هماهنگی و خوانایی در تمام صفحات.

### ⚙️ مدیریت و شخصی‌سازی تم

- امکان جابه‌جایی بین حالت تاریک و روشن.
- ذخیره خودکار تنظیمات تم کاربر در مرورگر.
- حفظ تم انتخاب‌شده پس از بارگذاری مجدد صفحه.
- اعمال هماهنگ تغییرات تم در تمام صفحات.
- انتقال نرم و روان هنگام تغییر تم.

## 🖥️ بهبود طراحی صفحات

- بازطراحی کامل داشبورد اصلی.
- طراحی سایدبار مدرن برای دسترسی سریع به بخش‌ها.
- بازطراحی نوار بالایی و منوهای ناوبری.
- بهبود ساختار و چیدمان صفحات.
- ایجاد هماهنگی بصری در کل سامانه.
- بهبود نمایش در اندازه‌های مختلف صفحه‌نمایش.

## 📊 بازطراحی داشبورد مالی

- بازطراحی کارت‌های آمار و اطلاعات مالی.
- نمایش بهتر موجودی حساب‌های بانکی.
- نمایش بصری بهتر درآمدها و هزینه‌ها.
- بهبود نمای کلی وضعیت مالی.
- بازطراحی جدول‌ها و فهرست تراکنش‌ها.
- بهبود نمودارها و اطلاعات آماری.

## 💳 حساب‌های بانکی و تراکنش‌ها

- بازطراحی کارت‌های حساب بانکی.
- بهبود فرم‌های ثبت تراکنش.
- نمایش بهتر درآمدها و هزینه‌ها.
- طراحی یکپارچه بخش انتقال وجه.
- بهبود فیلترها و دسته‌بندی اطلاعات.
- افزایش خوانایی اطلاعات مالی.

## 📈 نمودارها و گزارش‌های مالی

- بازطراحی نمودارهای مالی.
- هماهنگی رنگ نمودارها با تم تاریک و روشن.
- نمایش بهتر درآمدها و هزینه‌ها.
- افزایش خوانایی اطلاعات آماری.
- بهبود گزارش‌های مالی دوره‌ای.

## 🔤 تایپوگرافی و خوانایی

- بهبود سلسله‌مراتب عنوان‌ها و متن‌ها.
- اصلاح اندازه و ضخامت فونت‌ها.
- بهبود فاصله‌گذاری و چیدمان متن.
- افزایش خوانایی اطلاعات مالی.
- ایجاد هماهنگی تایپوگرافی در صفحات مختلف.

## ⚙️ تنظیمات و رابط کاربری

- بازطراحی صفحه تنظیمات.
- اضافه شدن امکان انتخاب حالت تاریک و روشن.
- بهبود فرم‌ها و کنترل‌های تنظیمات.
- بازطراحی صفحات ورود و احراز هویت.
- بهبود تجربه کلی کاربر.

## 🧩 ساختار فایل‌های طراحی

ساختار فایل‌های مربوط به ظاهر پروژه به‌صورت ماژولار سازمان‌دهی شده است:

| فایل | توضیحات |
|---|---|
| `tokens.css` | رنگ‌ها و متغیرهای طراحی |
| `base.css` | استایل‌های پایه و عمومی |
| `components.css` | کامپوننت‌های قابل استفاده مجدد |
| `layout.css` | چیدمان صفحات و منوها |
| `pages.css` | استایل اختصاصی صفحات |
| `theme.js` | مدیریت و ذخیره‌سازی تم |
| `charts.js` | مدیریت ظاهر و رنگ نمودارها |

## ✨ امکانات اصلی

- ثبت‌نام، ورود و خروج کاربران.
- ذخیره اطلاعات مالی به‌صورت جداگانه برای هر کاربر.
- مدیریت کارت‌های بانکی و موجودی نقدی.
- ثبت و مدیریت درآمدها و هزینه‌ها.
- ایجاد و مدیریت دسته‌بندی‌های مالی.
- انتقال وجه بین کارت‌های بانکی و موجودی نقدی.
- محاسبه خودکار موجودی حساب‌ها.
- داشبورد مالی هفتگی و ماهانه.
- گزارش درآمد و هزینه بر اساس دسته‌بندی.
- مشاهده تاریخچه تراکنش‌های اخیر.
- نمودارهای مالی.
- پشتیبانی از تاریخ شمسی (جلالی).
- رابط کاربری فارسی و راست‌چین (RTL).
- طراحی واکنش‌گرا برای اندازه‌های مختلف صفحه‌نمایش.

## 🛠️ فناوری‌های استفاده‌شده

- **Python** – زبان برنامه‌نویسی اصلی
- **Django** – فریم‌ورک توسعه وب
- **HTML5** – ساختار صفحات
- **CSS3** – طراحی و استایل‌دهی
- **JavaScript** – تعاملات سمت کاربر
- **SQLite** – پایگاه داده محلی
- **Git & GitHub** – مدیریت نسخه و میزبانی کد

---

## 🚀 راه‌اندازی پروژه

### پیش‌نیازها

- نصب Python نسخه 3.10 یا جدیدتر
- نصب Git
- اتصال به اینترنت برای نصب وابستگی‌ها

### ۱. دریافت پروژه

```bash
git clone https://github.com/arian-ghor/Finora.git
cd Finora
```

### ۲. ایجاد محیط مجازی

در ویندوز:

```powershell
py -m venv .venv
```

### ۳. نصب وابستگی‌ها

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### ۴. اجرای مهاجرت‌های پایگاه داده

```powershell
.\.venv\Scripts\python.exe manage.py migrate
```

### ۵. ایجاد اطلاعات آزمایشی

```powershell
.\.venv\Scripts\python.exe manage.py seed_demo
```

### ۶. اجرای سرور توسعه

```powershell
.\.venv\Scripts\python.exe manage.py runserver
```

سپس آدرس زیر را در مرورگر باز کنید:

[http://127.0.0.1:8000/](http://127.0.0.1:8000/)

### ۷. حساب کاربری آزمایشی

برای ورود به حساب آزمایشی از اطلاعات زیر استفاده کنید:

```text
Username: demo
Password: demo1234
```

## 🧪 اجرای تست‌ها

برای اجرای تست‌های پروژه:

```powershell
.\.venv\Scripts\python.exe manage.py test
```

## 📝 نکات مهم

- پروژه در محیط توسعه محلی از SQLite استفاده می‌کند و به سرور پایگاه داده جداگانه نیاز ندارد.
- فایل `db.sqlite3` به‌صورت محلی ایجاد می‌شود.
- انتخاب‌گر تاریخ شمسی و نمودارهای داشبورد برای بارگذاری برخی منابع موردنیاز به اینترنت وابسته هستند.
- نسخه فعلی برای توسعه محلی آماده شده است. پیش از انتشار در محیط عملیاتی، تنظیمات امنیتی و استقرار باید تکمیل شوند.

---

## 🎯 چشم‌انداز طراحی

هدف فینورا ترکیب مدیریت کاربردی امور مالی شخصی با تجربه‌ای مدرن و حرفه‌ای از رابط کاربری است.

در این پروژه تلاش شده است ضمن حفظ ساختار اصلی بک‌اند، مدل‌های پایگاه داده و منطق برنامه، یک رابط کاربری ساده و اولیه به محیطی زیبا، منظم، مینیمال و کاربرپسند تبدیل شود.

<p align="center">
  <strong>FINORA</strong><br>
  مدیریت هوشمند پول با طراحی زیبا و تجربه‌ای متفاوت
</p>
