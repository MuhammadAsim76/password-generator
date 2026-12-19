function StrengthMeter({ strength }) {
  return (
    <div className="meter" style={{ "--tone": strength.tone }}>
      <div className="meter__row" aria-live="polite">
        <span className="meter__title">Strength</span>
        <span className="meter__value f-mono">
          {strength.label} · {strength.bits} bits
        </span>
      </div>
      <div
        className="meter__track"
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={128}
        aria-valuenow={Math.min(strength.bits, 128)}
        aria-valuetext={`${strength.label}, ${strength.bits} bits`}
      >
        <span
          className="meter__fill"
          style={{ "--w": `${strength.percent}%` }}
        />
      </div>
    </div>
  );
}

export default StrengthMeter;
