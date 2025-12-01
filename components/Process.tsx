import React, { useRef, useEffect } from 'react';
import { Truck, Package, Flame, Factory, TreePine } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { id: 1, title: "Pioneer", desc: "First-mover advantage in Odisha’s biomass pellet sector", icon: <TreePine size={24} /> },
  { id: 2, title: "Reliability", desc: "Direct sourcing ensures consistent, uninterrupted supply", icon: <Flame size={24} /> },
  { id: 3, title: "Precision", desc: "Engineered pellets with reliable calorific value", icon: <Factory size={24} /> },
  { id: 4, title: "Compliance", desc: "Fully aligned with India’s national co-firing and renewable fuel mandates", icon: <Package size={24} /> },
  { id: 5, title: "Integrity", desc: "Transparent, community-focused operations", icon: <Truck size={24} /> },
   { id: 6, title: "Proximity", desc: "Strategically located plant for efficient distribution", icon: <Truck size={24} /> },
];

const Process: React.FC = () => {
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate the progress line
    if (lineRef.current) {
      gsap.fromTo(lineRef.current, 
        { height: '0%' }, 
        { 
          height: '100%', 
          ease: 'none',
          scrollTrigger: {
            trigger: "#process-container",
            start: "top center",
            end: "bottom center",
            scrub: 1
          }
        }
      );
    }

    // Animate step cards individually with vertical fade-in only
    if (stepsRef.current) {
      const stepCards = stepsRef.current.querySelectorAll('.step-card');
      stepCards.forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
        {/* Background Decorative */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30"></div>

      <div className="container mx-auto px-6 relative z-10" id="process-container">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">WHY CHOOSE US</h2>
          <h3 className="[font-size:46px] text-slate-900">Why Leading Industries Choose Eastern Bioagri
</h3>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-100 transform -translate-x-1/2 hidden md:block"></div>
          <div ref={lineRef} className="absolute left-1/2 top-0 w-0.5 bg-gradient-to-b from-emerald-500 to-blue-500 transform -translate-x-1/2 origin-top hidden md:block"></div>

          <div ref={stepsRef} className="space-y-12">
            {steps.map((step, index) => (
              <div key={step.id} className={`step-card flex flex-col md:flex-row items-center justify-between relative gap-8`}>
                
                {/* Left Side Content (or empty space) */}
                <div className={`flex-1 ${index % 2 === 0 ? '' : 'hidden md:block'}`}>
                  {index % 2 !== 0 && (
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-right">
                      <h4 className="text-xl font-bold text-slate-800">{step.title}</h4>
                      <p className="text-slate-600 mt-2">{step.desc}</p>
                    </div>
                  )}
                </div>

                {/* Center Icon */}
                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-white border-4 border-white shadow-lg shadow-blue-900/10 z-10 text-emerald-600">
                  {step.icon}
                </div>

                {/* Right Side Content (or empty space) */}
                <div className={`flex-1 ${index % 2 === 0 ? '' : 'hidden md:block'}`}>
                  {index % 2 === 0 && (
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
                      <h4 className="text-xl font-bold text-slate-800">{step.title}</h4>
                      <p className="text-slate-600 mt-2">{step.desc}</p>
                    </div>
                  )}
                </div>

                {/* Mobile Content - Shows on mobile only */}
                <div className="md:hidden w-full pl-4">
                  <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <h4 className="text-xl font-bold text-slate-800">{step.title}</h4>
                    <p className="text-slate-600 mt-2">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;