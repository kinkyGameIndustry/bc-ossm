# Installation and connection

Got a private link? You need nothing: see [the guest page](Guest-page.md).

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/).
2. **Tampermonkey in Chrome, Edge, Brave or Opera:** open the **Details** of the extension and turn on **Allow User Scripts** (or **Developer mode**).
3. Open [BCOSSM.user.js](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.12-beta/BCOSSM.user.js) and confirm. Turn off other copies of BC OSSM.
4. Reload [Bondage Club R135](https://bondage-europe.com/R135/BondageClub/). **OSSM** is at the bottom right.

No button? Check the address (`/R135/BondageClub/`) and that the script is on.

## Connect

You need an OSSM Next Gen with WebSocket v2, on the same Wi-Fi.

1. Select **Find local OSSM**, or open **Address or M5 link**.
2. Paste the M5 link into **Key**, or enter host, key and code. Select **Save**, then **Connect**. Allow local network access.
3. In use by the M5? **Control together** shares it, **Take over** pauses it.
4. Clear the full travel and select **Calibrate** twice.

**Firefox** blocks this connection. Chrome or Edge is simpler; otherwise set `network.websocket.allowInsecureFromHTTPS` to `true` in `about:config`, which applies to every website.

Key and code are stored unencrypted in this browser. **Forget** deletes them.

## First test, unloaded

Enter a room with modes and sharing off. Set low limits, **Active for → 1 min**, **Activate**, **Test for 1 second**. Check that it stops. Then **STOP** and **Disconnect**.

[Back to contents](Home.md)
