# EduCon — Education Consultancy Website

EduCon is a modern, responsive **education consultancy website** built with **Next.js 15 (App Router)**, **Tailwind CSS v4**, and **Radix UI**. Currently, the site is a **static website** showcasing consultancy services, study destinations, and features. In the future, EduCon will be integrated with a backend and database to support dynamic consultation bookings and content management.

---

## 🛠️ Tech Stack

**Framework & Core**

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)

**Styling & UI**

- [Tailwind CSS v4](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/) (Dialog, Select, Popover, Label)
- [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)

**Forms & State**

- [React Hook Form](https://react-hook-form.com/)
- [date-fns](https://date-fns.org/) — date utilities

**Animations & Effects**

- [GSAP](https://greensock.com/gsap/) + [@gsap/react](https://www.npmjs.com/package/@gsap/react)
- [Lottie](https://lottiefiles.com/) via `@lottiefiles/dotlottie-react`
- [tw-animate-css](https://www.npmjs.com/package/tw-animate-css)

**Utilities**

- `class-variance-authority`, `clsx`, `tailwind-merge` — class management utilities

**Developer Experience**

- ESLint + Prettier (with Tailwind plugin)
- PostCSS with TailwindCSS plugin

---

## 📂 Project Structure

```
educon/
├── public/              # Static assets (flags, icons, images, animations)
├── src/
│   ├── app/             # Next.js pages, layout, and global styles
│   ├── components/      # UI and feature components
│   ├── data/            # Static content (destinations, features)
│   └── lib/             # Utility functions
├── package.json         # Dependencies & scripts
├── eslint.config.mjs    # Linting rules
├── prettier.config.js   # Code formatting
├── tailwind.config.js   # Tailwind configuration
└── README.md            # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

```bash
git clone git@github.com:rahilbinmushfiq/educon.git
cd educon
npm install
```

### Development

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Run production build
npm run lint      # Run ESLint checks
```

---

## ✨ Features

- Homepage with Lottie-powered hero section
- Feature highlights (consultancy services)
- Study abroad destinations showcase
- Consultation modal for booking requests
- Responsive mobile-first design
- Accessible UI built with Radix primitives

---

## 📌 Roadmap / Future Plans

- Backend integration for consultation bookings
- Authentication for applicants and admins

---

## 🤝 Contributing

This repository is **private and proprietary**. Contributions are managed internally by the YouthLink Tech. team. External contributions are not accepted.

---

## 📜 License

This project is **proprietary software**. All rights reserved by **EduCon**. Unauthorized use, distribution, or modification of this code is strictly prohibited.

---

**Developed with ❤️ by YouthLink Tech. team for EduCon.**
