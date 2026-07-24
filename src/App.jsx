import { Routes, Route, Link } from 'react-router';

import Main from './pages/Main';
import Profile from './pages/Profile'

export default function App() {
  return (
    <div>
      <header>HEADER</header>

      <nav>
        <ul>
          <li>
            <Link to="/" >Home</Link>
          </li>
          <li>
            <Link to="/profile/bob">Profile</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/profile/:id" element={<Profile user={user} />} />
      </Routes>

      <footer>
        FOOTER
      </footer>
    </div>
  )
}