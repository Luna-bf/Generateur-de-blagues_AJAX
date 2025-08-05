// Mes éléments HTML
const elements = {
    jokeType: document.querySelector('select'),
    getJokeBtn: document.getElementById('get-joke'),
    jokePara: document.getElementById('joke'),
    getAnswerBtn: document.getElementById('get-answer'),
    answerPara: document.getElementById('answer'),
}


document.addEventListener('DOMContentLoaded', function () {

    getAJoke(); // La fonction est appelée dès que le DOM est chargé
})

// getAJoke()
function getAJoke() {

    fetch('./blague.json')
        .then(function (resp) {

            return resp.json();
        })
        .then(function (data) {

            elements.getJokeBtn.addEventListener('click', function (e) {
                e.preventDefault(); // Pour que la page ne se recharge pas

                const getJokeType = elements.jokeType.value; // Je récupère la valeur de l'élément jokeType et le stocke dans une variable
                const jokesArray = []; //Tableau vide qui va contenir les blagues d'un type précis (ex : toutes les blagues de type "dev")
                let randomJoke = '';

                const spanElement = document.createElement('span');

                //Je fais une boucle pour parcourir le tableau data
                data.forEach(function (joke) {

                    //Si la valeur de getJokeType est égale au type de l'élément joke (élément parcouru lors du tour de boucle)...
                    if (getJokeType === joke.type) {

                        jokesArray.push(joke); // Alors je range cet élément dans le tableau jokesArray

                    } else if (getJokeType === 'aleatoire') { // Sinon si le type sélectionné est "aleatoire"...

                        jokesArray.push(joke); // Je range l'élément dans le tableau, cela finira par ranger tout le tableau data dans jokesArray car je ne vérifie pas le type de la blague
                    }
                })

                // console.log(jokesArray); // Renvoie toutes les blagues du type sélectionné

                // Je fais ça en dehors de la boucle sinon la blague aléatoire sera générée plusieurs fois

                /*
                    Je veux un index aléatoire contenu dans le tableau jokesArray (contenant toutes les blagues d'un type sélectionné),
                    je déclare le nom de mon tableau (jokesArray) suivi de la méthode "Math.floor()" qui permet de renvoyer un nombre 
                    entier. A l'intérieur des parenthèses, je déclare la méthode "Math.random()" qui retourne un nombre aléatoire dans 
                    une intervale donnée, ici la longueur de jokesArray.

                    TL;DR: J'utilise Math.floor() combiné avec Math.random() pour renvoyer un index aléatoire du tableau jokesArray
                */
                randomJoke = jokesArray[Math.floor(Math.random() * jokesArray.length)]; // Je renvoie un objet contenant toutes les informations de la blague générée

                /*
                    Je déclare que je veux uniquement le texte de la blague (contenu dans la clé "joke") et j'utilise JSON.stringify 
                    pour convertir la valeur de cette clé en string (ne pas le faire renvoie [object Object]).
                    Enfin, je range ça dans un paragraphe.
                */
                elements.jokePara.textContent = JSON.stringify(randomJoke.joke);

                // console.log(randomJoke);
                // console.log(elements.jokePara);

                elements.getAnswerBtn.classList.remove('d-none'); //Quand la question est affichée, je retire la propriété "display: 'none'" du bouton affichant la réponse


                //Demander à Henry si c'est correct de ranger un eventListener dans un autre eventListener
                //eventListener pour getAnswerBtn (la réponse)
                elements.getAnswerBtn.addEventListener('click', function (e) {

                    e.preventDefault(); // Pour que la page ne se recharge pas

                    elements.answerPara.textContent = JSON.stringify(randomJoke.answer); // Je fais la même chose que pour l'élément jokePara
                    elements.getAnswerBtn.classList.add('d-none'); //Une fois la réponse affichée, je cache le btn avec "display: 'none'"
                })

                // Switch pour changer l'icône affichée dans le span selon le type de la blague
                switch (getJokeType) {

                    case 'global':
                        spanElement.classList.add('fa-solid', 'fa-lightbulb');
                        elements.jokePara.prepend(spanElement);
                        break;

                    case 'dev':
                        spanElement.classList.add('fa-solid', 'fa-file-code');
                        elements.jokePara.prepend(spanElement);
                        break;

                    case 'blondes':
                        spanElement.classList.add('fa-solid', 'fa-blender');
                        elements.jokePara.prepend(spanElement);
                        break;

                    case 'beauf':
                        spanElement.classList.add('fa-solid', 'fa-beer-mug-empty');
                        elements.jokePara.prepend(spanElement);
                        break;

                    case 'aleatoire':
                        spanElement.classList.add('fa-solid', 'fa-circle-question');
                        elements.jokePara.prepend(spanElement);
                        break;
                }
                
                elements.answerPara.textContent = ''; // Je vide le contenu de mon élément answerPara
            })
        })
}