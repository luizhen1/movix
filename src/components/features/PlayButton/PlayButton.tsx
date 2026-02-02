'use client';

import { useState } from 'react';
import { tmdbService } from '@/services/api';
import TrailerModal from '../TrailerModal/TrailerModal';
import styles from './PlayButton.module.css'; 

interface PlayButtonProps {
  movieId: number;
}

export default function PlayButton({ movieId }: PlayButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [videoKey, setVideoKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePlay = async () => {
    setLoading(true);
    try {
      const data = await tmdbService.getMovieVideos(movieId);
      
      let trailer = data.results.find((vid: any) => 
        vid.site === 'YouTube' && vid.type === 'Trailer'
      );

      if (!trailer) {
        trailer = data.results.find((vid: any) => vid.site === 'YouTube');
      }

      if (trailer) {
        setVideoKey(trailer.key);
        setIsOpen(true);
      } else {
        alert("Desculpe, trailer não disponível para este filme.");
      }
    } catch (error) {
      console.error("Erro ao buscar trailer:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={handlePlay} 
        className={styles.playButton} 
        disabled={loading}
      >
        {loading ? 'Carregando...' : '▶ Assistir Trailer'}
      </button>

      {isOpen && videoKey && (
        <TrailerModal videoKey={videoKey} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}