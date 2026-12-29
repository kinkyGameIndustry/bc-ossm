# BC OSSM 0.3.11 beta

Everything of 0.3.10 beta, plus units you can choose and support for the M5 remote.

- **Millimeters or percent.** Depth, stroke, position and speed show in the unit your OSSM uses. Change it in the add-on, on the M5 remote or in the live viewer; it changes everywhere. Only the numbers change, never the movement.
- **Bondage Club on the M5 remote.** BC OSSM can send who controls the machine, turns, requests and likes to a separate add-on on the M5 remote. From the remote you can allow or decline requests, slow down, skip a turn and stop sharing. It cannot start or activate the machine.

**Both need test firmware that is not released yet**, on the OSSM and, for the remote, also on the M5. The remote add-on itself is not available here yet. With released firmware this build works like 0.3.10 and shows percent.

## Install

1. Stop motion, verify standstill and disconnect before switching builds.
2. Disable every other BC OSSM script in your userscript manager or FUSAM. Keep them installed for rollback.
3. [Install 0.3.11 beta](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.11-beta/BCOSSM.user.js) in Tampermonkey or Violentmonkey. Reload Bondage Club R135. Only enable one copy.

## Roll back

Stop, verify standstill and disconnect. Disable 0.3.11 beta, enable the previous script and reload. Previous builds: [0.3.10 beta](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.10-beta/BCOSSM.user.js), [0.3.9 beta](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.9-beta/BCOSSM.user.js) and [0.3.8 beta](https://kinkygameindustry.github.io/bc-ossm/versions/0.3.8-beta/BCOSSM.user.js). All builds share browser storage.

**Privacy.** While the add-on on the remote is on, player names travel by radio between the OSSM and the remote. They are signed but not encrypted: someone nearby could read them.

[Guide](GUIDE.txt) · [Menu and features](wiki/Home.md)

For consenting adults only. Test unloaded and keep a physical emergency stop within reach. Tested with a simulator, not physical hardware or live multiplayer.
