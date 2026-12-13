import { lazy, Suspense, useEffect, useState } from "react";
import { detectMode, type Mode } from "./hooks/useMode";
import { useReveal } from "./hooks/useReveal";
import { initScroll } from "./lib/scroll";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Header } from "./components/Header";
import { About, Contact, Footer, Hero, Projects, Skills } from "./components/Sections";

// The 3D scene (three.js) is a separate chunk: simple-view visitors never download it.
const Scene = lazy(() => import("./three/Scene"));

function StaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0"
      style={{
        background:
          "radial-gradient(60% 50% at 80% 10%, rgb(255 176 32 / 0.12), transparent 70%), radial-gradient(50% 40% at 10% 90%, rgb(255 122 26 / 0.1), transparent 70%), #07080b",
      }}
    />
  );
}

export default function App() {
  const [mode, setMode] = useState<Mode>(() => detectMode());

  useEffect(() => initScroll({ smooth: mode === "3d" }), [mode]);
  useReveal(true);

  return (
    <>
      {mode === "3d" ? (
        <ErrorBoundary onError={() => setMode("static")}>
          <Suspense fallback={<StaticBackdrop />}>
            <Scene />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <StaticBackdrop />
      )}
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects mode={mode} />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer mode={mode} onToggle={() => setMode((m) => (m === "3d" ? "static" : "3d"))} />
      </div>
    </>
  );
}
