# Stoppen en problemen oplossen

**Bij onverwachte beweging of twijfel over stilstand gebruik je de fysieke noodstop.** Een softwareopdracht kan mislukken. Controleer de machine zelf, vooral als de verbinding wegvalt.

## Welke knop heb ik nodig?

| Knop | Wat gebeurt er? |
| --- | --- |
| **STOP** of **Escape** bij de eigenaar | Vraagt een volledige stop aan en trekt gedeelde bediening, camera en chat in. Controleer de stilstand. Voor herstart kan opnieuw kalibreren nodig zijn. |
| **Pause** | Onderbreekt de beweging. Alleen de host kan opnieuw activeren. |
| **Stop motion** of **STOP** bij de gast | Annuleert de eigen opdrachten. Andere spelers of spelacties kunnen nog beweging veroorzaken. Bij annulering van een lopende handmatige verplaatsing wordt een volledige apparaatstop aangevraagd. |
| Reactie **Stop machine** | Vraagt ook buiten een beurt een volledige apparaatstop aan. De eigenaar kan met **STOP** ook alle gedeelde toegang beëindigen. |
| **Stop sharing** of **Revoke** | Beëindigt respectievelijk het delen in de kamer of de privésessie. Spelmodi kunnen actief blijven. |
| **Disconnect** | Verbreekt de verbinding en beëindigt de positie-updates. Controleer eerst of de machine stilstaat. |

**Requested** toont wat de add-on heeft gevraagd. **Reported** toont de terugmelding van de machine. Een oranje waarschuwing betekent dat de beweging afwijkt, bijvoorbeeld tijdens het afremmen. Bij **Still moving** is er nog beweging gemeld. Bij een verbroken verbinding kan de actuele toestand onbekend zijn.

## Veelvoorkomende problemen

| Probleem | Controle |
| --- | --- |
| Geen OSSM-knop | Controleer de [installatie](Installatie-en-verbinding.md), het domein en R135. Herlaad het spel en kijk bij **Preferences → Extensions**. |
| Verbinden mislukt | Controleer hetzelfde wifi-netwerk, host, sleutel, zescijferige apparaatcode, firmware met WebSocket v2 en lokale netwerktoegang in de browser. |
| **Activate** werkt niet | Open het spel op de voorgrond, ga een kamer binnen en controleer verbinding en bediening. Gebruik zo nodig **Take over** of kalibreer met vrij bewegingsbereik. De slag mag de diepte niet overschrijden. |
| Handmatige positie ontbreekt | Controleer of het apparaat dit ondersteunt, het maximum minstens 2% is en de host **Allow manual position** toestaat. |
| Een speler kan niet bedienen | Controleer versie, doelgroep, tijdelijke toegang, rechten, activeringstijd en [wie aan de beurt is](Rad-van-Fortuin.md). |
| De stemming start niet | Start delen en controleer of minstens twee patronen van het apparaat beschikbaar zijn. |
| De gast blijft wachten | Controleer de geldigheid van de uitnodiging en alle [antwoorddelen](Gastpagina.md). Sommige netwerken blokkeren directe verbindingen. |
| Na STOP blijft de overlay zichtbaar | De laatste positie kan zichtbaar blijven. Stop het verzenden met **Disconnect**. Verberg het venster lokaal met **×**. |

Blijft het probleem bestaan? Vermeld bij een [foutmelding op GitHub](https://github.com/kinkyGameIndustry/bc-ossm/issues) de versie, browser, stappen en exacte fouttekst. Verwijder eerst sleutels, codes, uitnodigingslinks, IP-adressen en herkenbare gegevens uit tekst en screenshots.

[Terug naar de inhoud](Home.md)
