import React from 'react';
import '../styles/App.css';
import Sketch from 'react-p5';

const Home = () => {
    const setup = (p5, canvasParentRef) => {
        p5.createCanvas(p5.windowWidth, p5.windowHeight).parent(canvasParentRef);
        p5.background(0);
        p5.noStroke();
    };

    const draw = (p5) => {
        p5.background(0, 15); // Yavaşça solan efekt için

        // Grid parametreleri
        const cols = 40;
        const rows = 40;
        const cellWidth = p5.width / cols;
        const cellHeight = p5.height / rows;

        // Her grid hücresi için
        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                const x = i * cellWidth;
                const y = j * cellHeight;
                const centerX = x + cellWidth / 2;
                const centerY = y + cellHeight / 2;

                // Mouse pozisyonuna göre etki alanı
                const distToMouse = p5.dist(centerX, centerY, p5.mouseX, p5.mouseY);
                const maxDist = 150;
                const intensity = p5.map(distToMouse, 0, maxDist, 1, 0, true);

                if (intensity > 0) {
                    // Sadece mouse'a yakın noktaları çiz
                    const size = cellWidth * 0.8;
                    p5.fill(255, intensity * 255); // Beyaz renk, değişen opaklık
                    p5.circle(
                        centerX,
                        centerY,
                        size * intensity
                    );
                }
            }
        }
    };

    const windowResized = (p5) => {
        p5.resizeCanvas(p5.windowWidth, p5.windowHeight);
        p5.background(0);
    };

    return (
        <div className="home-container">
            <div className="p5-container">
                <Sketch 
                    setup={setup}
                    draw={draw}
                    windowResized={windowResized}
                />
            </div>
            <div className="content">
                <h1>Selin Çelebi</h1>
                <p>Portfolyoma Hoşgeldiniz</p>
            </div>
        </div>
    )
}

export default Home;
