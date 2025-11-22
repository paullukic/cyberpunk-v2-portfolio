// Text glitch effect on section load
function applyLoadGlitch(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    
    const textElements = section.querySelectorAll('p, h1, h2, h3, h4, span, a, button, li');
    
    textElements.forEach((element, index) => {
        // Skip if element has many children (structural)
        if (element.children.length > 3) return;
        
        setTimeout(() => {
            // Apply glitch effect
            const glitchDuration = 200 + Math.random() * 300;
            let glitchInterval;
            
            const startGlitch = () => {
                glitchInterval = setInterval(() => {
                    const glitchColors = [
                        'rgba(138, 43, 226, 0.8)', // Purple
                        'rgba(0, 191, 255, 0.8)',  // Cyan
                        'rgba(255, 20, 147, 0.8)', // Deep Pink
                    ];
                    const randomColor = glitchColors[Math.floor(Math.random() * glitchColors.length)];
                    
                    element.style.textShadow = `
                        ${Math.random() * 3 - 1.5}px ${Math.random() * 3 - 1.5}px 0 ${randomColor},
                        ${Math.random() * 2 - 1}px ${Math.random() * 2 - 1}px 5px rgba(138, 43, 226, 0.4)
                    `;
                    element.style.transform = `translate(${Math.random() * 2 - 1}px, ${Math.random() * 2 - 1}px)`;
                }, 50);
            };
            
            startGlitch();
            
            // Stop glitch after duration
            setTimeout(() => {
                clearInterval(glitchInterval);
                element.style.textShadow = '';
                element.style.transform = '';
            }, glitchDuration);
        }, index * 50); // Stagger effect
    });
}

// Apply hover color effect to all text elements
const style = document.createElement('style');
style.textContent = `
    p:hover, h1:hover, h2:hover, h3:hover, h4:hover, 
    span:hover, a:hover, button:hover, li:hover,
    .project-card:hover *,
    .nav-btn:hover span {
        color: rgba(138, 43, 226, 0.9) !important;
        transition: color 0.2s ease;
    }
    
    .text-white:hover {
        color: rgba(0, 191, 255, 0.9) !important;
    }
`;
document.head.appendChild(style);

// Apply glitch on initial section
applyLoadGlitch('profile');

// Listen for section changes
const originalSwitchTab = window.switchTab;
window.switchTab = function(tabId) {
    originalSwitchTab(tabId);
    setTimeout(() => applyLoadGlitch(tabId), 100);
};
