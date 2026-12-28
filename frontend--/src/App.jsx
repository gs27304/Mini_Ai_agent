


import { useState } from "react";
import "./App.css";


function App() {



const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);



  async function sendMessage() {
    if (!message.trim()) return;
setLoading(true);
    setAnswer("");
try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: message
        })
      });
const data = await response.json();
setAnswer(data.response);
    } catch (error) {
      setAnswer("Something went wrong!");
    }
setLoading(false);
  }









  return (
    <div className="container">
      <h1>Mini AI Agent</h1>
<p>Gemini + Web Search</p>
<textarea
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
<button onClick={sendMessage} disabled={loading}>
        {loading ? "Thinking..." : "Send"}
      </button>
{answer && (
        <div className="answer">
          <h3>AI Agent</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}










export default App;
