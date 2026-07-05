import React, { createContext, useContext, useState } from 'react';

export type CardId = 'kinari' | 'mylnker' | 'home-automation' | 'skills' | 'experience' | 'activity' | 'routes';
export type EmotionType = 'idle' | 'thinking' | 'talking' | 'happy' | 'proud';

export interface CardState {
  id: CardId;
  title: string;
  isOpen: boolean;
  position: { x: string; y: string };
  size: { width: string; height: string };
  isHighlighted: boolean;
  zIndex: number;
}

export interface AuraState {
  position: { x: string; y: string };
  size: string; // e.g. "w-28 h-28" or "w-36 h-36"
  emotion: EmotionType;
  speechText: string;
}

interface WorkspaceContextType {
  cards: CardState[];
  aura: AuraState;
  voiceEnabled: boolean;
  activeRoute: string | null;
  cardRects: Record<string, { x: number; y: number; width: number; height: number }>;
  pendingQuestion: string | null;
  openCard: (id: CardId, x?: string, y?: string) => void;
  closeCard: (id: CardId) => void;
  highlightCard: (id: CardId | null) => void;
  clearWorkspace: () => void;
  updateAura: (props: Partial<AuraState>) => void;
  setVoiceEnabled: (enabled: boolean) => void;
  runGuidedRoute: (routeId: 'express' | 'deep-dive' | 'roadmap') => void;
  updateCardRect: (id: CardId, rect: { x: number; y: number; width: number; height: number } | null) => void;
  askAura: (question: string) => void;
  clearPendingQuestion: () => void;
}

const initialCards: CardState[] = [
  { id: 'routes', title: 'Guided Journeys', isOpen: true, position: { x: '5vw', y: '15vh' }, size: { width: '380px', height: 'auto' }, isHighlighted: false, zIndex: 1 },
  { id: 'skills', title: 'Technical Skills Map', isOpen: false, position: { x: '45vw', y: '10vh' }, size: { width: '450px', height: '420px' }, isHighlighted: false, zIndex: 1 },
  { id: 'experience', title: 'Career Experience', isOpen: false, position: { x: '10vw', y: '45vh' }, size: { width: '500px', height: '450px' }, isHighlighted: false, zIndex: 1 },
  { id: 'activity', title: 'Recent Live Activity Feed', isOpen: false, position: { x: '60vw', y: '50vh' }, size: { width: '350px', height: '380px' }, isHighlighted: false, zIndex: 1 },
  { id: 'kinari', title: 'Kinari - AI Personal Finance', isOpen: false, position: { x: '35vw', y: '20vh' }, size: { width: '450px', height: '480px' }, isHighlighted: false, zIndex: 1 },
  { id: 'mylnker', title: 'MyLnker - B2B Architecture', isOpen: false, position: { x: '40vw', y: '25vh' }, size: { width: '450px', height: '440px' }, isHighlighted: false, zIndex: 1 },
  { id: 'home-automation', title: 'Smart Home Telemetry', isOpen: false, position: { x: '50vw', y: '30vh' }, size: { width: '400px', height: '420px' }, isHighlighted: false, zIndex: 1 },
];

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cards, setCards] = useState<CardState[]>(initialCards);
  const [aura, setAura] = useState<AuraState>({
    position: { x: '50vw', y: '70vh' },
    size: 'w-28 h-28',
    emotion: 'idle',
    speechText: '',
  });
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [activeRoute, setActiveRoute] = useState<string | null>(null);
  const [cardRects, setCardRects] = useState<Record<string, { x: number; y: number; width: number; height: number }>>({});
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  const askAura = (question: string) => {
    setPendingQuestion(question);
  };

  const clearPendingQuestion = () => {
    setPendingQuestion(null);
  };

  const getHighestZIndex = () => {
    return Math.max(...cards.map(c => c.zIndex), 0) + 1;
  };

  const openCard = (id: CardId, x?: string, y?: string) => {
    setCards(prev =>
      prev.map(card => {
        if (card.id === id) {
          return {
            ...card,
            isOpen: true,
            zIndex: getHighestZIndex(),
            position: {
              x: x !== undefined ? x : card.position.x,
              y: y !== undefined ? y : card.position.y,
            },
          };
        }
        return card;
      })
    );
  };

  const closeCard = (id: CardId) => {
    setCards(prev =>
      prev.map(card => (card.id === id ? { ...card, isOpen: false } : card))
    );
    updateCardRect(id, null);
  };

  const highlightCard = (id: CardId | null) => {
    setCards(prev =>
      prev.map(card => ({
        ...card,
        isHighlighted: id === null ? false : card.id === id,
        zIndex: card.id === id ? getHighestZIndex() : card.zIndex,
      }))
    );
  };

  const clearWorkspace = () => {
    setCards(prev =>
      prev.map(card =>
        card.id === 'routes'
          ? { ...card, isOpen: true }
          : { ...card, isOpen: false, isHighlighted: false }
      )
    );
    setActiveRoute(null);
    setCardRects(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(k => {
        if (k !== 'routes') {
          delete next[k];
        }
      });
      return next;
    });
  };

  const updateCardRect = (id: CardId, rect: { x: number; y: number; width: number; height: number } | null) => {
    setCardRects(prev => {
      if (rect === null) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: rect };
    });
  };

  const updateAura = (props: Partial<AuraState>) => {
    setAura(prev => ({ ...prev, ...props }));
  };

  const runGuidedRoute = (routeId: 'express' | 'deep-dive' | 'roadmap') => {
    clearWorkspace();
    setActiveRoute(routeId);

    if (routeId === 'express') {
      updateAura({
        position: { x: '75vw', y: '20vh' },
        emotion: 'happy',
        speechText: '¡Excelente elección! La Ruta Express cargará un resumen de mi experiencia y mis habilidades técnicas principales en tu espacio.',
      });
      setTimeout(() => {
        openCard('experience', '10vw', '15vh');
        openCard('skills', '42vw', '15vh');
      }, 500);
    } else if (routeId === 'deep-dive') {
      updateAura({
        position: { x: '10vw', y: '65vh' },
        emotion: 'proud',
        speechText: 'Iniciando el Deep-Dive Técnico. Aquí tienes el mapa de habilidades junto con los detalles de Kinari (AI finanzas) y MyLnker (arquitectura B2B).',
      });
      setTimeout(() => {
        openCard('skills', '5vw', '10vh');
        openCard('kinari', '40vw', '10vh');
        openCard('mylnker', '50vw', '45vh');
      }, 500);
    } else if (routeId === 'roadmap') {
      updateAura({
        position: { x: '50vw', y: '10vh' },
        emotion: 'happy',
        speechText: 'Abriendo la Ruta de Producto y Negocios. Nos enfocaremos en mi experiencia laboral, mis proyectos emblemáticos y mi feed de actividad diaria.',
      });
      setTimeout(() => {
        openCard('experience', '5vw', '35vh');
        openCard('kinari', '42vw', '35vh');
        openCard('activity', '65vw', '15vh');
      }, 500);
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{
        cards,
        aura,
        voiceEnabled,
        activeRoute,
        cardRects,
        pendingQuestion,
        openCard,
        closeCard,
        highlightCard,
        clearWorkspace,
        updateAura,
        setVoiceEnabled,
        runGuidedRoute,
        updateCardRect,
        askAura,
        clearPendingQuestion,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};
