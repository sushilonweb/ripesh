# 🎂 parina's Birthday Website

A multi-page interactive surprise website for parina!

---

## 📁 File Structure

```
parina-birthday/
│
├── index.html        ← Main website (don't need to edit)
├── style.css         ← All visual styles (don't need to edit)
├── app.js            ← All interactivity (don't need to edit)
│
├── config.js         ← ⭐ EDIT THIS to change names, messages, passcode
│
└── images/           ← ⭐ PUT YOUR PHOTOS HERE
    ├── cover.jpg     ← Photo shown on the passcode/lock page
    ├── photo1.jpg    ← First polaroid in the "I Miss Us" section
    ├── photo2.jpg    ← Second polaroid (center)
    └── photo3.jpg    ← Third polaroid
```

---

## 📸 How to Add Your Photos

1. Open the `images/` folder
2. Add your photos and rename them:
   - `cover.jpg`  → her photo shown on the lock screen
   - `photo1.jpg` → first polaroid memory
   - `photo2.jpg` → middle polaroid (couple photo looks best here)
   - `photo3.jpg` → third polaroid memory
3. Any image format works (`.jpg`, `.png`, `.webp`)
   Just rename it to match the name above.

**Tip:** Square or portrait photos look best in the polaroid frames.

---

## ✏️ How to Customize Messages

Open `config.js` and edit:

| Setting       | What it changes                        |
|---------------|----------------------------------------|
| `PASSCODE`    | The 4-digit unlock code (default 1605) |
| `HER_NAME`    | Her name shown on the cake page        |
| `YOUR_NAME`   | Your name in the letter signature      |
| `BIRTHDAY`    | Date for the countdown timer           |
| `GIFTS`       | 3 messages inside the gift boxes       |
| `LETTER`      | The full love letter text              |
| `POEM`        | Final poem on the last page            |

---

## 🚀 How to Share It with Her

### Option A — Send as a folder (simplest)
1. Zip the entire `parina-birthday` folder
2. Send it to her
3. She opens `index.html` in her browser

### Option B — Host it online (she gets a link!)
Upload to any free hosting service:
- **Netlify** → netlify.com → drag & drop the folder → get a free link
- **Vercel**  → vercel.com → free hosting
- **GitHub Pages** → free if you have a GitHub account

---

## 🔐 Default Passcode

**1605** (Baisakh 16 = 16th day of 5th month)

Change it in `config.js` → `PASSCODE: "1605"`
