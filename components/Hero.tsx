import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Flame, Leaf, Wind } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial states
    gsap.set(heroRef.current, { opacity: 0 });
    
    if (textRef.current) {
      gsap.set(textRef.current.children, { y: 30, opacity: 0 });
    }

    if (imageRef.current) {
      gsap.set(imageRef.current, { x: 30, opacity: 0 });
    }

    // Create animation timeline with better timing
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to(heroRef.current, {
      opacity: 1,
      duration: 0.6,
    })
    .to(textRef.current?.children || [], {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
    }, "-=0.3")
    .to(imageRef.current, {
      x: 0,
      opacity: 1,
      duration: 1,
    }, "-=0.6");

    // Cleanup function
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-emerald-50 overflow-visible"
      style={{ minHeight: '100vh' }}
    >
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-100/30 skew-x-12 transform translate-x-20"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-emerald-100/30 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center pt-20">
        <div ref={textRef} className="space-y-8">
          
          
          <h1 className="[font-size:46px] text-slate-800 leading-tight">
            Eastern Odisha’s First Large-Scale Biomass   
        <span className="text-emerald-600 italic relative">
               Pellet Manufacturer 
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-emerald-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>
          
          <p className="text-slate-600 text-lg md:text-xl max-w-lg leading-relaxed">
           We process diverse agricultural waste/residues such as paddy straw, rice husk, bamboo etc into high-calorific  non-torrefied biomass pellets for co-firing with coal in industrial boilers. We don't use any chemicals or binders. Our manufacturing unit  is located at Magalpur, Tehsil - Pipli, District - Puri, Odisha
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 flex items-center justify-center space-x-2 shadow-xl shadow-emerald-200"
            >
              <span>Connect With Us</span>
              <ArrowRight size={20} />
            </a>
            
          </div>

          
        </div>

        {/* Hero Visual */}
        <div ref={imageRef} className="hidden md:block relative">
          <div className="relative z-10">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-3xl opacity-20 blur-xl"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] max-w-md mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-700">
              <img
                src="/abc3.png"
                alt="Wood Pellets Close up"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/abc3.png';
                }}
              />
          
            </div>
          </div>
          
          {/* Decorative floating elements */}
          <div className="absolute top-1/4 -right-8 bg-white p-4 rounded-2xl shadow-xl animate-bounce duration-[3000ms]">
            <Flame className="text-orange-500" size={32} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;