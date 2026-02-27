import React, { useState, useEffect } from 'react';
import './App.css';
import { ChevronDown, Briefcase, Dices, DollarSign, MapPin, AlertCircle, Building2, Trophy } from 'lucide-react';

const RuleBookWebsite = () => {
  const [activeSection, setActiveSection] = useState('start');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [wantedLevel, setWantedLevel] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuliere Loading Screen
    const loadTimer = setTimeout(() => setLoading(false), 3500);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Berechne Scroll-Progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
      setScrollProgress(progress);
      
      // Wanted Level steigt mit Scroll
      setWantedLevel(Math.floor(progress / 20));
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(loadTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Loading Screen
  const LoadingScreen = () => (
    <div className={`gta-loading-screen ${!loading ? 'fade-out' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo">GTA V ONLINE</div>
        <div className="loading-title">SPIEL DES LEBENS</div>
        <div className="loading-subtitle">Los Santos Board Game Rules</div>
        
        <div className="loading-bar-container">
          <div className="loading-bar-fill" style={{ width: '100%', animation: 'loading 3s ease-in-out forwards' }}></div>
        </div>
        
        <div className="loading-text">LOADING...</div>
        <div className="loading-tip">💡 Die Stadt wartet nicht auf die faulen.</div>
      </div>
    </div>
  );

  // Progress Bar
  const ProgressBar = () => (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }}></div>
    </div>
  );

  // Wanted Level HUD
  const WantedLevel = () => (
    <div className="wanted-level">
      <div className="wanted-label">WANTED</div>
      <div className="wanted-stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`star ${i < wantedLevel ? 'active' : ''}`}>★</span>
        ))}
      </div>
      {wantedLevel > 0 && (
        <div className="wanted-heat">{wantedLevel}/5 HEAT</div>
      )}
    </div>
  );

  // Navigation
  const Navigation = () => (
    <nav className={`sticky-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <div className="hero-title neon-text nav-title">🎰 SPIEL DES LEBENS</div>
        <div className="nav-links">
          {[
            { id: 'start', label: 'START' },
            { id: 'material', label: 'MATERIAL' },
            { id: 'regeln', label: 'REGELN' },
            { id: 'felder', label: 'FELDER' },
            { id: 'ende', label: 'SPIELENDE' }
          ].map(nav => (
            <button
              key={nav.id}
              className={`nav-btn${activeSection === nav.id ? ' active' : ''}`}
              onClick={() => scrollToSection(nav.id)}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  // Hero Section
  const HeroSection = () => (
    <section id="start" className="street-section hero-section">
      <div className="hero-bg" />
      <div className="hero-wrapper">
        <div className="hero-image-container">
          <img src="https://images.unsplash.com/photo-1486299267070-83823e5ca538?q=80&w=1200&auto=format&fit=crop" alt="Diamond Casino" className="hero-image gta-hero" />
        </div>
        <div className="hero-content">
          <div className="hero-main-title">🎰 SPIEL DES LEBENS</div>
          <div className="hero-sub-title">GTA V EDITION</div>
          <div className="hero-desc">Offizielle Spielregeln – Los Santos Style</div>
          <div className="story-section">
            <p className="story-narrative">
              Der Strand von Vespucci. Die Sonne brennt wie 'ne verdammte Lötlampe, die Wellen branden gegen den Sand, und überall lungern Gangs rum, die auf 'nen Grund warten, dich zusammenzuschlagen. Ein alter Typ sitzt auf'ner Bank, verschlissene Jean, verblichener Tank-Top, und er grinst dich an. "Weißt du, Junge," sagt er, "das Leben ist wie 'n Glücksspiel. Du brauchst nen Plan, nen dicken Haufen Kohle, und manchmal einfach nur Glück." Er deutet auf die Stadt. "Los Santos wartet auf dich. Und die Stadt gibt dir nur eine Chance – willst du es verrufen oder machst du was draus?"
            </p>
          </div>
          <button className="neon-button" onClick={() => scrollToSection('material')}>LOS GEHT'S</button>
          <div className="pulse hero-chevron" onClick={() => scrollToSection('material')}>
            <ChevronDown size={48} color="#ffd700" />
          </div>
        </div>
      </div>
    </section>
  );

  // Material Section
  const materialItems = [
    { icon: '🗺️', title: '1 Spielfeld', desc: 'Mit Straßen, Abzweigungen und jeder Menge Schicksal' },
    { icon: '🎲', title: '1 Drehrad', desc: 'Dein Schicksalsdreher (oder Würfel)' },
    { icon: '🚗', title: '2–6 Autos', desc: 'Eines pro Spieler, mit farbigen Steckern' },
    { icon: '💼', title: '40 Berufskarten', desc: 'Dein Job, dein Gehalt, manchmal fette Boni' },
    { icon: '🃏', title: '40 Ereigniskarten', desc: 'Chaos, Zufall und unerwartete Besuche' },
    { icon: '🏠', title: 'Immobilienkarten', desc: 'Von der Bruchbude bis zur Luxusvilla' },
    { icon: '💵', title: 'Spielgeld in GTA$', desc: 'Scheine, keine Fuffziger-Parade' },
    { icon: '🏦', title: 'Eine Bank', desc: 'Einer von euch verwaltet die Kohle' }
  ];

  const MaterialSection = () => (
    <section id="material" className="street-section material-section">
      <div className="material-container">
        <div className="story-with-image">
          <div className="story-image-wrapper">
            <img src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop" alt="Luxury Supercar" className="story-image gta-img" />
          </div>
          <div className="story-content">
            <p className="story-narrative">
              Lamar sitzt auf der Haube eines verschlissenen Lowriders vor seinem Compound in South Los Santos. Die Sonne knallt herunter und überall liegen Kartenkarten, Würfel und Geldscheine verstreut. "Yo, check das aus, Homie," grinst er dich an. "Alles was du brauchst, um in diesem Spiel nicht auf die Schnauze zu fallen, ist direkt hier. Ein ordentliches Spielfeld, damit du nicht im Kreis rumfährst, nen Drehrad weil Würfel sind für Casual Gamers, deine Auto, damit die Gangster reißen nicht deine Pfefferkuchen aus, und vor allem: KOHLE! Ohne Geld bist du in Los Santos ein verdammter Penner." Er deutet auf alle Item. "Das ist alles was 'n Mann braucht um groß zu machen in dieser Stadt."
            </p>
          </div>
        </div>
        <h2 className="neon-cyan material-title">
          <Briefcase className="material-icon" size={60} /> 1. Spielmaterial
        </h2>
        <p className="material-desc">Bevor es losgeht, check deine Ausrüstung:</p>
        <div className="material-grid">
          {materialItems.map((item, idx) => (
            <div key={idx} className="glow-card material-card">
              <div className="material-emoji">{item.icon}</div>
              <h3 className="material-card-title">{item.title}</h3>
              <p className="material-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Regeln Section
  const rules = [
    {
      step: '3.1',
      title: 'Gehalt kassieren',
      icon: <DollarSign size={40} />,
      content: 'Du bekommst von der Bank das Gehalt, das auf deiner Berufskarte steht. Kein Trinkgeld, kein Bonus-Gerede – außer dein Job hat einen fetten Bonus (z.B. "+25k pro Unternehmen"). Den gibt\'s obendrauf.'
    },
    {
      step: '3.2',
      title: 'Drehen und ziehen',
      icon: <Dices size={40} />,
      content: 'Dreh am Rad und zieh dein Auto um die entsprechende Anzahl Felder vorwärts. Du musst immer in Pfeilrichtung bleiben. An Abzweigungen entscheidest du dich für einen Weg – und ziehst dann weiter. Kein Zurück, keine Ausreden.'
    },
    {
      step: '3.3',
      title: 'Feld ausführen',
      icon: <MapPin size={40} />,
      content: 'Das Feld, auf dem du landest, sagt dir, was passiert. Die Farben verraten dir, ob du Geld kriegst, zahlst, eine Karte ziehst oder anhalten musst.'
    },
    {
      step: '3.4',
      title: 'Casino – freiwillig, aber verlockend',
      icon: '🎰',
      content: 'Bevor du deinen Zug beendest, kannst du ins Diamond Casino gehen. Hier setzt du einen Teil deiner Kohle (maximal 50.000 pro Zug):',
      special: true
    }
  ];

  const RegelnSection = () => (
    <section id="regeln" className="street-section regeln-section">
      <div className="regeln-container">
        <div className="story-with-image">
          <div className="story-image-wrapper">
            <img src="https://images.unsplash.com/photo-1551632786-de41ec16a83a?q=80&w=800&auto=format&fit=crop" alt="Casino Gaming Table" className="story-image gta-img" />
          </div>
          <div className="story-content">
            <p className="story-narrative">
              Trevor liegt in seinem Wohnwagen, umgeben von Bierflaschen und dem Gestank nach Benzin und Schweißperlen. Er reckt sich und schaut dich mit wildem Blick an: "Weißt du, der Tag fängt immer gleich an – aufstehen, Saufen, Leute ärgern, wieder saufen. Aber im Leben, Kumpel, braucht man STRUKTUR! Jeden verdammten Tag das gleiche Schema. Zug um Zug, Regel für Regel. Das ist die Basis für Erfolg. Der erste der nicht nach Plan spielt, wird Abschaum. Denk dran: Gehalt kassieren, drehen, ziehen, fertig. Wer das nicht kapiert, ist ein Versager."
            </p>
          </div>
        </div>
        <h2 className="neon-text regeln-title">
          <Dices className="regeln-icon" size={60} /> 3. Dein Zug
        </h2>
        <p className="regeln-desc">Jeder Zug läuft nach demselben Muster ab:</p>
        <div className="regeln-list">
          {rules.map((rule, idx) => (
            <div key={idx} className="glow-card regeln-card" style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className="regeln-card-header">
                <span className="regeln-card-icon">{rule.icon}</span>
                <h3 className="regeln-card-title">{rule.step} {rule.title}</h3>
              </div>
              <p className="regeln-card-desc">{rule.content}</p>
              {rule.special && (
                <div className="casino-table">
                  <div className="casino-table-grid">
                    <div className="casino-table-header">Einsatz</div>
                    <div className="casino-table-header">Gewinn</div>
                    <div>Eine einzelne Zahl</div>
                    <div className="casino-table-win">5x Einsatz</div>
                    <div>Eine ganze Spalte</div>
                    <div className="casino-table-win">3x Einsatz</div>
                    <div>Rot oder Schwarz</div>
                    <div className="casino-table-win">2x Einsatz</div>
                    <div>Eine Zeile (1–5 usw.)</div>
                    <div className="casino-table-win">2x Einsatz</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Felder Section
  const fields = [
    {
      color: '#fff3cd',
      borderColor: '#ffc107',
      name: 'GELB',
      desc: 'Normales Ereignis: entweder du kriegst Geld, zahlst Geld oder ziehst eine Ereigniskarte.'
    },
    {
      color: '#d4edda',
      borderColor: '#28a745',
      name: 'GRÜN',
      desc: 'Gehalts- und Steuer-Felder: Zahltag (Gehalt kassieren), Einkommensteuer (Steuer zahlen), Steuerrückzahlung (Geld zurück) oder Gefeuert! (Job weg).'
    },
    {
      color: '#ffe5b4',
      borderColor: '#ff8c00',
      name: 'ORANGE',
      desc: 'STOP-Schild: Du musst anhalten. Oft musst du dich entscheiden: z.B. Beruf wechseln, Weiterbildung, Familienweg oder Riskanter Weg.'
    },
    {
      color: '#f8d7da',
      borderColor: '#dc3545',
      name: 'ROT',
      desc: 'Familien-Ereignis: Heirat (Geld von allen Spielern) oder Baby (5.000 von jedem).'
    },
    {
      color: '#d6eaf8',
      borderColor: '#007bff',
      name: 'BLAU',
      desc: 'Klage: Such dir ein Opfer aus und verklag es auf 100.000. Der muss zahlen – außer er hat eine Befreit-Karte.'
    }
  ];

  const FelderSection = () => (
    <section id="felder" className="street-section felder-section">
      <div className="felder-container">
        <div className="story-with-image">
          <div className="story-image-wrapper">
            <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=800&auto=format&fit=crop" alt="Neon City Night" className="story-image gta-img" />
          </div>
          <div className="story-content">
            <p className="story-narrative">
              Franklin lehnt gegen seinen Banshee und beobachtet die Stadt unter sich. "Los Santos ist wie 'n Schachbrett, Homie. Jedes Viertel hat seine Farbe, seine Stimmung, seine Regeln. In Strawberry wirst du innerhalb von fünf Minuten abgemurkst, wenn du false steppin'. Rockford Hills ignoriert dich, weil du zu arm bist. Und Vinewood? Da denken die, sie sind wer, bis sie merken dass sie nur Puppen für die wirklich Reichen sind." Er deutet auf die Spielfelder. "Diese Farben hier? Das ist deine Überlebenschance. Gelb bedeutet: pass auf. Grün bedeutet: Zahltag oder Kündigung. Orange = STOP, denk nach. Rot = Familie, Heirat, Babys, Chaos. Blau = jemand verklagt dich und du bist verdammt wenn du nicht aufpasst."
            </p>
          </div>
        </div>
        <h2 className="neon-cyan felder-title">
          <AlertCircle className="felder-icon" size={60} /> 4. Die Felder
        </h2>
        <p className="felder-desc">Was die Farben bedeuten:</p>
        <div className="felder-list">
          {fields.map((field, idx) => (
            <div key={idx} className="glow-card felder-card" style={{ borderLeft: `5px solid ${field.borderColor}`, animationDelay: `${idx * 0.15}s` }}>
              <div className="felder-card-color" style={{ backgroundColor: field.color, borderColor: field.borderColor }}>{field.name}</div>
              <p className="felder-card-desc">{field.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Immobilien Section
  const immobilienItems = [
    {
      title: 'Immobilie kaufen',
      icon: '💰',
      content: 'Du darfst zu Beginn deines Zugs (bevor du Gehalt kassierst) eine Immobilie kaufen. Nimm dir eine Karte und zahl den Preis an die Bank. Du kannst immer nur eine besitzen.'
    },
    {
      title: 'Immobilie verkaufen',
      icon: '📊',
      content: 'Du darfst deine Bude während deines Zugs verkaufen. Dreh das Rad: 1–5 = Niedrig-Wert, 6–10 = Hoch-Wert. Die Karte kommt aus dem Spiel.'
    },
    {
      title: 'Rente',
      icon: '👴',
      content: 'Wenn du in Rente gehst, musst du deine Immobilie verkaufen (gleiche Regel). Das Geld kommt zu deinem Bargeld.'
    }
  ];

  const ImmobilienSection = () => (
    <section className="street-section immobilien-section">
      <div className="immobilien-container">
        <div className="story-with-image">
          <div className="story-image-wrapper">
            <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop" alt="Luxury Penthouse" className="story-image gta-img" />
          </div>
          <div className="story-content">
            <p className="story-narrative">
              Tony Prince steht auf der Terrasse des Diamond Casino Resort, die Hand am Cocktail, und schaut auf die Stadt herab. "Von hier oben sieht man alles, Liebling. Die Villen, die Penthouse-Apartments, die Bruchbuden in South Los. Und jedes dieser Häuser, jede verdammte Immobilie, könnte dir gehören." Er nimmt einen Schluck. "Aber pass auf: Immobilien sind wie Frauen. Sie sind teuer, unberechenbar, und manchmal kriegst du 'ne Bruchbude die nur Ärger macht und dich bankrott macht. ABER!" Seine Augen leuchten auf. "Wenn du den richtigen Riecher hast, wenn du ein echtes Geschäftsgefühl hast, machst du dicke Gewinne. Kaufen, halten, verkaufen. Das ist der Code."
            </p>
          </div>
        </div>
        <h2 className="neon-text immobilien-title">
          <Building2 className="immobilien-icon" size={60} /> 6. Immobilien
        </h2>
        <p className="immobilien-desc">Dein Eigenheim in Los Santos</p>
        <div className="immobilien-grid">
          {immobilienItems.map((item, idx) => (
            <div key={idx} className="glow-card immobilien-card" style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className="immobilien-emoji">{item.icon}</div>
              <h3 className="immobilien-card-title">{item.title}</h3>
              <p className="immobilien-card-desc">{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Spielende Section
  const SpielendeSection = () => (
    <section id="ende" className="street-section spielende-section">
      <div className="spielende-container">
        <div className="story-with-image">
          <div className="story-image-wrapper">
            <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop" alt="Luxury Yacht" className="story-image gta-img" />
          </div>
          <div className="story-content">
            <p className="story-narrative">
              Ein alter Mann sitzt auf einer Bank vor dem Altersheim in Paleto Bay. Das Meer rauscht, die Sonne geht unter, und der Wind pustet Salz in sein Gesicht. Er zündet sich eine Zigarette an, kratzt sich am Kinn und schaut dich an. "Weißt du, Junge, ich hab' mein ganzes Leben gekämpft. Gedealt, geraubt, gezockt, geliebt, gehasst. Und jetzt... sitz ich hier und guck aufs Meer." Er deutet auf zwei Pfade in der Ferne. "Es gibt zwei Endziele im Leben: Die Millionsvilla mit Champagner und die dicke Kohle, oder das Altersheim mit Frieden und 'nem Dach über dem Kopf. Egal wo du landest – Am Ende zählt nur, wie viel du übrig hast. Ob du es mit einem Lächeln ausgeben kannst, oder ob du es voller Bedauern siehst."
            </p>
          </div>
        </div>
        <h2 className="neon-cyan spielende-title">
          <Trophy className="spielende-icon" size={60} /> 8. Spielende
        </h2>
        <p className="spielende-desc">Zeit für Rente</p>
        <div className="glow-card spielende-card">
          <p className="spielende-card-desc">
            Das Spiel endet, wenn der erste Spieler das letzte Feld erreicht (Millionärsvilla oder Altersheim). Die Runde wird noch zu Ende gespielt.
          </p>
          <div className="spielende-grid">
            <div>
              <div className="spielende-emoji">🏆</div>
              <h3 className="spielende-card-title gold">MILLIONÄRSVILLA</h3>
              <p className="spielende-card-desc">Wer als Erster die Villa betritt, sucht sich eins von drei Geldpaketen aus</p>
            </div>
            <div>
              <div className="spielende-emoji">🏚️</div>
              <h3 className="spielende-card-title grey">ALTERSHEIM</h3>
              <p className="spielende-card-desc">Kein Bonus, aber dein Geld ist sicher</p>
            </div>
          </div>
        </div>
        <div className="spielende-vermoegen">
          <p className="spielende-vermoegen-title">Vermögensberechnung</p>
          <p className="spielende-vermoegen-desc">
            Jeder zählt sein <strong className="green">Bargeld</strong> plus den <strong className="green">Verkaufserlös seiner Immobilie</strong>. Wer am meisten hat, gewinnt.
          </p>
        </div>
        <div className="spielende-quote">
          "In Los Santos gewinnt nicht der, der am meisten Glück hat. <br/>
          Sondern der, der nicht aufgibt – oder beim Roulette alles auf Rot setzt."
        </div>
        <div className="spielende-outro">
          🎲 Jetzt leg los. Die Stadt wartet. 🎲
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="footer">
      <p className="footer-main">
        Eine Hommage an das klassische <strong>Spiel des Lebens</strong> (Hasbro) und die wilde Welt von <strong>GTA V</strong> (Rockstar)
      </p>
      <p className="footer-copy">
        © 2025 Los Santos Board Game Rules • Made with 🎰 in Vice City
      </p>
    </footer>
  );

  return (
    <div className="main-bg">
      {loading && <LoadingScreen />}
      <div className="grain" />
      <div className="scan-line" />
      <ProgressBar />
      <WantedLevel />
      <Navigation />
      <HeroSection />
      <MaterialSection />
      <RegelnSection />
      <FelderSection />
      <ImmobilienSection />
      <SpielendeSection />
      <Footer />
    </div>
  );
};

export default RuleBookWebsite;