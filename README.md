# 🚀 Internship Enquiry Form (Asterisc Technocrat)

A modern, responsive **Internship Enquiry Web Form** built using HTML, CSS, and JavaScript.
This project collects user data and stores it directly into **Google Sheets** using **Google Apps Script**.

---

## 📌 Features

* 🧾 Multi-step internship application form (4 steps)
* 🎨 Clean dark UI with modern design
* 📂 File upload support (Resume, Photo, Payment Screenshot)
* ✅ Form validation (email, phone, required fields)
* 💳 Payment verification section (UPI / QR)
* 📊 Data stored automatically in Google Sheets
* ⚡ Fast and lightweight (no heavy frameworks)

---

## 🧠 How It Works

1. User fills out the internship enquiry form.
2. JavaScript collects all the form data.
3. Data is sent to **Google Apps Script (Web App URL)**.
4. Apps Script processes the request.
5. Data gets saved into a **Google Sheet**.

---

## 🔗 Data Flow Architecture

```text
User Form (HTML + JS)
        ↓
Fetch / POST Request
        ↓
Google Apps Script (Web App)
        ↓
Google Sheets (Data Storage)
```

---

## 📁 Project Structure

```
├── index.html       # Main form UI
├── style.css        # Styling (Dark Theme UI)
├── script.js        # Form handling & API calls
└── README.md        # Project documentation
```

---

## 🧾 Form Sections

The form is divided into 4 steps:

1. **Personal Details**
2. **Academic & Internship Details**
3. **Profile & Documents**
4. **Review & Submit**

---

## 📤 File Upload System

* Resume (PDF/DOC)
* Passport Photo (Image)
* Payment Screenshot

Files are uploaded and stored via Google Apps Script (Drive link saved in sheet).

---

## ⚙️ Google Apps Script Setup

1. Open Google Sheets
2. Go to **Extensions → Apps Script**
3. Paste your backend code
4. Deploy as **Web App**
5. Set access to:

   ```
   Anyone with the link
   ```
6. Copy Web App URL and use it in your JavaScript `fetch()`

---

## 🧪 Sample JS Request

```javascript
fetch("YOUR_WEB_APP_URL", {
  method: "POST",
  body: JSON.stringify(formData),
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## 🎯 Use Case

This project is useful for:

* Internship application systems
* College project submissions
* Lead generation forms
* Training program registrations

---

## 📸 UI Preview

> Clean, responsive dark UI with step-based navigation and validation.

---

## ⚠️ Important Notes

* Users should fill the form carefully (no duplicate entries)
* One internship per month rule applied
* Payment proof is mandatory for submission

---

## 💡 Future Improvements

* 🔐 Admin dashboard
* 📧 Email confirmation system
* 📊 Analytics integration
* 🧑‍💼 Admin approval panel

---

## 🙌 Author

**Dexter Kamble**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
