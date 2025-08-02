import React, { useState, useEffect, useRef } from 'react';
import { Download, Mail, Phone, MapPin, ExternalLink, Github, ChevronRight, Menu, X, Linkedin, Send } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [theme, setTheme] = useState('dark');
  const [activeFilter, setActiveFilter] = useState('all');
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  
  // États pour l'effet machine à écrire
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingIndex, setTypingIndex] = useState(0);
  
  // Texte complet à animer
  const fullName = "Rahmouni Mohamed Amine";
  
  // Références pour le défilement fluide
  const sectionRefs = {
    accueil: useRef(null),
    apropos: useRef(null),
    experiences: useRef(null),
    projets: useRef(null),
    competences: useRef(null),
    contact: useRef(null)
  };

  // Animation de machine à écrire pour le nom
  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 150;
    const pauseAfterType = 2000;
    const pauseAfterDelete = 500;
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Mode écriture
        if (typingIndex < fullName.length) {
          setTypedText(fullName.substring(0, typingIndex + 1));
          setTypingIndex(typingIndex + 1);
        } else {
          // Pause après avoir tout écrit
          setTimeout(() => setIsDeleting(true), pauseAfterType);
        }
      } else {
        // Mode effacement
        if (typingIndex > 0) {
          setTypedText(fullName.substring(0, typingIndex - 1));
          setTypingIndex(typingIndex - 1);
        } else {
          // Pause après avoir tout effacé
          setTimeout(() => setIsDeleting(false), pauseAfterDelete);
        }
      }
    };
    
    const typingTimer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(typingTimer);
  }, [typingIndex, isDeleting, fullName]);

  // Code Python à afficher en arrière-plan
  const pythonCode = [
    "# Portfolio Backend API",
    "from flask import Flask, jsonify",
    "import datetime as dt",
    "",
    "app = Flask(__name__)",
    "",
    "class Developer:",
    "    def __init__(self, name):",
    "        self.name = name",
    "        self.skills = ['Python', 'React', 'Node.js']",
    "        self.passion = 'Creating amazing web experiences'",
    "        self.location = 'Amiens, France'",
    "    ",
    "    def get_info(self):",
    "        return {",
    "            'name': self.name,",
    "            'status': 'Available for opportunities',",
    "            'current_focus': 'Full Stack Development',",
    "            'education': 'Master MIAGE - UPJV'",
    "        }",
    "",
    "# Initialize developer instance",
    "me = Developer('Rahmouni Mohamed Amine')",
    "",
    "@app.route('/api/profile')",
    "def get_profile():",
    "    profile = me.get_info()",
    "    profile['timestamp'] = dt.datetime.now()",
    "    return jsonify(profile)",
    "",
    "@app.route('/api/projects')",
    "def get_projects():",
    "    projects = [",
    "        {'name': 'E-commerce Platform', 'tech': 'React'},",
    "        {'name': 'Task Manager', 'tech': 'Vue.js'},",
    "        {'name': 'Weather Dashboard', 'tech': 'React'}",
    "    ]",
    "    return jsonify(projects)",
    "",
    "if __name__ == '__main__':",
    "    print(f'Starting portfolio for {me.name}...')",
    "    app.run(debug=True, port=5000)",
    "    print('Portfolio server running!')"
  ];

  // Animation de code Python en arrière-plan
  useEffect(() => {
    const container = document.querySelector('.python-code-background');
    if (!container) return;
    
    // Créer les éléments de code
    pythonCode.forEach((line, index) => {
      const lineElement = document.createElement('div');
      lineElement.className = 'python-code-line';
      lineElement.textContent = line;
      lineElement.style.opacity = '0';
      lineElement.style.animation = `fadeIn 0.5s ${index * 0.1}s forwards`;
      container.appendChild(lineElement);
    });
    
    // Animation de défilement
    const scrollInterval = setInterval(() => {
      container.scrollTop += 1;
      
      // Réinitialiser le défilement quand on arrive en bas
      if (container.scrollTop >= container.scrollHeight - container.clientHeight) {
        container.scrollTop = 0;
      }
    }, 50);
    
    return () => {
      clearInterval(scrollInterval);
      container.innerHTML = '';
    };
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    if (sectionRefs[sectionId]?.current) {
      sectionRefs[sectionId].current.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.keys(sectionRefs);
      const scrollPosition = window.scrollY + 200;
      
      for (const sectionId of sections) {
        const element = sectionRefs[sectionId].current;
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Handle contact form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setContactData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSentSuccess(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactData(prev => ({ ...prev, [name]: value }));
  };

  // Theme styles
  const bgColor = theme === 'dark' ? '#121212' : '#fafafa';
  const textColor = theme === 'dark' ? '#fff' : '#333';
  const cardBg = theme === 'dark' ? '#1e1e1e' : '#fff';
  const borderColor = theme === 'dark' ? '#333' : '#eee';
  const primaryColor = '#3a86ff';
  const secondaryColor = '#ff6b6b';

  const experiences = [
    {
      title: "Développeur Full Stack",
      company: "TechSolutions Inc.",
      period: "Jan 2023 - Présent",
      description: "Développement d'applications web avec React et Node.js. Gestion de bases de données MongoDB et implémentation d'API RESTful. Collaboration avec des équipes agiles pour livrer des fonctionnalités de haute qualité.",
      achievements: ["Réduction du temps de chargement de 40%", "Implémentation de tests automatisés", "Refonte de l'interface utilisateur"]
    },
    {
      title: "Stage Data Analyst",
      company: "DataInsight Corp.",
      period: "Juin 2022 - Août 2022",
      description: "Analyse de données et création de tableaux de bord interactifs. Extraction et transformation de données à partir de diverses sources. Création de rapports pour les décisions stratégiques.",
      achievements: ["Automatisation des rapports hebdomadaires", "Détection d'anomalies dans les données", "Visualisation des tendances clés"]
    },
    {
      title: "Développeur Web Junior",
      company: "Digital Creations",
      period: "Mars 2021 - Mai 2022",
      description: "Création de sites web responsives pour des clients variés. Intégration de designs modernes avec HTML, CSS et JavaScript. Optimisation des performances et du SEO.",
      achievements: ["Augmentation du trafic organique de 60%", "Création de 15+ sites web", "Mise en place de stratégies SEO"]
    }
  ];

  const projects = [
    {
      title: "Plateforme E-commerce",
      description: "Solution complète de commerce électronique avec gestion de panier, système de paiement sécurisé et tableau de bord administrateur.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      category: "web"
    },
    {
      title: "Application de Gestion de Tâches",
      description: "Outil collaboratif de gestion de projets avec attribution de tâches, échéances et notifications en temps réel.",
      technologies: ["Vue.js", "Express", "Firebase"],
      category: "mobile"
    },
    {
      title: "Tableau de Bord Météo",
      description: "Application météo avec prévisions sur 7 jours, visualisation des données et alertes personnalisées.",
      technologies: ["React", "API Météo", "Chart.js"],
      category: "web"
    },
    {
      title: "Portfolio Artistique",
      description: "Galerie en ligne pour artistes avec gestion de contenu, filtres et système de commande.",
      technologies: ["Next.js", "Sanity CMS", "Tailwind CSS"],
      category: "design"
    },
    {
      title: "Réseau Social Éducatif",
      description: "Plateforme d'apprentissage collaboratif avec chat, partage de ressources et groupes d'étude.",
      technologies: ["React Native", "Node.js", "Socket.io"],
      category: "mobile"
    },
    {
      title: "Système de Réservation",
      description: "Application de réservation en temps réel pour restaurants avec gestion des disponibilités.",
      technologies: ["Angular", "Node.js", "MongoDB"],
      category: "web"
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const skills = [
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "TypeScript", level: 75 },
    { name: "Python", level: 70 },
    { name: "MongoDB", level: 75 },
    { name: "CSS/SASS", level: 85 },
    { name: "UI/UX Design", level: 70 }
  ];

  const navStyle = {
    position: 'fixed',
    top: '1rem',
    left: '2rem',
    right: '2rem',
    background: theme === 'dark' ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)',
    padding: '0.8rem 2rem',
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    borderRadius: '50px',
    backdropFilter: 'blur(10px)',
    border: `1px solid ${theme === 'dark' ? '#333' : 'rgba(0,0,0,0.05)'}`,
    transition: 'all 0.3s ease'
  };

  const buttonHoverStyle = (isActive) => ({
    background: 'none',
    border: 'none',
    color: textColor,
    cursor: 'pointer',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    transition: 'all 0.3s ease',
    backgroundColor: isActive ? (theme === 'dark' ? '#333' : '#f0f0f0') : 'transparent',
    fontWeight: isActive ? '600' : 'normal'
  });

  return (
    <div style={{ 
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif", 
      lineHeight: '1.6', 
      color: textColor,
      backgroundColor: bgColor,
      minHeight: '100vh',
      transition: 'background-color 0.5s ease, color 0.5s ease'
    }}>
      {/* Navigation */}
      <nav style={navStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: '600', color: primaryColor, letterSpacing: '0.5px' }}>
            RH M.A.
          </div>
          
          {/* Desktop Navigation */}
          <div style={{ display: 'flex', gap: '1.5rem' }} className="desktop-nav">
            {['Accueil', 'À propos', 'Expériences', 'Projets', 'Compétences', 'Contact'].map((item, index) => {
              const sectionId = ['accueil', 'apropos', 'experiences', 'projets', 'competences', 'contact'][index];
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(sectionId)}
                  style={buttonHoverStyle(activeSection === sectionId)}
                  onMouseEnter={(e) => {
                    if (activeSection !== sectionId) {
                      e.target.style.backgroundColor = theme === 'dark' ? '#333' : '#f5f5f5';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== sectionId) {
                      e.target.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              onClick={toggleTheme}
              style={{
                background: theme === 'dark' ? '#333' : '#f0f0f0',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: textColor
              }}
              title={theme === 'dark' ? 'Passer au mode clair' : 'Passer au mode sombre'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: textColor,
                cursor: 'pointer'
              }}
              className="mobile-menu-btn"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: theme === 'dark' ? '#1e1e1e' : '#fff',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            borderRadius: '0 0 25px 25px',
            marginTop: '0.5rem',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
            zIndex: 1001,
            border: `1px solid ${borderColor}`
          }}>
            {['Accueil', 'À propos', 'Expériences', 'Projets', 'Compétences', 'Contact'].map((item, index) => {
              const sectionId = ['accueil', 'apropos', 'experiences', 'projets', 'competences', 'contact'][index];
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(sectionId)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: textColor,
                    cursor: 'pointer',
                    padding: '0.8rem',
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = theme === 'dark' ? '#333' : '#f5f5f5';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="accueil" ref={sectionRefs.accueil} style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '2rem',
        paddingTop: '8rem',
        position: 'relative',
        overflow: 'hidden',
        background: theme === 'dark' 
          ? 'linear-gradient(135deg, rgba(20, 20, 20, 0.9), rgba(50, 50, 50, 0.9))' 
          : 'linear-gradient(135deg, #1e1e2f, #2e3a59, #1f2f45)'
      }}>
        {/* Fond avec code Python animé */}
        <div className="python-code-background" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          opacity: 0.1,
          zIndex: 1,
          fontSize: '0.8rem',
          fontFamily: "'Fira Code', monospace",
          lineHeight: '1.6',
          padding: '2rem',
          color: 'rgba(255,255,255,0.5)'
        }}></div>
        
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          width: '100%', 
          position: 'relative', 
          zIndex: 2 
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div style={{ color: '#fff' }}>
              <h1 style={{
                fontSize: '3.5rem',
                marginBottom: '1rem',
                fontWeight: '800',
                lineHeight: '1.2',
                color: '#fff',
                minHeight: '4.5rem'
              }}>
                <span style={{ color: '#fff' }}>{typedText}</span>
                <span style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '3rem',
                  backgroundColor: '#fff',
                  marginLeft: '4px',
                  verticalAlign: 'text-bottom',
                  animation: 'blink 1s infinite'
                }}></span>
              </h1>
              <h2 style={{
                fontSize: '1.6rem',
                marginBottom: '1.5rem',
                fontWeight: '400',
                color: 'rgba(255,255,255,0.85)'
              }}>
                Développeur Full Stack & UI/UX Designer
              </h2>
              <p style={{
                fontSize: '1.2rem',
                marginBottom: '2rem',
                color: 'rgba(255,255,255,0.8)',
                maxWidth: '600px',
                lineHeight: '1.7'
              }}>
                Étudiant en Master MIAGE à l'Université de Picardie Jules Verne,
                passionné par la création d'expériences web modernes et intuitives.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => scrollToSection('contact')}
                  style={{
                    background: '#fff',
                    color: primaryColor,
                    border: 'none',
                    padding: '1rem 2.2rem',
                    borderRadius: '50px',
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 4px 15px rgba(255,255,255,0.2)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(255,255,255,0.3)'
                    }
                  }}
                >
                  <Download size={18} />
                  Télécharger CV
                </button>
                <button
                  onClick={() => scrollToSection('projets')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '1rem 2.2rem',
                    borderRadius: '50px',
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontWeight: '500',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.2)'
                    }
                  }}
                >
                  Voir mes projets
                </button>
              </div>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <div style={{
                width: '350px',
                height: '350px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                animation: 'float 6s ease-in-out infinite'
              }}>
                <div style={{
                  width: '90%',
                  height: '90%',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '2px solid rgba(255, 255, 255, 0.15)'
                }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    background: theme === 'dark' ? '#2a2a2a' : '#f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#777',
                    fontSize: '1rem',
                    backgroundImage: 'url(photo.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}>
                    {/* Photo de profil */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Éléments décoratifs */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'rgba(58, 134, 255, 0.15)',
          filter: 'blur(40px)',
          zIndex: 1
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'rgba(255, 107, 107, 0.1)',
          filter: 'blur(50px)',
          zIndex: 1
        }}></div>
        
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'bounce 2s infinite'
        }}>
          <ChevronRight size={36} color="#fff" style={{ transform: 'rotate(90deg)' }} />
        </div>
      </section>

      {/* À Propos Section */}
      <section id="apropos" ref={sectionRefs.apropos} style={{
        padding: '6rem 2rem',
        background: bgColor
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: textColor,
            fontWeight: '600'
          }}>
            À Propos
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ 
                fontSize: '1.8rem', 
                marginBottom: '1.5rem',
                color: primaryColor,
                fontWeight: '500'
              }}>
                Qui suis-je ?
              </h3>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: theme === 'dark' ? '#ccc' : '#555',
                marginBottom: '2rem'
              }}>
                Je suis un développeur web passionné par la création d'interfaces utilisateur modernes et intuitives. 
                Formé aux méthodologies agiles et à la gestion Scrum depuis trois ans, je me spécialise dans 
                les projets digitaux innovants et créatifs.
              </p>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: theme === 'dark' ? '#ccc' : '#555',
                marginBottom: '2.5rem'
              }}>
                Mon objectif est de transformer les idées en expériences digitales concrètes, en combinant 
                design élégant et fonctionnalités robustes. Je travaille avec les dernières technologies 
                pour créer des solutions performantes et évolutives.
              </p>
              <div style={{
                display: 'flex',
                gap: '1.5rem',
                marginTop: '2rem'
              }}>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: theme === 'dark' ? '#333' : '#f0f0f0',
                  color: textColor,
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  '&:hover': {
                    background: primaryColor,
                    color: '#fff',
                    transform: 'translateY(-3px)'
                  }
                }}>
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: theme === 'dark' ? '#333' : '#f0f0f0',
                  color: textColor,
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  '&:hover': {
                    background: primaryColor,
                    color: '#fff',
                    transform: 'translateY(-3px)'
                  }
                }}>
                  <Linkedin size={24} />
                </a>
                <a href="mailto:rahmouni.amine@email.com" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: theme === 'dark' ? '#333' : '#f0f0f0',
                  color: textColor,
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  '&:hover': {
                    background: primaryColor,
                    color: '#fff',
                    transform: 'translateY(-3px)'
                  }
                }}>
                  <Mail size={24} />
                </a>
              </div>
            </div>
            <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1.5rem'
      }}>
        {['image1.jpg', 'image2.jpg', 'image3.jpg', 'image4.png'].map((img, index) => (
          <div key={index} style={{
            height: '200px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            boxShadow: '0 5px 15px rgba(0,0,0,0.03)',
            border: '1px solid #eee',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: '0 10px 20px rgba(0,0,0,0.08)'
            }
          }}>
            <img 
              src={`/${img}`} 
              alt={`Projet ${index + 1}`} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
                '&:hover': {
                  transform: 'scale(1.05)'
                }
              }}
            />
          </div>
        ))}
      </div>
          </div>
        </div>
      </section>

      {/* Expériences Section */}
      <section id="experiences" ref={sectionRefs.experiences} style={{
        padding: '6rem 2rem',
        background: theme === 'dark' ? '#1a1a1a' : '#f8f9fa'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: textColor,
            fontWeight: '600'
          }}>
            Expériences Professionnelles
          </h2>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem'
          }}>
            {experiences.map((exp, index) => (
              <div key={index} style={{
                background: cardBg,
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.03)',
                display: 'grid',
                gridTemplateColumns: '1fr 2fr',
                gap: '2rem',
                alignItems: 'flex-start',
                borderLeft: `4px solid ${primaryColor}`,
                transition: 'all 0.3s ease',
                border: `1px solid ${borderColor}`,
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                }
              }}>
                <div style={{
                  color: primaryColor,
                  fontWeight: '500',
                  fontSize: '1.1rem'
                }}>
                  {exp.period}
                </div>
                <div>
                  <h3 style={{ 
                    marginBottom: '0.5rem', 
                    color: textColor, 
                    fontSize: '1.4rem',
                    fontWeight: '600'
                  }}>
                    {exp.title}
                  </h3>
                  <p style={{ 
                    color: secondaryColor, 
                    marginBottom: '1rem', 
                    fontSize: '1.1rem'
                  }}>
                    {exp.company}
                  </p>
                  <p style={{ 
                    color: theme === 'dark' ? '#ccc' : '#555', 
                    lineHeight: '1.7',
                    fontSize: '1.05rem',
                    marginBottom: '1.5rem'
                  }}>
                    {exp.description}
                  </p>
                  <div>
                    <h4 style={{ 
                      color: primaryColor, 
                      marginBottom: '0.8rem',
                      fontWeight: '500'
                    }}>
                      Réalisations clés:
                    </h4>
                    <ul style={{ 
                      listStyleType: 'none', 
                      paddingLeft: '0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem'
                    }}>
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          color: theme === 'dark' ? '#ccc' : '#555'
                        }}>
                          <span style={{ 
                            color: primaryColor, 
                            fontWeight: 'bold',
                            marginTop: '0.3rem'
                          }}>•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projets Section */}
      <section id="projets" ref={sectionRefs.projets} style={{
        padding: '6rem 2rem',
        background: bgColor
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '1rem',
            color: textColor,
            fontWeight: '600'
          }}>
            Mes Projets
          </h2>
          
          <p style={{
            textAlign: 'center',
            color: theme === 'dark' ? '#ccc' : '#666',
            maxWidth: '700px',
            margin: '0 auto 3rem',
            fontSize: '1.1rem',
            lineHeight: '1.6'
          }}>
            Découvrez une sélection de mes projets récents, allant du développement web au design d'interface
          </p>
          
          {/* Filtres de projets */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '3rem'
          }}>
            {['all', 'web', 'mobile', 'design'].map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                style={{
                  background: activeFilter === category ? primaryColor : 'transparent',
                  color: activeFilter === category ? '#fff' : textColor,
                  border: `1px solid ${borderColor}`,
                  padding: '0.6rem 1.5rem',
                  borderRadius: '30px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: '500',
                  '&:hover': {
                    background: activeFilter !== category ? (theme === 'dark' ? '#333' : '#f5f5f5') : primaryColor
                  }
                }}
              >
                {category === 'all' ? 'Tous' : 
                 category === 'web' ? 'Web' : 
                 category === 'mobile' ? 'Mobile' : 'Design'}
              </button>
            ))}
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2.5rem'
          }}>
            {filteredProjects.map((project, index) => (
              <div key={index} style={{
                background: cardBg,
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                border: `1px solid ${borderColor}`,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
                }
              }}>
                <div style={{
                  height: '220px',
                  background: `linear-gradient(45deg, ${index % 2 === 0 ? primaryColor : secondaryColor}, ${index % 3 === 0 ? '#6a11cb' : '#2575fc'})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(0,0,0,0.2)',
                    color: '#fff',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    backdropFilter: 'blur(5px)'
                  }}>
                    {project.category === 'web' ? 'Web' : 
                     project.category === 'mobile' ? 'Mobile' : 'Design'}
                  </div>
                  {project.title}
                </div>
                <div style={{ padding: '1.8rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ 
                    marginBottom: '1rem', 
                    color: textColor, 
                    fontSize: '1.3rem',
                    fontWeight: '600'
                  }}>
                    {project.title}
                  </h3>
                  <p style={{ 
                    color: theme === 'dark' ? '#ccc' : '#555', 
                    marginBottom: '1.5rem', 
                    lineHeight: '1.6',
                    fontSize: '1rem',
                    flexGrow: 1
                  }}>
                    {project.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.6rem',
                    marginBottom: '1.5rem'
                  }}>
                    {project.technologies.map((tech) => (
                      <span key={tech} style={{
                        background: theme === 'dark' ? '#333' : '#f0f8ff',
                        color: primaryColor,
                        padding: '0.4rem 0.9rem',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: '500'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div style={{
                    display: 'flex',
                    gap: '1rem'
                  }}>
                    <button style={{
                      background: 'none',
                      color: primaryColor,
                      border: `1px solid ${primaryColor}`,
                      padding: '0.6rem 1.2rem',
                      borderRadius: '25px',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: primaryColor,
                        color: '#fff'
                      }
                    }}>
                      <Github size={16} />
                      Code
                    </button>
                    <button style={{
                      background: primaryColor,
                      color: '#fff',
                      border: 'none',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '25px',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontWeight: '500',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: '#2a76ef'
                      }
                    }}>
                      <ExternalLink size={16} />
                      Voir le projet
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compétences Section */}
      <section id="competences" ref={sectionRefs.competences} style={{
        padding: '6rem 2rem',
        background: theme === 'dark' ? '#1a1a1a' : '#f8f9fa'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: textColor,
            fontWeight: '600'
          }}>
            Mes Compétences
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {skills.map((skill) => (
              <div key={skill.name}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '500', color: textColor }}>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div style={{
                  height: '8px',
                  background: theme === 'dark' ? '#333' : '#e0e0e0',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`,
                    width: '0%',
                    borderRadius: '4px',
                    transition: 'width 1s ease',
                    animation: `fillAnimation-${skill.name.replace(/\s+/g, '')} 1.5s forwards`
                  }} />
                  <style>
                    {`
                      @keyframes fillAnimation-${skill.name.replace(/\s+/g, '')} {
                        from { width: 0%; }
                        to { width: ${skill.level}%; }
                      }
                    `}
                  </style>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={sectionRefs.contact} style={{
        padding: '6rem 2rem',
        background: bgColor
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem',
            color: textColor,
            fontWeight: '600'
          }}>
            Contactez-moi
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div>
              <p style={{
                color: theme === 'dark' ? '#ccc' : '#555',
                lineHeight: '1.8',
                fontSize: '1.1rem',
                marginBottom: '2rem'
              }}>
                Vous avez un projet en tête ou souhaitez discuter d'une opportunité de collaboration ? 
                N'hésitez pas à me contacter. Je suis toujours ouvert à de nouvelles idées et collaborations intéressantes.
              </p>
              
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: theme === 'dark' ? '#333' : '#f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: primaryColor
                  }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{
                      color: theme === 'dark' ? '#ccc' : '#777',
                      fontSize: '0.9rem'
                    }}>Email</div>
                    <div style={{ color: textColor, fontWeight: '500' }}>rahmouni.amine@email.com</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: theme === 'dark' ? '#333' : '#f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: primaryColor
                  }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{
                      color: theme === 'dark' ? '#ccc' : '#777',
                      fontSize: '0.9rem'
                    }}>Téléphone</div>
                    <div style={{ color: textColor, fontWeight: '500' }}>+33 6 12 34 56 78</div>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: theme === 'dark' ? '#333' : '#f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: primaryColor
                  }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{
                      color: theme === 'dark' ? '#ccc' : '#777',
                      fontSize: '0.9rem'
                    }}>Localisation</div>
                    <div style={{ color: textColor, fontWeight: '500' }}>Amiens, France</div>
                  </div>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                gap: '1rem',
                marginTop: '2rem'
              }}>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: theme === 'dark' ? '#333' : '#f0f0f0',
                  color: textColor,
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  '&:hover': {
                    background: primaryColor,
                    color: '#fff',
                    transform: 'translateY(-3px)'
                  }
                }}>
                  <Github size={20} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: theme === 'dark' ? '#333' : '#f0f0f0',
                  color: textColor,
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  '&:hover': {
                    background: primaryColor,
                    color: '#fff',
                    transform: 'translateY(-3px)'
                  }
                }}>
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
            
            <div style={{
              background: cardBg,
              padding: '2.5rem',
              borderRadius: '15px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              border: `1px solid ${borderColor}`
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                marginBottom: '1.5rem',
                color: textColor,
                fontWeight: '600'
              }}>
                Envoyez un message
              </h3>
              
              {sentSuccess ? (
                <div style={{
                  background: 'rgba(46, 204, 113, 0.1)',
                  border: '1px solid rgba(46, 204, 113, 0.3)',
                  color: '#2ecc71',
                  padding: '1rem',
                  borderRadius: '8px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  Votre message a été envoyé avec succès !
                </div>
              ) : null}
              
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: theme === 'dark' ? '#ccc' : '#555',
                    fontWeight: '500'
                  }}>Nom</label>
                  <input
                    type="text"
                    name="name"
                    value={contactData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.8rem',
                      borderRadius: '8px',
                      border: `1px solid ${borderColor}`,
                      background: theme === 'dark' ? '#2a2a2a' : '#fff',
                      color: textColor,
                      fontSize: '1rem',
                      transition: 'border 0.3s ease',
                      '&:focus': {
                        outline: 'none',
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 2px ${primaryColor}33`
                      }
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: theme === 'dark' ? '#ccc' : '#555',
                    fontWeight: '500'
                  }}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={contactData.email}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.8rem',
                      borderRadius: '8px',
                      border: `1px solid ${borderColor}`,
                      background: theme === 'dark' ? '#2a2a2a' : '#fff',
                      color: textColor,
                      fontSize: '1rem',
                      transition: 'border 0.3s ease',
                      '&:focus': {
                        outline: 'none',
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 2px ${primaryColor}33`
                      }
                    }}
                  />
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: theme === 'dark' ? '#ccc' : '#555',
                    fontWeight: '500'
                  }}>Message</label>
                  <textarea
                    name="message"
                    value={contactData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '0.8rem',
                      borderRadius: '8px',
                      border: `1px solid ${borderColor}`,
                      background: theme === 'dark' ? '#2a2a2a' : '#fff',
                      color: textColor,
                      fontSize: '1rem',
                      resize: 'vertical',
                      transition: 'border 0.3s ease',
                      '&:focus': {
                        outline: 'none',
                        borderColor: primaryColor,
                        boxShadow: `0 0 0 2px ${primaryColor}33`
                      }
                    }}
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSending}
                  style={{
                    background: primaryColor,
                    color: '#fff',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontWeight: '500',
                    transition: 'all 0.3s ease',
                    width: '100%',
                    justifyContent: 'center',
                    opacity: isSending ? 0.7 : 1,
                    '&:hover': {
                      background: '#2a76ef',
                      transform: isSending ? 'none' : 'translateY(-2px)'
                    }
                  }}
                >
                  {isSending ? (
                    <>
                      <svg style={{ animation: 'spin 1s linear infinite' }} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 18V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.93 4.93L7.76 7.76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16.24 16.24L19.07 19.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M18 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.93 19.07L7.76 16.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16.24 7.76L19.07 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Envoyer le message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: theme === 'dark' ? '#1a1a1a' : '#fff',
        color: theme === 'dark' ? '#aaa' : '#666',
        textAlign: 'center',
        padding: '3rem 2rem',
        borderTop: `1px solid ${borderColor}`
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <div style={{ 
            fontSize: '1.1rem', 
            fontWeight: '300',
            color: textColor
          }}>
            RAHMOUNI Mohamed Amine
          </div>
          <p style={{ maxWidth: '500px', lineHeight: '1.5' }}>
            Développeur web passionné par la création d'expériences numériques modernes et performantes.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '1.5rem',
            marginTop: '1rem'
          }}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: theme === 'dark' ? '#333' : '#f5f5f5',
              color: textColor,
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              '&:hover': {
                background: primaryColor,
                color: '#fff',
                transform: 'translateY(-3px)'
              }
            }}>
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: theme === 'dark' ? '#333' : '#f5f5f5',
              color: textColor,
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              '&:hover': {
                background: primaryColor,
                color: '#fff',
                transform: 'translateY(-3px)'
              }
            }}>
              <Linkedin size={20} />
            </a>
            <a href="mailto:rahmouni.amine@email.com" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: theme === 'dark' ? '#333' : '#f5f5f5',
              color: textColor,
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              '&:hover': {
                background: primaryColor,
                color: '#fff',
                transform: 'translateY(-3px)'
              }
            }}>
              <Mail size={20} />
            </a>
          </div>
          <div style={{ 
            marginTop: '2rem',
            fontSize: '0.9rem',
            color: theme === 'dark' ? '#777' : '#888'
          }}>
            &copy; {new Date().getFullYear()} Rahmouni Mohamed Amine. Tous droits réservés.
          </div>
        </div>
      </footer>

      {/* CSS pour le responsive et animations */}
      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
          40% {transform: translateY(-20px);}
          60% {transform: translateY(-10px);}
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        section {
          animation: fadeInUp 0.8s ease-out;
        }
        
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          
          #accueil > div > div {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          
          #apropos > div > div {
            grid-template-columns: 1fr !important;
          }
          
          #experiences > div > div > div {
            grid-template-columns: 1fr !important;
          }
          
          #contact > div > div {
            grid-template-columns: 1fr !important;
          }
        }
        
        @media (min-width: 901px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }
        
        @media (max-width: 600px) {
          nav {
            padding: 0.8rem 1rem !important;
            left: 1rem !important;
            right: 1rem !important;
          }
          
          section {
            padding: 4rem 1.5rem !important;
          }
          
          #projets > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;