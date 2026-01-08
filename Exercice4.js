const bouton = document.getElementById('btnCouleur');       //Récupérer le bouton

const texteCouleur = document.getElementById('codeCouleur');    //récupérer le paragraphe <p>

bouton.addEventListener('click', function() {      //écouter le clic sur le bouton 

    // Pour générer une couleur aléatoire :
    const couleur = '#'+(Math.random()*0xFFFFFF<<0).toString(16) 
    //article : https://morganridel.fr/generer-des-couleurs-aleatoires-en-javascript

    //Changer la couleur de fond
    document.body.style.backgroundColor = couleur;
    //document.body = <body> du html 
    //.style = on applique un style css : ici on change la couleur du fond 
    //= couleur : on applique la couleur générée au fond de la page

    //Afficher le code couleur dans le paragraphe <p> html 
    texteCouleur.textContent = couleur;

    //créer un carré de couleur pour garder en mémoire toutes les couleurs qui sont générées
    const carre = document.createElement('div');  // div est un conteneur générique en HTML.

    //Pour styliser le carré
    carre.style.width = '50px';
    carre.style.height = '50px';
    carre.style.backgroundColor = couleur;
    carre.style.marginTop = '10px';     //ajouter un espace entre le carré et la marge en haut

    //Ajouter le carré à la page pour qu'il soit visible
    document.body.appendChild(carre);
});
