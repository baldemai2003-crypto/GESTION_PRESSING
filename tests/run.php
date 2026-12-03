<?php

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: clients.html");
    exit;
}

$nom = trim($_POST["nom"] ?? "");
$telephone = trim($_POST["telephone"] ?? "");
$email = trim($_POST["email"] ?? "");

$erreurs = [];

if ($nom === "") {
    $erreurs[] = "Le nom est obligatoire.";
}

$chiffres = preg_replace('/\D/', '', $telephone);

if (strlen($chiffres) < 8 || strlen($chiffres) > 15) {
    $erreurs[] = "Le numéro de téléphone est invalide.";
}

if ($email !== "" && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $erreurs[] = "L'adresse email est invalide.";
}

?>

<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Résultat - Gestion de Pressing</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>

    <header>
        <h1>Gestion de Pressing</h1>
    </header>

    <main>
        <section>

            <?php if (!empty($erreurs)): ?>

            <h2>Erreur lors de l'ajout</h2>

            <?php foreach ($erreurs as $erreur): ?>
            <p><?= htmlspecialchars($erreur, ENT_QUOTES, 'UTF-8') ?></p>
            <?php endforeach; ?>

            <?php else: ?>

            <h2>Vérification réussie</h2>

            <p>Les informations du client ont été reçues.</p>
            <p>Nom : <?= htmlspecialchars($nom, ENT_QUOTES, 'UTF-8') ?></p>
            <p>Téléphone : <?= htmlspecialchars($telephone, ENT_QUOTES, 'UTF-8') ?></p>
            <p>Email : <?= htmlspecialchars($email, ENT_QUOTES, 'UTF-8') ?></p>

            <p>Attention : aucune base de données n'est configurée. Le client n'est donc pas enregistré de façon
                permanente.</p>

            <?php endif; ?>

            <p><a href="clients.html">Retour aux clients</a></p>

        </section>
    </main>

</body>

</html>