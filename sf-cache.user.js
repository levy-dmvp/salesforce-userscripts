// ==UserScript==
// @name         SF Vider le cache Lightning
// @namespace    https://github.com/levy-dmvp/salesforce-userscripts
// @version      0.1.0
// @author       Levy Naly
// @description  Fiche Salesforce pas à jour après un déploiement : vide la copie locale des mises en page, puis recharge (menu Tampermonkey ou Alt+Maj+R)
// @match        https://*.lightning.force.com/*
// @updateURL    https://raw.githubusercontent.com/levy-dmvp/salesforce-userscripts/main/sf-cache.user.js
// @downloadURL  https://raw.githubusercontent.com/levy-dmvp/salesforce-userscripts/main/sf-cache.user.js
// @grant        GM_registerMenuCommand
// @noframes
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  // Base IndexedDB où Lightning garde les mises en page ; un simple rechargement ne la vide pas.
  const BASE = 'actions';

  function ouvrir(nom) {
    return new Promise((resolve, reject) => {
      const requete = indexedDB.open(nom);
      requete.onsuccess = () => resolve(requete.result);
      requete.onerror = () => reject(requete.error);
    });
  }

  async function vider(nom) {
    // open() créerait une base vide si elle n'existe pas.
    const existe = (await indexedDB.databases()).some((base) => base.name === nom);
    if (!existe) return;

    const db = await ouvrir(nom);
    try {
      const stores = [...db.objectStoreNames];
      if (!stores.length) return;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(stores, 'readwrite');
        tx.oncomplete = resolve;
        tx.onabort = () => reject(tx.error);
        stores.forEach((store) => tx.objectStore(store).clear());
      });
    } finally {
      db.close();
    }
  }

  async function viderEtRecharger() {
    try {
      await vider(BASE);
      location.reload();
    } catch (erreur) {
      alert(`Cache Lightning non vidé : ${erreur}`);
    }
  }

  GM_registerMenuCommand('Vider le cache Lightning et recharger', viderEtRecharger);

  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyR') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat) viderEtRecharger();
    }
  }, true);
})();
