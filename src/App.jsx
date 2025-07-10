import React, { useState, useEffect } from 'react';

const App = () => {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [trainingDays, setTrainingDays] = useState('');
    const [trainingDuration, setTrainingDuration] = useState('');
    const [trainingIntensity, setTrainingIntensity] = useState('Moderada');
    const [discipline, setDiscipline] = useState('');
    const [bmi, setBmi] = useState(null);
    const [bmiCategory, setBmiCategory] = useState('');
    const [recommendations, setRecommendations] = useState('');
    const [message, setMessage] = useState('');

    const calculateBmi = () => {
        if (height && weight) {
            const heightInMeters = parseFloat(height) / 100;
            const weightInKg = parseFloat(weight);
            const calculatedBmi = weightInKg / (heightInMeters * heightInMeters);
            setBmi(calculatedBmi.toFixed(2));
            determineBmiCategory(calculatedBmi);
        } else {
            setBmi(null);
            setBmiCategory('');
            setRecommendations('');
            setMessage('Por favor, introduce tu altura y peso para calcular el IMC.');
        }
    };

    const determineBmiCategory = (bmiValue) => {
        let category = '';
        if (bmiValue < 18.5) {
            category = 'Bajo peso';
        } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
            category = 'Peso normal';
        } else if (bmiValue >= 25 && bmiValue < 29.9) {
            category = 'Sobrepeso';
        } else {
            category = 'Obesidad';
        }
        setBmiCategory(category);
    };

    const generateRecommendations = () => {
        if (!bmi) {
            setRecommendations('');
            return;
        }

        let recs = [];
        const currentAge = parseInt(age);
        const days = parseInt(trainingDays);
        const duration = parseInt(trainingDuration);

        // General BMI recommendations
        if (bmiCategory === 'Bajo peso') {
            recs.push('Tienes bajo peso. Considera consultar a un profesional de la salud para un plan de alimentación que te ayude a ganar peso de forma saludable.');
        } else if (bmiCategory === 'Sobrepeso') {
            recs.push('Tienes sobrepeso. Para mejorar tu salud, se recomienda una combinación de dieta equilibrada y aumento de la actividad física.');
        } else if (bmiCategory === 'Obesidad') {
            recs.push('Tienes obesidad. Es muy recomendable buscar asesoramiento médico y nutricional para desarrollar un plan integral de pérdida de peso.');
        } else { // Normal weight
            recs.push('Tu peso es normal. ¡Sigue con tus hábitos saludables!');
        }

        // Age-based considerations
        if (currentAge < 18) {
            recs.push('Para menores de 18 años, el IMC debe interpretarse con tablas de crecimiento específicas para la edad y el sexo. Consulta a un pediatra.');
        } else if (currentAge >= 65) {
            recs.push('Para adultos mayores, el IMC puede no ser el único indicador de salud. La composición corporal y la fuerza muscular son también importantes.');
        }

        // Activity-based considerations
        if (days === 0 || duration === 0) {
            recs.push('Parece que tu nivel de actividad física es bajo. Incorporar al menos 150 minutos de ejercicio moderado o 75 minutos de ejercicio intenso a la semana puede ser beneficioso.');
        } else if (days > 0 && duration > 0) {
            let activityLevel = '';
            if (days >= 5 && duration >= 45 && trainingIntensity === 'Alta') {
                activityLevel = 'muy alto';
            } else if (days >= 3 && duration >= 30 && (trainingIntensity === 'Moderada' || trainingIntensity === 'Alta')) {
                activityLevel = 'moderado a alto';
            } else {
                activityLevel = 'bajo a moderado';
            }
            recs.push(`Tu nivel de actividad física es ${activityLevel}.`);

            if (bmiCategory === 'Sobrepeso' || bmiCategory === 'Obesidad') {
                if (activityLevel === 'bajo a moderado') {
                    recs.push('Aumentar la frecuencia, duración o intensidad de tus entrenamientos podría acelerar tus objetivos de peso.');
                }
            } else if (bmiCategory === 'Bajo peso') {
                if (activityLevel === 'muy alto' && currentAge >= 18) {
                    recs.push('Dado tu alto nivel de actividad, asegúrate de consumir suficientes calorías y nutrientes para apoyar tu entrenamiento y ganar peso de forma saludable.');
                }
            }
        }

        // Discipline-based considerations (simplified)
        if (discipline.toLowerCase().includes('pesas') || discipline.toLowerCase().includes('fuerza') || discipline.toLowerCase().includes('culturismo')) {
            recs.push('Para disciplinas de fuerza, el IMC puede no reflejar con precisión la composición corporal debido a la masa muscular. Considera mediciones de grasa corporal.');
        } else if (discipline.toLowerCase().includes('correr') || discipline.toLowerCase().includes('ciclismo') || discipline.toLowerCase().includes('natacion')) {
            recs.push('Para disciplinas de resistencia, el enfoque en la nutrición y la recuperación es clave para el rendimiento y la salud del peso.');
        }

        setRecommendations(recs.join(' '));
    };

    useEffect(() => {
        generateRecommendations();
    }, [bmi, bmiCategory, age, trainingDays, trainingDuration, trainingIntensity, discipline]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center p-4 font-sans">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 hover:scale-105">
                <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
                    Calculadora de IMC Avanzada
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                        <label htmlFor="height" className="block text-gray-700 text-sm font-bold mb-2">
                            Altura (cm):
                        </label>
                        <input
                            type="number"
                            id="height"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            placeholder="Ej: 175"
                            min="50"
                            max="250"
                        />
                    </div>
                    <div>
                        <label htmlFor="weight" className="block text-gray-700 text-sm font-bold mb-2">
                            Peso (kg):
                        </label>
                        <input
                            type="number"
                            id="weight"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="Ej: 70"
                            min="20"
                            max="300"
                        />
                    </div>
                    <div>
                        <label htmlFor="age" className="block text-gray-700 text-sm font-bold mb-2">
                            Edad (años):
                        </label>
                        <input
                            type="number"
                            id="age"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="Ej: 30"
                            min="1"
                            max="120"
                        />
                    </div>
                    <div>
                        <label htmlFor="trainingDays" className="block text-gray-700 text-sm font-bold mb-2">
                            Días de entrenamiento por semana:
                        </label>
                        <input
                            type="number"
                            id="trainingDays"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={trainingDays}
                            onChange={(e) => setTrainingDays(e.target.value)}
                            placeholder="Ej: 3"
                            min="0"
                            max="7"
                        />
                    </div>
                    <div>
                        <label htmlFor="trainingDuration" className="block text-gray-700 text-sm font-bold mb-2">
                            Duración aproximada por entrenamiento (minutos):
                        </label>
                        <input
                            type="number"
                            id="trainingDuration"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={trainingDuration}
                            onChange={(e) => setTrainingDuration(e.target.value)}
                            placeholder="Ej: 60"
                            min="0"
                            max="240"
                        />
                    </div>
                    <div>
                        <label htmlFor="trainingIntensity" className="block text-gray-700 text-sm font-bold mb-2">
                            Intensidad del entrenamiento:
                        </label>
                        <select
                            id="trainingIntensity"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={trainingIntensity}
                            onChange={(e) => setTrainingIntensity(e.target.value)}
                        >
                            <option value="Baja">Baja</option>
                            <option value="Moderada">Moderada</option>
                            <option value="Alta">Alta</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label htmlFor="discipline" className="block text-gray-700 text-sm font-bold mb-2">
                            Tipo de disciplina que practicas (Ej: Correr, Levantamiento de pesas, Yoga):
                        </label>
                        <input
                            type="text"
                            id="discipline"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={discipline}
                            onChange={(e) => setDiscipline(e.target.value)}
                            placeholder="Ej: Levantamiento de pesas"
                        />
                    </div>
                </div>

                <button
                    onClick={calculateBmi}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                    Calcular IMC y Obtener Orientación
                </button>

                {message && (
                    <p className="text-red-500 text-center mt-4 text-sm">{message}</p>
                )}

                {bmi && (
                    <div className="mt-8 bg-blue-50 p-6 rounded-xl shadow-inner border border-blue-200">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Resultados:</h2>
                        <p className="text-lg text-gray-700 mb-2">
                            Tu IMC es: <span className="font-semibold text-blue-700">{bmi}</span>
                        </p>
                        <p className="text-lg text-gray-700 mb-4">
                            Categoría de IMC: <span className="font-semibold text-purple-700">{bmiCategory}</span>
                        </p>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">Orientación y Recomendaciones:</h3>
                        <p className="text-gray-700 leading-relaxed">
                            {recommendations || 'Introduce todos los datos para obtener recomendaciones más detalladas.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
