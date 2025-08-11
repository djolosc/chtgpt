import { useEffect, useState } from 'react';
import './App.css';
import './normal.css'

function App() {
  const [input, setInput] = useState("");
  const [chatLog, setChatLog] = useState([]);

  const handleSubmit = async(event) => {
    event.preventDefault();
    const chat = [...chatLog, { role: 'user', content: input }];
    setChatLog(chat);
    setInput("");
    const response = await fetchChatResponse(chat);
    setChatLog(prevChatLog => [...prevChatLog, response]);
  }


    const fetchChatResponse = async (chat) => {
      try {
        const response = await fetch("http://localhost:3080/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ message: chat })
        });
        const data = await response.json();
        return data;
       

      } catch (error) {
        console.error('Error fetching chat response:', error);
      }
    };


  return (
    <div className="App">
      <aside className="sidemenu">
        <div className="sidemenu-button">
          <span>+</span>
          New Chat
        </div>
      </aside>
      <section className="chatbox">
        <div className='chat-log'>
          {chatLog.map((message, index) => (
            <ChatMessage key={index} message={message} />
          ))}
        </div>
    <div className="chat-input-holder">
      <form onSubmit={handleSubmit}>
      <input
       className='chat-input-textarea' 
       rows="1" 
       value={input}
       onChange={(e) => setInput(e.target.value)}
       ></input>
       </form>
    </div>
      </section>
   
    </div>
  );
}

const ChatMessage = ({ message }) => {
  return <div className={`chat-message ${message.role === 'assistant' && "chatgpt"}`}>
            <div className='chat-message-center'>
              <div className={`avatar ${message.role === 'assistant' && "chatgpt"}`}></div>
              <div className='message'>{message.content}</div>
            </div>  
           </div> 
}

export default App;
