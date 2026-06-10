import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Q1Page from "./pages/Q1Page";
import Q2Page from "./pages/Q2Page";
import CheckoutPage from "./pages/CheckoutPage";
import styles from "./App.module.css";
import "./index.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className={styles.layout}>
        <nav className={styles.navbar}>
          <NavLink to="/" className={styles.brand}>
            <span>Wanderlust</span> Lab
          </NavLink>
          <ul className={styles.links}>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkActive : ""}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/q1"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkActive : ""}`
                }
              >
                Q1
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/q2"
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.linkActive : ""}`
                }
              >
                Q2
              </NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/q1" element={<Q1Page />} />
          <Route path="/q2" element={<Q2Page />} />
          <Route path="/q2/checkout" element={<CheckoutPage />} />
        </Routes>

        <footer className={styles.footer}>
          © 2026 Wanderlust Lab · React Debugging Practice
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
