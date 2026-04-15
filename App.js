import { useState, useEffect } from "react";

const NEON = {
  cyan:   "#00f5ff",
  pink:   "#ff2d78",
  green:  "#39ff14",
  yellow: "#ffea00",
  purple: "#bf5fff",
  orange: "#ff6b1a",
  blue:   "#1a8cff",
  white:  "#e8f0ff",
};

const typeNeon  = { light: NEON.yellow, fan: NEON.cyan, tv: NEON.purple, ac: NEON.blue, plug: NEON.orange };
const typeIcons = { light: "💡", fan: "🌀", tv: "📺", ac: "❄️", plug: "🔌" };

const initialRooms = [
  {
    id: "living", name: "Living Room", icon: "🛋️",
    devices: [
      { id: "l1", name: "Smart Bulb",  type: "light", brand: "Philips Hue", on: true,  brightness: 70 },
      { id: "l2", name: "Smart Fan",   type: "fan",   brand: "Havells",     on: false, speed: 3 },
      { id: "l3", name: "Smart TV",    type: "tv",    brand: "Samsung",     on: true,  volume: 40 },
      { id: "l4", name: "Smart Plug",  type: "plug",  brand: "TP-Link",     on: true,  watts: 120 },
    ],
  },
  {
    id: "bedroom", name: "Bedroom", icon: "🛏️",
    devices: [
      { id: "b1", name: "Ceiling Light", type: "light", brand: "LIFX",   on: false, brightness: 50 },
      { id: "b2", name: "AC Unit",       type: "ac",    brand: "Daikin", on: true,  temp: 23 },
      { id: "b3", name: "Bedside Lamp",  type: "light", brand: "Wipro",  on: true,  brightness: 30 },
    ],
  },
  {
    id: "kitchen", name: "Kitchen", icon: "🍳",
    devices: [
      { id: "k1", name: "Kitchen Light", type: "light", brand: "Syska",  on: true,  brightness: 100 },
      { id: "k2", name: "Exhaust Fan",   type: "fan",   brand: "Orient", on: false, speed: 2 },
      { id: "k3", name: "Smart Plug",    type: "plug",  brand: "Anchor", on: false, watts: 80 },
    ],
  },
  {
    id: "office", name: "Home Office", icon: "💼",
    devices: [
      { id: "o1", name: "Desk Light",   type: "light", brand: "Mi",      on: true,  brightness: 80 },
      { id: "o2", name: "AC Unit",      type: "ac",    brand: "LG",      on: false, temp: 24 },
      { id: "o3", name: "Monitor Plug", type: "plug",  brand: "TP-Link", on: true,  watts: 95 },
    ],
  },
];

const automations = [
  { id: "a1", name: "Good Morning", icon: "🌅", desc: "Lights on + AC off at 6:30 AM",        active: true  },
  { id: "a2", name: "Movie Mode",   icon: "🎬", desc: "Dim lights + TV on in Living Room",     active: false },
  { id: "a3", name: "Sleep Mode",   icon: "🌙", desc: "All lights off, bedroom AC 22°C",       active: true  },
  { id: "a4", name: "Away Mode",    icon: "🚪", desc: "Turn off all devices when leaving",     active: false },
  { id: "a5", name: "Energy Saver", icon: "⚡", desc: "Auto-off after 30min idle",            active: true  },
];

const glow  = (c, i = 1) => ({ boxShadow: `0 0 ${8*i}px ${c}60, 0 0 ${20*i}px ${c}30` });
const tGlow = (c)         => ({ textShadow: `0 0 8px ${c}, 0 0 20px ${c}80` });

function Toggle({ on, color, onToggle }) {
  return (
    <button onClick={onToggle} style={{
      width: 48, height: 26, borderRadius: 13,
      border: `1.5px solid ${on ? color : "#2a2a3a"}`,
      background: on ? `${color}22` : "#0e0e1c",
      cursor: "pointer", position: "relative", transition: "all 0.3s", flexShrink: 0,
      ...(on ? glow(color, 0.5) : {}),
    }}>
      <div style={{
        position: "absolute", top: 3, left: on ? 24 : 3,
        width: 18, height: 18, borderRadius: "50%",
        background: on ? color : "#3a3a4a",
        boxShadow: on ? `0 0 8px ${color}, 0 0 16px ${color}` : "none",
        transition: "all 0.3s",
      }} />
    </button>
  );
}

function DeviceCard({ device, onToggle, onChange }) {
  const nc = typeNeon[device.type];
  const { on } = device;
  return (
    <div style={{
      background: on ? `linear-gradient(135deg,${nc}0c 0%,#050510 100%)` : "#07071200",
      border: `1px solid ${on ? nc+"55" : "#15152a"}`,
      borderRadius: 14, padding: "13px",
      position: "relative", overflow: "hidden", transition: "all 0.3s",
      ...(on ? glow(nc, 0.35) : {}),
    }}>
      <div style={{
        position:"absolute",inset:0,pointerEvents:"none",
        background:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.07) 3px,rgba(0,0,0,0.07) 4px)",
      }}/>
      {on && <div style={{
        position:"absolute",top:0,left:0,right:0,height:2,
        background:`linear-gradient(90deg,transparent,${nc},transparent)`,
        boxShadow:`0 0 8px ${nc}`,
      }}/>}

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <div>
          <div style={{fontSize:18}}>{typeIcons[device.type]}</div>
          <div style={{color:on?nc:"#444",fontWeight:700,fontSize:11,marginTop:3,letterSpacing:1,...(on?tGlow(nc):{})}}>{device.name}</div>
          <div style={{color:"#333",fontSize:9,marginTop:1}}>{device.brand}</div>
        </div>
        <Toggle on={on} color={nc} onToggle={()=>onToggle(device.id)}/>
      </div>

      {on && device.type==="light" && (
        <div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
            <span style={{color:"#444",fontSize:9,letterSpacing:2}}>BRIGHTNESS</span>
            <span style={{color:nc,fontSize:9,fontWeight:700,...tGlow(nc)}}>{device.brightness}%</span>
          </div>
          <input type="range" min={10} max={100} value={device.brightness}
            onChange={e=>onChange(device.id,"brightness",+e.target.value)}
            style={{width:"100%",accentColor:nc,height:3}}/>
        </div>
      )}
      {on && device.type==="fan" && (
        <div style={{display:"flex",gap:4,marginTop:2}}>
          {[1,2,3,4,5].map(s=>(
            <button key={s} onClick={()=>onChange(device.id,"speed",s)} style={{
              flex:1,padding:"4px 0",borderRadius:5,cursor:"pointer",
              border:`1px solid ${device.speed>=s?nc:"#1a1a2a"}`,
              background:device.speed>=s?`${nc}22`:"transparent",
              color:device.speed>=s?nc:"#333",fontSize:9,fontWeight:700,
              transition:"all 0.2s",...(device.speed>=s?tGlow(nc):{}),
            }}>{s}</button>
          ))}
        </div>
      )}
      {on && device.type==="ac" && (
        <div style={{display:"flex",alignItems:"center",gap:8,marginTop:2}}>
          <button onClick={()=>onChange(device.id,"temp",Math.max(16,device.temp-1))}
            style={{background:`${nc}18`,border:`1px solid ${nc}44`,color:nc,borderRadius:6,width:26,height:26,cursor:"pointer",fontSize:14,fontWeight:900}}>−</button>
          <span style={{color:nc,fontWeight:900,fontSize:18,flex:1,textAlign:"center",...tGlow(nc)}}>{device.temp}°C</span>
          <button onClick={()=>onChange(device.id,"temp",Math.min(30,device.temp+1))}
            style={{background:`${nc}18`,border:`1px solid ${nc}44`,color:nc,borderRadius:6,width:26,height:26,cursor:"pointer",fontSize:14,fontWeight:900}}>+</button>
        </div>
      )}
      {on && device.type==="tv" && (
        <div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
            <span style={{color:"#444",fontSize:9,letterSpacing:2}}>VOLUME</span>
            <span style={{color:nc,fontSize:9,fontWeight:700,...tGlow(nc)}}>{device.volume}%</span>
          </div>
          <input type="range" min={0} max={100} value={device.volume}
            onChange={e=>onChange(device.id,"volume",+e.target.value)}
            style={{width:"100%",accentColor:nc,height:3}}/>
        </div>
      )}
      {device.type==="plug" && (
        <div style={{marginTop:4}}>
          <span style={{color:on?nc:"#333",fontSize:9,letterSpacing:1,...(on?tGlow(nc):{})}}>{on?`⚡ ${device.watts}W`:"STANDBY"}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [rooms,     setRooms]     = useState(initialRooms);
  const [autos,     setAutos]     = useState(automations);
  const [activeRoom,setActiveRoom]= useState("all");
  const [view,      setView]      = useState("devices");
  const [time,      setTime]      = useState(new Date());

  useEffect(()=>{ const t=setInterval(()=>setTime(new Date()),1000); return()=>clearInterval(t); },[]);

  const allDevices = rooms.flatMap(r=>r.devices);
  const onCount    = allDevices.filter(d=>d.on).length;
  const totalWatts = Math.round(
    allDevices.filter(d=>d.on&&d.type==="plug").reduce((a,d)=>a+d.watts,0)+
    allDevices.filter(d=>d.on&&d.type==="ac").length*1500+
    allDevices.filter(d=>d.on&&d.type==="tv").length*80+
    allDevices.filter(d=>d.on&&d.type==="fan").reduce((a,d)=>a+d.speed*10,0)+
    allDevices.filter(d=>d.on&&d.type==="light").reduce((a,d)=>a+d.brightness*0.1,0)
  );

  const toggleDevice = id => setRooms(p=>p.map(r=>({...r,devices:r.devices.map(d=>d.id===id?{...d,on:!d.on}:d)})));
  const changeDevice = (id,k,v) => setRooms(p=>p.map(r=>({...r,devices:r.devices.map(d=>d.id===id?{...d,[k]:v}:d)})));
  const toggleAll    = on => setRooms(p=>p.map(r=>({...r,devices:r.devices.map(d=>({...d,on}))})));

  const visibleRooms = activeRoom==="all" ? rooms : rooms.filter(r=>r.id===activeRoom);

  const stats=[
    {label:"ONLINE", value:`${onCount}/${allDevices.length}`, color:NEON.green},
    {label:"WATTS",  value:`${totalWatts}W`,                  color:NEON.orange},
    {label:"BOTS",   value:`${autos.filter(a=>a.active).length}/5`, color:NEON.purple},
    {label:"ZONES",  value:`${rooms.length}`,                  color:NEON.cyan},
  ];

  return (
    <div style={{minHeight:"100vh",background:"#030309",fontFamily:"'Courier New',monospace",color:"#e8f0ff",position:"relative",overflow:"hidden"}}>
      {/* Grid bg */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
        backgroundImage:`linear-gradient(rgba(0,245,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,255,0.025) 1px,transparent 1px)`,
        backgroundSize:"40px 40px"}}/>
      {/* Corner glows */}
      <div style={{position:"fixed",top:-100,left:-100,width:350,height:350,borderRadius:"50%",background:`radial-gradient(circle,${NEON.cyan}14 0%,transparent 70%)`,pointerEvents:"none",zIndex:0}}/>
      <div style={{position:"fixed",bottom:-100,right:-100,width:350,height:350,borderRadius:"50%",background:`radial-gradient(circle,${NEON.pink}14 0%,transparent 70%)`,pointerEvents:"none",zIndex:0}}/>

      <div style={{position:"relative",zIndex:1}}>
        {/* Header */}
        <div style={{
          background:"linear-gradient(180deg,#0a0a1a 0%,#030309 100%)",
          borderBottom:`1px solid ${NEON.cyan}28`,
          padding:"18px 18px 0",
          boxShadow:`0 4px 40px ${NEON.cyan}10`,
        }}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div>
              <div style={{color:NEON.cyan,fontSize:9,letterSpacing:4,...tGlow(NEON.cyan)}}>◈ NEXUS HOME SYSTEM</div>
              <div style={{fontSize:22,fontWeight:900,letterSpacing:3,marginTop:3}}>
                CTRL<span style={{color:NEON.cyan,...tGlow(NEON.cyan)}}>_HUB</span>
              </div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:22,fontWeight:900,letterSpacing:3,color:NEON.green,...tGlow(NEON.green)}}>
                {time.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"})}
              </div>
              <div style={{color:"#333",fontSize:9,letterSpacing:2,marginTop:2}}>
                {time.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"}).toUpperCase()}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{display:"flex",gap:8,marginBottom:14}}>
            {stats.map(s=>(
              <div key={s.label} style={{
                flex:1,background:`${s.color}0a`,border:`1px solid ${s.color}30`,
                borderRadius:10,padding:"9px 6px",textAlign:"center",...glow(s.color,0.25),
              }}>
                <div style={{color:s.color,fontWeight:900,fontSize:14,...tGlow(s.color)}}>{s.value}</div>
                <div style={{color:"#333",fontSize:8,letterSpacing:2,marginTop:1}}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Nav */}
          <div style={{display:"flex"}}>
            {["devices","automations"].map(v=>(
              <button key={v} onClick={()=>setView(v)} style={{
                flex:1,padding:"9px",background:"none",border:"none",cursor:"pointer",
                fontSize:10,fontWeight:700,letterSpacing:2,textTransform:"uppercase",
                color:view===v?NEON.cyan:"#444",
                borderBottom:view===v?`2px solid ${NEON.cyan}`:"2px solid transparent",
                transition:"all 0.3s",...(view===v?tGlow(NEON.cyan):{}),
              }}>{v}</button>
            ))}
          </div>
        </div>

        <div style={{padding:"16px 14px 60px"}}>
          {view==="devices" && (<>
            {/* Room filter */}
            <div style={{display:"flex",gap:7,marginBottom:14,overflowX:"auto",paddingBottom:4}}>
              {[{id:"all",name:"ALL",icon:"◈"},...rooms.map(r=>({id:r.id,name:r.name.split(" ")[0].toUpperCase(),icon:r.icon}))].map(r=>(
                <button key={r.id} onClick={()=>setActiveRoom(r.id)} style={{
                  padding:"6px 13px",borderRadius:20,cursor:"pointer",whiteSpace:"nowrap",
                  border:`1px solid ${activeRoom===r.id?NEON.cyan:"#1a1a2a"}`,
                  background:activeRoom===r.id?`${NEON.cyan}15`:"transparent",
                  color:activeRoom===r.id?NEON.cyan:"#444",
                  fontSize:9,fontWeight:700,letterSpacing:1,transition:"all 0.2s",
                  ...(activeRoom===r.id?{...glow(NEON.cyan,0.35),...tGlow(NEON.cyan)}:{}),
                }}>{r.icon} {r.name}</button>
              ))}
            </div>

            {/* Quick actions */}
            <div style={{display:"flex",gap:10,marginBottom:16}}>
              <button onClick={()=>toggleAll(true)} style={{
                flex:1,padding:"11px",borderRadius:10,cursor:"pointer",letterSpacing:2,
                border:`1px solid ${NEON.green}50`,background:`${NEON.green}10`,
                color:NEON.green,fontWeight:900,fontSize:10,...glow(NEON.green,0.4),...tGlow(NEON.green),
              }}>▶ ALL ON</button>
              <button onClick={()=>toggleAll(false)} style={{
                flex:1,padding:"11px",borderRadius:10,cursor:"pointer",letterSpacing:2,
                border:`1px solid ${NEON.pink}50`,background:`${NEON.pink}10`,
                color:NEON.pink,fontWeight:900,fontSize:10,...glow(NEON.pink,0.4),...tGlow(NEON.pink),
              }}>■ ALL OFF</button>
            </div>

            {/* Rooms */}
            {visibleRooms.map(room=>(
              <div key={room.id} style={{marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <div style={{display:"flex",alignItems:"center",gap:7}}>
                    <span style={{fontSize:15}}>{room.icon}</span>
                    <span style={{color:NEON.white,fontWeight:700,fontSize:11,letterSpacing:2}}>{room.name.toUpperCase()}</span>
                    <span style={{color:room.devices.some(d=>d.on)?NEON.green:"#333",fontSize:9,...(room.devices.some(d=>d.on)?tGlow(NEON.green):{})}}>[{room.devices.filter(d=>d.on).length}/{room.devices.length}]</span>
                  </div>
                  <div style={{width:7,height:7,borderRadius:"50%",
                    background:room.devices.some(d=>d.on)?NEON.green:"#1a1a2a",
                    boxShadow:room.devices.some(d=>d.on)?`0 0 6px ${NEON.green},0 0 12px ${NEON.green}`:"none",
                    transition:"all 0.5s"}}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                  {room.devices.map(d=>(
                    <DeviceCard key={d.id} device={d} onToggle={toggleDevice} onChange={changeDevice}/>
                  ))}
                </div>
              </div>
            ))}
          </>)}

          {view==="automations" && (
            <div>
              <div style={{color:"#333",fontSize:9,letterSpacing:4,marginBottom:16,textAlign:"center"}}>◈ AUTOMATION PROTOCOLS ◈</div>
              <div style={{display:"flex",flexDirection:"column",gap:11}}>
                {autos.map(a=>(
                  <div key={a.id} style={{
                    background:a.active?`${NEON.purple}0c`:"#07071200",
                    border:`1px solid ${a.active?NEON.purple+"50":"#15152a"}`,
                    borderRadius:14,padding:"14px 16px",
                    display:"flex",alignItems:"center",gap:12,
                    transition:"all 0.3s",position:"relative",overflow:"hidden",
                    ...(a.active?glow(NEON.purple,0.3):{})
                  }}>
                    {a.active&&<div style={{position:"absolute",left:0,top:0,bottom:0,width:2,background:NEON.purple,boxShadow:`0 0 8px ${NEON.purple}`}}/>}
                    <div style={{fontSize:24}}>{a.icon}</div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:12,letterSpacing:1,color:a.active?NEON.purple:"#444",...(a.active?tGlow(NEON.purple):{})}}>{a.name.toUpperCase()}</div>
                      <div style={{color:"#444",fontSize:10,marginTop:3}}>{a.desc}</div>
                    </div>
                    <Toggle on={a.active} color={NEON.purple} onToggle={()=>setAutos(p=>p.map(x=>x.id===a.id?{...x,active:!x.active}:x))}/>
                  </div>
                ))}
              </div>
              <div style={{marginTop:14,border:`1px dashed ${NEON.cyan}28`,borderRadius:14,padding:20,textAlign:"center"}}>
                <div style={{fontSize:22,color:NEON.cyan,...tGlow(NEON.cyan)}}>⊕</div>
                <div style={{fontSize:10,letterSpacing:3,color:NEON.cyan+"66",marginTop:6}}>NEW PROTOCOL</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        *{box-sizing:border-box;}
        input[type=range]{cursor:pointer;}
        ::-webkit-scrollbar{width:3px;height:3px;}
        ::-webkit-scrollbar-track{background:#030309;}
        ::-webkit-scrollbar-thumb{background:${NEON.cyan}44;border-radius:2px;}
      `}</style>
    </div>
  );
}