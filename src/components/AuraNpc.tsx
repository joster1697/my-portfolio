import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { useWorkspace, EmotionType, CardId } from '../context/WorkspaceContext';

const cardRemarks: Record<CardId, { text: string; emotion: EmotionType }[]> = {
  kinari: [
    { text: 'Jorge diseñó Kinari para solucionar deudas reales con IA. ¡Contrátalo antes de que se haga millonario con esta app!', emotion: 'happy' },
    { text: '¿Sabías que Kinari usa NLP para clasificar transacciones? Pregúntame sobre el reto de sincronización en AWS.', emotion: 'proud' },
    { text: 'Como su manager, te digo que su backend en AWS ECS para Kinari aguanta miles de peticiones sin pestañear.', emotion: 'proud' },
    { text: 'Kinari tiene una UI bellísima y minimalista. ¿Quieres ver cómo la estructuró con Next.js? ¡Escríbeme en el chat!', emotion: 'happy' }
  ],
  mylnker: [
    { text: 'En MyLnker, Jorge lideró la plataforma white-label. ¡Si puede coordinar tenants complejos, coordinar tu equipo será pan comido!', emotion: 'proud' },
    { text: 'Jorge reestructuró índices y queries en MyLnker y recortó la latencia un 40%. Eso ahorra dinero en servidores.', emotion: 'proud' },
    { text: '¿Tienes curiosidad sobre la ingesta masiva de datos en MyLnker? Escribe "¿Qué hizo Jorge con bulk onboarding?" abajo.', emotion: 'happy' },
    { text: 'MyLnker es un SaaS multi-inquilino de alto nivel. Jorge diseñó toda la arquitectura de seguridad y base de datos.', emotion: 'proud' }
  ],
  'home-automation': [
    { text: 'Jorge configuró Home Assistant y Proxmox para controlar su casa. Básicamente, automatiza su vida igual que sus despliegues.', emotion: 'happy' },
    { text: 'En su red local tiene un clúster domótico autohospedado. Pregúntame cómo aplica principios de DevOps en su propia casa.', emotion: 'happy' },
    { text: 'Telemetría local, NAS, cámaras... Si mantiene seguro su hogar inteligente, tu infraestructura estará en buenas manos.', emotion: 'proud' }
  ],
  skills: [
    { text: 'El stack de Jorge es letal: AWS, React/Next, Node y Go. Es el paquete completo de desarrollo full stack.', emotion: 'proud' },
    { text: '¿Viste su perfil? Tiene un balance perfecto entre desarrollo de frontend pulido y sistemas de backend robustos.', emotion: 'happy' },
    { text: 'Pregúntame: "¿Qué tecnologías domina Jorge?" y te daré un desglose detallado de su experiencia práctica.', emotion: 'happy' }
  ],
  experience: [
    { text: 'Jorge ha sido Senior Tech Lead. Tiene experiencia real coordinando desarrolladores y definiendo estándares de código.', emotion: 'proud' },
    { text: 'Como su manager, te garantizo que Jorge sabe comunicarse con clientes y traducir metas de negocio en software real.', emotion: 'proud' },
    { text: 'Pregúntame en el chat: "¿Cómo lidera equipos Jorge?" para contarte sobre su filosofía de ingeniería.', emotion: 'happy' }
  ],
  activity: [
    { text: 'Jorge es Champion II en Rocket League. Eso requiere reflejos de milisegundos, los mismos que aplica depurando bugs.', emotion: 'happy' },
    { text: 'Entrena ciclismo indoor midiendo vatios y frecuencia cardíaca. Mide el rendimiento de su software con la misma disciplina.', emotion: 'proud' },
    { text: 'San Francisco es su próximo destino de viaje. ¡Si estás por allá, avísale para invitarte un café o una cerveza!', emotion: 'happy' }
  ],
  routes: [
    { text: 'Inicia con la Ruta Express para ver lo principal, o el Deep-Dive Técnico para juzgar su arquitectura tú mismo.', emotion: 'happy' },
    { text: 'Soy tu guía en este canvas. Selecciona una ruta o escríbeme directamente para empezar tu proceso de reclutamiento.', emotion: 'happy' }
  ]
};

export const AuraNpc: React.FC = () => {
  const { aura, updateAura, cards, cardRects, voiceEnabled, highlightCard } = useWorkspace();
  const faceRef = useRef<HTMLDivElement>(null);
  
  // Motion values for high-performance, 0-rerender calculations
  const floatX = useMotionValue(0);
  const floatY = useMotionValue(0);
  const mouthPath = useMotionValue("M 10,24 Q 20,24 30,24"); // Mouth shifted down to Y=24 baseline

  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [lookOffset, setLookOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  // Gaze, onboarding, and behavior flags
  const isLookingAround = useRef(false);
  const lastInteraction = useRef(Date.now());
  const lastMouseMoveTime = useRef(Date.now());
  const isAutonomousActionActive = useRef(false);
  const onboardingTimeouts = useRef<number[]>([]);
  const hasSpokenOnboarding = useRef(false);

  // Helper for Local TTS Speech
  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;

    // Cancel current speaking
    window.speechSynthesis.cancel();

    // Clean text of markdown
    const cleanText = text.replace(/[*#`_\-]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Find Spanish voice
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(v => v.lang.startsWith('es')) || voices[0];
    if (spanishVoice) utterance.voice = spanishVoice;
    utterance.lang = 'es-MX';
    utterance.rate = 1.05;

    // Sync mouth animation state
    utterance.onstart = () => {
      updateAura({ emotion: 'talking', speechText: text });
    };

    utterance.onend = () => {
      updateAura({ emotion: 'happy', speechText: '' });
    };

    utterance.onerror = () => {
      updateAura({ emotion: 'idle', speechText: '' });
    };

    window.speechSynthesis.speak(utterance);
  };

  const showBubbleOnly = (text: string, finalEmotion: EmotionType = 'idle') => {
    updateAura({ speechText: text, emotion: 'happy' });
    setTimeout(() => {
      updateAura({ speechText: '', emotion: finalEmotion });
    }, 6000);
  };

  // 1. Heartbeat game loop (micro-floating, speech mouth animation, and idle gaze tracking)
  useEffect(() => {
    let animationFrameId: number;

    const heartbeat = (time: number) => {
      // Idle floating
      floatX.set(Math.sin(time / 900) * 5);
      floatY.set(Math.cos(time / 700) * 6 + Math.sin(time / 250) * 2);

      // Speaking lip-sync centered at Y=24 corners
      if (aura.emotion === 'talking') {
        const curveY = 24 + Math.sin(time / 70) * 5 * (0.3 + Math.random() * 0.7);
        mouthPath.set(`M 10,24 Q 20,${curveY} 30,24`);
      }

      // Context-aware gaze tracker when mouse is idle (still for > 1.8 seconds)
      const mouseIdleTime = Date.now() - lastMouseMoveTime.current;
      if (mouseIdleTime > 1800 && !isLookingAround.current && faceRef.current) {
        const faceRect = faceRef.current.getBoundingClientRect();
        const auraPx = faceRect.left + faceRect.width / 2;
        const auraPy = faceRect.top + faceRect.height / 2;

        const highlightedCard = cards.find(c => c.isHighlighted);
        const rect = highlightedCard ? cardRects[highlightedCard.id] : null;

        let targetLookX = 0;
        let targetLookY = 0;

        if (rect) {
          // Look directly at the center of the active highlighted card
          const cardPx = rect.x + rect.width / 2;
          const cardPy = rect.y + rect.height / 2;
          const dx = cardPx - auraPx;
          const dy = cardPy - auraPy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0) {
            targetLookX = (dx / dist) * 4.0;
            targetLookY = (dy / dist) * 2.2; // Capped vertical look offset
          }
        } else {
          // Gentle glance down toward the chat input bar
          const chatPx = window.innerWidth / 2;
          const chatPy = window.innerHeight - 30;
          const dx = chatPx - auraPx;
          const dy = chatPy - auraPy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0) {
            targetLookX = (dx / dist) * 1.8;
            targetLookY = (dy / dist) * 1.4;
          }
        }

        // Smooth Lerp interpolation (0.08) to make eye movement organic
        setEyeOffset(prev => ({
          x: prev.x + (targetLookX - prev.x) * 0.08,
          y: prev.y + (targetLookY - prev.y) * 0.08
        }));
      }

      animationFrameId = requestAnimationFrame(heartbeat);
    };

    animationFrameId = requestAnimationFrame(heartbeat);
    return () => cancelAnimationFrame(animationFrameId);
  }, [aura.emotion, floatX, floatY, mouthPath, cards, cardRects]);

  // Sync static emotions to mouth shape (shifted to Y=24 baseline)
  useEffect(() => {
    if (aura.emotion !== 'talking') {
      const staticPaths: Record<Exclude<EmotionType, 'talking'>, string> = {
        idle: "M 10,24 Q 20,24 30,24",
        thinking: "M 10,24 Q 20,21 30,24",
        happy: "M 10,20 Q 20,30 30,20",
        proud: "M 8,19 Q 20,33 32,19",
      };
      mouthPath.set(staticPaths[aura.emotion as Exclude<EmotionType, 'talking'>] || staticPaths.idle);
    }
  }, [aura.emotion, mouthPath]);

  // 2. Cursor tracking for AURA's eyes
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      lastMouseMoveTime.current = Date.now();

      if (!faceRef.current || isLookingAround.current) return;

      const rect = faceRef.current.getBoundingClientRect();
      const faceCenterX = rect.left + rect.width / 2;
      const faceCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - faceCenterX;
      const dy = e.clientY - faceCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const maxOffsetX = 4.0;
      const maxOffsetY = 2.2; // Capped downwards to prevent mouth overlap

      if (distance === 0) {
        setEyeOffset({ x: 0, y: 0 });
      } else {
        const strength = Math.min(distance / 200, 1);
        const offsetX = (dx / distance) * maxOffsetX * strength;
        const offsetY = (dy / distance) * maxOffsetY * strength;
        setEyeOffset({ x: offsetX, y: offsetY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. User activity tracking & onboarding cancel triggers
  const cancelOnboarding = () => {
    onboardingTimeouts.current.forEach(clearTimeout);
    onboardingTimeouts.current = [];
  };

  useEffect(() => {
    const resetInteraction = () => {
      lastInteraction.current = Date.now();
      if (!hasSpokenOnboarding.current) {
        cancelOnboarding();
        hasSpokenOnboarding.current = true;
      }
    };

    window.addEventListener('mousemove', resetInteraction);
    window.addEventListener('click', resetInteraction);
    window.addEventListener('keydown', resetInteraction);

    return () => {
      window.removeEventListener('mousemove', resetInteraction);
      window.removeEventListener('click', resetInteraction);
      window.removeEventListener('keydown', resetInteraction);
    };
  }, []);

  // 4. Onboarding Presentation Sequence on load
  useEffect(() => {
    const t1 = window.setTimeout(() => {
      updateAura({
        position: { x: '50vw', y: '35vh' },
        emotion: 'happy',
      });
      const greeting = '¡Hola! Soy AURA, tu guía en este espacio de trabajo autónomo. Déjame presentarte las áreas clave de Jorge.';
      if (voiceEnabled) speakText(greeting);
      else showBubbleOnly(greeting, 'happy');
    }, 1500);

    const t2 = window.setTimeout(() => {
      updateAura({
        position: { x: '26vw', y: '18vh' },
        emotion: 'proud',
      });
      highlightCard('routes');
      const introRoutes = 'Aquí a la izquierda tienes los Recorridos Guiados: Express, Técnico o Producto. Selecciona uno para iniciar.';
      if (voiceEnabled) speakText(introRoutes);
      else showBubbleOnly(introRoutes, 'proud');
    }, 7500);

    const t3 = window.setTimeout(() => {
      highlightCard(null);
      updateAura({
        position: { x: '50vw', y: '70vh' },
        emotion: 'happy',
      });
      const introChat = 'O si lo prefieres, puedes hablarme o escribirme aquí abajo directamente. ¡Tengo el control completo del espacio!';
      if (voiceEnabled) speakText(introChat);
      else showBubbleOnly(introChat, 'happy');
    }, 14500);

    const t4 = window.setTimeout(() => {
      updateAura({ emotion: 'idle', speechText: '' });
      isAutonomousActionActive.current = false;
      hasSpokenOnboarding.current = true;
    }, 20500);

    onboardingTimeouts.current = [t1, t2, t3, t4];

    return () => cancelOnboarding();
  }, []);

  // Reset last interaction when AURA is communicating
  useEffect(() => {
    if (aura.emotion === 'talking' || aura.emotion === 'thinking') {
      lastInteraction.current = Date.now();
    }
  }, [aura.emotion]);

  // 5. Cooldown Behavior Dispatcher (Runs every 4 seconds)
  useEffect(() => {
    const brainTick = setInterval(() => {
      const elapsed = Date.now() - lastInteraction.current;
      const isAuraBusy = aura.emotion === 'talking' || aura.emotion === 'thinking';

      // Idle checks trigger autonomous action if user is idle for > 12s
      if (elapsed > 12000 && !isAutonomousActionActive.current && !isAuraBusy && hasSpokenOnboarding.current) {
        triggerAutonomousAction();
      }
    }, 4000);

    return () => clearInterval(brainTick);
  }, [aura.emotion, cards, cardRects, voiceEnabled]);

  const triggerAutonomousAction = () => {
    isAutonomousActionActive.current = true;

    const openCards = cards.filter(c => c.isOpen);
    const rand = Math.random();

    if (openCards.length > 0 && rand < 0.50) {
      interactWithCardAction(openCards);
    } else {
      const behaviorRand = Math.random();
      if (behaviorRand < 0.40) {
        wanderToSafeSpot();
      } else if (behaviorRand < 0.70) {
        lookAroundAction();
      } else if (behaviorRand < 0.90) {
        blinkFastAction();
      } else {
        sighAction();
      }
    }
  };

  // Action: Interact with a Card (Fly next to it, highlight it, and speak about it)
  const interactWithCardAction = (openCards: typeof cards) => {
    const selectedCard = openCards[Math.floor(Math.random() * openCards.length)];
    const rect = cardRects[selectedCard.id];
    
    let targetVw = 50;
    let targetVh = 70;

    if (rect) {
      // Fly to the left of the card if it's on the right half, or to the right of it (increased offset to 140 to prevent bubble overlaps)
      const px = rect.x > window.innerWidth / 2 ? rect.x - 140 : rect.x + rect.width + 140;
      const py = rect.y + Math.min(100, rect.height / 3);

      const safePx = Math.max(90, Math.min(window.innerWidth - 90, px));
      const safePy = Math.max(100, Math.min(window.innerHeight - 100, py));

      targetVw = (safePx / window.innerWidth) * 100;
      targetVh = (safePy / window.innerHeight) * 100;
    } else {
      const cardX = parseFloat(selectedCard.position.x);
      const cardY = parseFloat(selectedCard.position.y);
      targetVw = cardX > 50 ? cardX - 16 : cardX + 32;
      targetVh = cardY + 8;
    }

    updateAura({
      position: { x: `${targetVw.toFixed(1)}vw`, y: `${targetVh.toFixed(1)}vh` }
    });

    // Select a random recruiter remark from the pool
    const remarksArray = cardRemarks[selectedCard.id] || [{ text: '¡Échale un vistazo a este módulo!', emotion: 'happy' }];
    const remark = remarksArray[Math.floor(Math.random() * remarksArray.length)];

    setTimeout(() => {
      highlightCard(selectedCard.id);
      if (voiceEnabled) speakText(remark.text);
      else showBubbleOnly(remark.text, remark.emotion);
      updateAura({ emotion: remark.emotion });
    }, 600);

    setTimeout(() => {
      highlightCard(null);
      updateAura({ emotion: 'idle', speechText: '' });
      isAutonomousActionActive.current = false;
    }, 7200);
  };

  // Action: WANDER with collision avoidance & Corner Check Fallback
  const wanderToSafeSpot = () => {
    let targetX = 50;
    let targetY = 70;
    let attempts = 0;
    let foundSafeSpot = false;
    const safetyRadius = 140; // Increased radius for safer clearing

    while (attempts < 8 && !foundSafeSpot) {
      const vw = Math.random() * 70 + 15; // 15vw to 85vw
      const vh = Math.random() * 45 + 25; // 25vh to 70vh

      const px = (vw / 100) * window.innerWidth;
      const py = (vh / 100) * window.innerHeight;

      let overlap = false;

      Object.values(cardRects).forEach(rect => {
        const closestX = Math.max(rect.x, Math.min(px, rect.x + rect.width));
        const closestY = Math.max(rect.y, Math.min(py, rect.y + rect.height));

        const dx = px - closestX;
        const dy = py - closestY;
        const distSq = dx * dx + dy * dy;

        if (distSq < safetyRadius * safetyRadius) {
          overlap = true;
        }
      });

      if (!overlap) {
        targetX = vw;
        targetY = vh;
        foundSafeSpot = true;
      }
      attempts++;
    }

    // Corner Check Fallback if random attempts fail
    if (!foundSafeSpot) {
      const corners = [
        { x: 12, y: 18 },  // top-left
        { x: 88, y: 18 },  // top-right
        { x: 88, y: 78 },  // bottom-right
        { x: 12, y: 78 },  // bottom-left
      ];

      for (let i = 0; i < corners.length; i++) {
        const corner = corners[i];
        const px = (corner.x / 100) * window.innerWidth;
        const py = (corner.y / 100) * window.innerHeight;
        let overlap = false;

        Object.values(cardRects).forEach(rect => {
          const closestX = Math.max(rect.x, Math.min(px, rect.x + rect.width));
          const closestY = Math.max(rect.y, Math.min(py, rect.y + rect.height));
          const dx = px - closestX;
          const dy = py - closestY;
          if (dx * dx + dy * dy < 130 * 130) {
            overlap = true;
          }
        });

        if (!overlap) {
          targetX = corner.x;
          targetY = corner.y;
          foundSafeSpot = true;
          break;
        }
      }
    }

    // Ultimate fallback near bottom center above chat input
    if (!foundSafeSpot) {
      targetX = 50;
      targetY = 82;
    }

    updateAura({
      position: { x: `${targetX.toFixed(1)}vw`, y: `${targetY.toFixed(1)}vh` },
      emotion: 'happy',
    });

    setTimeout(() => {
      updateAura({ emotion: 'idle' });
      isAutonomousActionActive.current = false;
    }, 2000);
  };

  // Action: LOOK_AROUND
  const lookAroundAction = () => {
    isLookingAround.current = true;
    updateAura({ emotion: 'thinking' });

    setTimeout(() => {
      if (isLookingAround.current) setLookOffset({ x: -4, y: -1 });
    }, 450);

    setTimeout(() => {
      if (isLookingAround.current) setLookOffset({ x: 4, y: 1 });
    }, 1300);

    setTimeout(() => {
      if (isLookingAround.current) {
        setLookOffset({ x: 0, y: 0 });
        isLookingAround.current = false;
        updateAura({ emotion: 'idle' });
        isAutonomousActionActive.current = false;
      }
    }, 2100);
  };

  // Action: BLINK_FAST
  const blinkFastAction = () => {
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 80);
    setTimeout(() => setIsBlinking(true), 200);
    setTimeout(() => setIsBlinking(false), 280);

    updateAura({ emotion: 'happy' });

    setTimeout(() => {
      updateAura({ emotion: 'idle' });
      isAutonomousActionActive.current = false;
    }, 1500);
  };

  // Action: SIGH (suspira)
  const sighAction = () => {
    updateAura({ emotion: 'thinking' });
    mouthPath.set("M 12,26 Q 20,22 28,26"); // Shifted baseline sigh mouth curve

    setTimeout(() => {
      mouthPath.set("M 10,24 Q 20,24 30,24"); // Resets to Y=24 baseline
      updateAura({ emotion: 'idle' });
      isAutonomousActionActive.current = false;
    }, 1800);
  };

  // React proactively when a card gets highlighted by the user (clicks/drags)
  const lastHighlighted = useRef<CardId | null>(null);

  useEffect(() => {
    const highlightedCard = cards.find(c => c.isHighlighted);
    
    if (highlightedCard && highlightedCard.id !== lastHighlighted.current && !isAutonomousActionActive.current) {
      lastHighlighted.current = highlightedCard.id;
      isAutonomousActionActive.current = true;
      interactWithCardAction([highlightedCard]);
    } else if (!highlightedCard) {
      lastHighlighted.current = null;
    }
  }, [cards]);

  // Normal blinking cycle
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (aura.emotion === 'thinking') return;
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 120);
    }, 3800 + Math.random() * 3000);

    return () => clearInterval(blinkInterval);
  }, [aura.emotion]);

  return (
    <motion.div
      ref={faceRef}
      className={`absolute select-none pointer-events-auto flex flex-col items-center justify-center ${aura.size} z-[999]`}
      animate={{
        left: aura.position.x,
        top: aura.position.y,
      }}
      style={{
        transform: 'translate(-50%, -50%)',
      }}
      transition={{
        type: 'spring',
        stiffness: 70,
        damping: 15,
      }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{
          x: floatX,
          y: floatY,
        }}
      >
      {/* Outer Glowing Ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-emerald-500/10 to-indigo-500/20 blur-xl opacity-60 animate-pulse pointer-events-none" />

      {/* Face Backdrop - Glassmorphism circular shape */}
      <div className="relative w-full h-full rounded-full border border-slate-700/40 bg-slate-900/60 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] flex items-center justify-center p-4">

        {/* Minimal Face Drawing */}
        <svg
          viewBox="0 0 40 40"
          className="w-full h-full text-slate-200 fill-current overflow-visible"
        >
          {/* Eyes (Left and Right) - Shifted vertically to cy=12 */}
          <g>
            {/* Left Eye */}
            <motion.ellipse
              cx={13 + (isLookingAround.current ? lookOffset.x : eyeOffset.x)}
              cy={12 + (isLookingAround.current ? lookOffset.y : eyeOffset.y)}
              rx={2}
              ry={isBlinking ? 0.2 : 2}
              animate={{ ry: isBlinking ? 0.2 : 2 }}
              transition={{ duration: 0.1 }}
              className="fill-cyan-400"
            />
            {/* Right Eye */}
            <motion.ellipse
              cx={27 + (isLookingAround.current ? lookOffset.x : eyeOffset.x)}
              cy={12 + (isLookingAround.current ? lookOffset.y : eyeOffset.y)}
              rx={2}
              ry={isBlinking ? 0.2 : 2}
              animate={{ ry: isBlinking ? 0.2 : 2 }}
              transition={{ duration: 0.1 }}
              className="fill-cyan-400"
            />
          </g>

          {/* Mouth vector path - Shifted down to baseline Y=24 */}
          <motion.path
            d={mouthPath}
            fill="none"
            stroke="url(#mouth-gradient-v4)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <defs>
            <linearGradient id="mouth-gradient-v4" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
        </svg>

        {/* Dynamic Speech bubble */}
        {aura.speechText && (
          <div className="absolute top-[-75px] left-1/2 transform -translate-x-1/2 w-64 p-3 bg-slate-950/80 border border-slate-800 backdrop-blur-md rounded-xl text-center shadow-lg text-xs leading-relaxed text-slate-200 font-medium">
            <div className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 bg-slate-950 border-r border-b border-slate-800 rotate-45" />
            <p className="line-clamp-3">{aura.speechText}</p>
          </div>
        )}
      </div>
      </motion.div>
    </motion.div>
  );
};
