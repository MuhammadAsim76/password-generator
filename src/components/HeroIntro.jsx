const notes = [
  { title: "Made on your device", text: "Nothing leaves the page." },
  { title: "Never stored", text: "No account, no history, no logs." },
  {
    title: "Unbiased by design",
    text: "Every character is equally likely.",
  },
];

function HeroIntro() {
  return (
    <>
      <div className="hero__intro">
        <p className="eyebrow f-mono">No. 01 — Password generator</p>

        <h1 id="page-title" className="headline f-serif">
          Long, random,
          <br />
          <em>entirely yours.</em>
        </h1>

        <p className="lede">
          A generator that does one job well. It builds each password on your
          device from the browser&rsquo;s own secure randomness, and then
          forgets it.
        </p>
      </div>

      <ol className="notes hero__notes" id="how-it-works">
        {notes.map(({ title, text }, index) => (
          <li className="note" key={title}>
            <span className="note__num f-mono" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="note__title">{title}</p>
              <p className="note__text">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

export default HeroIntro;
