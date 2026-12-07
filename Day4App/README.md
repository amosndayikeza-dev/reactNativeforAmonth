# 📱 React Native in 30 Days
 
A public learning log of my 30-day journey from JavaScript basics to building mobile apps with **React Native** and **Expo**. Each day has a short lesson, hands-on exercises, and the code I wrote.
 
> **Status:** 🚧 In progress. Currently on **Day 5**.
 
---
 
## 🎯 Goal
 
By day 30, I want to be able to design, build, debug, and ship a complete cross-platform mobile app (Android and iOS) using React Native.
 
## 🧰 My Setup
 
| Tool | Details |
|---|---|
| OS | Windows |
| Test device | Android phone (Redmi) with **Expo Go** |
| Editor | VS Code |
| Runtime | Node.js (LTS) |
| Frameworks | React, React Native, Expo |
| Debugging | React Native DevTools, LogBox, Dev Menu |
 
---
 
## 📅 Progress
 
| Day | Topic | Status |
|---|---|---|
| 1 | JavaScript basics (ES6+, async/await, Promises) | ✅ Done |
| 2 | React basics and CSS basics (JSX, props, state, flexbox) | ✅ Done |
| 3 | Introduction and environment setup, Part 1 (Node, Watchman, CLI, Metro) | ✅ Done |
| 4 | Environment setup, Part 2 (Expo, Expo Go, Snack) | ✅ Done |
| 5 | Development workflow and debugging | 🔄 In progress |
| 6 to 30 | Core components, navigation, state management, APIs, storage, and a final project | ⏳ Upcoming |
 
> Update this table as you go.
 
---
 
## 📚 What I Learned
 
### Day 1: JavaScript Basics
- Arrow functions, destructuring, spread and rest operators
- Promises and `async/await`
- Synchronous vs asynchronous code and the event loop
 
### Day 2: React and CSS Basics
- JSX, components, props, and state (`useState`)
- Rendering lists with `.map()` and unique `key`s
- CSS selectors, the box model, and Flexbox
 
### Day 3: Introduction and Setup
- What React Native is, why use it, and its alternatives (Flutter, native, Ionic, and more)
- Node.js, Watchman, the React Native CLI, and the Metro bundler
 
### Day 4: Expo
- Creating a project with `create-expo-app`
- Expo Go vs development builds, and Expo vs React Native CLI tradeoffs
- Prototyping in Expo Snack
 
### Day 5: Debugging and Workflow
- Fast Refresh and the in-app Dev Menu
- LogBox, React Native DevTools, breakpoints, and source maps
- Fixing common errors (`Text strings must be rendered within a <Text>`, duplicate list keys, state mutation)
 
---
 
## 🗂️ Repository Structure
 
```
reactNativeforAmonth/
├── day1/            # JavaScript practice scripts (Node.js)
├── day2-app/        # React web app built with Vite
├── Day4App/         # Expo (React Native) app
└── README.md
```
 
> Adjust folder names to match your repo.
 
---
 
## 🚀 Running the Projects
 
### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version)
- The **Expo Go** app on your phone (Play Store or App Store)
- Your phone and computer on the **same Wi-Fi network**
 
### JavaScript scripts (Day 1)
 
```bash
cd day1
node day1.js
```
 
### React web app (Day 2)
 
```bash
cd day2-app
npm install
npm run dev
```
 
Then open the local address shown in the terminal (usually `http://localhost:5173`).
 
### Expo app (Day 4 onward)
 
```bash
cd Day4App
npm install
npx expo start
```
 
Then scan the QR code with **Expo Go**.
 
If the QR code does not connect, try tunnel mode:
 
```bash
npx expo start --tunnel
```
 
Press `a` for the Android emulator, `w` for the browser, `m` for the Dev Menu, and `j` to open React Native DevTools.
 
---
 
## 🛠️ Troubleshooting Notes
 
| Problem | Fix |
|---|---|
| `Failed to resolve import "react-native"` in a Vite project | React Native code only runs in an Expo or React Native project, not in a web project |
| Expo Go says the SDK version doesn't match | Use a project template that matches the SDK version supported by Expo Go |
| App won't load on the phone | Same Wi-Fi network, allow Node.js through Windows Firewall, or use `--tunnel` |
| `Text strings must be rendered within a <Text> component` | Wrap raw text in `<Text>` |
| `Encountered two children with the same key` | Give each list item a unique `key` or use `keyExtractor` |
| UI not updating | Reload the app, or restart with `npx expo start --clear` |
 
---
 
## 🔗 Resources
 
- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [Expo documentation](https://docs.expo.dev/)
- [Expo Snack](https://snack.expo.dev/)
- [React documentation](https://react.dev/)
- [MDN JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
 
---
 
## 👤 Author
 
**Your Name**
- GitHub: https://github.com/amosndayikeza-dev
- LinkedIn:[www.linkedin.com/in/amos-ndayikeza-a951873a1](https://www.linkedin.com/in/amos-ndayikeza-a951873a1/)
 
---
 
## 📄 License
 
This project is for learning purposes. Feel free to use the code as a reference. Licensed under the [MIT License](LICENSE).