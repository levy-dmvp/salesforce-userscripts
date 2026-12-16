# Salesforce userscripts

Scripts [Tampermonkey](https://www.tampermonkey.net/) pour Salesforce Lightning.

## Vider le cache Lightning (`sf-cache.user.js`)

Après le déploiement d'une mise en page, une fiche peut garder l'ancienne présentation même après un
rechargement : Lightning la relit dans une base locale du navigateur (IndexedDB, base `actions`).

Sur la fiche concernée, **Alt+Maj+R**, ou menu Tampermonkey → « Vider le cache Lightning et recharger » :
le script vide cette base, puis recharge la page. Aucune donnée Salesforce n'est modifiée et la session
reste ouverte.

### Installation

1. Installer l'extension [Tampermonkey](https://www.tampermonkey.net/).
2. Ouvrir
   [sf-cache.user.js](https://raw.githubusercontent.com/levy-dmvp/salesforce-userscripts/main/sf-cache.user.js)
   et cliquer « Installer ». Tampermonkey vérifie ensuite lui-même les nouvelles versions.
3. Recharger les onglets Salesforce déjà ouverts.

Le script s'active sur `https://*.lightning.force.com/*`, production et sandbox.

### Publier une nouvelle version

Incrémenter `@version` dans l'en-tête, puis pousser sur `main`. Sans changement de `@version`,
Tampermonkey ne propose pas la mise à jour.
