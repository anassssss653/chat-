import Button from '@mui/material/Button';
import Message from './message';
import './App.css';
import { useEffect, useState } from 'react';
import { FormControl, Input, InputLabel } from '@mui/material';
import { onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { collection, addDoc } from "firebase/firestore";
import { db } from './firebase';

function App() {
  const [userName, setUserName] = useState("");
  useEffect(() => {
    setUserName(prompt("Enter your name"))
  }, []);
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "users"),
      orderBy("timestamp", "desc"))
    onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()))
    })
  }, [])
  const handlesend = async (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    try {
      await addDoc(collection(db, "users"), {
        user: userName,
        message: userInput,
        timestamp: serverTimestamp()
      });
      setUserInput("");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };
  return (
    <div className="App">
      <div className="App-header">
        <h1 className="welcome-text">💬 Welcome {userName}</h1>
        <form className="chat-form" onSubmit={handlesend}>
          <FormControl className="form-control">
            <InputLabel>Enter Message</InputLabel>
            <Input
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type your message..."
            />
          </FormControl>
          <Button
            type="submit"
            onClick={handlesend}
            variant="contained"
            className="send-button"
            disabled={!userInput}
          >
            Send ✈️
          </Button>
        </form>
      </div>
      <div className="messages-container">
        {
          messages.slice().reverse().map((message, index) =>
            <Message
              key={index}
              name={userName}
              msg={message}
            />
          )
        }
      </div>
    </div>
  );
}

export default App;

