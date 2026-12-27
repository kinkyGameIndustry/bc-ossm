# Stopping and troubleshooting

**Use the physical emergency stop if movement is unexpected or you are unsure whether the machine has stopped.** Software commands can fail. Check the machine yourself, especially after losing the connection.

## Which button should I use?

| Button | What happens? |
| --- | --- |
| Owner’s **STOP** or **Escape** | Requests a full stop and revokes shared controls and chat. Verify standstill. You may need to recalibrate before restarting. |
| **Pause** | Pauses movement. Only the host can activate again. |
| **Stop motion** or guest **STOP** | Cancels your own commands. Other players or game actions can still cause movement. Cancelling an ongoing manual move requests a full device stop. |
| **Stop machine** reaction | Requests a full device stop even outside your turn. The owner can also use **STOP** to revoke all shared access. |
| **Stop sharing** or **Revoke** | Ends room sharing or the private session, and what those players were moving. Your machine stays active and game modes can still move it. |
| **Disconnect** | Closes the connection and ends position updates. Verify standstill first. |

**Requested** shows what the add-on asked for. **Reported** shows the machine’s response. An orange warning means the movement states differ, for example while the machine slows down. **Still moving** means the device is still reporting movement. If the connection drops, the current state may be unknown.

## What stops the machine, and what does not?

The machine **stays active** when you switch to another tab, open your wardrobe, a profile or the settings, change modes or access, or when a guest joins, leaves or loses the connection. If the game server drops out, your own machine goes on for up to a minute; other players cannot control it during that time.

The machine **stops** when you leave the room, close or reload the page, lose the connection to the OSSM, or when the time under **Stay active for** runs out. Pause and stop commands from players with access also work. The device itself stops when it hears nothing from the add-on for about two seconds, for example when your computer goes to sleep.

## Common problems

| Problem | What to check |
| --- | --- |
| No OSSM button | Check the [installation](Installation-and-connection.md), domain and R135 version. Reload the game and look under **Preferences → Extensions**. |
| Connection fails | Check the Wi-Fi network, host, key, six-digit device code, WebSocket v2 firmware and browser permission for local network access. |
| **Activate** fails | Enter a room and check the connection and current operator. Use **Take over** if needed, or calibrate with the full travel range clear. Stroke length cannot exceed depth. |
| Manual position unavailable | Check that the device supports it, the maximum speed is at least 2% and the host has enabled **Allow manual position**. |
| A player cannot operate the machine | Check the version, audience, temporary access, permissions, activation timer and [whose turn it is](Wheel-of-Fortune.md). |
| Voting will not start | Start sharing and check that the device offers at least two patterns. |
| Guest is still waiting | Check the invitation expiry and all [reply parts](Guest-page.md). Some networks block direct connections. |
| No overlay | Select **Connect** first; after a reload you always connect again. An uncalibrated machine may not report a position yet. Then turn **Show OSSM overlay in the game** off and on: it returns to the bottom of the screen. |
| Overlay remains after STOP | The last position may remain visible. Select **Disconnect** to end updates. Hide the overlay locally with **×**. |

Still having trouble? Include the version, browser, steps and exact error message when [reporting an issue on GitHub](https://github.com/kinkyGameIndustry/bc-ossm/issues). Remove keys, codes, invitation links, IP addresses and identifying information from text and screenshots first.

[Back to contents](Home.md)
