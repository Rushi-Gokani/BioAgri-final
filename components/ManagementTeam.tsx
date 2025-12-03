import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Award, Target, Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ManagementTeam: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Set initial states
    const teamCards = el.querySelectorAll('.team-card');
    gsap.set(teamCards, { y: 50, opacity: 0 });

    if (headingRef.current) {
      gsap.set(headingRef.current, { opacity: 0, y: 30 });
    }

    // Heading animation with ScrollTrigger
    if (headingRef.current) {
      gsap.to(headingRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    }

    // Team cards animation with ScrollTrigger and stagger
    gsap.to(teamCards, {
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

  const teamMembers = [
    {
      name: "Dipesh Roy",
      position: "MD & Founder",
      description: "Engineering graduate with a Management Degree and with over 30 years corporate experience.",
      icon: <Target size={24} />,
      achievements: [
        "Engineering graduate",
        "Management Degree",
        "30+ years corporate experience"
      ]
    },
    {
      name: "Chogyal Tshering La",
      position: "Co Founder",
      description: "Management Graduate with over 30 years of international and domestic corporate experience.",
      icon: <Award size={24} />,
      achievements: [
        "Management Graduate",
        "International corporate experience",
        "Domestic corporate experience"
      ]
    }
  ];

  return (
    <section id="management" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div ref={headingRef} className="text-center max-w-4xl mx-auto mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-emerald-500">
              <Users size={32} />
            </div>
          </div>
          <h2 className="[font-size:46px] text-slate-900 mb-6">Management Team </h2>
         
        </div>

        {/* Team Members Grid */}
        <div ref={containerRef} className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="team-card group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-emerald-200 relative overflow-hidden"
            >
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-x-16 -translate-y-16"></div>

              <div className="relative z-10">
                {/* Team Member Image */}
                <div className="relative -mx-8 -mt-8 mb-8">
                  <div className="aspect-square overflow-hidden rounded-t-3xl bg-gradient-to-br from-slate-100 to-slate-200">
                    <img
                      src={index === 0 ? '/123.jpg' : '/456.jpg'}
                      alt={`${member.name} - ${member.position}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://images.unsplash.com/photo-${index === 0 ? '1507003211169-0a1dd7228f2d' : '1500648767791-00dcc994a43e'}?w=400&h=400&fit=crop&crop=face&auto=format`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Position Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-200 shadow-lg">
                    <p className="text-emerald-600 font-semibold text-sm">{member.position}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="px-8 pb-8">
                  {/* Member Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl text-slate-900 mb-2">{member.name}</h3>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-blue-500 group-hover:text-white transition-all duration-300">
                      {member.icon}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {member.description}
                  </p>

                  {/* Achievements */}
               
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leadership Philosophy Section */}
     
      </div>
    </section>
  );
};

export default ManagementTeam;