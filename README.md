# AURORA SENSI OB56 — RED VOID EDITION

**Recommendation engine:** AIMFORGE CORE

A mobile-first, player-facing Free Fire sensitivity toolkit. The supplied Free Fire logo crop, device catalog, refresh-rate data, 200-row sensitivity CSV, HUD reference images, and theme audio are included. The admin directory has been removed from this player package.

## Run on Android with Termux

```bash
pkg install python unzip -y
cd ~/storage/downloads
mkdir -p AURORA-OB56-RED-VOID
unzip -o AURORA-SENSI-OB56-AIMFORGE-RED-VOID.zip -d AURORA-OB56-RED-VOID
cd AURORA-OB56-RED-VOID/AURORA-SENSI-OB56
python -m http.server 8000 --bind 0.0.0.0
```

Open `http://127.0.0.1:8000/` in Chrome on the same phone. Stop the server with `CTRL+C`.

## Access gate

The first-visit WhatsApp channel gate requires the visitor to open the channel link and then press Continue. It does **not** verify membership; ordinary static websites cannot reliably verify channel membership. The gate state is stored in this browser only. Use the **RESET ACCESS GATE** footer control to show it again.

## AIMFORGE CORE method

The engine chooses a row from the supplied CSV: exact RAM group where available, then the nearest refresh-rate group. It does not benchmark hardware or claim guaranteed in-game performance. Source values are preserved; General is not artificially changed.

## Included tools

- Sensitivity generator with copy and local save
- Saved-profile manager with delete and JSON export
- Device database and device detail pages
- Profile comparison and 200-row profile library
- Two/three/four-finger HUD layout planner and supplied HUD references
- DPI estimate utility and crosshair guide
- Optional user-initiated theme music

## Validation

JavaScript syntax and JSON/CSV parsing are checked during packaging. Actual performance and rendering can vary by Android browser; this archive has not been device-tested on every phone.
