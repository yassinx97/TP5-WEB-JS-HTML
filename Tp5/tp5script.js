let a=prompt("donnes la valeur a :");
let b=prompt("donnes la valeur b");
a = parseFloat(a);
b = parseFloat(b);
if(isNaN(a)||isNaN(b)){
    print("let man");
}
let somme = a+b;
let defferan = a-b;
let prodouit=a*b
if(b!=0){
    let dv=a/b; 
    console.log("lasumme est ",somme);
    console.log("la defferen",defferan);
    console.log("laproduie",prodouit)
}
else{ 
    print("no valide")
}

let secret = Math.floor(Math.random() * 10) + 1;
let tentatives = 0;
let trouve = false;

while (!trouve) {
    let proposition = parseInt(prompt("Devinez le nombre (1-10) :"));
    tentatives++;

    if (isNaN(proposition) || proposition < 1 || proposition > 10) {
        alert("Saisie invalide, essayez encore.");
        tentatives--;
    } else if (proposition < secret) {
        alert("Plus grand !");
    } else if (proposition > secret) {
        alert("Plus petit !");
    } else {
        alert("Bravo ! Le nombre était : " + secret);
        console.log("Trouvé en " + tentatives + " tentative(s).");
        trouve = true;
    }
}

const QUESTIONS = [
    ["Quelle est la capitale de la France ?", "Paris"],
    ["Combien font 7 × 8 ?", "56"],
    ["Quel est le plus grand océan du monde ?", "Pacifique"],
    ["En quelle année a eu lieu la Révolution française ?", "1789"],
    ["Quel langage s'exécute dans le navigateur web ?", "JavaScript"]
];

function lancerQuiz() {
    let score = 0;

    for (let i = 0; i < QUESTIONS.length; i++) {
        let question      = QUESTIONS[i][0];
        let bonneReponse  = QUESTIONS[i][1];
        let reponse       = prompt(question);

        if (reponse === null) {
            alert("Quiz annulé.");
            return;
        }

        if (reponse.trim().toLowerCase() === bonneReponse.toLowerCase()) {
            alert("Réponse juste");
            score++;
        } else {
            alert("Réponse fausse");
        }
    }

    alert("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
}