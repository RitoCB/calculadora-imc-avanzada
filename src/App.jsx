import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown'; // Importa ReactMarkdown
import remarkGfm from 'remark-gfm'; // Importa remark-gfm para soporte de tablas, etc.

const App = () => {
    // Estados para los datos de entrada del usuario
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [age, setAge] = useState('');
    const [trainingDays, setTrainingDays] = useState('');
    const [trainingDuration, setTrainingDuration] = useState('');
    const [trainingIntensity, setTrainingIntensity] = useState('Moderada');
    const [discipline, setDiscipline] = useState(''); // Inicializa con cadena vacía para el selector

    // Estados para los resultados del IMC y recomendaciones iniciales
    const [bmi, setBmi] = useState(null);
    const [bmiCategory, setBmiCategory] = useState('');
    const [recommendations, setRecommendations] = useState('');
    const [message, setMessage] = useState('');

    // Estados para los planes personalizados (ahora estáticos)
    const [personalizedDiet, setPersonalizedDiet] = useState('');
    const [personalizedTraining, setPersonalizedTraining] = useState('');

    // --- Contenido estático para los planes ---
    const staticDietPlan = `
# Plan de Dieta Personalizado (7 Días)

## Día 1: Lunes
### Desayuno
- **Avena con frutas del bosque:** 1 taza de avena cocida con 1/2 taza de arándanos, frambuesas y moras. Añadir 1 cucharada de semillas de chía y un puñado de nueces.
- **Bebida:** Café o té verde sin azúcar.
### Media Mañana
- **Fruta:** 1 manzana mediana.
- **Frutos secos:** 10-12 almendras naturales.
### Almuerzo
- **Ensalada de quinoa con pollo a la parrilla:** 1 taza de quinoa cocida, 150g de pechuga de pollo a la parrilla cortada en tiras, espinacas frescas, pepino en rodajas, tomate cherry y pimiento rojo.
- **Aderezo:** Vinagreta ligera de limón y aceite de oliva virgen extra.
### Merienda
- **Lácteo:** 1 yogur griego natural sin azúcar.
- **Topping:** 1 cucharadita de miel y 1/4 taza de frutos rojos.
### Cena
- **Salmón al horno con verduras:** 150g de salmón al horno con brócoli al vapor y 1 boniato mediano asado.

## Día 2: Martes
### Desayuno
- **Tortilla de claras:** 3 claras de huevo con espinacas y champiñones salteados.
- **Tostada:** 1 tostada de pan integral.
### Media Mañana
- **Fruta:** 1 plátano.
### Almuerzo
- **Lentejas estofadas:** 1.5 tazas de lentejas cocidas con zanahoria, apio y cebolla.
- **Acompañamiento:** 1 porción pequeña de pan integral.
### Merienda
- **Batido:** Batido de proteínas (20-25g de proteína) con agua o leche desnatada.
### Cena
- **Pavo con arroz integral:** 150g de pechuga de pavo a la plancha con espárragos verdes al vapor y 1/2 taza de arroz integral cocido.

## Día 3: Miércoles
### Desayuno
- **Tostadas de aguacate:** 2 tostadas integrales con 1/2 aguacate machacado y un huevo pochado.
### Media Mañana
- **Frutos secos:** Un puñado de anacardos.
### Almuerzo
- **Hummus y vegetales:** 1/2 taza de hummus con palitos de zanahoria, pepino y pimiento.
- **Proteína:** 100g de pavo frío en lonchas.
### Merienda
- **Fruta:** 1 pera.
- **Lácteo:** 1 vaso de kéfir.
### Cena
- **Revuelto de tofu:** Tofu revuelto con pimientos de colores, cebolla y un toque de cúrcuma.

## Día 4: Jueves
### Desayuno
- **Batido verde:** Espinacas, plátano, leche de almendras y una cucharada de mantequilla de almendras.
### Media Mañana
- **Barrita de cereales:** Una barrita de cereales integral sin azúcares añadidos.
### Almuerzo
- **Ensalada de garbanzos:** Garbanzos cocidos con tomate, pepino, cebolla morada y perejil. Aderezar con limón y aceite.
### Merienda
- **Fruta:** 1 naranja.
### Cena
- **Pollo al curry:** Pechuga de pollo en trozos con verduras variadas y salsa de curry ligera, sin arroz.

## Día 5: Viernes
### Desayuno
- **Yogur con granola:** Yogur natural con granola casera (avena, frutos secos, semillas) y fresas.
### Media Mañana
- **Huevo cocido:** 1 huevo duro.
### Almuerzo
- **Wrap integral:** Wrap de trigo integral con lechuga, tomate, atún al natural y un poco de aguacate.
### Merienda
- **Fruta:** Un puñado de uvas.
### Cena
- **Pescado blanco:** Merluza a la plancha con puré de coliflor y zanahorias.

## Día 6: Sábado
### Desayuno
- **Tortitas de avena:** Tortitas hechas con avena, huevo y leche, acompañadas de frutos rojos.
### Media Mañana
- **Fruta:** 1 kiwi.
### Almuerzo
- **Pasta integral:** Pasta integral con salsa de tomate casera y carne picada magra.
### Merienda
- **Frutos secos:** Un puñado de pistachos.
### Cena
- **Pizza casera:** Base integral con verduras y proteína magra (pollo, atún).

## Día 7: Domingo
### Desayuno
- **Huevos revueltos:** Huevos revueltos con aguacate y una rebanada de pan de centeno.
### Media Mañana
- **Fruta:** 1 pera.
### Almuerzo
- **Paella de verduras:** Una porción de paella con muchas verduras y marisco o pollo.
### Merienda
- **Yogur:** Yogur natural con frutos secos.
### Cena
- **Sopa de miso:** Sopa de miso con tofu y algas.
`;

    const staticTrainingPlan = `
# Plan de Entrenamiento Personalizado (7 Días)

## Día 1: Lunes - Fuerza (Tren Superior)
- **Calentamiento:** 10 minutos de cardio ligero (cinta, elíptica) y movilidad articular.
- **Press de Banca con Barra:** 3 series de 8-12 repeticiones. (Pecho, hombros, tríceps)
- **Remo con Barra (Pendlay Row):** 3 series de 8-12 repeticiones. (Espalda, bíceps)
- **Press Militar con Mancuernas (Sentado):** 3 series de 10-15 repeticiones. (Hombros)
- **Dominadas (o Jalones en Polea Alta):** 3 series al fallo / 10-15 repeticiones. (Espalda, bíceps)
- **Curl de Bíceps con Barra:** 3 series de 10-15 repeticiones. (Bíceps)
- **Extensiones de Tríceps en Polea Alta:** 3 series de 10-15 repeticiones. (Tríceps)
- **Enfriamiento:** 5 minutos de estiramientos suaves del tren superior.

## Día 2: Martes - Cardio y Core
- **Calentamiento:** 5 minutos de movilidad articular.
- **Carrera Continua / Ciclismo / Elíptica:** 30-45 minutos a intensidad moderada (puedes mantener una conversación).
- **Plancha (Plank):** 3 series, manteniendo 45-60 segundos cada una. (Core)
- **Crunches:** 3 series de 15-20 repeticiones. (Abdominales)
- **Elevación de Piernas Colgado (Leg Raises):** 3 series de 15-20 repeticiones. (Abdominales inferiores)
- **Enfriamiento:** 5-10 minutos de estiramientos de todo el cuerpo, enfocándose en piernas y core.

## Día 3: Miércoles - Fuerza (Tren Inferior)
- **Calentamiento:** 10 minutos de cardio ligero y movilidad de cadera/piernas.
- **Sentadilla con Barra (Back Squat):** 3 series de 8-12 repeticiones. (Cuádriceps, glúteos, isquiotibiales)
- **Peso Muerto Rumano (Romanian Deadlift):** 3 series de 10-15 repeticiones. (Isquiotibiales, glúteos, espalda baja)
- **Prensa de Piernas:** 3 series de 10-15 repeticiones. (Cuádriceps, glúteos)
- **Zancadas con Mancuernas (Walking Lunges):** 3 series de 10-12 repeticiones por pierna. (Cuádriceps, glúteos)
- **Elevación de Gemelos de Pie:** 3 series de 15-20 repeticiones. (Gemelos)
- **Enfriamiento:** 5 minutos de estiramientos suaves del tren inferior.

## Día 4: Jueves - Descanso Activo / Flexibilidad
- **Actividad:** 30-45 minutos de caminata ligera, yoga suave, pilates o estiramientos prolongados. El objetivo es promover la recuperación sin generar fatiga.

## Día 5: Viernes - Fuerza (Full Body) / HIIT
- **Calentamiento:** 10 minutos de cardio ligero y movilidad.
- **Circuito HIIT (30s trabajo / 30s descanso, 3-4 rondas, 1 min descanso entre rondas):**
    - Burpees
    - Saltos de tijera (Jumping Jacks)
    - Sentadilla con salto (Jump Squats)
    - Flexiones (Push-ups)
    - Mountain Climbers
- **Enfriamiento:** 5 minutos de estiramientos.

## Día 6: Sábado - Descanso Completo
- **Recuperación:** Día sin actividad física estructurada. Permite que el cuerpo se recupere completamente. Puedes dar un paseo suave si lo deseas.

## Día 7: Domingo - Cardio Larga Duración
- **Calentamiento:** 5 minutos de movilidad.
- **Actividad:** 60-90 minutos de ciclismo, natación, senderismo o carrera a un ritmo constante y moderado.
- **Enfriamiento:** 5-10 minutos de estiramientos de todo el cuerpo.
`;

    const staticCombinedPlan = {
        dietPlan: `
# Plan de Dieta Combinado (7 Días)

## Día 1: Lunes
### Desayuno
- Batido de proteínas con 1 taza de espinacas, 1 plátano, 200ml de leche de almendras sin azúcar y 1 cucharada de mantequilla de cacahuete natural.
### Media Mañana
- 1 puñado de nueces (aprox. 30g).
### Almuerzo
- Ensalada grande con 150g de garbanzos cocidos, 1/2 aguacate, pimiento rojo y verde, pepino y aderezo ligero de tahini y limón.
### Merienda
- 1 yogur natural con 1 cucharada de semillas de lino.
### Cena
- 150g de salmón al vapor con 1 taza de espárragos y 1/2 taza de quinoa cocida.

## Día 2: Martes
### Desayuno
- 2 tostadas integrales con 1/2 aguacate machacado y 2 huevos pochados.
### Media Mañana
- 1 naranja.
### Almuerzo
- 150g de pechuga de pollo a la plancha con 1.5 tazas de brócoli al vapor y 1 batata mediana asada.
### Merienda
- 1 puñado de almendras (aprox. 30g).
### Cena
- Sopa de verduras casera con 100g de tofu firme cortado en cubos.

## Día 3: Miércoles
### Desayuno
- 1 taza de avena cocida con 1/2 taza de frutos rojos y 1 cucharada de semillas de chía.
### Media Mañana
- 1 plátano.
### Almuerzo
- 150g de atún al natural (en lata, escurrido) mezclado con apio picado y un poco de mayonesa ligera, servido sobre hojas de lechuga.
### Merienda
- 1 yogur griego natural.
### Cena
- 150g de bacalao al horno con pimientos asados y cebolla.

## Día 4: Jueves
### Desayuno
- Batido verde: 1 taza de espinacas, 1/2 pepino, 1/2 manzana, agua de coco y 1 cucharada de espirulina.
### Media Mañana
- 1 puñado de pistachos (aprox. 30g).
### Almuerzo
- Ensalada de lentejas: 1 taza de lentejas cocidas con tomate, pepino, cebolla morada y perejil. Aderezar con vinagre de manzana y aceite de oliva.
### Merienda
- 1 pera.
### Cena
- 150g de carne magra a la plancha (ternera o cerdo) con ensalada verde variada.

## Día 5: Viernes
### Desayuno
- 2 rebanadas de pan integral tostado con 2 huevos revueltos y 1/4 aguacate.
### Media Mañana
- 1 kiwi.
### Almuerzo
- 150g de salmón a la plancha con 1 taza de arroz integral y verduras salteadas.
### Merienda
- 1 puñado de anacardos (aprox. 30g).
### Cena
- Sopa de pollo y verduras.

## Día 6: Sábado
### Desayuno
- Tortitas de avena (hechas con 1/2 taza de avena, 1 huevo, 1/2 plátano machacado) con frutos rojos.
### Media Mañana
- 1 puñado de dátiles (3-4 unidades).
### Almuerzo
- 150g de pechuga de pollo a la plancha con ensalada de patata cocida y judías verdes.
### Merienda
- 1 yogur natural.
### Cena
- Pizza casera con base integral, salsa de tomate natural, muchas verduras y un poco de queso bajo en grasa.

## Día 7: Domingo
### Desayuno
- Omelette de 3 huevos con espinacas, champiñones y un poco de queso feta.
### Media Mañana
- 1 plátano.
### Almuerzo
- Paella de marisco o pollo (una porción moderada, priorizando la proteína y las verduras).
### Merienda
- 1 puñado de nueces (aprox. 30g).
### Cena
- Ensalada de atún: Atún en agua con lechuga, tomate, cebolla, pepino y aderezo ligero.
`,
        trainingPlan: `
# Plan de Entrenamiento Combinado (7 Días)

## Día 1: Lunes - Fuerza (Full Body)
- **Calentamiento:** 10 min de cardio suave (cinta/elíptica) y estiramientos dinámicos.
- **Sentadilla con peso corporal/mancuernas:** 3 series x 12-15 repeticiones.
- **Flexiones (Push-ups):** 3 series al fallo (o 10-15 repeticiones).
- **Remo con mancuernas (Bent-over Row):** 3 series x 10-12 repeticiones por brazo.
- **Plancha (Plank):** 3 series x 45-60 segundos.
- **Zancadas (Lunges):** 3 series x 10-12 repeticiones por pierna.
- **Enfriamiento:** 5-10 min de estiramientos estáticos.

## Día 2: Martes - Cardio Moderado
- **Calentamiento:** 5 min de movilidad articular.
- **Carrera, Ciclismo o Natación:** 40-50 minutos a una intensidad que te permita mantener una conversación.
- **Enfriamiento:** 5 min de estiramientos.

## Día 3: Miércoles - Fuerza (Full Body)
- **Calentamiento:** 10 min de cardio suave y movilidad articular.
- **Peso Muerto Rumano (con mancuernas):** 3 series x 10-12 repeticiones.
- **Press de Hombros (con mancuernas):** 3 series x 10-15 repeticiones.
- **Dominadas asistidas (o Jalones en polea):** 3 series x 8-12 repeticiones.
- **Elevación de piernas (Leg Raises):** 3 series x 15-20 repeticiones.
- **Fondos de tríceps en banco:** 3 series x 10-15 repeticiones.
- **Enfriamiento:** 5-10 min de estiramientos estáticos.

## Día 4: Jueves - Descanso Activo / Flexibilidad
- **Actividad:** 30-45 minutos de yoga suave, pilates, caminata rápida o estiramientos prolongados. El objetivo es favorecer la recuperación.

## Día 5: Viernes - Entrenamiento de Intervalos (HIIT)
- **Calentamiento:** 10 min de cardio ligero y movilidad.
- **Circuito HIIT (4-5 rondas, 45s trabajo / 15s descanso, 1 min descanso entre rondas):**
    - Burpees
    - Mountain Climbers
    - Saltos de cuerda (o Jumping Jacks)
    - Sentadilla con salto
- **Enfriamiento:** 5-10 min de estiramientos.

## Día 6: Sábado - Descanso Completo
- **Recuperación:** Día sin actividad física estructurada. Permite que el cuerpo se recupere completamente.

## Día 7: Domingo - Cardio Larga Duración
- **Calentamiento:** 5 min de movilidad.
- **Actividad:** 60-75 minutos de ciclismo, senderismo o natación a un ritmo constante y moderado.
- **Enfriamiento:** 5-10 min de estiramientos de todo el cuerpo.
`
    };
    // --- Fin del contenido estático ---

    // Función para calcular el IMC
    const calculateBmi = () => {
        // Reiniciar planes personalizados al recalcular
        setPersonalizedDiet('');
        setPersonalizedTraining('');

        if (height && weight) {
            const heightInMeters = parseFloat(height) / 100;
            const weightInKg = parseFloat(weight);

            if (heightInMeters === 0) {
                setMessage('La altura no puede ser cero.');
                setBmi(null);
                setBmiCategory('');
                setRecommendations('');
                return;
            }
            const calculatedBmi = weightInKg / (heightInMeters * heightInMeters);
            setBmi(calculatedBmi.toFixed(2));
            determineBmiCategory(calculatedBmi);
            setMessage(''); // Limpiar cualquier mensaje de error anterior
        } else {
            setBmi(null);
            setBmiCategory('');
            setRecommendations('');
            setMessage('Por favor, introduce tu altura y peso para calcular el IMC.');
        }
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

        if (discipline.toLowerCase().includes('pesas') || discipline.toLowerCase().includes('fuerza') || discipline.toLowerCase().includes('culturismo')) {
            recs.push('Para disciplinas de fuerza, el IMC puede no reflejar con precisión la composición corporal debido a la masa muscular. Considera mediciones de grasa corporal.');
        } else if (discipline.toLowerCase().includes('correr') || discipline.toLowerCase().includes('ciclismo') || discipline.toLowerCase().includes('natacion')) {
            recs.push('Para disciplinas de resistencia, el enfoque en la nutrición y la recuperación es clave para el rendimiento y la salud del peso.');
        } else if (discipline && discipline !== 'Otros' && discipline !== 'Selecciona una disciplina') { // Solo si se seleccionó una disciplina específica
            recs.push(`Tu disciplina (${discipline}) es un factor importante. Asegúrate de que tu nutrición y entrenamiento sean adecuados para ella.`);
        }

        setRecommendations(recs.join(' '));
    };

    // useEffect para regenerar recomendaciones cuando cambian los datos relevantes
    useEffect(() => {
        generateRecommendations();
    }, [bmi, bmiCategory, age, trainingDays, trainingDuration, trainingIntensity, discipline]);

    // Función para establecer los planes personalizados con contenido estático
    const setStaticPersonalizedPlan = (planType) => {
        setPersonalizedDiet(''); // Limpiar planes anteriores
        setPersonalizedTraining('');

        if (planType === 'diet') {
            setPersonalizedDiet(staticDietPlan);
        } else if (planType === 'training') {
            setPersonalizedTraining(staticTrainingPlan);
        } else if (planType === 'both') {
            setPersonalizedDiet(staticCombinedPlan.dietPlan);
            setPersonalizedTraining(staticCombinedPlan.trainingPlan);
        }
    };

    // Componentes personalizados para ReactMarkdown con estilos de Tailwind
    const MarkdownComponents = {
        h1: ({node, ...props}) => <h1 className="text-3xl font-bold text-gray-800 mt-6 mb-3" {...props} />,
        h2: ({node, ...props}) => <h2 className="text-2xl font-semibold text-gray-700 mt-5 mb-2 border-b border-gray-300 pb-1" {...props} />,
        h3: ({node, ...props}) => <h3 className="text-xl font-medium text-gray-600 mt-4 mb-1" {...props} />,
        ul: ({node, ...props}) => <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4" {...props} />,
        ol: ({node, ...props}) => <ol className="list-decimal list-inside text-gray-700 space-y-1 ml-4" {...props} />,
        li: ({node, ...props}) => <li className="mb-1" {...props} />,
        p: ({node, ...props}) => <p className="mb-2" {...props} />,
        strong: ({node, ...props}) => <strong className="font-bold text-gray-800" {...props} />,
        em: ({node, ...props}) => <em className="italic text-gray-600" {...props} />,
        // Puedes añadir más componentes para otros elementos Markdown como `table`, `blockquote`, `code`, etc.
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
                            Tipo de disciplina que practicas:
                        </label>
                        <select
                            id="discipline"
                            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
                            value={discipline}
                            onChange={(e) => setDiscipline(e.target.value)}
                        >
                            <option value="">Selecciona una disciplina</option>
                            <option value="Correr">Correr</option>
                            <option value="Levantamiento de pesas">Levantamiento de pesas</option>
                            <option value="Yoga">Yoga</option>
                            <option value="Natacion">Natación</option>
                            <option value="Ciclismo">Ciclismo</option>
                            <option value="Deportes de equipo">Deportes de equipo</option>
                            <option value="Artes Marciales">Artes Marciales</option>
                            <option value="CrossFit">CrossFit</option>
                            <option value="Baile">Baile</option>
                            <option value="Senderismo">Senderismo</option>
                            <option value="Otros">Otros</option>
                        </select>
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
                    <p className="text-red-500 text-center mt-4 text-sm">{message}</p>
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
                                onClick={() => setStaticPersonalizedPlan('diet')}
                                className={`flex-1 px-6 py-3 rounded-xl font-bold text-white transition duration-300 transform hover:-translate-y-1 shadow-md
                                    bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700`}
                            >
                                Generar Dieta Personalizada
                            </button>
                            <button
                                onClick={() => setStaticPersonalizedPlan('training')}
                                className={`flex-1 px-6 py-3 rounded-xl font-bold text-white transition duration-300 transform hover:-translate-y-1 shadow-md
                                    bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700`}
                            >
                                Generar Entrenamiento Personalizado
                            </button>
                            <button
                                onClick={() => setStaticPersonalizedPlan('both')}
                                className={`flex-1 px-6 py-3 rounded-xl font-bold text-white transition duration-300 transform hover:-translate-y-1 shadow-md
                                    bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700`}
                            >
                                Generar Dieta y Entrenamiento
                            </button>
                        </div>
                    </div>
                )}

                {/* Sección de Dieta Personalizada */}
                {personalizedDiet && (
                    <div className="mt-8 bg-green-50 p-6 rounded-xl shadow-inner border border-green-200">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Plan de Dieta Personalizado</h2>
                        <ReactMarkdown components={MarkdownComponents} remarkPlugins={[remarkGfm]}>
                            {personalizedDiet}
                        </ReactMarkdown>
                    </div>
                )}

                {/* Sección de Entrenamiento Personalizado */}
                {personalizedTraining && (
                    <div className="mt-8 bg-yellow-50 p-6 rounded-xl shadow-inner border border-yellow-200">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Plan de Entrenamiento Personalizado</h2>
                        <ReactMarkdown components={MarkdownComponents} remarkPlugins={[remarkGfm]}>
                            {personalizedTraining}
                        </ReactMarkdown>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';