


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
        //converting the javascript object into a json string
      });
const data = await response.json();
setAnswer(data.response);
    } catch (error) {
      setAnswer("Something went wrong!");
    }
setLoading(false);
  }

  // this function basically sends your message to the fastapi backend. first, it checks if the message is empty, then shows a loading state and clears the previous answer. after that, it sends a post request to the /chat endpoint, waits for the response, and displays the ai agent's answer. if something goes wrong, it shows an error message, and finally stops the loading state.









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
      {/* when i will click the button, sendMessage runs.  while the AI is thinking, the button shows thinking and stays disabled. once the ai gives an answer, {answer && (...)} makes the answer section appear on the screen */}
    </div>
  );
}










export default App;
