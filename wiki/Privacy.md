# Overlay, camera and privacy

## Who can see what?

| Feature | Who receives information? | How to turn it off |
| --- | --- | --- |
| Position, depth and stroke length | The entire room while the OSSM is connected, even after **STOP** or when sharing is off. Position updates grant no control. | Select **Disconnect** to end updates. |
| OSSM icon above your character | By default, only you see the faded icon. You can show it to other players with the add-on. | Turn off **Show my BC OSSM icon to others in the room**. |
| Open requests | While you accept requests, the room can see that you use the add-on and accept requests, even with the icon hidden. | Turn off **Accept control requests**. |
| Camera and chat | Players with the corresponding permission. | Revoke those permissions or end sharing. |

## Adjust the overlay

**Show OSSM overlay in the game** displays the latest known position and limits. Remote displays can lag. Always check the machine itself.

- Drag **✥** to move the overlay. Select **×** to hide it locally. Use the setting to show it again.
- Select **▤** or enable **Compact controls under the overlay** for compact controls.
- Enable **Separate overlay for every machine here** to see up to eight other machines at once.

## Use camera and chat

The host selects **Include camera (no audio)** and grants camera access in the browser if prompted. An authorized viewer selects **Watch camera** in the game. **Picture-in-picture** opens the video in a separate window. Viewers must rejoin after camera settings change. Viewers can record video. The guest page leaves the guest’s camera and microphone off.

Enable **Allow chat** to exchange messages using **Send**. Blocking or ghosting ends access to camera, chat and controls.

## Connections and storage

Direct connections use Cloudflare STUN and may reveal your IP address to the other person. Keep [invitations and reply codes](Guest-page.md) private. The local device connection uses encrypted OSSM protocol v2. The browser stores saved connection details unencrypted. After **Disconnect**, select **Forget** to delete them.

[Back to contents](Home.md)
