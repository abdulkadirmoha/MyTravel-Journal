# MyTravel Journal

This project is a recreation of the **MyTravel Journal** React app from the [Scrimba Frontend Developer Career Path](https://scrimba.com/).
I rebuilt it **independently to practice my React skills, focusing on **component reusability** and **props**.

## 📌 Overview

The app displays a list of travel destinations in a card-like format, showing an image, location, Google Maps link, travel dates, and a short description.

The data is stored in a separate file and rendered dynamically by mapping it into reusable components.

## 🎯 What I Practiced

* Creating **reusable components** (`Entry`, `Header`)
* Passing and using **props**
* Mapping over an **array of data** from `data.jsx` to generate UI
* Organizing React files into **logical folders**
* Using **Vite** for fast development and build

## 🛠️ Tech Stack

* **React** (with Vite)
* **JavaScript (ES6)**
* **CSS** for styling

## 📂 Project Structure

```
mytravel/
│
├── components/
│   ├── Entry.jsx        # Reusable card component for each destination
│   └── Header.jsx       # App title bar
│
├── images/              # Destination images
├── node_modules/
│
├── App.jsx              # Main app component
├── data.jsx             # Array of travel destination objects
├── index.jsx            # ReactDOM render entry point
├── index.html           # Base HTML file
├── style.css            # Global styles
├── vite.config.js       # Vite config
├── package.json
├── package-lock.json
├── eslint.config.js
└── README.md
```

## 🚀 How It Works

1. `data.jsx` contains travel destination objects (title, location, dates, image, description, Google Maps link).
2. `App.jsx` maps over this data and renders an `Entry` component for each item.
3. `Entry.jsx` receives props and displays the destination details.
4. `Header.jsx` renders the top bar with the app title.

## 📸 Screenshot

![MyTravel Journal Screenshot](./mytravel/images/screenshot.png)


## 💡 Lessons Learned

This project gave me hands-on practice with:

* **Thinking in components**
* **Separating data from UI**
* **Rendering lists with `.map()`**
* Keeping React projects clean and organized


