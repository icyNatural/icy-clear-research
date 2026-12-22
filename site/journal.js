const entries = [
  {
    id:'curve', title:'What does a curve sound like?', topic:'Sound', type:'Interactive study', project:'Lissajous instrument', color:'#83eee1',
    lead:'Start with the 3:2 setting. There are two sine waves, one at 220 Hz and one at 330 Hz. You hear their sum. On the plot, the first wave moves a point sideways and the second moves it vertically.',
    sections:[
      ['Try it','Press Listen, then switch from 3:2 to 1:1. At 1:1 both oscillators play 220 Hz. Switch to 4:3 and 5:4. Which pair sounds closest together? Which path takes the longest to close?'],
      ['How to reproduce it','For a ratio p:q, plot x = sin(qt) and y = sin(pt + π/4) as t runs from 0 to 2π. Play 220 Hz and 220 × p/q Hz. The bright center line is the trace, tilted slightly on the page. The surrounding threads show variations in phase. They add no extra tones.'],
      ['What the numbers tell us','At 3:2 the first tone completes two cycles while the other completes three. The pair repeats after 2/220 seconds, about 9.09 ms. At 5:4 the interval is narrower, yet the pair takes 4/220 seconds, about 18.18 ms, to repeat.'],
      ['What stays open','I can draw many shapes for the same pitches by changing phase. The shape alone can’t tell me whether you hear tension or ease. I’d like to repeat the listening test with the plot hidden and the order shuffled.']
    ],
    links:[['Play the instrument','#instrument'],['Explore CONSILIENCE','https://consilience-generative-mathematics.vercel.app/']]
  },
  {
    id:'ping', title:'How long does a ping stay a ping?', topic:'Sound', type:'Open question', project:'Sound Atlas', color:'#ffbd8f',
    lead:'I’m interested in the instant a metallic ping starts sounding like a drum. Does the identity live in the attack, in the ringing that follows, or in the rhythm around it?',
    sections:[
      ['A listening experiment','Record one short strike. Keep a dry copy. Make three variations, changing one thing each time. Trim the attack on one, shorten the tail on another, then pitch the last one down an octave without changing its duration.'],
      ['What I would keep','Save the source, the exact edits and level-matched exports. Play each version in random order, first alone and then in a beat. Ask listeners to name the sound before revealing its origin.'],
      ['What could change my mind','If the same edit gets called a bell in isolation and a kick inside the beat, I’d test the surrounding rhythm next. This is a proposed test. There are no listener results yet.']
    ],links:[['Related study','#curve']]
  },
  {
    id:'recall', title:'Where does recall turn into invention?', topic:'Local AI', type:'Prototype', project:'Inquiry Engine', color:'#a8b7ff',
    lead:'When I search an old conversation, I want to see the words I used. When I’m writing, I might want a connection I’ve never made. I built different ways to ask the same archive for help.',
    sections:[
      ['The instrument','Inquiry Engine retrieves and reranks passages before a model interprets them. Its recall and synthesis modes give the model different instructions about what to do with the evidence.'],
      ['A test worth running','Use a small, public set of notes. Ask both modes the same ten questions, including two with no answer in the notes. Keep the retrieved passages fixed. Mark each claim as quoted, paraphrased, inferred or unsupported.'],
      ['The limit','The code documents a difference in design. It takes a comparison of the answers to say whether that difference improves factual recall. A useful new idea may still be a poor account of what I said.']
    ],links:[['Inquiry Engine on GitHub','https://github.com/icyNatural/inquiry-engine']]
  },
  {
    id:'possibility', title:'What changes when a tool comes within reach?', topic:'Perception', type:'Exhibition', project:'Generative Reality', color:'#9ed4ff',
    lead:'A surface across the room looks different once I realize I could sample the sound it makes. I’m interested in the moment I start seeing a possible instrument.',
    sections:[
      ['An observation exercise','Take one familiar object. List what you could do with it right now. Add a microphone and make a second list. Which possibilities depend on the microphone? Which were there before, but only occurred to you afterward?'],
      ['The exhibition','Generative Reality explores how perception, practice, tools and shared access shape what a person can do. The exhibits let you change the conditions and inspect the possibilities the model allows.'],
      ['A competing explanation','The second list might be longer simply because you spent more time looking. Try the exercise with another object and give yourself a second look without adding a tool.']
    ],links:[['Visit the exhibition','https://icynatural.github.io/generative-reality/'],['Source','https://github.com/icyNatural/generative-reality']]
  },
  {
    id:'language', title:'When is a sentence clear enough to act on?', topic:'Language', type:'Field note', project:'Language Execution Framework', color:'#ebbdde',
    lead:'“I should make music today” can mean a dozen different things. “After breakfast, record one sound from the kitchen” gives me a first move. How much does that change what happens next?',
    sections:[
      ['What changed','The second sentence supplies a cue, a place and a small action. I changed three things at once, so a better outcome wouldn’t tell me which detail helped.'],
      ['Next comparison','Keep the recording task and location identical. On some days include the breakfast cue, on other days leave it out. Log whether I recorded anything before noon and how often I wanted to keep going.'],
      ['Why keep both measures?','I care about whether a prompt leaves room for improvisation. Starting more sessions and enjoying them more are separate questions.']
    ],links:[['Read the framework','https://github.com/icyNatural/language-execution-framework']]
  },
  {
    id:'energy', title:'What gets lost in a single readiness score?', topic:'Modeling', type:'Interface study', project:'Energy Engine', color:'#bce0ad',
    lead:'Two days can share a wake time and feel completely different. I want a dashboard that makes the assumptions behind a score easy to see.',
    sections:[
      ['What’s public','The public version of Energy Engine is a static dashboard. It illustrates how I display time awake, naps and changes across a day. The local timing code is separate.'],
      ['How I’d check the design','Sketch two days with the same wake time and different nap histories. Cover the summary score. Can a reader point to the inputs that differ and explain which ones are estimates?'],
      ['What it can show','This is a question about how people read a model. The interface supplies no evidence that a score measures physical recovery or predicts performance.']
    ],links:[['View the static demo','https://icynatural.github.io/Energy_Engine/'],['Source','https://github.com/icyNatural/Energy_Engine']]
  }
]

const $ = s => document.querySelector(s)
const num = n => String(n+1).padStart(3,'0')
const canvas = $('#wave'), context = canvas.getContext('2d')
const tau = Math.PI*2
let p=3, q=2
function plot(){
  const w=canvas.clientWidth, h=canvas.clientHeight
  if(!w || !h) return
  const d=Math.min(2.5,window.devicePixelRatio||1)
  canvas.width=Math.round(w*d)
  canvas.height=Math.round(h*d)
  const c=context
  c.scale(d,d)
  c.translate(w/2,h/2)
  c.strokeStyle='#88b9ce42'
  c.setLineDash([3,6])
  c.beginPath()
  c.moveTo(-w/2,0);c.lineTo(w/2,0);c.moveTo(0,-h/2);c.lineTo(0,h/2)
  c.stroke()
  c.setLineDash([])
  c.rotate(-.135)
  const gradient=c.createLinearGradient(-w*.33,h*.37,w*.34,-h*.37)
  gradient.addColorStop(0,'#7692ff')
  gradient.addColorStop(.4,'#5bc9fb')
  gradient.addColorStop(.75,'#69edda')
  gradient.addColorStop(1,'#cdfff1')
  const trace=(s)=>{
    c.beginPath()
    for(let j=0;j<=820;j++){
      const t=j/820*tau
      const x=w*.406*Math.sin(q*t+s*.32)
      const y=-h*.378*Math.sin(p*t+Math.PI/4-s*.34)
      c.lineTo(x*(1+s*.095),y*(1+s*.075))
    }
    c.stroke()
  }
  c.strokeStyle=gradient
  c.globalCompositeOperation='lighter'
  c.globalAlpha=.085;c.lineWidth=9
  for(let i=-5;i<=5;i++)trace(i/5)
  c.globalAlpha=.45;c.lineWidth=.65
  for(let j=-32;j<=32;j++)trace(j/32)
  c.globalAlpha=1;c.lineWidth=1.6;c.shadowColor='#62d7fc';c.shadowBlur=10
  trace(0)
}
new ResizeObserver(plot).observe(canvas)
let audio,active
const listen=$('#hear')
function stop(){
  if(!active)return
  const {gain,tones}=active,t=audio.currentTime
  gain.gain.cancelScheduledValues(t)
  gain.gain.setTargetAtTime(0,t,.015)
  tones.forEach(o=>o.stop(t+.1))
  active=null
  listen.setAttribute('aria-pressed','false')
  $('#hear span').textContent='Listen'
}
function start(){
  const gain=audio.createGain(),t=audio.currentTime
  gain.gain.value=0
  gain.connect(audio.destination)
  const tones=[220,220*p/q].map((hz,i)=>{
    const osc=audio.createOscillator()
    osc.frequency.value=hz
    if(i)osc.setPeriodicWave(audio.createPeriodicWave([0,Math.SQRT1_2],[0,Math.SQRT1_2],{disableNormalization:true}))
    osc.connect(gain)
    osc.start(t+.01)
    return osc
  })
  gain.gain.setTargetAtTime(.065,t+.01,.025)
  active={gain,tones}
  listen.setAttribute('aria-pressed','true')
  $('#hear span').textContent='Stop'
}
listen.onclick=async()=>{
  if(active)return stop()
  try{
    audio??=new (window.AudioContext||window.webkitAudioContext)()
    await audio.resume()
    if(!active&&!document.hidden)start()
  }catch{$('#msg').textContent='Audio unavailable. Try a browser with Web Audio.'}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
window.addEventListener('pagehide',stop)
for(const btn of document.querySelectorAll('#ratios button')){
  btn.onclick=()=>{
    const pair=btn.textContent.split(':').map(Number)
    p=pair[0];q=pair[1]
    for(const el of btn.parentNode.children)el.setAttribute('aria-pressed',String(btn===el))
    $('#freq').textContent='220 + '+Number((220*p/q).toFixed(2))+' Hz'
    canvas.setAttribute('aria-label','Lissajous curve for a '+p+' to '+q+' frequency ratio')
    plot()
    if(active){stop();start()}
  }
}
function glyph(n,color){
  let lines=''
  for(let k=0;k<15;k++){
    const a=k/14
    let path=''
    for(let j=0;j<=180;j++){
      let t=j/180*tau, u=(j-90)/90
      const [x,y]=[
        [40*Math.sin(2*t+.4*a),24*Math.sin(3*t+.9-.5*a)],
        [47*u,24*Math.cos(13*u+a*2)*Math.exp(-3*u*u)*(1-.6*a)],
        [32*Math.cos(t)+11*Math.sin(4*t+a*4),22*Math.sin(t)+6*Math.cos(4*t+a*4)],
        [38*Math.cos(t)*Math.cos(a*3)-11*Math.sin(t)*Math.sin(a*3),24*Math.cos(t)*Math.sin(a*3)+10*Math.sin(t)*Math.cos(a*3)],
        [46*u,14*Math.sin(4*u+a*4)+13*(a-.5)],
        [46*u,18*a*Math.cos(6*u)+9*Math.sin(3*u)]
      ][n%6]
      path+=(j?'L':'M')+(52+x).toFixed(1)+' '+(34+y).toFixed(1)
    }
    lines+='<path d="'+path+'"/>'
  }
  return '<svg aria-hidden="true" viewBox="0 0 104 68" fill="none" stroke="'+color+'" stroke-opacity=".78" stroke-width=".62">'+lines+'</svg>'
}
const filter=$('#filter'), list=$('#list'),modal=$('#entry')
for(const topic of new Set(entries.map(x=>x.topic)))filter.add(new Option(topic,topic))
const rows=entries.map((x,n)=>'<a class="row" href="#'+x.id+'"><span class="index">'+num(n)+'</span>'+glyph(n,x.color)+'<div class="details"><h3>'+x.title+'</h3><p>'+x.project+' &nbsp;·&nbsp; '+x.topic+'</p></div><span class="tag">'+x.type+'</span><span class="arrow">↗</span></a>')
function render(){list.innerHTML=rows.filter((_,n)=>!filter.value||entries[n].topic===filter.value).join('')}
filter.onchange=render
render()
function route(){
  const n=entries.findIndex(x=>location.hash==='#'+x.id)
  if(n<0){
    if(modal.open)modal.close()
    const target=document.getElementById(location.hash.slice(1))
    if(target)target.scrollIntoView()
    return
  }
  if(n!==0)stop()
  const x=entries[n]
  $('article').innerHTML='<div class="mono">'+num(n)+' &nbsp; / &nbsp; '+x.type+' &nbsp; / &nbsp; '+x.topic+'</div><h2 id="entrytitle">'+x.title+'</h2><p>'+x.lead+'</p>'+x.sections.map(([h,b])=>'<h3>'+h+'</h3><p>'+b+'</p>').join('')+x.links.map(([label,url])=>'<a href="'+url+'">'+label+' ↗</a>').join('')
  document.title=x.title+' — Icy Clear Research'
  $('#copy').textContent='Copy link'
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);$('#copy').textContent='Link copied'}
  catch{$('#copy').textContent='Copy from address bar'}
}
$('#close').onclick=()=>modal.close()
modal.addEventListener('close',()=>{
  if(entries.some(x=>'#'+x.id===location.hash))history.replaceState(null,'',location.pathname+location.search)
  document.title='Icy Clear Research — Chad Hamilton'
})
modal.addEventListener('click',e=>{
  if(e.target!==modal)return
  const r=modal.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
})
window.addEventListener('hashchange',route)
route()
