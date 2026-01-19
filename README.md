# React Storybook Component Library

Small React + TypeScript component system built with Storybook. Includes a smart Input, Toast notifications, and a nested Sidebar Menu with animation.

## ✅ Requirements Covered

- React + Vite + TypeScript
- Storybook with component stories
- No external UI libraries
- Input, Toast, Sidebar Menu components
- Multiple Storybook variants for each component

## 🧰 Setup

```bash
npm install
npm run storybook
```

For the Vite preview app:

```bash
npm run dev
```

## 🧩 Components

### Input

- Supports `text`, `number`, `password`
- Password visibility toggle
- Clearable input

Stories in: `src/components/Input/Input.stories.tsx`

### Toast

- Bottom-right position
- Auto-dismiss after `duration`
- Optional close button
- Fade/slide transition

Stories in: `src/components/Toast/Toast.stories.tsx`

### Sidebar Menu

- Slides in from the right
- Nested submenus with expand/collapse
- Closes on backdrop click

Stories in: `src/components/SidebarMenu/SidebarMenu.stories.tsx`

## 📸 Screenshots

Add screenshots in `screenshots/` and replace these placeholders.

### Input

![Input - text](./screenshots/input-text.png)
![Input - password](./screenshots/input-password.png)

### Toast

![Toast - success](./screenshots/toast-success.png)
![Toast - error](./screenshots/toast-error.png)

### Sidebar Menu

![Sidebar - open](./screenshots/sidebar-open.png)
![Sidebar - nested](./screenshots/sidebar-nested.png)

### Storybook UI

![Storybook overview](./screenshots/storybook-overview.png)

## 📁 Project Structure

```
src/
├── components/
│   ├── Input/
│   ├── Toast/
│   └── SidebarMenu/
├── stories/
└── index.ts
```

## 📦 Build

```bash
npm run build
npm run build-storybook
```
