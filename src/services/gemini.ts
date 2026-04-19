export async function getUniBridgeResponse(userMessage: string, history: { role: "user" | "model", parts: string }[] = []) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: userMessage,
        history: history,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error calling backend API:", error);
    return "I'm sorry, I encountered an issue connecting to my brain. Please try again later or check the official UTeM portal.";
  }
}
