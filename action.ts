"use server";

type ServerResult = {
  status: string;
  message: string;
};

export async function processRequest(
  serializedData: string
): Promise<ServerResult> {
  console.log("[SERVER] Request received");

  try {
    // Décodage JSON de démonstration (pas RSC)
    const payload = JSON.parse(serializedData);

    console.log("[SERVER] Decoded payload:", payload);

    // Protocole fictif : le client choisit le type d'action
    if (payload.type === "message") {
      return {
        status: "success",
        message: `Message reçu : ${payload.data}`
      };
    }

    if (payload.type === "admin-preview") {
      // Action sensible simulée : aucun privilège réel
      return {
        status: "warning",
        message: "ADMIN PREVIEW déclenché !"
      };
    }

    return {
      status: "error",
      message: "Type de requête inconnu"
    };
  } catch {
    return {
      status: "error",
      message: "Impossible de décoder les données"
    };
  }
}
