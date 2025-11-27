---
description: How to run the StellarCompass app on a physical Android device
---

# Run on Android Device

1.  **Install Expo Go**: Download the "Expo Go" app from the Google Play Store on your Android phone.
2.  **Connect to Wi-Fi**: Ensure your computer and your Android phone are connected to the **same Wi-Fi network**.
    -   *Note*: If your computer is on Ethernet (cable) and phone on Wi-Fi, you MUST use the tunnel method below.

3.  **Manual Setup (If automatic fails)**:
    Open your terminal (PowerShell or CMD) in the project folder `e:\android_apps\StellarCompass`.
    
    **Windows PowerShell Error?**
    If you see "running scripts is disabled", put `cmd /c` before the command:
    
    ```powershell
    cmd /c npm install --save-dev @expo/ngrok
    ```

4.  **Start the Development Server**:
    Run the following command:
    ```powershell
    cmd /c npx expo start --tunnel
    ```

5.  **Scan QR Code**:
    -   Once the server starts, you will see a QR code in the terminal.
    -   Open **Expo Go** on your phone.
    -   Tap "Scan QR Code" and point your camera at the terminal screen.
