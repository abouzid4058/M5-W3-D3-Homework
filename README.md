# Shop 2 React — Lab Assignment Part 1 (Commit #3)

## Module 5 - Week 3 - Day 3 Lab: Checkout + Facebook OAuth

This builds on the Shop 2 React app by adding a full checkout flow with Facebook OAuth login.

---

## What Was Added (4 Tasks)

### Task 1 — Check Out Button
- Added a **Check Out** button at the bottom of the cart in `Cart.js`
- Clicking it navigates to the Sign In screen

### Task 2 — Facebook OAuth Login (Sign In Screen)
- New `SignIn.js` component with title **"Sign In"**
- Contains a standard email/password form (UI only) + **Facebook Login button**
- Uses `react-facebook-login` package

### Task 3 — Check Out Screen
- New `Checkout.js` component with title **"Check Out"**
- Shown after successful Facebook login
- Displays the user's FB profile picture, name, and a full order summary with total price
- Includes "Place Order" and "Continue Shopping" buttons

### Task 4 — Check Out Button Hidden When Cart is Empty
- If cart has 0 items, the cart area shows:
  `"You have 0 item(s) in your cart."` (the number is dynamic)
- A **Continue Shop** button appears instead of the Check Out button
- Check Out button is only rendered when `cartItems.length > 0`

---

## Screen Flow

```
Shop Screen
  └─> [Click Cart icon or scroll down to cart]
        └─> Cart has items? 
              YES → Check Out button → Sign In Screen
                      └─> FB Login → Check Out Screen
              NO  → "You have 0 items" message + Continue Shop button
```

---

## Setup

### Step 1 — Add your Facebook App ID

In `src/SignIn.js`, replace `YOUR_FACEBOOK_APP_ID` with your real Facebook App ID:

```jsx
<FacebookLogin
  appId="YOUR_ACTUAL_APP_ID"
  ...
/>
```

Also make sure your Facebook App has `http://localhost:3000` added as a valid website platform in Settings → Basic.

### Step 2 — Install & Run

```bash
npm install
npm start
```

---

## Files Changed / Added

| File | Status | What changed |
|------|--------|-------------|
| `App.js` | Modified | Added `screen`, `login`, `fbdata`, `fbpicture` state + navigation handlers |
| `navbar.js` | Modified | Replaced React Router with screen-based rendering; passes new props |
| `Cart.js` | Modified | Added Check Out button (conditional), empty cart message, total value |
| `SignIn.js` | **New** | Sign In screen with FB login button |
| `Checkout.js` | **New** | Check Out screen with order summary and user profile |
