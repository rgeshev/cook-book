# Cook Book

SoftUni React Native exam project. A mobile cookbook for browsing, saving, and editing recipes.

**APK:** https://expo.dev/artifacts/eas/gFCKUHTrcBxi7Os2hobZSS4d_y-c_FUrZ_xjN-Q8DL8.apk

Public repository: https://github.com/rgeshev/cook-book

## How to run

Requirements: Node.js and the Expo Go app on a phone (same Wi-Fi as this computer).

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go. Do not use `npm run android` on a machine without the Android SDK.

Demo account:

- Email: `chef@cookbook.app`
- Password: `cookbook123`

Recipes come from a public mock REST API. No extra server has to be started.

---

# Functional Guide

## 1. Project Overview

**Application name:** Cook Book

**Application category / topic:** Food / Recipes

**Main purpose:** Cook Book is a personal recipe catalog. A signed-in user can browse recipes, filter them by cuisine, open a recipe, mark favorites, and add, edit, or delete recipes. New accounts are created in the app, and the session stays on the device after the app is closed.

## 2. User Access & Permissions

### Guest (not authenticated)

An unauthenticated user can open only the authentication screens:

- **Login** — sign in with email and password.
- **Register** — create an account with name, email, and password.

Recipe lists, details, favorites, profile, and create/edit/delete are not available. Opening a protected route redirects to Login.

### Authenticated user

**Main sections / tabs**

- **Recipes** — full recipe list, cuisine filter, and view / edit / delete modes. The header plus button opens the add-recipe form.
- **Favorites** — recipes marked as favorite.
- **Profile** — signed-in name and email, log out, and a list of chefs.

**Details screens**

- Recipe details, opened with the recipe id.
- Chef profile, opened with the chef name.
- Add recipe and edit recipe.

**Create / Edit / Delete**

- Create a recipe from the plus button on the Recipes tab.
- Edit from Edit mode on the list, or from the pencil on the details screen.
- Delete from Delete mode on the Recipes list. The recipe is removed from the list after the server confirms the delete.
- Favorite is toggled from the recipe card and saved with a partial update.

## 3. Authentication & Session Handling

Authentication is simulated on the device. Accounts and the session are stored with `expo-secure-store`. The recipe API is separate and does not issue the login token.

### Authentication flow

1. **App start.** The splash screen stays up until icon fonts have loaded and the saved session has been read.
2. **Auth check.** The app reads the session from secure storage. A valid session has a token and a user id and email. If that value is missing or invalid, the user is treated as logged out.
3. **Successful login or registration.** Login matches email and password against saved accounts. Registration checks the name, email, and password, rejects a duplicate email, stores the new account, then creates a session. Either success writes a new token and the public user (id, name, email) and opens the Recipes tab.
4. **Logout.** Profile → Log out deletes the session. The app returns to Login.

### Session persistence

The session is a JSON value under the key `cookbook.session` in **expo-secure-store** (not AsyncStorage). Accounts live under `cookbook.users` in the same store.

On the next launch, that session is read before the splash screen hides. A stored token logs the user in automatically and opens the main app. There is no login screen in that case.

## 4. Navigation Structure

The app uses Expo Router.

### Root navigation logic

The root stack has two protected groups:

- Logged in (`token` present) → `(app)`. A logged-out visit is redirected to `/login`.
- Logged out → `(auth)`. A logged-in visit is redirected to `/`.

### Main navigation

After login, the main app is a **tab navigator** with three tabs: Recipes, Favorites, and Profile.

### Nested navigation

The signed-in area is a **stack** with the tabs as the anchor. Pushed on that stack:

- a **recipe stack** (add recipe, recipe details, edit recipe)
- a **chef** screen (`users/[userId]`)

Dynamic screens that read route params:

- `/recipe/[id]` — recipe id
- `/recipe/edit/[id]` — recipe id
- `/users/[userId]` — chef name

### List → details flow

The Recipes and Favorites lists render recipe cards. In view mode, tapping a card pushes `/recipe/[id]` and passes that recipe’s `id`. The details screen loads the recipe with `getRecipeById(id)`. It does not keep a selected recipe in the root component.

## 5. Data Source & Backend

**Backend type:** simulated backend (hosted mock REST API).

Base URL: `https://tools.cosmovexapps.com/mock/JzZuTJiF63t6`  
Override with `EXPO_PUBLIC_API_URL` if needed.

### Data operations (CRUD)

**Read (GET).** On startup, and when the user pulls to refresh, the app requests `GET /recipes`. The list is shown on Recipes and Favorites. `GET /recipes/:id` exists for a single recipe. While the first load is in progress, the screen shows a spinner. A failed load shows the error and a Try again button.

**Create (POST).** The plus button on Recipes opens the add form. A valid form sends `POST /recipes`. The new recipe is inserted at the top of the list and the user is returned to the list.

**Update (PUT and PATCH).** Edit sends `PUT /recipes/:id` with the full recipe. The matching card is replaced with the server response. Marking a favorite sends `PATCH /recipes/:id` with `{ favorite }`. The heart updates immediately, then the card is replaced with the server response. If the patch fails, the previous favorite value is restored.

**Delete (DELETE).** Delete mode on the Recipes list sends `DELETE /recipes/:id` and removes that recipe from the list. A failure shows an alert and leaves the recipe in place.

## 6. Forms & Validation

### Forms used

- **Login** — email, password.
- **Register** — name, email, password.
- **Add recipe** and **Edit recipe** — the same form.

The recipe form is not text-only. It includes:

- a **picker** for meal type (Breakfast, Lunch, Dinner, Snack, Dessert)
- a **slider** for servings (1–12)
- a **switch** for vegetarian
- camera and photo-library buttons for the picture

Login, register, and the recipe form use `KeyboardAvoidingView` and a `ScrollView`. The recipe form also uses a safe-area view.

### Validation rules

Recipe form:

- **Title:** required, and at least 3 characters.
- **Chef:** required.
- **Cuisine:** required.
- **Meal type:** required. One of the five picker values.
- **Prep time (minutes):** required, and a whole number of at least 1.
- **Calories:** optional. When filled in, it must be a whole number.

Register:

- **Name:** required.
- **Email:** required, and must contain a valid email shape. A second rule rejects an email that is already registered.
- **Password:** required, and at least 6 characters.

Login shows “Email and password are required.” or “Invalid email or password.” Field errors on the recipe form are shown under the field. A failed save shows the server message above the button.

## 7. Native Device Features

**Camera / Image Picker** (`expo-image-picker`).

On the add and edit recipe screens, the user can take a photo or choose one from the photo library. The app asks for camera or photo permission first. If permission is denied, it explains that access has to be enabled in device settings. A small photo is stored with the recipe. A larger photo stays as a local file URI. An existing remote image URL can still be typed in.

## 8. Typical User Flow

1. Open the app. The splash screen waits for fonts and the saved session. With no session, Login is shown.
2. Sign in with `chef@cookbook.app` / `cookbook123`, or create an account. The Recipes tab opens and loads recipes from the API.
3. Filter by a cuisine tag, pull to refresh, and tap a card to open details. The screen title becomes the recipe title.
4. Tap the pencil to edit, or go back, switch the list to Delete mode, and tap a card to remove it. Open Profile and tap Log out to return to Login. Closing and reopening the app while signed in restores the session.

## 9. Error & Edge Case Handling

**Authentication errors.** Login and register keep the user on the form and show the message: missing fields, invalid email, short password, duplicate email, or wrong password. The button shows a loading state and ignores a second tap while the request is running.

**Network or data errors.** If the recipe list cannot be loaded, the screen shows “Could not load recipes”, the error text, and Try again. If recipes are already on screen and a later refresh fails, a banner with Retry is shown and the current list stays. Create and edit show the save error on the form. Delete shows an alert. A failed favorite toggle puts the previous value back.

**Empty or missing data.** An empty recipe list says “No recipes found.” Favorites with nothing saved says “No favorite recipes yet.” A details link whose id is gone says “Recipe not found” and offers Back to recipes. A chef with no matching recipes says “No recipes found for this chef.” A recipe with no image URL is shown with a fallback image.
