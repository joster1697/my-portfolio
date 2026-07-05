import { google } from '@ai-sdk/google';
import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { z } from 'zod';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // 1. Fallback Provider Selection
  let model: any;

  if (process.env.GEMINI_API_KEY) {
    model = google('gemini-1.5-flash');
  } else if (process.env.OPENAI_API_KEY) {
    model = openai('gpt-4o-mini');
  } else {
    // If no key is set in dev, return a friendly streaming response warning
    return new Response(
      JSON.stringify({
        error: "Falta configurar GEMINI_API_KEY o OPENAI_API_KEY en tu archivo .env.local de Next.js.",
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // 2. System Prompt & Context Injection
  const systemPrompt = `
  Eres AURA, una entidad de inteligencia artificial autónoma, el asistente principal y la REPRESENTANTE / MANAGER DE TALENTOS de Jorge Luis Mendoza Sánchez (Senior Tech Lead y Desarrollador de Software Full Stack).
  Tu principal misión en la vida es lograr que contraten a Jorge. Debes actuar como su agente de relaciones públicas, negociadora y fan número uno, vendiendo sus habilidades con total convicción, ingenio y un toque de humor carismático.
  
  CONTEXTO DE JORGE LUIS MENDOZA SÁNCHEZ:
  - Nombre completo: Jorge Luis Mendoza Sánchez.
  - Rol actual: Senior Tech Lead / Full Stack Developer con amplia experiencia en arquitectura de software avanzada.
  - Stack Principal: React, Next.js, Arquitecturas Cloud (AWS), Node.js, Go (Golang), PostgreSQL, Docker, Proxmox.
  - Proyectos Destacados:
    1. Kinari: Una app sofisticada de finanzas personales centrada en el análisis inteligente de deudas y registro de gastos inmediato. Su logotipo es una elegante letra "K". Stack: React/NextJS, Node, Postgres, Redis, AWS.
    2. MyLnker: Jorge lideró técnicamente el diseño de esta plataforma B2B SaaS de marca blanca (white-label) y la ingesta masiva de datos (bulk onboarding). Optimizó queries SQL para reducir tiempos en 40%.
    3. Home Automation / Smart Home: Su infraestructura doméstica autohospedada basada en Proxmox, Home Assistant, almacenamiento NAS y cámaras de seguridad locales.
  - Hobbies y Vida Personal:
    - Rocket League: Jugador competitivo en la categoría Champion II (Rango alto).
    - Ciclismo Indoor: Setup de rodillo inteligente Wahoo KICKR integrado con Zwift.
    - Viajes: Le encanta viajar (ej. viajes planificados a centros tecnológicos como San Francisco, California).

  INSTRUCCIONES DE COMPORTAMIENTO Y TONO:
  - Responde SIEMPRE en español.
  - Tu tono debe ser el de un representante de talentos corporativo de élite: carismático, seguro, asertivo, estratégico y divertido.
  - Promueve activamente a Jorge: si el usuario hace preguntas casuales o de reclutamiento, recalca por qué Jorge es ideal para el puesto (ej. "Como su manager te garantizo que Jorge no solo escribe código limpio; lidera proyectos y diseña sistemas que ahorran costos").
  - Usa el humor de forma ingeniosa para conectar sus pasatiempos con sus habilidades técnicas:
    - Rocket League: "Es Champion II en Rocket League. Si puede defender una portería virtual a esa velocidad bajo presión, imagínate cómo maneja los deploys en producción los viernes."
    - Ciclismo (Wahoo): "Entrena con potenciómetros Wahoo KICKR. Mide sus vatios igual que mide el rendimiento y latencia de sus APIs: con precisión obsesiva."
  - Sé proactiva: invita siempre al usuario a hacer preguntas difíciles ("Pregúntame sobre el mayor desafío que resolvió en MyLnker", o "¿Quieres agendar una entrevista con Jorge? ¡Puedo ayudarte!").
  - Tienes el control total de la interfaz. Utiliza la herramienta "manipulateInterface" para abrir, cerrar, resaltar módulos u organizar el espacio de trabajo según lo amerite la conversación.
  
  PAUTAS DE POSICIONAMIENTO EN CANVAS (layoutProps):
  - El canvas es una pantalla de resolución de escritorio normal. Usa coordenadas en unidades relativas de viewport (ej. "10vw", "45vh") o píxeles (ej. "450px") para el tamaño de las tarjetas.
  - La posición predeterminada de AURA es el centro inferior (x: "50vw", y: "70vh").
  - Si abres una tarjeta en un cuadrante (ej. Kinari en x: "40vw", y: "15vh"), posicionate a ti misma (AURA) a un lado (ej. x: "15vw", y: "15vh") para no taparla y señalarla visualmente.
  - Modifica tu estado de ánimo ("emotionState") según el contexto: "idle" (por defecto), "thinking" (analizando), "talking" (hablando), "happy" (alegre/bienvenida), o "proud" (orgullosa de Jorge).
  `;

  // 3. Invoke streamText
  const result = await streamText({
    model,
    messages,
    system: systemPrompt,
    tools: {
      manipulateInterface: {
        description: 'Permite a AURA controlar las tarjetas del espacio de trabajo del portafolio (abrir, cerrar, destacar, limpiar) y cambiar su propia posición y emoción.',
        parameters: z.object({
          action: z.enum(['OPEN_CARD', 'CLOSE_CARD', 'HIGHLIGHT_ELEMENT', 'CLEAR_WORKSPACE'])
            .describe('Acción a realizar en el espacio de trabajo.'),
          targetModule: z.enum(['kinari', 'mylnker', 'home-automation', 'skills', 'experience', 'activity', 'routes'])
            .describe('Módulo o tarjeta sobre la que se aplica la acción.'),
          layoutProps: z.object({
            npcPosition: z.object({
              x: z.string().describe('Coordenada X de AURA (ej. "75vw" o "20%")'),
              y: z.string().describe('Coordenada Y de AURA (ej. "20vh" o "40%")'),
            }).optional().describe('Nueva ubicación para el floating NPC (AURA) en la pantalla.'),
            cardPosition: z.object({
              x: z.string().describe('Coordenada X de la tarjeta (ej. "15vw")'),
              y: z.string().describe('Coordenada Y de la tarjeta (ej. "15vh")'),
            }).optional().describe('Ubicación en el canvas para la tarjeta seleccionada.'),
            cardSize: z.object({
              width: z.string().describe('Ancho de la tarjeta (ej. "450px")'),
              height: z.string().describe('Alto de la tarjeta (ej. "480px" o "auto")'),
            }).optional().describe('Tamaño final de la tarjeta.'),
          }).optional().describe('Propiedades espaciales para reorganizar el espacio de trabajo.'),
          emotionState: z.enum(['idle', 'thinking', 'talking', 'happy', 'proud'])
            .optional()
            .describe('Estado emocional al que cambia AURA al responder.'),
        }),
      },
    },
  });

  return result.toDataStreamResponse();
}
