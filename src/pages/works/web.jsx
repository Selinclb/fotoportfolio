import React, { useState, useEffect } from 'react';
import '../../styles/App.css';

const Web = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/works.json')
            .then(response => response.json())
            .then(data => {
                // Sadece dijital kategorisindeki projeleri filtrele
                const webProjects = data.works.filter(project => project.category === 'dijital');
                setProjects(webProjects);
                setLoading(false);
            })
            .catch(error => {
                console.error('Veri yüklenirken hata oluştu:', error);
                setLoading(false);
            });
    }, []);

    const handleImageClick = (image) => {
        setSelectedImage(image);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    if (loading) {
        return (
            <div className="category-page">
                <div className="category-header">
                    <h1>Dijital Sanat</h1>
                </div>
                <div className="loading">Yükleniyor...</div>
            </div>
        );
    }

    return (
        <div className="category-page">
            <div className="category-header">
                <h1>Dijital Sanat</h1>
            </div>
            <div className="category-content">
                <div className="category-grid">
                    {projects.map(project => (
                        <div key={project.id} className="work-item">
                            <div className="work-media-wrapper">
                                <div className="work-media-container">
                                    <img 
                                        src={project.src} 
                                        alt={project.title}
                                        className="work-media"
                                        onClick={() => handleImageClick(project.src)}
                                    />
                                </div>
                            </div>
                            <div className="work-info">
                                <span className="work-number">{project.date}</span>
                                <h3 className="work-title">{project.title}</h3>
                                <p className="work-description">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedImage && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>×</button>
                        <img src={selectedImage} alt="Büyük görsel" className="modal-image" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Web;