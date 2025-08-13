// InteractiveNebula.js
// You can save this as a component, for example, in components/InteractiveNebula.js

import React, { useRef, useEffect } from 'react';

const InteractiveNebula = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        // --- Configuration ---
        const particleCount = 1000;
        const particleSize = 1;
        const connectionDistance = 100;
        const baseSpeed = 0.5;
        const mouseRepelDistance = 150;
        const repelStrength = 1.5;

        let particles = [];
        let mouse = {
            x: null,
            y: null,
        };

        // --- Event Listeners ---
        window.addEventListener('mousemove', (event) => {
            mouse.x = event.x;
            mouse.y = event.y;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });
        
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init(); // Re-initialize particles on resize
        });

        // --- Particle Class ---
        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
                this.baseX = this.x;
                this.baseY = this.y;
            }

            // Method to draw individual particle
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            // Check particle position, move particle, and handle mouse interaction
            update() {
                // Wall collision
                if (this.x > width || this.x < 0) {
                    this.directionX = -this.directionX;
                }
                if (this.y > height || this.y < 0) {
                    this.directionY = -this.directionY;
                }

                // Mouse interaction - repel
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseRepelDistance) {
                    // Calculate force vector
                    let forceDirectionX = dx / distance;
                    let forceDirectionY = dy / distance;
                    // Calculate force strength (inversely proportional to distance)
                    let force = (mouseRepelDistance - distance) / mouseRepelDistance;
                    
                    // Apply force to particle direction
                    this.x -= forceDirectionX * repelStrength * force;
                    this.y -= forceDirectionY * repelStrength * force;

                } else {
                    // Return to original position if mouse is far
                    if (this.x !== this.baseX) {
                        let dxReturn = this.x - this.baseX;
                        this.x -= dxReturn / 20;
                    }
                    if (this.y !== this.baseY) {
                        let dyReturn = this.y - this.baseY;
                        this.y -= dyReturn / 20;
                    }
                }

                // Move particle
                this.x += this.directionX * baseSpeed;
                this.y += this.directionY * baseSpeed;

                // Draw the particle
                this.draw();
            }
        }

        // --- Initialization ---
        function init() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                let size = Math.random() * particleSize + 1;
                let x = Math.random() * (width - size * 2) + size;
                let y = Math.random() * (height - size * 2) + size;
                let directionX = (Math.random() * 0.4) - 0.2;
                let directionY = (Math.random() * 0.4) - 0.2;
                // Generate a color with a blue/purple hue
                let color = `hsl(${Math.random() * 40 + 200}, 70%, 50%)`;

                particles.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        // --- Animation Loop ---
        function animate() {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
            }
            connect();
        }

        // --- Connection Logic ---
        function connect() {
            let opacityValue = 1;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let distance = ((particles[a].x - particles[b].x) * (particles[a].x - particles[b].x)) +
                                 ((particles[a].y - particles[b].y) * (particles[a].y - particles[b].y));

                    if (distance < (connectionDistance * connectionDistance)) {
                        opacityValue = 1 - (distance / (connectionDistance * connectionDistance));
                        ctx.strokeStyle = `rgba(120, 120, 120, ${opacityValue})`; // Light blue with opacity
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        init();
        animate();

        // Cleanup function
        return () => {
            window.removeEventListener('mousemove', () => {});
            window.removeEventListener('mouseout', () => {});
            window.removeEventListener('resize', () => {});
        };

    }, []); // Empty dependency array ensures this runs only once on mount

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'transparent', // Dark navy blue background
                zIndex: -1, // Place it behind other content
            }}
        />
    );
};

// --- How to use it in your Next.js page ---
//
// 1. Save the code above as components/InteractiveNebula.js.
// 2. In your page file (e.g., pages/index.js), import and use it like this:
//
// import InteractiveNebula from '../components/InteractiveNebula';
//
// export default function HomePage() {
//   return (
//     <div>
//       <InteractiveNebula />
//       <main style={{ position: 'relative', zIndex: 1, color: 'white', textAlign: 'center', paddingTop: '20%' }}>
//         <h1>Welcome to the Cosmos</h1>
//         <p>Move your mouse to interact with the nebula.</p>
//       </main>
//     </div>
//   );
// }

export default InteractiveNebula;