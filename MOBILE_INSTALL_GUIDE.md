# 📱 How to Install Travel App on Your Mobile Phone

This guide will help you install the Travel App as a Progressive Web App (PWA) on your mobile device.

## Prerequisites

1. **Build the app for production:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy the app** (choose one):
   - **Option A: Deploy to a hosting service** (Netlify, Vercel, Render, etc.)
   - **Option B: Use your local network** (for testing on same WiFi)

## Installation Methods

### Method 1: Android (Chrome/Edge)

1. **Open the app** in Chrome or Edge browser on your Android phone
2. **Look for the install banner** at the bottom of the screen (appears automatically)
3. **Tap "Install"** or tap the menu (⋮) → **"Add to Home screen"** or **"Install app"**
4. Confirm installation
5. The app icon will appear on your home screen

**Manual Installation (if banner doesn't appear):**
- Tap the **menu (⋮)** in the browser
- Select **"Add to Home screen"** or **"Install app"**
- Tap **"Add"** or **"Install"**

### Method 2: iOS (Safari)

1. **Open the app** in Safari browser on your iPhone/iPad
2. **Tap the Share button** (square with arrow pointing up) at the bottom
3. **Scroll down** and tap **"Add to Home Screen"**
4. **Edit the name** if desired (optional)
5. **Tap "Add"** in the top right
6. The app icon will appear on your home screen

### Method 3: Using the Install Prompt (In-App)

The app includes an automatic install prompt that appears after a few seconds:
- Tap **"Install Now"** to install
- Tap **"Maybe Later"** to dismiss (you can install manually later)

## After Installation

- The app will open in **standalone mode** (no browser UI)
- It will work **offline** for basic features (cached data)
- You can **uninstall** it like any other app by long-pressing the icon

## Troubleshooting

### Install button doesn't appear?
- Make sure you're using **HTTPS** (required for PWA)
- Try accessing from **Chrome** (Android) or **Safari** (iOS)
- Clear browser cache and try again
- Make sure the app is **built** (`npm run build`)

### App doesn't work offline?
- Service workers require HTTPS (or localhost for development)
- Make sure you've built the app (`npm run build`)
- Check browser console for service worker errors

### Can't access backend API?
- Make sure your backend is **deployed** and accessible
- Update `REACT_APP_API_URL` in frontend `.env` to your backend URL
- Rebuild the frontend after changing `.env`

## Development vs Production

### For Development (Local Testing):
1. Make sure your phone and computer are on the **same WiFi network**
2. Find your computer's local IP address:
   - Windows: `ipconfig` → look for IPv4 Address
   - Mac/Linux: `ifconfig` or `ip addr`
3. Access the app from your phone: `http://YOUR_IP:3000`
4. Install as described above

### For Production:
1. Deploy frontend to Netlify/Vercel/etc.
2. Deploy backend to Render/Railway/etc.
3. Update `REACT_APP_API_URL` to your production backend URL
4. Rebuild and redeploy
5. Access from your phone and install

## Features When Installed

✅ **Standalone app** (no browser UI)  
✅ **Home screen icon**  
✅ **Offline support** (cached data)  
✅ **Fast loading** (service worker caching)  
✅ **Push notifications** (can be added later)  
✅ **Full screen experience**

Enjoy your Travel App! 🎒✈️

