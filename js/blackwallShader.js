// Blackwall Shader setup (Three.js)
const canvas = document.querySelector('#bg-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 1;

const vertexShader = `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const fragmentShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float random (in vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
    }

    float noise (in vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        float a = random(i);
        float b = random(i + vec2(1.0, 0.0));
        float c = random(i + vec2(0.0, 1.0));
        float d = random(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }

    void main() {
        vec2 st = vUv;
        st.x *= uResolution.x / uResolution.y;
        
        // Mouse interaction with perspective distortion
        float dist = distance(st, uMouse * vec2(uResolution.x/uResolution.y, 1.0));
        float distortion = smoothstep(0.5, 0.0, dist) * 0.08;
        
        // Perspective effect - lines converge towards top
        float perspective = mix(1.5, 0.5, st.y);
        st.x = (st.x - 0.5) * perspective + 0.5;
        
        // Vertical lines (The Wall) - thin and numerous like in the image
        float cols = 80.0 + sin(uTime * 0.5) * 10.0; // Variable density
        float lineWidth = 0.015; // Very thin lines
        float xPos = fract((st.x + distortion) * cols);
        float xPattern = smoothstep(0.5 - lineWidth, 0.5, xPos) - smoothstep(0.5, 0.5 + lineWidth, xPos);
        
        // Vertical movement and noise
        float n = noise(vec2(st.x * 30.0, st.y * 5.0 - uTime * 1.5));
        float wall = xPattern * smoothstep(0.3, 0.7, n);
        
        // Identify which line we're on for glitch effects
        float lineId = floor(st.x * cols);
        float lineRandom = random(vec2(lineId, floor(uTime * 2.0)));
        
        // Glitch some random lines into purple/blue
        float isGlitchLine = step(0.92, lineRandom);
        
        // Color selection based on glitch state
        vec3 baseColor = vec3(0.9, 0.05, 0.15); // Red
        vec3 glitchColor1 = vec3(0.5, 0.1, 1.0); // Purple
        vec3 glitchColor2 = vec3(0.0, 0.6, 1.0); // Cyan/Blue
        
        // Mix between glitch colors
        float glitchMix = sin(uTime * 10.0 + lineId) * 0.5 + 0.5;
        vec3 glitchColor = mix(glitchColor1, glitchColor2, glitchMix);
        
        // Apply glitch with flickering
        float glitchFlicker = sin(uTime * 30.0 + lineId * 10.0) * 0.5 + 0.5;
        vec3 lineColor = mix(baseColor, glitchColor, isGlitchLine * glitchFlicker);
        
        // Horizontal glitch bands
        float glitchBands = step(0.985, random(vec2(0.0, floor(st.y * 30.0 + uTime * 8.0))));
        
        // Scanlines
        float scanLines = sin(st.y * 200.0 + uTime * 5.0) * 0.05;
        
        // Build final color
        vec3 color = vec3(0.01, 0.0, 0.02); // Very dark purple-ish background
        
        // Add the vertical lines
        color += lineColor * wall * (1.0 + scanLines);
        
        // Add horizontal glitches
        color += vec3(0.8, 0.1, 0.3) * glitchBands * 0.5;
        
        // Add glow/bloom effect at mouse position
        float glow = smoothstep(0.3, 0.0, dist) * 0.3;
        color += glitchColor * glow;
        
        // Vignette - stronger at bottom
        float vignette = 1.0 - smoothstep(0.3, 1.2, length(vUv - vec2(0.5, 0.3)));
        vignette *= mix(0.4, 1.0, st.y); // Darker at bottom
        
        gl_FragColor = vec4(color * vignette, 1.0);
    }
`;

const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) }
};

const geometry = new THREE.PlaneGeometry(4, 4);
const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader
});

const plane = new THREE.Mesh(geometry, material);
scene.add(plane);

document.addEventListener('mousemove', (e) => {
    uniforms.uMouse.value.x = e.clientX / window.innerWidth;
    uniforms.uMouse.value.y = 1.0 - (e.clientY / window.innerHeight);
});

document.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
        uniforms.uMouse.value.x = e.touches[0].clientX / window.innerWidth;
        uniforms.uMouse.value.y = 1.0 - (e.touches[0].clientY / window.innerHeight);
    }
}, { passive: true });

const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    uniforms.uTime.value = clock.getElapsedTime();
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});

animate();