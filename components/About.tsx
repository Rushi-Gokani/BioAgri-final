import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Recycle, TrendingUp, Award, Users, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Set initial states
    const featureCards = el.querySelectorAll('.feature-card');
    gsap.set(featureCards, { y: 60, opacity: 0 });

    if (storyRef.current) {
      gsap.set(storyRef.current, { opacity: 0, y: 40 });
    }

    // Story section animation with ScrollTrigger
    if (storyRef.current) {
      gsap.to(storyRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    }

    // Feature cards animation with ScrollTrigger and stagger
    gsap.to(featureCards, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Company Story Section */}
        <div ref={storyRef} className="story-section grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-emerald-100 rounded-full z-0"></div>
             <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-100 rounded-full z-0"></div>
             <img
               src="/abc2.jpeg"
               alt="BioAgri Factory Team"
               className="relative z-10 rounded-3xl shadow-2xl shadow-blue-900/10 w-full object-cover aspect-square border-4 border-white"
               onError={(e) => {
                 const target = e.target as HTMLImageElement;
                 target.src = '/abc2.jpeg';
               }}
             />
           
          </div>
          
          <div className="md:pl-10">
           
            <h3 className="[font-size:46px] text-slate-900 mb-6">WHO WE ARE
</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
            Eastern Bioagri Private Limited, having its registered office in Bhubaneswar and manufacturing unit in Mangalpur, Pipli, Odisha,  is a pioneering venture at the intersection of bioenergy, agriculture and sustainability.

           </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
          Aligned with India’s national co-firing mandate, our efforts actively contribute to the MNRE's (Ministry of Renewable Energy) mission to scale up the use of  clean energy and reduce fossil-fuel dependence.
            </p>
           
            


          </div>
        </div>

        {/* Features Grid */}
      
      </div>
    </section>
  );
};

export default About;