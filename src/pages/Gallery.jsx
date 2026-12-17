import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

const PAGE_SIZE = 24;

export default function Gallery() {
  const [photos, setPhotos] = useState(null); // null while loading
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState(PAGE_SIZE);

  function load() {
    setFailed(false);
    setPhotos(null);
    api.getGallery().then(setPhotos).catch(() => setFailed(true));
  }

  useEffect(load, []);

  return (
    <div className="container" style={{ padding: '56px 24px 80px' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h1 style={{ fontSize: 44, marginBottom: 8 }}>Our Work</h1>
        <p style={{ color: '#9A938A', fontSize: 16 }}>Cuts, color, and styles from the studio, newest first.</p>
      </div>

      {failed ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <p style={{ color: '#9A938A', marginBottom: 20 }}>We couldn't load the photos.</p>
          <button className="btn btn-outline" onClick={load}>Try again</button>
        </div>
      ) : photos === null ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : photos.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#9A938A', padding: '40px 0' }}>Photos are on the way.</p>
      ) : (
        <>
          <div className="photo-grid">
            {photos.slice(0, shown).map((p, i) => (
              <img key={p.name} className="photo" src={p.url} width="1200" height="1600" loading={i < 4 ? 'eager' : 'lazy'}
                   alt={`Client hairstyle by Blades & Ash Studio, photo ${i + 1}`} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginTop: 40 }}>
            {shown < photos.length && (
              <button className="btn btn-outline btn-lg" onClick={() => setShown(n => n + PAGE_SIZE)}>Show more photos</button>
            )}
            <Link to="/book" className="btn btn-primary btn-lg">Book an Appointment</Link>
          </div>
        </>
      )}
    </div>
  );
}
