<div align="center">
  <h1 align="center">Chirag Singh Portfolio</h1>

  <p align="center">
    A cybersecurity-focused portfolio built with Next.js to showcase projects, skills, and security interests.<br/>
    <strong>Cybersecurity Enthusiast | Ethical Hacking | Security Research</strong>
  </p>

  <p align="center">
    <a href="https://github.com/initchirag"><img src="https://img.shields.io/badge/GitHub-initchirag-181717?style=for-the-badge&logo=github" alt="GitHub" /></a>
    <a href="https://www.linkedin.com/in/beingchiragsingh/"><img src="https://img.shields.io/badge/LinkedIn-beingchiragsingh-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn" /></a>
    <a href="mailto:grepchiragsingh7@gmail.com"><img src="https://img.shields.io/badge/Email-grepchiragsingh7@gmail.com-D14836?style=for-the-badge&logo=gmail" alt="Email" /></a>
  </p>

  <p align="center">
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14.2.3-black?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" /></a>
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react&logoColor=white" alt="React" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://socket.io/"><img src="https://img.shields.io/badge/Socket.IO-Realtime-black?style=flat-square&logo=socketdotio&logoColor=white" alt="Socket.IO" /></a>
    <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" /></a>
  </p>
</div>

<br/>

## 📖 Table of Contents
- [✨ Key Features](#-key-features)
- [🏗️ Technology Stack](#️-technology-stack)
- [💻 Getting Started (Local Development)](#-getting-started-local-development)
  - [1. Socket.IO Chat Server (Backend)](#1-start-the-socketio-chat-server-backend)
  - [2. Next.js Portfolio (Frontend)](#2-start-the-portfolio-website-frontend)
- [🌍 Deployment](#-deployment-options)
- [📬 Contact & Links](#-contact--links)

---

## ✨ Key Features

This repository is more than just a typical landing page. It operates as a full-stack playground to showcase advanced web technologies.

* **🌐 Live Global Chat (`#general`):** A robust, 24/7 anonymous chat room natively integrated into the site's navigation bar. 
  * Powered by a separate `Express & Socket.IO` architecture.
  * Features a **24-hour Automatic Garbage Collector** (Cron) that clears messages daily to protect memory.
* **🖱️ Real-Time Multiplayer Cursors:** Inspired by Figma's multiplayer design. Sit back and watch other live visitors' mouse cursors float seamlessly across your screen via WebSockets.
* **📧 Serverless Email Integration:** A highly secure `Contact` form built using Next.js API Routes and the **Resend API**. Sends direct, formatted HTML messages right to my official inbox.
* **🎮 3D WebGL Backgrounds:** Injected with `@splinetool/react-spline`. Engineered with deep GSAP and Tailwind CSS optimizations to ensure mobile devices maintain a strict, tear-free **60 FPS** scrolling experience.
* **🚀 Elite Portfolio Showcase:** Dedicated sections detailing real-world architectural builds, including a _MERN Stack App_, _WebRTC Video Suite_, and _Laravel Patient Management Tools_.

---

## 🏗️ Technology Stack

### End-to-End Environment
| Category | Technologies |
| --- | --- |
| **Frontend Framework** | `Next.js 14 (App Router)`, `React 18`, `TypeScript` |
| **Styling & UI** | `Tailwind CSS`, `Radix UI (shadcn)`, `SCSS` |
| **Animations** | `Framer Motion`, `GSAP`, `Canvas Confetti` |
| **3D Rendering** | `Spline` (`@splinetool/runtime`) |
| **Backend API** | `Node.js`, `Express.js`, `Resend SDK` |
| **Realtime Engine** | `Socket.IO` (Client & Server) |

---

## 💻 Getting Started (Local Development)

Because this portfolio utilizes an independent backend for real-time WebSocket capabilities, you need to instantiate two separate terminal processes.

### 1. Start the Socket.IO Chat Server (Backend)
Open your first terminal window, navigate into the chat-server directory, and start the node service:
```bash
cd chat-server
npm install
npm start
```
> **Note:** The Express server will actively listen on `http://localhost:8080`.

### 2. Start the Portfolio Website (Frontend)
Open a **second** terminal window in the repository's root directory:
```bash
npm install
```

Create a fresh `.env` file at the root to bind the frontend to your local Chat API and Resend:
```env
RESEND_API_KEY=your_resend_api_token
NEXT_PUBLIC_WS_URL=http://localhost:8080
```

Boot up the development environment:
```bash
npm run dev
```
> **Success:** Visit `http://localhost:3000` to dive into the 3D experience.

---

## 🌍 Deployment Options

If you wish to fork and deploy this architecture yourself, follow the split-deploy strategy:

1. **Frontend (Vercel):** Create a new Vercel project targeting the root (`/`) directory. This handles the Next.js static and serverless deployments flawlessly.
2. **Backend (Render):** Create a new Render Web Service. Target the `chat-server` folder as your Root Directory. Let Render act as the persistent 24/7 host for your WebSockets.
3. Finally, place your production Render URL (e.g., `https://chat-service.onrender.com`) into your Vercel project's Environment Variables as `NEXT_PUBLIC_WS_URL`.

---

## 📬 Contact & Links

Connect with me for cybersecurity, ethical hacking, research, or project collaborations.

- **Name:** Chirag Singh
- **GitHub:** [@initchirag](https://github.com/initchirag)
- **LinkedIn:** [Chirag Singh](https://www.linkedin.com/in/beingchiragsingh/)
- **Email:** [grepchiragsingh7@gmail.com](mailto:grepchiragsingh7@gmail.com)

<br/>
<div align="center">
  <i>Built and maintained by Chirag Singh.</i>
</div>
