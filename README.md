# D&D Tracker - Bestiaire & Gestion d'Aventure

Ce projet est développé avec Vue.js 3 dans le cadre du cours de Programmation Web 3 (IMAC 2026). L'application permet d'explorer le bestiaire de Donjons et Dragons, de filtrer les créatures et de gérer une liste d'aventure personnalisée avec des outils de visualisation.

## 🚀 Fonctionnalités

* **Exploration du Bestiaire** : Consultation des monstres via l'API Open5e.
* **Recherche & Filtrage** :
  * Recherche textuelle dynamique par nom.
  * Tri par nom ou par Points de Vie (HP).
  * Navigation alphabétique rapide avec optimisation de pagination.
* **Gestion d'Aventure** :
  * Ajout de monstres à une liste locale par double-clic.
  * Gestion des quantités (incrémentation/décrémentation) et suppression.
* **Data-Visualisation** : Dashboard affichant un graphique de la "Force Totale" (PV × Quantité) des monstres de l'aventure.
* **Persistance** : Sauvegarde automatique de la liste d'aventure et des préférences de recherche dans le `localStorage`.
