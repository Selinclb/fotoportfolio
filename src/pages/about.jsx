import React from 'react';
import '../styles/App.css';
import Sketch from 'react-p5';

const About = () => {
    const setup = (p5, canvasParentRef) => {
        p5.createCanvas(p5.windowWidth, p5.windowHeight).parent(canvasParentRef);
        p5.background(255);
        p5.noStroke();
    };

    const draw = (p5) => {
        p5.background(255, 25); // Beyaz arka plan, yavaşça solan efekt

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
                    p5.fill(0, intensity * 255); // Siyah renk, değişen opaklık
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
        p5.background(255);
    };

    return (
        <div className="about-page">
            <div className="p5-container">
                <Sketch 
                    setup={setup}
                    draw={draw}
                    windowResized={windowResized}
                />
            </div>
            <div className="about-content">
                <div className="about-text">
                    <h2>Hakkımda</h2>
                    <p>İzmir merkezli bir fotoğrafçıyım. Çalışmalarım, ışık ve kompozisyonun uyumuyla duygusal derinlik taşıyan görsel hikâyeler yaratmaya odaklanır.</p>
                    <p>Doğa, şehir yaşamı ve insan arasındaki etkileşimi belgeleyerek her karede hem estetik bir bütünlük hem de zamansız bir anlam yakalamayı hedefliyorum. Geleneksel fotoğraf teknikleri ile dijital post-prodüksiyon yöntemlerini birleştirerek, her projeye özgün bir bakış açısı ve güçlü bir anlatım dili katıyorum.</p>
                </div>
                <div className="about-images">
                    <div className="about-image-container">
                        <img src="/about1.jpg" alt="Architectural Design 1" className="about-image" />
                    </div>
                    <div className="about-image-container">
                        <img src="/about2.png" alt="Architectural Design 2" className="about-image" />
                    </div>
                    <div className="about-image-container">
                        <img src="/about.jpg" alt="Architectural Design 3" className="about-image" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About; 