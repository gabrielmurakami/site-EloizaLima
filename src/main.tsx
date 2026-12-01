import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { startSmoothScroll } from './lib/smooth-scroll'

if (location.search.includes("still")) document.documentElement.classList.add("still");

createRoot(document.getElementById("root")!).render(<App />);
startSmoothScroll();
