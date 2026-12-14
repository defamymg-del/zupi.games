# ZUPI Horizon — first playable region

Initial single-player implementation for review. This does not implement the complete project brief and must not be advertised as a finished photorealistic racing game.

## Architecture

ZUPI is a static application shipped as bundled JavaScript. Its catalogue and loader are in zupi.js. Existing progress uses localStorage and IndexedDB. No authenticated account backend for Horizon was found. The connected Supabase project belongs to a separate school booking project and was not modified.

Horizon adds a separate static game. The catalogue adapter mounts an iframe and forwards same-origin pause, resume and disposal messages. Existing game modules remain unchanged. Three.js 0.180.0 and esbuild 0.25.12 are pinned. The browser bundle runs without a CDN or build server. No database changes, server secrets or paid infrastructure were introduced.

## Implemented

- Original shaped vehicle meshes, independent wheels, basic interior and steering wheel.
- Three vehicles with distinct mass, power, grip and engine parameters.
- Local paint selection and three levels of power, grip and brake upgrades.
- Fixed 120 Hz vehicle simulation with position interpolation, progressive steering, surface grip, wheel-height sampling, drag, gears and recovery.
- Simplified ABS, traction and stability switches.
- One 1.6 km by 1.6 km bounded region with connected roads, an elevated mountain route, dirt route and coast.
- Nearby terrain and instanced trees loaded/unloaded by sector, plus a coarse distant landscape.
- Four personal point-to-point time trials, sequential checkpoints, local credits and best times.
- Discovery rewards, local XP, export of local progress and one backup before overwriting a valid previous save.
- Map pan, zoom and shortest paths through the road graph.
- Six driving cameras plus orbit photo mode and PNG export.
- RPM-dependent original synthesised engine, drift noise and original radio sequence.
- Adjustable hour and weather wetness, simple rain particles, headlights and rear lights.
- Five quality profiles adjusting resolution, view distance, shadows and traffic count.
- Bloom toggle, FOV, volume and gamepad deadzone settings.
- Keyboard, analog gamepad gas/brake/steer and touch buttons.
- Local traffic following a lane and slowing near the player. These vehicles are AI.

## Important limits

- Online multiplayer, public/private rooms, reconnect, server-authoritative physics, accounts, remote saves and global rankings are NOT implemented or deployed.
- Existing browser-local progress is not cloud-backed and does not synchronise across devices. Clearing browser data removes it. Users can export JSON. Import/restore is pending.
- Art remains an early implementation. It does not satisfy ultrarealistic production quality, a 30-car fleet, detailed harbour, airport or final environment detail.
- No 8–16 km² world, road traffic lights/overtaking logic, competition AI, drag races or daily challenges yet.
- No volumetric fog, screen-space wet-road reflections, screen-space AO, motion blur, full PBR texture set or production GLB/LOD asset pipeline.
- Vehicle physics are a custom simplified model. No Rapier, detailed differential, accurate independent spring forces, full tyre friction-circle model or validated collision response yet.
- No hardware FPS promises. The workspace renderer is software SwiftShader. Early full-scene captures were slow, around one frame per second. Browser testing here verifies rendering and interactions, not gaming-PC performance. Earlier 19–20 values used a clamped simulation delta and were discarded. The shipped FPS display uses actual elapsed time.
- Advanced per-feature graphics controls and measured adaptive quality remain pending.
- Do not advertise multiplayer or competitive rewards until an authorised backend exists and is tested with independent network clients.

## Build and tests

Run npm install, npm run build, then npm test in this directory. Serve the repository over HTTP. Built bundle.js, CSS, font and index are committed for static hosting.

Tests cover finite acceleration/braking, connected road routing, finite elevations and save backup/version isolation. Browser work includes startup, driving, menu, cameras and orbit capture. Further real-hardware testing, full control coverage, race completion and collision edge-case testing remain required.

## Next phases

1. Improve body mesh, wheel placement, vegetation, road verge details, terrain materials and village assets to a coherent production art standard.
2. Validate suspension, slope traction and collisions with measured tests. Correct driving and camera issues.
3. Exercise every event, purchase and save/reload transition and expand regression coverage.
4. Implement a dedicated authorised simulation server and durable database. Keep the existing school project separate.
5. Test real clients, permissions, server-authoritative rewards and reconnection before publishing online features.
6. Measure GPU performance on representative desktop and mobile devices before setting targets.
7. Expand content after the region is stable and visually approved.

All vehicle and procedural world source is original for this project. Three.js and Archivo licences are in licenses.
