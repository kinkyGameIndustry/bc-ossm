# BC OSSM 0.3.11 demo

A separate variant to show BC OSSM to a room. It contains everything of 0.3.11 beta plus a Demo tab.

- Players send **ossm-link** by whisper or in the room chat and get a private link by whisper. They control the machine in their browser, without an add-on or a code.
- **ossm-link-help**, **ossm-addon-help** and **ossm-install** give explanations, always by whisper.
- Newcomers can get an introduction. You can change the text or turn it off.
- Guests take turns, within your own limits.
- A webcam or a network camera (RTSP, with a small helper on your computer).

New in 0.3.11: guests see the controls in the unit of your OSSM, millimeters or percent. That needs test firmware on the OSSM that is not released yet; with released firmware everything shows in percent, as before.

The demo runs only after you select Start demo, and ends when you leave the room or press STOP.

## Install

1. Stop motion, verify standstill and disconnect before switching builds.
2. Disable every other BC OSSM script. Only enable one copy.
3. [Install 0.3.11 demo](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.11-demo/BCOSSM.user.js) in Tampermonkey or Violentmonkey and reload Bondage Club R135.

To go back, disable this script, enable [0.3.10 demo](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.10-demo/BCOSSM.user.js) and reload.

[Guide](GUIDE-DEMO.txt) · [Camera helper](OSSM-camera.command)

**Privacy.** Connections are direct: guests can see your IP address and you can see theirs.

For consenting adults only. Everyone in the room can get the controls: set low limits, stay with the machine and keep a physical emergency stop within reach. Tested with a simulator, not physical hardware or live multiplayer.
