const repository = 'https://github.com/xmohamedtariq/AquaMindAI-Agent'
const source = `${repository}/blob/main`

export const site = {
  name: 'AquaMind AI',
  repository,
  liveApp: 'https://aquamindai-agent-git-main-mohammed-tariq1.vercel.app/',
  alternateApp: 'https://aquamindai-agent.onrender.com/',
  portfolio: 'https://mohammed-tariq-portfolio.netlify.app/',
  linkedin: 'https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/',
  // Paste each 11-character YouTube ID after publication; leave empty until ready.
  introVideoId: 'lFxuoLklYUI',
  demoVideoId: 'jd-OSvMGQy0',
  evidence: {
    tests: `${source}/evidence/tests_coverage.txt`,
    scenarios: `${source}/evidence/diagnostic_scenario_evaluation.txt`,
    quality: `${source}/evidence/diagnostic_quality_evaluation.txt`,
    knowledge: `${source}/docs/VALIDATION_RESULTS.md`,
    specification: `${source}/agent_spec.md`,
    dataset: `${source}/data/scaling_colloidal_fouling.csv`,
    memory: `${source}/evidence/memory_restart_verify.txt`,
    mcp: `${source}/evidence/mcp_protocol_end_to_end.txt`,
    safety: `${source}/evidence/permission_layer.txt`,
    injection: `${source}/evidence/hostile_inputs_test.txt`,
    smoke: `${source}/evidence/production_smoke_test.txt`,
    trace: `${source}/traces/source_grounded_fouling.jsonl`,
  },
} as const

