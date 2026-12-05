export default function Steps({ t }) {
  return (
    <section>
      <div className="wrap">
        <h2>{t.stepsTitle}</h2>
        <p className="sub">{t.stepsText}</p>
        <div className="steps">
          {t.steps.map(([title, text], i) => (
            <div className="step" key={title}>
              <b>{i + 1}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
