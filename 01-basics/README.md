# React Basics

## What is React?
React is a JavaScript library used to build user interfaces, especially interactive and component-based web applications.

## Why React?
- Builds reusable UI components
- Makes UI development easier to manage
- Updates the UI efficiently when data changes
- Uses a component-based architecture

## What is a Component?
A component is a reusable piece of UI in React.

Examples:
- Navbar
- Button
- Card
- Footer

## What is JSX?
JSX stands for JavaScript XML. It allows us to write HTML-like syntax inside JavaScript.

Example:

const element = <h1>Hello World</h1>;

JSX is converted into JavaScript by React's build tools.

## App.jsx
`App.jsx` contains the main `App` component of our application.

Example:

function App() {
  return <h1>Hello World</h1>;
}

## main.jsx
`main.jsx` is the entry point of the React application.

It renders the `App` component into the HTML element with the id `root`.

Flow:

main.jsx → App.jsx → UI in browser

## What I Practiced
- Created a React project using Vite
- Created my first React component
- Used JSX
- Displayed text and lists using JSX

## Key Takeaways
- React is a JavaScript library for building UIs.
- React applications are built using components.
- JSX allows HTML-like syntax inside JavaScript.
- `App.jsx` contains the main UI component.
- `main.jsx` starts the React application.


## Day 2 — JSX and Components

### JSX
JSX allows us to write HTML-like syntax inside JavaScript.

Example:

function App() {
  return <h1>Hello React</h1>;
}

### JSX Rules
- JSX must return a single parent element.
- Use `className` instead of `class`.
- JavaScript expressions can be written inside `{}`.
- All tags must be properly closed.

### Components
Components are reusable pieces of UI.

A React component is usually a JavaScript function that returns JSX.

Example:

function Welcome() {
  return <h1>Welcome to React</h1>;
}

### Creating Components
Components should start with a capital letter.

Example:

function Header() {
  return <h1>My Website</h1>;
}

function Footer() {
  return <p>Copyright 2026</p>;
}

### Using Components
A component can be used like an HTML element:

<Header />
<Footer />

### Key Takeaways
- JSX makes it easier to write UI inside JavaScript.
- Components help break a UI into reusable pieces.
- Component names should start with a capital letter.
- Components can be created as JavaScript functions.