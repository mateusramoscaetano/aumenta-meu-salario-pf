import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

export function App() {
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveButtonAway = useCallback(() => {
    const moveX = Math.random() * 801 - 400;
    const moveY = Math.random() * 401 - 400;

    setButtonPosition({ x: moveX, y: moveY });
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!buttonRef.current) return;

      const buttonRect = buttonRef.current.getBoundingClientRect();

      const buttonCenterX = buttonRect.left + buttonRect.width / 2;
      const buttonCenterY = buttonRect.top + buttonRect.height / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const distanceX = mouseX - buttonCenterX;
      const distanceY = mouseY - buttonCenterY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      const dangerZone = 150;

      if (distance < dangerZone) {
        moveButtonAway();
      }
    },
    [moveButtonAway]
  );

  const handleButtonMouseEnter = useCallback(() => {
    moveButtonAway();
  }, [moveButtonAway]);

  const handleButtonClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      moveButtonAway();
    },
    [moveButtonAway]
  );

  const handleButtonMouseDown = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      moveButtonAway();
    },
    [moveButtonAway]
  );

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img src="/mendigo-pica-pau.webp" alt="Mendigo do Pica-Pau" />
      <h1
        style={{
          color: "rgb(255, 190, 26)",
          fontSize: "64px",
          fontFamily:
            "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
          letterSpacing: "0.5px",
          fontWeight: 400,
          translate: "0 -50px",
          textShadow: "0 0 8px black",
        }}
      >
        Olá, chefe
      </h1>
      <p
        style={{
          color: "white",
          fontSize: "32px",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
          translate: "0 -55px",
          fontWeight: 700,
          textShadow: "0 0 6px black",
          textAlign: "center",
        }}
      >
        O senhor poderia, por gentileza,
        <br /> me dar um aumento?
      </p>
      <div
        ref={containerRef}
        className="botoes"
        onMouseMove={handleMouseMove}
        style={{ position: "relative" }}
      >
        <Link to="/obrigado.html">
          <button id="pos" style={{ cursor: "pointer" }}>
            CLARO, MEU MELHOR FUNCIONÁRIO
          </button>
        </Link>
        <button
          ref={buttonRef}
          id="neg"
          onMouseEnter={handleButtonMouseEnter}
          onClick={handleButtonClick}
          onMouseDown={handleButtonMouseDown}
          style={{
            background:
              "linear-gradient(145deg, rgb(219, 5, 5), rgb(249, 65, 65))",
            boxShadow: "0 0 20px rgb(255, 0, 0)",
            transform: `translate(${buttonPosition.x}px, ${buttonPosition.y}px)`,
            transition: "transform 0.1s ease-out",
            position: "relative",
            cursor: "pointer",
          }}
        >
          NÃO
        </button>
      </div>

      <img
        src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbTY0eXRyY3Vtb3FkcXJuaHFhdzRieHp5bnhzNno4a2ZsOHVrbDhpeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/oKIpjhMbrEmsM8Ydt9/giphy.gif"
        alt="Chuva de Fundo em .gif"
        className="background"
      />
    </div>
  );
}
