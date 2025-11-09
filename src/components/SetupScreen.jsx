// src/components/SetupScreen.jsx

import React, { useState, useEffect } from 'react';
import mateEnojado from '../assets/mate-enojado.png';
// Asegúrate de que 'categories' esté disponible (importado o pasado como prop)

const getMaxImpostors = (count) => {
    if (count >= 9) return 3;
    if (count >= 6) return 2;
    if (count >= 3) return 1;
    return 0; // Menos de 3 jugadores no es válido
};

const SetupScreen = ({ startNewGame, categories }) => {
    // Inicialización del estado
    const [playerNames, setPlayerNames] = useState(['Jugador 1', 'Jugador 2', 'Jugador 3']);
    const [numImpostors, setNumImpostors] = useState(1);
    const [selectedCategoryName, setSelectedCategoryName] = useState(categories[0]?.name || '');

    const numPlayers = playerNames.length;
    const maxImpostors = getMaxImpostors(numPlayers);

    // Efecto para asegurar que el número de impostores sea válido cuando cambian los jugadores
    useEffect(() => {
        if (numImpostors > maxImpostors) {
            // Si el máximo cambia (ej: el usuario elimina un jugador), reseteamos a 1 o al máximo
            setNumImpostors(maxImpostors > 0 ? maxImpostors : 1);
        }
    }, [numPlayers, maxImpostors, numImpostors]);


    // Lógica para añadir un jugador
    const handleAddPlayer = () => {
        const newPlayerName = `Jugador ${numPlayers + 1}`;
        setPlayerNames([...playerNames, newPlayerName]);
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
        if (numPlayers < 3) {
            alert("¡Necesitas al menos 3 jugadores para empezar, che!");
            return;
        }
        
        // Llama a la función principal para iniciar la asignación de roles
        startNewGame(playerNames, numImpostors, selectedCategoryName);
    };

    // Crear un array de opciones válidas para el selector
    const impostorOptions = Array.from({ length: maxImpostors }, (_, i) => i + 1);

    return (
        <div className="setup-container">
            {/* Título: Che! impostor */}
            <div className='container-inicio'>
                <img className="img-mate-1" src={mateEnojado} alt="mate-che" />
                <h1 className="app-title">Che! impostor</h1>
            </div>
            
            {/* Título: Configuracion de juego */}
            <h2 className="screen-title">Configuración de juego</h2>
            
            {/* Sección de Jugadores */}
            <h3 className="section-title">jugadores ({numPlayers})</h3>
            <div className="player-list">
                {playerNames.map((name, index) => (
                    // Campos de texto para Jugador 1, Jugador 2, etc.
                    <input
                        key={index}
                        type="text"
                        value={name}
                        placeholder={`Jugador ${index + 1}`}
                        onChange={(e) => handleNameChange(index, e.target.value)}
                        className="player-input"
                    />
                ))}
            </div>
            
            {/* Botón para Añadir jugador */}
            <button className="add-player-button" onClick={handleAddPlayer}>
                Agergar jugador +
            </button>
            
            {/* Sección de Impostores: Ahora es un selector dinámico */}
            <h3 className="section-title">impostores (Máx: {maxImpostors})</h3>
            <select 
                value={numImpostors}
                onChange={(e) => setNumImpostors(parseInt(e.target.value))}
                className="category-selector"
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
            <button className="start-game-button" onClick={handleStartGame}>
                Comenzar juego 
            </button>
        </div>
    );
};

export default SetupScreen;