import { useState, useEffect } from "react";

const CUN_LOGO = "data:image/png;base64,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";

const c = {
  // Paleta: siena, ocre, crema, pergamino
  p1:  "#B5541E",   // siena quemada — primario
  p2:  "#CC6B30",   // terracota media
  p3:  "#E08B5A",   // terracota clara
  acc: "#C9922A",   // ocre dorado
  acc2:"#E6B84A",   // ocre claro
  bg:  "#FDF6EE",   // pergamino muy suave
  bg2: "#F5EAD8",   // crema arena
  bg3: "#EDD9BC",   // arena media
  card:"#FFFCF7",   // blanco cálido
  t1:  "#2E1A08",   // marrón muy oscuro
  t2:  "#6B3D18",   // marrón medio
  t3:  "#A07040",   // marrón claro
  ok:  "#3A7A4A",   // verde oliva
  warn:"#B87020",   // ámbar
  err: "#B03020",   // rojo ladrillo
  lav: "#8A6EA0",   // lavanda
};

function Splash({ onNext }) {
  useEffect(() => { const t = setTimeout(onNext, 2600); return () => clearTimeout(t); }, []);
  return (
    <div style={{ minHeight:844, background:`linear-gradient(165deg, #7A2E08 0%, ${c.p1} 40%, ${c.p2} 70%, ${c.acc} 100%)`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:40, position:"relative", overflow:"hidden" }}>
      {/* anillos decorativos */}
      {[120,200,300,420].map((s,i)=>(
        <div key={i} style={{ position:"absolute", width:s, height:s, borderRadius:"50%", border:`1px solid rgba(255,220,160,${0.12-i*0.025})`, top:"50%", left:"50%", transform:"translate(-50%,-50%)" }}/>
      ))}
      {/* destello cálido superior */}
      <div style={{ position:"absolute", top:-60, left:"50%", transform:"translateX(-50%)", width:300, height:200, borderRadius:"50%", background:"radial-gradient(ellipse, rgba(255,200,100,0.18) 0%, transparent 70%)" }}/>

      <div style={{ background:"white", borderRadius:22, padding:"14px 22px", marginBottom:34, boxShadow:"0 10px 40px rgba(80,30,0,0.3)" }}>
        <img src={CUN_LOGO} alt="CUN Cancer Center" style={{ height:52, display:"block" }}/>
      </div>
      <h1 style={{ color:"white", fontSize:48, fontWeight:900, margin:0, letterSpacing:"-1px", fontFamily:"Georgia,serif", textShadow:"0 2px 20px rgba(0,0,0,0.3)" }}>CONTIGO</h1>
      <p style={{ color:"rgba(255,230,180,0.85)", fontSize:13, marginTop:10, letterSpacing:"0.12em", textAlign:"center" }}>TU ACOMPAÑANTE DURANTE EL TRATAMIENTO</p>
      <div style={{ position:"absolute", bottom:60, display:"flex", gap:8 }}>
        {[1,0,0].map((a,i)=>( <div key={i} style={{ width:a?28:8, height:8, borderRadius:4, background:`rgba(255,230,180,${a?0.9:0.35})` }}/> ))}
      </div>
    </div>
  );
}

function Login({ onPaciente, onCuidador }) {
  const [who, setWho] = useState("paciente");
  const opts = [
    { id:"paciente", icon:"🧑‍⚕️", label:"Soy paciente" },
    { id:"cuidador", icon:"🤝",    label:"Soy cuidador/a" },
    { id:"prof",     icon:"👨‍⚕️", label:"Soy profesional sanitario" },
  ];
  return (
    <div style={{ minHeight:844, background:c.bg }}>
      <div style={{ background:`linear-gradient(160deg,#7A2E08,${c.p1},${c.p2})`, padding:"52px 28px 40px", borderBottomLeftRadius:44, borderBottomRightRadius:44, textAlign:"center" }}>
        <div style={{ background:"white", borderRadius:16, padding:"10px 20px", display:"inline-block", marginBottom:18, boxShadow:"0 6px 24px rgba(80,30,0,0.2)" }}>
          <img src={CUN_LOGO} alt="CUN" style={{ height:42, display:"block" }}/>
        </div>
        <h1 style={{ color:"white", fontSize:32, fontWeight:900, margin:"0 0 4px", fontFamily:"Georgia,serif", letterSpacing:"-0.5px" }}>CONTIGO</h1>
        <p style={{ color:"rgba(255,225,175,0.82)", fontSize:14, marginTop:6 }}>¿Cómo puedo ayudarte hoy?</p>
      </div>

      <div style={{ padding:"26px 22px" }}>
        <p style={{ color:c.t2, fontSize:14, fontWeight:700, marginBottom:12 }}>¿Quién eres?</p>
        {opts.map(o=>(
          <button key={o.id} onClick={()=>setWho(o.id)} style={{ width:"100%", padding:"15px 18px", borderRadius:16, border:"none", fontSize:15, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:12, marginBottom:10, background: who===o.id ? `linear-gradient(135deg,${c.p1},${c.p2})` : c.card, color: who===o.id ? "white" : c.t1, boxShadow: who===o.id ? `0 6px 22px ${c.p1}55` : `0 2px 10px rgba(80,30,0,0.07)` }}>
            <span style={{ fontSize:24 }}>{o.icon}</span><span>{o.label}</span>
            {who===o.id && <span style={{ marginLeft:"auto" }}>✓</span>}
          </button>
        ))}

        {who==="cuidador" && (
          <div style={{ background:c.bg2, border:`1px solid ${c.acc}50`, borderRadius:14, padding:"13px 15px", marginBottom:14 }}>
            <p style={{ color:c.t2, fontWeight:700, fontSize:12, margin:"0 0 3px" }}>🔐 Acceso independiente para cuidadores</p>
            <p style={{ color:c.t3, fontSize:12, margin:0, lineHeight:1.6 }}>Tendrás tu propio perfil vinculado al paciente, con acceso a su agenda y estado general.</p>
          </div>
        )}

        <div style={{ background:c.card, borderRadius:13, padding:"13px 16px", marginBottom:10, border:`2px solid ${c.bg3}`, display:"flex", alignItems:"center", gap:10 }}>
          <span>📧</span><span style={{ color:c.t3, fontSize:15 }}>correo@ejemplo.com</span>
        </div>
        <div style={{ background:c.card, borderRadius:13, padding:"13px 16px", marginBottom:22, border:`2px solid ${c.bg3}`, display:"flex", alignItems:"center", gap:10 }}>
          <span>🔒</span><span style={{ color:c.t3, fontSize:15 }}>••••••••</span>
        </div>
        <button onClick={()=>who==="cuidador"?onCuidador():onPaciente()} style={{ width:"100%", padding:"17px", borderRadius:16, border:"none", fontSize:17, fontWeight:800, cursor:"pointer", background:`linear-gradient(135deg,${c.p1},${c.p2})`, color:"white", boxShadow:`0 8px 28px ${c.p1}50` }}>
          Entrar
        </button>
        <p style={{ textAlign:"center", color:c.t3, fontSize:13, marginTop:14 }}>¿Primera vez? <span style={{ color:c.p1, fontWeight:700 }}>Regístrate aquí</span></p>
      </div>
    </div>
  );
}

function LoginCuidador({ onLogin, goBack }) {
  return (
    <div style={{ minHeight:844, background:c.bg }}>
      <div style={{ background:`linear-gradient(160deg,#7A5010,${c.acc})`, padding:"50px 28px 38px", borderBottomLeftRadius:44, borderBottomRightRadius:44, textAlign:"center", position:"relative" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", position:"absolute", top:50, left:22 }}>←</button>
        <div style={{ background:"white", borderRadius:14, padding:"9px 18px", display:"inline-block", marginBottom:16 }}>
          <img src={CUN_LOGO} alt="CUN" style={{ height:38, display:"block" }}/>
        </div>
        <h2 style={{ color:"white", fontSize:23, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>Área de Cuidadores</h2>
        <p style={{ color:"rgba(255,235,185,0.84)", fontSize:14, marginTop:6 }}>Un espacio pensado para quienes cuidan</p>
      </div>
      <div style={{ padding:"26px 22px" }}>
        <div style={{ background:c.bg2, border:`1px solid ${c.acc}45`, borderRadius:20, padding:"18px", marginBottom:20 }}>
          <p style={{ fontSize:24, margin:"0 0 9px" }}>🌸</p>
          <p style={{ color:c.t1, fontWeight:700, fontSize:15, margin:"0 0 5px" }}>Tu acceso es privado e independiente</p>
          <p style={{ color:c.t2, fontSize:13, margin:0, lineHeight:1.6 }}>Tienes un perfil propio vinculado al paciente. Podrás ver su agenda, recibir alertas y acceder a recursos de cuidado.</p>
        </div>
        <div style={{ background:"#EEF2F0", borderRadius:12, padding:"11px 14px", marginBottom:18, display:"flex", gap:8 }}>
          <span>ℹ️</span>
          <p style={{ color:c.t2, fontSize:12, margin:0, lineHeight:1.5 }}>¿Primera vez? El paciente debe invitarte desde su perfil para vincularte.</p>
        </div>
        <div style={{ background:c.card, borderRadius:12, padding:"13px 16px", marginBottom:10, border:`2px solid ${c.bg3}`, display:"flex", alignItems:"center", gap:10 }}>
          <span>📧</span><span style={{ color:c.t3 }}>tu-correo@ejemplo.com</span>
        </div>
        <div style={{ background:c.card, borderRadius:12, padding:"13px 16px", marginBottom:22, border:`2px solid ${c.bg3}`, display:"flex", alignItems:"center", gap:10 }}>
          <span>🔒</span><span style={{ color:c.t3 }}>••••••••</span>
        </div>
        <button onClick={onLogin} style={{ width:"100%", padding:"17px", borderRadius:16, border:"none", fontSize:16, fontWeight:800, cursor:"pointer", background:`linear-gradient(135deg,#7A5010,${c.acc})`, color:"white", boxShadow:`0 8px 28px ${c.acc}55` }}>
          Entrar como cuidador/a
        </button>
      </div>
    </div>
  );
}

function HomeCuidador() {
  const items = [
    { icon:"📅", title:"Agenda del paciente",      desc:"Citas, tratamientos y analíticas",       bg:c.bg2 },
    { icon:"📋", title:"Síntomas recientes",        desc:"Último registro: hoy · Estado leve ✅",  bg:"#E6F0E8" },
    { icon:"🏥", title:"Sala de espera",            desc:"Seguimiento en tiempo real",             bg:"#EBE8F5" },
    { icon:"📚", title:"Guías para cuidadores",     desc:"Cómo ayudar en casa",                   bg:c.bg2 },
    { icon:"🧘", title:"Tu bienestar",              desc:"Recursos de autocuidado para ti también",bg:"#E6F0E8" },
    { icon:"💬", title:"Contactar con el equipo",   desc:"Mensajes al equipo de la CUN",          bg:"#EBE8F5" },
  ];
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(135deg,#7A5010,${c.acc},${c.acc2})`, padding:"24px 24px 42px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:170, height:170, borderRadius:"50%", background:"rgba(255,235,160,0.08)" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <p style={{ color:"rgba(255,235,170,0.75)", fontSize:13, margin:0 }}>Bienvenida, Laura 🤝</p>
            <h1 style={{ color:"white", fontSize:21, fontWeight:900, margin:"3px 0 0", fontFamily:"Georgia,serif" }}>Área de Cuidadores</h1>
          </div>
          <div style={{ background:"rgba(255,255,255,0.22)", borderRadius:10, padding:"5px 11px" }}>
            <p style={{ color:"white", fontSize:11, fontWeight:700, margin:0 }}>👤 María</p>
          </div>
        </div>
        <div style={{ background:"rgba(255,255,255,0.18)", borderRadius:16, padding:"13px 16px", marginTop:18, border:"1px solid rgba(255,235,160,0.3)" }}>
          <p style={{ color:"rgba(255,235,170,0.72)", fontSize:11, margin:"0 0 3px" }}>Próxima cita de María</p>
          <p style={{ color:"white", fontSize:14, fontWeight:700, margin:0 }}>💉 Quimioterapia · Jueves 13 mar · 10:30h</p>
        </div>
      </div>
      <div style={{ padding:"18px" }}>
        {items.map((item,i)=>(
          <div key={i} style={{ background:c.card, borderRadius:16, padding:"16px", marginBottom:10, boxShadow:"0 3px 14px rgba(80,30,0,0.07)", display:"flex", alignItems:"center", gap:14, cursor:"pointer" }}>
            <div style={{ width:46, height:46, borderRadius:13, background:item.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{item.icon}</div>
            <div>
              <p style={{ margin:0, fontWeight:700, fontSize:14, color:c.t1 }}>{item.title}</p>
              <p style={{ margin:"2px 0 0", fontSize:12, color:c.t3 }}>{item.desc}</p>
            </div>
            <span style={{ marginLeft:"auto", color:c.t3, fontSize:18 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Home({ navigate }) {
  const mods = [
    { id:"sala_espera",      icon:"🏥", label:"Sala de
Espera",       bg:c.bg2 },
    { id:"sintomas",         icon:"📋", label:"Mis
Síntomas",         bg:"#F5E4E4" },
    { id:"bienestar",        icon:"🌿", label:"Espacio de
Bienestar", bg:"#E4F0E6" },
    { id:"agenda",           icon:"📅", label:"Mi
Agenda",            bg:c.bg2 },
    { id:"estado_emocional", icon:"💙", label:"Estado
Emocional",     bg:"#EDE8F5" },
    { id:"comunidad",        icon:"👥", label:"Comunidad",             bg:c.bg3 },
    { id:"motivacion",       icon:"⭐", label:"Mi Reto
Diario",       bg:c.bg2 },
  ];
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(140deg,#7A2E08,${c.p1},${c.p2})`, padding:"20px 22px 46px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:180, height:180, borderRadius:"50%", background:"rgba(255,200,100,0.07)" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <img src={CUN_LOGO} alt="CUN" style={{ height:27, background:"white", borderRadius:7, padding:"3px 9px" }}/>
          <div style={{ width:40, height:40, borderRadius:"50%", background:"rgba(255,220,160,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, cursor:"pointer" }}>🔔</div>
        </div>
        <p style={{ color:"rgba(255,225,170,0.75)", fontSize:13, margin:0 }}>Hola, María 👋</p>
        <h1 style={{ color:"white", fontSize:23, fontWeight:900, margin:"3px 0 0", fontFamily:"Georgia,serif" }}>¿Cómo estás hoy?</h1>
        <div style={{ background:"rgba(255,220,150,0.18)", borderRadius:16, padding:"13px 16px", marginTop:16, border:"1px solid rgba(255,220,150,0.25)", display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:24 }}>💉</span>
          <div>
            <p style={{ color:"rgba(255,220,150,0.72)", fontSize:11, margin:0 }}>Próximo tratamiento</p>
            <p style={{ color:"white", fontSize:14, fontWeight:700, margin:"2px 0 0" }}>Quimioterapia · Jueves 13 mar · 10:30h</p>
          </div>
          <div style={{ marginLeft:"auto", background:`${c.acc}CC`, color:"white", borderRadius:9, padding:"3px 10px", fontSize:11, fontWeight:700 }}>2 días</div>
        </div>
      </div>

      <div style={{ padding:"18px 18px 0", marginTop:-14 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          {mods.map(m=>(
            <button key={m.id} onClick={()=>navigate(m.id)} style={{ background:c.card, border:"none", borderRadius:20, padding:"18px 14px", cursor:"pointer", textAlign:"left", boxShadow:"0 3px 16px rgba(80,30,0,0.08)", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", bottom:-8, right:-8, width:55, height:55, borderRadius:"50%", background:m.bg }}/>
              <div style={{ width:44, height:44, borderRadius:13, background:m.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:9 }}>{m.icon}</div>
              <p style={{ color:c.t1, fontSize:13, fontWeight:700, margin:0, whiteSpace:"pre-line", lineHeight:1.35 }}>{m.label}</p>
            </button>
          ))}
        </div>
      </div>
      <div style={{ height:16 }}/>
    </div>
  );
}

function SalaEspera({ goBack }) {
  const [status, setStatus] = useState("prep");
  const estados = [
    { id:"prep",   label:"En preparación", icon:"⏳", color:c.warn,  desc:"Tu medicación está siendo preparada en farmacia", t:"~25 min" },
    { id:"prox",   label:"Turno próximo",  icon:"🔔", color:"#2E7090",desc:"Te llamaremos en aproximadamente 5 minutos", t:"~5 min" },
    { id:"listo",  label:"¡Es tu turno!",  icon:"✅", color:c.ok,    desc:"Dirígete a la cabina número 3" },
  ];
  const actual = estados.find(e=>e.id===status);
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(135deg,#7A2E08,${c.p1})`, padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>🏥 Sala de Espera Virtual</h2>
        <p style={{ color:"rgba(255,220,160,0.75)", fontSize:13, marginTop:3 }}>CUN · Unidad de Oncología Médica</p>
      </div>
      <div style={{ padding:"20px 18px" }}>
        <div style={{ background:`${actual.color}12`, border:`2px solid ${actual.color}35`, borderRadius:24, padding:"30px 22px", textAlign:"center", marginBottom:14 }}>
          <div style={{ fontSize:58, marginBottom:10 }}>{actual.icon}</div>
          <h3 style={{ color:actual.color, fontSize:22, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>{actual.label}</h3>
          <p style={{ color:c.t2, fontSize:14, marginTop:6 }}>{actual.desc}</p>
          {actual.t && (
            <div style={{ marginTop:14, background:c.card, borderRadius:12, padding:"11px 20px", display:"inline-flex", alignItems:"center", gap:8 }}>
              <span>⏱</span><span style={{ color:c.t1, fontWeight:700, fontSize:18 }}>{actual.t}</span>
            </div>
          )}
        </div>
        <div style={{ background:c.bg2, borderRadius:14, padding:"13px 15px", marginBottom:14 }}>
          <p style={{ color:c.t2, fontWeight:700, fontSize:12, margin:"0 0 3px" }}>📱 ¿Cómo funciona el aviso?</p>
          <p style={{ color:c.t2, fontSize:12, margin:0, lineHeight:1.65 }}>El equipo de enfermería de la CUN actualiza tu estado desde el hospital. Recibirás una notificación automática en tu móvil cuando sea tu turno.</p>
        </div>
        <div style={{ background:c.card, borderRadius:16, padding:"14px", boxShadow:"0 3px 14px rgba(80,30,0,0.07)" }}>
          <p style={{ color:c.t3, fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Simular avisos del hospital</p>
          {estados.map(e=>(
            <button key={e.id} onClick={()=>setStatus(e.id)} style={{ width:"100%", padding:"11px 14px", borderRadius:11, border:"none", background:status===e.id ? e.color : c.bg2, color:status===e.id?"white":c.t1, marginBottom:7, fontSize:13, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
              <span>{e.icon}</span>{e.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const SINT = [
  { id:"fiebre", icon:"🌡️", label:"Fiebre", niveles:["Sin fiebre","Leve (37–38°)","Alta (> 38°)"],
    inst:[null,
      { tipo:"leve",    txt:"Controla la temperatura cada 4 horas. Mantente hidratada y descansa.", consejo:"Paños frescos en frente y nuca. Evita el frío directo." },
      { tipo:"urgente", txt:"En oncología, fiebre >38° es una urgencia. Llama ahora a la CUN.",    consejo:"No tomes antitérmicos sin consultar: pueden enmascarar síntomas.", tel:"948 25 54 00 · CUN Urgencias Oncología" },
    ]},
  { id:"dolor", icon:"😣", label:"Dolor", niveles:["Sin dolor","Leve","Moderado","Intenso"],
    inst:[null,
      { tipo:"leve",    txt:"Anota dónde y cuándo aparece para comentarlo en tu próxima visita.", consejo:"El calor suave puede aliviar dolores musculares leves." },
      { tipo:"alerta",  txt:"Contacta con tu equipo de la CUN hoy para revisar la pauta analgésica.", consejo:"Describe el dolor: tipo, localización, duración e intensidad del 1 al 10.", tel:"948 25 54 00 · Consulta Oncología CUN" },
      { tipo:"urgente", txt:"Dolor intenso requiere atención inmediata. Llama a la CUN.", consejo:"Si tienes morfina de rescate prescrita, este puede ser el momento de usarla.", tel:"948 25 54 00 · Urgencias / Unidad del Dolor CUN" },
    ]},
  { id:"nauseas", icon:"🤢", label:"Náuseas / Vómitos", niveles:["Sin náuseas","Leves","Con vómitos"],
    inst:[null,
      { tipo:"leve",   txt:"Come poco y frecuente. Los alimentos fríos suelen tolerarse mejor.", consejo:"El jengibre (infusión, galletas) puede ayudar. Evita olores fuertes." },
      { tipo:"alerta", txt:"Si llevas más de 12h con vómitos o no puedes tomar medicación, llama.", consejo:"Sorbos pequeños de agua fría o suero oral. Reposa incorporada a 45°.", tel:"948 25 54 00 · Enfermería Oncología CUN" },
    ]},
  { id:"fatiga", icon:"😴", label:"Fatiga", niveles:["Normal","Cansancio leve","Muy agotada"],
    inst:[null,
      { tipo:"leve",   txt:"Planifica el día con descansos programados. La fatiga es muy frecuente.", consejo:"Caminar 10–15 min al día reduce la fatiga oncológica a medio plazo." },
      { tipo:"alerta", txt:"Fatiga muy intensa puede indicar anemia tratable. Contacta con la CUN.", consejo:"Prioriza actividades esenciales. Acepta ayuda: es gestionar tu energía.", tel:"948 25 54 00 · Consulta Oncología CUN" },
    ]},
  { id:"apetito", icon:"🍽️", label:"Apetito", niveles:["Normal","Reducido","Sin apetito"],
    inst:[null,
      { tipo:"leve",   txt:"Haz 5–6 comidas pequeñas en vez de 3 grandes. Prioriza proteínas.", consejo:"Los batidos enriquecidos son una buena opción cuando el sólido no apetece." },
      { tipo:"alerta", txt:"Si llevas más de 2 días sin apenas comer, informa a tu equipo de la CUN.", consejo:"Anota qué alimentos toleras mejor para comentarlo con la nutricionista.", tel:"948 25 54 00 · Nutrición Clínica CUN" },
    ]},
  { id:"piel", icon:"🖐️", label:"Piel", niveles:["Normal","Irritación leve","Lesiones"],
    inst:[null,
      { tipo:"leve",   txt:"Usa crema hidratante sin perfume (urea 5–10%) dos veces al día.", consejo:"Ropa de algodón suave sin etiquetas. Jabón pH neutro, sin sulfatos." },
      { tipo:"alerta", txt:"Las lesiones relacionadas con el tratamiento necesitan revisión en la CUN.", consejo:"No apliques nada nuevo sin consultar. Fotografía las lesiones para el médico.", tel:"948 25 54 00 · Dermatología Oncológica CUN" },
    ]},
];

function Sintomas({ goBack }) {
  const [sel, setSel] = useState({});
  const [res, setRes] = useState(null);
  const evaluar = () => {
    let triaje = "leve";
    if (sel["fiebre"]>=2 || Object.values(sel).some(v=>v===3)) triaje="urgente";
    else if (Object.values(sel).some(v=>v===2)) triaje="alerta";
    const inst = SINT.filter(s=>sel[s.id]>0).map(s=>({...s.inst[sel[s.id]], sintoma:s.label, icon:s.icon})).filter(Boolean);
    setRes({ triaje, inst });
  };
  const meta = {
    leve:    { color:c.ok,   bg:"#E6F0E8", icon:"✅", tit:"Síntomas leves — estás bien" },
    alerta:  { color:c.warn, bg:"#F5EDD8", icon:"⚠️", tit:"Consulta recomendada hoy" },
    urgente: { color:c.err,  bg:"#F5E4E4", icon:"🚨", tit:"Contacta ahora con la CUN" },
  };
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(135deg,#7A2E08,${c.p1})`, padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>📋 Diario de Síntomas</h2>
        <p style={{ color:"rgba(255,220,160,0.75)", fontSize:13, marginTop:3 }}>{new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}</p>
      </div>
      <div style={{ padding:"18px" }}>
        {!res ? (
          <>
            <p style={{ color:c.t2, fontSize:13, marginBottom:14, lineHeight:1.65 }}>¿Cómo te encuentras hoy? Marca tu nivel en cada síntoma.</p>
            {SINT.map(s=>(
              <div key={s.id} style={{ background:c.card, borderRadius:16, padding:"14px", marginBottom:10, boxShadow:"0 3px 14px rgba(80,30,0,0.07)" }}>
                <p style={{ color:c.t1, fontWeight:700, fontSize:14, margin:"0 0 10px" }}>{s.icon} {s.label}</p>
                <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                  {s.niveles.map((n,i)=>{
                    const isSel = sel[s.id]===i;
                    const bc = i===0 ? c.ok : i===s.niveles.length-1 ? c.err : c.warn;
                    return <button key={i} onClick={()=>setSel(p=>({...p,[s.id]:i}))} style={{ padding:"7px 12px", borderRadius:10, border:`2px solid ${isSel?bc:c.bg3}`, background:isSel?bc:c.card, color:isSel?"white":c.t2, fontSize:12, fontWeight:600, cursor:"pointer" }}>{n}</button>;
                  })}
                </div>
              </div>
            ))}
            <button onClick={evaluar} style={{ width:"100%", padding:"17px", borderRadius:16, border:"none", fontSize:16, fontWeight:800, cursor:"pointer", background:`linear-gradient(135deg,${c.p1},${c.p2})`, color:"white", boxShadow:`0 7px 24px ${c.p1}45`, marginTop:4 }}>
              Evaluar mis síntomas 🔍
            </button>
          </>
        ) : (
          <>
            <div style={{ background:meta[res.triaje].bg, border:`2px solid ${meta[res.triaje].color}30`, borderRadius:20, padding:"24px", textAlign:"center", marginBottom:18 }}>
              <div style={{ fontSize:46, marginBottom:8 }}>{meta[res.triaje].icon}</div>
              <h3 style={{ color:meta[res.triaje].color, fontSize:19, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>{meta[res.triaje].tit}</h3>
            </div>
            {res.inst.map((ins,i)=>(
              <div key={i} style={{ background:c.card, borderRadius:16, padding:"16px", marginBottom:10, boxShadow:"0 3px 14px rgba(80,30,0,0.07)", borderLeft:`4px solid ${ins.tipo==="urgente"?c.err:ins.tipo==="alerta"?c.warn:c.ok}` }}>
                <p style={{ fontWeight:700, fontSize:14, color:c.t1, margin:"0 0 6px" }}>{ins.icon} {ins.sintoma}</p>
                <p style={{ color:c.t2, fontSize:13, margin:"0 0 8px", lineHeight:1.65 }}>{ins.txt}</p>
                <div style={{ background:c.bg2, borderRadius:10, padding:"10px 13px", marginBottom:ins.tel?8:0 }}>
                  <p style={{ color:c.t2, fontSize:12, margin:0, lineHeight:1.65 }}><span style={{ fontWeight:700, color:c.p1 }}>💡 Consejo de enfermería: </span>{ins.consejo}</p>
                </div>
                {ins.tel && (
                  <div style={{ background:"#F5E4E4", borderRadius:10, padding:"10px 13px", border:`1px solid ${c.err}25` }}>
                    <p style={{ color:c.err, fontWeight:700, fontSize:12, margin:0 }}>📞 {ins.tel}</p>
                  </div>
                )}
              </div>
            ))}
            <button onClick={()=>{setRes(null);setSel({});}} style={{ width:"100%", padding:"15px", borderRadius:13, border:`2px solid ${c.p1}`, background:c.card, color:c.p1, fontSize:14, fontWeight:700, cursor:"pointer", marginTop:4 }}>Nuevo registro</button>
          </>
        )}
      </div>
    </div>
  );
}

function Bienestar({ goBack }) {
  const [cat, setCat] = useState(null);
  const cats = [
    { id:"nut", icon:"🥗", label:"Nutrición Oncológica", color:c.ok,   items:["Recetas para náuseas","Alimentos para la energía","Hidratación","Manejo de mucositis"] },
    { id:"fis", icon:"🧘", label:"Fisio-Oncología",      color:"#2E7090",items:["Ejercicios suaves 🎥","Movilidad articular","Manejo de fatiga","Caminar con seguridad"] },
    { id:"psi", icon:"🧠", label:"Psico-Oncología",      color:c.lav,  items:["Respiración guiada 🎥","Meditación 5 min 🎥","Manejo del miedo","Gestión de ansiedad"] },
    { id:"inf", icon:"📖", label:"Información General",  color:c.acc,  items:["Mi tipo de tratamiento","Efectos secundarios","Preguntas frecuentes","Glosario médico"] },
  ];
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:"linear-gradient(135deg,#1A6B3A,#2E9E5A)", padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>🌿 Espacio de Bienestar</h2>
        <p style={{ color:"rgba(210,240,210,0.85)", fontSize:13, marginTop:3 }}>Contenido revisado por el equipo de la CUN</p>
      </div>
      <div style={{ padding:"18px" }}>
        {!cat ? cats.map(ct=>(
          <button key={ct.id} onClick={()=>setCat(ct)} style={{ width:"100%", background:c.card, border:"none", borderRadius:18, padding:"18px", cursor:"pointer", textAlign:"left", boxShadow:"0 3px 14px rgba(80,30,0,0.07)", marginBottom:10, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:50, height:50, borderRadius:14, background:ct.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:25 }}>{ct.icon}</div>
            <div>
              <p style={{ margin:0, fontWeight:700, fontSize:15, color:c.t1 }}>{ct.label}</p>
              <p style={{ margin:"3px 0 0", color:c.t3, fontSize:12 }}>{ct.items.length} recursos disponibles</p>
            </div>
            <span style={{ marginLeft:"auto", color:c.t3, fontSize:18 }}>›</span>
          </button>
        )) : (
          <div>
            <button onClick={()=>setCat(null)} style={{ background:"none", border:"none", color:"#2E9E5A", fontSize:15, fontWeight:700, cursor:"pointer", padding:"0 0 14px" }}>← Volver</button>
            <h3 style={{ color:c.t1, fontSize:19, fontWeight:800, margin:"0 0 14px", fontFamily:"Georgia,serif" }}>{cat.icon} {cat.label}</h3>
            {cat.items.map((item,i)=>(
              <div key={i} style={{ background:c.card, borderRadius:14, padding:"16px", marginBottom:8, boxShadow:"0 3px 14px rgba(80,30,0,0.07)", display:"flex", alignItems:"center", gap:12, cursor:"pointer" }}>
                <div style={{ width:40, height:40, borderRadius:11, background:cat.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:19 }}>{item.includes("🎥")?"🎥":"📄"}</div>
                <p style={{ margin:0, fontWeight:600, fontSize:14, color:c.t1 }}>{item.replace("🎥","").trim()}</p>
                <span style={{ marginLeft:"auto", color:c.t3 }}>›</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Agenda({ goBack }) {
  const evs = [
    { f:"11 Mar", h:"09:00", tip:"Analítica",                   ico:"🩸", col:c.err },
    { f:"13 Mar", h:"10:30", tip:"Quimioterapia · Sesión 5",    ico:"💉", col:c.p1  },
    { f:"13 Mar", h:"13:00", tip:"Revisión Dr. García",         ico:"👨‍⚕️",col:"#2E7090" },
    { f:"18 Mar", h:"11:00", tip:"TAC de control",              ico:"🔬", col:c.lav },
  ];
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(135deg,#7A2E08,${c.p1})`, padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>📅 Mi Agenda</h2>
        <p style={{ color:"rgba(255,220,160,0.75)", fontSize:13, marginTop:3 }}>CUN · Marzo 2026</p>
      </div>
      <div style={{ padding:"18px" }}>
        <div style={{ background:c.bg2, borderRadius:14, padding:"13px 15px", marginBottom:14, border:`1px solid ${c.acc}35` }}>
          <p style={{ color:c.t2, fontWeight:700, fontSize:13, margin:"0 0 3px" }}>⏰ Recordatorio activo</p>
          <p style={{ color:c.t2, fontSize:13, margin:0 }}>Analítica mañana a las 09:00 — Recuerda ir en ayunas</p>
        </div>
        {evs.map((e,i)=>(
          <div key={i} style={{ background:c.card, borderRadius:16, padding:"16px", marginBottom:8, boxShadow:"0 3px 14px rgba(80,30,0,0.07)", display:"flex", gap:12, alignItems:"center" }}>
            <div style={{ textAlign:"center", minWidth:44 }}>
              <p style={{ color:e.col, fontWeight:900, fontSize:13, margin:0 }}>{e.f}</p>
              <p style={{ color:c.t3, fontSize:11, margin:"2px 0 0" }}>{e.h}</p>
            </div>
            <div style={{ width:1, height:34, background:c.bg3 }}/>
            <div style={{ width:38, height:38, borderRadius:11, background:e.col+"16", display:"flex", alignItems:"center", justifyContent:"center", fontSize:19 }}>{e.ico}</div>
            <p style={{ margin:0, fontWeight:600, fontSize:13, color:c.t1 }}>{e.tip}</p>
          </div>
        ))}
        <button style={{ width:"100%", padding:"15px", borderRadius:14, border:"none", fontSize:14, fontWeight:700, cursor:"pointer", background:`linear-gradient(135deg,${c.acc},#A07018)`, color:"white", marginTop:6 }}>+ Añadir cita</button>
      </div>
    </div>
  );
}

function Emocional({ goBack }) {
  const [mood, setMood] = useState(null);
  const [saved, setSaved] = useState(false);
  const moods = [
    { id:"bien",    emoji:"🙂", label:"Bien",    col:c.ok   },
    { id:"regular", emoji:"😐", label:"Regular", col:c.warn },
    { id:"mal",     emoji:"🙁", label:"Mal",     col:c.err  },
  ];
  const reg = ["🙂","🙂","😐","🙁","🙂",null,null];
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:"linear-gradient(135deg,#5A3A7A,#8A6EA0)", padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>💙 Estado Emocional</h2>
        <p style={{ color:"rgba(230,215,245,0.82)", fontSize:13, marginTop:3 }}>Cómo te encuentras hoy</p>
      </div>
      <div style={{ padding:"18px" }}>
        {!saved ? (
          <div style={{ textAlign:"center", padding:"14px 0" }}>
            <p style={{ color:c.t2, fontSize:15, marginBottom:22 }}>¿Cómo te sientes hoy, María?</p>
            <div style={{ display:"flex", justifyContent:"center", gap:14 }}>
              {moods.map(m=>(
                <button key={m.id} onClick={()=>setMood(m.id)} style={{ background:mood===m.id?m.col:c.card, border:`3px solid ${mood===m.id?m.col:c.bg3}`, borderRadius:20, padding:"16px 18px", cursor:"pointer", boxShadow:mood===m.id?`0 7px 24px ${m.col}45`:`0 2px 12px rgba(80,30,0,0.08)`, transform:mood===m.id?"scale(1.08)":"scale(1)", transition:"all 0.2s" }}>
                  <div style={{ fontSize:38 }}>{m.emoji}</div>
                  <p style={{ margin:"7px 0 0", fontWeight:700, fontSize:12, color:mood===m.id?"white":c.t2 }}>{m.label}</p>
                </button>
              ))}
            </div>
            {mood && (
              <button onClick={()=>setSaved(true)} style={{ width:"100%", padding:"16px", borderRadius:14, border:"none", fontSize:15, fontWeight:800, cursor:"pointer", background:"linear-gradient(135deg,#5A3A7A,#8A6EA0)", color:"white", marginTop:26 }}>Guardar estado del día</button>
            )}
          </div>
        ) : (
          <div style={{ textAlign:"center", padding:"18px 0" }}>
            <div style={{ fontSize:54, marginBottom:12 }}>✨</div>
            <h3 style={{ color:c.t1, fontSize:19, fontWeight:800, fontFamily:"Georgia,serif" }}>¡Registrado!</h3>
          </div>
        )}
        <div style={{ background:c.card, borderRadius:16, padding:"16px", marginTop:10, boxShadow:"0 3px 14px rgba(80,30,0,0.07)" }}>
          <p style={{ color:c.t3, fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, margin:"0 0 12px" }}>Esta semana</p>
          <div style={{ display:"flex", justifyContent:"space-between" }}>
            {["L","M","X","J","V","S","D"].map((d,i)=>(
              <div key={d} style={{ textAlign:"center" }}>
                <p style={{ color:c.t3, fontSize:11, margin:"0 0 5px" }}>{d}</p>
                <div style={{ width:34, height:34, borderRadius:10, background:c.bg2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:reg[i]?19:12, color:c.t3 }}>{reg[i]||"·"}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background:"#EDE8F5", borderRadius:14, padding:"13px 15px", marginTop:10, border:`1px solid ${c.lav}30` }}>
          <p style={{ color:c.lav, fontWeight:700, fontSize:13, margin:"0 0 5px" }}>💜 Apoyo disponible en la CUN</p>
          <p style={{ color:c.t2, fontSize:13, margin:0, lineHeight:1.65 }}>Si llevas varios días sintiéndote mal, el Espacio de Bienestar tiene recursos de psico-oncología. También puedes contactar directamente con el equipo de la CUN.</p>
        </div>
      </div>
    </div>
  );
}

function Motivacion({ goBack }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(135deg,#7A5010,${c.acc})`, padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>⭐ Mi Reto Diario</h2>
        <p style={{ color:"rgba(255,235,175,0.82)", fontSize:13, marginTop:3 }}>Pequeños pasos, grandes logros</p>
      </div>
      <div style={{ padding:"18px" }}>
        <div style={{ background:c.bg2, border:`2px solid ${c.acc}45`, borderRadius:24, padding:"28px 22px", textAlign:"center", marginBottom:18 }}>
          <div style={{ fontSize:54, marginBottom:10 }}>🚶‍♀️</div>
          <p style={{ color:c.t3, fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, margin:"0 0 8px" }}>Reto de hoy</p>
          <h3 style={{ color:c.t1, fontSize:19, fontWeight:900, margin:"0 0 10px", fontFamily:"Georgia,serif" }}>"Intenta caminar 10 minutos al sol"</h3>
          <p style={{ color:c.t2, fontSize:13, lineHeight:1.65, margin:"0 0 18px" }}>A tu ritmo, sin presión. El movimiento suave mejora la energía.</p>
          {!done
            ? <button onClick={()=>setDone(true)} style={{ background:`linear-gradient(135deg,${c.acc},#7A5010)`, color:"white", border:"none", borderRadius:13, padding:"13px 28px", fontSize:15, fontWeight:700, cursor:"pointer" }}>✓ ¡Lo he hecho!</button>
            : <div style={{ background:c.ok+"20", borderRadius:13, padding:"12px 20px", display:"inline-flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:22 }}>🎉</span><span style={{ color:c.ok, fontWeight:700, fontSize:14 }}>¡Reto completado!</span>
              </div>
          }
        </div>
        <div style={{ background:c.card, borderRadius:16, padding:"16px", boxShadow:"0 3px 14px rgba(80,30,0,0.07)" }}>
          <p style={{ color:c.t3, fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, margin:"0 0 12px" }}>Tu progreso esta semana</p>
          <div style={{ display:"flex", gap:7 }}>
            {["L","M","X","J","V","S","D"].map((d,i)=>(
              <div key={d} style={{ flex:1, textAlign:"center" }}>
                <div style={{ height:7, borderRadius:4, background:i<4?c.acc:c.bg3, marginBottom:5 }}/>
                <p style={{ color:c.t3, fontSize:10 }}>{d}</p>
              </div>
            ))}
          </div>
          <p style={{ color:c.acc, fontWeight:700, fontSize:13, textAlign:"center", marginTop:9 }}>4/7 días · ¡Vas genial! 🌟</p>
        </div>
      </div>
    </div>
  );
}

function Comunidad({ goBack }) {
  const posts = [
    { user:"Ana M.",    t:"hace 2h", txt:"Hoy terminé mi tercera sesión. ¡Lo hemos conseguido! 💪",     likes:18, av:"👩" },
    { user:"Carlos R.", t:"hace 5h", txt:"¿Alguien tiene consejos para las náuseas después del tratamiento?", likes:7, av:"👨" },
    { user:"Lucía P.",  t:"ayer",    txt:"Para Carlos: agua fría a sorbos pequeños y comer poco y frecuente. 💚", likes:12, av:"👩‍🦱" },
  ];
  return (
    <div style={{ minHeight:844 }}>
      <div style={{ background:`linear-gradient(135deg,#7A2E08,${c.p1})`, padding:"22px 22px 28px" }}>
        <button onClick={goBack} style={{ background:"none", border:"none", color:"white", fontSize:22, cursor:"pointer", padding:0, marginBottom:10 }}>←</button>
        <h2 style={{ color:"white", fontSize:20, fontWeight:900, margin:0, fontFamily:"Georgia,serif" }}>👥 Comunidad CONTIGO</h2>
        <p style={{ color:"rgba(255,220,160,0.75)", fontSize:13, marginTop:3 }}>Moderado por el equipo de la CUN</p>
      </div>
      <div style={{ padding:"18px" }}>
        <div style={{ background:"#E6F0E8", border:`1px solid ${c.ok}30`, borderRadius:13, padding:"11px 13px", marginBottom:14, display:"flex", gap:8 }}>
          <span>✅</span><p style={{ color:c.t2, fontSize:12, margin:0, lineHeight:1.55 }}>Espacio seguro moderado por el equipo sanitario de la CUN.</p>
        </div>
        {posts.map((p,i)=>(
          <div key={i} style={{ background:c.card, borderRadius:16, padding:"16px", marginBottom:8, boxShadow:"0 3px 14px rgba(80,30,0,0.07)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:9 }}>
              <div style={{ width:36, height:36, borderRadius:"50%", background:c.bg2, display:"flex", alignItems:"center", justifyContent:"center", fontSize:19 }}>{p.av}</div>
              <div>
                <p style={{ margin:0, fontWeight:700, fontSize:13, color:c.t1 }}>{p.user}</p>
                <p style={{ margin:0, fontSize:11, color:c.t3 }}>{p.t}</p>
              </div>
            </div>
            <p style={{ color:c.t1, fontSize:13, lineHeight:1.65, margin:"0 0 9px" }}>{p.txt}</p>
            <div style={{ display:"flex", gap:14 }}>
              <button style={{ background:"none", border:"none", color:c.t3, fontSize:12, cursor:"pointer" }}>❤️ {p.likes}</button>
              <button style={{ background:"none", border:"none", color:c.t3, fontSize:12, cursor:"pointer" }}>💬 Responder</button>
            </div>
          </div>
        ))}
        <button style={{ width:"100%", padding:"15px", borderRadius:13, border:"none", fontSize:14, fontWeight:700, cursor:"pointer", background:`linear-gradient(135deg,${c.p1},${c.p2})`, color:"white" }}>✏️ Escribir un mensaje</button>
      </div>
    </div>
  );
}

function NavBar({ cur, nav }) {
  const main = ["home","sintomas","agenda","estado_emocional","bienestar"];
  if (!main.includes(cur)) return null;
  const tabs = [
    { id:"home",            icon:"🏠", label:"Inicio"   },
    { id:"sintomas",        icon:"📋", label:"Síntomas" },
    { id:"agenda",          icon:"📅", label:"Agenda"   },
    { id:"estado_emocional",icon:"💙", label:"Ánimo"    },
    { id:"bienestar",       icon:"🌿", label:"Bienestar"},
  ];
  return (
    <div style={{ position:"sticky", bottom:0, background:c.card, borderTop:`1px solid ${c.bg3}`, display:"flex", justifyContent:"space-around", padding:"9px 0 22px", boxShadow:`0 -4px 18px rgba(80,30,0,0.08)` }}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>nav(t.id)} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:2, padding:"3px 9px" }}>
          <span style={{ fontSize:cur===t.id?23:19, opacity:cur===t.id?1:0.38, transition:"all 0.2s" }}>{t.icon}</span>
          <p style={{ margin:0, fontSize:9, fontWeight:cur===t.id?700:500, color:cur===t.id?c.p1:c.t3 }}>{t.label}</p>
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [who, setWho] = useState(null);
  const nav = s => setScreen(s);
  const back = () => setScreen(who==="cuidador" ? "home_cuidador" : "home");

  const render = () => {
    switch(screen) {
      case "splash":         return <Splash onNext={()=>nav("login")}/>;
      case "login":          return <Login onPaciente={()=>{setWho("p");nav("home");}} onCuidador={()=>nav("login_cuidador")}/>;
      case "login_cuidador": return <LoginCuidador onLogin={()=>{setWho("cuidador");nav("home_cuidador");}} goBack={()=>nav("login")}/>;
      case "home":           return <Home navigate={nav}/>;
      case "home_cuidador":  return <HomeCuidador/>;
      case "sala_espera":    return <SalaEspera goBack={back}/>;
      case "sintomas":       return <Sintomas goBack={back}/>;
      case "bienestar":      return <Bienestar goBack={back}/>;
      case "agenda":         return <Agenda goBack={back}/>;
      case "estado_emocional":return <Emocional goBack={back}/>;
      case "comunidad":      return <Comunidad goBack={back}/>;
      case "motivacion":     return <Motivacion goBack={back}/>;
      default:               return <Home navigate={nav}/>;
    }
  };

  const isCuid = who==="cuidador";
  const barGrad = isCuid ? `linear-gradient(135deg,#7A5010,${c.acc})` : `linear-gradient(135deg,#7A2E08,${c.p1})`;

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#3D1A06 0%,#7A3410 45%,#3D2206 100%)", display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"36px 20px", fontFamily:"Georgia,serif" }}>
      <div>
        {/* Header externo */}
        <div style={{ textAlign:"center", marginBottom:22 }}>
          <div style={{ background:"white", borderRadius:15, padding:"8px 22px", display:"inline-block", marginBottom:10, boxShadow:"0 4px 24px rgba(0,0,0,0.28)" }}>
            <img src={CUN_LOGO} alt="CUN Cancer Center" style={{ height:40, display:"block" }}/>
          </div>
          <h1 style={{ color:"white", fontSize:30, fontWeight:900, margin:0, letterSpacing:"0.08em", textShadow:"0 2px 16px rgba(0,0,0,0.4)" }}>CONTIGO</h1>
          <p style={{ color:"rgba(255,210,150,0.45)", fontSize:11, margin:"5px 0 0", letterSpacing:"0.09em" }}>PROTOTIPO INTERACTIVO · NAVEGA TOCANDO LOS MÓDULOS</p>
        </div>

        {/* Marco del teléfono */}
        <div style={{ width:390, minHeight:844, background:c.bg, borderRadius:48, overflow:"hidden", boxShadow:`0 40px 90px rgba(0,0,0,0.55), 0 0 0 12px #3D1A06, 0 0 0 15px ${c.p1}` }}>
          {screen!=="splash" && (
            <div style={{ height:44, background:barGrad, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 22px", color:"white", fontSize:12, fontWeight:700 }}>
              <span>9:41</span>
              <span style={{ letterSpacing:"0.1em" }}>{isCuid?"CONTIGO · CUIDADORES":"CONTIGO"}</span>
              <span>●●●</span>
            </div>
          )}
          <div style={{ overflowY:"auto", maxHeight:screen!=="splash"?756:844 }}>
            {render()}
          </div>
          <NavBar cur={screen} nav={nav}/>
        </div>

        {/* Leyenda de colores */}
        <div style={{ marginTop:18, background:"rgba(255,200,130,0.08)", borderRadius:14, padding:"13px 18px", maxWidth:390, border:"1px solid rgba(255,200,130,0.12)" }}>
          <p style={{ color:"rgba(255,210,150,0.8)", fontSize:11, fontWeight:700, margin:"0 0 9px", letterSpacing:"0.06em" }}>🎨 PALETA CÁLIDA — TIERRAS Y SIENA</p>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {[["#B5541E","Siena"],["#C9922A","Ocre"],["#F5EAD8","Crema"],["#EDD9BC","Arena"],["#FDF6EE","Pergamino"]].map(([col,nom])=>(
              <div key={col} style={{ display:"flex", alignItems:"center", gap:5 }}>
                <div style={{ width:16, height:16, borderRadius:4, background:col, border:"1px solid rgba(255,255,255,0.15)" }}/>
                <span style={{ color:"rgba(255,210,150,0.55)", fontSize:11 }}>{nom}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
