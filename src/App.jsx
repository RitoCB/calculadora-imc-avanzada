import React, { useState, useEffect } from 'react';

const App = () => {
    // Estados para los datos de entrada del usuario
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [trainingDays, setTrainingDays] = useState('');
    const [trainingDuration, setTrainingDuration] = useState('');
    const [trainingIntensity, setTrainingIntensity] = useState('Moderada');
    const [discipline, setDiscipline] = useState(''); // Campo de texto

    // Estados para los resultados del IMC y recomendaciones iniciales
    const [bmi, setBmi] = useState(null);
    const [bmiCategory, setBmiCategory] = useState('');
    const [recommendations, setRecommendations] = useState('');
    const [message, setMessage] = useState('');

    // Estados para los planes personalizados generados por la IA
    const [personalizedDiet, setPersonalizedDiet] = useState('');
    const [personalizedTraining, setPersonalizedTraining] = useState('');
    const [isLoading, setIsLoading] = useState(false); // Estado para el indicador de carga

    // URL de la API de Gemini (gemini-2.0-flash)
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=`;
    const apiKey = ""; // La API key será proporcionada por el entorno de Canvas

    // Función para calcular el IMC
    const calculateBmi = () => {
        // Reiniciar planes personalizados al recalcular
        setPersonalizedDiet('');
        setPersonalizedTraining('');

        const heightVal = parseFloat(height);
        const weightVal = parseFloat(weight);

        // Validar que los inputs sean números válidos y positivos
        if (isNaN(heightVal) || isNaN(weightVal) || heightVal <= 0 || weightVal <= 0) {
            setBmi(null);
            setBmiCategory('');
            setRecommendations('');
            setMessage('Por favor, introduce valores numéricos válidos y positivos para altura y peso.');
            return;
        }

        const heightInMeters = heightVal / 100;
        const calculatedBmi = weightVal / (heightInMeters * heightInMeters);
        setBmi(calculatedBmi.toFixed(2));
        determineBmiCategory(calculatedBmi);
        setMessage(''); // Limpiar cualquier mensaje de error anterior
    };

    // Función para determinar la categoría del IMC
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

    // Función para generar recomendaciones iniciales
    const generateRecommendations = () => {
        if (!bmi) {
            setRecommendations('');
            return;
        }

        let recs = [];
        const currentAge = parseInt(age);
        const days = parseInt(trainingDays);
        const duration = parseInt(trainingDuration);

        if (bmiCategory === 'Bajo peso') {
            recs.push('Tienes bajo peso. Considera consultar a un profesional de la salud para un plan de alimentación que te ayude a ganar peso de forma saludable.');
        } else if (bmiCategory === 'Sobrepeso') {
            recs.push('Tienes sobrepeso. Para mejorar tu salud, se recomienda una combinación de dieta equilibrada y aumento de la actividad física.');
        } else if (bmiCategory === 'Obesidad') {
            recs.push('Tienes obesidad. Es muy recomendable buscar asesoramiento médico y nutricional para desarrollar un plan integral de pérdida de peso.');
        } else {
            recs.push('Tu peso es normal. ¡Sigue con tus hábitos saludables!');
        }

        if (currentAge < 18) {
            recs.push('Para menores de 18 años, el IMC debe interpretarse con tablas de crecimiento específicas para la edad y el sexo. Consulta a un pediatra.');
        } else if (currentAge >= 65) {
            recs.push('Para adultos mayores, el IMC puede no ser el único indicador de salud. La composición corporal y la fuerza muscular son también importantes.');
        }

        if (days === 0 || duration === 0 || isNaN(days) || isNaN(duration)) {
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

        if (discipline) { // Si hay una disciplina escrita
            recs.push(`Tu disciplina (${discipline}) es un factor importante. Asegúrate de que tu nutrición y entrenamiento sean adecuados para ella.`);
        }

        setRecommendations(recs.join(' '));
    };

    // useEffect para regenerar recomendaciones cuando cambian los datos relevantes
    useEffect(() => {
        generateRecommendations();
    }, [bmi, bmiCategory, age, trainingDays, trainingDuration, trainingIntensity, discipline]);

    // Función para generar planes personalizados usando la API de Gemini
    const generatePersonalizedPlan = async (planType) => {
        setIsLoading(true);
        setPersonalizedDiet(''); // Limpiar planes anteriores
        setPersonalizedTraining('');

        let prompt = '';
        let responseSchema = null; // Para respuestas estructuradas

        const commonData = `
            Altura: ${height} cm
            Peso: ${weight} kg
            Edad: ${age} años
            Días de entrenamiento por semana: ${trainingDays}
            Duración por entrenamiento: ${trainingDuration} minutos
            Intensidad de entrenamiento: ${trainingIntensity}
            Disciplina deportiva: ${discipline || 'No especificada'}
            Tu IMC es: ${bmi} (${bmiCategory})
        `;

        let objective = '';
        if (bmiCategory === 'Bajo peso') {
            objective = 'ganar peso saludablemente y optimizar el rendimiento deportivo';
        } else if (bmiCategory === 'Sobrepeso' || bmiCategory === 'Obesidad') {
            objective = 'perder peso de forma sostenible y mejorar la condición física';
        } else {
            objective = 'mantener peso, optimizar el rendimiento y mejorar la salud general';
        }

        if (planType === 'diet') {
            prompt = `Eres un experto en nutrición. Basado en los siguientes datos:
            ${commonData}
            Genera un plan de dieta personalizado de 7 días. Incluye desayuno, almuerzo, cena y 2-3 snacks.
            Formatea el plan usando saltos de línea para cada día y comida. Enfócate en ${objective}.`;
        } else if (planType === 'training') {
            prompt = `Eres un experto en entrenamiento físico. Basado en los siguientes datos:
            ${commonData}
            Genera un plan de entrenamiento personalizado de 7 días. Incluye tipo de ejercicio (cardio, fuerza, flexibilidad), duración y una breve descripción.
            Formatea el plan usando saltos de línea para cada día y tipo de ejercicio. Enfócate en ${objective}.`;
        } else if (planType === 'both') {
            prompt = `Eres un experto en nutrición y entrenamiento físico. Basado en los siguientes datos:
            ${commonData}
            Genera un plan de dieta personalizado de 7 días y un plan de entrenamiento personalizado de 7 días.
            Para la dieta, incluye desayuno, almuerzo, cena y 2-3 snacks.
            Para el entrenamiento, incluye tipo de ejercicio (cardio, fuerza, flexibilidad), duración y una breve descripción.
            Enfócate en ${objective}.
            Formatea tu respuesta como un objeto JSON con dos propiedades: 'dietPlan' y 'trainingPlan', donde cada una contiene el texto del plan correspondiente, con saltos de línea.`;

            responseSchema = {
                type: "OBJECT",
                properties: {
                    "dietPlan": { "type": "STRING" },
                    "trainingPlan": { "type": "STRING" }
                },
                propertyOrdering: ["dietPlan", "trainingPlan"]
            };
        }

        try {
            let chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
            const payload = { contents: chatHistory };

            if (responseSchema) {
                payload.generationConfig = {
                    responseMimeType: "application/json",
                    responseSchema: responseSchema
                };
            }

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (result.candidates && result.candidates.length > 0 &&
                result.candidates[0].content && result.candidates[0].content.parts &&
                result.candidates[0].content.parts.length > 0) {
                const textResponse = result.candidates[0].content.parts[0].text;

                if (planType === 'both' && responseSchema) {
                    try {
                        const parsedJson = JSON.parse(textResponse);
                        setPersonalizedDiet(parsedJson.dietPlan || 'No se pudo generar el plan de dieta.');
                        setPersonalizedTraining(parsedJson.trainingPlan || 'No se pudo generar el plan de entrenamiento.');
                    } catch (jsonError) {
                        console.error('Error al parsear JSON de la API:', jsonError);
                        setMessage('Error al procesar la respuesta de la IA. Inténtalo de nuevo.');
                    }
                } else if (planType === 'diet') {
                    setPersonalizedDiet(textResponse);
                } else if (planType === 'training') {
                    setPersonalizedTraining(textResponse);
                }
            } else {
                setMessage('No se pudo obtener una respuesta de la IA. Inténtalo de nuevo.');
            }
        } catch (error) {
            console.error('Error al llamar a la API de Gemini:', error);
            setMessage('Error de conexión con la IA. Asegúrate de tener conexión a internet.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center p-4 font-sans">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 hover:scale-105">
                <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
                    Calculadora de IMC Avanzada
                </h1>

                {/* Campos de entrada de datos */}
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
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-500 transition duration-200"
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
                            Duración aprox. por entrenamiento (minutos):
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

                {/* Botón para calcular IMC */}
                <button
                    onClick={calculateBmi}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                    Calcular IMC y Obtener Orientación
                </button>

                {message && (
                    <p className="text-red-500 text-center mt-4 text-sm font-bold">{message}</p>
                )}

                {/* Sección de resultados del IMC y recomendaciones iniciales */}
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

                        {/* Botones para planes personalizados */}
                        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                            <button
                                onClick={() => generatePersonalizedPlan('diet')}
                                disabled={isLoading}
                                className={`flex-1 px-6 py-3 rounded-xl font-bold text-white transition duration-300 transform hover:-translate-y-1 shadow-md
                                    ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700'}`}
                            >
                                {isLoading ? 'Generando Dieta...' : 'Generar Dieta Personalizada'}
                            </button>
                            <button
                                onClick={() => generatePersonalizedPlan('training')}
                                disabled={isLoading}
                                className={`flex-1 px-6 py-3 rounded-xl font-bold text-white transition duration-300 transform hover:-translate-y-1 shadow-md
                                    ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700'}`}
                            >
                                {isLoading ? 'Generando Entrenamiento...' : 'Generar Entrenamiento Personalizado'}
                            </button>
                            <button
                                onClick={() => generatePersonalizedPlan('both')}
                                disabled={isLoading}
                                className={`flex-1 px-6 py-3 rounded-xl font-bold text-white transition duration-300 transform hover:-translate-y-1 shadow-md
                                    ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700'}`}
                            >
                                {isLoading ? 'Generando Ambos...' : 'Generar Dieta y Entrenamiento'}
                            </button>
                        </div>
                    </div>
                )}

                {/* Indicador de carga */}
                {isLoading && (
                    <div className="mt-8 text-center text-lg text-gray-600">
                        <div className="animate-spin inline-block w-8 h-8 border-4 border-t-4 border-blue-500 rounded-full"></div>
                        <p className="mt-2">Generando plan(es) personalizado(s)...</p>
                    </div>
                )}

                {/* Sección de Dieta Personalizada */}
                {personalizedDiet && (
                    <div className="mt-8 bg-green-50 p-6 rounded-xl shadow-inner border border-green-200 whitespace-pre-line">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Plan de Dieta Personalizado</h2>
                        {/* Renderiza el contenido con saltos de línea */}
                        <div dangerouslySetInnerHTML={{ __html: personalizedDiet.replace(/\n/g, '<br/>') }} className="text-gray-700 leading-relaxed"></div>
                    </div>
                )}

                {/* Sección de Entrenamiento Personalizado */}
                {personalizedTraining && (
                    <div className="mt-8 bg-yellow-50 p-6 rounded-xl shadow-inner border border-yellow-200 whitespace-pre-line">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Plan de Entrenamiento Personalizado</h2>
                        {/* Renderiza el contenido con saltos de línea */}
                        <div dangerouslySetInnerHTML={{ __html: personalizedTraining.replace(/\n/g, '<br/>') }} className="text-gray-700 leading-relaxed"></div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
// Asegúrate de que la API key esté configurada correctamente en tu entorno de Canvas
// y que la API de Gemini esté habilitada para tu proyecto.
// Este código utiliza la API de Gemini para generar planes personalizados basados en los datos del usuario.
// Asegúrate de manejar adecuadamente la API key y las credenciales en producción.