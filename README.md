# Cyberpunk Portfolio (NETRUNNER // PAUL LUKIC)

## Structure
```
index.html              # Main HTML shell (sections only)
css/styles.css          # All styling (migrated from inline <style>)
js/blackwallShader.js   # Three.js Red Blackwall background shader
js/app.js               # Navigation + UI logic
Paul_Lukic_CV.pdf       # Source CV (add details to OPS section)
```

## Sections / Tabs
- IDENTITY (profile) – Summary, diagnostics, clearance
- CAPABILITIES (skills) – Tech stacks and auxiliary modules
- ARCHIVES (logs) – Project cards
- UPLINK (transmit) – Contact form & direct link
- OPERATIONS (ops) – NEW: Experience, Education, Certifications placeholders pulled from CV (replace with real data)

## Updating CV Data
Edit the `ops` section inside `index.html`.
Replace placeholders under EXPERIENCE, EDUCATION, CERTIFICATIONS with bullet points from `Paul_Lukic_CV.pdf`.
Recommended format:
```
<div>
  <div class="flex justify-between items-center">
     <span class="text-white font-bold">Company – Role</span>
     <span class="text-red-400 text-[10px]">2023 - Present</span>
  </div>
  <p class="mt-1 text-gray-400 leading-relaxed">Impact-focused bullet: Action + Result + Metric.</p>
</div>
```

## Adding More Projects
Duplicate a `.project-card` block in ARCHIVES with updated fields. Keep tags minimalist.

## Running Locally
Use Python simple server (already done):
```bash
python -m http.server 8080
```
Open: http://localhost:8080

## Customization Ideas (Next Steps)
1. Add JSON data loading for Experience instead of hard‑coded markup.
2. Implement a modal that reveals full project write‑ups.
3. Add dark/light mode glitch toggle.
4. Integrate a form backend (e.g. AWS SES, Formspree, Netlify Forms).
5. Performance: throttle shader on tab switch or mobile.

## Performance Notes
- Shader runs continuously; consider pausing when tab hidden (`document.visibilityState`).
- Mobile blur reduced for performance.

## License & Attribution
Personal portfolio – do not redistribute without permission.

## Contributing
Open to refactors that preserve aesthetic + minimal external deps.

---
Feel free to provide CV bullet details; I can replace placeholders automatically.
