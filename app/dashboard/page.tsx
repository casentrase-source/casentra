"use client";

import { useState } from "react";
import { Document, Page } from "react-pdf";
export default function Dashboard() {
const [message, setMessage] = useState("");

const [messages, setMessages] = useState([
{
role: "assistant",
content: "Hej! Hur kan jag hjälpa dig idag?",
},
]);
const [loading, setLoading] = useState(false);
const [file, setFile] = useState(null as any);
async function askAI() {
if (!message) return;

const userMessage = {
role: "user",
content: message,
};

const updatedMessages = [...messages, userMessage];

setMessages(updatedMessages);
setMessage("");

const res = await fetch("/api/chat", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
message,
}),
});

const data = await res.json();

setMessages([
...updatedMessages,
{
role: "assistant",
content: data.answer,
},
]);
setMessage("");
}


return (
<main className="min-h-screen bg-black text-white flex">

<div className="w-1/2 h-screen border-r border-zinc-800 p-4 overflow-y-scroll">
<h2 className="text-2xl font-bold mb-4">
Dokument
</h2>

<div className="bg-white h-full rounded-xl p-6 overflow-y-scroll text-black">
<input
type="file"
className="mb-6 text-black"
onChange={(e) => setFile(e.target.files![0])}
/>
{file && (
<p className="mb-6 text-black">
Vald fil: {file.name}
</p>
)}
<h1 className="text-2xl font-bold mb-6">
Förundersökning
</h1>

<p className="mb-4">
2024-03-14 inkom anmälan om grovt rån...
</p>

<p className="mb-4">
Vittne uppger att två gärningsmän lämnat platsen...
</p>

<p className="mb-4">
Teknisk bevisning säkrades på platsen.
</p>

<p className="mb-4">
AI-analys kommer senare kunna markera viktiga delar.
</p>
</div>
</div>

<div className="w-1/2 h-screen p-6 overflow-y-scroll">

<h1 className="text-5xl font-bold mb-6">
Casentra AI
</h1>

<textarea
placeholder="Skriv till AI..."
className="w-full h-40 p-4 rounded-xl bg-zinc-900"
value={message}
onChange={(e) => setMessage(e.target.value)}
/>

<button
onClick={askAI}
className="mt-4 bg-white text-black px-6 py-3 rounded-xl font-bold"
>
{loading ? "Tänker..." : "Fråga AI"}
</button>

<div className="mt-10 bg-zinc-900 p-6 rounded-xl">
<h2 className="text-2xl font-bold mb-4">
AI Svar
</h2>

<div className="space-y-4">
{messages.map((msg, index) => (
<div
key={index}
className={`p-4 rounded-xl ${
msg.role === "user"
? "bg-white text-black"
: "bg-zinc-800 text-white"
}`}
>
<p className="font-bold mb-2">
{msg.role === "user" ? "Du" : "AI"}
</p>

<p
className={
msg.role === "user"
? "text-black"
: "text-zinc-300"
}
>
{msg.content}
</p>
</div>
))}
</div>

</div>

</div>

</main>
);
}