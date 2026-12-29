#!/bin/bash
# Camera helper for the BC OSSM demo: turns the RTSP stream of a network camera into WebRTC for the browser on this computer.
# Uses MediaMTX (https://mediamtx.org). It only listens on this computer, only answers the Bondage Club site and saves nothing on a server.
# Your RTSP address, including a password in it, stays in ~/.bcossm-camera.yml on this computer. Optional argument: the RTSP address.
set -e
umask 077
config="$HOME/.bcossm-camera.yml"
mediamtx="${MEDIAMTX:-$(command -v mediamtx || true)}"
for place in /opt/homebrew/bin/mediamtx /usr/local/bin/mediamtx; do [ -z "$mediamtx" ] && [ -x "$place" ] && mediamtx="$place"; done
if [ -z "$mediamtx" ]; then
  echo "MediaMTX is not installed yet. Install it once with:  brew install mediamtx"
  echo "Without Homebrew: download it from https://github.com/bluenviron/mediamtx/releases"
  exit 1
fi
address="$1"
if [ -z "$address" ]; then
  [ -f "$config" ] && echo "Press Enter to use the camera from last time, or"
  echo "enter the RTSP address, for example rtsp://user:password@192.168.1.20:554/stream2"
  read -r -p "> " address
fi
if [ -n "$address" ]; then
  case "$address" in rtsp://*|rtsps://*) ;; *) echo "The address must start with rtsp:// or rtsps://"; exit 1;; esac
  quoted="${address//\'/\'\'}"
  cat > "$config" <<EOF
logLevel: warn
rtsp: false
rtmp: false
hls: false
srt: false
moq: false
api: false
metrics: false
pprof: false
playback: false
webrtc: true
webrtcAddress: 127.0.0.1:8889
webrtcAllowOrigins: ['https://www.bondage-europe.com', 'https://bondage-europe.com']
webrtcLocalUDPAddress: :8189
paths:
  ossm:
    source: '$quoted'
    sourceOnDemand: true
EOF
elif [ ! -f "$config" ]; then echo "No address entered."; exit 1; fi
echo "Camera helper is running. Keep this window open; press Ctrl+C to stop."
echo "In the game: OSSM → Demo → Camera → Network camera (RTSP) → Test camera."
exec "$mediamtx" "$config"
