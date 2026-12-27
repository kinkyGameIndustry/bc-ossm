# Controls and patterns

Open **OSSM** after [connecting your machine](Installation-and-connection.md). Your machine settings appear while connected. Drag the panel by its header, resize it with **A−** and **A+**, or double-click the header to reset both size and position.

## Set movement limits and timing

| Setting | What it controls |
| --- | --- |
| **Depth** | The deepest point of travel, from 1% to 100%. |
| **Stroke length** | How far the machine travels back from that point. Stroke length cannot exceed depth. |
| **Max speed** | Your upper limit, from 1% to 100%. A guest’s speed is a percentage of this limit. |
| **Duration** | How long the next game pulse lasts, from 1 to 10 seconds. |
| **Stay active for** | How long movement is allowed after **Activate**. Choose 1 minute to 2 hours, or **Until I stop it**. The browser remembers your choice. |

For example, a depth of 30% and a stroke length of 10% give a travel range of 20% to 30%. With a maximum speed of 20%, a guest selecting **Speed** at 50% requests 10% speed.

Changes to depth, stroke length and maximum speed take effect while active. The [turn timer](Wheel-of-Fortune.md) runs separately. A long turn does not extend the activation period.

## Play a pattern

1. Select **Pattern**. Your firmware supplies the list. Read the description and preview the approximate shape without moving the machine.
2. Set **Sensation** between −100 and +100. The effect depends on the pattern.
3. Check limits, game modes and permissions. Select **Activate** when ready for movement. Select **Start pattern** to run your own pattern at your maximum speed.
4. **Stop motion** cancels your own command. Other sources can still trigger movement. Use [STOP](Stopping-and-troubleshooting.md) for a full stop.

| Pattern | Effect as Sensation increases |
| --- | --- |
| Simple Stroke | No effect |
| Deeper, Insist, Push, Pull, Jackhammer, Hammerjack | More steps |
| Stutter | From a few soft steps to many sharp steps |
| Humanize | More variation |
| Stop'n'Go | Longer pauses, up to 10 seconds |
| Robo Stroke | From smooth to robotic |
| Half'n'Half, Teasing Pounding | Emphasis shifts from the outward to the inward stroke |
| Knot | The knot moves from near the entrance to the deepest point |

## Move manually

Drag **Manual position** between **OUT** and **DEEP** to move within your limits. This replaces the current pattern. Select **Start pattern** again to resume it. Manual control requires a maximum speed of at least 2%. Lowering the limit below 2% during manual control requests a full stop.

## Save favorites and profiles

Select **☆ Favorite** to mark a pattern. **Surprise me** picks only from your favorites, including for players you share with. Favorites also determine the choices in a [vote](Voting-and-reactions.md).

Open **Saved profiles**, enter a name and select **Save current**. The browser stores up to 20 profiles with pattern, sensation, limits, pulse duration, activation time and game modes. Reusing a name updates that profile.

**Load** pauses the machine. Check the pattern, especially if you switched devices, then activate again yourself. **Delete** removes the selected profile.

[Back to contents](Home.md)
