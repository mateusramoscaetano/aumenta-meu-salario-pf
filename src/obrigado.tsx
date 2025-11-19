import { useState, useEffect } from "react";

interface AttributeProps {
  label: string;
  value: string;
  color: string;
  show: boolean;
  showValue: boolean;
}

function Attribute({ label, value, color, show, showValue }: AttributeProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        alignItems: "center",
        opacity: show ? 1 : 0,
        translate: show ? "0" : "-100px",
        transition: "1s",
      }}
    >
      <p
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
        }}
      >
        {label}:
      </p>
      <p
        style={{
          fontSize: "24px",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
          fontWeight: "bold",
          opacity: showValue ? 1 : 0,
          color: color,
        }}
      >
        {value}
      </p>
    </div>
  );
}

export function Obrigado() {
  const [showH1, setShowH1] = useState(false);
  const [showH2, setShowH2] = useState(false);
  const [showAtt1, setShowAtt1] = useState(false);
  const [showAtt2, setShowAtt2] = useState(false);
  const [showAtt3, setShowAtt3] = useState(false);
  const [showAtt4, setShowAtt4] = useState(false);
  const [showUp1, setShowUp1] = useState(false);
  const [showUp2, setShowUp2] = useState(false);
  const [showUp3, setShowUp3] = useState(false);
  const [showUp4, setShowUp4] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const [salary, setSalary] = useState(40);
  const [gratitude, setGratitude] = useState(23);
  const [desireToQuit, setDesireToQuit] = useState(32);
  const [mood, setMood] = useState(14);

  const handleExtraRaise = () => {
    const salaryIncrease = Math.floor(Math.random() * 15) + 5;
    const gratitudeIncrease = Math.floor(Math.random() * 10) + 3;
    const quitDecrease = Math.floor(Math.random() * 10) + 3;
    const moodDecrease = Math.floor(Math.random() * 8) + 2;

    setSalary((prev) => prev + salaryIncrease);
    setGratitude((prev) => prev + gratitudeIncrease);
    setDesireToQuit((prev) => Math.max(0, prev - quitDecrease));
    setMood((prev) => Math.max(0, prev - moodDecrease));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowH1(true);
    }, 100);

    const timer2 = setTimeout(() => {
      setShowH2(true);
    }, 400);

    const timer3 = setTimeout(() => {
      setShowAtt1(true);
    }, 600);

    const timer4 = setTimeout(() => {
      setShowAtt2(true);
    }, 1100);

    const timer5 = setTimeout(() => {
      setShowAtt3(true);
    }, 1600);

    const timer6 = setTimeout(() => {
      setShowAtt4(true);
    }, 2100);

    const timer7 = setTimeout(() => {
      setShowUp1(true);
    }, 3100);

    const timer8 = setTimeout(() => {
      setShowUp2(true);
    }, 4100);

    const timer9 = setTimeout(() => {
      setShowUp3(true);
    }, 5100);

    const timer10 = setTimeout(() => {
      setShowUp4(true);
    }, 6100);

    const timer11 = setTimeout(() => {
      setShowButton(true);
    }, 7100);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearTimeout(timer7);
      clearTimeout(timer8);
      clearTimeout(timer9);
      clearTimeout(timer10);
      clearTimeout(timer11);
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "black",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <img
        src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExYTdsYjBuMzJicWR5cm44d2l0aTF0NW5zZ2RqYTFkNnp2Y2xhdXJ6diZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Z1jtJsT0R8RTKC2oVJ/giphy.gif"
        alt="Goku na forma Super-Sayajin"
        style={{
          position: "fixed",
          top: "-20px",
          left: 0,
          opacity: 0.5,
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "10px 40px 60px 40px",
          position: "relative",
          backgroundColor: "rgba(255, 255, 255, 0.264)",
          marginTop: "150px",
          zIndex: 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            filter: "blur(8px)",
            backgroundColor: "rgba(255, 255, 255, 0.589)",
            zIndex: -1,
          }}
        />

        <h1
          style={{
            color: "rgb(255, 190, 26)",
            fontSize: "36px",
            fontFamily:
              "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
            letterSpacing: "0.5px",
            fontWeight: 400,
            textShadow: "0 0 8px black",
            opacity: showH1 ? 1 : 0,
            transition: "1s",
          }}
        >
          OBRIGADO, CHEFE
        </h1>

        <h2
          style={{
            color: "white",
            fontSize: "30px",
            fontFamily:
              "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
            letterSpacing: "0.5px",
            fontWeight: 400,
            textShadow: "0 0 6px black",
            marginBottom: "20px",
            opacity: showH2 ? 1 : 0,
            transition: "1s",
          }}
        >
          Atributos melhorados:
        </h2>

        <Attribute
          label="Salário"
          value={`+${salary}%`}
          color="rgb(5, 180, 5)"
          show={showAtt1}
          showValue={showUp1}
        />

        <Attribute
          label="Gratidão ao chefe"
          value={`+${gratitude}%`}
          color="rgb(5, 180, 5)"
          show={showAtt2}
          showValue={showUp2}
        />

        <Attribute
          label="Vontade de se demitir"
          value={desireToQuit === 0 ? "0%" : `-${desireToQuit}%`}
          color="red"
          show={showAtt3}
          showValue={showUp3}
        />

        <Attribute
          label="Mau humor"
          value={mood === 0 ? "0%" : `-${mood}%`}
          color="red"
          show={showAtt4}
          showValue={showUp4}
        />

        <button
          style={{
            height: "40px",
            backgroundColor: "rgb(255, 190, 26)",
            marginTop: "30px",
            fontSize: "18px",
            fontWeight: 800,
            opacity: showButton ? 1 : 0,
            transition: "2s",
            border: "none",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.transition = "0.5s";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
          onClick={handleExtraRaise}
        >
          DAR AUMENTO EXTRA
        </button>
      </div>
    </div>
  );
}
