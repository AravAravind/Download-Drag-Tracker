# Download Drag Tracker – Chrome Extension

Download Drag Tracker is a lightweight Chrome Extension that remembers pages where you drag download links and notifies you when you revisit them.

It helps prevent duplicate downloads and keeps track of previously accessed download pages.

---

## 🚀 Features

- ✅ Detects when you drag a download link
- ✅ Saves the current page URL automatically
- ✅ Displays a bold warning banner on revisits
- ✅ View saved pages inside popup
- ✅ Export saved pages as JSON
- ✅ Import saved pages from JSON backup
- ✅ Clear all saved data
- ✅ Built with Manifest V3

---

## 📂 Project Structure

- `manifest.json` – Extension configuration (Manifest V3)
- `content.js` – Tracks drag events and shows revisit banner
- `popup.html` – Extension popup UI
- `popup.js` – Handles popup logic (list, export, import, clear)

---

## 🛠 How It Works

1. When you drag a link from any webpage, the extension saves the page URL.
2. If you revisit that page, a red banner appears at the top:

   ✔ Already Downloaded / Dragged

3. You can manage saved pages from the extension popup.

---

## 📦 Installation (Developer Mode)

1. Clone or download this repository.
2. Open Chrome and go to:

   chrome://extensions/

3. Enable **Developer Mode** (top right).
4. Click **Load unpacked**.
5. Select the project folder.

Done ✅

---

## 🔐 Permissions Used

- `storage` – To store dragged page URLs locally in the browser.

No tracking.
No external servers.
All data stays inside your browser.

---

## 🧠 Tech Stack

- JavaScript (Vanilla)
- Chrome Extension API
- Manifest V3

---

## 📌 Version

Current Version: 1.2

---

