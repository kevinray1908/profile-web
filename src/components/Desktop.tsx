"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faVolumeHigh,
  faVolumeXmark,
  faMusic,
} from "@fortawesome/free-solid-svg-icons";
import Wave from "react-wavify";
import useSound from "use-sound";
import { Howl } from "howler";
import Window, { type WindowId } from "./Window";
import HomeContent from "./HomeContent";
import AboutContent from "./contents/AboutContent";
import WorkContent from "./contents/WorkContent";
import FaqContent from "./contents/FaqContent";
import LinksContent from "./contents/LinksContent";
import ContactContent from "./contents/ContactContent";

const windowConfigs: Record<
  WindowId,
  { title: string; content: React.ReactNode; width?: string; height?: string }
> = {
  profile: { title: "Home", content: null, width: "720px", height: "500px" },
  about: { title: "About Me", content: <AboutContent />, width: "720px", height: "600px" },
  work: { title: "Work", content: <WorkContent />, width: "740px", height: "700px" },
  faq: { title: "FAQ", content: <FaqContent />, width: "480px", height: "420px" },
  links: { title: "Links", content: <LinksContent />, width: "460px", height: "200px" },
  contact: { title: "Contact", content: <ContactContent />, width: "460px", height: "380px" },
};

interface ManagedWindow {
  id: WindowId;
  x: number;
  y: number;
  zIndex: number;
}

export default function Desktop() {
  const [windows, setWindows] = useState<ManagedWindow[]>([]);
  const [maxZ, setMaxZ] = useState(100);
  const [isMobile, setIsMobile] = useState(false);
  const [muted, setMuted] = useState(false);
  const [bgmOn, setBgmOn] = useState(false);
  const bgmRef = useRef<Howl | null>(null);
  const [playClick] = useSound("/sounds/click.wav", { volume: muted ? 0 : 0.5 });

  useEffect(() => {
    bgmRef.current = new Howl({
      src: ["/sounds/bgm.mp3"],
      loop: true,
      volume: 0.35,
    });

    return () => {
      bgmRef.current?.unload();
      bgmRef.current = null;
    };
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const toggleBgm = () => {
    const bgm = bgmRef.current;
    if (!bgm) return;

    if (bgmOn) {
      bgm.pause();
    } else {
      bgm.play();
    }
    setBgmOn(!bgmOn);
  };

  const openWindow = (id: WindowId) => {
    playClick();
    if (windows.find((w) => w.id === id)) {
      focusWindow(id);
      return;
    }
    const newZ = maxZ + 1;
    setMaxZ(newZ);
    const slot = windows.length % 5;
    const offsetX = slot * 24;
    const offsetY = slot * 24;
    setWindows((prev) => [
      ...prev,
      { id, x: offsetX, y: offsetY, zIndex: newZ },
    ]);
  };

  const focusWindow = (id: WindowId) => {
    const newZ = maxZ + 1;
    setMaxZ(newZ);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: newZ } : w))
    );
  };

  const closeWindow = (id: WindowId) => {
    playClick();
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const onDragEnd = (event: DragEndEvent) => {
    const id = event.active.id as WindowId;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              x: w.x + event.delta.x,
              y: w.y + event.delta.y,
            }
          : w
      )
    );
  };

  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="relative min-h-screen overflow-hidden bg-white">
        <div className="absolute inset-x-0 bottom-0 h-[40%]">
          <Wave
            fill="#bae6fd"
            paused={false}
            options={{ height: 40, amplitude: 40, speed: 0.15, points: 3 }}
            className="absolute bottom-0 h-full w-full"
          />
        </div>

        <button
          onClick={() => setMuted((m) => !m)}
          className="fixed right-4 top-4 z-[999] flex h-10 w-10 items-center justify-center rounded-full border border-chrome/10 bg-surface/80 text-chrome shadow-sm transition-colors hover:text-accent"
          aria-label={muted ? "Unmute sound" : "Mute sound"}
        >
          <FontAwesomeIcon icon={muted ? faVolumeXmark : faVolumeHigh} />
        </button>
        <button
          onClick={toggleBgm}
          className={`fixed right-16 top-4 z-[999] flex h-10 w-10 items-center justify-center rounded-full border transition-colors shadow-sm ${
            bgmOn
              ? "border-accent/40 bg-accent/10 text-accent"
              : "border-chrome/10 bg-surface/80 text-chrome hover:text-accent"
          }`}
          aria-label={bgmOn ? "Pause background music" : "Play background music"}
        >
          <FontAwesomeIcon icon={faMusic} className={bgmOn ? "" : "opacity-60"} />
        </button>

        <AnimatePresence>
          <Window
            id="profile"
            title="Home"
            zIndex={50}
            isMobile={isMobile}
            baseX={0}
            baseY={0}
            width={windowConfigs.profile.width}
            height={windowConfigs.profile.height}
            isDraggable={false}
            isClosable={false}
            centered
            onFocus={() => {}}
            onClose={() => {}}
          >
            <HomeContent onOpen={openWindow} />
          </Window>

          {windows.map((win) => (
            <Window
              key={win.id}
              id={win.id}
              title={windowConfigs[win.id].title}
              zIndex={win.zIndex}
              isMobile={isMobile}
              baseX={win.x}
              baseY={win.y}
              width={windowConfigs[win.id].width}
              height={windowConfigs[win.id].height}
              isDraggable
              flexFlow={win.id === "about"}
              onFocus={() => focusWindow(win.id)}
              onClose={() => closeWindow(win.id)}
            >
              {windowConfigs[win.id].content}
            </Window>
          ))}
        </AnimatePresence>
      </div>
    </DndContext>
  );
}