import { GoogleGenAI, Type } from "@google/genai";
import { Event, Referee } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSmartAssignments = async (
  events: Event[],
  referees: Referee[]
) => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    Actúa como el Jefe de Árbitros de la Federación Bizkaina de Natación.
    Tu tarea es asignar árbitros a los siguientes eventos deportivos.
    
    Reglas de Asignación:
    1. La disciplina del árbitro debe coincidir con la disciplina del evento.
    2. Minimiza el uso de árbitros con un 'penaltyScore' alto (mayor que 0). Si tienes que usar uno, explica por qué.
    3. Trata de rotar a los árbitros (no asignar siempre al mismo si hay opciones).
    4. Un árbitro no puede estar en dos eventos el mismo día.
    5. Solo asigna árbitros con estado 'Active'.
    
    Datos de Entrada:
    Eventos: ${JSON.stringify(events.map(e => ({
      id: e.id,
      title: e.title,
      discipline: e.discipline,
      date: e.date,
      required: e.requiredReferees
    })))}
    
    Árbitros Disponibles: ${JSON.stringify(referees.map(r => ({
      id: r.id,
      name: r.name,
      disciplines: r.disciplines,
      penaltyScore: r.penaltyScore,
      status: r.status
    })))}
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      assignments: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            eventId: { type: Type.STRING },
            eventTitle: { type: Type.STRING },
            assignedReferees: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING, description: "Breve justificación de la asignación basada en las reglas." }
                },
                required: ["id", "name", "reason"]
              }
            },
            notes: { type: Type.STRING, description: "Cualquier conflicto o nota general sobre este evento." }
          },
          required: ["eventId", "eventTitle", "assignedReferees"]
        }
      }
    }
  };

  try {
    const result = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2, // Low temperature for deterministic/logical results
        systemInstruction: "Eres un sistema experto en logística deportiva. Devuelve solo JSON válido.",
      }
    });

    return JSON.parse(result.text || "{}");
  } catch (error) {
    console.error("Error generating assignments:", error);
    throw error;
  }
};