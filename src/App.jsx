import { useState, useEffect, useCallback } from 'react';


const SlideLayout = ({ title, children }) => (
  <div className="w-full h-full p-12 flex flex-col items-center justify-center text-left text-white">
    <div className="w-full max-w-6xl">
      {title && <h1 className="text-4xl font-bold mb-8 text-cyan-300">{title}</h1>}
      <div className="text-2xl leading-relaxed space-y-6">{children}</div>
    </div>
  </div>
);

// thanks AI 
const HighlightedCode = ({ code }) => {
  const tokens = code.split(/(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:const|let|var|function|return|if|else|for|while|import|from|export|default|true|false|null|undefined|class|extends|new|this|typeof|void|debugger|await|async|try|catch|finally|switch|case|break|continue)\b|\b(?:useState|useEffect|useCallback|useMemo|memo|useEffectEvent)\b|\b[0-9]+\b)/gm);

  return (
    <span className="font-mono text-gray-100">
      {tokens.map((token, i) => {
        if (token.startsWith('//') || token.startsWith('/*')) return <span key={i} className="text-gray-500 italic">{token}</span>;
        if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) return <span key={i} className="text-emerald-400">{token}</span>;
        if (/^[0-9]+$/.test(token)) return <span key={i} className="text-orange-400">{token}</span>;
        if (/^(const|let|var|function|return|if|else|for|while|import|from|export|default|true|false|null|undefined|class|extends|new|this|typeof|void|debugger|await|async|try|catch|finally|switch|case|break|continue)$/.test(token)) return <span key={i} className="text-fuchsia-400 font-bold">{token}</span>;
        if (/^(useState|useEffect|useCallback|useMemo|memo|useEffectEvent)$/.test(token)) return <span key={i} className="text-cyan-300 font-bold">{token}</span>;
        return <span key={i}>{token}</span>;
      })}
    </span>
  );
};

const Code = ({ children, className = '' }) => (
  <pre
    className={`bg-gray-900 border border-gray-700 p-6 rounded-xl text-xl font-mono overflow-x-auto shadow-inner ${className}`}
  >
    <HighlightedCode code={children.trim()} />
  </pre>
);


const Slide1 = () => (
  <SlideLayout>
    <h2 className="text-6xl font-bold text-white mb-6">
      Understanding Referential Equality
    </h2>
    <p className="text-4xl text-fuchsia-300">
      Why <code>{`{} !== {}`}</code> Will Make You a Better React Developer.
    </p>
    <p className="text-xl mt-12 text-gray-400">
      Use the Left/Right Arrow Keys to Navigate
    </p>

    {/* QR Code: Top Right, Hover Scale */}
    <div className="absolute top-12 right-12 flex flex-col items-center bg-gray-800/50 p-4 rounded-xl border border-gray-700 transition-transform duration-300 hover:scale-150 origin-top-right z-50 cursor-pointer">
       <img 
          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://github.com/Nevnet99/referential-equality-slides/blob/main/src/App.jsx&color=22d3ee&bgcolor=111827" 
          alt="QR Code to Source Code"
          className="rounded-lg shadow-lg mb-2 w-32 h-32"
        />
        <p className="text-gray-400 font-mono text-xs">Source Code</p>
    </div>
  </SlideLayout>
);


const Slide2_Problem1 = () => (
  <SlideLayout title="Problem #1: Unnecessary Renders (React.memo)">
    <p>
      <code>React.memo</code> is great, but it's defeated by <strong>unstable references</strong> being passed as props.
    </p>
    <Code>
      {`const Parent = () => {
  const [count, setCount] = useState(0);

  // ⚠️ This 'user' object is a NEW reference on EVERY render
  const user = { name: "Guest" };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Re-render Parent
      </button>
      
      {/* This memoized child will re-render EVERY time 
        the parent does, because 'user' is always new!
      */}
      <MemoizedChild user={user} />
    </>
  );
}`}
    </Code>
  </SlideLayout>
);


const Slide3_Problem2 = () => (
  <SlideLayout title="Problem #2: The Infinite useEffect Loop">
    <p>The object dependency array is the most common trap for memory leaks and infinite loops.</p>
    <Code>
      {`const MyComponent = () => {
  const [data, setData] = useState(null);

  // ⚠️ This 'options' object is a NEW reference on EVERY render
  const options = { enabled: true, filter: "all" };

  useEffect(() => {
    fetchData(options).then(setData);
    
  // The check fails every time: #123 !== #456, so useEffect runs AGAIN... ♾️
  }, [options]); 

  return <div>{JSON.stringify(data)}</div>;
}`}
    </Code>
  </SlideLayout>
);


const Slide4_Pivot = () => (
  <SlideLayout>
    <h2 className="text-6xl font-bold text-white mb-6">
      Have You Encountered These Problems?
    </h2>
    <p className="text-4xl text-fuchsia-300">
      The root cause of both issues is a single core concept from JavaScript.
    </p>
    <p className="text-xl mt-12 text-gray-400">
      Understanding this one concept is the key to mastering performance and stability in React.
    </p>
  </SlideLayout>
);


const Slide5 = () => (
  <SlideLayout title="The Core Concept: Value vs. Reference">
    <div className="grid grid-cols-2 gap-16 mt-4">
      {/* Primitives Column */}
      <div className="space-y-4">
        <h3 className="text-4xl font-bold text-emerald-400 border-b border-gray-700 pb-4">
          Primitives (By Value)
        </h3>
        <ul className="list-disc list-inside text-xl text-gray-300 space-y-2">
          <li><span className="text-emerald-300">Boolean</span> (true, false)</li>
          <li><span className="text-emerald-300">Number</span> & BigInt</li>
          <li><span className="text-emerald-300">String</span></li>
          <li><span className="text-emerald-300">Null</span> & Undefined</li>
          <li><span className="text-emerald-300">Symbol</span></li>
        </ul>
        <p className="text-gray-400 text-lg italic mt-2">Compared by their actual content.</p>
        <Code>
{`"hello" === "hello" // true
42 === 42           // true
true === true       // true`}
        </Code>
      </div>

      {/* Reference Column */}
      <div className="space-y-4">
        <h3 className="text-4xl font-bold text-fuchsia-400 border-b border-gray-700 pb-4">
          Reference Types
        </h3>
        <ul className="list-disc list-inside text-xl text-gray-300 space-y-2">
          <li><span className="text-fuchsia-300">Plain Objects</span> <code className="text-sm bg-gray-800 p-1 rounded text-gray-400">{'{}'}</code></li>
          <li><span className="text-fuchsia-300">Arrays</span> <code className="text-sm bg-gray-800 p-1 rounded text-gray-400">{'[]'}</code></li>
          <li><span className="text-fuchsia-300">Functions</span> <code className="text-sm bg-gray-800 p-1 rounded text-gray-400">{'() => {}'}</code></li>
          <li><span className="text-fuchsia-300">Maps, Sets, Dates</span></li>
        </ul>
        <p className="text-gray-400 text-lg italic mt-2">Compared by their <strong>memory address</strong>.</p>
        <Code>
{`{ id: 1 } === { id: 1 } // false
[1, 2] === [1, 2]       // false
(() => {}) === (() => {}) // false`}
        </Code>
      </div>
    </div>
  </SlideLayout>
);


const Slide6 = () => (
  <SlideLayout title="Visualizing References in Memory">
    <p>
      When you create an object, the variable holds a "pointer" or "reference"
      to its location in memory.
    </p>
    <Code>
      {`// a points to address #123
const a = { name: "React" };

// b points to the *exact same* address as 'a'
const b = a;

// c points to a *brand new object* in memory (address #456)
const c = { name: "React" };

// a === b is TRUE
// a === c is FALSE`}
    </Code>
  </SlideLayout>
);


const Slide7 = () => (
  <SlideLayout title="Why Does React Care?">
    <p>
      React's performance optimizations are built on one simple question:
      <strong className="text-fuchsia-300"> "Has anything changed?"</strong>
    </p>
    <p>
      To answer this, React performs a shallow comparison (using{' '}
      <code>===</code>) on props and state.
    </p>
    <Code>
      {`// React's internal check (simplified)
if (prevProps.user === nextProps.user) {
  // Same reference: DO NOT re-render
} else {
  // Different reference: RE-RENDER
}`}
    </Code>
  </SlideLayout>
);


const Slide8_useMemo = () => (
  <SlideLayout title="Solution #1: useMemo (Stabilize Values)">
    <p>
      <code>useMemo</code> memoizes a <em>value</em> (like an object or array),
      giving you the same reference unless its dependencies change.
    </p>
    <Code>
      {`// BEFORE (New object every render)
const unstableOptions = { filter: "all" };

// AFTER (Stable reference, memoized)
const stableOptions = useMemo(() => {
  return { filter: "all" };
}, []); // Empty deps = created once

// useEffect([stableOptions]) check now passes!`}
    </Code>
  </SlideLayout>
);


const Slide9_useCallback = () => (
  <SlideLayout title="Solution #2: useCallback (Stabilize Functions)">
    <p>
      <code>useCallback</code> memoizes a <em>function</em>, giving you the same
      reference unless its dependencies change.
    </p>
    <Code>
      {`// BEFORE (New function every render)
const handleUnstableClick = () => { /* ... */ };
<MemoizedChild onClick={handleUnstableClick} />


// AFTER (Stable reference, memoized)
const handleStableClick = useCallback(() => {
  /* ... */
}, []); // Empty deps = created once

<MemoizedChild onClick={handleStableClick} /> // MemoizedChild stays memoized!`}
    </Code>
  </SlideLayout>
);


const Slide10_Warning = () => (
  <SlideLayout title="A Word of Warning: Memoization Isn't Free">
    <p>
      <code>useMemo</code> and <code>useCallback</code> are optimizations, but they have their own cost.
    </p>
    <div className="grid grid-cols-2 gap-8 mt-6">
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-3xl font-bold text-yellow-300 mb-4">The Cost</h3>
        <ul className="list-disc list-inside space-y-2 text-xl">
          <li><strong>Memory:</strong> React has to store the memoized value/function.</li>
          <li><strong>CPU:</strong> On <em>every</em> render, React must run and compare the dependency array.</li>
        </ul>
      </div>
      <div className="bg-fuchsia-900/30 p-6 rounded-lg border-l-4 border-fuchsia-400">
         <h3 className="text-3xl font-bold text-fuchsia-300 mb-4">What's The Goal?</h3>
         <p className="text-xl">
           The goal is <strong className="text-white">NOT</strong> to stop <em>every</em> re-render. Most re-renders are fast and harmless.
         </p>
      </div>
    </div>
    
    <h3 className="text-3xl font-bold text-white mt-8 mb-4">When to Memoize:</h3>
    <ol className="list-decimal list-inside space-y-3">
      <li><strong>For Correctness:</strong> To stabilize references for <strong>dependency arrays</strong> (`useEffect`, `useMemo`, `useCallback`). This is the most important reason.</li>
      <li><strong>For Performance:</strong> To prevent a <em>genuinely slow</em> child component from re-rendering (when passed as a prop to `React.memo`).</li>
    </ol>
  </SlideLayout>
);


const Slide10b_AIWarning = () => (
  <SlideLayout title="Warning #2: The AI Trap">
    <p>
      Be extremely careful when asking AI Agents (ChatGPT, Copilot, etc.) to refactor or fix your React code.
    </p>
    <div className="grid grid-cols-2 gap-8 mt-6">
      <div className="bg-red-900/30 p-6 rounded-lg border border-red-600">
        <h3 className="text-2xl font-bold text-red-400 mb-4">Common AI Hallucinations</h3>
        <ul className="list-disc list-inside space-y-2 text-lg">
          <li><strong>Dependency stuffing:</strong> Adding objects to `useEffect` deps that <em>cause</em> loops because the AI forgot to check if they are stable.</li>
          <li><strong>Obsessive wrapping:</strong> Wrapping every single inline function in `useCallback` "for performance" (often making it slower).</li>
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-4">Example AI "Fix"</h3>
        <Code>
{`// 🤖 AI: "I optimized this for you!"
// ❌ REALITY: This creates overhead for ZERO gain.
// The component re-renders anyway, and <button> isn't memoized.

const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []); 

return <button onClick={handleClick}>+</button>;`}
        </Code>
      </div>
    </div>
    <p className="text-center mt-8 text-xl text-gray-400 italic">
      "AI tools don't inherently understand the render lifecycle or referential equality. They just pattern match."
    </p>
  </SlideLayout>
);


const Slide11_Statics = () => (
  <SlideLayout title="Solution #3: Move Statics Out (The 'Free' Memoization)">
    <p>
      If an object, array, or function <em>never</em> changes, just define it
      outside your component.
    </p>
    <p>It's created once, and its reference is always stable. Simple and free.</p>
    <Code>
      {`// ✅ Defined OUTSIDE the component. Created once.
const STATIC_OPTIONS = { filter: "all" };

const MyComponent = () => {
  
  useEffect(() => {
    fetchData(STATIC_OPTIONS);
  }, []); // The compiler recognizes this as stable and safe

  return <div />;
}`}
    </Code>
  </SlideLayout>
);


const Slide12_EffectEvent = () => (
  <SlideLayout title="The `useEffectEvent` Hook (Stable)">
    <p>
      The stable <code>useEffectEvent</code> solves the "stale closure" problem when you need <em>fresh</em> state in an effect but <em>don't</em> want the effect to re-run.
    </p>
    <div className="grid grid-cols-2 gap-8">
      <div>
        <h3 className="text-3xl font-bold text-white mb-4">
          Problematic Dependency
        </h3>
        <Code>
          {`// ⚠️ Adding 'theme' here forces a subscription 
// to reconnect every time the theme changes!
useEffect(() => {
  const conn = createConn(roomId, theme);
  return () => conn.disconnect();
}, [roomId, theme]); `}
        </Code>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-white mb-4">
          Stable Solution (React 19.2+)
        </h3>
        <Code>
          {`// This handler is stable and non-reactive
const onMessage = useEffectEvent(() => {
  // This always has the fresh 'theme' value
  logMessage(theme); 
});

useEffect(() => {
  const conn = createConn(roomId);
  conn.on('message', onMessage); // stable ref
  return () => conn.disconnect();
}, [roomId]); // ✅ Effect is stable!`}
        </Code>
      </div>
    </div>
  </SlideLayout>
);


const Slide13_Compiler = () => (
  <SlideLayout title="The Future is Now: React Compiler (React 19.2+)">
    <p>
      The <strong>React Compiler</strong> is now stable and automatically applies memoization (`useMemo`, `useCallback`) where it is safe.
    </p>
    <p>
      This largely eliminates the need for manual memoization, but it <strong>does not eliminate the core rule of JavaScript</strong>.
    </p>
    <div className="bg-fuchsia-900/30 p-6 rounded-lg border-l-4 border-fuchsia-400">
      <h3 className="text-3xl font-bold text-fuchsia-300 mb-2">
        Why This Still Matters
      </h3>
      <p>
        The compiler <em>still</em> relies on <strong>referential stability</strong> to perform its magic. If your object or function creation logic is impure, the compiler <strong>cannot safely optimize</strong> it.
      </p>
      <p className="mt-2">
        Mastering referential equality ensures your code is <strong>compiler-friendly</strong>.
      </p>
    </div>
  </SlideLayout>
);


const Slide14_Summary = () => (
  <SlideLayout title="Summary: What We've Learned">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xl">
      {/* Column 1: Problem & Future */}
      <div className="space-y-6">
        <div>
          <h3 className="text-3xl font-bold text-white mb-3">
            1. The Core Problem: Instability
          </h3>
          <p>
            React uses <code>===</code> to check for changes. Object literals (<code>{`{}`}</code>)
            and functions create <strong>new references</strong> on every render, causing
            unnecessary re-renders and infinite <code>useEffect</code> loops.
          </p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-white mb-3">
            3. The Future: Compiler-Friendly
          </h3>
          <p>
            The <strong>React Compiler</strong> (React 19.2) automates memoization, but it
            <em>still</em> relies on you writing stable, pure code. Mastering this
            <em>now</em> makes your code efficient and future-proof.
          </p>
        </div>
      </div>

      {/* Column 2: The Solutions */}
      <div className="space-y-4">
        <h3 className="text-3xl font-bold text-white mb-3">
          2. The Solutions: Stabilize!
        </h3>
        
        {/* useMemo */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h4 className="font-bold text-cyan-300">useMemo</h4>
          <p className="text-lg">
            Memoizes a <em>value</em> (Object/Array). Returns the same reference
            until dependencies change.
          </p>
        </div>

        {/* useCallback */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h4 className="font-bold text-cyan-300">useCallback</h4>
          <p className="text-lg">
            Memoizes a <em>function</em>. Returns the same reference until
            dependencies change.
          </p>
        </div>

        {/* useEffectEvent */}
        <div className="bg-gray-800 p-4 rounded-lg">
          <h4 className="font-bold text-cyan-300">useEffectEvent</h4>
          <p className="text-lg">
            Creates a stable function reference for use in <code>useEffect</code>,
            allowing it to read fresh state <em>without</em> being a dependency.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide15_QA = () => (
  <SlideLayout title="Q&A">
    <h2 className="text-8xl font-bold text-white">Questions?</h2>
  </SlideLayout>
);


// Slide 16: Links
const Slide16_Links = () => (
  <SlideLayout title="Further Reading & Links">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <ul className="list-disc list-inside space-y-4">
        <li>
          <a href="https://react.dev/reference/react/useMemo" target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:text-cyan-500 underline transition duration-150">
            Official React Docs: <code>useMemo</code>
          </a>
        </li>
        <li>
          <a href="https://react.dev/reference/react/useCallback" target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:text-cyan-500 underline transition duration-150">
            Official React Docs: <code>useCallback</code>
          </a>
        </li>
        <li>
          <a href="https://react.dev/reference/react/useEffectEvent" target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:text-cyan-500 underline transition duration-150">
            Official React Docs: <code>useEffectEvent</code>
          </a>
        </li>
        <li>
          <a href="https://react.dev/blog/2024/02/15/react-labs-what-we-have-been-working-on-february-2024#react-compiler" target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:text-cyan-500 underline transition duration-150">
            React Blog: The React Compiler
          </a>
        </li>
        <li>
          <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness" target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:text-cyan-500 underline transition duration-150">
            MDN: Equality comparisons and sameness
          </a>
        </li>
      </ul>
      
      {/* QR Code */}
      <div className="flex flex-col items-center justify-center bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <img 
          src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://github.com/Nevnet99/referential-equality-slides/blob/main/src/App.jsx&color=22d3ee&bgcolor=111827" 
          alt="QR Code to Source Code"
          className="rounded-lg shadow-lg mb-4"
        />
        <p className="text-gray-300 font-mono text-sm">Scan for Presentation Code</p>
      </div>
    </div>
  </SlideLayout>
);

const Slide17_Feedback = () => (
  <SlideLayout title="Did you find this useful?">
    <div className="space-y-8">
      <p className="text-3xl">
        I'd love to hear your thoughts! If you enjoyed this deep dive, here are some potential topics for future sessions:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition-colors cursor-pointer">
          <h3 className="text-2xl font-bold text-cyan-300 mb-2">React Server Components</h3>
          <p className="text-gray-400 text-lg">Understanding the server/client boundary.</p>
        </div>
         <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-fuchsia-500 transition-colors cursor-pointer">
          <h3 className="text-2xl font-bold text-fuchsia-300 mb-2">Advanced Patterns</h3>
          <p className="text-gray-400 text-lg">Compound Components & Custom Hooks.</p>
        </div>
         <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-emerald-500 transition-colors cursor-pointer">
          <h3 className="text-2xl font-bold text-emerald-300 mb-2">State Management</h3>
          <p className="text-gray-400 text-lg">Zustand, Jotai, and Context scaling.</p>
        </div>
         <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-orange-500 transition-colors cursor-pointer">
          <h3 className="text-2xl font-bold text-orange-300 mb-2">TypeScript Generics</h3>
          <p className="text-gray-400 text-lg">Building reusable component libraries.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);



const slides = [
  Slide1,
  Slide2_Problem1,
  Slide3_Problem2,
  Slide4_Pivot,
  Slide5,
  Slide6,
  Slide7,
  Slide8_useMemo,
  Slide9_useCallback,
  Slide10_Warning, 
  Slide10b_AIWarning,
  Slide11_Statics,
  Slide12_EffectEvent,
  Slide13_Compiler,
  Slide14_Summary,
  Slide15_QA,
  Slide16_Links,
  Slide17_Feedback, 
];

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);


  const goNext = useCallback(() => {
    setSlideIndex(i => (i < slides.length - 1 ? i + 1 : i));
  }, []);

  const goPrev = useCallback(() => {
    setSlideIndex(i => (i > 0 ? i - 1 : i));
  }, []);


  useEffect(() => {
    const handleKeydown = e => {
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeydown);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
    };
  }, [goNext, goPrev]);


  const progress = ((slideIndex + 1) / slides.length) * 100;
  

  const CurrentSlide = slides[slideIndex];

  return (
    <div className="bg-gray-900 w-screen h-screen overflow-hidden flex flex-col relative">
      <script src="https://cdn.tailwindcss.com"></script>

      {/* The Current Slide */}
      <div className="flex-grow">
        <CurrentSlide key={slideIndex} />
      </div>

      {/* Navigation UI */}
      <div className="absolute bottom-0 left-0 w-full p-4 flex justify-between items-center z-10">
        <button
          onClick={goPrev}
          disabled={slideIndex === 0}
          className="bg-cyan-500 text-white py-2 px-4 rounded-lg disabled:opacity-30"
        >
          Prev
        </button>
        <span className="text-white">
          Slide {slideIndex + 1} of {slides.length}
        </span>
        <button
          onClick={goNext}
          disabled={slideIndex === slides.length - 1}
          className="bg-cyan-500 text-white py-2 px-4 rounded-lg disabled:opacity-30"
        >
          Next
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-700">
        <div
          className="h-1 bg-fuchsia-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
