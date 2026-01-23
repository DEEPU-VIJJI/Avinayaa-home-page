import React, { useState, useEffect, useRef } from 'react';

interface IntroVideoProps {
    onComplete: () => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            // Auto-play the video
            video.play().catch(err => {
                console.log('Auto-play prevented:', err);
                // If auto-play fails, show a play button or skip
            });
        }
    }, []);

    const handleVideoEnd = () => {
        // Fade out and complete
        setIsVisible(false);
        setTimeout(() => {
            onComplete();
        }, 500); // Match fade duration
    };

    const handleSkip = () => {
        setIsVisible(false);
        setTimeout(() => {
            onComplete();
        }, 500);
    };

    if (!isVisible) {
        return (
            <div className="fixed inset-0 bg-black z-[200] transition-opacity duration-500 opacity-0 pointer-events-none" />
        );
    }

    return (
        <div className={`fixed inset-0 bg-black z-[200] flex items-center justify-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {/* Video */}
            <video
                ref={videoRef}
                className="w-full h-full object-cover"
                muted
                playsInline
                onEnded={handleVideoEnd}
            >
                <source src="/intro.mp4" type="video/mp4" />
                <source src="/intro.webm" type="video/webm" />
                Your browser does not support the video tag.
            </video>

            {/* Skip Button */}
            <button
                onClick={handleSkip}
                className="absolute top-8 right-8 px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-display font-bold uppercase tracking-[0.2em] hover:bg-white/20 transition-all"
            >
                Skip
            </button>
        </div>
    );
};
