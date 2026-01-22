
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";

const AnnaUniversity = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-blue-900 text-center border-b-2 border-blue-100 pb-4">
            ANNA UNIVERSITY, CHENNAI
          </h1>
          
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg group">
             <img 
               src="/anna_univ_brochure.jpg" 
               alt="Anna University" 
               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             />
          </div>

          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-100 space-y-6 text-slate-700 leading-relaxed text-justify">
             <p>
                Anna University was established on 4th September, 1978 as a unitary type of University. This University was named after Late Dr.C.N.Annadurai, former Chief Minister of Tamil Nadu. It offers higher education in Engineering, Technology, Architecture and Applied Sciences relevant to the current and projected needs of the society. Besides promoting research and disseminating knowledge gained therefrom, it fosters cooperation between the academic and industrial communities.
             </p>
             <p>
                The University is situated in the southern part of the city of Chennai and it is 3 kms. from the nearest Railway Station (Guindy) and 10 kms. from Chennai Airport. The University's Main Campus extends over 189 acres abutting the Adyar River on the north and Raj Bhavan on the south. The Madras Institute of Technology at Chrompet constitutes the second campus of the University which extends over 52 acres. A third campus extending over 5 acres is located at Taramani, Chennai. These campuses have a variety of buildings serving the various needs of the University community.
             </p>
             <p>
                In 2001, Anna University was converted to an affiliating type University by bringing together all the Engineering colleges in the State of Tamil Nadu and was again reconverted to the unitary type in 2010. In 2012, Anna University was again converted to an affiliating type of University by bringing together all the Engineering Colleges in the State of Tamil Nadu under one umbrella to ensure uniform quality in engineering education.
             </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AnnaUniversity;
