// Versión global de database.js para uso sin módulos (file://)

window.questionsDatabase = [
    {
        id: 1,
        category: "Álgebra",
        tags: ["Ecuaciones", "Exponentes"],
        difficulty: "Medio",
        points: 25,
        question: "Obtener el conjunto de solución para la siguiente ecuación:",
        latex: "\\[ x^{1/2} + 30x^{-1/2} - 11 = 0 \\]"
    },
    {
        id: 2,
        category: "Álgebra",
        tags: ["Radicales", "Ecuaciones"],
        difficulty: "Medio",
        points: 25,
        question: "Resolver la siguiente ecuación con radicales:",
        latex: "\\[ 3+\\sqrt{3x+1}=x \\]"
    },
    {
        id: 3,
        category: "Cálculo",
        tags: ["Derivadas", "Básicas"],
        difficulty: "Fácil",
        points: 10,
        question: "Calcule la derivada de la siguiente función:",
        latex: "\\[ f(x) = 3x^4 - 2x^2 + 5 \\]"
    },
    {
        id: 4,
        category: "Trigonometría",
        tags: ["Identidades"],
        difficulty: "Difícil",
        points: 20,
        question: "Demuestre la siguiente identidad trigonométrica:",
        latex: "\\[ \\frac{\\sin(x)}{1+\\cos(x)} = \\tan\\left(\\frac{x}{2}\\right) \\]"
    }
];

// Merge local questions if available
if (window.localQuestions) {
    window.questionsDatabase.push(...window.localQuestions);
}
