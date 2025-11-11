// src/components/SetupScreen.jsx

import React, { useState, useEffect } from 'react';
import mateEnojado from '../assets/mate-enojado.png'
// La imagen local se reemplazará con un icono en el CSS/HTML para asegurar la funcionalidad.

// Lógica para determinar el máximo de impostores basado en la cantidad de jugadores
const getMaxImpostors = (count) => {
    // Solo contamos jugadores con nombre no vacío
    const validCount = count.filter(n => n.trim() !== '').length;
    if (validCount >= 9) return 3;
    if (validCount >= 6) return 2;
    if (validCount >= 3) return 1;
    return 0; // Menos de 3 jugadores no es válido
};

const SetupScreen = ({ startNewGame, categories, initialPlayerNames = [] }) => {
    const MIN_PLAYERS = 3;

    // LÓGICA DE PERSISTENCIA: Inicializa con los nombres guardados o con 3 campos vacíos.
    const [playerNames, setPlayerNames] = useState(() => {
        if (initialPlayerNames.length > 0) {
            // Usar nombres guardados (ya filtrados)
            return initialPlayerNames;
        } else {
            // Inicializar con 3 campos por defecto
            return ['', '', '']; 
        }
    });

    const [numImpostors, setNumImpostors] = useState(1);
    const [selectedCategoryName, setSelectedCategoryName] = useState(categories[0]?.name || '');

    // Jugadores válidos para cálculos
    const validPlayers = playerNames.filter(n => n.trim() !== '');
    const numValidPlayers = validPlayers.length;
    const maxImpostors = getMaxImpostors(playerNames);

    // Efecto para asegurar que el número de impostores sea válido cuando cambian los jugadores
    useEffect(() => {
        if (numImpostors > maxImpostors) {
            // Si el máximo cambia, reseteamos a 1 o al nuevo máximo
            setNumImpostors(maxImpostors > 0 ? maxImpostors : 1);
        }
    }, [numValidPlayers, maxImpostors]);


    // Lógica para añadir un jugador
    const handleAddPlayer = () => {
        // Añade un campo vacío para que el usuario pueda escribir
        setPlayerNames([...playerNames, '']);
    };
    
    // Lógica para eliminar un jugador
    const handleRemovePlayer = (index) => {
        // Solo permite eliminar si el total de inputs es mayor al mínimo requerido
        if (playerNames.length > MIN_PLAYERS) {
            const newPlayers = playerNames.filter((_, i) => i !== index);
            setPlayerNames(newPlayers);
        }
    };


    // Lógica para cambiar el nombre de un jugador
    const handleNameChange = (index, newName) => {
        const updatedNames = playerNames.map((name, i) => 
            i === index ? newName : name
        );
        setPlayerNames(updatedNames);
    };
    
    // Lógica para empezar el juego
    const handleStartGame = () => {
        if (numValidPlayers < MIN_PLAYERS) {
            // En lugar de alert, mejor deshabilitamos el botón y logueamos el error
            console.error("¡Necesitas al menos 3 jugadores válidos para empezar, che!");
            return;
        }
        
        // Llama a la función principal para iniciar la asignación de roles, pasando solo nombres válidos
        startNewGame(validPlayers, numImpostors, selectedCategoryName);
    };

    // Crear un array de opciones válidas para el selector
    const impostorOptions = Array.from({ length: maxImpostors }, (_, i) => i + 1);

    return (
        <div className="setup-container">
            {/* Título: Che! impostor (Usando emoji/SVG en lugar de imagen local) */}
            <div className='container-inicio'>
                <img className="img-mate-1" src={mateEnojado} alt="mate" />
                <h1 className="app-title">Che! impostor</h1>
            </div>
            
            {/* Título: Configuracion de juego */}
            <h2 className="screen-title">Configuración de juego</h2>
            
            {/* Sección de Jugadores */}
            <h3 className="section-title">jugadores ({numValidPlayers} / {playerNames.length})</h3>
            <div className="player-list">
                {playerNames.map((name, index) => (
                    <div key={index} className="player-input-row">
                        {/* Campos de texto para Jugador 1, Jugador 2, etc. */}
                        <input
                            type="text"
                            value={name}
                            placeholder={`Jugador ${index + 1}`}
                            onChange={(e) => handleNameChange(index, e.target.value)}
                            className="player-input"
                        />
                        {/* Botón para eliminar jugador (solo si hay más del mínimo de inputs) */}
                        {playerNames.length > MIN_PLAYERS && (
                            <button 
                                onClick={() => handleRemovePlayer(index)} 
                                className="remove-player-btn"
                                // Deshabilitar si solo quedan 3 jugadores para evitar borrar el último
                                disabled={playerNames.length <= MIN_PLAYERS}
                            >
                                🗑️
                            </button>
                        )}
                    </div>
                ))}
            </div>
            
            {/* Botón para Añadir jugador (Corregido de Agergar a Agregar) */}
            <button className="add-player-button" onClick={handleAddPlayer}>
                Agregar jugador +
            </button>
            
            {/* Sección de Impostores: Selector dinámico */}
            <h3 className="section-title">impostores (Máx: {maxImpostors})</h3>
            <select 
                value={numImpostors}
                onChange={(e) => setNumImpostors(parseInt(e.target.value))}
                className="category-selector impostor-selector"
                disabled={maxImpostors < 1}
            >
                {/* Opciones disponibles basadas en el número de jugadores */}
                {impostorOptions.map(num => (
                    <option key={num} value={num}>
                        {num}
                    </option>
                ))}
            </select>

            {/* Selector de Categoría */}
            <h3 className="section-title">Categoría</h3>
            <select 
                value={selectedCategoryName} 
                onChange={(e) => setSelectedCategoryName(e.target.value)}
                className="category-selector"
            >
                {categories.map(cat => (
                    <option key={cat.name} value={cat.name}>
                        {cat.name} ({cat.difficulty})
                    </option>
                ))}
            </select>


            {/* Botón para Iniciar el Juego */}
            <button 
                className="start-game-button" 
                onClick={handleStartGame}
                disabled={numValidPlayers < MIN_PLAYERS} // Deshabilitado si no hay suficientes jugadores válidos
            >
                Comenzar juego 
            </button>
        </div>
    );
};

export default SetupScreen;