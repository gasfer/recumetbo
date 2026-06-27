const BOT_RULES = {
  "¿Qué metales reciclan?": "♻️ **RECUMET**, especialistas en reciclaje, recoge metales ferrosos (hierro, acero) y no ferrosos como aluminio perfil, cobre, bronce, latón, además de ollas y residuos electrónicos. Todo el proceso es seguro y certificado.",
  "Precios actuales": "♻️ **RECUMET** paga precios justos al contado. Puedes pagar en efectivo o QR. Todas las compras se pesan en nuestra balanza certificada para garantizar exactitud. Más información al <b>69422892 Comercial</b>.",
  "Servicio de recolección": "♻️ **RECUMET** ofrece recolección de materiales en grandes volúmenes. Para coordinar tu recojo de chatarra o residuos electrónicos, llámanos al <b>69422892 Comercial</b>. Estamos para ayudarte con agilidad y seguridad.",
  "Certificaciones ambientales": "♻️ **RECUMET** cumple con certificaciones ambientales y entrega documentación de reciclaje para cada operación. Ubicados en <b>Sacaba, Cochabamba</b>, garantizamos procesos responsables y confiables."
};

const DEFAULT_RESPONSE = "♻️ **RECUMET**, especialistas en reciclaje: Gracias por tu consulta. Un especialista se pondrá en contacto contigo pronto. Para más información, llámanos al <b>69422892 Comercial</b>.";

class ChatBotService {
  /**
   * Obtiene la respuesta del bot para un mensaje dado.
   * Cumple con OCP: Si se quieren agregar nuevas reglas de respuesta,
   * se añaden al objeto BOT_RULES, sin modificar la lógica interna del método.
   */
  static getResponse(userMessage) {
    const trimmedMessage = userMessage.trim();
    if (BOT_RULES[trimmedMessage]) {
      return BOT_RULES[trimmedMessage];
    }
    
    // Búsqueda por sub-string aproximada
    const matchedKey = Object.keys(BOT_RULES).find(key => 
      trimmedMessage.toLowerCase().includes(key.toLowerCase()) || 
      key.toLowerCase().includes(trimmedMessage.toLowerCase())
    );

    return matchedKey ? BOT_RULES[matchedKey] : DEFAULT_RESPONSE;
  }
}

export default ChatBotService;
