import { useEffect, useState } from "react";
import { evaluateIssuer, issuerId, ruleOptions } from "./issuerRules.js";
import "./issuer-flow.css";

const stages = [
  { label: "MSCI", action: "Read source row" },
  { label: "Informatica", action: "Normalize value" },
  { label: "List rule", action: "Check membership" },
  { label: "Charles River", action: "Prepare output" },
];

const outcomes = {
  include: {
    match: "Rule matched",
    result: "Include issuer in the example CRD list",
  },
  exclude: {
    match: "Rule did not match",
    result: "Leave issuer out of the example CRD list",
  },
  review: {
    match: "Review required",
    result: "Hold issuer for review before delivery",
  },
};

function motionAllowed() {
  return (
    !document.hidden &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !document.documentElement.matches(".motion-paused, .recruiter-view")
  );
}

export default function IssuerFlow() {
  const [rule, setRule] = useState("revenue");
  const [input, setInput] = useState(ruleOptions.revenue.example);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const option = ruleOptions[rule];
  const evaluation = evaluateIssuer(rule, input);
  const decision = outcomes[evaluation.outcome];
  const finished = step === stages.length - 1;

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      const allowed = motionAllowed();
      setCanPlay(allowed);
      if (!allowed) setPlaying(false);
    }
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || finished) return;
    const timer = window.setTimeout(
      () => setStep((current) => current + 1),
      1100,
    );
    return () => window.clearTimeout(timer);
  }, [playing, step, finished]);

  function resetTrace() {
    setPlaying(false);
    setStep(0);
  }

  function selectRule(key) {
    setRule(key);
    setInput(ruleOptions[key].example);
    resetTrace();
  }

  function setStage(index) {
    setPlaying(false);
    setStep(index);
  }

  function toggleRun() {
    if (playing && !finished) {
      setPlaying(false);
    } else {
      if (finished) setStep(0);
      setPlaying(true);
    }
  }

  const panels = [
    {
      heading: "One issuer enters the workflow",
      label: "Example source value",
      value: input ? JSON.stringify(input) : "Missing",
      copy: "Read the issuer ID and the selected ESG field from the incoming record.",
    },
    {
      heading: "Informatica transforms the field",
      label: "Normalized value",
      value: evaluation.value,
      copy: evaluation.note,
    },
    {
      heading: decision.match,
      label: "Example rule",
      value: option.test,
      copy: "Evaluate the normalized value for this issuer before building the list.",
    },
    {
      heading: decision.result,
      label: "Delivery decision",
      value:
        evaluation.outcome === "review"
          ? "Hold for review"
          : evaluation.outcome === "include"
            ? "Include"
            : "Exclude",
      copy: "The issuer ID stays attached to the result so it can be checked against the source record.",
    },
  ];
  const panel = panels[step];

  return (
    <section className="issuer-flow" aria-labelledby="issuer-flow-title">
      <header className="issuer-heading">
        <div>
          <h4 id="issuer-flow-title">
            Follow an issuer from MSCI to Charles River
          </h4>
          <p>Choose a list type, then follow the value through Informatica.</p>
        </div>
        <span className="issuer-demo-note">Illustrative values and rules</span>
      </header>
      <fieldset className="issuer-options">
        <legend>List type</legend>
        {Object.entries(ruleOptions).map(([key, item]) => (
          <button
            type="button"
            className="button"
            key={key}
            aria-pressed={rule === key}
            onClick={() => selectRule(key)}
          >
            {item.label}
          </button>
        ))}
      </fieldset>
      <label className="issuer-input">
        {option.field}
        <select
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            resetTrace();
          }}
        >
          {option.values.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div
        className="issuer-route"
        style={{ "--issuer-progress": step / (stages.length - 1) }}
      >
        <span className="issuer-packet" aria-hidden="true" />
        <ol className="issuer-stages">
          {stages.map(({ label, action }, index) => (
            <li key={label} data-complete={index < step}>
              <button
                type="button"
                aria-current={index === step ? "step" : undefined}
                onClick={() => setStage(index)}
              >
                <span className="issuer-node" aria-hidden="true">
                  {index + 1}
                </span>
                <strong>{label}</strong>
                <span className="issuer-stage-action">{action}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="issuer-result" aria-live="polite" aria-atomic="true">
        <div
          className="issuer-result-content"
          key={`${rule}:${step}`}
          data-outcome={finished ? evaluation.outcome : undefined}
        >
          <h5>{panel.heading}</h5>
          <dl>
            <div>
              <dt>Issuer ID</dt>
              <dd>{issuerId}</dd>
            </div>
            <div>
              <dt>{panel.label}</dt>
              <dd>{panel.value}</dd>
            </div>
          </dl>
          <p>{panel.copy}</p>
        </div>
      </div>

      <div className="issuer-actions">
        <button
          className="button button-primary"
          type="button"
          onClick={() => setStage(finished ? 0 : step + 1)}
        >
          {finished ? "Start over" : "Next step"}
        </button>
        {canPlay && (
          <button className="button" type="button" onClick={toggleRun}>
            {finished ? "Replay flow" : playing ? "Pause flow" : "Animate flow"}
          </button>
        )}
      </div>
    </section>
  );
}
