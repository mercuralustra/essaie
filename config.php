<?php
$conn = mysqli_connect("localhost", "root", "", "ma_boutique");

if (!$conn) {
    die("Erreur de connexion : " . mysqli_connect_error());
}
?>