
import { useState } from "react";

const stages = [
  {
    title: "Listen",
    text: "We understand people's real problems and everyday needs."
  },
  {
    title: "Imagine",
    text: "We explore ideas and plan useful digital experiences."
  },
  {
    title: "Build",
    text: "We create secure and useful digital products."
  },
  {
    title: "Prove",
    text: "We test products with real users and collect feedback."
  },
  {
    title: "Launch",
    text: "We release products and support our users."
  },
  {
    title: "Evolve",
    text: "We continuously improve products based on feedback."
  }
];

function HowWeBuild() {
  const [active, setActive] = useState(3);

  return (
    <section className="page">
      <span className="eyebrow">HOW WE BUILD</span>
      <h1>From a real problem to a product people use.</h1>

      <div className="steps">
        {stages.map((stage, index) => (
          <button
            key={index}
            className={active === index ? "step active" : "step"}
            onClick={() => setActive(index)}
          >
            0{index + 1} {stage.title}
          </button>
        ))}
      </div>

      <div className="glass-card stage-card">
        <span>STAGE 0{active + 1} / 06</span>
        <h2>{stages[active].title}</h2>
        <p>{stages[active].text}</p>
      </div>
    </section>
  );
}

export default HowWeBuild;
