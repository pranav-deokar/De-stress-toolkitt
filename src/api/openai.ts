export const getAIJournalingFeedback = async (
  journalEntry: string,
  prompt: string
): Promise<string> => {
  try {
    const res = await fetch('/api/journal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ journalEntry, prompt }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Backend error: ${text}`);
    }

    const data = await res.json();

    if (!data.aiResponse) {
      throw new Error('No AI response returned from backend');
    }

    return data.aiResponse;
  } catch (err: any) {
    console.error('AI API Error:', err);
    return 'Oops! Something went wrong. Please try again later.';
  }
};

export const getAIChatResponse = async (message: string) => {
  try {
    const response = await fetch('/api/chat', { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();
    if (!data?.response) throw new Error("No AI response returned from backend");
    return data.response;
  } catch (error) {
    console.error("AI API Error:", error);
    return "Sorry, something went wrong. Please try again!";
  }
};


export const getAIMoodCheck = async (mood: string): Promise<string> => {
  try {
    const res = await fetch("/api/moodcheck", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood }),
    });

    if (!res.ok) throw new Error("MoodCheck API failed");

    const data = await res.json();
    return data.reply || "Thanks for sharing! Keep taking care of yourself. 🌟";
  } catch (error) {
    console.error("MoodCheck API Error:", error);
    return "Oops! Something went wrong. Please try again later.";
  }
};
