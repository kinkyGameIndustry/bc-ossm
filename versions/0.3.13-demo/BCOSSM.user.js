// ==UserScript==
// @name         BC OSSM · Demo · 0.3.13
// @namespace    https://github.com/kinkyGameIndustry/bc-ossm
// @version      0.3.13
// @description  Shows BC OSSM to a room: link guests without a code, in Bondage Club R135
// @author       kinkyGameIndustry
// @homepageURL  https://github.com/kinkyGameIndustry/bc-ossm
// @supportURL   https://github.com/kinkyGameIndustry/bc-ossm/issues
// @downloadURL  https://kinkygameindustry.github.io/bc-ossm/versions/0.3.13-demo/BCOSSM.user.js
// @updateURL    https://kinkygameindustry.github.io/bc-ossm/versions/0.3.13-demo/BCOSSM.user.js
// @match        https://bondage-europe.com/R135/BondageClub/*
// @match        https://www.bondage-europe.com/R135/BondageClub/*
// @run-at       document-end
// @grant        none
// @noframes
// ==/UserScript==

// The add-on itself waits for the game and ignores a second copy, such as the one from FUSAM.
(function(){
  'use strict';
  const script=document.createElement('script');
  // The minute in the address keeps the browser from using an older copy
  script.src='https://kinkygameindustry.github.io/bc-ossm/versions/0.3.13-demo/BCOSSM.js?t='+Math.floor(Date.now()/60000);
  script.onerror=()=>console.error('BC OSSM could not be loaded. Reload the game to try again.');
  document.head.append(script);
})();
