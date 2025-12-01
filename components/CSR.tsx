import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Heart, Users, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CSR: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Animate the entire section
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="csr" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Main CSR Section - 50/50 Layout */}
        <div ref={containerRef} className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-blue-900/5">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Section - 50% */}
            <div className="relative h-[500px] lg:h-auto overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" 
                alt="Children learning English in village classroom" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-emerald-500 text-white px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg inline-block">
                  Empowering Communities
                </div>
              </div>
            </div>

            {/* Content Section - 50% */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">
                CSR INITIATIVES
              </h2>
              
              <h3 className="[font-size:46px] text-slate-900 mb-6">
                Our CSR: Empowering Children Through Education
              </h3>
              
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                We believe sustainability begins with people. Our CSR initiative focuses on providing spoken English education and learning support to children in nearby villages — helping them build confidence, communication skills and future opportunities.
              </p>

              {/* Impact Highlights */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      <BookOpen size={24} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-slate-800 mb-1">Spoken English Classes</h5>
                    <p className="text-sm text-slate-600">
                      Regular sessions to improve communication and language skills
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                      <GraduationCap size={24} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-slate-800 mb-1">Learning Support</h5>
                    <p className="text-sm text-slate-600">
                      Academic assistance and mentorship for holistic development
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      <Heart size={24} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-slate-800 mb-1">Building Confidence</h5>
                    <p className="text-sm text-slate-600">
                      Creating opportunities for rural children to dream bigger
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div>
                  <p className="text-3xl font-bold text-emerald-600 mb-1">100+</p>
                  <p className="text-sm text-slate-600 uppercase tracking-wider">Children Reached</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600 mb-1">5+</p>
                  <p className="text-sm text-slate-600 uppercase tracking-wider">Villages Covered</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CSR;
