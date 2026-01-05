"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Menu, X, Moon, Sun, Mail, Phone, MapPin,
  Github, Linkedin, ExternalLink, Code2, Database,
  Layout, Server, Terminal, GraduationCap, Languages
} from "lucide-react";
import Image from "next/image";

// --- DONNÉES DU CV [cite: 1, 10, 11] ---
const DATA = {
  profile: {
    name: "Léo OTSHUDI",
    role: "Développeur Full-stack",
    tagline: "L'idée de travailler sur des projets complexes et enrichir mes compétences me stimule chaque jour.",
    location: "Rosny-sous-Bois, 93110",
    phone: "+33 6 51 83 07 61",
    email: "leootshudi@gmail.com",
    github: "leootshudi59",
  },
  skills: [
    { category: "Frontend", icon: Layout, items: ["React", "Next.js", "Angular", "UX/UI (Figma)", "TypeScript", "JavaScript"] },
    { category: "Backend", icon: Server, items: ["Node.js", "Nest.JS", "Spring Boot", "API REST", "GraphQL", "Python", "Java"] },
    { category: "Base de données", icon: Database, items: ["PostgreSQL (Prisma)", "MySQL", "MongoDB", "Firebase", "SQL Server"] },
    { category: "DevOps & Tools", icon: Terminal, items: ["Docker", "Git", "GitHub Actions", "Azure DevOps", "Postman", "SCRUM"] },
  ],
  experience: [
    {
      id: 1,
      role: "Lead dev, développeur full stack",
      company: "Nxtwave",
      period: "12/2024 - 10/2025",
      description: "Mise en place d'une plateforme pour les traders avec analyses des assets et des meilleurs wallet grâce à l'IA.",
      details: [
        "Développement plateforme Next.js",
        "Solution de copytrading",
        "Conteneurisation Docker (Backend, BDD, Vault)",
      ]
    },
    {
      id: 2,
      role: "Chef de projet et Développeur full stack",
      company: "EURONIXA",
      period: "09/2023 - 09/2024",
      description: "Développement d'une marketplace d'Open Badges au format NFT.",
      details: [
        "Frontend Next.js",
        "Smart contrats ERC-721 (Solidity)",
        "Gestion de projet technique"
      ]
    },
    {
      id: 3,
      role: "Développeur full stack, Tech lead",
      company: "Ace File Transfer (Indépendant)",
      period: "10/2022 - 07/2023",
      description: "Système d'envoi de fichiers décentralisé via la blockchain iExec ($RLC).",
      details: [
        "Architecture décentralisée",
        "Intégration blockchain iExec",
        "Gestion technique complète"
      ]
    },
    {
      id: 4,
      role: "Développeur web3 full-stack (Stage)",
      company: "World Assemble",
      period: "04/2022 - 06/2022",
      description: "DAO pour des dons transparents via Web3.",
      details: [
        "Interface UI React",
        "Smart contract ERC-20 (Solidity)"
      ]
    }
  ],
  projects: [
    {
      title: "Camping de la Charderie",
      period: "06/2025 - Aujourd'hui",
      description: "Application pour un camping en Ardèche permettant aux utilisateurs de gérer leur séjour.",
      tech: ["Next.js", "Node.js", "API REST", "GitHub Actions", "Vitest"],
      image: "camping" // Placeholder pour logique d'image
    }
  ],
  education: [
    {
      degree: "Concepteur Développeur d'Applications (Niv. 6)",
      school: "Aston École IT",
      location: "Arcueil, 92",
      period: "10/2023 - 09/2025",
      details: "Maquettage, UX/UI, Architectures logicielles, UML, Azure, Agile/SCRUM, Angular"
    },
    {
      degree: "DUT Informatique",
      school: "IUT du Limousin",
      location: "",
      period: "09/2020 - 05/2022",
      details: ""
    }
  ],
  languages: [
    { name: "Anglais", level: "2e langue maternelle" },
    { name: "Espagnol", level: "Courant" },
    { name: "Portugais", level: "Notions" }
  ]
};

// --- COMPOSANTS UI ---

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-slate-100 border-b-4 border-blue-600 inline-block pb-2">
    {children}
  </h2>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 transition-all hover:shadow-xl border border-slate-100 dark:border-slate-800 ${className}`}>
    {children}
  </div>
);

// --- NAVIGATION ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const navLinks = [
    { name: "Accueil", href: "#hero" },
    { name: "Compétences", href: "#skills" },
    { name: "Expériences", href: "#experience" },
    { name: "Projets", href: "#projects" },
    { name: "Formation", href: "#education" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 font-bold text-xl tracking-tighter text-blue-600">
            leo59.dev
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-200 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- PAGE PRINCIPALE ---
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase">Portfolio</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {DATA.profile.name}
            <span className="block text-3xl md:text-4xl text-slate-500 dark:text-slate-400 mt-2">{DATA.profile.role}</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            {DATA.profile.tagline}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-2"><MapPin size={16} /> {DATA.profile.location}</span>
            <span className="flex items-center gap-2"><Mail size={16} /> {DATA.profile.email}</span>
            <span className="flex items-center gap-2"><Github size={16} /> github.com/{DATA.profile.github}</span>
          </div>

          <div className="pt-4 flex gap-4 justify-center md:justify-start">
            <a href={`mailto:${DATA.profile.email}`} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/25">
              Me contacter
            </a>
            <a href="#projects" className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              Voir mes projets
            </a>
          </div>
        </div>
        {/* Abstract visual or Photo placeholder */}
        <div className="flex-1 flex justify-center relative">
          <div className="w-72 h-72 md:w-96 md:h-96 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-full blur-3xl opacity-20 absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>

          <div className="relative w-64 h-64 md:w-80 md:h-80 bg-slate-200 dark:bg-slate-800 rounded-2xl rotate-3 shadow-2xl border-4 border-white dark:border-slate-700 overflow-hidden group hover:rotate-0 transition-transform duration-500 ease-out">
            <Image
              src="/me.jpg"       // Assure-toi que le fichier est bien dans le dossier public
              alt="Léo Otshudi"
              fill                // Remplit automatiquement le carré
              className="object-cover" // Recadre l'image proprement sans la déformer
              priority            // Charge l'image en priorité (c'est le héros de la page)
            />
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* COMPÉTENCES */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle>Compétences</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DATA.skills.map((skill, idx) => (
            <Card key={idx} className="hover:-translate-y-1 duration-300">
              <div className="flex items-center gap-3 mb-4 text-blue-600">
                <skill.icon size={24} />
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{skill.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm rounded-full">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* EXPÉRIENCES */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-50/50 dark:bg-slate-900/20 rounded-3xl">
        <SectionTitle>Expériences Professionnelles</SectionTitle>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          {DATA.experience.map((exp, index) => (
            <div
              key={exp.id}
              // MODIFICATION 1 : md:even au lieu de md:odd pour inverser le sens
              className="relative flex items-center justify-between md:justify-normal md:even:flex-row-reverse group is-active"
            >

              <div
                // MODIFICATION 2 : Inversion des translations (odd devient positif, even devient négatif)
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-hover:bg-blue-600 text-slate-500 group-hover:text-white shadow shrink-0 md:order-1 md:group-odd:translate-x-1/2 md:group-even:-translate-x-1/2 z-10 transition-colors"
              >
                <div className="font-bold text-xs">{2025 - index}</div>
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-slate-900 p-6 rounded-xl shadow-md border border-slate-100 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white">{exp.role}</h3>
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="text-slate-500 dark:text-slate-400 font-semibold mb-2 flex items-center gap-2">
                  {exp.company}
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{exp.description}</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-500 dark:text-slate-400">
                  {exp.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJETS */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle>Projets Annexes</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DATA.projects.map((project, idx) => (
            <Card key={idx} className="flex flex-col h-full group">
              <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                {/* Placeholder for project image */}
                <Layout size={64} className="text-slate-400 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <span className="text-xs text-slate-500 border border-slate-200 rounded px-2 py-1">{project.period}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-4 flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map(t => (
                  <span key={t} className="text-xs font-mono px-2 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FORMATION & LANGUES */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <SectionTitle>Formation</SectionTitle>
          <div className="space-y-6">
            {DATA.education.map((edu, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-xl border-l-4 border-blue-600 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                      <GraduationCap size={20} /> {edu.degree}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">{edu.school}</p>
                  </div>
                  <span className="text-sm font-bold text-slate-400">{edu.period}</span>
                </div>
                {edu.details && <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 italic">{edu.details}</p>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle>Langues</SectionTitle>
          <Card>
            <div className="space-y-4">
              {DATA.languages.map((lang, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 last:border-0 pb-3 last:pb-0">
                  <span className="font-medium flex items-center gap-2">
                    <Languages size={16} className="text-blue-600" /> {lang.name}
                  </span>
                  <span className="text-sm text-slate-500">{lang.level}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">{DATA.profile.name}</h2>
            <p className="text-slate-400">Développeur Full-stack Next.js & Web3</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors"><Github /></a>
            <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin /></a>
            <a href={`mailto:${DATA.profile.email}`} className="hover:text-blue-400 transition-colors"><Mail /></a>
          </div>
          <div className="text-sm text-slate-500">
            © 2026 Léo Otshudi. Tous droits réservés.
          </div>
        </div>
      </footer>
    </main>
  );
}