import { CHARACTER_OPTIONS } from "../utils/passwordGenerator.js";

function CharacterOptions({ options, selectedGroups, onToggle }) {
  return (
    <fieldset className="options">
      <legend className="visually-hidden">Character types</legend>
      {CHARACTER_OPTIONS.map(({ key, title, detail }) => {
        const enabled = options[key];
        const locked = enabled && selectedGroups === 1;

        return (
          <label
            key={key}
            className={`option${locked ? " option--locked" : ""}`}
            title={locked ? "Keep at least one character type on" : undefined}
          >
            <input
              type="checkbox"
              checked={enabled}
              onChange={() => onToggle(key)}
              aria-disabled={locked || undefined}
            />
            <span className="option__name">{title}</span>
            <span className="option__hint f-mono" aria-hidden="true">
              {detail}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

export default CharacterOptions;
