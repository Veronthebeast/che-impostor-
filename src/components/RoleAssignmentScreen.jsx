// src/components/RoleAssignmentScreen.jsx

import React, { useState } from 'react';
import mateDetective from '../assets/mate-detective.png';

const RoleAssignmentScreen = ({ playerRoles, setGamePhase, playerNames }) => {
    // Estado local para controlar el flujo de asignación
    const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
    
    // Obtenemos los datos de la asignación actual
    const currentAssignment = playerRoles[currentPlayerIndex];
    
    // Verificamos si es el último jugador
    const isLastPlayer = currentPlayerIndex === playerRoles.length - 1;

    // Maneja el paso al siguiente jugador o al debate
    const handleNextPlayer = () => {
        if (isLastPlayer) {
            // Si es el último, pasamos a la fase de debate (Page 5)
            setGamePhase('game_phase'); 
        } else {
            // Avanzar al siguiente jugador y ocultar la tarjeta
            setCurrentPlayerIndex(currentPlayerIndex + 1);
            setIsRevealed(false);
        }
    };
    
    // Contenido de la "carta" o tarjeta
    const cardContent = isRevealed ? (
        <div 
            className="card-content-revealed" 
            onClick={() => setIsRevealed(false)} // Opcional: permite ocultar al tocar
        >
            {/* Page 4: Muestra la palabra o rol */}
            <h2 
                className="word"
                // Añadimos un estilo en línea para darle un toque visual si es el Impostor
                style={{ color: currentAssignment.isImpostor ? 'var(--color-red)' : 'white' }}
            >
                {/* Si es Impostor, mostramos "¡SOS EL IMPostor!" o similar */}
                {currentAssignment.isImpostor ? "¡SOS EL IMPostor!" : currentAssignment.role.toUpperCase()} 
            </h2> 
        </div>
    ) : (
        <div 
            className="card-content-hidden" 
            onClick={() => setIsRevealed(true)}
        >
            {/* Page 3: Imagen del Mate (aquí usarías una etiqueta <img> si tuvieras el archivo) */}
            {/* Como no tenemos la imagen en el código, la simulamos con texto */}
            <img  className="img-mate-2" src={mateDetective} alt="mate" />
            <p className="prompt-text">Toca para girar carta</p>
        </div>
    );

    return (
        <div className="role-assignment-container">
            {/* Muestra el nombre del jugador actual (Ej: Jugador 1, Wanda Nara) */}
            <h1 className="player-name">{currentAssignment.name}</h1> 

            {/* Placeholder para la "Carta Mate" */}
            <div className="card-placeholder">
                {cardContent}
            </div>
            
            {/* Botón Siguiente Jugador (Page 3 y 4) */}
            <button 
                className="next-player-button"
                onClick={handleNextPlayer}
                disabled={!isRevealed} // Solo se puede pasar si el jugador vio su rol
            >
                {/* Texto del botón: cambia si es el último jugador */}
                {isLastPlayer ? "¡Comenzar el Debate!" : "Siguiente jugador"}
            </button>
        </div>
    );
};

export default RoleAssignmentScreen;