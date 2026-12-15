# InteractUp Nexus — Reimagined Digital Presence

A functional, multi-audience web experience reimagining **[www.interactup.in](https://www.interactup.in)** for the **InteractUp Nexus National Hackathon (Round 1)**.

## Key Innovations & Functional Modules
- **Interactive 3D Neural Constellation (`js/nexus3d.js`)**: Real-time Three.js WebGL geodesic network & 420-node particle field reacting to cursor parallax and audience persona state (with a zero-dependency 2D Canvas fallback).
- **4-Audience Real-Time Persona Switcher**: Dynamically tailors the hero value proposition, telemetry protocol, CTAs, and color theme across **Students & Youth**, **Colleges & Institutions**, **Companies & Brands**, and **Founders & Communities**.
- **30-Second Speaker Booth (`js/speakerBooth.js`)**: Functional Web Audio API (`AnalyserNode`) live microphone waveform + Web Speech API live transcription, WPM pacing calculation, filler-word detector, 1-click **Demo Simulation Mode**, and downloadable `.txt` Confidence Scorecard.
- **Pan-India Campus Network & Immersion Explorer**: Interactive SVG India topology map with clickable hubs (New Delhi/NCR Flagship Immersion, Mumbai/Pune, Bengaluru, Hyderabad/Chennai, Jaipur/Kolkata) and Chapter Charter application flow.
- **Blueprint Syndicate & Corporate Partner ROI Studio**: Real-time co-founder matchmaker + interactive corporate partnership ROI & PPI pipeline calculator with clipboard brief export.
- **Competitions Arena & `⌘K` Command Palette**: Filterable active InteractUp tracks (*Nexus*, *STRAT-X*, *The Brand Architect*, *SIGNAL*, *ELEVATE*, *Core Committees*), round breakdown inspector, and keyboard-first `Ctrl+K` / `⌘K` navigation.

## Local Preview
Run any static file server from the project root:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Instant Deployment (1-Click / Zero Build)
Because this project uses standard ES6 modules with zero bundler lock-in, deploy the folder directly to:
1. **Vercel**: Push to GitHub and import the repo in Vercel (or run `vercel --prod`). `vercel.json` is included.
2. **Netlify**: Drag-and-drop the project folder into [app.netlify.com/drop](https://app.netlify.com/drop) (`netlify.toml` included).
3. **GitHub Pages**: Push to a GitHub repository and enable **Settings → Pages → Deploy from branch (`main` / root)**.
