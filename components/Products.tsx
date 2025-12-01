import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Info, ArrowRight, Package, ShieldCheck, Flame, Scale } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Products: React.FC = () => {
  const productCardRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);
  const packagingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate main product card
    if (productCardRef.current) {
      gsap.fromTo(productCardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: productCardRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    // Animate specs section
    if (specsRef.current) {
      gsap.fromTo(specsRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    // Animate packaging section
    if (packagingRef.current) {
      gsap.fromTo(packagingRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: packagingRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="products" className="py-24 bg-blue-50/50">
      <div className="container mx-auto px-6">
       

        {/* Main Product Feature */}
        <div ref={productCardRef} className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-blue-900/5 mb-16">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Section */}
            <div className="relative h-[400px] lg:h-auto overflow-hidden group">
              <img
                src="/abc.jpeg"
                alt="Premium Wood Pellets"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-8 left-8 right-8">
                 <div className="flex items-center space-x-4 mb-4">
                   <div className="bg-emerald-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                     ENplus A1 Certified
                   </div>
                   <div className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                     100% Pine
                   </div>
                 </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">WHAT WE DO</h2>
               <h4 className="[font-size:46px] text-slate-900 mb-6">Turning Agricultural Waste Into High-Performance Biofuel
</h4>
               <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Our operations are built for scale, efficiency and environmental stewardship. From rural residue collection to modern pelletization, every step is engineered to ensure consistent quality and reliability for heavy industries.

               </p>

               <div className="space-y-6 mb-10">
                 {/* Step 1 - Collection */}
                 <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        1
                      </div>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-slate-800 text-lg mb-2">Collection</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        We procure crop residues directly from farmers through organized rural networks — reducing open-field burning and creating new income streams.
                      </p>
                    </div>
                 </div>

                 {/* Step 2 - Processing */}
                 <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        2
                      </div>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-slate-800 text-lg mb-2">Processing</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        At our Pipli facility, residues undergo drying, shredding and pelletization using industry-compliant systems designed for calorific consistency.
                      </p>
                    </div>
                 </div>

                 {/* Step 3 - Industrial Supply */}
                 <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        3
                      </div>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-slate-800 text-lg mb-2">Industrial Supply</h5>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        We deliver biomass pellets engineered for efficient combustion in industrial boilers, supporting government co-firing targets and renewable energy compliance.
                      </p>
                    </div>
                 </div>
               </div>

               <button className="self-start px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-emerald-200 flex items-center space-x-2">
                 <span>Request Sample</span>
                 <ArrowRight size={20} />
               </button>
            </div>
          </div>
        </div>

        {/* Technical Specs & Packaging Split */}
     
         {/* Industries We Serve */}
         <div className="mt-24">
           <div className="text-center mb-16">
             <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
             <p className="text-lg text-slate-600 max-w-3xl mx-auto">
Fueling India’s Growth — Sustainably
             </p>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
             {/* Power Generation */}
             <div className="group bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl p-8 text-center transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-2 border border-slate-600/30">
               <div className="w-16 h-16 mx-auto mb-6 bg-slate-600/50 rounded-full flex items-center justify-center text-slate-200 transition-all duration-500 group-hover:bg-slate-500/60 group-hover:scale-110">
                 <Flame size={32} strokeWidth={2} />
               </div>
               <h3 className="text-white font-bold text-lg">Power & Energy Plants</h3>
             </div>

             {/* Heavy Industries */}
             <div className="group bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl p-8 text-center transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-2 border border-slate-600/30">
               <div className="w-16 h-16 mx-auto mb-6 bg-slate-600/50 rounded-full flex items-center justify-center text-slate-200 transition-all duration-500 group-hover:bg-slate-500/60 group-hover:scale-110">
                 <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                 </svg>
               </div>
               <h3 className="text-white font-bold text-lg">Steel & Metal Processing Units
</h3>
             </div>

             {/* Steel & Metals */}
             <div className="group bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl p-8 text-center transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-2 border border-slate-600/30">
               <div className="w-16 h-16 mx-auto mb-6 bg-slate-600/50 rounded-full flex items-center justify-center text-slate-200 transition-all duration-500 group-hover:bg-slate-500/60 group-hover:scale-110">
                 <Scale size={32} strokeWidth={2} />
               </div>
               <h3 className="text-white font-bold text-lg">Dairy & Food Processing Industries
</h3>
             </div>

             {/* Manufacturing */}
             <div className="group bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl p-8 text-center transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-2 border border-slate-600/30">
               <div className="w-16 h-16 mx-auto mb-6 bg-slate-600/50 rounded-full flex items-center justify-center text-slate-200 transition-all duration-500 group-hover:bg-slate-500/60 group-hover:scale-110">
                 <Package size={32} strokeWidth={2} />
               </div>
               <h3 className="text-white font-bold text-lg">Large Manufacturing Boilers & Furnaces</h3>
             </div>

             {/* Sustainable Energy */}
            
           </div>
         </div>

      </div>
    </section>
  );
};

export default Products;