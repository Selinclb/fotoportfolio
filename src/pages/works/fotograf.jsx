import React, { useState, useEffect } from 'react';
import '../../styles/App.css';

const Fotograf = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/works.json')
            .then(response => response.json())
            .then(data => {
                // Sadece fotograf kategorisindeki verileri al
                const fotografPhotos = data.works
                    .filter(item => item.category === 'fotograf')
                    .map(item => ({
                        id: item.id,
                        src: item.src,
                        title: item.title,
                        date: item.date,
                        location: item.location,
                        camera: item.camera,
                        film: item.film,
                        description: item.description,
                        category: item.category
                    }));
                setPhotos(fotografPhotos);
                setLoading(false);
            })
            .catch(error => {
                console.error('Veri yüklenirken hata oluştu:', error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="photo-journal">
            <div className="journal-header">
                <h1>Fotoğraf Günlüğüm</h1>
            </div>

            {loading ? (
                <div className="loading">Yükleniyor...</div>
            ) : (
                <div className="journal-timeline">
                    {photos.map((photo) => (
                        <div key={photo.id} className="journal-entry">
                            <div className="entry-date">
                                <span className="date">{photo.date}</span>
                                {photo.location && (
                                    <span className="location">{photo.location}</span>
                                )}
                            </div>
                            <div className="entry-content">
                                <div className="entry-image" onClick={() => setSelectedImage(photo)}>
                                    <img src={photo.src} alt={photo.title} />
                                    <div className="entry-overlay">
                                        <span className="view-details">Detayları Gör</span>
                                    </div>
                                </div>
                                <div className="entry-details">
                                    <h2>{photo.title}</h2>
                                    {(photo.camera || photo.film) && (
                                        <div className="camera-info">
                                            {photo.camera && <span>{photo.camera}</span>}
                                            {photo.camera && photo.film && <span>•</span>}
                                            {photo.film && <span>{photo.film}</span>}
                                        </div>
                                    )}
                                    <p>{photo.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedImage && (
                <div className="photo-modal" onClick={() => setSelectedImage(null)}>
                    <div className="modal-content">
                        <button className="modal-close" onClick={() => setSelectedImage(null)}>×</button>
                        <div className="modal-image-container">
                            <img src={selectedImage.src} alt={selectedImage.title} />
                        </div>
                        <div className="modal-info">
                            <h2>{selectedImage.title}</h2>
                            <div className="modal-meta">
                                <span className="modal-date">{selectedImage.date}</span>
                                {selectedImage.location && (
                                    <span className="modal-location">{selectedImage.location}</span>
                                )}
                                {(selectedImage.camera || selectedImage.film) && (
                                    <div className="modal-camera">
                                        {selectedImage.camera && <span>{selectedImage.camera}</span>}
                                        {selectedImage.camera && selectedImage.film && <span>•</span>}
                                        {selectedImage.film && <span>{selectedImage.film}</span>}
                                    </div>
                                )}
                            </div>
                            <p className="modal-description">{selectedImage.description}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Fotograf;