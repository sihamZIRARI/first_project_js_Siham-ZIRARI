// Premier projet JavaScript
// 1 - Consignes générales
// - Créer un dossier nommé : first_project_js_firstName_lastName.
// - Créer un dépôt GitHub portant le même nom que le dossier.
// - Respecter la structure des dossiers demandée.
// - Travail individuel.
// - Effectuer au minimum 10 commits.
// - Délai de réalisation : une journée.
// - Utiliser les classes, les objets, les tableaux, les fonctions, les prompts, etc.
// 2 - Objectif du projet
// Créer un programme JavaScript qui simule la connexion à un compte bancaire, en utilisant uniquement la console pour interagir avec l'utilisateur.
// 3 - Fonctionnalités demandées
// A. Création et gestion du compte
// Permettre à l'utilisateur, à l'aide de prompt(), de choisir entre trois options :
// - Créer un compte (Sign Up).
// - Se connecter (Log In).
// - Changer le mot de passe (Change Password).
// Si l'utilisateur saisit uniquement le mot exit, il quitte le processus en cours et revient à la question du choix.
// B. Création d'un compte (Sign Up)
// Si l'utilisateur choisit de créer un compte, il doit saisir les informations suivantes :

// 1. Nom complet (Full Name)
// - Vérifier l'absence d'espaces au début et à la fin du nom.
// - La première lettre doit être en majuscule.
// - Après chaque espace, la première lettre du mot suivant doit également être en majuscule.
// - Toutes les autres lettres doivent être en minuscules.
// - Ne pas enregistrer le nom s'il contient moins de 5 caractères (sans compter les espaces).
// - Refuser le nom s'il contient des chiffres, des caractères spéciaux comme @ ou d'autres caractères similaires.
// 2. Adresse e-mail (Email)
// - Vérifier l'absence d'espaces au début et à la fin.
// - Convertir toutes les lettres en minuscules.
// - Refuser l'adresse e-mail si elle contient des espaces au milieu.
// - Refuser l'adresse e-mail si elle contient moins de 10 caractères (sans compter les espaces).
// - Vérifier qu'elle contient exactement un seul symbole @.
// - Vérifier que l'adresse e-mail est unique (elle ne doit pas déjà exister dans la base de données).
// 3. Âge (Age)
// - Vérifier l'absence d'espaces au début, à la fin et au milieu.
// - Vérifier que seuls des chiffres sont saisis.
// - Refuser l'âge si le champ est vide ou s'il contient 3 chiffres ou plus.
// 4. Mot de passe (Password)
// - Vérifier l'absence d'espaces au début et à la fin.
// - Refuser le mot de passe s'il contient des espaces au milieu.
// - Exiger au moins un caractère spécial parmi les suivants : ["@ ", "#", "-", "+", "*", "/"] (sans espace après @).
// - Exiger au minimum 7 caractères.
// 5. Confirmation du mot de passe (Password Confirmed)
// - L'utilisateur doit saisir exactement le même mot de passe une deuxième fois.
// - Si les deux mots de passe ne correspondent pas, le compte ne doit pas être créé.
// C. Connexion au compte (Log In)
// Si l'utilisateur choisit de se connecter, il doit saisir :

// 1. Adresse e-mail (Email)

// - Vérifier que l'adresse e-mail existe dans la base de données.

// 2. Mot de passe (Password)

// - Vérifier que le mot de passe saisi correspond à celui associé à l'adresse e-mail précédemment saisie.
// D. Changement du mot de passe (Change Password)
// Si l'utilisateur choisit de changer son mot de passe :

// - Il doit saisir son adresse e-mail existante dans la base de données.
// E. Après la connexion au compte
// Une fois connecté, afficher le solde bancaire de l'utilisateur (montant choisi par l'utilisateur) et lui proposer les services suivants :

// 1. Déconnexion (Logout)
// - Si l'utilisateur choisit cette option, il est déconnecté.
// - Il revient au menu principal où il peut créer un compte, se connecter ou changer son mot de passe.
// 2. Retrait d'argent (Withdraw Money)
// - L'utilisateur peut retirer le montant souhaité.
// - Le montant retiré ne doit pas dépasser le solde disponible sur son compte.
// 3. Dépôt d'argent (Deposit Money)
// - L'utilisateur peut déposer le montant souhaité.
// - Le montant du dépôt ne doit pas dépasser 1 000 dirhams.
// 4. Demander un prêt (Take a Loan)
// - L'utilisateur peut demander un prêt dont le montant ne doit pas dépasser 20 % de son solde actuel.
// - Il reçoit un bonus supplémentaire de 20 %.
// - Cependant, il perd 10 % à chaque connexion jusqu'à ce que le montant de son prêt soit atteint.
// 5. Investir (Invest)
// - L'utilisateur peut investir le montant de son choix dans la banque.
// - À chaque prochaine connexion, il reçoit 20 % de son investissement.
// - Cette opération continue jusqu'à ce qu'il récupère 120 % du montant investi (soit un gain total de 20 %).
// 6. Historique des transactions (History)

// - Permettre à l'utilisateur de consulter l'ensemble de l'historique de ses transactions.

// Remarque : Le projet doit permettre de gérer plusieurs comptes bancaires et de conserver les informations ainsi que l'historique des opérations de chaque utilisateur.