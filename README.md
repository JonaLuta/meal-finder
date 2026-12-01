# Meal Finder – ISTE-252 Assignment 2 (Fetch and Search)

A two-screen React Native + Expo app that searches recipes from [TheMealDB](https://www.themealdb.com/api.php).

## Features
- **List screen** – searches `search.php?s=<term>` as you type (debounced), shows results in a `FlatList` with thumbnail, category and cuisine.
  - Loading state, **empty state** ("No recipes found") and **error state** with a *Try again* button.
- **Search input** – at the top of the list; search keyboard (`web-search` on iOS, `returnKeyType="search"`), no autocorrect/auto-capitalise.
- **Detail screen** – opened via stack navigation with params (`{ id, name }`); fetches `lookup.php?i=<id>` and shows photo, category, area, tags, ingredients with measures, instructions and a YouTube link.

## Run it
```bash
npm install
npx expo install --fix   # aligns package versions with your installed Expo SDK
npx expo start
```
Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Structure
```
App.js                  stack navigator (List → Detail)
screens/ListScreen.js   search field + fetched list, empty/error states
screens/DetailScreen.js recipe details fetched by id
```
