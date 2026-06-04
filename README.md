![StudyCircle Preview](./social-preview.jpeg)

# 🌍 Grand V1 – Virtual World Platform

A full-stack web application built with Next.js and Three.js that lets users explore a dynamic 3D virtual world where cities, buildings, and products are created and managed entirely from the backend.

> ⚠️ **Early Release:** This is a working v1 model. The architecture is intentionally simple — major updates and optimizations are planned.

🔗 **Live Demo:** [grand-mall.vercel.app](https://grand-mall.vercel.app/city/69bf83ef964c3a4e8fcadd1e)

---

## ✨ Features

- 🌆 Dynamic city generation from backend data
- 🏢 Interactive 3D buildings rendered with Three.js
- 🛍️ Products & items inside buildings
- ⚙️ Admin panel to manage world content
- 🎮 Real-time 3D exploration in the browser
- 🔄 Fully data-driven rendering — no hardcoded world
- 🧩 Scalable and modular architecture

---

## 🧠 Concept

Grand V1 follows a **data-driven + 3D rendering** approach:

| Layer | Responsibility |
|-------|---------------|
| Backend | Defines cities, buildings, and products |
| Next.js | Handles structure, routing & data fetching |
| Three.js | Renders the 3D virtual environment dynamically |

Everything in the world is generated from backend data — nothing is hardcoded.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js, React, Three.js |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Deployment | Vercel |

---

## 📂 Project Structure

```
/app
  /components
    /three       # 3D scenes, camera, models
    /ui          # UI components
  /admin         # Admin panel
  /cities
  /buildings
  /products
/lib             # Helpers & config
/services        # API calls
/server          # Backend (if separate)
```

---

## ⚙️ How It Works

1. Admin creates cities, buildings, and products via the admin panel
2. Data is stored in MongoDB
3. Next.js fetches world data via API
4. Three.js renders the environment dynamically in 3D
5. Users explore the virtual world in their browser

---

## 🔮 Planned Updates

- [ ] User authentication & role system
- [ ] 3D avatars for users
- [ ] Real-time multiplayer interaction
- [ ] Map / minimap navigation
- [ ] Voice & chat inside virtual spaces
- [ ] AI-powered interactions
- [ ] Performance optimization & code refactor
- [ ] Mobile support

---

## 🎯 Vision

Building a web-based virtual world where environments are dynamically created and explored — bringing the concept of a metaverse to modern full-stack applications.

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request.

---

## ⭐ Support

If you find this project interesting, give it a ⭐ on GitHub — it helps a lot!

---

> 🚧 Grand V1 is an evolving project. The current version is a functional proof of concept — bigger things are coming.
