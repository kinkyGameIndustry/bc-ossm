# Installation and connection

To connect your own machine, you need an OSSM Next Gen with WebSocket v2 firmware. Joining through a private link? Go straight to the [guest page guide](Guest-page.md).

## Install the add-on

Disable other copies of BC OSSM, including FUSAM, before enabling this beta. Choose Violentmonkey or Tampermonkey.

### Violentmonkey

1. Install [Violentmonkey](https://violentmonkey.github.io/).
2. Open [BCOSSM.user.js](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.12-beta/BCOSSM.user.js) and confirm installation.
3. Reload [Bondage Club R135](https://bondage-europe.com/R135/BondageClub/). The script also works with www and loads the published version on each reload.
4. Open **OSSM** in the bottom right corner or go to **Preferences → Extensions → BC OSSM**.

### Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. **Chrome, Edge, Brave or Opera only:** allow userscripts. Open `chrome://extensions` (`edge://extensions` in Edge), select **Details** for Tampermonkey and turn on **Allow User Scripts**. If that option is missing, turn on **Developer mode** on the extensions page.
3. Open [BCOSSM.user.js](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.12-beta/BCOSSM.user.js) and select **Install**.
4. Reload [Bondage Club R135](https://bondage-europe.com/R135/BondageClub/) and open **OSSM** in the bottom right corner.

If you also have Violentmonkey in this browser, turn the script off there.

### Rollback

[Follow the rollback steps](../README.md) to return to a previous version.

### The OSSM button does not appear

- Check that the address starts with `https://www.bondage-europe.com/R135/BondageClub/` or the same address without `www`. The add-on does not load in other game versions.
- Check in Violentmonkey or Tampermonkey that **BC OSSM · Next Gen** is turned on.
- With Tampermonkey, check step 2 again and reload the game.

Settings are stored per browser and per address. After switching browsers, or between the address with and without `www`, enter your connection details again.

## Connect your machine

1. Join the same Wi-Fi network as your Next Gen. Select **OSSM → Find local OSSM** to check ossm.local, or choose **Enter address or M5 link**.
2. Paste the complete M5 viewer link into **Key**, or enter **Host or IP**, **Key** and the six-digit device **Code** separately.
3. Decide whether to select **Remember on this device**. The browser stores these details unencrypted. Other add-ons on the same site can read them. Select **Forget** to delete saved details.
4. Select **Save**, then **Connect** or **Connect locally**. The local button appears after a compatible reply. Allow local network access if prompted. Your browser must permit a local WebSocket connection from the HTTPS page. **Firefox** blocks this by default, with any userscript manager: set `network.websocket.allowInsecureFromHTTPS` to `true` in `about:config`. This applies to every website and makes Firefox less strict, so Chrome or Edge is simpler.
5. Check who has control. If the M5 or another app is in control, select **Take over** when ready.
6. If calibration is required, clear the entire travel range and select **Calibrate** twice. The machine can move during calibration.

Keep the M5 link, key and device code private. Use a [guest invitation](Guest-page.md) to share control.

## Run an unloaded test

Keep the physical emergency stop within reach. Enter a room with sharing and game modes off. Check [depth, stroke length and speed](Controls-and-patterns.md). Select **Stay active for → 1 minute**, then **Activate** and **Test movement for 1 second**. Watch the machine and verify that it stops. When finished, select **STOP**, then **Disconnect**.

If a step fails, see [Stopping and troubleshooting](Stopping-and-troubleshooting.md).

[Back to contents](Home.md)
