function jouerPlusOuMoins() {
  // BONUS 2 : Fourchette personnalisée
  let min = Number(prompt("Choisis la borne minimale :"));
  let max = Number(prompt("Choisis la borne maximale :"));

  // Vérification des bornes
  if (
    isNaN(min) || isNaN(max) || min >= max
  )  {
    alert("Bornes invalides. Le jeu va s'arrêter.");
    return;
  }

  // Génération du nombre mystère
  const nombreMystere =
    Math.floor(Math.random() * (max - min + 1)) + min;

  let tentative = 0;
  const tentativesMax = 10; // BONUS 4 : mode difficile
  let trouve = false;

  // ===============================
  // BOUCLE PRINCIPALE
  // ===============================
  while (tentative < tentativesMax && !trouve) {
    let saisie = prompt(
      `Tentative ${tentative + 1}/${tentativesMax}\nDevine le nombre entre ${min} et ${max}`
    );

    let nombre = Number(saisie);

    // BONUS 3 : Gestion des entrées invalides
    if (isNaN(nombre)) {
      alert("Ce n'est pas un nombre valide ! Essaie encore.");
      continue; // ne compte pas comme tentative
    }

    tentative++;

    if (nombre < nombreMystere) {
      alert("C'est plus !");
    } else if (nombre > nombreMystere) {
      alert("C'est moins !");
    } else {
      alert(`Bravo ! Tu as trouvé en ${tentative} tentative(s). 🎉`);
      trouve = true;
    }
  }

  // Si le joueur a perdu
  if (!trouve) {
    alert(`Dommage ! Le nombre mystère était ${nombreMystere}. 😢`);
  }

  // BONUS 1 : Rejouer
  let rejouer = prompt("Souhaites-tu rejouer ? (oui / non)").toLowerCase();

  if (rejouer === "oui") {
    jouerPlusOuMoins();
  } else {
    alert("Merci d'avoir joué ! 👋");
  }
}

jouerPlusOuMoins();