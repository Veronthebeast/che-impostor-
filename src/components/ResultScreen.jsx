// src/components/ResultScreen.jsx

import React from 'react';
import mateWin from '../assets/mate-win.png'
const ResultScreen = ({ playerRoles, secretWord, setGamePhase }) => {
    // Encontrar al impostor
    const impostors = playerRoles.filter(p => p.isImpostor);
    
    // Mensaje de victoria/derrota (simulado)
    const impostorFound = true; 
    
    const handleStartNewRound = () => {
        // LÓGICA 2e: Volver a la fase de setup. Esto hace que App.jsx le pase los nombres guardados a SetupScreen
        setGamePhase('setup');
    };

    return (
        <div className="result-container">
            <h1 className="che-impostor-title">¡Che! Impostor</h1>
            <img className='img-mate-3' src={mateWin} alt="mate" />
            <div className="result-box">
                <h2 className="result-title">
                    {impostorFound ? '¡IMPOSTOR REVELADO!' : '¡MALA SUERTE!'}
                </h2>
                
                <p className="secret-word">
                    La palabra secreta era: <strong>{secretWord}</strong>
                </p>
                
                <div className="impostor-reveal">
                    <h3>{impostors.length > 1 ? 'Los Impostores eran:' : 'El Impostor era:'}</h3>
                    {impostors.map(p => (
                        <p key={p.name} className="impostor-name">
                            {p.name}
                        </p>
                    ))}
                </div>
            </div>

            <button 
                className="new-round-btn"
                onClick={handleStartNewRound} // Reinicia el juego, precargando nombres
            >
                Comenzar otra ronda
            </button>
            
            <button 
                className="back-btn"
                onClick={() => setGamePhase('setup')} 
            >
                Volver a la Configuración
            </button>
        </div>
    );
};

export default ResultScreen;