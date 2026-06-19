<?php
include 'config.php';
$requete = "SELECT * FROM baskets";
$resultat = mysqli_query($conn, $requete);
?>

<?php 
include 'config.php'; 
$requete = "SELECT * FROM baskets";
$resultat = mysqli_query($conn, $requete);

// --- COPIE CES LIGNES DE TEST ICI ---
if (!$resultat) {
    echo "<h2 style='color:red'>Erreur SQL : " . mysqli_error($conn) . "</h2>";
} elseif (mysqli_num_rows($resultat) == 0) {
    echo "<h2 style='color:orange'>La connexion marche, mais ta table 'baskets' est VIDE !</h2>";
} else {
    echo "<h2 style='color:green'>Connexion réussie : " . mysqli_num_rows($resultat) . " produits trouvés.</h2>";
}
// --- FIN DU TEST ---
?>


<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SneakShop — Les meilleures sneakers</title>
  <meta name="description" content="SneakShop, boutique en ligne de sneakers tendance : Nike, Adidas, Jordan, Puma et plus." />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- ============ NAVBAR ============ -->
  <header class="navbar">
    <div class="nav-container">
      <a href="#" class="logo">Sneak<span>Shop</span></a>

      <nav class="nav-links" id="navLinks">
        <a href="#hero">Accueil</a>
        <a href="#produits">Produits</a>
        <a href="#promo">Promotions</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="nav-actions">
        <button class="cart-btn" id="cartBtn" aria-label="Ouvrir le panier">
          🛒
          <span class="cart-count" id="cartCount">0</span>
        </button>
        <button class="burger" id="burger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- ============ HERO ============ -->
  <section class="hero" id="hero">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <h1>Découvrez les <span class="accent">meilleures sneakers</span></h1>
      <p>Style, confort et performance. Les modèles les plus iconiques au meilleur prix.</p>
      <a href="#produits" class="btn-primary">Acheter maintenant</a>
    </div>
  </section>

  <!-- ============ PROMO BANNER ============ -->
  <section class="promo" id="promo">
    <div class="promo-inner">
      <h2>-30% sur les nouvelles collections</h2>
      <p>Profitez d'offres exclusives pour une durée limitée.</p>
    </div>
  </section>

  <!-- ============ PRODUITS ============ -->
  <section class="products-section" id="produits">
    <div class="section-header">
      <h2>Notre sélection</h2>
      <p>Les sneakers du moment, choisies pour vous.</p>
    </div>

    <!-- Recherche & filtres -->
   <div class="products-grid" id="productsGrid">
    <?php 
    if (!$resultat) {
        echo "<p style='color:red;'>Erreur SQL : " . mysqli_error($conn) . "</p>";
    } elseif (mysqli_num_rows($resultat) == 0) {
        echo "<p style='color:orange;'>La connexion fonctionne, mais il n'y a AUCUNE basket dans la table 'baskets'.</p>";
    } else {
        while($row = mysqli_fetch_assoc($resultat)) { 
            ?>
            <div class="product-card">
                <h3><?php echo $row['nom']; ?></h3>
                <p>Marque : <strong><?php echo $row['marque']; ?></strong></p>
                <p class="price"><?php echo $row['prix']; ?> $</p>
                <p>Stock : <?php echo $row['stock']; ?></p>
                <button class="add-to-cart">Ajouter au panier</button>
            </div>
            <?php 
        }
    }
    ?>
</div>

    <!-- Conteneur des produits qui viennent de la base de données -->
<div class="products-grid" id="productsGrid">
    <?php while($row = mysqli_fetch_assoc($resultat)) { ?>
        
        <div class="product-card">
            <h3><?php echo $row['nom']; ?></h3>
            <p>Marque : <strong><?php echo $row['marque']; ?></strong></p>
            <p class="price"><?php echo $row['prix']; ?> $</p>
            <p>Stock : <?php echo $row['stock']; ?></p>
            <button class="add-to-cart">Ajouter au panier</button>
        </div>

    <?php } ?>
</div>
  </section>

  <!-- ============ FOOTER ============ -->
  <footer id="contact">
    <div class="footer-grid">
      <div>
        <h3 class="logo">Sneak<span>Shop</span></h3>
        <p>La référence sneakers depuis 2025.</p>
      </div>
      <div>
        <h4>Contact</h4>
        <p>12 rue des Sneakers, 75000 Paris</p>
        <p>contact@sneakshop.fr</p>
      </div>
      <div>
        <h4>Suivez-nous</h4>
        <div class="socials">
          <a href="#" aria-label="Instagram">📸</a>
          <a href="#" aria-label="Twitter">🐦</a>
          <a href="#" aria-label="Facebook">📘</a>
          <a href="#" aria-label="TikTok">🎵</a>
        </div>
      </div>
    </div>
    <div class="copyright">© 2025 SneakShop — Tous droits réservés.</div>
  </footer>

  <!-- ============ PANIER (drawer) ============ -->
  <aside class="cart-drawer" id="cartDrawer">
    <div class="cart-header">
      <h3>Mon panier</h3>
      <button id="closeCart" aria-label="Fermer">✕</button>
    </div>
    <div class="cart-items" id="cartItems"></div>
    <div class="cart-footer">
      <div class="cart-total">Total : <span id="cartTotal">0,00 €</span></div>
      <button class="btn-primary" id="checkoutBtn">Commander</button>
    </div>
  </aside>
  <div class="overlay" id="overlay"></div>

  <!-- Notification toast -->
  <div class="toast" id="toast"></div>

  <script src="script.js"></script>
</body>
</html>