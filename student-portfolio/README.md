# Student Portfolio — React SPA

## 🎯 Мета проєкту
Створити односторінковий React-застосунок, який демонструє роботу з:
- сучасною UI-бібліотекою
- глобальним state management
- роутингом
- темною / світлою темою
- рефакторингом Todo List

## 🛠️ Tech Stack

- React 18 + TypeScript
- Vite
- shadcn/ui + Tailwind CSS
- Redux Toolkit
- React Router v6
- Axios
---

## 🧩 Component (UI) Tree *

![Component Tree Diagram](src/assets/diagram.drawio.png)

```text
App
└─ Provider (Redux)
   └─ ThemeProvider (Context + localStorage)
      └─ RouterProvider
         └─ Layout
            ├─ Navbar
            │  ├─ Navigation Links
            │  └─ ThemeToggle
            └─ Outlet
               ├─ HomePage
               ├─ PersonalPage
               ├─ Lab1Page (local state)
               ├─ Lab2Page (props-based components)
               └─ TodoPage (container)
                  ├─ TodoForm (local input → addTodoAsync)
                  ├─ TodoFilter (Redux filterMode)
                  ├─ TodoList
                  │  └─ TodoItem (optimistic UI)
                  └─ TodoPagination (Redux page)
::contentReference[oaicite:0]{index=0}



---

## 🏗️ Архітектурні рішення *

### Загальна структура
src/
├─ app/ # store, hooks, router, layout
├─ components/ # shared UI + Navbar
├─ features/ # feature-based modules (todos)
├─ pages/ # route pages
├─ theme/ # ThemeContext


### State Management

Глобальний Redux Store:
- `src/app/store.ts`
- feature slice: `src/features/todos/todosSlice.ts`
- async logic: `todosThunks.ts`
- selectors: `selectors.ts`

- **Redux Toolkit**
- Глобальний стан:
  - todos
  - pagination
  - filters
- Локальний state:
  - input у TodoForm
  - useState у Lab1Page

### Асинхронність
- `createAsyncThunk`
- API через `axios`
- optimistic UI для TodoItem

---

## 🎨 Вибір UI-бібліотеки *

### shadcn/ui
Причини вибору:
- React + TypeScript template
- Tailwind CSS
- Повна кастомізація
- Немає залежності від Next.js

Використано:
- Button
- Input
- Card
- Tabs
- Checkbox

---

## 🌗 Теми (Dark / Light Mode) *

Реалізовано через **React Context API**:
- `ThemeProvider`
- збереження теми в `localStorage`
- додавання класу `dark` до `<html>`
- перемикач `ThemeToggle` у Navbar

---

## 🧪 Todo List (рефакторинг) *

Було:
- локальний `useState`
- стандартні HTML-теги

Стало:
- глобальний Redux Store
- shadcn/ui компоненти
- async API
- pagination, filters, search
- optimistic UI

---

## 🔄 Асинхронні запити

- Запити виконуються через `createAsyncThunk`
- API клієнт: `features/todos/api.ts`
- Тригери:
  - `fetchTodos` — тригериться при відкритті TodoPage (useEffect)
  - `addTodoAsync` — з TodoForm
  - `toggleTodoAsync` — з TodoItem
  - `deleteTodoAsync` — з TodoItem

  ## 📌 Примітки

- Проєкт реалізовано у стилі feature-based architecture
- Компоненти не знають про API напряму
- Бізнес-логіка ізольована в Redux
- UI максимально декларативний


## ⚠️ Проблеми та рішення *

### 1. Локальний vs глобальний state
**Рішення:** винесено Todo у Redux Toolkit

### 2. Асинхронні затримки
**Рішення:** optimistic UI + локальні редʼюсери

### 3. Теми без Next.js
**Рішення:** власний ThemeProvider (Context API)

### 4. Архітектурний хаос
**Рішення:** feature-based структура

---

## 🚀 Деплой
Готово до деплою на:
- Vercel
- Netlify
- AWS Amplify
