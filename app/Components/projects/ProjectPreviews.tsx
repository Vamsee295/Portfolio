// ─── StudyHub Preview ────────────────────────────────────────────
// A compact, code-native representation of the live StudyHub interface.
export function StudyHubPreview() {
  const topics = ["DSA", "Java", "Python", "SQL", "DBMS"];
  const tracks = ["Software Engineer", "AI / ML Engineer", "Data Engineer"];

  return (
    <div className="w-full h-full overflow-hidden bg-[#FBF8F2] font-sans text-xs">
      <div className="h-9 px-3 border-b border-[#DDD2C1] flex items-center justify-between">
        <div className="font-black tracking-tight text-[#191614] text-[10px]">
          STUDY<span className="text-[#C8603A]">HUB</span>
        </div>
        <div className="flex gap-2 text-[7px] text-[#8C8178] font-medium">
          <span>Learn</span><span>Roadmaps</span><span>Practice</span>
        </div>
        <div className="rounded bg-[#191614] px-2 py-1 text-[7px] font-semibold text-white">Get Started</div>
      </div>

      <div className="p-4 bg-[#F5EFE6] border-b border-[#DDD2C1]">
        <p className="text-[7px] font-mono text-[#C8603A] mb-1">ENGINEERING CAREERS</p>
        <p className="text-[13px] leading-tight font-bold tracking-tight text-[#191614] max-w-[220px]">Everything you need to prepare for your first tech job.</p>
        <div className="mt-3 flex rounded-md border border-[#DDD2C1] bg-[#FBF8F2] p-1.5 items-center gap-2">
          <span className="text-[7px] text-[#8C8178] flex-1">What do you want to learn?</span>
          <span className="rounded bg-[#191614] px-2 py-1 text-[7px] font-semibold text-white">Search</span>
        </div>
        <div className="mt-2 flex gap-1 overflow-hidden">
          {topics.map((topic) => <span key={topic} className="shrink-0 rounded-full border border-[#DDD2C1] bg-[#FBF8F2] px-1.5 py-0.5 text-[6px] text-[#6B615A]">{topic}</span>)}
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[8px] font-bold text-[#191614]">Choose your engineering path</span>
          <span className="text-[6px] text-[#C8603A]">Explore tracks →</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {tracks.map((track, index) => (
            <div key={track} className="rounded-md border border-[#DDD2C1] p-1.5 bg-[#FBF8F2]">
              <div className="h-1 w-7 rounded bg-[#F6D9CB] mb-1" />
              <p className="text-[6px] leading-tight font-semibold text-[#3A332E]">{track}</p>
              <p className="text-[5px] text-[#8C8178] mt-1">Structured roadmap</p>
              {index === 0 && <div className="mt-1.5 h-1 rounded-full bg-[#DDD2C1] overflow-hidden"><div className="h-full w-3/5 bg-[#C8603A]" /></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Multi-Agent Preview ──────────────────────────────────────
export function MultiAgentPreview() {
  const agents = [
    { label: "RAG / FAISS",  color: "#F6D9CB", text: "#C8603A" },
    { label: "SENTIMENT", color: "#CFE6DF", text: "#2F6F6A" },
    { label: "ESCALATION",    color: "#F7E4B5", text: "#A87512" },
  ];

  return (
    <div className="w-full h-full bg-[#F5EFE6] overflow-hidden p-4 font-mono text-xs flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#C8603A] animate-pulse" />
        <span className="text-[10px] font-bold tracking-wide text-[#191614]">
          MULTI-AGENT ORCHESTRATION
        </span>
      </div>

      {/* Task input */}
      <div className="bg-[#FBF8F2] border border-[#DDD2C1] rounded-lg px-3 py-2 flex items-center gap-2 shadow-sm">
        <div className="w-4 h-4 rounded-full bg-[#191614] flex items-center justify-center flex-shrink-0">
          <span className="text-[7px] text-white font-bold">U</span>
        </div>
        <span className="text-[9px] text-[#6B615A]">&ldquo;I need help with my billing issue!&rdquo;</span>
      </div>

      <div className="text-center text-[#C9BCA8] text-[10px] leading-none">↓</div>

      {/* Orchestrator */}
      <div className="bg-[#191614] border border-[#3A332E] rounded-lg px-3 py-1.5 text-center shadow-lg">
        <div className="text-[9px] font-bold text-white tracking-wider">ROUTING ORCHESTRATOR</div>
        <div className="text-[8px] text-[#8C8178] mt-0.5">parallel agent execution</div>
      </div>

      <div className="text-center text-[#C9BCA8] text-[10px] leading-none">↓</div>

      {/* Specialized step agents */}
      <div className="grid grid-cols-3 gap-1.5">
        {agents.map((agent) => (
          <div
            key={agent.label}
            className="rounded-lg p-2 text-center border bg-[#FBF8F2]"
            style={{ borderColor: agent.color }}
          >
            <div className="text-[7px] font-bold leading-tight" style={{ color: agent.text }}>
              {agent.label}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center text-[#C9BCA8] text-[10px] leading-none">↓</div>

      <div className="bg-[#FBF8F2] border border-[#DDD2C1] rounded-lg px-3 py-1.5 flex justify-between items-center shadow-sm">
        <div className="text-[8px] font-bold text-[#191614] tracking-wider">MongoDB Analytics</div>
        <div className="text-[8px] text-[#2F6F6A] font-medium">Logged ✓</div>
      </div>
    </div>
  );
}
