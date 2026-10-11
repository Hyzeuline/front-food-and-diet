# Food & Diet — Application mobile (front-end)

Application mobile **Food & Diet** : suivi alimentaire, journal des repas, génération de
menus personnalisés (selon régime et allergies) et analyse nutritionnelle des repas
assistée par IA.

Ce dépôt contient le client mobile. L'API se trouve dans le dépôt
[`back-food-and-diet`](../back-food-and-diet).

---

## 1. Stack technique

| Domaine              | Technologie                                              |
| -------------------- | -------------------------------------------------------- |
| Langage              | TypeScript (mode strict)                                 |
| Framework            | [Expo](https://expo.dev/) / React Native                 |
| Navigation           | Expo Router (file-based)                                 |
| Données serveur      | [TanStack React Query](https://tanstack.com/query) + persistance AsyncStorage |
| État global          | React Context API                                        |
| Styles               | Tailwind CSS + [NativeWind](https://www.nativewind.dev/) |
| Formulaires          | react-hook-form                                          |
| Internationalisation | i18next / react-i18next (fr / en)                        |
| Stockage sécurisé    | expo-secure-store (token JWT)                            |
| Tests                | Jest + Testing Library (React Native)                    |

---

## 2. Architecture

```
app/                    # Écrans — routing Expo Router (file-based)
├── auth/               # login, signup, forgot-password, reset-password
└── (tabs)/             # home, diary, profil, menu

src/
├── components/         # Composants UI (auth, diaryFood, menus, profil, shared…)
├── contexts/           # AuthContext, DietAllergiesContext + providers
├── hooks/              # Hooks métier (React Query) par domaine
├── utils/              # Fonctions pures (payloads, dates, parsing…)
├── config/             # Régimes, allergies, configuration des repas
└── types/              # Types partagés

lib/
├── axios.ts            # Instance Axios + intercepteur Bearer
└── i18n.ts             # Initialisation i18next

constants/
├── theme/              # Couleurs et styles globaux
├── storageKeys.ts      # Clés expo-secure-store
└── legal.ts            # Textes légaux

locales/                # Traductions fr / en
```

---

## 3. Prérequis

- [Node.js](https://nodejs.org/) 22+
- [pnpm](https://pnpm.io/) 9+
- Application [Expo Go](https://expo.dev/go) sur mobile, ou un émulateur
  Android / simulateur iOS
- L'API back-end démarrée (voir [`back-food-and-diet`](../back-food-and-diet))

---

## 4. Installation

```bash
# 1. Installer les dépendances
pnpm install

# 2. Créer le fichier d'environnement
cp .env.example .env
# puis renseigner EXPO_PUBLIC_API_URL (voir section suivante)
```

---

## 5. Variables d'environnement

Voir [`.env.example`](.env.example) pour le modèle.

| Variable              | Description                                    |
| --------------------- | ---------------------------------------------- |
| `EXPO_PUBLIC_API_URL` | URL de l'API back-end (utilisée en production) |

> En développement, l'URL de l'API est détectée automatiquement
> (`lib/axios.ts`) : hôte Expo, `10.0.2.2:3000` sur émulateur Android, sinon
> `localhost:3000`. `EXPO_PUBLIC_API_URL` n'est requise que pour les builds de production.

---

## 6. Lancer le projet

```bash
pnpm start        # Démarre le serveur Expo (QR code)
pnpm android      # Ouvre sur émulateur / appareil Android
pnpm ios          # Ouvre sur simulateur iOS
pnpm web          # Ouvre dans le navigateur
```

---

## 7. Qualité & tests

```bash
pnpm lint         # ESLint
pnpm typecheck    # Vérification TypeScript
pnpm test         # Tests unitaires et d'intégration
pnpm test:watch   # Mode watch
pnpm test:coverage # Couverture
```

---

## 8. Conventions & Git

- **Conventional Commits** vérifiés par commitlint + husky (`.husky/commit-msg`)
- Lint automatique au commit via lint-staged (`.husky/pre-commit`)
- Workflow GitHub Flow : branche par ticket → PR → CI bloquante → merge

---

## 9. Internationalisation

- Langues : **français** (défaut) et **anglais**
- Traductions dans `locales/fr` et `locales/en`
- Préférence de langue persistée via `expo-secure-store`

---

## 10. CI/CD

Pipeline GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) :
lint, typecheck et tests à chaque push et pull request sur `main`.

---

## 11. Builds & déploiement (EAS)

Les builds natifs sont gérés via [Expo Application Services](https://expo.dev/eas)
([`eas.json`](eas.json)).

| Profil        | Distribution | Cible                          |
| ------------- | ------------ | ------------------------------ |
| `development` | Interne      | Simulateur iOS / dev client    |
| `preview`     | Interne      | APK Android (test interne)     |
| `production`  | Store        | Android (track internal)       |

```bash
# Exemples de builds EAS
eas build --profile development --platform ios
eas build --profile preview --platform android
eas build --profile production --platform android
```
