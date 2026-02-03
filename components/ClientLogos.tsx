"use client";

import { motion } from "motion/react";

export function ClientLogos() {
  const logos = [
    { name: "Google", width: "w-20" },
    { name: "Microsoft", width: "w-24" },
    { name: "Spotify", width: "w-20" },
    { name: "Netflix", width: "w-20" },
    { name: "Airbnb", width: "w-20" },
    { name: "Uber", width: "w-16" },
  ];

  return (
    <section className="py-20 px-8 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto text-center"
      >
        <p className="text-sm font-medium text-muted-foreground mb-12">
          Estúdios e freelancers que confiam em nossa plataforma
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-items-center mb-16">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              whileHover={{ scale: 1.1 }}
              className={`${logo.width} h-12 bg-muted/50 dark:bg-white/10 rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-muted dark:hover:bg-white/20 border border-border/30`}
            >
              <span className="text-xs text-muted-foreground dark:text-white/70 font-semibold">
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-12"
        >
          <div className="flex items-center space-x-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.div
                  key={star}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 + star * 0.05, duration: 0.3 }}
                  className="w-5 h-5 bg-[var(--monday-yellow)] rounded-sm mr-1"
                  style={{
                    clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                  }}
                ></motion.div>
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">4.8/5 estrelas</span>
          </div>
          
          <div className="text-sm text-muted-foreground font-medium">
            Baseado em mais de 10.000 avaliações
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
