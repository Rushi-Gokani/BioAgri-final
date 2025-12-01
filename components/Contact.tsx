import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const contactInfoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate contact info
    if (contactInfoRef.current) {
      const contactItems = contactInfoRef.current.querySelectorAll('.contact-item');
      gsap.fromTo(contactItems,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactInfoRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    // Animate form
    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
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
    <footer id="contact" className="bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <div ref={contactInfoRef}>
            <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Get In Touch</h2>
            <h3 className="[font-size:46px] mb-6">Ready to Switch to Green Energy?</h3>
            <p className="text-blue-100 mb-8 max-w-md text-lg">
              Contact our sales team for bulk orders, technical specifications, or to schedule a factory visit.
            </p>
            
            <div className="space-y-6">
              <div className="contact-item flex items-start space-x-4">
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-full text-emerald-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Eastern Bioagri Private Limited</h5>
                  <p className="text-blue-100"> Behind Durgadaspur Gram Panchayat Office, <br></br>P.O - Mangalpur, Tehsil - Pipli, <br></br>Dist -Puri, Odisha 752104</p>
                </div>
              </div>

              <div className="contact-item flex items-start space-x-4">
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-full text-emerald-400">
                  <Mail size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Email Us</h5>
                  <p className="text-blue-100">dipsroy@gmail.com</p>
                </div>
              </div>

              <div className="contact-item flex items-start space-x-4">
                <div className="bg-white/10 backdrop-blur-sm p-3 rounded-full text-emerald-400">
                  <Phone size={20} />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Call Us Or Whatsapp Us</h5>
                  <a href="https://wa.me/919004397231" target="_blank" rel="noopener noreferrer" className="text-blue-100 hover:text-white transition-colors">+91 900439 7231</a>
                </div>
              </div>
            </div>
          </div>

          <div ref={formRef} className="bg-white rounded-3xl p-8 md:p-10 text-slate-800 shadow-2xl shadow-black/20">
            <h4 className="[font-size:24px] mb-6 text-slate-900">Send a Message</h4>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">First Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Phone</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Company / Industry</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all" />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all resize-none"></textarea>
              </div>

              <button type="button" className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-0.5">
                Send Message <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-blue-200 text-sm">© 2025 BioAgri. All rights reserved.</p>
          <p className="text-blue-200 text-sm">Mindfully Scrafted by <a href="https://scraft.studio/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Scraft</a></p>

          <div className="flex space-x-6">
            <a href="#" className="text-blue-200 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Contact;