import React, { useState } from 'react';
import SetupScreen from './components/SetupScreen';
import RoleAssignmentScreen from './components/RoleAssignmentScreen';
import GamePhaseScreen from './components/GamePhaseScreen';
import ResultScreen from './components/ResultScreen';
// Asegúrate de que este archivo exista en tu proyecto
import { categories } from './data/CategoryData'; 
import './App.css'; 

// LÓGICA 1: Función para barajar un array (Algoritmo Fisher-Yates)
const shuffleArray = (array) => {
    let currentIndex = array.length, randomIndex;

    // Mientras queden elementos a barajar.
    while (currentIndex !== 0) {
        // Elegir un elemento restante.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // E intercambiarlo con el elemento actual.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }
    return array;
};

function App() {
    const [gamePhase, setGamePhase] = useState('setup'); 
    const [playerNames, setPlayerNames] = useState([]);
    // LÓGICA 2a: Estado para guardar los nombres cargados la última vez (PERSISTENCIA)
    const [savedPlayerNames, setSavedPlayerNames] = useState([]); 
    const [playerRoles, setPlayerRoles] = useState([]);
    const [secretWord, setSecretWord] = useState('');
    const [numImpostors, setNumImpostors] = useState(1);

    const startNewGame = (pNames, numImps, categoryName) => {
        // LÓGICA 2b: Guardar los nombres válidos para precargar la próxima ronda
        setSavedPlayerNames(pNames);

        // PASO 1: Elegir la Palabra Secreta
        const selectedCategory = categories.find(cat => cat.name === categoryName);
        if (!selectedCategory) return; 

        const randomIndex = Math.floor(Math.random() * selectedCategory.words.length);
        const chosenWord = selectedCategory.words[randomIndex].toUpperCase();
        
        // PASO 2: Asignación de Roles
        let rolesArray = [];
        const availableIndices = Array.from({ length: pNames.length }, (_, i) => i);

        for (let i = 0; i < numImps; i++) {
            const randomIndex = Math.floor(Math.random() * availableIndices.length);
            const impostorIndex = availableIndices.splice(randomIndex, 1)[0];
            rolesArray[impostorIndex] = { role: 'Impostor', isImpostor: true, name: pNames[impostorIndex] };
        }

        availableIndices.forEach(index => {
            rolesArray[index] = { role: chosenWord, isImpostor: false, name: pNames[index] };
        });

        // PASO 3: BARAJAR JUGADORES Y ROLES (Asegura inicio aleatorio del debate)
        // Combinamos nombres y roles para barajarlos juntos y mantener la sincronía
        let combinedList = pNames.map((name, index) => ({ name, role: rolesArray.find(r => r.name === name) }));
        combinedList = shuffleArray(combinedList);

        const shuffledNames = combinedList.map(item => item.name);
        const shuffledRoles = combinedList.map(item => item.role);

        // Actualizar estados con las listas barajadas
        setSecretWord(chosenWord);
        setPlayerNames(shuffledNames); // El primer elemento es el jugador aleatorio que inicia
        setPlayerRoles(shuffledRoles); 
        setNumImpostors(numImps);
        setGamePhase('role_assignment');
    };

    const renderScreen = () => {
        switch (gamePhase) {
            case 'setup':
                // LÓGICA 2c: Pasamos savedPlayerNames al SetupScreen para precargar
                return <SetupScreen startNewGame={startNewGame} categories={categories} initialPlayerNames={savedPlayerNames} />;
            case 'role_assignment':
                return <RoleAssignmentScreen playerRoles={playerRoles} playerNames={playerNames} setGamePhase={setGamePhase} />;
            case 'game_phase':
                // playerNames[0] es el jugador que inicia (ahora aleatorio)
                return <GamePhaseScreen setGamePhase={setGamePhase} playerNames={playerNames} />;
            case 'result_screen':
                // ResultScreen llama a setGamePhase('setup') para reiniciar
                return <ResultScreen playerRoles={playerRoles} secretWord={secretWord} setGamePhase={setGamePhase} />;
            default:
                return <SetupScreen startNewGame={startNewGame} categories={categories} initialPlayerNames={savedPlayerNames} />;
        }
    };

    return (
        <div className="App-container">
            {renderScreen()}
        </div>
    );
}

export default App;