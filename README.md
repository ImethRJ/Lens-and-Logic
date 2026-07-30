# 📷 Lens & Logic (CameraIQ Sri Lanka)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

An interactive, modern web application designed to help photographers, videographers, content creators, and beginners understand camera specifications, compare gear, simulate exposure settings in real time, and find the perfect camera available in Sri Lanka.

---

## ✨ Key Features

* **📷 Interactive Exposure Simulator**: A hands-on visual tool to experiment with the **Exposure Triangle** (Aperture, Shutter Speed, and ISO). Live preview updates for depth of field blur, motion blur, sensor noise/grain, and an active light meter.
* **🎯 Smart Camera Finder Quiz**: An interactive recommendation wizard that matches user budget (in LKR), primary use-case (Vlogging, Travel, Street, Wildlife, Cinematic Video), and experience level to ideal gear.
* **💡 Spec Decoder & Plain-English Summaries**: Translates complex camera jargon (sensor sizes, IBIS, bit-depth, AF points) into easy-to-understand takeaways with pros and trade-offs.
* **📊 Side-by-Side Comparison Matrix**: Compare specs, prices, and capabilities across top brands (Sony, Canon, Fujifilm, DJI, Nikon).
* **🇱🇰 Sri Lanka Market Localized**: Realistic price estimates in Sri Lankan Rupees (LKR), availability badges, and local market tips for buyers in Sri Lanka.
* **🖼️ Resilient Image Fallbacks**: Built-in fallback image handling ensures smooth visual experience even if external CDN image links break.

---

## 🛠️ Tech Stack

* **Frontend Framework**: [React 18](https://react.dev/)
* **Build Tool & Dev Server**: [Vite](https://vitejs.dev/)
* **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) with PostCSS & Autoprefixer
* **Icons**: [Lucide React](https://lucide.dev/)
* **Language**: JavaScript (ES Modules)

---

## 📋 Prerequisites

Before running this project, make sure you have the following installed on your machine:

* **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
* **npm**: `v9.0.0` or higher (comes included with Node.js)
* **Git**: ([Download Git](https://git-scm.com/))

---

## 🚀 Getting Started & How to Run

### 1. Clone the Repository
```bash
git clone https://github.com/ImethRJ/Lens-and-Logic.git
cd Lens-and-Logic
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` (or the local URL printed in your terminal).

### 4. Build for Production
To create an optimized production build:
```bash
npm run build
```

### 5. Preview Production Build Locally
```bash
npm run preview
```

---

## 📁 Project Structure

```text
Lens-and-Logic/
├── src/
│   ├── components/
│   │   ├── CameraCard.jsx          # Camera item card with specs & image fallback
│   │   ├── CameraFinderQuiz.jsx    # Step-by-step quiz & recommendation engine
│   │   ├── ComparisonMatrix.jsx    # Interactive side-by-side spec comparison
│   │   ├── ExposureSimulator.jsx   # Interactive exposure triangle simulator
│   │   ├── SpecDecoder.jsx         # Interactive jargon dictionary & decoder
│   │   ├── ResilientImage.jsx      # Image component with failover handling
│   │   ├── Navbar.jsx              # Navigation header bar
│   │   └── Footer.jsx              # App footer
│   ├── data/
│   │   ├── cameras.js              # Detailed camera database (specs & LKR prices)
│   │   ├── exposurePairs.js        # Exposure simulation presets & scenarios
│   │   └── jargonDictionary.js     # Technical terms & photography jargon
│   ├── App.jsx                     # Main application layout & tab navigation
│   ├── index.css                   # Custom CSS & Tailwind directives
│   └── main.jsx                    # Application entry point
├── public/                         # Static public assets
├── tailwind.config.js              # Tailwind styling configuration
├── postcss.config.js               # PostCSS plugin setup
├── vite.config.js                  # Vite configuration
├── package.json                    # Dependencies & scripts
└── README.md                       # Project documentation
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [Issues page](https://github.com/ImethRJ/Lens-and-Logic/issues).

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

<details>
<summary><b>Click to expand License summary & permissions</b></summary>

<br>

**Under the MIT License, you are free to:**
- 🟢 **Commercial Use**: Use this project commercially.
- 🟢 **Modification**: Modify and customize the source code.
- 🟢 **Distribution**: Distribute original or modified versions.
- 🟢 **Private Use**: Use and run the code privately.

**Conditions:**
- ℹ️ Include the original copyright notice and license text in any copy or substantial portion of the software.

For full terms, see the official [LICENSE](LICENSE) file.
</details>
