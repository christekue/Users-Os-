<?php
require_once 'config.php';

// Initialiser la session sécurisée
initSecureSession();

// Détruire toutes les données de session
session_unset();
session_destroy();

// Supprimer le cookie de session
if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time() - 3600, '/');
}

// Rediriger vers la page de connexion avec un message
header('Location: login.php?message=logout_success');
exit();
?>