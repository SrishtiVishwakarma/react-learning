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