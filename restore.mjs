import fs from 'fs';

const logFile = 'C:/Users/NIKHIL/.gemini/antigravity/brain/a6bfc5e2-50e0-4e2e-b142-f3c87063599c/.system_generated/logs/transcript_full.jsonl';
const lines = fs.readFileSync(logFile, 'utf-8').split('\n').filter(Boolean);

let appTsx = '';
let foundPart1 = false;
let foundPart2 = false;

for (let i = 0; i < lines.length; i++) {
  const step = JSON.parse(lines[i]);
  if (step.content) {
    if (step.content.includes('Showing lines 1 to 800') && step.content.includes('App.tsx')) {
      const parts = step.content.split('<line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.\n');
      if (parts.length > 1) {
        let text = parts[1].split('\nThe above content does NOT show')[0];
        text = text.split('\n').map(l => {
          const idx = l.indexOf(': ');
          if (idx !== -1 && /^(\d+)$/.test(l.slice(0, idx))) return l.slice(idx + 2);
          return l;
        }).join('\n');
        appTsx += text + '\n';
        foundPart1 = true;
      }
    } else if (step.content.includes('Showing lines 801 to 1460') && step.content.includes('App.tsx')) {
      const parts = step.content.split('<line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.\n');
      if (parts.length > 1) {
        let text = parts[1].split('\nNOTE: The output was truncated')[0];
        text = text.split('\n').map(l => {
          const idx = l.indexOf(': ');
          if (idx !== -1 && /^(\d+)$/.test(l.slice(0, idx))) return l.slice(idx + 2);
          return l;
        }).join('\n');
        appTsx += text + '\n';
        foundPart2 = true;
      }
    }
  }
}

// Append the missing lines 1423 to 1460 manually since they were truncated
appTsx += `  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  APP MAIN
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <SmoothScroll enabled={loaded} />
      <ScrollBar />
      <AmbientBg />
      <Nav loaded={loaded} />
      <main>
        <Hero loaded={loaded} />
        <Stats />
        <Services />
        <Work />
        <Brands />
        <About />
        <Process />
        <MarqueeDivider />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
`;

if (foundPart1 && foundPart2) {
  fs.writeFileSync('src/app/App.tsx', appTsx);
  console.log("Restored App.tsx successfully. Length:", appTsx.length);
} else {
  console.log("Failed to restore App.tsx", { foundPart1, foundPart2 });
}
