Feature: Navigation et fonctionnalités SeventhStores

  Background:
    Given je suis sur la page d'accueil de SeventhStores
    And j'accepte les cookies et ferme la newsletter si elle apparait

  Scenario: 1. Navigation Menu Latéral
    When je clique sur le bouton "Menu"
    And je sélectionne "Shop Seventh" dans le menu déroulant
    Then je devrais être sur la page de collection "Seventh"

  Scenario: 2. Vérification du Panier (Tiroir)
    When je clique sur l'icône du panier
    Then je devrais voir le tiroir "Shopping Bag" s'ouvrir
    And je devrais voir le message "Your bag is currently empty."

  Scenario: 3. Page de Connexion
    When je clique sur l'icône utilisateur
    Then je devrais voir le champ "Email"

  Scenario: 4. Page de Wishlist
    When je clique sur l'icône cœur (Wishlist)
    Then je devrais voir la page "My Wishlist"
    And je devrais voir le texte "There's nothing here yet"