const questions = [
    {q:"Quel droit fondamental permet de s'exprimer librement ?", r:["Liberté","Égalité","Fraternité"], bonne:"Liberté"},
    {q:"Principe garantissant que tous sont égaux devant la loi ?", r:["Liberté","Égalité","Justice"], bonne:"Égalité"},
    {q:"Valeur basée sur la solidarité ?", r:["Fraternité","Laïcité","Démocratie"], bonne:"Fraternité"},
    {q:"Principe assurant la neutralité de l'État face aux religions ?", r:["Laïcité","Justice","Liberté"], bonne:"Laïcité"},
    {q:"Système politique où le peuple exerce le pouvoir ?", r:["Démocratie","Justice","Liberté"], bonne:"Démocratie"},
    {q:"Valeur qui assure l'application équitable des lois ?", r:["Justice","Égalité","Fraternité"], bonne:"Justice"}
];

let vies = {1:3, 2:3};
let tour = 1; // Joueur 1 commence
let questionCourante;

const questionElt = document.getElementById("question");
const reponsesElt = document.getElementById("reponses");
const messageElt = document.getElementById("message");
const vies1Elt = document.getElementById("vies1");
const vies2Elt = document.getElementById("vies2");
const animationElt = document.getElementById("animation");

function nouvellePartie() {
    vies = {1:3,2:3};
    tour = 1;
    updateVies();
    messageElt.textContent = "";
    prochaineQuestion();
}

function updateVies() {
    vies1Elt.textContent = "❤️".repeat(vies[1]);
    vies2Elt.textContent = "❤️".repeat(vies[2]);
}

function prochaineQuestion() {
    reponsesElt.innerHTML = "";
    questionCourante = questions[Math.floor(Math.random()*questions.length)];
    questionElt.textContent = `Joueur ${tour}, ${questionCourante.q}`;

    questionCourante.r.forEach(rep=>{
        const btn = document.createElement("div");
        btn.className="reponse";
        btn.textContent=rep;
        btn.addEventListener("click", () => verifierReponse(rep));
        reponsesElt.appendChild(btn);
    });
}

function verifierReponse(rep){
    const joueur = tour;
    const adversaire = joueur===1?2:1;

    if(rep === questionCourante.bonne){
        // attaque symbolique
        vies[adversaire]--;
        updateVies();
        messageElt.textContent = `Joueur ${joueur} a frappé !`;
        lancerAnimation(joueur,adversaire);
    } else {
        // mauvaise réponse => perd une vie
        vies[joueur]--;
        updateVies();
        messageElt.textContent = `Joueur ${joueur} s'est trompé !`;
    }

    // Vérifier fin de partie
    if(vies[1]<=0){
        messageElt.textContent = `Joueur 2 a gagné le duel ! 🎉`;
        reponsesElt.innerHTML = "";
        return;
    }
    if(vies[2]<=0){
        messageElt.textContent = `Joueur 1 a gagné le duel ! 🎉`;
        reponsesElt.innerHTML = "";
        return;
    }

    // Passer au tour suivant
    tour = adversaire;
    setTimeout(prochaineQuestion, 800);
}

/* ----------------- animation attaque ----------------- */
function lancerAnimation(attacker,target){
    const rayon = document.createElement("div");
    rayon.className="rayon";

    const atk = document.getElementById(`joueur${attacker}`).getBoundingClientRect();
    const tgt = document.getElementById(`joueur${target}`).getBoundingClientRect();

    rayon.style.left = atk.left + atk.width/2 + "px";
    rayon.style.top = atk.top + atk.height/2 + "px";
    rayon.style.setProperty("--dx",(tgt.left - atk.left)+"px");
    rayon.style.setProperty("--dy",(tgt.top - atk.top)+"px");

    animationElt.appendChild(rayon);
    setTimeout(()=>animationElt.removeChild(rayon),600);
}
