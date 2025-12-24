# 📧 DropMail

### *"Drop it when you're done"*

> Modern, Privacy-Focused Disposable Email Service with Liquid Glass UI  
> Created with ❤️ by **Hallu Dodamani**

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Author](https://img.shields.io/badge/author-Hallu%20Dodamani-purple.svg)
![Mobile First](https://img.shields.io/badge/design-Mobile%20First-orange.svg)

---

## 🖼️ Preview

<div align="center">

![DropMail Demo](demo.png)

*DropMail - Beautiful Liquid Glass UI with Interactive Particle Background*

</div>

### App Interface:

```
┌──────────────────────────────────────┐
│  📧 DropMail              [☀️/🌙]   │  ← Navbar with theme toggle
├──────────────────────────────────────┤
│       🔒 Secure & Private            │
│       Drop it when                   │  ← Hero section
│       you're done                    │
├──────────────────────────────────────┤
│  ┌─────────────────────────┬────┐   │
│  │ random123@mail.tm       │ 📋 │   │  ← Email display
│  └─────────────────────────┴────┘   │
│                                      │
│      ⏱️ 09:45        [+10 min]      │  ← Timer section
│      remaining                       │
│                                      │
│   [✨ New Email]  [🗑️ Delete]       │  ← Action buttons
├──────────────────────────────────────┤
│  📥 Your Inbox         [2]   🔄     │  ← Inbox header
│  ┌─────────────────────────────┐    │
│  │ 📧 From: service@site.com  │    │
│  │    Welcome to our service! │    │  ← Email items
│  └─────────────────────────────┘    │
└──────────────────────────────────────┘
         [🎨]              [➕]         ← FAB buttons
```

---

## 📋 Table of Contents

- [What is DropMail?](#-what-is-dropmail)
- [Real World Problem Solved](#-real-world-problem-solved)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Usage](#-installation--usage)
- [How It Works](#-how-it-works)
- [API Reference](#-api-reference)
- [Customization](#-customization)
- [Mobile Optimization](#-mobile-optimization)
- [Browser Support](#-browser-support)
- [Known Limitations](#-known-limitations)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🤔 What is DropMail?

**DropMail** is a modern temporary email generator with a stunning **liquid glass UI** and **interactive particle background**. It creates instant, disposable email addresses for privacy protection.

### The Philosophy: *"Drop it when you're done"*

1. 📧 **Get** - Instantly generate a temporary email
2. 📝 **Use** - Sign up for websites, receive verifications
3. 📬 **Receive** - Emails arrive in real-time
4. 🗑️ **Drop** - When done, it disappears forever!

---

## 🎯 Real World Problem Solved

### The Problem:
| Issue | Impact |
|-------|--------|
| **Spam Emails** | Inbox flooded with promotions |
| **Privacy Concerns** | Companies track you via email |
| **Data Breaches** | Your email gets leaked and sold |
| **Newsletter Hell** | Endless unsubscribe attempts |
| **Account Security** | Hackers target primary email |

### The Solution:
**DropMail** gives you a temporary email that:
- ✅ Works instantly (no registration)
- ✅ Receives real emails
- ✅ Disappears when you're done
- ✅ Keeps your real email 100% private

### Perfect For:
- 🎁 Free trial signups
- 📚 Downloading resources
- 🧪 Testing your own email systems
- 📰 Avoiding marketing newsletters
- 🔐 One-time verifications

---

## ✨ Features

### Core Features
| Feature | Description |
|---------|-------------|
| ⚡ **Instant Generation** | Get a working email in seconds |
| 📨 **Real-time Inbox** | Auto-refresh every 10 seconds |
| 📋 **One-Click Copy** | Copy email to clipboard instantly |
| 📖 **Email Reader** | View full HTML emails safely |
| ⏱️ **Visual Timer** | Circular countdown with color changes |
| ➕ **Extend Time** | Add 10 more minutes anytime |
| 🔄 **Quick Refresh** | Manual inbox refresh option |
| 🗑️ **Delete & New** | Generate fresh email instantly |

### UI/UX Features
| Feature | Description |
|---------|-------------|
| 🌊 **Liquid Glass UI** | Premium glassmorphism design |
| ✨ **Particle Background** | Interactive Three.js animation |
| 🌓 **Dark/Light Mode** | Theme toggle with saved preference |
| 📱 **Mobile First** | Optimized for phones |
| 🎨 **Smooth Animations** | Liquid transitions everywhere |
| 🔔 **Toast Notifications** | Beautiful feedback messages |
| ⌨️ **Keyboard Shortcuts** | N, R, C, Esc |

### Technical Features
| Feature | Description |
|---------|-------------|
| 🚀 **No Backend** | 100% client-side |
| 🗄️ **No Database** | Truly temporary |
| 🔒 **XSS Protected** | HTML emails sanitized |
| 📦 **No Dependencies** | Pure vanilla JS/CSS |
| ⚡ **Fast Loading** | Minimal bundle size |

---

## 🛠️ Tech Stack

```
┌─────────────────────────────────────┐
│           FRONTEND                  │
├─────────────────────────────────────┤
│  HTML5      │ Semantic structure    │
│  CSS3       │ Custom properties     │
│  JavaScript │ ES6+ vanilla JS       │
│  Three.js   │ Particle background   │
└─────────────────────────────────────┘
           ↓ API Calls ↓
┌─────────────────────────────────────┐
│           EXTERNAL                  │
├─────────────────────────────────────┤
│  Mail.tm    │ Free email API        │
│  Google     │ Inter & JetBrains     │
│  jsDelivr   │ Three.js CDN          │
└─────────────────────────────────────┘
```

### Why Vanilla?
- ⚡ **Fast** - No framework overhead
- 📦 **Small** - Just 3 files
- 🎓 **Simple** - Easy to understand
- 🔧 **Flexible** - No build tools needed

---

## 📁 Project Structure

```
dropmail/
│
├── 📄 index.html      # Main HTML (UI structure)
│                      # ~300 lines
│
├── 🎨 style.css       # Styles (Liquid Glass Theme)
│                      # ~1800 lines
│
├── ⚙️ Javascript.js   # App Logic
│                      # ~700 lines
│
└── 📖 README.md       # Documentation
```

---

## 🚀 Installation & Usage

### Option 1: Direct Open (Easiest)
```bash
# Just open in browser
open index.html

# Or double-click index.html in file explorer
```

### Option 2: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000

# Then open: http://localhost:8000
```

### Option 3: Deploy Online
- **GitHub Pages**: Push to repo, enable Pages
- **Netlify**: Drag & drop the folder
- **Vercel**: Import from GitHub

### How to Use:
1. **Open** the app in your browser
2. **Wait** for splash screen to complete
3. **Copy** the generated email (click 📋 or press `C`)
4. **Use** it anywhere for signups
5. **Check** inbox - emails appear automatically
6. **Read** emails by clicking on them
7. **Drop** it when done (close or click Delete)

### Keyboard Shortcuts:
| Key | Action |
|-----|--------|
| `N` | New email |
| `R` | Refresh inbox |
| `C` | Copy email |
| `Esc` | Close modal |

---

## ⚙️ How It Works

### Application Flow:

```
┌─────────────────────────────────────────────┐
│                 APP LOADS                   │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          1. SPLASH SCREEN                   │
│          Show loading animation             │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          2. GET DOMAINS                     │
│          API: GET /domains                  │
│          Returns: mail.tm, etc.             │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          3. CREATE ACCOUNT                  │
│          Generate random username           │
│          API: POST /accounts                │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          4. GET AUTH TOKEN                  │
│          API: POST /token                   │
│          Returns: JWT token                 │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          5. DISPLAY EMAIL                   │
│          Show email to user                 │
│          Start 10-minute timer              │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          6. POLL FOR MESSAGES               │
│          Every 10 seconds:                  │
│          API: GET /messages                 │
│          Display new emails                 │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          7. READ EMAIL                      │
│          On click: GET /messages/{id}       │
│          Show in modal                      │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│          8. DROP IT!                        │
│          API: DELETE /accounts/{id}         │
│          Account gone forever!              │
└─────────────────────────────────────────────┘
```

### State Management:
```javascript
const state = {
    currentEmail: null,     // abc123@mail.tm
    token: null,            // JWT auth token
    messages: [],           // Received emails
    timerSeconds: 600,      // 10 min countdown
    isDarkMode: false       // Theme preference
};
```

---

## 🔌 API Reference

**Base URL:** `https://api.mail.tm`

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/domains` | GET | Get available domains |
| `/accounts` | POST | Create email account |
| `/token` | POST | Get JWT token |
| `/messages` | GET | List inbox emails |
| `/messages/{id}` | GET | Read single email |
| `/accounts/{id}` | DELETE | Delete account |

> **Note:** Mail.tm is free, no API key required.

---

## 🎨 Customization

### Change Primary Color:
```css
/* In style.css, find :root */
:root {
    --primary-500: #6366f1;  /* Change this */
    --accent-cyan: #22d3ee;
    --accent-pink: #f472b6;
}
```

### Change Timer Duration:
```javascript
// In Javascript.js
const CONFIG = {
    TIMER_INITIAL: 600  // Seconds (600 = 10 min)
};
```

### Disable Particle Background:
```html
<!-- In index.html, remove or comment out: -->
<script type="module">
    import AttractionCursor from "...";
    // ...
</script>
```

---

## 📱 Mobile Optimization

DropMail is built **Mobile First**:

| Screen Size | Optimizations |
|-------------|---------------|
| **≤480px** | Compact UI, 50px FAB, side-by-side buttons |
| **481-768px** | Medium sizes, tablet friendly |
| **769px+** | Full desktop experience |

### Mobile Features:
- ✅ Touch-friendly buttons (min 44px)
- ✅ Compact cards and inputs
- ✅ Horizontal timer (saves space)
- ✅ Safe area support (notched phones)
- ✅ Haptic feedback on actions

---

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 80+ | ✅ Supported |
| Firefox | 75+ | ✅ Supported |
| Safari | 13+ | ✅ Supported |
| Edge | 80+ | ✅ Supported |
| Opera | 67+ | ✅ Supported |
| IE 11 | - | ❌ Not Supported |

### Required Features:
- ES6+ JavaScript
- CSS Custom Properties
- Fetch API
- Clipboard API
- Backdrop Filter

---

## ⚠️ Known Limitations

1. **Internet Required** - Needs API access
2. **Tab Lifespan** - Emails exist only while tab is open
3. **No Attachments** - Cannot view email attachments
4. **Single Email** - One email per tab
5. **API Dependent** - Relies on Mail.tm availability

---

## 🤝 Contributing

Contributions welcome! 

```bash
# 1. Fork this repository
# 2. Create feature branch
git checkout -b feature/amazing-feature

# 3. Commit changes
git commit -m 'Add amazing feature'

# 4. Push to branch
git push origin feature/amazing-feature

# 5. Open Pull Request
```

### Ideas:
- [ ] Attachment viewer
- [ ] Multiple email tabs
- [ ] Email forwarding
- [ ] Browser extension
- [ ] PWA support

---

## 📄 License

```
MIT License

Copyright (c) 2025 Hallu Dodamani

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 👤 Author

### Hallu Dodamani

| | |
|---|---|
| 💼 | Full Stack Developer |
| 📧 | [Your Email] |
| 🔗 | [GitHub Profile] |
| 🌐 | [Portfolio Website] |

---

## 🙏 Acknowledgments

- [Mail.tm](https://mail.tm) - Free temporary email API
- [Three.js](https://threejs.org) - 3D particle effects
- [Google Fonts](https://fonts.google.com) - Inter & JetBrains Mono

---

<div align="center">

## 🚀 DropMail

### *"Drop it when you're done"*

[![Star](https://img.shields.io/github/stars/CodingWithDodamani/DropMail?style=social)](https://github.com/CodingWithDodamani/DropMail)

**Made with ❤️ by Hallu Dodamani**

© 2025 Hallu Dodamani. All Rights Reserved.

</div>
