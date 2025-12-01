import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Users, Briefcase, RefreshCw, Wind, TrendingDown, IndianRupee, Factory } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Sustainability: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const impactCardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Set initial states for impact cards
    const impactCards = el.querySelectorAll('.impact-card');
    gsap.set(impactCards, { y: 60, opacity: 0 });

    // Animate impact cards with ScrollTrigger and stagger
    gsap.to(impactCards, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: impactCardsRef.current,
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const impacts = [
    {
      icon: Wind,
      title: 'Cleaner Emissions',
      description: `Biomass Pellets are considered carbon neutral and emit zero to neglible pollutants into earth's atmosphere vis-a-vis fossil fuels`,
      color: 'emerald',
      bgGradient: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: IndianRupee,
      title: 'Income for Farmers',
      description: 'Agricultural residue becomes a monetized asset, reducing waste and supporting rural families.',
      color: 'blue',
      bgGradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'Local Employment',
      description: 'Our supply chain creates jobs in collection, logistics, plant operations and maintenance.',
      color: 'emerald',
      bgGradient: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: RefreshCw,
      title: 'Circular Economy',
      description: 'Every ton of waste converted prevents landfill accumulation and open-field burning — turning waste into energy.',
      color: 'blue',
      bgGradient: 'from-blue-500 to-blue-600'
    }
  ];

  return (
    <section id="sustainability" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30 overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">
            OUR SUSTAINABILITY IMPACT
          </h2>
          <h3 className="[font-size:46px] text-slate-900 mb-6">
            Impact That Matters — Environmentally & Socially
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our work goes beyond energy production. We're building a sustainable ecosystem that benefits the environment, farmers, and local communities where we operate.
          </p>
        </div>

        {/* Impact Cards Grid */}
        <div ref={impactCardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((impact, index) => {
            const Icon = impact.icon;
            return (
              <div
                key={index}
                className="impact-card group relative bg-white rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-2 border border-slate-100 overflow-hidden"
              >
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${impact.bgGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <div className={`relative w-16 h-16 mb-6 bg-${impact.color}-100 rounded-2xl flex items-center justify-center text-${impact.color}-600 transition-all duration-500 group-hover:scale-110 group-hover:bg-${impact.color}-600 group-hover:text-white group-hover:rotate-6`}>
                  <Icon size={32} strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="relative">
                  <h4 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-slate-900 transition-colors">
                    {impact.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {impact.description}
                  </p>
                </div>

                {/* Decorative Corner Element */}
                <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-${impact.color}-100 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats Section */}
       

      </div>
    </section>
  );
};

export default Sustainability;
