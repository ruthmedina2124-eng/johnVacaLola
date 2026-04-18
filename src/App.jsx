import "./App.css";
import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

import johnImg from "./assets/john.png";
import vacaLolaImg from "./assets/vaca-lola.png";
import fondoGranjaImg from "./assets/fondo-granja.png";
import establoImg from "./assets/establo.png";
import galeria1Img from "./assets/galeria1.jpeg";
import galeria2Img from "./assets/galeria2.jpeg";
import video1File from "./assets/video1.mp4";
import video2File from "./assets/video2.mp4";
import video3File from "./assets/video3.mp4";
import { motion, AnimatePresence } from "framer-motion";
import johnChefImg from "./assets/john-chef.png";
import bowlEmptyImg from "./assets/bowl-empty.png";
import yogurtDropImg from "./assets/yogurt-drop.png";
import bowlWithYogurtImg from "./assets/bowl-with-yogurt.png";
import fruitDropImg from "./assets/fruit-drop.png";
import bowlWithFruitImg from "./assets/bowl-with-fruit.png";
import honeyDropImg from "./assets/honey-drop.png";
import bowlWithHoneyImg from "./assets/bowl-with-honey.png";
import granolaDropImg from "./assets/granola-drop.png";
import bowlFinalImg from "./assets/bowl-final.png";
import recipeBgImg from "./assets/recipe-bg.png";
import tableImg from "./assets/table.png";
import cowImg from "./assets/cow.png";
import chickenImg from "./assets/chicken.png";
import sheepImg from "./assets/sheep.png";
import pigImg from "./assets/pig.png";

/* ===========================
   APP PRINCIPAL
   =========================== */
function App() {
  const [screen, setScreen] = useState("home");
  const [message, setMessage] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [showIntro, setShowIntro] = useState(true);
  const [stars, setStars] = useState(0);
  const [showJohnPopup, setShowJohnPopup] = useState(false);
  const [johnMessage, setJohnMessage] = useState("");
  const [storyIndex, setStoryIndex] = useState(0);

  const [completedGames, setCompletedGames] = useState({
    findCow: false,
    dragCow: false,
    yogurt: false,
    fruit: false,
  });
  const [hasTriggeredFinalSurprise, setHasTriggeredFinalSurprise] =
    useState(false);
  const [musicOn, setMusicOn] = useState(true);

  const animalAudioRef = useRef(null);
  const effectAudioRef = useRef(null);
  const voiceAudioRef = useRef(null);
  const bgMusicRef = useRef(null);

  const storyPages = [
    {
      text: "Hola, soy John. Hoy te voy a contar una historia muy especial de mi vaca Lola y un delicioso yogurt con fruta.",
      audio: "cuento1.mp3",
    },
    {
      text: "En la granja vive la vaca Lola. Lola es muy alegre, le gusta caminar por el campo, comer pastito verde y cuidar a sus amigos.",
      audio: "cuento2.mp3",
    },
    {
      text: "Cada mañana, John saluda a Lola con mucho cariño. Le dice: Hola, Lola, hoy vamos a preparar algo muy rico.",
      audio: "cuento3.mp3",
    },
    {
      text: "La vaca Lola nos da leche fresca. Con esa leche podemos preparar yogurt, es suave, rico y muy saludable.",
      audio: "cuento4.mp3",
    },
    {
      text: "Primero, la leche se prepara con ayuda de un adulto. Después, poco a poco se convierte en yogurt.",
      audio: "cuento5.mp3",
    },
    {
      text: "Ahora, esperamos con paciencia cuando el yogurt está listo, lo colocamos en un recipiente.",
      audio: "cuento6.mp3",
    },
    {
      text: "Llegá la parte más divertida. Agregamos frutas deliciosas como fresa, banano y mango.",
      audio: "cuento7.mp3",
    },
    {
      text: "Tambien podemos agregar un poquito de miel y granola así queda un yogurt aún más rico y crujiente.",
      audio: "cuento8.mp3",
    },
    {
      text: "John sonríe muy feliz y dice: Gracias, vaca Lola, por ayudarnos a preparar este yogurt tan delicioso.",
      audio: "cuento9.mp3",
    },
    {
      text: "Y así, en la granja de John y la vaca Lola, aprendimos que del campo vienen alimentos muy ricos, como el yogurt con fruta. Fin.",
      audio: "cuento10.mp3",
    },
  ];

  const gameSections = [
    {
      title: "Aprender",
      items: [
        {
          key: "story",
          emoji: "📖",
          title: "Cuento",
          subtitle: "Historia narrada",
        },
        {
          key: "count",
          emoji: "🔢",
          title: "Contar",
          subtitle: "Números divertidos",
        },
        {
          key: "memory",
          emoji: "🧠",
          title: "Memoria",
          subtitle: "Encuentra parejas",
        },
      ],
    },
    {
      title: "Jugar",
      items: [
        {
          key: "findCow",
          emoji: "🐄",
          title: "Encuentra a Lola",
          subtitle: "Busca la vaca",
        },
        {
          key: "dragCow",
          emoji: "🏠",
          title: "Al establo",
          subtitle: "Lleva la vaca",
        },
        {
          key: "catchCow",
          emoji: "🎯",
          title: "Atrapa a Lola",
          subtitle: "Juego rápido",
        },
        {
          key: "feed",
          emoji: "🌿",
          title: "Alimenta a Lola",
          subtitle: "Dale comida",
        },
      ],
    },
    {
      title: "Crear",
      items: [
        {
          key: "yogurt",
          emoji: "🥣",
          title: "Haz yogurt",
          subtitle: "Paso a paso",
        },
        {
          key: "fruit",
          emoji: "🍓",
          title: "Decora",
          subtitle: "Con frutas",
        },
        {
          key: "draw",
          emoji: "🎨",
          title: "Dibuja",
          subtitle: "Pinta con John",
        },
      ],
    },
    {
      title: "Explorar",
      items: [
        {
          key: "actividades",
          emoji: "✏️",
          title: "Actividades",
          subtitle: "Para imprimir",
        },
        {
          key: "libro",
          emoji: "📖",
          title: "Libro",
          subtitle: "Ver cuento",
        },
        {
          key: "galeria",
          emoji: "🖼️",
          title: "Galería",
          subtitle: "Fotos y videos",
        },
      ],
    },
  ];

  const stopAllAudio = () => {
    if (animalAudioRef.current) {
      animalAudioRef.current.pause();
      animalAudioRef.current.currentTime = 0;
      animalAudioRef.current = null;
    }

    if (effectAudioRef.current) {
      effectAudioRef.current.pause();
      effectAudioRef.current.currentTime = 0;
      effectAudioRef.current = null;
    }

    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
      voiceAudioRef.current.currentTime = 0;
      voiceAudioRef.current = null;
    }

    window.speechSynthesis.cancel();
  };

  const goTo = (next) => {
    setScreen(next);
    setMessage("");
    stopAllAudio();

    if (next === "story") {
      setStoryIndex(0);
    }
  };

  const playAnimalSound = (name) => {
    try {
      if (animalAudioRef.current) {
        animalAudioRef.current.pause();
        animalAudioRef.current.currentTime = 0;
      }

      const audio = new Audio(`/sounds/${name}.mp3`);
      animalAudioRef.current = audio;

      audio.play().catch((error) => {
        console.error("No se pudo reproducir el sonido del animal:", error);
      });

      audio.onended = () => {
        if (animalAudioRef.current === audio) {
          animalAudioRef.current = null;
        }
      };
    } catch (error) {
      console.error("Error al cargar el sonido del animal:", error);
    }
  };

  const playEffectSound = (name) => {
    try {
      if (effectAudioRef.current) {
        effectAudioRef.current.pause();
        effectAudioRef.current.currentTime = 0;
      }

      const audio = new Audio(`/sounds/${name}.mp3`);
      effectAudioRef.current = audio;

      audio.play().catch((error) => {
        console.error("No se pudo reproducir el efecto:", error);
      });

      audio.onended = () => {
        if (effectAudioRef.current === audio) {
          effectAudioRef.current = null;
        }
      };
    } catch (error) {
      console.error("Error al cargar el efecto:", error);
    }
  };

  const playVoice = (file, onEnded) => {
    try {
      if (voiceAudioRef.current) {
        voiceAudioRef.current.pause();
        voiceAudioRef.current.currentTime = 0;
        voiceAudioRef.current = null;
      }

      window.speechSynthesis.cancel();

      const audio = new Audio(`/voices/${file}`);
      voiceAudioRef.current = audio;

      audio.onended = () => {
        if (voiceAudioRef.current === audio) {
          voiceAudioRef.current = null;
        }
        if (onEnded) onEnded();
      };

      audio.play().catch((error) => {
        console.error("No se pudo reproducir la voz:", error);
      });
    } catch (error) {
      console.error("Error al cargar la voz:", error);
    }
  };

  const sayName = (name, onEnded) => {
    if (!name?.trim()) {
      if (onEnded) onEnded();
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(name.trim());
    speech.lang = "es-ES";
    speech.rate = 0.9;
    speech.pitch = 1.1;
    speech.volume = 1;

    speech.onend = () => {
      if (onEnded) onEnded();
    };

    window.speechSynthesis.speak(speech);
  };

  const playVoiceThenName = (file, name) => {
    playVoice(file, () => {
      sayName(name);
    });
  };

  const startStory = () => {
    setStoryIndex(0);
    playVoice(storyPages[0].audio);
  };

  const nextStoryPage = () => {
    if (storyIndex < storyPages.length - 1) {
      setStoryIndex((prev) => prev + 1);
    }
  };

  const prevStoryPage = () => {
    if (storyIndex > 0) {
      setStoryIndex((prev) => prev - 1);
    }
  };

  useEffect(() => {
    if (screen === "story" && storyPages[storyIndex]?.audio) {
      const timer = setTimeout(() => {
        playVoice(storyPages[storyIndex].audio);
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [screen, storyIndex]);

  useEffect(() => {
    return () => {
      stopAllAudio();
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }
    };
  }, []);

  const startBackgroundMusic = () => {
    try {
      if (!bgMusicRef.current) {
        const music = new Audio("/sounds/music.mp3");
        music.loop = true;
        music.volume = 0.12;
        bgMusicRef.current = music;
      }

      if (musicOn) {
        bgMusicRef.current.play().catch(() => {});
      }
    } catch (error) {
      console.error("No se pudo iniciar la música de fondo:", error);
    }
  };

  const toggleMusic = () => {
    setMusicOn((prev) => {
      const next = !prev;

      if (bgMusicRef.current) {
        if (next) {
          bgMusicRef.current.play().catch(() => {});
        } else {
          bgMusicRef.current.pause();
        }
      }

      return next;
    });
  };

  const rewardStar = () => {
    const newStars = Math.min(stars + 1, 3);
    setStars(newStars);

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });

    const messages = {
      1: {
        msg: `⭐ ¡Muy bien, ${playerName}! Eres genial 👋`,
        audio: "estrella1.mp3",
      },
      2: {
        msg: `⭐⭐ ¡Eres un gran ayudante de la granja! 🐄`,
        audio: "estrella2.mp3",
      },
      3: {
        msg: `⭐⭐⭐ ¡${playerName}, lo logramos! ¡John hizo el yogurt! 🥛✨`,
        audio: "estrella3.mp3",
      },
    };

    const { msg, audio } = messages[newStars] || {};
    if (!msg) return;

    setJohnMessage(msg);
    setShowJohnPopup(true);

    if (audio) {
      if (newStars === 1 && playerName.trim()) {
        playVoiceThenName(audio, playerName);
      } else {
        playVoice(audio);
      }
    }
  };

  const getNextStarAudio = () => {
    const nextStar = Math.min(stars + 1, 3);
    if (nextStar === 1) return "estrella1.mp3";
    if (nextStar === 2) return "estrella2.mp3";
    return "estrella3.mp3";
  };

  const addStarSilent = () => {
    setStars((prev) => Math.min(prev + 1, 3));
  };

  const handleAnimalClick = (animal) => {
    stopAllAudio();

    if (animal === "vaca") {
      playAnimalSound("cow");

      setTimeout(() => {
        playEffectSound("success");
      }, 900);

      if (!completedGames.findCow) {
        setCompletedGames((prev) => ({ ...prev, findCow: true }));
      }

      if (stars < 3) {
        addStarSilent();
      }

      setTimeout(() => {
        playVoice("entra-vaca.mp3");
      }, 1200);

      setMessage(`⭐ ¡Muy bien ${playerName}!`);
      return;
    }

    if (animal === "gallina") playAnimalSound("chicken");
    if (animal === "oveja") playAnimalSound("sheep");
    if (animal === "cerdito") playAnimalSound("pig");

    setTimeout(() => {
      playEffectSound("fail");
    }, 900);

    setTimeout(() => {
      playVoice("error.mp3");
    }, 1200);

    setMessage("❌ Vuelve a intentar");
  };

  const showFinalScreen = stars >= 3;

  const totalGoals = 4;
  const completedGoals = Object.values(completedGames).filter(Boolean).length;
  const progressPercent = (completedGoals / totalGoals) * 100;

  useEffect(() => {
    if (
      screen === "final" &&
      completedGoals === totalGoals &&
      !hasTriggeredFinalSurprise
    ) {
      confetti({
        particleCount: 220,
        spread: 100,
        origin: { y: 0.6 },
      });
      setHasTriggeredFinalSurprise(true);
    }
  }, [screen, completedGoals, hasTriggeredFinalSurprise]);

  const resetForNextChild = () => {
    stopAllAudio();
    setScreen("home");
    setMessage("");
    setPlayerName("");
    setShowIntro(true);
    setStars(0);
    setShowJohnPopup(false);
    setJohnMessage("");
    setStoryIndex(0);
    setCompletedGames({
      findCow: false,
      dragCow: false,
      yogurt: false,
      fruit: false,
    });
    setHasTriggeredFinalSurprise(false);
  };

  return (
    <div
      className="app-shell"
      style={{ backgroundImage: `url(${fondoGranjaImg})` }}
    >
      {showIntro && (
        <div className="intro-overlay">
          <div className="intro-card intro-card-responsive">
            <div className="intro-header">
              <h1 className="intro-title">🐄 Bienvenidos</h1>
              <p className="intro-subtitle">A la granja de John y su vaca Lola</p>
            </div>

            <div className="intro-images">
              <img src={johnChefImg} alt="John" className="intro-character" />
              <img
                src={vacaLolaImg}
                alt="Vaca Lola"
                className="intro-character"
              />
            </div>

           
            
            <div className="intro-text-block">
  <p className="intro-text">✨ Bienvenido a una experiencia mágica de aprendizaje ✨</p>

  <p className="intro-highlight">
    <b>APRENDE Y JUEGA CON JOHN</b>
  </p>

  <p className="intro-text">
    <b>Estimulación temprana • Lenguaje • Diversión</b>
  </p>

  <p className="intro-text">
    Un espacio interactivo donde los niños aprenden jugando 🎨🧠
  </p>
</div>

<div className="intro-form">
  <label className="intro-label">¿Cómo se llama tu pequeño explorador?</label>

  <input
    className="name-input intro-input"
    placeholder="Escribe su nombre aquí ✨"
    value={playerName}
    onChange={(e) => setPlayerName(e.target.value)}
  />

  <button
    className="start-btn intro-btn"
    onClick={() => {
      if (playerName.trim() !== "") {
        setShowIntro(false);
        startBackgroundMusic();
        playVoiceThenName("bienvenida.mp3", playerName);
      }
    }}
  >
    🚀 Comenzar aventura
  </button>
</div>
          </div>
        </div>
      )}

      {showJohnPopup && (
        <div className="john-popup-overlay">
          <div className="john-popup responsive-card">
            <img src={johnChefImg} className="john-popup-img" alt="John" />
            <p className="john-popup-text">{johnMessage}</p>

            <button
              className="john-popup-btn"
              onClick={() => setShowJohnPopup(false)}
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {screen === "home" && (
        <div className="kid-home">
          <div className="kid-home-bg kid-home-bg1" />
          <div className="kid-home-bg kid-home-bg2" />
          <div className="kid-home-bg kid-home-bg3" />

          <div className="kid-home-container">
            <section className="kid-hero">
              <div className="kid-hero-left">
                <span className="kid-pill">✨ Aprende jugando</span>
                <h1 className="kid-title">La granja de John</h1>
                <p className="kid-subtitle">
                  Explora cuentos, juegos y actividades con John y la vaca Lola.
                </p>

                <div className="kid-user-row">
                  <div className="kid-mini-card">
                    <span>Jugador</span>
                    <strong>{playerName}</strong>
                  </div>

                  <div className="kid-mini-card">
                    <span>Estrellas</span>
                    <strong>{stars > 0 ? "⭐".repeat(stars) : "0"}</strong>
                  </div>
                </div>

                <div className="kid-progress-wrap">
                  <div className="kid-progress-head">
                    <span>Progreso</span>
                    <span>
                      {completedGoals}/{totalGoals}
                    </span>
                  </div>

                  <div className="kid-progress-bar">
                    <div
                      className="kid-progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="kid-hero-right">
                <div className="kid-character-card pink">
                  <img src={johnChefImg} alt="John" />
                </div>
                <div className="kid-character-card yellow">
                  <img src={vacaLolaImg} alt="Vaca Lola" />
                </div>
              </div>
            </section>

            <section className="kid-featured">
              <div className="kid-featured-left">
                <span className="kid-featured-badge">
                  Actividad destacada
                </span>
                <h2>🥣 Prepara el yogurt con John</h2>
                <p>
                  Completa las actividades para ayudar a John y a la vaca Lola.
                </p>

                <div className="kid-featured-actions">
                  <button
                    className="kid-primary-btn"
                    onClick={() => goTo("yogurt")}
                  >
                    Comenzar
                  </button>
                  <button
                    className="kid-secondary-btn"
                    onClick={() => goTo("story")}
                  >
                    Ver cuento
                  </button>
                </div>
              </div>

              <div className="kid-featured-icon">🥣</div>
            </section>

            {gameSections.map((section) => (
              <section key={section.title} className="kid-section">
                <div className="kid-section-head">
                  <h3>{section.title}</h3>
                </div>

                <div className="kid-grid">
                  {section.items.map((item) => {
                    const isDone = completedGames[item.key];

                    return (
                      <button
                        key={item.key}
                        className={`kid-card ${
                          isDone ? "kid-card-done" : ""
                        }`}
                        onClick={() => goTo(item.key)}
                      >
                        <div className="kid-card-top">
                          <span className="kid-card-icon">{item.emoji}</span>
                          {isDone && (
                            <span className="kid-done-badge">Listo</span>
                          )}
                        </div>

                        <h4>{item.title}</h4>
                        <p>{item.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}

            <div className="kid-bottom-actions">
              <button className="kid-soft-btn" onClick={toggleMusic}>
                {musicOn ? "🔇 Música" : "🔊 Música"}
              </button>

              <button className="kid-soft-btn" onClick={resetForNextChild}>
                🔄 Nuevo niño
              </button>

              {showFinalScreen && (
                <button
                  className="kid-soft-btn"
                  onClick={() => goTo("final")}
                >
                  🎉 Pantalla final
                </button>
              )}
            </div>

            <p className="john-footer">
              Diseño y desarrollo por Ruth Medina • La Granja de John
            </p>
          </div>
        </div>
      )}

      {/* Pantalla premium del cuento narrado */}
      {screen === "story" && (
        <StoryGame
          goTo={goTo}
          storyPages={storyPages}
          storyIndex={storyIndex}
          setStoryIndex={setStoryIndex}
          startStory={startStory}
          nextStoryPage={nextStoryPage}
          prevStoryPage={prevStoryPage}
          playVoice={playVoice}
          stopAllAudio={stopAllAudio}
          johnImg={johnImg}
          vacaLolaImg={vacaLolaImg}
          recipeBgImg={recipeBgImg}
          tableImg={tableImg}
        />
      )}

      {screen === "findCow" && (
        <FindCowGame
          goTo={goTo}
          message={message}
          handleAnimalClick={handleAnimalClick}
          playVoice={playVoice}
        />
      )}

      {screen === "dragCow" && (
        <DragCowGame
          goTo={goTo}
          vacaLolaImg={vacaLolaImg}
          establoImg={establoImg}
          stars={stars}
          playVoice={playVoice}
          addStarSilent={addStarSilent}
          onComplete={() =>
            setCompletedGames((prev) => ({ ...prev, dragCow: true }))
          }
        />
      )}

      {screen === "yogurt" && (
        <YogurtGame
          goTo={goTo}
          stars={stars}
          playVoice={playVoice}
          addStarSilent={addStarSilent}
          getNextStarAudio={getNextStarAudio}
          onComplete={() =>
            setCompletedGames((prev) => ({ ...prev, yogurt: true }))
          }
        />
      )}

      {screen === "fruit" && (
        <FruitGame
          goTo={goTo}
          stars={stars}
          playVoice={playVoice}
          addStarSilent={addStarSilent}
          getNextStarAudio={getNextStarAudio}
          onComplete={() =>
            setCompletedGames((prev) => ({ ...prev, fruit: true }))
          }
        />
      )}

      {screen === "draw" && <DrawGame goTo={goTo} playVoice={playVoice} />}

      {screen === "catchCow" && (
        <CatchCowGame
          goTo={goTo}
          vacaLolaImg={vacaLolaImg}
          rewardStar={rewardStar}
          stars={stars}
          playVoice={playVoice}
        />
      )}

      {screen === "actividades" && (
        <ActividadesGame goTo={goTo} playVoice={playVoice} />
      )}

      {screen === "libro" && <LibroGame goTo={goTo} />}

      {screen === "memory" && (
        <MemoryGame
          goTo={goTo}
          rewardStar={rewardStar}
          stars={stars}
          playVoice={playVoice}
        />
      )}

      {screen === "count" && (
        <CountGame
          goTo={goTo}
          rewardStar={rewardStar}
          stars={stars}
          playEffectSound={playEffectSound}
          playVoice={playVoice}
        />
      )}

      {screen === "feed" && (
        <FeedCowGame goTo={goTo} rewardStar={rewardStar} stars={stars} />
      )}

      {screen === "galeria" && (
        <GaleriaGame
          goTo={goTo}
          galeria1Img={galeria1Img}
          galeria2Img={galeria2Img}
          video1File={video1File}
          video2File={video2File}
          video3File={video3File}
        />
      )}

      {screen === "final" && (
        <div className="game-screen">
          <div className="game-card responsive-card responsive-game-card final-screen-card">
            <h2 className="game-title">🎉 ¡Gracias por jugar!</h2>

            <div className="final-hero responsive-hero">
              <img src={johnChefImg} alt="John" className="final-john" />
              <img src={vacaLolaImg} alt="Vaca Lola" className="final-vaca" />
            </div>

            <p className="final-screen-text">
              Gracias por jugar con John y la Vaca Lola.
            </p>

            <p className="final-screen-text">
              Desarrollado por Ruth Medina
              <br />
              © 2026
            </p>

            <div
              style={{
                width: "100%",
                maxWidth: "500px",
                margin: "16px auto",
                padding: "18px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.95)",
                border: "3px solid #f2c14e",
                boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                textAlign: "center",
              }}
            >
              <h3 style={{ marginTop: 0 }}>🏆 Diploma de Ayudante de Granja</h3>
              <p>
                Este diploma es para{" "}
                <b>{playerName || "nuestro visitante"}</b>
              </p>
              <p>Por ayudar a John y a la vaca Lola con alegría.</p>
            </div>

            {completedGoals === totalGoals && (
              <div
                style={{
                  textAlign: "center",
                  fontWeight: 700,
                  color: "#6a2c91",
                  marginBottom: "14px",
                }}
              >
                ✨ ¡Sorpresa! Completaste todas las actividades ✨
              </div>
            )}

            <div className="drag-buttons responsive-buttons">
              <button
                className="back-btn"
                onClick={() => {
                  stopAllAudio();
                  playVoiceThenName("despedida.mp3", playerName);
                }}
              >
                🔊 Escuchar despedida
              </button>

              <button className="back-btn" onClick={() => goTo("home")}>
                ⬅ Volver al inicio
              </button>

              <button className="back-btn" onClick={resetForNextChild}>
                🔄 Nuevo niño
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FindCowGame({ goTo, message, handleAnimalClick, playVoice }) {
  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("encuentra-vaca2.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animals = [
    { key: "gallina", emoji: "🐔", label: "Gallina", color: "#FFE6B8" },
    { key: "oveja", emoji: "🐑", label: "Oveja", color: "#EAF4FF" },
    { key: "vaca", emoji: "🐄", label: "Vaca", color: "#FFF4C7" },
    { key: "cerdito", emoji: "🐖", label: "Cerdito", color: "#FFDDE8" },
  ];

  return (
    <div className="game-screen yogurt-screen-expanded">
      <div className="game-card responsive-card responsive-game-card yogurt-super-card">
        <div className="yogurt-header-wide">
          <div className="yogurt-header-text">
            <span className="yogurt-chip">🐄 Juego de búsqueda</span>
            <h2 className="game-title yogurt-big-title">Encuentra la vaca</h2>
            <p className="game-subtitle yogurt-big-subtitle">
              Escucha la pista y toca el animal correcto.
            </p>
          </div>

          <div className="yogurt-header-actions">
            <button
              className="soft-round-btn"
              onClick={() => playVoice?.("encuentra-vaca2.mp3")}
            >
              🔊
            </button>
            <button className="soft-round-btn" onClick={() => goTo("home")}>
              ⬅
            </button>
          </div>
        </div>

        <div className="findcow-layout">
          <div className="findcow-stage-panel">
            <div className="findcow-stage-top">
              <div className="chef-tag">
                <img src={johnChefImg} alt="John" className="chef-tag-img" />
                <span>John te da una pista</span>
              </div>

              <div className="step-floating-card findcow-floating-card">
                <span className="step-floating-emoji">👀</span>
                <div>
                  <strong>Busca con atención</strong>
                  <p>¿Cuál de estos animales es la vaca?</p>
                </div>
              </div>
            </div>

            <div className="findcow-scene">
              <img src={recipeBgImg} alt="" className="recipe-scene-bg" />
              <img src={tableImg} alt="" className="findcow-ground" />

              <div className="scene-cloud cloud-1">☁️</div>
              <div className="scene-cloud cloud-2">☁️</div>
              <div className="scene-star star-1">✨</div>
              <div className="scene-star star-2">⭐</div>

              <div className="findcow-hero">
                <div className="findcow-john-card">
                  <img src={johnChefImg} alt="John" className="findcow-john-img" />
                </div>

                <div className="findcow-message-bubble">
                  <div className="findcow-bubble-icon">🐄</div>
                  <p>{message || "Toca el animal correcto"}</p>
                </div>
              </div>

              <div className="findcow-grid">
                {animals.map((animal) => (
                  <button
                    key={animal.key}
                    className="findcow-animal-card"
                    onClick={() => handleAnimalClick(animal.key)}
                    style={{ background: animal.color }}
                  >
                    <img
                        src={
                          animal.key === "vaca"
                          ? cowImg
                          : animal.key === "gallina"
                          ? chickenImg
                          : animal.key === "oveja"
                          ? sheepImg
                          : pigImg
                        }
  alt={animal.label}
  className="findcow-animal-img"
/>
                    <span className="findcow-animal-label">{animal.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="findcow-side-panel">
            <h3 className="yogurt-panel-title">¿Cómo jugar?</h3>

            <div className="recipe-helper-box">
              <h4>Instrucciones</h4>
              <p>Escucha la consigna y toca el animal correcto.</p>
              <p>Si encuentras la vaca, ¡lo haces muy bien!</p>

              <button
                className="yogurt-action-btn full-width"
                onClick={() => playVoice?.("encuentra-vaca2.mp3")}
              >
                🔊 Escuchar pista
              </button>
            </div>

            <div className="findcow-mini-list">
              {animals.map((animal) => (
                <div key={animal.key} className="findcow-mini-item">
                  <span
                    className="findcow-mini-icon"
                    style={{ background: animal.color }}
                  >
                    {animal.emoji}
                  </span>
                  <div>
                    <strong>{animal.label}</strong>
                    <p>
                      {animal.key === "vaca"
                        ? "Este es el animal que debes encontrar"
                        : "No es la respuesta correcta"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="drag-buttons responsive-buttons yogurt-bottom-buttons">
          <button
            className="back-btn"
            onClick={() => playVoice?.("encuentra-vaca2.mp3")}
          >
            🔊 Repetir pista
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===========================
   PANTALLA DE CUENTO NARRADO
   =========================== */
function StoryGame({
  goTo,
  storyPages,
  storyIndex,
  setStoryIndex,
  startStory,
  nextStoryPage,
  prevStoryPage,
  playVoice,
  stopAllAudio,
  johnImg,
  vacaLolaImg,
  recipeBgImg,
  tableImg,
}) {
  const currentPage = storyPages[storyIndex];
  const progressPercent = ((storyIndex + 1) / storyPages.length) * 100;

  return (
    <div className="game-screen yogurt-screen-expanded">
      <div className="game-card responsive-card responsive-game-card yogurt-super-card story-super-card">
        <div className="yogurt-header-wide">
          <div className="yogurt-header-text">
            <span className="yogurt-chip">📖 Cuento narrado</span>
            <h2 className="game-title yogurt-big-title">
              La historia de John y la vaca Lola
            </h2>
            <p className="game-subtitle yogurt-big-subtitle">
              Escucha la historia paso a paso y acompaña a John en su granja.
            </p>
          </div>

          <div className="yogurt-header-actions">
            <button
              className="soft-round-btn"
              onClick={() => playVoice(currentPage.audio)}
              aria-label="Escuchar página actual"
            >
              🔊
            </button>
            <button
              className="soft-round-btn"
              onClick={() => {
                stopAllAudio();
                goTo("home");
              }}
              aria-label="Volver al inicio"
            >
              ⬅
            </button>
          </div>
        </div>

        <div className="yogurt-progress-block wide-progress">
          <div className="yogurt-progress-head">
            <span>Progreso del cuento</span>
            <span>
              {storyIndex + 1}/{storyPages.length}
            </span>
          </div>

          <div className="yogurt-progress-bar">
            <div
              className="yogurt-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="story-premium-layout">
          <div className="story-stage-panel">
            <div className="story-stage-top">
              <div className="chef-tag">
                <img src={johnImg} alt="John" className="chef-tag-img" />
                <span>John te cuenta la historia</span>
              </div>

              <div className="step-floating-card story-floating-card">
                <span className="step-floating-emoji">📘</span>
                <div>
                  <strong>Página {storyIndex + 1}</strong>
                  <p>
                    {storyIndex === storyPages.length - 1
                      ? "Última parte del cuento"
                      : "Sigue leyendo con John"}
                  </p>
                </div>
              </div>
            </div>

            <div className="story-visual-scene">
              <img src={recipeBgImg} alt="" className="recipe-scene-bg" />
              <img src={tableImg} alt="" className="recipe-scene-table" />

              <div className="scene-cloud cloud-1">☁️</div>
              <div className="scene-cloud cloud-2">☁️</div>
              <div className="scene-star star-1">✨</div>
              <div className="scene-star star-2">⭐</div>

              <div className="story-characters-wrap">
                <div className="story-character-card john-story-card">
                  <img src={johnImg} alt="John" className="story-scene-john" />
                </div>

                <div className="story-book-bubble">
                  <div className="story-book-icon">📖</div>
                  <p className="story-book-text">{currentPage.text}</p>
                </div>

                <div className="story-character-card vaca-story-card">
                  <img
                    src={vacaLolaImg}
                    alt="Vaca Lola"
                    className="story-scene-vaca"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="story-side-panel">
            <h3 className="yogurt-panel-title">Páginas del cuento</h3>

            <div className="story-pages-list">
              {storyPages.map((page, index) => {
                const active = index === storyIndex;
                const done = index < storyIndex;

                return (
                  <button
                    key={index}
                    className={`story-page-item ${
                      active ? "active" : done ? "done" : ""
                    }`}
                    onClick={() => setStoryIndex(index)}
                  >
                    <div className="story-page-number">
                      {done ? "✅" : index + 1}
                    </div>

                    <div className="story-page-content">
                      <strong>Página {index + 1}</strong>
                      <p>
                        {page.text.length > 44
                          ? `${page.text.slice(0, 44)}...`
                          : page.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="recipe-helper-box">
              <h4>Escucha la historia</h4>
              <p>
                Pulsa el botón para escuchar esta página o avanza a la siguiente.
              </p>

              <button
                className="yogurt-action-btn full-width"
                onClick={() => playVoice(currentPage.audio)}
              >
                🔊 Escuchar página {storyIndex + 1}
              </button>
            </div>
          </div>
        </div>

        <div className="drag-buttons responsive-buttons yogurt-bottom-buttons story-bottom-buttons">
          <button className="back-btn" onClick={startStory}>
            📖 Empezar desde el inicio
          </button>

          <button
            className="back-btn"
            onClick={prevStoryPage}
            disabled={storyIndex === 0}
          >
            ⬅ Anterior
          </button>

          <button
            className="back-btn"
            onClick={nextStoryPage}
            disabled={storyIndex === storyPages.length - 1}
          >
            Siguiente ➡
          </button>

          <button
            className="back-btn"
            onClick={() => {
              stopAllAudio();
              goTo("home");
            }}
          >
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}
function YogurtGame({
  goTo,
  stars,
  onComplete,
  playVoice,
  addStarSilent,
  getNextStarAudio,
}) {
  const steps = [
    {
      id: 1,
      key: "yogurt",
      title: "Agregar yogurt",
      subtitle: "Pon el yogurt en el bowl",
      emoji: "🥣",
      voice: "prepara-yogurt.mp3",
      color: "#F4DDFE",
    },
    {
      id: 2,
      key: "fruit",
      title: "Agregar frutas",
      subtitle: "Pon frutas deliciosas",
      emoji: "🍓",
      voice: "decora-fruta.mp3",
      color: "#FFE2EC",
    },
    {
      id: 3,
      key: "honey",
      title: "Agregar miel",
      subtitle: "Un toque dulce",
      emoji: "🍯",
      voice: "prepara-yogurt.mp3",
      color: "#FFF1BF",
    },
    {
      id: 4,
      key: "granola",
      title: "Agregar granola",
      subtitle: "Para que quede crocante",
      emoji: "✨",
      voice: "prepara-yogurt.mp3",
      color: "#FFE6C8",
    },
  ];

  const [step, setStep] = useState(0);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);
  const [showCelebrate, setShowCelebrate] = useState(false);
  const [animatingIngredient, setAnimatingIngredient] = useState(null);
  const [ingredients, setIngredients] = useState({
    yogurt: false,
    fruit: false,
    honey: false,
    granola: false,
  });

  const currentStep = steps[step];
  const isFinished = step >= steps.length;
  const progressPercent = (step / steps.length) * 100;

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("prepara-yogurt.mp3");
    }, 350);

    return () => clearTimeout(t);
  }, [playVoice]);

  const addIngredient = () => {
    if (isFinished || !currentStep || animatingIngredient) return;

    const ingredientKey = currentStep.key;
    setAnimatingIngredient(ingredientKey);

    setTimeout(() => {
      setIngredients((prev) => ({
        ...prev,
        [ingredientKey]: true,
      }));
    }, 420);

    setTimeout(() => {
      setAnimatingIngredient(null);

      const nextStep = step + 1;
      setStep(nextStep);

      if (nextStep < steps.length) {
        setTimeout(() => {
          playVoice?.(steps[nextStep].voice);
        }, 250);
      }

      if (nextStep === steps.length && !alreadyCompleted) {
        setAlreadyCompleted(true);
        setShowCelebrate(true);

        if (stars < 3) {
          addStarSilent?.();
        }

        if (onComplete) onComplete();

        confetti({
          particleCount: 180,
          spread: 95,
          origin: { y: 0.65 },
        });

        setTimeout(() => {
          playVoice?.(getNextStarAudio?.());
        }, 300);

        setTimeout(() => {
          setShowCelebrate(false);
        }, 2200);
      }
    }, 850);
  };

  const resetGame = () => {
    setStep(0);
    setAlreadyCompleted(false);
    setShowCelebrate(false);
    setAnimatingIngredient(null);
    setIngredients({
      yogurt: false,
      fruit: false,
      honey: false,
      granola: false,
    });

    setTimeout(() => {
      playVoice?.("prepara-yogurt.mp3");
    }, 250);
  };

  const getCurrentBowlImage = () => {
    if (ingredients.granola) return bowlFinalImg;
    if (ingredients.honey) return bowlWithHoneyImg;
    if (ingredients.fruit) return bowlWithFruitImg;
    if (ingredients.yogurt) return bowlWithYogurtImg;
    return bowlEmptyImg;
  };

  return (
    <div className="game-screen yogurt-screen-expanded">
      <div className="game-card responsive-card responsive-game-card yogurt-super-card">
        <div className="yogurt-header-wide">
          <div className="yogurt-header-text">
            <span className="yogurt-chip">🥣 Receta divertida</span>
            <h2 className="game-title yogurt-big-title">
              Prepara el yogurt con John
            </h2>
            <p className="game-subtitle yogurt-big-subtitle">
              Toca cada ingrediente y mira cómo cae dentro del bowl.
            </p>
          </div>

          <div className="yogurt-header-actions">
            <button className="soft-round-btn" onClick={resetGame}>
              🔄
            </button>
            <button className="soft-round-btn" onClick={() => goTo("home")}>
              ⬅
            </button>
          </div>
        </div>

        <div className="yogurt-progress-block wide-progress">
          <div className="yogurt-progress-head">
            <span>Progreso de receta</span>
            <span>
              {Math.min(step, steps.length)}/{steps.length}
            </span>
          </div>

          <div className="yogurt-progress-bar">
            <div
              className="yogurt-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="yogurt-main-layout">
          <div className="yogurt-stage-panel">
            <div className="yogurt-stage-top">
              <div className="chef-tag">
                <img src={johnChefImg} alt="John" className="chef-tag-img" />
                <span>John te ayuda</span>
              </div>

              {!isFinished && (
                <div
                  className="step-floating-card"
                  style={{ background: currentStep.color }}
                >
                  <span className="step-floating-emoji">{currentStep.emoji}</span>
                  <div>
                    <strong>{currentStep.title}</strong>
                    <p>{currentStep.subtitle}</p>
                  </div>
                </div>
              )}
            </div>

            <div className={`mega-bowl-scene ${showCelebrate ? "party" : ""}`}>
              <img src={recipeBgImg} alt="" className="recipe-scene-bg" />
              <img src={tableImg} alt="" className="recipe-scene-table" />

              <div className="scene-cloud cloud-1">☁️</div>
              <div className="scene-cloud cloud-2">☁️</div>
              <div className="scene-star star-1">✨</div>
              <div className="scene-star star-2">⭐</div>

              <div className="mega-bowl-wrap">
                <div className="mega-bowl-shadow" />

                <img
                  src={getCurrentBowlImage()}
                  alt="Bowl de yogurt"
                  className="bowl-stage-image"
                />

                <AnimatePresence>
                  {animatingIngredient === "yogurt" && (
                    <motion.img
                      src={yogurtDropImg}
                      alt="Yogurt cayendo"
                      className="animated-drop-image yogurt-drop-image"
                      initial={{ opacity: 0, y: -180, scale: 0.7 }}
                      animate={{ opacity: 1, y: 40, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {animatingIngredient === "fruit" && (
                    <motion.img
                      src={fruitDropImg}
                      alt="Frutas cayendo"
                      className="animated-drop-image fruit-drop-image"
                      initial={{ opacity: 0, y: -170, scale: 0.7, rotate: -8 }}
                      animate={{ opacity: 1, y: 30, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {animatingIngredient === "honey" && (
                    <motion.img
                      src={honeyDropImg}
                      alt="Miel cayendo"
                      className="animated-drop-image honey-drop-image"
                      initial={{ opacity: 0, y: -180, scale: 0.7 }}
                      animate={{ opacity: 1, y: 25, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {animatingIngredient === "granola" && (
                    <motion.img
                      src={granolaDropImg}
                      alt="Granola cayendo"
                      className="animated-drop-image granola-drop-image"
                      initial={{ opacity: 0, y: -170, scale: 0.7 }}
                      animate={{ opacity: 1, y: 28, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                  )}
                </AnimatePresence>
              </div>

              {isFinished && (
                <motion.div
                  className="yogurt-final-banner"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45 }}
                >
                  🎉 ¡Yogurt listo y delicioso!
                </motion.div>
              )}
            </div>
          </div>

          <div className="yogurt-side-panel">
            <h3 className="yogurt-panel-title">Ingredientes</h3>

            <div className="ingredient-cards-grid">
              {steps.map((item, index) => {
                const done = ingredients[item.key];
                const active = step === index && !isFinished;
                const locked =
                  step !== index || isFinished || !!animatingIngredient;

                return (
                  <button
                    key={item.id}
                    className={`ingredient-card-fun ${
                      done ? "done" : active ? "active" : "locked"
                    }`}
                    disabled={locked}
                    onClick={addIngredient}
                  >
                    <div
                      className="ingredient-card-icon"
                      style={{ background: item.color }}
                    >
                      {item.emoji}
                    </div>

                    <div className="ingredient-card-text">
                      <strong>{item.title}</strong>
                      <p>
                        {done
                          ? "Agregado"
                          : active
                          ? "Toca para agregar"
                          : "Espera tu turno"}
                      </p>
                    </div>

                    <div className="ingredient-card-state">
                      {done ? "✅" : active ? "👉" : "•"}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="recipe-helper-box">
              {!isFinished ? (
                <>
                  <h4>Paso actual</h4>
                  <p>
                    <b>{currentStep.title}</b>
                  </p>
                  <p>{currentStep.subtitle}</p>

                  <button
                    className="yogurt-action-btn full-width"
                    onClick={addIngredient}
                    disabled={!!animatingIngredient}
                  >
                    {animatingIngredient
                      ? "Agregando..."
                      : `${currentStep.emoji} Agregar ahora`}
                  </button>
                </>
              ) : (
                <>
                  <h4>¡Completado!</h4>
                  <p>
                    Ayudaste a John a preparar un yogurt hermoso y delicioso.
                  </p>

                  <button
                    className="yogurt-action-btn full-width"
                    onClick={resetGame}
                  >
                    🔄 Jugar otra vez
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="drag-buttons responsive-buttons yogurt-bottom-buttons">
          <button className="back-btn" onClick={resetGame}>
            Reiniciar
          </button>

          <button
            className="back-btn"
            onClick={() => {
              if (!isFinished) {
                playVoice?.(currentStep?.voice || "prepara-yogurt.mp3");
              } else {
                playVoice?.("estrella3.mp3");
              }
            }}
          >
            🔊 Escuchar
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}
function FruitGame({
  goTo,
  stars,
  onComplete,
  playVoice,
  addStarSilent,
  getNextStarAudio,
}) {
  const [fruits, setFruits] = useState([]);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("decora-fruta.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addFruit = (fruit) => {
    if (fruits.length >= 3) return;
    if (fruits.includes(fruit)) return;

    const newFruits = [...fruits, fruit];
    setFruits(newFruits);

    if (newFruits.length === 3 && !alreadyCompleted) {
      setAlreadyCompleted(true);

      if (stars < 3) {
        addStarSilent?.();
      }

      if (onComplete) onComplete();

      confetti({
        particleCount: 120,
        spread: 70,
      });

      setTimeout(() => {
        playVoice?.(getNextStarAudio?.());
      }, 300);
    }
  };

  const handleDragStart = (e, fruit) => {
    e.dataTransfer.setData("fruit", fruit);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const fruit = e.dataTransfer.getData("fruit");
    if (fruit) addFruit(fruit);
  };

  const resetGame = () => {
    setFruits([]);
    setAlreadyCompleted(false);

    setTimeout(() => {
      playVoice?.("decora-fruta.mp3");
    }, 300);
  };

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card fruit-game-card">
        <h2 className="game-title">🍓 Decora el yogurt</h2>

        <p className="game-subtitle">
          Arrastra las frutas al yogurt o tócarlas para agregarlas
        </p>

        <div className="fruit-game-layout responsive-fruit-layout">
          <div className="fruit-options">
            <div
              className={`fruit-option ${
                fruits.includes("🍓") ? "fruit-used" : ""
              }`}
              draggable={!fruits.includes("🍓")}
              onDragStart={(e) => handleDragStart(e, "🍓")}
              onClick={() => addFruit("🍓")}
            >
              🍓
              <span>Fresa</span>
            </div>

            <div
              className={`fruit-option ${
                fruits.includes("🍌") ? "fruit-used" : ""
              }`}
              draggable={!fruits.includes("🍌")}
              onDragStart={(e) => handleDragStart(e, "🍌")}
              onClick={() => addFruit("🍌")}
            >
              🍌
              <span>Banano</span>
            </div>

            <div
              className={`fruit-option ${
                fruits.includes("🥭") ? "fruit-used" : ""
              }`}
              draggable={!fruits.includes("🥭")}
              onDragStart={(e) => handleDragStart(e, "🥭")}
              onClick={() => addFruit("🥭")}
            >
              🥭
              <span>Mango</span>
            </div>
          </div>

          <div
            className="fruit-bowl-drop"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <h3 className="fruit-bowl-title">Tu yogurt</h3>

            <div className="fruit-bowl-visual">
              <div className="big-bowl">🥣</div>

              <div className="fruit-toppings">
                {fruits.map((fruit, index) => (
                  <span
                    key={`${fruit}-${index}`}
                    className={`fruit-on-bowl fruit-pos-${index + 1}`}
                  >
                    {fruit}
                  </span>
                ))}
              </div>
            </div>

            {fruits.length === 0 && (
              <p className="drop-help">Suelta aquí las frutas</p>
            )}

            {fruits.length === 3 && (
              <div className="success">⭐ ¡Yogurt delicioso!</div>
            )}
          </div>
        </div>

        <div className="drag-buttons responsive-buttons">
          <button className="back-btn" onClick={resetGame}>
            Reiniciar
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

function DragCowGame({
  goTo,
  vacaLolaImg,
  establoImg,
  stars,
  onComplete,
  playVoice,
  addStarSilent,
}) {
  const [cowPlaced, setCowPlaced] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("lleva-vaca2.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDragStart = (e) => {
    e.dataTransfer.setData("animal", "vaca");
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDropBarn = (e) => {
    e.preventDefault();

    const animal = e.dataTransfer.getData("animal");

    if (animal === "vaca" && !cowPlaced) {
      setCowPlaced(true);

      if (!alreadyCompleted) {
        setAlreadyCompleted(true);

        if (stars < 3) {
          addStarSilent?.();
        }

        if (onComplete) onComplete();

        confetti({
          particleCount: 120,
          spread: 70,
        });

        setTimeout(() => {
          playVoice?.("lleva-vaca.mp3");
        }, 250);
      }
    }
  };

  const resetGame = () => {
    setCowPlaced(false);
  };

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card">
        <h2 className="game-title">🏠 Lleva la vaca al establo</h2>

        <p className="game-subtitle">Arrastra la vaca hacia el establo 🐄</p>

        <div className="drag-game-area responsive-drag-area">
          <div className="drag-side cow-side">
            {!cowPlaced && (
              <img
                src={vacaLolaImg}
                className="draggable-cow easy-draggable-cow"
                draggable
                onDragStart={handleDragStart}
                alt="Vaca Lola"
              />
            )}
          </div>

          <div
            className="barn-drop-zone easy-barn-drop-zone"
            onDragOver={handleDragOver}
            onDrop={handleDropBarn}
          >
            <img src={establoImg} className="barn-img" alt="Establo" />

            {cowPlaced && (
              <img
                src={vacaLolaImg}
                className="cow-inside-barn easy-cow-inside-barn"
                alt="Vaca en establo"
              />
            )}

            {!cowPlaced && (
              <p className="drop-help barn-help">Suelta aquí la vaca</p>
            )}
          </div>
        </div>

        {cowPlaced && (
          <div className="success" style={{ marginTop: "12px" }}>
            🐄 ¡La vaca llegó al establo!
          </div>
        )}

        <div className="drag-buttons responsive-buttons">
          <button className="back-btn" onClick={resetGame}>
            Reiniciar
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

function ActividadesGame({ goTo, playVoice }) {
  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("descarga.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card activities-card">
        <h2 className="game-title">✏️ Actividades para imprimir</h2>

        <p className="story-text">
          Descarga estas actividades de grafomotricidad y coloreado.
        </p>

        <div className="activity-list responsive-buttons">
          <a
            href="/actividades/trazar-vaca.pdf"
            target="_blank"
            rel="noreferrer"
          >
            🐄 Traza la vaca
          </a>

          <a
            href="/actividades/trazar-frutas.pdf"
            target="_blank"
            rel="noreferrer"
          >
            🍓 Traza las frutas
          </a>

          <a
            href="/actividades/colorear-vaca.pdf"
            target="_blank"
            rel="noreferrer"
          >
            🎨 Colorea a la Vaca Lola
          </a>

          <a
            href="/actividades/colorear-yogurt.pdf"
            target="_blank"
            rel="noreferrer"
          >
            🥣 Colorea el yogurt
          </a>
        </div>

        <button className="back-btn" onClick={() => goTo("home")}>
          ⬅ Volver
        </button>
      </div>
    </div>
  );
}

function LibroGame({ goTo }) {
  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card libro-card">
        <h2 className="game-title">📖 Libro de actividades</h2>
        <p className="game-subtitle">Descubre el libro de John</p>

        <div className="book-container responsive-book large-book-container">
          <iframe
            src="https://heyzine.com/flip-book/ff4b52facd.html"
            title="Libro de actividades"
            className="book-iframe"
            allowFullScreen
          ></iframe>
        </div>

        <div className="drag-buttons responsive-buttons">
          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

function GaleriaGame({
  goTo,
  galeria1Img,
  galeria2Img,
  video1File,
  video2File,
  video3File,
}) {
  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card galeria-card">
        <h2 className="game-title">🖼️ Galería</h2>

        <div className="galeria-grid responsive-gallery-grid">
          <div className="galeria-item">
            <img
              src={galeria1Img}
              className="galeria-img"
              alt="John en la granja"
            />
            <p>📸 John en la granja</p>
          </div>

          <div className="galeria-item">
            <img src={galeria2Img} className="galeria-img" alt="Vaca Lola" />
            <p>🐄 Vaca Lola</p>
          </div>
        </div>

        <video className="galeria-video responsive-video" controls>
          <source src={video1File} type="video/mp4" />
        </video>

        <video className="galeria-video responsive-video" controls>
          <source src={video2File} type="video/mp4" />
        </video>

        <video className="galeria-video responsive-video" controls>
          <source src={video3File} type="video/mp4" />
        </video>

        <button className="back-btn" onClick={() => goTo("home")}>
          ⬅ Volver
        </button>
      </div>
    </div>
  );
}

function DrawGame({ goTo, playVoice }) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const isDrawingRef = useRef(false);

  const [color, setColor] = useState("#ff4fa3");
  const [brushSize, setBrushSize] = useState(6);
  const [isEraser, setIsEraser] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("dibuja.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext("2d");

    let prevImage = null;
    if (canvas.width > 0 && canvas.height > 0) {
      try {
        prevImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
      } catch {
        prevImage = null;
      }
    }

    const displayWidth = wrapper.clientWidth;
    const displayHeight =
      window.innerWidth < 768
        ? Math.round(displayWidth * 0.9)
        : Math.min(520, Math.round(displayWidth * 0.58));

    canvas.width = displayWidth;
    canvas.height = displayHeight;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (prevImage && prevImage.width > 1 && prevImage.height > 1) {
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = prevImage.width;
      tempCanvas.height = prevImage.height;
      const tempCtx = tempCanvas.getContext("2d");
      tempCtx.putImageData(prevImage, 0, 0);
      ctx.drawImage(tempCanvas, 0, 0, canvas.width, canvas.height);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      resizeCanvas();
    }, 100);

    window.addEventListener("resize", resizeCanvas);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const getPosition = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    if (e.touches && e.touches.length > 0) {
      return {
        x: ((e.touches[0].clientX - rect.left) * canvas.width) / rect.width,
        y: ((e.touches[0].clientY - rect.top) * canvas.height) / rect.height,
      };
    }

    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPosition(e);

    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getPosition(e);

    ctx.strokeStyle = isEraser ? "#ffffff" : color;
    ctx.lineWidth = brushSize;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const saveDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `dibujo-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card draw-card">
        <h2 className="game-title">🎨 Dibuja con John</h2>

        <p className="game-subtitle">
          Dibuja la vaca Lola, John o un yogurt delicioso 🥛
        </p>

        <div className="color-palette">
          {["#ff4fa3", "#6a5cff", "#00a86b", "#ff8c00", "#000000"].map((c) => (
            <button
              key={c}
              className={`color-btn ${
                color === c && !isEraser ? "active-color" : ""
              }`}
              style={{ backgroundColor: c }}
              onClick={() => {
                setColor(c);
                setIsEraser(false);
              }}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>

        <div className="tools responsive-buttons">
          <button className="back-btn" onClick={() => setIsEraser(false)}>
            ✏️ Lápiz
          </button>

          <button className="back-btn" onClick={() => setIsEraser(true)}>
            🧽 Borrador
          </button>

          <button className="back-btn" onClick={clearCanvas}>
            🗑️ Limpiar
          </button>

          <button className="back-btn" onClick={saveDrawing}>
            💾 Guardar dibujo
          </button>
        </div>

        <div
          style={{ marginBottom: "15px", textAlign: "center", width: "100%" }}
        >
          <label>
            Tamaño: {brushSize}
            <br />
            <input
              type="range"
              min="2"
              max="20"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              style={{ width: "100%", maxWidth: "320px" }}
            />
          </label>
        </div>

        <div ref={wrapperRef} style={{ width: "100%" }}>
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            style={{
              display: "block",
              width: "100%",
              maxWidth: "100%",
              border: "4px solid #f2c14e",
              borderRadius: "20px",
              background: "#fff",
              touchAction: "none",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          />
        </div>

        <div
          className="drag-buttons responsive-buttons"
          style={{ marginTop: "20px" }}
        >
          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

function CatchCowGame({
  goTo,
  vacaLolaImg,
  rewardStar,
  stars,
  playVoice,
}) {
  const GAME_WIDTH = 760;
  const GAME_HEIGHT = 430;
  const COW_SIZE = 150;

  const [position, setPosition] = useState({ x: 120, y: 120 });
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(20);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("atrapa.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const moveCow = () => {
    const maxX = GAME_WIDTH - COW_SIZE - 20;
    const maxY = GAME_HEIGHT - COW_SIZE - 20;

    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    setPosition({ x, y });
  };

  useEffect(() => {
    if (!playing) return;

    moveCow();

    const interval = setInterval(() => {
      moveCow();
    }, 750);

    return () => clearInterval(interval);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;

    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          setPlaying(false);

          if (score >= 6 && stars < 3) {
            rewardStar();
          }

          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [playing, score, stars, rewardStar]);

  const handleCatch = () => {
    if (!playing) return;

    setScore((prev) => prev + 1);
    moveCow();

    const audio = new Audio("/sounds/cow.mp3");
    audio.play().catch(() => {});
  };

  const restart = () => {
    setScore(0);
    setTime(20);
    setPlaying(true);
    moveCow();
  };

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card catch-cow-card">
        <h2 className="game-title">🎯 Atrapa la vaca Lola</h2>

        <p className="game-subtitle">
          Toca la vaca Lola todas las veces que puedas antes de que se acabe el
          tiempo
        </p>

        <div className="catch-cow-stats">
          <div className="catch-stat">
            <span className="catch-stat-label">Puntos</span>
            <span className="catch-stat-value">{score}</span>
          </div>

          <div className="catch-stat">
            <span className="catch-stat-label">Tiempo</span>
            <span className="catch-stat-value">{time}s</span>
          </div>
        </div>

        <div className="catch-cow-area">
          {playing ? (
            <img
              src={vacaLolaImg}
              alt="Vaca Lola"
              className="catch-cow-image"
              onClick={handleCatch}
              style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                width: `${COW_SIZE}px`,
                height: "auto",
              }}
            />
          ) : (
            <div className="catch-cow-finish">
              <h3>🎉 ¡Terminaste!</h3>
              <p>
                Tu puntaje fue: <b>{score}</b>
              </p>
              <p>
                {score >= 6
                  ? "¡Lo hiciste increíble!"
                  : "Muy bien, puedes intentarlo otra vez para lograr más puntos."}
              </p>
            </div>
          )}
        </div>

        <div className="drag-buttons responsive-buttons">
          <button className="back-btn" onClick={restart}>
            🔄 Reintentar
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

function MemoryGame({ goTo, rewardStar, stars, playVoice }) {
  const emojis = ["🐄", "🍓", "🥣", "🌿", "🍎", "💧"];

  const createCards = () =>
    [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((value, i) => ({
        id: i,
        value,
        flipped: false,
        matched: false,
      }));

  const [cards, setCards] = useState(createCards);
  const [selected, setSelected] = useState([]);
  const [won, setWon] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("memoria.mp3");
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = (card) => {
    if (card.flipped || card.matched || selected.length === 2) return;

    const updatedCards = cards.map((c) =>
      c.id === card.id ? { ...c, flipped: true } : c
    );

    const newSelected = [...selected, card];
    setCards(updatedCards);
    setSelected(newSelected);

    if (newSelected.length === 2) {
      const [a, b] = newSelected;

      if (a.value === b.value) {
        setTimeout(() => {
          const matchedCards = updatedCards.map((c) =>
            c.value === a.value ? { ...c, matched: true, flipped: true } : c
          );

          setCards(matchedCards);
          setSelected([]);

          const allMatched = matchedCards.every((c) => c.matched);

          if (allMatched) {
            setWon(true);
            if (stars < 3) rewardStar();
          }
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === a.id || c.id === b.id ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
        }, 900);
      }
    }
  };

  const resetGame = () => {
    setCards(createCards());
    setSelected([]);
    setWon(false);
  };

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card memory-pro-card">
        <h2 className="game-title">🧠 Encuentra las parejas</h2>

        <p className="game-subtitle">
          Toca dos cartas y encuentra las imágenes iguales
        </p>

        <div className="memory-grid-pro">
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              className={`memory-card-pro ${
                card.flipped || card.matched ? "flipped" : ""
              } ${card.matched ? "matched" : ""}`}
              onClick={() => handleClick(card)}
            >
              <div className="memory-card-inner">
                <div className="memory-card-face memory-card-front">
                  <span className="memory-front-icon">⭐</span>
                </div>

                <div className="memory-card-face memory-card-back">
                  <span className="memory-back-icon">{card.value}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {won && (
          <div className="memory-win-message">
            🎉 ¡Encontraste todas las parejas!
          </div>
        )}

        <div className="drag-buttons responsive-buttons">
          <button className="back-btn" onClick={resetGame}>
            🔄 Reiniciar
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

function CountGame({
  goTo,
  rewardStar,
  stars,
  playEffectSound,
  playVoice,
}) {
  const generateQuestion = () => {
    const correct = Math.floor(Math.random() * 8) + 1;

    let options = new Set();
    options.add(correct);

    while (options.size < 3) {
      const random = Math.floor(Math.random() * 8) + 1;
      options.add(random);
    }

    return {
      correct,
      options: Array.from(options).sort(() => Math.random() - 0.5),
    };
  };

  const [question, setQuestion] = useState(generateQuestion());
  const [result, setResult] = useState("");
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      playVoice?.("cuantas-vacas.mp3");
    }, 300);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const check = (n) => {
    if (locked) return;

    setLocked(true);

    if (n === question.correct) {
      setResult("🎉 ¡Muy bien!");
      playEffectSound?.("success");

      if (stars < 3) {
        rewardStar();
      }

      setTimeout(() => {
        playVoice?.(`numero-${question.correct}.mp3`);
      }, 500);

      setTimeout(() => {
        const newQ = generateQuestion();
        setQuestion(newQ);
        setResult("");
        setLocked(false);

        setTimeout(() => {
          playVoice?.("cuantas-vacas.mp3");
        }, 1200);
      }, 3200);
    } else {
      setResult("❌ Intenta otra vez");
      playEffectSound?.("fail");

      setTimeout(() => {
        playVoice?.("intenta-otra-vez.mp3");
      }, 500);

      setTimeout(() => {
        setResult("");
        setLocked(false);
      }, 1800);
    }
  };

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card">
        <h2 className="game-title">🔢 ¿Cuántas vacas hay?</h2>

        <div className="count-visual-pro">
          {[...Array(question.correct)].map((_, i) => (
            <span key={i} className="big-cow">
              🐄
            </span>
          ))}
        </div>

        <div className="count-options-pro">
          {question.options.map((n) => (
            <button
              key={n}
              className="count-option-btn"
              onClick={() => check(n)}
              disabled={locked}
            >
              {n}
            </button>
          ))}
        </div>

        <p className="result-text">{result}</p>

        <button className="back-btn" onClick={() => goTo("home")}>
          ⬅ Volver
        </button>
      </div>
    </div>
  );
}

function FeedCowGame({ goTo, rewardStar, stars }) {
  const items = [
    { icon: "🌿", name: "Pasto", sound: "eat.mp3", color: "#9BE27A" },
    { icon: "💧", name: "Agua", sound: "drink.mp3", color: "#8FD3FF" },
    { icon: "🍎", name: "Manzana", sound: "eat.mp3", color: "#FF9B9B" },
  ];

  const [fed, setFed] = useState([]);
  const [message, setMessage] = useState("Dale de comer a Lola 🐄");
  const [eatingItem, setEatingItem] = useState(null);
  const [isHappy, setIsHappy] = useState(false);

  const playLocalSound = (file) => {
    const audio = new Audio(`/sounds/${file}`);
    audio.volume = 0.5;
    audio.play().catch(() => {});
  };

  const feed = (item) => {
    if (fed.includes(item.name)) return;

    setEatingItem(item);
    setIsHappy(false);
    playLocalSound(item.sound);

    setTimeout(() => {
      const newFed = [...fed, item.name];
      setFed(newFed);
      setEatingItem(null);
      setIsHappy(true);
      setMessage(`🐄 ¡Lola comió ${item.name}!`);

      setTimeout(() => {
        setIsHappy(false);
      }, 700);

      if (newFed.length === items.length) {
        setTimeout(() => {
          setMessage("🎉 ¡Lola está feliz, llena y contenta!");
          if (stars < 3) rewardStar();
        }, 300);
      }
    }, 700);
  };

  const resetGame = () => {
    setFed([]);
    setMessage("Dale de comer a Lola 🐄");
    setEatingItem(null);
    setIsHappy(false);
  };

  const progress = (fed.length / items.length) * 100;

  return (
    <div className="game-screen">
      <div className="game-card responsive-card responsive-game-card feed-pro-card">
        <h2 className="game-title">🐄 Alimenta a Lola</h2>

        <p className="game-subtitle">
          Dale pasto, agua y manzana para que Lola esté feliz
        </p>

        <div className="feed-progress-wrapper">
          <div className="feed-progress-bar">
            <div
              className="feed-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="feed-progress-text">
            Progreso: {fed.length} / {items.length}
          </p>
        </div>

        <div className="feed-cow-stage">
          <div className={`cow-pro ${isHappy ? "cow-bounce" : ""}`}>
            🐄
          </div>

          {eatingItem && (
            <div
              className="food-fly"
              style={{ backgroundColor: eatingItem.color }}
            >
              <span>{eatingItem.icon}</span>
            </div>
          )}
        </div>

        <div className="feed-options-pro">
          {items.map((item) => {
            const done = fed.includes(item.name);

            return (
              <button
                key={item.name}
                className={`feed-card-btn ${done ? "feed-card-done" : ""}`}
                onClick={() => feed(item)}
                disabled={done}
              >
                <div
                  className="feed-card-icon-wrap"
                  style={{ backgroundColor: item.color }}
                >
                  <span className="feed-card-icon">{item.icon}</span>
                </div>
                <span className="feed-card-name">{item.name}</span>
                <span className="feed-card-status">
                  {done ? "✅ Listo" : "Tocar"}
                </span>
              </button>
            );
          })}
        </div>

        <p className="result-text">{message}</p>

        {fed.length === items.length && (
          <div className="feed-final-badge">
            ⭐ ¡Lola recibió toda su comida!
          </div>
        )}

        <div className="drag-buttons responsive-buttons">
          <button className="back-btn" onClick={resetGame}>
            🔄 Reiniciar
          </button>

          <button className="back-btn" onClick={() => goTo("home")}>
            ⬅ Volver
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;