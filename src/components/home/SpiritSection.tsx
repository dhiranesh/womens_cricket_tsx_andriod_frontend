
import React from 'react';
import { motion } from 'framer-motion';
import southZoneMap from '@/assets/south_zone_map.png';

const SpiritSection = () => {
  return (
    <section className="py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Background with slight gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white to-orange-50/50 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Content Side */}
        <div className="space-y-8 animate-fade-in-up">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 to-indigo-600 mb-4">
              The Spirit of the South Zone
            </h2>
            <div className="h-1 w-20 bg-indigo-500 rounded-full mb-6"></div>
            <p className="text-gray-700 leading-relaxed text-lg">
              In the vibrant visual provided, the dynamic landscape of the South Zone is artistically highlighted. The illustrious states of Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana are showcased, symbolizing the diverse yet united spirit of the participating universities. Through this tournament, a stage is set where geographical boundaries are transcended by the shared passion for cricket, and the finest athletic talent from these regions is brought together in Tiruchengode. The glowing borders in the image are seen as a representation of the burning competitive spirit that is carried by every team.
            </p>
          </div>

          <div className="p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-indigo-100 shadow-sm">
            <h3 className="text-xl font-semibold text-indigo-900 mb-3">Official Welcome Note</h3>
            <p className="text-gray-700 italic">
              "A Warm Welcome to the South Zone Contingents"
            </p>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
              A prestigious and heartfelt welcome is extended to all the university teams arriving from the length and breadth of South India. The hosting privileges are exercised with great pride by Anna University and the K.S. Rangasamy College of Technology. The presence of every player and official is deeply valued. It is hoped that the hospitality of Tamil Nadu is enjoyed and that a memorable experience of camaraderie and competition is found within our campus.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-indigo-900">Tournament Highlights</h3>
            <ul className="space-y-3">
              {[
                { title: "Upholding Sportsmanship", text: "The esteemed cooperation of all teams is solicited to ensuring the tournament is conducted in the true spirit of sportsmanship." },
                { title: "Professional Standards", text: "Technical support is being provided by Tamil Nadu Cricket Association Officials to ensure that professional standards are maintained throughout the event." },
                { title: "Cultural Exploration", text: "Opportunities to explore the rich history of the region are made available. Visits to renowned landmarks, such as the ancient Ardhanareeswarar Temple and the scenic Kodiveri Dam, are suggested for teams during their leisure time." },
                { title: "Quality Infrastructure", text: "Matches are to be played on well-prepared matting wickets, and high-quality 4-piece cricket balls (SF Yarker and SG) are to be utilized to ensure the best gameplay experience." }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-orange-500 shrink-0" />
                  <div>
                    <span className="font-medium text-gray-900">{item.title}:</span>{" "}
                    <span className="text-gray-600 text-sm">{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Image Side with Animation */}
        <div className="relative group">
          {/* Animated Background Blob */}
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-300 via-indigo-300 to-purple-300 rounded-xl opacity-30 blur-2xl animate-pulse group-hover:opacity-50 transition-opacity duration-1000"></div>
          
          {/* Moving shine effect wrapper */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
             {/* The "randomly going through" animation effect - using a wandering spotlight */}
            <motion.div 
               className="absolute w-32 h-32 bg-white/30 blur-3xl rounded-full z-20 pointer-events-none"
               animate={{ 
                 top: ["0%", "80%", "20%", "60%", "10%", "90%"],
                 left: ["0%", "20%", "80%", "10%", "90%", "30%"],
                 opacity: [0.3, 0.6, 0.3, 0.5, 0.2, 0.4]
               }}
               transition={{ 
                 duration: 20, 
                 repeat: Infinity, 
                 ease: "linear",
                 repeatType: "mirror"
               }}
            />
            {/* Secondary random glimmer */}
             <motion.div 
               className="absolute w-20 h-20 bg-indigo-400/30 blur-2xl rounded-full z-20 pointer-events-none"
               animate={{ 
                 top: ["50%", "10%", "70%", "30%", "80%"],
                 left: ["50%", "90%", "20%", "60%", "10%"],
               }}
               transition={{ 
                 duration: 15, 
                 repeat: Infinity, 
                 ease: "easeInOut",
                 repeatType: "mirror"
               }}
            />
            
            <img 
              src={southZoneMap} 
              alt="South Zone Map" 
              className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
            />
            
            {/* Overlay Gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 via-transparent to-transparent z-10"></div>
            
            <div className="absolute bottom-4 left-4 right-4 z-20">
               <div className="bg-white/90 backdrop-blur text-xs font-medium text-indigo-900 px-3 py-1.5 rounded-full inline-block shadow-lg">
                 South Zone Inter-University Women's Cricket Tournament
               </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SpiritSection;
