# StellarCompass 🌟

An augmented reality astronomy app for Android that helps you identify and track celestial bodies in real-time. Point your phone at the sky to discover planets, stars, and satellites using your device's compass and GPS.

## ✨ Features

- **Real-time Celestial Tracking**: Track the Sun, Moon, Mercury, Venus, Mars, Jupiter, and Saturn
- **Star Search**: Find and identify famous stars like Sirius, Betelgeuse, Polaris, and more
- **Satellite Tracking**: Locate the International Space Station (ISS)
- **Pin Favorites**: Pin celestial objects to keep them visible on your compass
- **Beautiful UI**: Glassmorphic design with smooth animations and haptic feedback
- **Accurate Calculations**: Uses astronomy-engine for precise celestial body positions

## 🛠️ Tech Stack

- **React Native** with **Expo**
- **TypeScript** for type safety
- **astronomy-engine** for celestial calculations
- **expo-sensors** for device motion and heading
- **expo-location** for GPS positioning
- **react-native-reanimated** for smooth animations
- **expo-linear-gradient** & **expo-blur** for glassmorphic UI

## 📱 Installation

1. Clone the repository:
```bash
git clone https://github.com/CC-bit87/StellarCompass.git
cd StellarCompass
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

4. Run on your device:
   - Scan the QR code with Expo Go (Android)
   - Or build for physical device: `npx expo run:android`

## 🎯 Usage

1. **Grant Permissions**: Allow location and sensor access when prompted
2. **Point at the Sky**: Aim your phone towards any direction
3. **Tap Objects**: Tap on celestial bodies to view detailed information
4. **Search**: Use the menu to search for specific stars or satellites
5. **Pin Objects**: Toggle the pin switch to keep objects visible on the compass

## 🌌 How It Works

StellarCompass uses your device's:
- **GPS** to determine your exact location
- **Compass** to detect which direction you're facing
- **Accelerometer** to measure your phone's tilt (pitch)

Combined with astronomical calculations, it accurately displays where celestial bodies are in the sky relative to your position and viewing angle.

## 📂 Project Structure

```
StellarCompass/
├── app/                    # Main app screens
├── components/
│   ├── Compass/           # Compass visualization
│   ├── Background/        # Animated backgrounds
│   ├── icons/             # Planet and star icons
│   └── ui/                # Reusable UI components
├── hooks/
│   ├── useAstro.ts        # Celestial body calculations
│   └── useSensors.ts      # Device sensor management
├── data/
│   └── starCatalog.ts     # Star database
└── constants/             # Colors and theme

```

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**CC-bit87**
- GitHub: [@CC-bit87](https://github.com/CC-bit87)
- LinkedIn: [C Christian](https://www.linkedin.com/in/c-christian-b65a1b246/)

## 🙏 Acknowledgments

- Built with assistance from AI tools
- Astronomical calculations powered by [astronomy-engine](https://github.com/cosinekitty/astronomy)
- Star data from various astronomical databases

---

⭐ If you find this project interesting, please consider giving it a star!
