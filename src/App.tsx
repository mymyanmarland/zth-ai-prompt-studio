import { useState } from 'react';
import { 
  Code2, 
  Image as ImageIcon, 
  Video, 
  Terminal, 
  Copy, 
  Check, 
  Sparkles,
  Zap,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const App = () => {
  const [activeTab, setActiveTab] = useState('coding');
  const [topic, setTopic] = useState('');
  const [context, setContext] = useState('');
  const [lang, setLang] = useState('javascript');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePrompt = () => {
    let prompt = "";
    if (activeTab === 'coding') {
      prompt = `Act as an Expert Software Engineer. 
Project Topic: ${topic}
Primary Language: ${lang}
Context: ${context}

Tasks:
1. Implement the requested feature using industry best practices.
2. Ensure the code is production-ready, performant, and clean.
3. Include comprehensive comments and handle common edge cases.
4. Output should be strictly high-quality ${lang} code.`;
    } else if (activeTab === 'image') {
      prompt = `Professional AI Image Prompt:
Subject: ${topic}
Style: ${lang} (e.g. Cinematic, Unreal Engine 5, Digital Art)
Details: ${context}
Quality: 8k resolution, ultra-detailed, highly realistic, masterpiece.`;
    } else {
      prompt = `AI Video Generation Script:
Scene: ${topic}
Mood: ${lang}
Movement: ${context}
Format: Cinema-grade video prompt for Sora/Runway.`;
    }
    
    setOutput(prompt);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#8b5cf6']
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div style={{ padding: '0 0 40px 0' }}>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Terminal color="#3b82f6" /> ZTH STUDIO
          </h1>
          <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '5px' }}>Master Prompt Engineering</p>
        </div>

        <nav>
          <div className={`nav-link ${activeTab === 'coding' ? 'active' : ''}`} onClick={() => setActiveTab('coding')}>
            <Code2 size={20} /> <span>Coding Prompt</span>
          </div>
          <div className={`nav-link ${activeTab === 'image' ? 'active' : ''}`} onClick={() => setActiveTab('image')}>
            <ImageIcon size={20} /> <span>Image Prompt</span>
          </div>
          <div className={`nav-link ${activeTab === 'video' ? 'active' : ''}`} onClick={() => setActiveTab('video')}>
            <Video size={20} /> <span>Video Prompt</span>
          </div>
          <div className={`nav-link ${activeTab === 'guide' ? 'active' : ''}`} onClick={() => setActiveTab('guide')}>
            <Info size={20} /> <span>Use Case Guide</span>
          </div>
        </nav>

        <div style={{ marginTop: 'auto', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
          <p style={{ fontSize: '0.8rem', color: '#555' }}>Built with 🥧 by Ko Paing</p>
        </div>
      </aside>

      <main className="main">
        {activeTab !== 'guide' ? (
          <motion.div 
            className="glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={activeTab}
          >
            <h2 style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Sparkles className="text-blue-500" /> 
              {activeTab === 'coding' ? 'Generate Expert Code Prompt' : activeTab === 'image' ? 'Craft Master Image Prompt' : 'Create High-End Video Prompt'}
            </h2>

            <div className="input-group">
              <label>{activeTab === 'coding' ? 'Project / Feature Topic' : 'Main Subject'}</label>
              <input 
                type="text" 
                placeholder="e.g. User Authentication System with JWT" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>{activeTab === 'coding' ? 'Programming Language' : activeTab === 'image' ? 'Art Style' : 'Video Mood'}</label>
              <select value={lang} onChange={(e) => setLang(e.target.value)}>
                {activeTab === 'coding' ? (
                  <>
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="react">React (TSX)</option>
                    <option value="nodejs">Node.js</option>
                  </>
                ) : activeTab === 'image' ? (
                  <>
                    <option value="Cinematic, Highly Realistic">Cinematic Realism</option>
                    <option value="Anime, Japanese Style">Anime Art</option>
                    <option value="3D Render, Octane, Unreal Engine 5">3D Masterpiece</option>
                    <option value="Cyberpunk, Neon, Sci-Fi">Cyberpunk</option>
                  </>
                ) : (
                  <>
                    <option value="Epic, Cinematic, Slow Motion">Epic Cinematic</option>
                    <option value="Calm, Serene, Nature">Natural / Serene</option>
                    <option value="Fast-paced, Energetic, Glitchy">Action / Energy</option>
                  </>
                )}
              </select>
            </div>

            <div className="input-group">
              <label>Additional Context / Details</label>
              <textarea 
                rows={4} 
                placeholder="Describe specific requirements, edge cases, or stylistic preferences..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
              />
            </div>

            <button className="btn-primary" onClick={generatePrompt}>
              <Zap size={18} fill="currentColor" style={{ display: 'inline', marginRight: '8px' }} />
              Generate Final Prompt
            </button>

            {output && (
              <motion.div 
                className="output-area"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <button className="copy-btn" onClick={copyToClipboard}>
                  {copied ? <Check size={14} color="#4ade80" /> : <Copy size={14} />}
                  <span style={{ marginLeft: '6px' }}>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <div className="prompt-text">{output}</div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <div className="glass-panel">
            <h2 style={{ marginBottom: '20px' }}>Use Case Guide</h2>
            <div style={{ color: '#aaa', lineHeight: 1.8 }}>
              <p style={{ marginBottom: '15px' }}><strong>🚀 Feature Build:</strong> Use this when creating new modules like Login systems or Dashboards.</p>
              <p style={{ marginBottom: '15px' }}><strong>🐛 Debug / Fix:</strong> Provide error logs in the context area to get precise fixes.</p>
              <p style={{ marginBottom: '15px' }}><strong>♻️ Refactor:</strong> Paste old code in context to get a modernized, best-practice version.</p>
              <p style={{ marginBottom: '15px' }}><strong>⚡ Optimization:</strong> Use for speed improvements and memory management tips.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
