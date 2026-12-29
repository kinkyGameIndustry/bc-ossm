# BC OSSM · Next Gen beta 0.3.12

BC OSSM mirrors supported interactions between your Bondage Club character and other players on a real OSSM Next Gen fuck machine. Choose which interactions trigger movement and set your own speed, depth and stroke length limits. You can also let the whole room, friends or one invited player control the machine, with patterns, sensation, manual position, a voluntary queue, a wheel of fortune, votes and reactions. Use beta 0.3.12 on both sides for shared control.

[User guide](wiki/Home.md) · [Wheel of Fortune](wiki/Wheel-of-Fortune.md) · [Stopping and troubleshooting](wiki/Stopping-and-troubleshooting.md)

## Editions for R135

| Version | Beta | Demo |
| --- | --- | --- |
| 0.3.12 | [Install](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.12-beta/BCOSSM.user.js) · [Guide](versions/0.3.12-beta/README.md) | [Install](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.12-demo/BCOSSM.user.js) · [Guide](versions/0.3.12-demo/README.md) |
| 0.3.11 | [Install](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.11-beta/BCOSSM.user.js) | [Install](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.11-demo/BCOSSM.user.js) |

Enable one edition at a time. The standard loader below uses beta 12. The demo gives people in the room a way to request a link. Before sharing your screen, check the personal message settings and stream mode.

## Installation

Choose one of these ways. They all load the same add-on and always use the current version after a reload.

### Violentmonkey

1. Install [Violentmonkey](https://violentmonkey.github.io/) in your browser.
2. Open [**BCOSSM.user.js**](https://kinkygameindustry.github.io/bc-ossm/BCOSSM.user.js) and confirm the installation.
3. Reload Bondage Club R135.

### Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. In Chrome, Edge, Brave or Opera, open the extension's **Details** page and turn on **Allow User Scripts**. If that option is missing, turn on **Developer mode** on the extensions page.
3. Open [**BCOSSM.user.js**](https://kinkygameindustry.github.io/bc-ossm/BCOSSM.user.js) and select **Install**.
4. Reload Bondage Club R135.

Use only one userscript manager for BC OSSM. See the [installation guide](wiki/Installation-and-connection.md) if the **OSSM** button does not appear.

### FUSAM Addon Manager

Once [the catalog request](https://gitlab.com/Sidiousious/bc-addon-loader/-/merge_requests/88) is accepted and published, search for **BC OSSM · Next Gen**, select **Browser → stable** and reload Bondage Club R135.

## Device setup

Open **OSSM** in the bottom right corner or go to **Preferences → Extensions → BC OSSM**. Follow the [operating instructions](GUIDE.txt). Compatible Next Gen firmware with WebSocket v2 and local network access are required. The add-on supports R135 on bondage-europe.com with or without www.

**Position visibility.** While connected in a room, the add-on broadcasts position, depth and stroke to the room even after STOP. Disconnect to end these updates. STOP revokes control, camera and chat.

For consenting adults only. Test unloaded and keep a physical emergency stop within reach. Software stops can fail. The add-on has been tested with simulated game events and a virtual machine. Physical hardware and live multiplayer operation remain unverified.
