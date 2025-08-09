import React from 'react';
import '../styles/App.css';
import Sketch from 'react-p5';

const Contact = () => {
    const setup = (p5, canvasParentRef) => {
        p5.createCanvas(p5.windowWidth, p5.windowHeight).parent(canvasParentRef);
        p5.background(255);
        p5.noStroke();
    };

    const draw = (p5) => {
        p5.background(255, 25);

        const cols = 40;
        const rows = 40;
        const cellWidth = p5.width / cols;
        const cellHeight = p5.height / rows;

        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                const x = i * cellWidth;
                const y = j * cellHeight;
                const centerX = x + cellWidth / 2;
                const centerY = y + cellHeight / 2;

                const distToMouse = p5.dist(centerX, centerY, p5.mouseX, p5.mouseY);
                const maxDist = 150;
                const intensity = p5.map(distToMouse, 0, maxDist, 1, 0, true);

                if (intensity > 0) {
                    const size = cellWidth * 0.8;
                    p5.fill(0, intensity * 255);
                    p5.circle(centerX, centerY, size * intensity);
                }
            }
        }
    };

    const windowResized = (p5) => {
        p5.resizeCanvas(p5.windowWidth, p5.windowHeight);
        p5.background(255);
    };

    return (
        <div className="contact-page">
            <div className="p5-container">
                <Sketch 
                    setup={setup}
                    draw={draw}
                    windowResized={windowResized}
                />
            </div>
            <div className="contact-content">
                <div className="contact-info">
                    <h1>İLETİŞİM</h1>
                    <div className="contact-details">
                        <div className="contact-item">
                            <h3>E-posta</h3>
                            <p>selincelebi.dev@gmail.com</p>
                        </div>
                        <div className="contact-item">
                            <h3>Sosyal Medya</h3>
                            <div className="social-links">
                                <a href="https://instagram.com/selinnnclb" target="_blank" rel="noopener noreferrer">Instagram</a>
                                <a href="https://behance.net/selincelebi" target="_blank" rel="noopener noreferrer">Behance</a>
                                <a href="https://linkedin.com/in/selincelebi1" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="contact-form">
                    <form>
                        <div className="form-group">
                            <input type="text" placeholder="İsim" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="E-posta" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Mesajınız" rows="5" required></textarea>
                        </div>
                        <button type="submit">Gönder</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact; 