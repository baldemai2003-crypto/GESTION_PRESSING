document.addEventListener("DOMContentLoaded", function () {

    

    const statuts = [
        "En attente",
        "En traitement",
        "Terminée",
        "Récupérée"
    ];


    const formulaires = document.querySelectorAll("form");

    formulaires.forEach(function (formulaire) {

        const telephone = formulaire.querySelector("#telephone");

        if (!telephone) {
            return;
        }

        formulaire.addEventListener("submit", function (event) {

            const numero = telephone.value.trim();
            const chiffres = numero.replace(/\D/g, "");

            if (chiffres.length < 8 || chiffres.length > 15) {

                event.preventDefault();

                alert("Veuillez saisir un numéro de téléphone valide.");

                telephone.focus();

                return;
            }

            const confirmation = confirm(
                "Voulez-vous vraiment ajouter ce client ?"
            );

            if (!confirmation) {
                event.preventDefault();
            }

        });

    });

    

    

    const tableaux = document.querySelectorAll("table");

    tableaux.forEach(function (tableau) {

        const corpsTableau = tableau.querySelector("tbody");

        if (!corpsTableau) {
            return;
        }

        
        const recherche = document.createElement("input");

        recherche.type = "text";
        recherche.placeholder = "Rechercher une commande...";
        recherche.setAttribute(
            "aria-label",
            "Rechercher une commande"
        );

        
        const filtreStatut = document.createElement("select");

        filtreStatut.setAttribute(
            "aria-label",
            "Filtrer par statut"
        );

        const optionToutes = document.createElement("option");

        optionToutes.value = "";
        optionToutes.textContent = "Tous les statuts";

        filtreStatut.appendChild(optionToutes);

        
        const statutsExistants = Array.from(corpsTableau.rows)
            .filter(ligne => ligne.cells.length >= 6)
            .map(ligne => ligne.cells[5].textContent.trim());

        const listeStatuts = [...new Set([
            ...statuts,
            ...statutsExistants
        ])];

        listeStatuts.forEach(function (statut) {

            const option = document.createElement("option");

            option.value = statut.toLowerCase();
            option.textContent = statut;

            filtreStatut.appendChild(option);

        });

        
        const controles = document.createElement("div");

        controles.style.display = "flex";
        controles.style.flexWrap = "wrap";
        controles.style.gap = "10px";
        controles.style.marginBottom = "15px";

        controles.appendChild(recherche);
        controles.appendChild(filtreStatut);

        tableau.parentNode.insertBefore(controles, tableau);

    
        function filtrerCommandes() {

            const texte = recherche.value.toLowerCase().trim();
            const statutChoisi = filtreStatut.value;

            Array.from(corpsTableau.rows).forEach(function (ligne) {

                const contenu = ligne.textContent.toLowerCase();

                const statut = ligne.cells[5]
                    ? ligne.cells[5].textContent.trim().toLowerCase()
                    : "";

                const correspondRecherche =
                    contenu.includes(texte);

                const correspondStatut =
                    statutChoisi === "" || statut === statutChoisi;

                ligne.style.display =
                    correspondRecherche && correspondStatut
                        ? ""
                        : "none";

            });

        }


        recherche.addEventListener("input", filtrerCommandes);

        filtreStatut.addEventListener("change", filtrerCommandes);

    });

});