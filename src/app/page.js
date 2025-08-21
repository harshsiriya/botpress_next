"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      console.log("Sent Response:", data);
      alert("Message sent to Botpress!");
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/receive");
      const data = await res.json();
      console.log("Retrieved Data:", data);

      if (data.success) {
        setMessages(data.data); // store messages in state
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flec-col justify-center items-center">
      <div style={{ padding: "20px" }}>
      <h1 className="text-5xl">Botpress Webhook API Integration</h1>
      <br/>
      <div className="flex flec-col justify-center items-center">
        <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your message"
        className="border border-white p-4 rounded-md"
      />
      </div>
      <br /><br />
      <div  className="flex flec-col justify-center items-center">
        <button onClick={sendMessage} className="border border-white p-4 rounded-md">Send to Botpress</button>
      </div>
      <br /><br />
       <div  className="flex flec-col justify-center items-center">
      <button onClick={fetchMessages} className="border border-white p-4 rounded-md">Retrieve the Botpress Output</button>
</div>
      <br /><br />
      <div className="flex flec-col justify-center items-center">
        <p>Check console for API logs</p>
      </div>
     <div className="flex flec-col justify-center items-center">
       <p>Make sure to send input before retrieving output</p>
     </div>
    </div>
    </div>
  );
}





