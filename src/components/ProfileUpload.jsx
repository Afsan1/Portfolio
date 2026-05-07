import React, { useState, useRef } from 'react';
import { Camera } from 'lucide-react';

const ProfileUpload = () => {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div style={styles.container} onClick={handleImageClick}>
      <input 
        type="file" 
        accept="image/*" 
        style={{ display: 'none' }} 
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      <div style={styles.imageContainer} className="glass">
        {image ? (
          <img src={image} alt="Profile" style={styles.image} />
        ) : (
          <div style={styles.placeholder}>
            <Camera size={48} color="rgba(255,255,255,0.3)" />
            <span style={styles.uploadText}>Upload Image</span>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    marginBottom: '2rem',
    position: 'relative',
    zIndex: 10
  },
  imageContainer: {
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    border: '4px solid transparent',
    backgroundClip: 'padding-box, border-box',
    backgroundImage: 'linear-gradient(var(--bg-color), var(--bg-color)), var(--gradient-text)',
    boxShadow: '0 0 30px rgba(0, 210, 255, 0.3), 0 0 30px rgba(255, 81, 47, 0.3)',
    transition: 'transform 0.3s ease',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholder: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem'
  },
  uploadText: {
    fontSize: '0.875rem',
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '500'
  }
};

export default ProfileUpload;
