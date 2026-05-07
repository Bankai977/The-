/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  Star, 
  Wifi, 
  Waves, 
  Utensils, 
  Dumbbell, 
  Sparkles, 
  Plane,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Users,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Room {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
}

// --- Constants ---
const ROOMS: Room[] = [
  {
    id: 1,
    name: "Deluxe Ocean View",
    price: "$450",
    description: "Serene views of the azure coast with a private balcony and marble bath.",
    image: "https://images.unsplash.com/photo-1591088398332-8a77d399c845?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Aurelia Junior Suite",
    price: "$750",
    description: "Expanded living space featuring refined gold accents and premium curated art.",
    image: "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Presidential Sky Suite",
    price: "$1,200",
    description: "The pinnacle of luxury with panoramic views, private infinity pool, and butler service.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800"
  }
];

const AMENITIES = [
  { icon: Waves, title: "Infinity Pool", desc: "Temperature-controlled waters overlooking the sea." },
  { icon: Sparkles, title: "Royal Spa", desc: "Ancient holistic treatments and modern wellness rituals." },
  { icon: Utensils, title: "Grand Dining", desc: "Michelin-starred breakfast and candlelit dinners." },
  { icon: Dumbbell, title: "Elite Gym", desc: "State-of-the-art equipment with personal training." },
  { icon: Wifi, title: "High-Speed WiFi", desc: "Seamless connectivity throughout the entire resort." },
  { icon: Plane, title: "VIP Transfer", desc: "Complimentary luxury chauffeur from the airport." }
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Alexandra Thorne", rating: 5, comment: "An unparalleled experience of grace and sophistication. The staff anticipates every need before you even realize it." },
  { id: 2, name: "Marcus Vane", rating: 5, comment: "The Presidential Suite offered views I didn't think were possible. Truly a masterclass in luxury hospitality." },
  { id: 3, name: "Elena Rossi", rating: 5, comment: "The food at the restaurant was divine. Highly recommend the sunset spa treatment – absolute perfection." }
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&q=80&w=800"
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Rooms', href: '#rooms' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-navy/95 py-4 shadow-xl backdrop-blur-md' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl tracking-widest text-gold font-bold">
          THE GRAND <span className="text-white">AURELIA</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white/80 hover:text-gold transition-colors text-sm uppercase tracking-widest font-medium"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-gold hover:bg-gold-light text-navy px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105">
            BOOK NOW
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-navy border-t border-white/10 py-6 px-6 flex flex-col space-y-4 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-white text-lg font-medium tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-gold text-navy w-full py-3 rounded-lg font-bold">
              BOOK NOW
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Resort" 
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-4 font-bold"
        >
          Welcome to the Pinnacle of Luxury
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white font-serif text-5xl md:text-8xl mb-8 leading-tight"
        >
          Elevate Your <br /> <span className="italic">Perspective</span>
        </motion.h1>

        {/* Booking Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-4 rounded-2xl md:rounded-full max-w-5xl mx-auto flex flex-col md:flex-row gap-4"
        >
          <div className="flex-1 flex items-center px-4 py-2 md:py-0 border-b md:border-b-0 md:border-r border-white/20">
            <Calendar className="text-gold mr-3" size={20} />
            <div className="text-left">
              <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Check In</p>
              <input type="text" placeholder="Jan 24, 2026" className="bg-transparent text-white placeholder:text-white outline-none w-full text-sm font-medium" />
            </div>
          </div>
          <div className="flex-1 flex items-center px-4 py-2 md:py-0 border-b md:border-b-0 md:border-r border-white/20">
            <Calendar className="text-gold mr-3" size={20} />
            <div className="text-left">
              <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Check Out</p>
              <input type="text" placeholder="Jan 28, 2026" className="bg-transparent text-white placeholder:text-white outline-none w-full text-sm font-medium" />
            </div>
          </div>
          <div className="flex-1 flex items-center px-4 py-2 md:py-0">
            <Users className="text-gold mr-3" size={20} />
            <div className="text-left">
              <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold">Guests</p>
              <select className="bg-transparent text-white outline-none w-full text-sm font-medium cursor-pointer appearance-none">
                <option className="text-navy">2 Adults, 0 Children</option>
                <option className="text-navy">2 Adults, 1 Child</option>
                <option className="text-navy">1 Adult</option>
              </select>
            </div>
          </div>
          <button className="bg-gold hover:bg-gold-light text-navy px-10 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2">
            <Search size={18} />
            SEARCH
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const SectionHeading = ({ subtitle, title }: { subtitle: string, title: string | React.ReactNode }) => (
  <div className="text-center mb-16 px-6">
    <motion.p 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-gold tracking-[0.3em] uppercase text-xs mb-3 font-bold"
    >
      {subtitle}
    </motion.p>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-white font-serif text-4xl md:text-5xl"
    >
      {title}
    </motion.h2>
  </div>
);

const Rooms = () => {
  return (
    <section id="rooms" className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Unrivaled Comfort" title="Sacred Spaces & Sanctuaries" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOMS.map((room, idx) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/5]">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-lg border border-white/20 text-white px-4 py-2 rounded-full font-bold text-sm">
                  From {room.price}
                </div>
              </div>
              <h3 className="text-white text-2xl font-serif mb-2 group-hover:text-gold transition-colors">{room.name}</h3>
              <p className="text-white/60 text-sm mb-6 line-clamp-2 leading-relaxed">{room.description}</p>
              <button className="flex items-center text-gold font-bold tracking-widest text-xs border-b border-gold/30 pb-1 group-hover:border-gold transition-all">
                EXPLORE SUITE <ChevronRight size={14} className="ml-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Amenities = () => {
  return (
    <section id="amenities" className="py-24 bg-white/5 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="The Aurelia Life" title="Exquisite Facilities" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {AMENITIES.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start space-x-6 group"
            >
              <div className="bg-gold/10 p-4 rounded-2xl group-hover:bg-gold transition-colors duration-500">
                <item.icon className="text-gold group-hover:text-navy transition-colors duration-500" size={32} />
              </div>
              <div>
                <h4 className="text-white text-xl font-serif mb-2">{item.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Visual Journey" title="Captured Moments" />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedImage(img)}
              className="relative overflow-hidden rounded-2xl cursor-pointer group"
            >
              <img 
                src={img} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white hover:text-gold transition-colors">
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={selectedImage} 
              className="max-w-full max-h-full rounded-2xl shadow-2xl" 
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-white/5 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <SectionHeading subtitle="Guest Impressions" title="Whispers of Grandeur" />
        
        <div className="relative min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-center space-x-1">
                {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-white/90 text-2xl md:text-3xl font-serif italic leading-relaxed">
                "{TESTIMONIALS[current].comment}"
              </p>
              <div>
                <p className="text-gold font-bold tracking-widest text-sm uppercase">
                  {TESTIMONIALS[current].name}
                </p>
                <p className="text-white/40 text-xs mt-1 uppercase">Verified Guest</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center space-x-4 mt-12">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 space-y-8"
        >
          <p className="text-gold tracking-[0.3em] uppercase text-xs font-bold">Our Legacy</p>
          <h2 className="text-white font-serif text-4xl md:text-5xl leading-tight">
            A Sanctuary of <br /> Timeless <span className="italic">Elegance</span>
          </h2>
          <p className="text-white/60 leading-relaxed text-lg">
            Founded in 1892, The Grand Aurelia has stood as a beacon of sophistication on the Mediterranean coast. What began as a summer retreat for royalty has evolved into a world-renowned destination for those who seek the extraordinary.
          </p>
          <p className="text-white/60 leading-relaxed">
            Our philosophy is anchored in the art of hospitality – a delicate balance between grand tradition and modern innovation. Every corridor, every suite, and every meal is infused with the soul of our heritage.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div>
              <p className="text-gold text-3xl font-serif mb-1">130+</p>
              <p className="text-white/40 text-xs uppercase tracking-widest">Years of History</p>
            </div>
            <div>
              <p className="text-gold text-3xl font-serif mb-1">24/7</p>
              <p className="text-white/40 text-xs uppercase tracking-widest">Butlers at Service</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200" 
              alt="Hotel Heritage" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-64 h-64 border-2 border-gold/20 rounded-full animate-spin-slow" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gold/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading subtitle="Personalized Service" title="Touch the Grandeur" />
            
            <div className="space-y-10">
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1 font-bold">Location</p>
                  <p className="text-white text-lg font-medium">120 Aurelia Blvd, Coastline Riviera, France</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1 font-bold">Reservations</p>
                  <p className="text-white text-lg font-medium">+33 (0) 1 45 67 89 00</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1 font-bold">Inquiries</p>
                  <p className="text-white text-lg font-medium">concierge@grandaurelia.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 rounded-2xl overflow-hidden h-64 relative border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                alt="Location Map" 
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-navy/80 backdrop-blur-md px-6 py-4 rounded-xl border border-gold/30 flex items-center space-x-3">
                  <MapPin className="text-gold" />
                  <span className="text-white font-medium tracking-wide">VIEW ON MAPS</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-navy p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative"
          >
            <h3 className="text-white text-3xl font-serif mb-8 text-center italic">Send a Request</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-white/40 text-[10px] uppercase tracking-widest mb-2 block font-bold">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold focus:outline-none transition-all" />
                </div>
                <div>
                  <label className="text-white/40 text-[10px] uppercase tracking-widest mb-2 block font-bold">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold focus:outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="text-white/40 text-[10px] uppercase tracking-widest mb-2 block font-bold">Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-gold focus:outline-none transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-gold hover:bg-gold-light text-navy font-bold py-5 rounded-xl transition-all shadow-lg hover:shadow-gold/20 transform hover:-translate-y-1">
                DISPATCH MESSAGE
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
          <div className="text-center md:text-left max-w-sm">
            <h2 className="font-serif text-2xl tracking-widest text-gold font-bold mb-6 italic">
              THE GRAND AURELIA
            </h2>
            <p className="text-white/40 text-sm leading-relaxed italic">
              "To experience The Grand Aurelia is to discover the soul of the coast. We invite you to lose yourself in the grace of our heritage and the warmth of our welcome."
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-16 gap-y-8">
            <div className="space-y-4">
              <h4 className="text-white text-xs uppercase tracking-[0.2em] font-bold">Resort</h4>
              <ul className="space-y-2">
                <li><a href="#rooms" className="text-white/50 hover:text-gold text-sm transition-colors">Our Rooms</a></li>
                <li><a href="#amenities" className="text-white/50 hover:text-gold text-sm transition-colors">Experiences</a></li>
                <li><a href="#gallery" className="text-white/50 hover:text-gold text-sm transition-colors">The Gallery</a></li>
                <li><a href="#" className="text-white/50 hover:text-gold text-sm transition-colors">Dining</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white text-xs uppercase tracking-[0.2em] font-bold">Company</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-white/50 hover:text-gold text-sm transition-colors">Our Story</a></li>
                <li><a href="#" className="text-white/50 hover:text-gold text-sm transition-colors">Careers</a></li>
                <li><a href="#" className="text-white/50 hover:text-gold text-sm transition-colors">Press Room</a></li>
                <li><a href="#contact" className="text-white/50 hover:text-gold text-sm transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="hidden sm:block space-y-4">
              <h4 className="text-white text-xs uppercase tracking-[0.2em] font-bold">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/50 hover:text-gold text-sm transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-white/50 hover:text-gold text-sm transition-colors">Terms of Stay</a></li>
                <li><a href="#" className="text-white/50 hover:text-gold text-sm transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs tracking-wide">
            © 2026 THE GRAND AURELIA RESORT. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-white/30 hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-white/30 hover:text-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-white/30 hover:text-gold transition-colors"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-navy font-sans text-white min-h-screen selection:bg-gold/30 selection:text-gold">
      <Navbar />
      <main>
        <Hero />
        <Rooms />
        <Amenities />
        <Gallery />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      
      {/* Scroll indicator for hero */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold to-transparent opacity-50 relative">
          <motion.div 
            animate={{ y: [0, 64, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gold rounded-full"
          />
        </div>
      </motion.div>

      <style>{`
        @keyframes subtle-zoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .animate-subtle-zoom {
          animation: subtle-zoom 20s ease-out infinite alternate;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </div>
  );
}

