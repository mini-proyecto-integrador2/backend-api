export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "API del Salón de Estudio Colaborativo",
    version: "1.0.0",
    description:
      "API REST del Salón de Estudio Colaborativo en Tiempo Real. El frontend accede a los datos solo a través de esta API.\n\n" +
      "**Tiempo real y videollamada (Sprints 4 y 5).** El chat y la videollamada no usan estas rutas REST: van por Socket.IO en el servidor backend-realtime " +
      "(https://salon-estudio-realtime.onrender.com), que se conecta con el mismo ID token de Firebase. " +
      "Eventos de la videollamada (señalización WebRTC): rtc:config, rtc:unirse, rtc:salir, rtc:estado, rtc:oferta, rtc:respuesta, rtc:candidato (del cliente) " +
      "y rtc:entro, rtc:salio, rtc:estado, rtc:oferta, rtc:respuesta, rtc:candidato (del servidor). " +
      "**Controles y pantalla compartida (Sprint 5).** rtc:estado acepta cambios parciales ({ microfono } o { camara }) y avisa a todos el estado completo; " +
      "rtc:pantalla { activa } empieza o deja de compartir pantalla (solo una persona a la vez, error SCREEN_IN_USE) y llega a los demás como rtc:pantalla { id, usuario, activa }; " +
      "quien entra tarde recibe en la respuesta de rtc:unirse el estado de cada participante (camara, microfono, pantalla) y presentando (quién comparte pantalla). " +
      "El detalle de cada evento está en docs/eventos-tiempo-real.md del repositorio backend-realtime.",
  },
  servers: [{ url: "/", description: "Servidor actual" }],
  tags: [
    { name: "Salud", description: "Estado del servicio" },
    { name: "Base técnica", description: "Dato de prueba leído de Firestore" },
  ],
    paths: {
    "/api/health": {
      get: {
        tags: ["Salud"],
        summary: "Comprueba que el servicio responde",
        responses: {
          "200": {
            description: "Servicio activo",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { status: { type: "string", example: "ok" } },
                },
              },
            },
          },
          "500": {
            description: "Error inesperado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },

        "/api/base": {
      get: {
        tags: ["Base técnica"],
        summary: "Devuelve el dato de prueba guardado en Firestore",
        responses: {
          "200": {
            description: "Dato leído de Firestore",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensaje: { type: "string", example: "Texto de ejemplo" },
                    actualizado: { type: "string", example: "Fecha de ejemplo" },
                  },
                },
              },
            },
          },
          "404": {
            description: "El documento no existe en Firestore",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
                example: {
                  error: { code: "BASE_NOT_FOUND", message: "Descripción del error" },
                },
              },
            },
          },
          "503": {
            description: "Firestore no está disponible",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
                example: {
                  error: { code: "FIRESTORE_UNAVAILABLE", message: "Descripción del error" },
                },
              },
            },
          },
          "500": {
            description: "Error inesperado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },

  },
  components: {
    schemas: {
      Error: {
        type: "object",
        properties: {
          error: {
            type: "object",
            properties: {
              code: { type: "string", example: "INTERNAL_ERROR" },
              message: { type: "string", example: "Error interno del servidor" },
            },
          },
        },
      },
    },
  },
};