# Installatie en verbinding

Voor je eigen machine heb je OSSM Next Gen met WebSocket v2 nodig. Een speler die alleen via de gastlink meedoet, kan meteen naar de [gastpagina](Gastpagina.md).

## De add-on laden

1. Installeer [Violentmonkey](https://violentmonkey.github.io/).
2. Open [BCOSSM.user.js](https://kinkygameindustry.github.io/bc-ossm/BCOSSM.user.js) en bevestig de installatie.
3. Herlaad [Bondage Club R135](https://bondage-europe.com/R135/BondageClub/). Het script werkt ook met www en laadt bij herladen de gepubliceerde versie.
4. Open **OSSM** rechtsonder of ga naar **Preferences → Extensions → BC OSSM**.

Gebruik je **FUSAM Addon Manager**? Zodra de catalogusvermelding beschikbaar is, kun je daar **BC OSSM · Next Gen → Browser → stable** kiezen en het spel herladen. Eén installatiemethode volstaat.

## Verbinden met je eigen machine

1. Verbind je computer met hetzelfde wifi-netwerk als de Next Gen. Open **Connection settings**.
2. Plak de volledige M5-viewerlink in **Key**. Je kunt ook **Host or IP**, **Key** en **Code** afzonderlijk invullen. De apparaatcode bestaat uit zes cijfers.
3. Kies bewust of je **Remember on this device** aanvinkt. De browser bewaart de gegevens onversleuteld. Andere add-ons op dezelfde site kunnen ze lezen. Met **Forget** verwijder je de opgeslagen gegevens.
4. Kies **Save** en **Connect**. Geef de site zo nodig toegang tot het lokale netwerk. De browser moet een lokale WebSocket vanaf de HTTPS-pagina toelaten.
5. Controleer wie de machine bedient. Als de M5 of een andere app de bediening heeft, kun je die met **Take over** overnemen.
6. Is kalibratie nodig? Maak het hele bewegingsbereik vrij en bevestig **Calibrate** twee keer. Ook tijdens kalibratie kan de machine bewegen.

Deel je M5-link, sleutel en apparaatcode met niemand. Voor een gast bestaat een [aparte uitnodiging](Gastpagina.md).

## Eerste test zonder belasting

Houd de fysieke noodstop binnen bereik. Ga een kamer binnen, laat delen en de spelmodi uit en controleer [diepte, slaglengte en snelheid](Bediening-en-patronen.md). Kies **Stay active for → 1 minute**, dan **Activate** en **Test movement for 1 second**. Controleer de echte beweging en stilstand. Kies **STOP** en daarna **Disconnect** als je klaar bent.

Lukt een stap niet? Bekijk [problemen met de verbinding of bediening](Stoppen-en-problemen.md).

[Terug naar de inhoud](Home.md)
