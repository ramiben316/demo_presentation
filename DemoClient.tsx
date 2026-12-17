"use client";


import { useState } from "react";
import { processRequest } from "../actions";


export default function DemoClient() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);


  async function sendRequest(type: string) {
    setLoading(true);
    setResult("");


    const payload = JSON.stringify({
      type,
      data: "Hello from client"
    });


    try {
      const response = await processRequest(payload);
      setResult(
        `${response.status.toUpperCase()}: ${response.message}`
      );
    } catch {
      setResult("Erreur lors de la communication");
    }


    setLoading(false);
  }


  return (
    <main style={{ padding: 40 }}>
      <h1>React2Shell — Educational Demo</h1>
      <button onClick={() => sendRequest("message")}
        disabled={loading}>
        Requête normale
      </button>
      <button onClick={() => sendRequest("admin-preview")}
        disabled={loading}>
        Requête manipulée
      </button>
      <p>{loading ? "Chargement..." : result}</p>
    </main>
  );
}
