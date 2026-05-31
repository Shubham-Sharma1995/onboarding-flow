# Aura – Multi-Step Onboarding Flow (React + TS + Redux)

Welcome to **Aura**, a high-fidelity, client-side onboarding flow application built as a coding assignment. It features persistent state, dynamic input arrays, advanced custom inputs formatting, and a premium 3D fintech credit card visualizer.

---

## 🚀 Key Features

* **State Synchronization & Persistence:** Uses Redux Toolkit to capture and coordinate onboarding progress. A localStorage middleware subscription serializes state updates immediately to allow seamless page reloads or subsequent visit redirects.
* **Aesthetic Premium Dark & Light Themes:** Frosted glass glassmorphism layout with smooth transition states. Includes a dark/light mode toggle with theme memory.
* **3D Credit Card Visualizer:**
  * Displays digital card details (number, holder, expiry, CVV) in real time as the user types.
  * Formats card numbers into clean 4-digit blocks.
  * Automatically detects the card type (Visa, Mastercard, or generic payment card) using digit prefixes.
  * Rotates in 3D to show the signature strip and CVV block when the Security Code (CVV) field is focused.
* **Dynamic Song Preferences:** Integrates Formik `<FieldArray>` to allow adding, deleting, and editing favorite songs dynamically.
* **Robust Client-Side Validation:** Custom yup schemas validating proper names, valid emails, minimum/maximum age constraints, valid future credit card expiry dates (MM/YY format check), and 3-4 digit CVV requirements.

---

## 🛠️ Tech Stack

1. **Core:** React 18, TypeScript 5, Vite (HMR-enabled bundler)
2. **State Management:** Redux Toolkit, React-Redux
3. **Form Logic & Validation:** Formik, Yup
4. **Icons:** Lucide React
5. **Styling:** Vanilla CSS (Dark mode default with support for Light mode toggle)

---

## 📋 Credentials & Testing Info

To bypass or test the login page validation:
* **Username:** `user123`
* **Password:** `password123`

---

## ⚡ Setup & Run Instructions

Ensure you have [Node.js](https://nodejs.org) installed.

### 1. Install Dependencies
Navigate to the project root and run:
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build & Code Quality Checking
To build and check types, execute:
```bash
npm run build
```

---

## 📁 Repository Structure

```
├── index.html            # Main entry template & SEO tags
├── src/
│   ├── components/       # Reusable layout and graphic components
│   │   ├── CardVisualizer.tsx  # Digital credit card 3D mockup
│   │   ├── FormInput.tsx       # Unified Formik form input field
│   │   ├── Stepper.tsx         # Wizard step progress indicator
│   │   └── ThemeToggle.tsx     # Light/Dark mode toggler
│   ├── features/         # Redux state slices
│   │   ├── authSlice.ts        # Client auth credential handling
│   │   └── onboardingSlice.ts  # Steps progress, profile details, music & billing
│   ├── pages/            # View managers
│   │   ├── LoginPage.tsx       # User login entry
│   │   ├── OnboardingWizard.tsx# Shell managing step sub-views
│   │   │   ├── Step1Profile.tsx# Step 1: Profile picture conversion and inputs
│   │   │   ├── Step2Songs.tsx  # Step 2: Dynamic Formik song list
│   │   │   ├── Step3Payment.tsx# Step 3: Billing detail inputs & card mockup link
│   │   │   └── Step4Success.tsx# Step 4: Recap list and celebration page
│   │   └── HomePage.tsx        # Final welcome dashboard & reset utility
│   ├── store/            # Redux store and persistence config
│   │   ├── index.ts            # Hook mappings and subscriber
│   │   └── localStorage.ts     # JSON serialization helpers
│   ├── App.tsx           # State-driven router mapping
│   ├── index.css         # Styling, themes, logical variables, keyframes
│   └── main.tsx          # Root provider wrapping
```
