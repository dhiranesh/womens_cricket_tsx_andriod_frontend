
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";

const KSRCT = () => {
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
            K.S.Rangasamy College of Technology
          </h1>

          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg group">
             <img 
               src="/ksrct_brochure.png" 
               alt="KSRCT Campus" 
               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
             />
          </div>
          
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-100 space-y-6 text-slate-700 leading-relaxed text-justify">
             <p className="font-medium text-blue-900/80 italic text-center">
               (Autonomous Institution, Affiliated to Anna University, Chennai)
             </p>
             <p>
                K.S.Rangasamy College of Technology (KSRCT), established in 1994 and conferred Autonomous status in 2007, is a premier institution in Tamil Nadu committed to delivering high-quality technical education and fostering innovation-driven learning. The institution offers 13 UG, 10 PG, and 20 Ph.D. programmes, and holds prestigious accreditations including NAAC A++ (score 3.56) and NBA Tier-I for all eligible UG programmes and the MBA programme.
             </p>
             <p>
                KSRCT is recognized under UGC 2(f) & 12(B) and features in national rankings, including the NIRF Engineering Rank Band 201–300 (2024), Innovation Rank Band 51–100 (2023), and QS I-Gauge Diamond Category. The institution has received ₹8.48 crore under the National Technical Textiles Mission (NTTM) and has built a strong research culture with ₹45+ crore in sponsored projects from DST, DBT, DAE, CSIR, DRDO, ISRO, and other national funding agencies. 
             </p>
             <p>
                Recognized as a DSIR-SIRO research institute, it encompasses 20 Anna University-approved research centres and a TNSCST IPR Cell, and has secured DBT-STAR and DST-FIST (twice) support. Its vibrant innovation and startup ecosystem is powered by the AICTE IDEA Lab, MSME Business Incubator, and Atal Community Innovation Centre. The Institutions Innovation Council (IIC) has earned the highest star rating and Mentor Institution status, further strengthening the campus innovation culture. With a strong focus on societal impact, technology development, entrepreneurship, and alignment with the United Nations Sustainable Development Goals (SDGs), KSRCT continues to shape competent, innovative, and socially responsible engineers.
             </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default KSRCT;
