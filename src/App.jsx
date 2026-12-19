import { useEffect, useState } from "react";
import "./App.css";
import HeroIntro from "./components/HeroIntro.jsx";
import PasswordPanel from "./components/PasswordPanel.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import {
  DEFAULT_LENGTH,
  DEFAULT_OPTIONS,
  MAX_LENGTH,
  MIN_LENGTH,
  createPassword,
  getCharacterPool,
  getPasswordStrength,
  prefersReducedMotion,
  scramble,
} from "./utils/passwordGenerator.js";

const REPO_URL = "";
const THEME_STORAGE_KEY = "passage-theme";

function getInitialTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "light"
      ? "light"
      : "dark";
  } catch (error) {
    console.error("Could not read the saved color theme.", error);
    return "dark";
  }
}

function App() {
  const [length, setLength] = useState(DEFAULT_LENGTH);
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [password, setPassword] = useState(() =>
    createPassword(DEFAULT_LENGTH, DEFAULT_OPTIONS),
  );
  const [display, setDisplay] = useState(password);
  const [isVisible, setIsVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const [rolls, setRolls] = useState(0);
  const [theme, setTheme] = useState(getInitialTheme);

  const selectedGroups = Object.values(options).filter(Boolean).length;
  const characterPoolLength = getCharacterPool(options).length;
  const strength = getPasswordStrength(length, characterPoolLength);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Could not save the selected color theme.", error);
    }
  }, [theme]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const step = Math.max(1, Math.ceil(password.length / 14));
    let settled = 0;
    const id = window.setInterval(() => {
      settled += step;

      if (settled >= password.length) {
        setDisplay(password);
        window.clearInterval(id);
        return;
      }

      setDisplay(scramble(password, settled));
    }, 30);

    return () => window.clearInterval(id);
  }, [password]);

  const regenerate = (nextLength, nextOptions) => {
    const nextPassword = createPassword(nextLength, nextOptions);
    setPassword(nextPassword);
    setDisplay(
      prefersReducedMotion() ? nextPassword : scramble(nextPassword, 0),
    );
    setCopied(false);
  };

  const generatePassword = () => {
    regenerate(length, options);
    setRolls((current) => current + 1);
  };

  const toggleOption = (key) => {
    if (options[key] && selectedGroups === 1) return;

    const nextOptions = { ...options, [key]: !options[key] };
    setOptions(nextOptions);
    regenerate(length, nextOptions);
  };

  const handleLengthChange = (event) => {
    const nextLength = Number(event.target.value);
    setLength(nextLength);
    regenerate(nextLength, options);
  };

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy the password to the clipboard.", error);
    }
  };

  return (
    <div className="app f-ui" id="top" data-theme={theme}>
      <SiteHeader
        repoUrl={REPO_URL}
        theme={theme}
        onThemeToggle={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
      />

      <main className="page">
        <div className="hero">
          <HeroIntro />
          <PasswordPanel
            length={length}
            minLength={MIN_LENGTH}
            maxLength={MAX_LENGTH}
            options={options}
            selectedGroups={selectedGroups}
            password={password}
            display={display}
            strength={strength}
            isVisible={isVisible}
            copied={copied}
            rolls={rolls}
            onVisibilityToggle={() => setIsVisible((visible) => !visible)}
            onGenerate={generatePassword}
            onCopy={copyPassword}
            onLengthChange={handleLengthChange}
            onOptionToggle={toggleOption}
          />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export default App;
