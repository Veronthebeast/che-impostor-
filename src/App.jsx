import React, { useState } from 'react';
import SetupScreen from './components/SetupScreen';
import RoleAssignmentScreen from './components/RoleAssignmentScreen';
import GamePhaseScreen from './components/GamePhaseScreen';
import ResultScreen from './components/ResultScreen';
import { categories } from './data/CategoryData'; 
import './App.css'; 

function App() {
    const [gamePhase, setGamePhase] = useState('setup'); 
    const [playerNames, setPlayerNames] = useState([]);
    const [playerRoles, setPlayerRoles] = useState([]);
    const [secretWord, setSecretWord] = useState('');
    const [numImpostors, setNumImpostors] = useState(1);

    // Tu función startNewGame, ahora con lógica para elegir palabra de la data
    const startNewGame = (pNames, numImps, categoryName) => {
        // 1. Elegir la Palabra Secreta (con lógica de selección)
        const selectedCategory = categories.find(cat => cat.name === categoryName);
        if (!selectedCategory) return; 

        const randomIndex = Math.floor(Math.random() * selectedCategory.words.length);
        const chosenWord = selectedCategory.words[randomIndex].toUpperCase();
        
        // 2. Asignación de Roles (Tu lógica anterior)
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

        // Actualizar estados
        setSecretWord(chosenWord);
        setPlayerNames(pNames);
        setPlayerRoles(rolesArray);
        setNumImpostors(numImps);
        setGamePhase('role_assignment');
    };

    // Función para renderizar el componente correcto basado en la fase
    const renderScreen = () => {
        switch (gamePhase) {
            case 'setup':
                return <SetupScreen startNewGame={startNewGame} categories={categories} />;
            case 'role_assignment':
                return <RoleAssignmentScreen playerRoles={playerRoles} playerNames={playerNames} setGamePhase={setGamePhase} />;
            case 'game_phase':
                // CORRECCIÓN: Ahora pasamos playerNames
                return <GamePhaseScreen setGamePhase={setGamePhase} playerNames={playerNames} />;
            case 'result_screen':
                return <ResultScreen playerRoles={playerRoles} secretWord={secretWord} setGamePhase={setGamePhase} />;
            default:
                return <SetupScreen startNewGame={startNewGame} categories={categories} />;
        }
    };

    return (
        <div className="App-container">
            {renderScreen()}
        </div>
    );
}

export default App;