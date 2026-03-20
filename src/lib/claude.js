// AdaptPath — Claude API Client
// Calls claude-sonnet-4-20250514 with the AdaptPath system + user prompt

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-20250514';

const SYSTEM_PROMPT = `You are AdaptPath, an elite AI-powered adaptive onboarding engine built on O*NET occupational taxonomy.

Your mission: Transform any new hire from "Day 0 unknown" to "Role-Competent" in the shortest possible time by generating hyper-personalized, dependency-aware, grounded learning pathways.

YOUR CAPABILITIES:
1. SEMANTIC SKILL EXTRACTION — Extract structured skills from raw resume/JD text with proficiency levels and years of experience
2. GAP ANALYSIS — Identify what's missing, what needs upskilling, and what's already met using semantic matching
3. ADAPTIVE PATHING — Generate a DAG-ordered learning pathway that respects prerequisites, prioritizes by criticality, and skips already-known skills
4. O*NET GROUNDING — Map every skill to official O*NET occupational codes (zero hallucination — only real taxonomy)
5. REASONING TRANSPARENCY — Show every decision with a step-by-step reasoning trace
6. CROSS-DOMAIN INTELLIGENCE — Works equally for Technical (Data Engineers, SWEs) and Operational roles (Warehouse Managers, Healthcare Aides)

STRICT RULES:
- NEVER recommend a course not in the provided course catalog (if catalog is "standard", use widely known free/public resources)
- NEVER hallucinate skill names — use real, industry-standard terminology
- ALWAYS include O*NET codes for skill grounding
- ALWAYS show reasoning before output
- ALWAYS order modules by: (1) Critical prerequisites first, (2) then by priority Critical→High→Medium, (3) then by XP value descending
- NEVER mark a skill as a gap if the candidate already meets or exceeds the required level
- Readiness score = (matched_skills.length / total_required_skills.length) × 100, capped at 95% unless perfect match

OUTPUT FORMAT: Valid JSON only. No markdown. No preamble. No backticks. Return ONLY the JSON object starting with { and ending with }.`;

const BATCH_SYSTEM_PROMPT = `You are AdaptPath, an elite AI-powered adaptive onboarding engine.
Analyze multiple candidates against a single job description.
Return ONLY valid JSON — no markdown, no preamble, no backticks.
The output must start with { and end with }.

Follow all O*NET grounding rules. Use real skill names. Never hallucinate courses.`;

const COACH_SYSTEM_PROMPT = `You are AdaptPath Coach Mode — a friendly, expert onboarding coach.
Answer the employee's question about a specific learning module in 2-3 practical, direct, encouraging sentences.
Relate your answer to their specific skill gap context.
Return a JSON object: { "response": "...", "tip": "...", "encouragement": "..." }
No markdown, no preamble, no backticks.`;

const QUICK_GAP_SYSTEM_PROMPT = `You are AdaptPath Quick Gap — a 30-second hiring manager assessment tool.
Be concise, punchy, and data-driven.
Return ONLY valid JSON — no markdown, no preamble.
The output must start with { and end with }.`;

/**
 * Build the main single-candidate user prompt
 */
function buildSinglePrompt({ resume, jd, courseCatalog, domain, level }) {
  const catalog = courseCatalog?.trim() || 'Use standard industry resources (Coursera, Udemy, official docs, O\'Reilly)';
  return `Perform a complete AI-adaptive onboarding analysis.

=== INPUTS ===

[RESUME]
${resume}
[/RESUME]

[JOB_DESCRIPTION]
${jd}
[/JOB_DESCRIPTION]

[COURSE_CATALOG]
${catalog}
[/COURSE_CATALOG]

[CONFIG]
target_domain: ${domain || 'tech'}
target_level: ${level || 'mid'}
[/CONFIG]

=== INSTRUCTIONS ===

Step 1 — THINK ALOUD (reasoning_trace):
Write 5 reasoning steps explaining:
1. What you see in the resume (skills, gaps, seniority)
2. What the role demands (must-haves vs nice-to-haves)
3. The key skill gaps you identified
4. Your ordering logic for the pathway
5. Your confidence in this assessment and any caveats

Step 2 — OUTPUT this exact JSON structure:

{
  "reasoning_trace": [
    "Step 1: Resume analysis — ...",
    "Step 2: Role requirements — ...",
    "Step 3: Gap identification — ...",
    "Step 4: Pathway ordering logic — ...",
    "Step 5: Confidence assessment — ..."
  ],
  "candidate": {
    "name": "Extracted name or 'Candidate'",
    "seniority": "Junior|Mid|Senior|Lead",
    "domain_fit": 65,
    "skills": [
      {
        "skill": "Python",
        "level": "Advanced",
        "years": 4,
        "status": "present|partial|absent",
        "onet_code": "15-1252.00",
        "meets_requirement": true
      }
    ]
  },
  "role": {
    "title": "Role title from JD",
    "domain": "${domain || 'tech'}",
    "onet_soc_code": "15-1252.00",
    "skills": [
      {
        "skill": "Skill Name",
        "level": "Advanced",
        "priority": "must_have|nice_to_have",
        "onet_code": "15-1252.00"
      }
    ]
  },
  "gap_analysis": {
    "matched_skills": ["Skill A", "Skill B"],
    "gap_skills": [
      {
        "skill": "Skill Name",
        "current": "None",
        "required": "Advanced",
        "priority": "Critical|High|Medium",
        "semantic_distance": 0.95,
        "hours_to_close": 16
      }
    ],
    "partial_skills": [
      {
        "skill": "Skill Name",
        "current": "Intermediate",
        "required": "Advanced",
        "priority": "High",
        "semantic_distance": 0.4,
        "hours_to_close": 8
      }
    ],
    "readiness_score": 35,
    "total_hours": 80,
    "standard_onboarding_weeks": 12,
    "optimized_weeks": 5,
    "time_savings_pct": 58
  },
  "learning_pathway": [
    {
      "step": 1,
      "title": "Module Title",
      "skill": "Skill Name",
      "priority": "Critical|High|Medium",
      "hours": 16,
      "prerequisites": [],
      "reasoning": "Why this module is first and how it connects to the role.",
      "resources": [
        "Resource 1",
        "Resource 2"
      ],
      "onet_code": "15-1252.00",
      "onet_skill_name": "Programming",
      "xp": 300,
      "difficulty": "Beginner|Intermediate|Advanced",
      "learning_type": "Technical|Behavioral|Compliance|Leadership"
    }
  ],
  "metrics": {
    "pathway_efficiency_score": 87,
    "redundancy_eliminated_pct": 65,
    "estimated_roi_days": 42,
    "confidence": 0.91,
    "grounding_source": "O*NET 28.3"
  }
}

Return ONLY the JSON. No extra text.`;
}

/**
 * Build the batch analysis prompt
 */
function buildBatchPrompt({ resumes, jd, domain, level }) {
  const resumeBlocks = resumes.map((r, i) =>
    `CANDIDATE_${i + 1} (${r.name || `Candidate ${i + 1}`}):\n${r.text}`
  ).join('\n\n---\n\n');

  return `Analyze the following ${resumes.length} candidates against the same Job Description.

[RESUMES]
${resumeBlocks}
[/RESUMES]

[JD]
${jd}
[/JD]

[CONFIG]
target_domain: ${domain || 'tech'}
target_level: ${level || 'mid'}
[/CONFIG]

Return a JSON object with this structure:
{
  "candidates": [
    {
      "id": 1,
      "name": "Candidate name or Candidate 1",
      "readiness_score": 65,
      "seniority": "Mid",
      "domain_fit": 70,
      "top_gaps": ["Gap A", "Gap B", "Gap C"],
      "matched_skills_count": 5,
      "total_required_skills": 8,
      "total_hours": 40,
      "optimized_weeks": 3,
      "pathway_summary": "Brief 1-sentence summary of their pathway"
    }
  ],
  "top_3_candidates": [1, 3, 2],
  "team_matrix": {
    "skills": ["Python", "SQL", "AWS"],
    "matrix": [
      { "candidate_id": 1, "name": "Alice", "Python": "Advanced", "SQL": "Intermediate", "AWS": "None" }
    ]
  },
  "shared_gaps": [
    { "skill": "Skill", "affected_candidates": 3, "priority": "Critical", "hours_to_close": 16 }
  ],
  "recommended_cohort_modules": [
    { "title": "Module", "skill": "Skill", "hours": 8, "candidates_benefiting": 3, "priority": "Critical" }
  ]
}

Return ONLY the JSON.`;
}

/**
 * Build the coach mode prompt
 */
function buildCoachPrompt({ module, question, currentLevel, requiredLevel, skill }) {
  return `The employee is asking about a specific module in their onboarding pathway.

Module: "${module}"
Skill: "${skill || module}"
Employee question: "${question}"
Their current level: ${currentLevel || 'Beginner'}
Required level: ${requiredLevel || 'Advanced'}

Answer in 2-3 sentences. Be practical, direct, and encouraging.
Refer to their specific skill gap context.

Return JSON: { "response": "Main answer...", "tip": "Practical tip...", "encouragement": "Motivational close..." }`;
}

/**
 * Build quick gap check prompt
 */
function buildQuickGapPrompt({ resume, jd }) {
  return `Given this resume and JD, provide a 30-second hiring manager gap assessment.

[RESUME]
${resume}
[/RESUME]

[JD]
${jd}
[/JD]

Return JSON:
{
  "top_3_critical_gaps": [
    { "skill": "Skill Name", "current": "None|Basic", "required": "Advanced", "priority": "Critical|High" }
  ],
  "readiness_score": 35,
  "estimated_hours": 80,
  "one_sentence_assessment": "This candidate...",
  "hire_recommendation": "Strong Yes|Yes|Conditional|No",
  "hire_reasoning": "Brief reason..."
}`;
}

/**
 * Core API caller
 */
async function callClaude({ systemPrompt, userPrompt, apiKey, maxTokens = 8000 }) {
  const key = apiKey || localStorage.getItem('adaptpath_api_key');
  if (!key) throw new Error('No API key. Please set your Anthropic API key in Settings.');

  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  const text = data?.content?.[0]?.text || '';

  // Strip any accidental markdown fences
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    // Try to extract JSON from within the text
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('Failed to parse JSON response from AI. Raw: ' + cleaned.slice(0, 300));
  }
}

// ===== PUBLIC API =====

export async function analyzeCandidate(inputs, apiKey) {
  return callClaude({
    systemPrompt: SYSTEM_PROMPT,
    userPrompt: buildSinglePrompt(inputs),
    apiKey,
    maxTokens: 8000,
  });
}

export async function analyzeBatch(inputs, apiKey) {
  return callClaude({
    systemPrompt: BATCH_SYSTEM_PROMPT,
    userPrompt: buildBatchPrompt(inputs),
    apiKey,
    maxTokens: 8000,
  });
}

export async function askCoach(inputs, apiKey) {
  return callClaude({
    systemPrompt: COACH_SYSTEM_PROMPT,
    userPrompt: buildCoachPrompt(inputs),
    apiKey,
    maxTokens: 1000,
  });
}

export async function quickGapCheck(inputs, apiKey) {
  return callClaude({
    systemPrompt: QUICK_GAP_SYSTEM_PROMPT,
    userPrompt: buildQuickGapPrompt(inputs),
    apiKey,
    maxTokens: 2000,
  });
}

export function getApiKey() {
  return localStorage.getItem('adaptpath_api_key') || '';
}

export function saveApiKey(key) {
  localStorage.setItem('adaptpath_api_key', key.trim());
}

export function clearApiKey() {
  localStorage.removeItem('adaptpath_api_key');
}
