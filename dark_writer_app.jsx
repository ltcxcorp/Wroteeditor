import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Save, FileText, Book, Moon } from "lucide-react";

/**
 * DarkWriterApp
 * Editor de textos dark inspirado em IDEs de programação
 * - Fonte monoespaçada
 * - Linhas numeradas
 * - Escrita longa (textos, cartas, livros, diários)
 */
export default function DarkWriterApp() {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const lines = text.split("\n").length || 1;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
  }, [text]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-6xl bg-zinc-900 border-zinc-800 shadow-2xl rounded-2xl">
        <CardContent className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-zinc-400" />
              <h1 className="text-xl font-semibold tracking-wide">Dark Writer</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" className="bg-zinc-800 hover:bg-zinc-700">
                <FileText className="w-4 h-4 mr-2" /> Texto
              </Button>
              <Button variant="secondary" className="bg-zinc-800 hover:bg-zinc-700">
                <Book className="w-4 h-4 mr-2" /> Livro
              </Button>
              <Button className="bg-indigo-600 hover:bg-indigo-500">
                <Save className="w-4 h-4 mr-2" /> Salvar
              </Button>
            </div>
          </div>

          {/* Editor */}
          <div className="relative flex font-mono text-sm">
            {/* Line Numbers */}
            <div className="select-none text-right pr-4 text-zinc-500 border-r border-zinc-800">
              {Array.from({ length: lines }).map((_, i) => (
                <div key={i} className="leading-6">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Text Area */}
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Escreva como se estivesse programando sua própria história…"
              className="w-full bg-transparent resize-none outline-none pl-4 leading-6 text-zinc-100 placeholder-zinc-600"
              spellCheck={false}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/* ==============================
   PWA SUPPORT FILES (GUIDE)
   ==============================

1) public/manifest.json
-----------------------
{
  "name": "Dark Writer",
  "short_name": "DarkWriter",
  "description": "Editor dark estilo IDE para textos, livros e diários",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#09090b",
  "theme_color": "#09090b",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}

2) public/service-worker.js
---------------------------
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("dark-writer-cache").then((cache) => {
      return cache.addAll(["/"]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

3) app/layout.tsx (Next.js)
--------------------------
export const metadata = {
  title: "Dark Writer",
  description: "Editor dark estilo programação",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#09090b" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}

4) Registrar Service Worker (client)
-----------------------------------
useEffect(() => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/service-worker.js");
  }
}, []);

*/
