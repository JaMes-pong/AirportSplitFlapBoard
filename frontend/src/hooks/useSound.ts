import { useEffect, useRef } from 'react';

const useSound = (soundFile: string, volume: number = 0.5) => {
	const audioRef = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		audioRef.current = new Audio(soundFile);
		audioRef.current.volume = volume;

		return () => {
			if (audioRef.current) {
				audioRef.current.pause();
				audioRef.current.src = '';
			}
		};
	}, [soundFile, volume]);

	const play = () => {
		if (audioRef.current) {
			audioRef.current.currentTime = 0;
			audioRef.current.play().catch((err) => {
				console.log('Audio play failed:', err);
			});
		}
	};

	const stop = () => {
		if (audioRef.current) {
			audioRef.current.pause();
			audioRef.current.currentTime = 0;
		}
	};

	return { play, stop };
};

export default useSound;
