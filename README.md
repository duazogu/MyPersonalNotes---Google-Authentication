# MyPersonalNotes

A simple mobile/web note-taking app built with **React Native (Expo)** and **Firebase**.  
**Një aplikacion i thjeshtë për marrje shënimesh, punon në web dhe mobile, i ndërtuar me React Native (Expo) dhe Firebase.**

---

## Features / Karakteristikat

- **Email/Password Authentication** via Firebase  
  **Autentikimi me Email/Password përmes Firebase**
- **Google Authentication** via `signInWithPopup` (for web)  
  **Autentikimi me Google përmes `signInWithPopup` (për web)**
- Create, view, and manage personal notes  
  **Krijo, shiko dhe menaxho shënimet personale**
- Responsive UI for mobile and web  
  **UI e përshtatshme për mobile dhe web**
- Smooth navigation using **Expo Router**  
  **Navigim i qetë me Expo Router**

---

## Google Authentication / Autentikimi me Google

- Users can **sign up or log in** with their Google account  
  **Përdoruesit mund të regjistrohen ose të identifikohen me llogarinë Google**
- Uses Firebase Google Auth with `signInWithPopup`  
  **Përdor Firebase Google Auth me `signInWithPopup`**
- On first login with Google, Firebase automatically creates a user account  
  **Në login-in e parë me Google, Firebase krijon automatikisht llogarinë e përdoruesit**
- Subsequent logins with the same Google account will authenticate the user directly  
  **Login-et e mëvonshme me të njëjtën llogari Google autentikojnë përdoruesin direkt**
- Works on **web** deployment. Mobile Expo apps require additional setup (Google OAuth client IDs)  
  **Funksionon për web. Për aplikacionet mobile me Expo kërkohet setup shtesë (Google OAuth client IDs)**
