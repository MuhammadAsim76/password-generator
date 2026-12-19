import CharacterOptions from "./CharacterOptions.jsx";
import Icon from "./Icon.jsx";
import StrengthMeter from "./StrengthMeter.jsx";
import { getCharacterClass } from "../utils/passwordGenerator.js";

function PasswordPanel({
  length,
  minLength,
  maxLength,
  options,
  selectedGroups,
  password,
  display,
  strength,
  isVisible,
  copied,
  rolls,
  onVisibilityToggle,
  onGenerate,
  onCopy,
  onLengthChange,
  onOptionToggle,
}) {
  return (
    <section
      className="panel"
      id="generator"
      aria-label="Password generator"
    >
      <div className="panel__head">
        <span className="label f-mono">Your password</span>
        <div className="panel__tools">
          <button
            className="icon-btn"
            type="button"
            onClick={onVisibilityToggle}
            aria-label={isVisible ? "Hide password" : "Show password"}
            title={isVisible ? "Hide password" : "Show password"}
          >
            <Icon name={isVisible ? "eyeOff" : "eye"} size={16} />
          </button>
          <span className="local label f-mono">Local only</span>
        </div>
      </div>

      <p
        role="textbox"
        aria-readonly="true"
        aria-label="Generated password"
        tabIndex={0}
        className={`password f-mono${
          isVisible ? "" : " password--hidden"
        }`}
      >
        {isVisible
          ? [...display].map((character, index) => (
              <span key={index} className={getCharacterClass(character)}>
                {character}
              </span>
            ))
          : "•".repeat(password.length)}
      </p>

      <div className="actions">
        <button type="button" onClick={onGenerate} className="btn btn--primary">
          <span
            className="btn__spin"
            style={{ transform: `rotate(${rolls * 180}deg)` }}
          >
            <Icon name="refresh" size={15} />
          </span>
          Generate
        </button>

        <button
          type="button"
          onClick={onCopy}
          className={`btn btn--ghost${copied ? " is-done" : ""}`}
        >
          <Icon name={copied ? "check" : "copy"} size={15} />
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="visually-hidden" role="status">
          {copied ? "Password copied to clipboard" : ""}
        </span>
      </div>

      <StrengthMeter strength={strength} />

      <div className="length">
        <div className="length__row">
          <label htmlFor="password-length" className="length__title">
            Length
          </label>
          <output htmlFor="password-length" className="length__value f-mono">
            {length}
          </output>
        </div>
        <input
          id="password-length"
          className="range"
          type="range"
          min={minLength}
          max={maxLength}
          value={length}
          style={{
            "--p": `${((length - minLength) / (maxLength - minLength)) * 100}%`,
          }}
          onChange={onLengthChange}
        />
      </div>

      <CharacterOptions
        options={options}
        selectedGroups={selectedGroups}
        onToggle={onOptionToggle}
      />
    </section>
  );
}

export default PasswordPanel;
