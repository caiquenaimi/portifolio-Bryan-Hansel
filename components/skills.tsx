"use client";

import { motion } from "framer-motion";
import {
  Sparkles, Zap, GitBranch, PenTool, Layout, Layers, Users, MousePointer2,
  Palette, Building2, Instagram, Printer, Presentation, Camera, BookOpen,
} from "lucide-react";

/* ===== Inteligência Artificial ===== */
const aiSkills = [
  { name: "Geração de Imagens", icon: Sparkles, desc: "Direção de arte e criação visual generativa." },
  { name: "Automação de Tarefas", icon: Zap, desc: "Otimização de processos e ganhos de eficiência." },
  { name: "Criação de Fluxos", icon: GitBranch, desc: "Arquitetura de sistemas inteligentes e lógica de IA." },
  { name: "Criação de Conteúdo", icon: PenTool, desc: "Estratégia e escala na produção de ativos digitais." },
];

/* ===== Estratégia & Branding ===== */
const strategicSkills = [
  "Branding & Rebranding",
  "Posicionamento de Marca",
  "Arquitetura de Marca",
  "Storytelling Institucional",
  "Direção Criativa aplicada ao negócio",
  "Comunicação B2B",
  "Tradução de linguagem técnica",
  "Clareza e coerência estratégica",
];

/* ===== Design & Comunicação Visual ===== */
// span: posição no bento (mobile 2 col / md 3 col / lg 4 col)
const creativeSkills = [
  {
    title: "Identidade Visual Completa",
    desc: "Construção de sistemas visuais consistentes, funcionais e escaláveis.",
    icon: Palette,
    span: "col-span-2 md:row-span-2 min-h-[220px]",
  },
  {
    title: "Design Institucional",
    desc: "Comunicação visual alinhada à estratégia e posicionamento da marca.",
    icon: Building2,
    span: "",
  },
  {
    title: "Design para Mídias Sociais",
    desc: "Conteúdo visual estratégico para presença digital contínua.",
    icon: Instagram,
    span: "",
  },
  {
    title: "Materiais Impressos",
    desc: "Peças gráficas pensadas para impacto, clareza e acabamento.",
    icon: Printer,
    span: "",
  },
  {
    title: "Materiais Digitais",
    desc: "Apresentações, PDFs e assets digitais com foco em comunicação.",
    icon: Presentation,
    span: "",
  },
  {
    title: "Direção de Imagem & Fotografia",
    desc: "Orientação estética para campanhas e fotografia institucional alinhada à marca.",
    icon: Camera,
    span: "col-span-2 md:col-span-1 lg:col-span-2",
  },
  {
    title: "Design Editorial",
    desc: "Organização de conteúdo com hierarquia, ritmo e leitura fluida.",
    icon: BookOpen,
    span: "col-span-2 md:col-span-3 lg:col-span-2",
  },
];

/* ===== Ferramentas & Plataformas (Recuperadas e Estilizadas) ===== */
const softwares = [
  { name: "WordPress", category: "Web", icon: Layout },
  { name: "Elementor Pro", category: "Web", icon: MousePointer2 },
  { name: "Adobe Photoshop", category: "Design", icon: Layers },
  { name: "Adobe Illustrator", category: "Design", icon: Layers },
  { name: "Adobe InDesign", category: "Design", icon: Layers },
  { name: "Canva", category: "Uso estratégico", icon: PenTool },
  { name: "Gestão com equipes", category: "Colaboração", icon: Users },
  { name: "Gestão com agências", category: "Colaboração", icon: Users },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-20"
        >
          {/* Header principal */}
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-3 text-muted-foreground text-sm tracking-widest uppercase">
              <span className="w-8 h-px bg-accent" />
              <span>Skills & Ferramentas</span>
              <span className="w-8 h-px bg-accent" />
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              O que eu <br /> <span className="text-accent">domino.</span>
            </h2>
          </div>

          {/* GRID DE IA */}
          <div className="space-y-8">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">Inteligência Artificial</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="p-8 bg-background/50 border border-border rounded-2xl hover:border-accent/50 transition-all group"
                >
                  <skill.icon className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-3">{skill.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Estratégia */}
          <div className="space-y-8">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">Estratégia & Branding</h3>
            <div className="flex flex-wrap gap-4">
              {strategicSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  whileHover={{ scale: 1.05, backgroundColor: "var(--accent)" }}
                  className="px-5 py-3 sm:px-6 sm:py-4 border border-border bg-background/50 text-foreground font-[family-name:var(--font-heading)] text-lg sm:text-xl md:text-2xl font-bold transition-colors hover:text-accent-foreground"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Design & Comunicação Visual */}
          <div className="space-y-8">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">Design & Comunicação Visual</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:auto-rows-[minmax(180px,auto)] gap-3 md:gap-4">
              {creativeSkills.map((skill, index) => {
                const featured = index === 0;
                return (
                  <motion.div
                    key={skill.title}
                    whileHover={{ y: -5 }}
                    className={`group rounded-2xl p-5 md:p-6 flex flex-col justify-between gap-6 transition-colors ${skill.span} ${
                      featured
                        ? "bg-accent text-accent-foreground"
                        : "bg-background/50 border border-border hover:border-accent/50"
                    }`}
                  >
                    <skill.icon
                      className={`${featured ? "w-10 h-10 md:w-12 md:h-12" : "w-7 h-7 text-accent"} group-hover:scale-110 transition-transform`}
                    />
                    <div>
                      <h4
                        className={`font-[family-name:var(--font-heading)] font-bold leading-tight ${
                          featured ? "text-2xl md:text-4xl" : "text-base md:text-lg"
                        }`}
                      >
                        {skill.title}
                      </h4>
                      <p
                        className={`mt-2 leading-snug ${
                          featured
                            ? "text-sm md:text-base text-accent-foreground/80"
                            : "hidden md:block text-xs text-muted-foreground"
                        }`}
                      >
                        {skill.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Ferramentas & Plataformas (Versão Inovadora integrada) */}
          <div className="space-y-8">
            <h3 className="text-sm tracking-widest uppercase text-muted-foreground">Ecossistema de Ferramentas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {softwares.map((sw, index) => (
                <motion.div
                  key={index}
                  whileHover={{ borderColor: "var(--accent)", y: -5 }}
                  className="group flex flex-col gap-6 p-8 bg-background/50 border border-border backdrop-blur-sm transition-all relative overflow-hidden rounded-2xl"
                >
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-accent/5 rounded-full group-hover:bg-accent/15 transition-colors" />
                  
                  <div className="flex justify-between items-start relative z-10">
                    <sw.icon className="w-8 h-8 text-accent/70 group-hover:text-accent transition-colors" />
                    <span className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-medium">{sw.category}</span>
                  </div>
                  
                  <div className="space-y-2 relative z-10">
                    <span className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-bold block">
                      {sw.name}
                    </span>
                    <div className="w-0 group-hover:w-full h-px bg-accent transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}