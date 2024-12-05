
# Pictionis

Pictionis est une application mobile multi-plateformes (**Android/iOS**) inspirée des jeux de dessin collaboratifs tels que *"Pictionary"* ou *"Draw Something"*. Elle permet à plusieurs utilisateurs de jouer ensemble, d'échanger via un système de chat en temps réel, et de se connecter ou s'inscrire grâce à Firebase.

---

## Pour commencer

### Pré-requis

- **Node.js** (version 16 ou supérieure) et **npm**
  ```bash
  node -v
  npm -v
  ```
- **Expo CLI**, installez-le globalement avec :
  ```bash
  npm install -g expo-cli
  ```
- Un émulateur Android ou iOS :
  - **Android Studio** pour Android
  - **Xcode** pour iOS
- Si vous êtes sous Windows, configurez **WSL Ubuntu 22.04** :
  ```bash
  wsl --install
  ```

---

## Installation

1. Il faut se mettre au bon endroit dans le projet : 
   ```bash

   cd pictionis
   ```
2. Installez les dépendances nécessaires :
   ```bash
   npm i 
   ```
3. Configurez Firebase :
   - Créez un projet dans la console Firebase.
   - Placez ces fichiers dans leurs dossiers respectifs.
4. Configurez le fichier Firebase dans `src/config/firebaseConfig.ts` 

## Démarrage

Pour démarrer le projet, exécutez la commande suivante dans votre terminal :

```bash
npx expo start
```

Vous pouvez ensuite :  
- Utiliser **Expo Go** pour scanner le QR code affiché dans le terminal.  
- Tester l'application sur un émulateur Android/iOS.

---

## Structure du projet

Voici la structure générale du projet :

```plaintext
pictionis/
├── assets/                # Contient les fichiers graphiques (icônes, images, etc.)
├── src/
│   ├── config/            # Configuration Firebase
│   ├── screens/           # Pages principales de l'application
│   │   ├── HomePage.tsx   # Page d'accueil
│   │   ├── Login.tsx      # Page de connexion
│   │   ├── Register.tsx   # Page d'inscription
│   │   ├── GameLobby.tsx  # Liste des salons de jeu
│   │   ├── GameRoom.tsx   # Salon de jeu
│   │   └── GamePlay.tsx   # Interface principale de jeu
├── package.json           # Gestion des dépendances
├── tsconfig.json          # Configuration TypeScript
```

---

## Fabriqué avec

- **React Native**  
- **Expo CLI** 
- **Firebase** :
  - Firebase Authentication pour la gestion des utilisateurs.  
  - Firebase Realtime Database pour la synchronisation des données en temps réel.

---



