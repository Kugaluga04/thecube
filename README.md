<div align="center">

# 🟦 The CUBE

### A browser platformer game made with JavaScript and Phaser 3

*Guide the cube past spikes, breaking platforms, a swinging axe and aiming turrets to reach the golden trophy.*

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Phaser](https://img.shields.io/badge/Phaser-3.54-8A2BE2)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-4-7952B3?logo=bootstrap&logoColor=white)
![Team](https://img.shields.io/badge/team-DRGN%20Studios-blueviolet)
![Course](https://img.shields.io/badge/CCW-2021-blue)

**[▶ Play The CUBE](https://YOUR-SITE/projects/ccw/thecube/)** · [How to play](#-how-to-play) · [Run it yourself](#-run-it-on-your-computer) · [Host it](#-put-it-on-a-web-host) · [Team](#-team-and-credits)

</div>

---

## 📖 Table of contents

1. [About the project](#-about-the-project)
2. [How to play](#-how-to-play)
3. [Features](#-features)
4. [How the game is put together](#-how-the-game-is-put-together)
5. [Screenshots](#-screenshots)
6. [Tech Stack](#-tech-stack)
7. [Run it on your computer](#-run-it-on-your-computer)
8. [Put it on a web host](#-put-it-on-a-web-host)
9. [What's in the project](#-whats-in-the-project)
10. [What we learned](#-what-we-learned)
11. [Known limits and next steps](#-known-limits-and-next-steps)
12. [Troubleshooting](#-troubleshooting)
13. [Team and credits](#-team-and-credits)

---

## 🎯 About the project

**The CUBE** is a website with a small 2D platformer game, built in April 2021 by **DRGN Studios**, a team of three, for **CCW (Computer Coding Workshop) 2021**. It is where we put into practice everything we learned on the course: page layout and styling, JavaScript, and working as a team.

The website has a home page with the game's trailer and background music, pages about the team and what we learned, and the game itself, written in **JavaScript** with the **Phaser 3** game framework.

> In 2026 the project was revived: the trailer was moved from an outdated 2017 video plugin to YouTube's official embed, a missing game image was restored, and the site was put back online.

---

## 🎮 How to play

**Goal:** reach the end of the map and collect the **golden trophy**. Try not to die.

| Key | Action |
|:---:|---|
| ⬅ / ➡ | Move left and right |
| ⬆ | Jump |
| ⬇ | Roll |

**Watch out for:**
* **Spikes** on the floor
* **Floating obstacles** you have to dodge
* **Turrets** that spot you, aim, wait a moment, then fire
* **Breaking platforms** that crumble when you stand on them and repair a few seconds later
* A **swinging axe**

Best played on a laptop or desktop with a keyboard.

---

## ✨ Features

| | |
|---|---|
| 🎬 **Trailer** | Silent looping trailer behind the title, and a pop-up trailer with sound |
| 🎵 **Background music** | Play, mute and unmute buttons on the home page |
| 🗺️ **Level select** | Tutorial plus Levels 1 to 3 |
| 💀 **Death screen** | Retry, next level, or back to the menu |
| 🏆 **Win screen** | Collect the trophy to finish a level |
| 🧭 **Team pages** | Learn, Contacts and About tabs on the home page |

---

## 🔧 How the game is put together

The game is one page, `test.html`. Phaser splits it into **scenes**, and the player moves between them like this:

```mermaid
flowchart LR
    M[🏠 Main menu] --> L[🗺️ Level select]
    L --> T[Tutorial]
    L --> L1[Level 1]
    L --> L2[Level 2]
    L --> L3[Level 3]
    T & L1 & L2 & L3 -->|touched a hazard| D[💀 Death screen]
    T & L1 & L2 & L3 -->|reached the trophy| W[🏆 Win screen]
    D -->|retry| L
    D -->|menu| M
    W -->|next level| L
    W -->|menu| M
```

Each scene has three parts, which is how Phaser works:

| Part | What it does in The CUBE |
|---|---|
| `preload()` | Loads the images from the `testob/` folder |
| `create()` | Builds the level: floor, platforms, spikes, turrets, the axe, the trophy and the player |
| `update()` | Runs about 60 times a second: reads the arrow keys, moves the cube, checks for collisions |

---

## 📸 Screenshots

<!--
  ADD YOUR SCREENSHOTS HERE
  1. Make a folder called docs/screenshots and save your images in it (for example menu.png and level1.png).
  2. Delete the line that says "Screenshots coming soon", then add a table like this one (one image per cell):

  | Main menu | Level 1 |
  |:---:|:---:|
  | ![Menu](docs/assets/screenshots/menu.png) | ![Level 1](docs/assets/screenshots/level1.png) |
-->

| Home Page | Trailer Pop-up |
|:---:|:---:|
| ![Home](assets/screenshots/thecube_img_1.jpg) | ![Trailer](assets/screenshots/thecube_img_2.jpg) |

| Learn More Tab | Contacts Tab |
|:---:|:---:|
| ![Learn More](assets/screenshots/thecube_img_3.jpg) | ![Contacts](assets/screenshots/thecube_img_4.jpg) |

| About Us Tab | Game Page |
|:---:|:---:|
| ![About Us](assets/screenshots/thecube_img_5.jpg) | ![The Cube](assets/screenshots/thecube_img_6.jpg) |

| Death Screen | You Died Screen |
|:---:|:---:|
| ![Death](assets/screenshots/thecube_img_7.jpg) | ![You Died](assets/screenshots/thecube_img_8.jpg) |

| Spikes | Turret |
|:---:|:---:|
| ![Spikes](assets/screenshots/game2spikes.png) | ![Turret](assets/screenshots/game3turrent.png) |

---

## 🧱 Tech Stack

| Part | Technology |
|---|---|
| Game | **JavaScript** with **Phaser 3.54** (loaded from the jsDelivr CDN) and Arcade physics |
| Website | **HTML5**, **CSS3**, **Bootstrap 4** (layout made with Mobirise) |
| Trailer | YouTube embed (`assets/theme/js/trailer.js`) |
| Art | PNG images, with Photoshop (`.psd`) source files |
| Teamwork | **Git** and **GitHub** (feature branch and merges) |

No server code, database or build step is needed. It is all files you can open through any web server.

---

## 🚀 Run it on your computer

The pages must be opened from a web address, **not** by double-clicking `index.html`. If you double-click, YouTube refuses to play the trailer ("Error 153").

**Option A: XAMPP (Windows)**
1. Install XAMPP and start **Apache**.
2. Put this folder in `C:\xampp\htdocs\` and name it `thecube`.
3. Open `http://localhost/thecube/` (home page) or `http://localhost/thecube/test.html` (the game).

**Option B: Python (any computer)**
1. Open a terminal in this folder.
2. Run `python -m http.server 8000`.
3. Open `http://localhost:8000/`.

You need an internet connection, because Phaser and the trailer load from the internet.

---

## 🌍 Put it on a web host

Any host that serves static files works (for example InfinityFree or GitHub Pages).

1. Upload `index.html`, `test.html`, the whole `assets/` folder and the `testob/` folder. Keep the same folder structure.
2. You do **not** need to upload `.git`, `README.md` or the `.psd` files in `testob/`.
3. Open your site, press **F12**, and check the **Console** shows no red errors.

File names must match exactly, including capital letters. Web hosts run on Linux, where `Arrow.png` and `arrow.png` are different files.

---

## 📁 What's in the project

```text
the_cube/
├── index.html             Home page: trailer, music buttons, Learn / Contacts / About tabs
├── test.html              The game (Phaser 3 scenes, all game code)
├── testob/                Game images (player, platforms, spikes, turret, axe, buttons, screens)
└── assets/
    ├── theme/js/
    │   ├── trailer.js       YouTube trailer: background video and pop-up
    │   ├── bgMusic.js       Music play / mute / unmute buttons
    │   ├── autoStart.js     Starts the music quietly when the page loads
    │   ├── section.js       Shows and hides the page sections
    │   ├── navigation.js    The Learn / Contacts / About tabs
    │   └── script.js        Mobirise template script (menus and effects)
    ├── theme/css/
    │   ├── trailer.css      Styles for the trailer
    │   └── style.css        Template styles
    ├── mobirise/css/      Page-specific styles from Mobirise
    ├── media/             Background music (homocide_toss.mp3)
    ├── images/            Logo, team photos, music button icons
    └── bootstrap/, web/, dropdown/, smoothscroll/, touchswipe/   Template libraries
```

To change the trailer, edit **one place**: `data-video-id` on `<section id="gameplay">` in `index.html`.

---

## 📚 What we learned

1. **Styling:** positioning, colour, margin, padding, animation, viewports and media queries.
2. **Page structure:** showing text on a website and using containers to keep it neat.
3. **JavaScript:** variables, functions, loops, arrays and maths, and how JavaScript drives a game.
4. **Game development:** scenes, physics, collisions, keyboard input and timed events with Phaser 3.
5. **Presenting:** showing our work to the public.
6. **Teamwork:** splitting roles, sharing one GitHub repository and merging our work.

---

## 🧭 Known limits and next steps

* **Fixed game size:** the game window is 1280 x 720, so it is cut off on small screens. Next step: Phaser's Scale Manager.
* **No online leaderboard yet:** the menu has a leaderboard button, but times are not saved anywhere. Next step: a small PHP and MySQL back end.
* **Keyboard only:** no touch controls for phones.

### Ideas
- [ ] Resize the game to fit any screen
- [ ] Save best times to an online leaderboard
- [ ] Touch controls for phones
- [ ] Sound effects for jumping and dying
- [ ] More levels

---

## 🩺 Troubleshooting

| Problem | Fix |
|---|---|
| Trailer shows "Error 153" or stays blank | You opened the file by double-clicking. Use a web server ([Run it on your computer](#-run-it-on-your-computer)) |
| Trailer says "Video unavailable" | The YouTube video is private or deleted. Change `data-video-id` in `index.html` |
| Game page is blank | Phaser did not load. Check your internet connection |
| A green box with a slash appears in the game | An image is missing. Press F12 and look in the Console for the file name that returned 404 |
| Part of the game is cut off | The window is a fixed 1280 x 720. Make the browser bigger or zoom out (Ctrl and minus) |
| Changes do not show online | Press Ctrl + F5 to clear the cache |

---

## 👥 Team and credits

**DRGN Studios**, trained by CCW (Computer Coding Workshop) 2021:

| Name | Role |
|---|---|
| Aaron Hazzard | Game Art Designer - Team Leader |
| Mallet Marie | Game Developer |
| **Romaine Etienne** ([@Kugaluga04](https://github.com/Kugaluga04)) | Web Developer and Trailer Editor |

* Built with [Phaser 3](https://phaser.io), [Bootstrap 4](https://getbootstrap.com) and [Mobirise](https://mobirise.com).
* Music: `homocide_toss.mp3`. **Jorden | Farhaan Muhammad** ([@Jordenworldwide](https://github.com/Jordenworldwide))

**Suggestions?** Feel free to open an issue or reach out. We would love ideas to improve the game.

<div align="center">

⭐ If you enjoyed the game, consider giving the repo a star.

</div>
