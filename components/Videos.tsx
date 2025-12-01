import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const videos = [
  {
    id: 1,
    title: "BioAgri Factory Tour",
    subtitle: "See where the magic happens",
    thumbnail: "https://video.gumlet.io/67489ec0dad6bb7514b3bf09/69282b364384371c9e716414/thumbnail-1-0.png?v=1764240249367",
    videoUrl: "https://video.gumlet.io/67489ec0dad6bb7514b3bf09/69282b364384371c9e716414/download.mp4"
  },
  {
    id: 2,
    title: "The Production Process",
    subtitle: "From raw wood to clean energy",
    thumbnail: "https://video.gumlet.io/67489ec0dad6bb7514b3bf09/69282b361f915ae256750d50/thumbnail-1-0.png?v=1764240250156",
    videoUrl: "https://video.gumlet.io/67489ec0dad6bb7514b3bf09/69282b361f915ae256750d50/download.mp4"
  },
  {
    id: 3,
    title: "Customer Success Story",
    subtitle: "Industrial heating transition",
    thumbnail: "https://video.gumlet.io/67489ec0dad6bb7514b3bf09/69282b36c82ce6f447b578ee/thumbnail-1-0.png?v=1764240244042",
    videoUrl: "https://video.gumlet.io/67489ec0dad6bb7514b3bf09/69282b36c82ce6f447b578ee/download.mp4"
  }
];

const Videos: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      const videoCards = el.querySelectorAll('.video-card');
      
      gsap.fromTo(videoCards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            toggleActions: 'play none none none'
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handlePlayVideo = (video: typeof videos[0]) => {
    setSelectedVideo(video);
    setIsPlaying(true);
  };

  const handleCloseModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    setSelectedVideo(null);
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="videos" className="py-24 bg-slate-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">Media Gallery</h2>
          <h3 className="[font-size:46px] text-slate-900 mb-6">See Us In Action</h3>
          <p className="text-slate-600 text-lg">
          From agricultural waste to Pellets 
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="video-card group cursor-pointer" onClick={() => handlePlayVideo(video)}>
              <div className="relative rounded-3xl overflow-hidden shadow-lg shadow-blue-900/5 aspect-video mb-6">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/50">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 pl-1 shadow-sm">
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-2">
                <h4 className="text-xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{video.title}</h4>
                <p className="text-slate-500 text-sm mt-1">{video.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <X size={20} className="text-slate-800" />
              </button>

              {/* Video player */}
              <div className="relative aspect-video bg-black">
                <video
                  ref={videoRef}
                  src={selectedVideo.videoUrl}
                  className="w-full h-full object-contain"
                  autoPlay
                  controls={false}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />

                {/* Custom play/pause overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {!isPlaying && (
                    <div className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/50">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-emerald-600 pl-1">
                        <Play size={32} fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Play/Pause button */}
                <button
                  onClick={handlePlayPause}
                  className="absolute bottom-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                >
                  {isPlaying ? (
                    <Pause size={20} className="text-slate-800" />
                  ) : (
                    <Play size={20} className="text-slate-800 pl-1" />
                  )}
                </button>
              </div>

              {/* Video info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedVideo.title}</h3>
                <p className="text-slate-600">{selectedVideo.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Videos;