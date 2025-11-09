// src/components/ResultScreen.jsx

import React from 'react';
import mateWin from '../assets/mate-win.png';
const ResultScreen = ({ playerRoles, setGamePhase, secretWord }) => {
    
    // 1. Encontrar a TODOS los impostores
    const impostors = playerRoles.filter(p => p.isImpostor);
    const impostorNames = impostors.map(p => p.name).join(' y ');
    
    // 2. Definir los mensajes
    const resultText = impostors.length > 1 
        ? `${impostorNames} eran los impostores!`
        : `${impostorNames} era el impostor!`; 
    
    // NOTA: Para este MVP, asumimos que si llegan a la revelación, los tripulantes ganaron al encontrarlos
    const victoryMessage = "¡LO ENCONTRARON, CHE!"; 

    const handleRestartRound = () => {
        setGamePhase('setup'); 
    };

    const handleVolver = () => {
        setGamePhase('setup'); 
    };

    return (
        <div className="result-screen-container">
            
            <img className="img-mate-3" src={mateWin} alt="matewin" />
          
            <h1 className="victory-message">{victoryMessage}</h1>
            
            {/* Quién era el impostor */}
            <h2 className="result-text">{resultText}</h2>
            
            {/* Revela la palabra secreta */}
            <p className="secret-word-reveal">La palabra era: {secretWord}</p>

            {/* [cite_start]Botones de acción [cite: 31, 32] */}
            <button 
                className="action-button primary" 
                onClick={handleRestartRound}
            >
                Comenzar otra ronda
            </button>
            
            <button 
                className="action-button secondary" 
                onClick={handleVolver}
            >
                Volver
            </button>
        </div>
    );
};

export default ResultScreen;