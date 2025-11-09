// src/components/GamePhaseScreen.jsx (Versión Final con Indicación de Inicio)

import React from 'react';

// NOTA: Es importante que este componente reciba playerNames desde App.jsx
const GamePhaseScreen = ({ setGamePhase, playerNames }) => { 
    
    // Obtenemos el nombre del primer jugador. Asumimos que el orden en playerNames es el orden de juego.
    const firstPlayerName = playerNames && playerNames.length > 0 ? playerNames[0] : 'Alguien'; 

    const handleRevealImpostor = () => {
        // Al presionar el botón, se detiene el debate y pasamos a la fase de resultados (Page 6)
        setGamePhase('result_screen'); 
    };

    return (
        <div className="game-phase-container">
            {/* Título y coordinación */}
            <h1 className="che-impostor-title">¡Che! Impostor</h1>
            
            <div className="debate-instruction-box">
                <h2 className="debate-title">¡EMPEZÓ LA ACUSACIÓN!</h2>
            </div>
            
            {/* Mensaje de inicio, usando el primer nombre de la lista */}
            <h3 className="start-message">{firstPlayerName} Comienza a hablar.</h3>
            
            <p className="instruction-text">
                Debatan, mientan, y acusen. <br/> 
                ¡No hay pistas, solo intuición y mucho chamuyo!
            </p>

            {/* Botón para finalizar el debate y pasar a la votación/revelación */}
            <button 
                className="reveal-button"
                onClick={handleRevealImpostor}
            >
                Finalizar Debate y Revelar
            </button>
            
            <p className="note">Presiona este botón cuando el grupo haya votado o quiera la revelación.</p>
        </div>
    );
};

export default GamePhaseScreen;