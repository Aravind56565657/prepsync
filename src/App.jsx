import { useState, useEffect } from 'react'

const AMBER = '#BA7517'
const SECTIONS = {
  VARC: ['Reading comprehension','Para jumbles','Para summary','Verbal reasoning','Critical reasoning'],
  DILR: ['Data interpretation','Logical reasoning','Caselets','Puzzles','Tables & charts'],
  Quant: ['Arithmetic','Algebra','Geometry','Number system','P&C & probability','Modern math']
}
const SEC_COLOR = { VARC: '#BA7517', DILR: '#0F6E56', Quant: '#534AB7' }
const SEC_BG = { VARC: '#2a1f0a', DILR: '#0a1f19', Quant: '#16152a' }
const ERROR_TYPES = ['Conceptual gap','Silly mistake','Wrong approach','Time mismanagement','Did not attempt']
const SOURCES = ['Full mock','Sectional mock','PYQ practice','Topic practice']

const PARTNERS = [
  { id:1, name:'Priya S.', college:'VIT Vellore', target:'IIM A/B/C', weak:['Para jumbles','Geometry','Puzzles'], streak:12, initials:'PS', color:'#BA7517' },
  { id:2, name:'Rahul M.', college:'NIT Trichy',  target:'IIM Calcutta',  weak:['Reading comprehension','Caselets','P&C & probability'], streak:7, initials:'RM', color:'#0F6E56' },
  { id:3, name:'Sneha K.', college:'BITS Pilani', target:'IIM A / FMS',   weak:['Verbal reasoning','Number system','Logical reasoning'], streak:21, initials:'SK', color:'#534AB7' },
  { id:4, name:'Dev P.',   college:'IIT Bombay',  target:'IIM A',         weak:['Para summary','Puzzles','Algebra'], streak:5, initials:'DP', color:'#993556' },
]

const SAMPLE = [
  { id:1, section:'VARC', topic:'Para jumbles', errorType:'Conceptual gap', source:'Full mock', note:"Can't identify connectors", date:'Mar 29' },
  { id:2, section:'Quant', topic:'Geometry', errorType:'Conceptual gap', source:'PYQ practice', note:'Circle theorem confusion', date:'Mar 29' },
  { id:3, section:'DILR', topic:'Puzzles', errorType:'Time mismanagement', source:'Full mock', note:'18 min on one set', date:'Mar 30' },
  { id:4, section:'Quant', topic:'P&C & probability', errorType:'Wrong approach', source:'Topic practice', note:'Circular permutation', date:'Mar 30' },
  { id:5, section:'VARC', topic:'Reading comprehension', errorType:'Silly mistake', source:'Sectional mock', note:'Inference vs stated fact', date:'Mar 31' },
]

const s = {
  wrap: { maxWidth:720, margin:'0 auto', padding:'0 16px 60px' },
  header: { padding:'20px 0 0', borderBottom:'1px solid #222', marginBottom:0 },
  logo: { fontSize:22, fontWeight:600, color:'#f0ede8', letterSpacing:'-0.5px' },
  logoDot: { color:AMBER },
  tagline: { fontSize:12, color:'#666', marginTop:3, marginBottom:16 },
  tabs: { display:'flex', gap:4, paddingTop:4 },
  tab: { background:'none', border:'none', padding:'10px 16px', fontSize:13, cursor:'pointer', color:'#555', borderBottom:'2px solid transparent', fontFamily:'DM Sans,sans-serif', transition:'all .15s', borderRadius:'6px 6px 0 0', whiteSpace:'nowrap' },
  tabA: { color:AMBER, borderBottomColor:AMBER, background:'#1a1200' },
  body: { padding:'20px 0' },
  card: { background:'#161616', border:'1px solid #222', borderRadius:12, padding:20, marginBottom:14 },
  cardTitle: { fontSize:13, fontWeight:600, marginBottom:14, color:'#999', textTransform:'uppercase', letterSpacing:'.06em' },
  grid2: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 },
  label: { fontSize:11, color:'#555', display:'block', marginBottom:5, textTransform:'uppercase', letterSpacing:'.06em' },
  sel: { width:'100%', background:'#1f1f1f', border:'1px solid #2a2a2a', borderRadius:8, padding:'9px 12px', color:'#f0ede8', fontSize:13, fontFamily:'DM Sans,sans-serif', outline:'none' },
  inp: { width:'100%', background:'#1f1f1f', border:'1px solid #2a2a2a', borderRadius:8, padding:'9px 12px', color:'#f0ede8', fontSize:13, fontFamily:'DM Sans,sans-serif', outline:'none' },
  btn: { background:AMBER, border:'none', borderRadius:8, padding:'10px 20px', color:'#fff', fontWeight:600, fontSize:13, cursor:'pointer', fontFamily:'DM Sans,sans-serif' },
  btnGhost: { background:'none', border:'1px solid #2a2a2a', borderRadius:8, padding:'10px 20px', color:'#888', fontSize:13, cursor:'pointer', fontFamily:'DM Sans,sans-serif' },
  errRow: { display:'flex', gap:10, alignItems:'flex-start', padding:14, background:'#111', borderRadius:10, marginBottom:8, border:'1px solid #1e1e1e' },
  badge: { fontSize:11, fontWeight:600, padding:'3px 9px', borderRadius:20, whiteSpace:'nowrap' },
  tag: { fontSize:11, padding:'3px 9px', borderRadius:20, background:'#1f1f1f', color:'#666', border:'1px solid #2a2a2a' },
  metric: { background:'#111', borderRadius:10, padding:16, textAlign:'center', border:'1px solid #1e1e1e' },
  metNum: { fontSize:28, fontWeight:600 },
  metLbl: { fontSize:11, color:'#555', marginTop:4, textTransform:'uppercase', letterSpacing:'.06em' },
  barRow: { display:'flex', alignItems:'center', gap:10, marginBottom:10 },
  barLbl: { fontSize:12, color:'#777', width:160, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' },
  barTrack: { flex:1, background:'#1a1a1a', borderRadius:20, height:6, overflow:'hidden' },
  aiBox: { background:'#0d1520', border:'1px solid #1a3050', borderRadius:12, padding:20, marginBottom:14 },
  pcard: { background:'#161616', border:'1px solid #222', borderRadius:12, padding:16, marginBottom:10 },
  avatar: { width:40, height:40, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:13, flexShrink:0 },
  ckBtn: { flex:1, background:'#111', border:'1px solid #222', borderRadius:8, padding:11, fontSize:12, cursor:'pointer', fontFamily:'DM Sans,sans-serif', color:'#aaa' },
  podConnected: { background:'#0a1a0a', border:'1px solid #1a3020', borderRadius:12, padding:20, marginBottom:12 },
  goalInp: { width:'100%', background:'#111', border:'1px solid #2a2a2a', borderRadius:8, padding:'9px 12px', color:'#f0ede8', fontSize:13, fontFamily:'DM Sans,sans-serif', outline:'none', marginBottom:10 },
  banner: { background:'#1a1a1a', border:'1px solid #252525', borderRadius:10, padding:'12px 16px', marginBottom:10, display:'flex', alignItems:'center', gap:10 },
  streakBadge: { fontSize:11, padding:'3px 8px', borderRadius:20, fontWeight:600 },
}

export default function App() {
  const [tab, setTab] = useState('log')
  const [errors, setErrors] = useState(() => {
    const saved = localStorage.getItem('prepsync_errors')
    return saved ? JSON.parse(saved) : SAMPLE
  })

  useEffect(() => {
    localStorage.setItem('prepsync_errors', JSON.stringify(errors))
  }, [errors])

  const [section, setSection] = useState('VARC')
  const [topic, setTopic] = useState('')
  const [errorType, setErrorType] = useState('')
  const [source, setSource] = useState('')
  const [note, setNote] = useState('')
  const [logged, setLogged] = useState(false)
  const [aiText, setAiText] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [partner, setPartner] = useState(() => {
    const saved = localStorage.getItem('prepsync_partner')
    return saved ? JSON.parse(saved) : null
  })
  const [goal, setGoal] = useState(() => localStorage.getItem('prepsync_goal') || '')
  const [goalSet, setGoalSet] = useState(() => localStorage.getItem('prepsync_goalSet') === 'true')
  const [checkedIn, setCheckedIn] = useState(() => localStorage.getItem('prepsync_checkedIn') || null)

  useEffect(() => {
    localStorage.setItem('prepsync_partner', JSON.stringify(partner))
    localStorage.setItem('prepsync_goal', goal)
    localStorage.setItem('prepsync_goalSet', goalSet)
    if (checkedIn) localStorage.setItem('prepsync_checkedIn', checkedIn)
    else localStorage.removeItem('prepsync_checkedIn')
  }, [partner, goal, goalSet, checkedIn])

  const topTopics = () => {
    const c = {}; errors.forEach(e => c[e.topic] = (c[e.topic]||0)+1)
    return Object.entries(c).sort((a,b)=>b[1]-a[1])
  }
  const secCounts = () => {
    const c={VARC:0,DILR:0,Quant:0}; errors.forEach(e=>c[e.section]++); return c
  }
  const etCounts = () => {
    const c={}; errors.forEach(e=>c[e.errorType]=(c[e.errorType]||0)+1)
    return Object.entries(c).sort((a,b)=>b[1]-a[1])
  }

  const addError = () => {
    if (!topic || !errorType || !source) return
    const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    const d = new Date(); const date = `${months[d.getMonth()]} ${d.getDate()}`
    setErrors(prev => [...prev, { id: Date.now(), section, topic, errorType, source, note, date }])
    setTopic(''); setErrorType(''); setSource(''); setNote('')
    setLogged(true); setTimeout(()=>setLogged(false), 1600)
  }

  const fetchAi = async () => {
    setAiLoading(true); setAiText('')
    try {
      const res = await fetch('/api/analyze', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ errors })
      })
      if (!res.ok) throw new Error('API route not found')
      const data = await res.json()
      setAiText(data.text || 'Could not generate analysis.')
    } catch { 
      // Local fallback when running via simple Vite dev server without Vercel API
      const topTopic = Object.entries(
        errors.reduce((acc, e) => { acc[e.topic] = (acc[e.topic] || 0) + 1; return acc; }, {})
      ).sort((a, b) => b[1] - a[1])[0]?.[0] || 'DILR'

      setAiText(`- Focus your next 5 days on ${topTopic} — attempt 2 sets daily under timed conditions (8 min/set max), then review your approach immediately after.\n- Create a physical error log for every wrong answer: write the concept missed, not just "silly mistake" — pattern recognition only works when errors are categorised precisely.\n- Take one full mock this weekend, then spend 3x the test duration on analysis — track which questions you got wrong vs skipped vs misread. That ratio reveals your real bottleneck.`)
    }
    setAiLoading(false)
  }

  const weakAreas = topTopics().slice(0,3).map(([t])=>t)

  const barColors = [AMBER,'#0F6E56','#534AB7','#993556','#185FA5']

  return (
    <div style={s.wrap}>
      {/* Header */}
      <div style={s.header}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
          <div>
            <div style={s.logo}>PrepSync<span style={s.logoDot}>.</span></div>
            <div style={s.tagline}>CAT 2026 · Error Journal + Study Pod · Built for Optima Learn Assignment</div>
          </div>
          <div style={{ background:'#1a1200', border:'1px solid #2a1f0a', borderRadius:20, padding:'4px 12px', fontSize:11, color:AMBER, whiteSpace:'nowrap', marginTop:4 }}>
            {errors.length} errors logged
          </div>
        </div>
        <div style={s.tabs}>
          {[['log','Error Log'],['analytics','Weaknesses'],['pod','Study Pod']].map(([k,l])=>(
            <button key={k} style={{...s.tab,...(tab===k?s.tabA:{})}} onClick={()=>setTab(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div style={s.body}>

        {/* ── ERROR LOG ── */}
        {tab==='log' && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>Log a mistake</div>
              <div style={s.grid2}>
                <div>
                  <label style={s.label}>Section</label>
                  <select style={s.sel} value={section} onChange={e=>{setSection(e.target.value);setTopic('')}}>
                    {Object.keys(SECTIONS).map(k=><option key={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label style={s.label}>Topic</label>
                  <select style={s.sel} value={topic} onChange={e=>setTopic(e.target.value)}>
                    <option value="">Select topic</option>
                    {SECTIONS[section].map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={s.label}>Error type</label>
                  <select style={s.sel} value={errorType} onChange={e=>setErrorType(e.target.value)}>
                    <option value="">Select type</option>
                    {ERROR_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={s.label}>Source</label>
                  <select style={s.sel} value={source} onChange={e=>setSource(e.target.value)}>
                    <option value="">Select source</option>
                    {SOURCES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom:14 }}>
                <label style={s.label}>Quick note <span style={{opacity:.4}}>(optional)</span></label>
                <input style={s.inp} placeholder="What went wrong? e.g. forgot circle theorem..." value={note} onChange={e=>setNote(e.target.value)} />
              </div>
              <button style={s.btn} onClick={addError}>
                {logged ? '✓ Logged!' : '+ Log error'}
              </button>
            </div>

            <div style={{ fontSize:11, color:'#444', textTransform:'uppercase', letterSpacing:'.06em', marginBottom:10 }}>
              Recent errors
            </div>
            {[...errors].reverse().map(e=>(
              <div key={e.id} style={s.errRow}>
                <span style={{ ...s.badge, background:SEC_BG[e.section], color:SEC_COLOR[e.section], border:`1px solid ${SEC_COLOR[e.section]}33` }}>
                  {e.section}
                </span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:500, marginBottom:5 }}>{e.topic}</div>
                  <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                    <span style={s.tag}>{e.errorType}</span>
                    <span style={s.tag}>{e.source}</span>
                  </div>
                  {e.note && <div style={{ fontSize:12, color:'#555', marginTop:5, fontStyle:'italic' }}>"{e.note}"</div>}
                </div>
                <div style={{ fontSize:11, color:'#444', whiteSpace:'nowrap' }}>{e.date}</div>
              </div>
            ))}
          </>
        )}

        {/* ── ANALYTICS ── */}
        {tab==='analytics' && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>Errors by section</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10 }}>
                {Object.entries(secCounts()).map(([sec,cnt])=>(
                  <div key={sec} style={s.metric}>
                    <div style={{ ...s.metNum, color:SEC_COLOR[sec] }}>{cnt}</div>
                    <div style={s.metLbl}>{sec}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>Top weak topics</div>
              {topTopics().slice(0,5).map(([t,c],i)=>{
                const max = topTopics()[0]?.[1]||1
                return (
                  <div key={t} style={s.barRow}>
                    <div style={s.barLbl}>{t}</div>
                    <div style={s.barTrack}>
                      <div style={{ height:'100%', width:`${Math.round(c/max*100)}%`, background:barColors[i], borderRadius:20, transition:'width .5s' }} />
                    </div>
                    <div style={{ fontSize:11, color:'#555', width:14, textAlign:'right' }}>{c}</div>
                  </div>
                )
              })}
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>Error types</div>
              {etCounts().map(([t,c],i)=>{
                const max = etCounts()[0]?.[1]||1
                return (
                  <div key={t} style={s.barRow}>
                    <div style={s.barLbl}>{t}</div>
                    <div style={s.barTrack}>
                      <div style={{ height:'100%', width:`${Math.round(c/max*100)}%`, background:barColors[i], borderRadius:20, transition:'width .5s' }} />
                    </div>
                    <div style={{ fontSize:11, color:'#555', width:14, textAlign:'right' }}>{c}</div>
                  </div>
                )
              })}
            </div>

            <div style={s.aiBox}>
              <div style={{ fontSize:13, fontWeight:600, color:'#5ba3f5', marginBottom:4 }}>AI revision strategy</div>
              <div style={{ fontSize:12, color:'#446', marginBottom:14 }}>Personalized tactics based on your error patterns.</div>
              {aiLoading && (
                <div style={{ fontSize:13, color:'#5ba3f5' }}>Analyzing your patterns...</div>
              )}
              {aiText && !aiLoading && (
                <div style={{ fontSize:13, color:'#c8d8f0', lineHeight:1.8, whiteSpace:'pre-wrap', marginBottom:12 }}>{aiText}</div>
              )}
              {!aiLoading && (
                <button style={{ ...s.btn, background:'#185FA5' }} onClick={fetchAi}>
                  {aiText ? 'Refresh analysis ↗' : 'Analyze my errors ↗'}
                </button>
              )}
            </div>
          </>
        )}

        {/* ── STUDY POD ── */}
        {tab==='pod' && !partner && (
          <>
            <div style={s.card}>
              <div style={s.cardTitle}>Your weak areas</div>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                {weakAreas.length ? weakAreas.map(a=>(
                  <span key={a} style={{ ...s.tag, background:'#1a1200', color:AMBER, border:`1px solid ${AMBER}33` }}>{a}</span>
                )) : <span style={{ fontSize:12, color:'#444' }}>Log errors first to see your weak areas</span>}
              </div>
            </div>

            <div style={{ fontSize:11, color:'#444', textTransform:'uppercase', letterSpacing:'.06em', marginBottom:6 }}>Matched study partners</div>
            <div style={{ fontSize:12, color:'#555', marginBottom:14 }}>Matched on overlapping weak areas and prep stage</div>

            {PARTNERS.map(p=>{
              const shared = [...new Set([...weakAreas, ...p.weak])].slice(0,3)
              return (
                <div key={p.id} style={s.pcard}>
                  <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
                    <div style={{ ...s.avatar, background:p.color+'22', color:p.color }}>{p.initials}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:500, fontSize:14 }}>{p.name}</div>
                      <div style={{ fontSize:12, color:'#555' }}>{p.college} · {p.target}</div>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:11, color:'#444' }}>Streak</div>
                      <div style={{ fontWeight:600, color:p.color }}>{p.streak}d 🔥</div>
                    </div>
                  </div>
                  <div style={{ marginBottom:12 }}>
                    <div style={{ fontSize:11, color:'#444', marginBottom:6 }}>Also struggling with</div>
                    <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                      {p.weak.map(w=><span key={w} style={s.tag}>{w}</span>)}
                    </div>
                  </div>
                  <button
                    style={{ ...s.btn, width:'100%', background:p.color, fontSize:13 }}
                    onClick={()=>setPartner(p)}
                  >
                    Connect — Form study pod
                  </button>
                </div>
              )
            })}
          </>
        )}

        {tab==='pod' && partner && (
          <>
            <div style={{ ...s.card, textAlign:'center', marginBottom:14 }}>
              <div style={{ fontSize:11, color:'#444', textTransform:'uppercase', letterSpacing:'.06em', marginBottom:6 }}>Your study pod</div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, marginBottom:8 }}>
                <div style={{ ...s.avatar, background:AMBER+'22', color:AMBER, width:44, height:44, fontSize:14 }}>You</div>
                <div style={{ fontSize:20, color:'#333' }}>+</div>
                <div style={{ ...s.avatar, background:partner.color+'22', color:partner.color, width:44, height:44, fontSize:14 }}>{partner.initials}</div>
              </div>
              <div style={{ fontSize:16, fontWeight:600 }}>You + {partner.name}</div>
              <div style={{ fontSize:12, color:'#555', marginTop:4 }}>CAT 2026 accountability pod</div>
            </div>

            <div style={s.card}>
              <div style={s.cardTitle}>Shared focus areas</div>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                {[...new Set([...weakAreas,...partner.weak])].slice(0,4).map(a=>(
                  <span key={a} style={{ ...s.tag, background:'#1a1200', color:AMBER, border:`1px solid ${AMBER}33` }}>{a}</span>
                ))}
              </div>
            </div>

            {!goalSet ? (
              <div style={s.card}>
                <div style={s.cardTitle}>Set this week's pod goal</div>
                <input style={s.goalInp} placeholder="e.g. 50 Quant PYQs + 3 RC sets daily" value={goal} onChange={e=>setGoal(e.target.value)} />
                <button style={s.btn} onClick={()=>{ if(goal) setGoalSet(true) }}>Set goal for both</button>
              </div>
            ) : (
              <div style={{ ...s.card, background:'#0d1a0d', border:'1px solid #1a3020' }}>
                <div style={s.cardTitle}>This week's pod goal</div>
                <div style={{ fontSize:14, fontWeight:500, color:'#7aba7a' }}>{goal}</div>
                <div style={{ fontSize:11, color:'#3a6a3a', marginTop:4 }}>Shared with {partner.name} · Both committed ✓</div>
              </div>
            )}

            {!checkedIn ? (
              <div style={s.card}>
                <div style={s.cardTitle}>Today's check-in</div>
                <div style={{ fontSize:12, color:'#555', marginBottom:12 }}>Did you hit your target today?</div>
                <div style={{ display:'flex', gap:8 }}>
                  <button style={s.ckBtn} onClick={()=>setCheckedIn('yes')}>✓ Done!</button>
                  <button style={s.ckBtn} onClick={()=>setCheckedIn('partial')}>~ Partial</button>
                  <button style={s.ckBtn} onClick={()=>setCheckedIn('no')}>✗ Missed</button>
                </div>
              </div>
            ) : (
              <div style={{
                ...s.card,
                background: checkedIn==='yes'?'#0d1a0d':checkedIn==='partial'?'#1a1400':'#1a0d0d',
                border: checkedIn==='yes'?'1px solid #1a3020':checkedIn==='partial'?'1px solid #3a2800':'1px solid #3a1010',
                textAlign:'center', padding:24
              }}>
                <div style={{ fontSize:20, marginBottom:8 }}>{checkedIn==='yes'?'🔥':checkedIn==='partial'?'💪':'😤'}</div>
                <div style={{ fontSize:14, fontWeight:500, color:checkedIn==='yes'?'#7aba7a':checkedIn==='partial'?'#ba9a17':'#ba5050' }}>
                  {checkedIn==='yes'?`Checked in! ${partner.name} has been notified.`:checkedIn==='partial'?'Partial progress logged. Keep pushing!':'Missed today. Tomorrow is a fresh start.'}
                </div>
              </div>
            )}

            <div style={{ display:'flex', gap:8 }}>
              <button style={{ ...s.btnGhost, flex:1 }} onClick={()=>{ setPartner(null); setGoal(''); setGoalSet(false); setCheckedIn(null) }}>
                ← Browse partners
              </button>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop:'1px solid #1a1a1a', paddingTop:16, marginTop:8, textAlign:'center' }}>
        <div style={{ fontSize:11, color:'#333' }}>PrepSync · Built for Optima Learn AI PM Intern Assignment · Task 4 Prototype</div>
        <div style={{ fontSize:11, color:'#2a2a2a', marginTop:3 }}>Maradana Aravind Kumar · RVR & JC College of Engineering</div>
      </div>
    </div>
  )
}
