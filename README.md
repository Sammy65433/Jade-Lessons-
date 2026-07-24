```md
React Pages Notes

Purpose:
React Router lets a React single-page app behave like a multi-page app by rendering different components based on the URL.

Core Idea:
- React normally uses one `index.html`
- Different “pages” are really different components
- React Router checks the URL and decides which component to show

Install:
```bash
npm install react-router
```

Project Structure Example:
```bash
src/
  main.jsx
  App.jsx
  pages/
    Main.jsx
    Profile.jsx
```

1. Set up BrowserRouter in main.jsx

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

What this does:
- wraps the whole app
- gives all child components access to routing features

2. Create page components

Main page:
```jsx
export default function Main() {
  return <h1>Main Page</h1>;
}
```

Profile page:
```jsx
export default function Profile() {
  return <h1>Profile Page</h1>;
}
```

3. Create routes in App.jsx

```jsx
import { Routes, Route } from "react-router";
import Main from "./pages/Main";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}
```

Key Route Props:
- `path`
  - the URL path to match
- `element`
  - the component to render when the path matches

Examples:
- `/` renders `Main`
- `/profile` renders `Profile`

4. Add navigation with Link

```jsx
import { Routes, Route, Link } from "react-router";
import Main from "./pages/Main";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}
```

Link vs anchor tag:
- Anchor tag uses `href`
- React Router uses `to`
- `Link` avoids full page refresh
- `Link` updates the URL and swaps components smoothly

Examples:
```jsx
<Link to="/">Home</Link>
<Link to="/profile">Profile</Link>
```

How it works:
- click `Home` → URL becomes `/` → `Main` renders
- click `Profile` → URL becomes `/profile` → `Profile` renders
- refresh on `/profile` → profile page still renders because URL matches that route

Important Concepts:
- `BrowserRouter`
  - wraps the app and enables routing
- `Routes`
  - wrapper for all route definitions
- `Route`
  - one route rule
- `Link`
  - navigation without page refresh

Rule of Thumb:
- `main.jsx`
  - put `BrowserRouter` here
- `App.jsx`
  - put `Routes`, `Route`, and often nav here
- `pages/`
  - put larger page components here
- `components/`
  - put smaller reusable pieces here

Good Organization Example:
```bash
src/
  App.jsx
  main.jsx
  pages/
    Main.jsx
    Profile.jsx
  components/
    Navbar.jsx
```

Example with Navbar component:

Navbar.jsx
```jsx
import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
    </nav>
  );
}
```

App.jsx
```jsx
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Main from "./pages/Main";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}
```

Connection to backend routes:
- React Router routes are for frontend pages
- Express routes are for backend endpoints like `/api/users`
- In full-stack apps, you use both

Examples:
- frontend route: `/profile`
- backend route: `/api/employees`

Git Commands for this repo:

Clone first time:
```bash
cd Desktop
git clone https://github.com/JadeTwo/2026-RTT-19.git
cd 2026-RTT-19/320-react/react-pages
npm install
npm run dev
```

Get latest updates:
```bash
cd Desktop/2026-RTT-19
git pull
cd 320-react/react-pages
npm run dev
```

Quick Memory Version:
- React app = one page
- React Router = fake multiple pages using URL
- `BrowserRouter` wraps app
- `Routes` wraps all routes
- `Route` maps path to component
- `Link` navigates using `to`
- `/` = home page
- `/profile` = profile page

Mini Full Example:

main.jsx
```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

App.jsx
```jsx
import { Routes, Route, Link } from "react-router";
import Main from "./pages/Main";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>{" "}
        <Link to="/profile">Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}
```

pages/Main.jsx
```jsx
export default function Main() {
  return <h1>This is the Main Page</h1>;
}
```

pages/Profile.jsx
```jsx
export default function Profile() {
  return <h1>This is the Profile Page</h1>;
}
```
```


App.jsx
```jsx
export default function App() {
  return (
    <div>
      {/* nav stays visible on every page because it is outside <Routes> */}
      <nav>
        <ul>
          <li>
            {/* Link changes the URL to "/" without refreshing the whole page */}
            <Link to="/">Home</Link>
          </li>
          <li>
            {/* Link changes the URL to "/profile" without a full page reload */}
            <Link to="/profile">Profile</Link>
          </li>
        </ul>
      </nav>

      {/* Routes is the wrapper for all individual route rules */}
      <Routes>
        {/* when the URL path is "/" render the Main component */}
        <Route path="/" element={<Main />} />

        {/* when the URL path is "/profile" render the Profile component */}
        <Route path="/profile" element={<Profile />} />
      </Routes>

      {/* footer also stays visible on every page because it is outside <Routes> */}
      <footer>Footer</footer>
    </div>
  );
}
```

Key idea:
- inside `Routes` = conditionally rendered based on URL
- outside `Routes` = always stays on screen, like nav and footer