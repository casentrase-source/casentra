export default function Home() {
return (
<main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
<h1 className="text-5xl font-bold mb-6">
Casentra AI
</h1>

<p className="text-zinc-400 text-xl">
AI för förundersökningar och dokumentanalys
</p>

<a
href="/dashboard"
className="mt-10 bg-white text-black px-6 py-3 rounded-xl inline-block"
>
Logga in
</a>
</main>
);
}