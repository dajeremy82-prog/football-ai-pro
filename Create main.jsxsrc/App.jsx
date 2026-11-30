JSX

import React from "react";

export default function App() {
  return (
    <div style={{
      background: "#071426",
      color: "white",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h1>⚽ FOOTBALL AI PRO</h1>
      <p>Analyse professionnelle du football</p>

      <h2>Nos 4 intelligences artificielles</h2>

      <div>
        <h3>🤖 IA 1 - Analyse des équipes</h3>
        <p>Forme, classement et performances.</p>

        <h3>🤖 IA 2 - Statistiques</h3>
        <p>xG, buts et probabilités.</p>

        <h3>🤖 IA 3 - Analyse tactique</h3>
        <p>Motivation, absences et contexte.</p>

        <h3>🤖 IA 4 - Décision finale</h3>
        <p>Comparaison et validation du pronostic.</p>
      </div>

      <h2>Application en construction</h2>
      <p>Bienvenue sur FOOTBALL AI PRO.</p>
    </div>
  );
}
