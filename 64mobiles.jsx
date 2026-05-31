import { useState } from "react";

/* ── Google Fonts: Bebas Neue (Batman-style) + Rajdhani body ── */
const injectFonts = () => {
  if (document.getElementById("64mob-fonts")) return;
  const link = document.createElement("link");
  link.id = "64mob-fonts"; link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&display=swap";
  document.head.appendChild(link);
};
injectFonts();

const BN   = { fontFamily: "'Bebas Neue', impact, sans-serif" };
const RAJ  = { fontFamily: "'Rajdhani', sans-serif" };
const MONO = { fontFamily: "'Share Tech Mono', monospace" };

const SYSTEM_PROMPT = `You are 64mobiles — an expert AI engine for phone repair technicians. When given a smartphone model, return ONLY a valid JSON object (no markdown, no explanation) with this exact structure:
{"brand":"Samsung","model":"Galaxy S23","year":2023,"overview":{"announced":"February 2023","released":"February 17, 2023","status":"Available"},"cpu":{"chipset":"Snapdragon 8 Gen 2","manufacturer":"Qualcomm","process":"4nm","cores":"Octa-core (1x3.36 GHz Cortex-X3 & 2x2.8 GHz Cortex-A715)","gpu":"Adreno 740","cpu_family":"Snapdragon 8 Series","socket_type":"SoC (BGA, non-removable)","same_cpu_phones":["Samsung Galaxy S23+","Xiaomi 13","OnePlus 11","Sony Xperia 1 V","iQOO 11","Motorola Edge 40 Pro"]},"display":{"type":"Dynamic AMOLED 2X","size_inches":"6.1","resolution":"1080 x 2340 pixels","ppi":"425 ppi","aspect_ratio":"19.5:9","refresh_rate":"120Hz","protection":"Corning Gorilla Glass Victus 2","connector_type":"MIPI DSI","screen_to_body":"88.0%","similar_screen_size_phones":["iPhone 14","Pixel 7","OnePlus 11R","Realme GT 3","Xiaomi 13 Lite","Nothing Phone 2a"],"tempered_glass_compatibility":[{"model":"Spigen GLAS.tR Slim S23","type":"Tempered 9H","note":"Exact fit"},{"model":"Whitestone Dome Glass S23","type":"UV Liquid","note":"Full curved"},{"model":"ESR Tempered Glass S23","type":"2-Pack 9H","note":"Budget"},{"model":"Ringke ID Full Cover S23","type":"Tempered 9H","note":"Edge-to-edge"},{"model":"ZAGG InvisibleShield S23","type":"Glass Elite+","note":"Impact"}],"compatible_screens":[{"model":"Samsung GH82-30477A","type":"OEM AMOLED","quality":"Original","note":"Official part"},{"model":"Samsung GH82-30481A","type":"OEM AMOLED","quality":"Original","note":"With frame"},{"model":"Incell LCD S23","type":"Incell LCD","quality":"Aftermarket","note":"Budget"},{"model":"OLED Soft Flex S23","type":"Soft OLED","quality":"OEM-Grade","note":"High quality"},{"model":"TFT Hard OLED S23","type":"Hard OLED","quality":"Aftermarket","note":"Mid-range"}]},"storage":{"ram":"8GB","ram_type":"LPDDR5X","storage_options":["128GB","256GB"],"storage_type":"UFS 3.1","expandable":false,"same_storage_type_phones":["Samsung Galaxy S22","Pixel 7 Pro","OnePlus 11","Xiaomi 13T"]},"battery":{"capacity":"3900 mAh","type":"Li-Ion","removable":false,"fast_charging":"25W wired","wireless_charging":"15W","reverse_wireless":"4.5W","model_number":"EB-BS911ABY","compatible_batteries":[{"model":"EB-BS911ABY","capacity":"3900 mAh","type":"OEM Original","note":"Samsung genuine"},{"model":"EB-BS911ABY-HQ","capacity":"3900 mAh","type":"High Quality","note":"Grade A cells"},{"model":"S23-BATT-REP","capacity":"3900 mAh","type":"Replacement","note":"Compatible clone"}]},"connectivity":{"sim":"Nano-SIM / eSIM","sim_slots":1,"network":["5G","LTE","HSPA","GSM"],"wifi":"Wi-Fi 6E","bluetooth":"5.3, A2DP, LE","nfc":true,"usb":"USB Type-C 3.2 Gen 1","usb_otg":true,"headphone_jack":false,"gps":"GPS, A-GPS, GLONASS, BDS, GALILEO"},"camera":{"rear_main":"50 MP, f/1.8, OIS","rear_ultrawide":"12 MP, f/2.2","rear_telephoto":"10 MP, f/2.4, 3x zoom","front":"12 MP, f/2.2","video":"8K@30fps, 4K@60fps"},"build":{"dimensions":"146.3 x 70.9 x 7.6 mm","weight":"168 g","front_glass":"Gorilla Glass Victus 2","back_glass":"Gorilla Glass Victus 2","frame":"Armor Aluminum","ip_rating":"IP68"},"repair_notes":{"repairability_score":"3/10","common_issues":["Screen burn-in","Charging port dust","Rear glass cracking","Battery degradation"],"disassembly_difficulty":"Hard — heavy adhesive","special_tools_needed":["Heat gun","Suction cup","Torx T3","Spudger","Tweezers"],"teardown_entry_point":"Rear glass (heat + suction)","known_service_bulletins":["Ghost touch fix via software update","Camera click sound in early batches — hardware issue"]}}
Always be accurate and comprehensive. Return ONLY valid JSON.`;

const TABS = [
  { id:"overview", label:"Overview", icon:"📱" },
  { id:"cpu", label:"Processor", icon:"🔲" },
  { id:"display", label:"Display", icon:"🖥" },
  { id:"storage", label:"Storage", icon:"💾" },
  { id:"battery", label:"Battery", icon:"🔋" },
  { id:"connectivity", label:"Network", icon:"📡" },
  { id:"camera", label:"Camera", icon:"📷" },
  { id:"repair", label:"Repair", icon:"🔧" },
  { id:"comments", label:"Community", icon:"💬" },
];

const EMOJIS = ["🔥","👍","💀","🛠️","⚡"];

const Badge = ({ color, children }) => {
  const styles = {
    green:"#0d2b1d;#4ade80;#166534", blue:"#0c1f3a;#60a5fa;#1e40af",
    orange:"#2a1500;#fb923c;#9a3412", red:"#2a0a0a;#f87171;#991b1b",
    purple:"#1a0a2e;#c084fc;#6b21a8", gray:"#1c1c1c;#a1a1aa;#3f3f46",
    cyan:"#041f29;#22d3ee;#0e7490",
  };
  const [bg,fg,bd] = (styles[color]||styles.gray).split(";");
  return <span style={{...MONO,background:bg,color:fg,border:`1px solid ${bd}`,
    borderRadius:"4px",padding:"1px 7px",fontSize:"11px",display:"inline-flex",alignItems:"center"}}>{children}</span>;
};

const SpecRow = ({ label, value }) => (
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"9px 0",
    borderBottom:"1px solid #1a1a1a",gap:"16px"}}>
    <span style={{...BN,color:"#6b7280",fontSize:"13px",letterSpacing:"0.14em",minWidth:"130px"}}>{label}</span>
    <span style={{...RAJ,color:"#e4e4e7",fontSize:"14px",textAlign:"right",flex:1,lineHeight:1.5,fontWeight:600}}>{value}</span>
  </div>
);

const Card = ({ title, icon, children }) => (
  <div style={{background:"#111",border:"1px solid #1e1e1e",borderRadius:"12px",overflow:"hidden",marginBottom:"12px"}}>
    <div style={{...BN,background:"#161616",borderBottom:"1px solid #222",padding:"9px 16px",
      fontSize:"14px",letterSpacing:"0.16em",color:"#facc15",display:"flex",alignItems:"center",gap:"7px"}}>
      {icon} {title}
    </div>
    <div style={{padding:"4px 16px 12px"}}>{children}</div>
  </div>
);

const Chips = ({ items, color }) => (
  <div style={{display:"flex",flexWrap:"wrap",gap:"6px",marginTop:"8px"}}>
    {items?.map((x,i)=><Badge key={i} color={color||"gray"}>{x}</Badge>)}
  </div>
);

const Grid = ({ items, cols }) => (
  <div style={{overflowX:"auto",marginTop:"8px",borderRadius:"8px",border:"1px solid #1e1e1e"}}>
    <table style={{width:"100%",borderCollapse:"collapse",...MONO,fontSize:"11px"}}>
      <thead><tr style={{background:"#1a1a1a"}}>
        {cols.map((c,i)=><th key={i} style={{...BN,padding:"7px 10px",textAlign:"left",color:"#facc15",fontSize:"12px",letterSpacing:"0.1em"}}>{c}</th>)}
      </tr></thead>
      <tbody>{items?.map((row,i)=>(
        <tr key={i} style={{background:i%2?"#151515":"#111",borderTop:"1px solid #1a1a1a"}}>
          {Object.values(row).map((v,j)=><td key={j} style={{padding:"7px 10px",color:"#d4d4d8"}}>{v}</td>)}
        </tr>
      ))}</tbody>
    </table>
  </div>
);

/* ─── COMMENTS ─── */
const SEED = [
  {id:1,name:"TechFix_Raza",av:"R",col:"#f59e0b",time:"2h ago",
   text:"Bro this tool just saved me 20 mins on a Galaxy A54 job. Battery part number instantly 🔋🔥",
   reacts:{"🔥":14,"👍":9,"🛠️":5},replies:[
    {id:11,name:"MobileDoc_Ahmed",av:"A",col:"#22d3ee",time:"1h ago",
     text:"Same! Tempered glass list is gold. No more guessing which one fits.",reacts:{"👍":6,"🔥":3},replies:[]}]},
  {id:2,name:"GSM_Usman",av:"U",col:"#a78bfa",time:"5h ago",
   text:"The 'same CPU phones' feature is brilliant. Helps find donor board options for fried chipsets.",
   reacts:{"🛠️":21,"🔥":11,"👍":8},replies:[]},
  {id:3,name:"RepairKing_DXB",av:"D",col:"#4ade80",time:"1d ago",
   text:"Can we get IMEI-level part tracking next? Would be insane for warranty checks.",
   reacts:{"💀":4,"👍":16,"⚡":7},replies:[
    {id:31,name:"64mobiles_Admin",av:"6",col:"#facc15",time:"20h ago",
     text:"On our roadmap! Follow for updates 👀",reacts:{"🔥":19,"👍":12},replies:[]}]},
];

function CommentInput({ onPost, replyTo, onCancel }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const s = { background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:"7px",
    padding:"8px 12px", color:"#e4e4e7", width:"100%", boxSizing:"border-box", ...RAJ, fontSize:"13px", fontWeight:600 };
  return (
    <div style={{background:"#161616",border:"1px solid #222",borderRadius:"10px",padding:"14px",marginBottom:"12px"}}>
      {replyTo && <div style={{...RAJ,fontSize:"12px",color:"#6b7280",marginBottom:"8px"}}>
        ↩ Replying to <span style={{color:"#facc15"}}>{replyTo}</span>
        <button onClick={onCancel} style={{marginLeft:"8px",color:"#f87171",fontSize:"11px",cursor:"pointer",background:"none",border:"none"}}>✕</button>
      </div>}
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name / shop (optional)" style={{...s,marginBottom:"8px"}} />
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={3}
        placeholder="Share tips, questions, or compatibility finds with fellow technicians..."
        style={{...s,resize:"vertical"}} />
      <button onClick={()=>{ if(!text.trim())return; onPost({name:name.trim()||"Anonymous Tech",text}); setName("");setText(""); }}
        style={{...BN,marginTop:"8px",background:"#ca8a04",color:"#000",border:"none",borderRadius:"7px",
          padding:"7px 20px",fontSize:"14px",letterSpacing:"0.12em",cursor:"pointer"}}>
        POST COMMENT
      </button>
    </div>
  );
}

function CCard({ c, onReply, depth=0 }) {
  const [reacts, setReacts] = useState(c.reacts||{});
  const [voted, setVoted] = useState(null);
  const react = r => {
    if(voted===r) return;
    setReacts(p=>({...p,[r]:(p[r]||0)+1,...(voted?{[voted]:Math.max(0,(p[voted]||1)-1)}:{})}));
    setVoted(r);
  };
  return (
    <div style={{marginLeft:depth?"24px":"0",borderLeft:depth?"2px solid #1e1e1e":"none",paddingLeft:depth?"12px":"0",marginBottom:"10px"}}>
      <div style={{background:"#141414",border:"1px solid #1e1e1e",borderRadius:"10px",padding:"12px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"8px"}}>
          <div style={{width:"28px",height:"28px",borderRadius:"50%",background:c.col,display:"flex",alignItems:"center",
            justifyContent:"center",...BN,fontSize:"13px",color:"#000",flexShrink:0}}>{c.av}</div>
          <span style={{...BN,color:"#facc15",fontSize:"13px",letterSpacing:"0.08em"}}>{c.name}</span>
          <span style={{...MONO,color:"#3f3f46",fontSize:"10px"}}>{c.time}</span>
        </div>
        <p style={{...RAJ,color:"#d4d4d8",fontSize:"14px",lineHeight:1.65,margin:"0 0 10px"}}>{c.text}</p>
        <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"6px"}}>
          {EMOJIS.map(r=>(
            <button key={r} onClick={()=>react(r)} style={{
              background:voted===r?"#292900":"#1a1a1a",border:`1px solid ${voted===r?"#ca8a04":"#222"}`,
              borderRadius:"6px",padding:"2px 8px",cursor:"pointer",...MONO,fontSize:"12px",
              color:voted===r?"#facc15":"#71717a"}}>
              {r} {reacts[r]||0}
            </button>
          ))}
          <button onClick={()=>onReply(c)} style={{...BN,background:"none",border:"none",color:"#52525b",
            fontSize:"12px",letterSpacing:"0.08em",cursor:"pointer",marginLeft:"auto"}}>↩ REPLY</button>
        </div>
      </div>
      {c.replies?.map(r=><CCard key={r.id} c={r} onReply={onReply} depth={depth+1}/>)}
    </div>
  );
}

function CommentsTab({ phone }) {
  const [comments, setComments] = useState(SEED);
  const [replyTo, setReplyTo] = useState(null);
  const post = ({name,text}) => {
    const colors=["#f59e0b","#22d3ee","#a78bfa","#4ade80","#f87171","#fb923c"];
    const nc={id:Date.now(),name,av:name[0]?.toUpperCase()||"A",col:colors[Math.floor(Math.random()*colors.length)],
              time:"Just now",text,reacts:{},replies:[]};
    if(replyTo){setComments(p=>p.map(c=>c.id===replyTo.id?{...c,replies:[...c.replies,nc]}:c));setReplyTo(null);}
    else setComments(p=>[nc,...p]);
  };
  return (
    <Card title="Community Discussion" icon="💬">
      <p style={{...RAJ,color:"#6b7280",fontSize:"13px",marginBottom:"12px"}}>
        Share repair tips, parts finds & questions{phone?` about ${phone}`:""} with the technician community.
      </p>
      <CommentInput onPost={post} replyTo={replyTo?.name} onCancel={()=>setReplyTo(null)}/>
      <div style={{...BN,color:"#3f3f46",fontSize:"11px",letterSpacing:"0.14em",margin:"14px 0 8px"}}>{comments.length} COMMENTS</div>
      {comments.map(c=><CCard key={c.id} c={c} onReply={setReplyTo}/>)}
    </Card>
  );
}

/* ─── MAIN ─── */
export default function App() {
  const [query,setQuery] = useState("");
  const [loading,setLoading] = useState(false);
  const [data,setData] = useState(null);
  const [error,setError] = useState(null);
  const [tab,setTab] = useState("overview");

  const search = async () => {
    if(!query.trim()) return;
    setLoading(true);setError(null);setData(null);setTab("overview");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:3000,system:SYSTEM_PROMPT,
          messages:[{role:"user",content:`Generate full technician specs for: ${query}`}]})
      });
      const r = await res.json();
      const txt = r.content?.map(b=>b.text||"").join("")||"";
      setData(JSON.parse(txt.replace(/```json|```/g,"").trim()));
    } catch(e){ setError("Could not fetch specs. Check the model name and try again."); }
    setLoading(false);
  };

  const renderTab = () => {
    if(tab==="comments") return <CommentsTab phone={data?`${data.brand} ${data.model}`:""}/>;
    if(!data) return null;
    const d=data;
    switch(tab){
      case"overview": return(<>
        <Card title="Device Identity" icon="📱">
          <SpecRow label="BRAND" value={d.brand}/><SpecRow label="MODEL" value={d.model}/>
          <SpecRow label="YEAR" value={d.year}/><SpecRow label="ANNOUNCED" value={d.overview?.announced}/>
          <SpecRow label="RELEASED" value={d.overview?.released}/>
          <SpecRow label="STATUS" value={<Badge color="green">{d.overview?.status}</Badge>}/>
        </Card>
        <Card title="Build Quality" icon="🏗️">
          <SpecRow label="DIMENSIONS" value={d.build?.dimensions}/><SpecRow label="WEIGHT" value={d.build?.weight}/>
          <SpecRow label="FRONT GLASS" value={d.build?.front_glass}/><SpecRow label="BACK GLASS" value={d.build?.back_glass}/>
          <SpecRow label="FRAME" value={d.build?.frame}/>
          <SpecRow label="IP RATING" value={<Badge color="blue">{d.build?.ip_rating}</Badge>}/>
        </Card>
      </>);
      case"cpu": return(<>
        <Card title="Processor Details" icon="🔲">
          <SpecRow label="CHIPSET" value={<span style={{color:"#fb923c",fontWeight:700,...RAJ}}>{d.cpu?.chipset}</span>}/>
          <SpecRow label="MAKER" value={d.cpu?.manufacturer}/>
          <SpecRow label="PROCESS" value={<Badge color="purple">{d.cpu?.process}</Badge>}/>
          <SpecRow label="CORES" value={d.cpu?.cores}/><SpecRow label="GPU" value={d.cpu?.gpu}/>
          <SpecRow label="FAMILY" value={d.cpu?.cpu_family}/><SpecRow label="SOCKET" value={d.cpu?.socket_type}/>
        </Card>
        <Card title="Phones with Same CPU" icon="📋">
          <p style={{...RAJ,color:"#6b7280",fontSize:"12px"}}>Donor board candidates sharing <span style={{color:"#fb923c"}}>{d.cpu?.chipset}</span></p>
          <Chips items={d.cpu?.same_cpu_phones} color="orange"/>
        </Card>
      </>);
      case"display": return(<>
        <Card title="Display Specs" icon="🖥">
          <SpecRow label="TYPE" value={<Badge color="blue">{d.display?.type}</Badge>}/>
          <SpecRow label="SIZE" value={`${d.display?.size_inches}"`}/>
          <SpecRow label="RESOLUTION" value={d.display?.resolution}/><SpecRow label="PPI" value={d.display?.ppi}/>
          <SpecRow label="ASPECT" value={d.display?.aspect_ratio}/>
          <SpecRow label="REFRESH" value={<Badge color="green">{d.display?.refresh_rate}</Badge>}/>
          <SpecRow label="PROTECTION" value={d.display?.protection}/>
          <SpecRow label="CONNECTOR" value={<Badge color="purple">{d.display?.connector_type}</Badge>}/>
          <SpecRow label="COVERAGE" value={d.display?.screen_to_body}/>
        </Card>
        <Card title="Similar Screen Size Phones" icon="📐">
          <p style={{...RAJ,color:"#6b7280",fontSize:"12px"}}>{d.display?.size_inches}" alternatives</p>
          <Chips items={d.display?.similar_screen_size_phones} color="cyan"/>
        </Card>
        <Card title="Compatible Tempered Glass" icon="🛡️">
          <Grid items={d.display?.tempered_glass_compatibility} cols={["MODEL","TYPE","NOTE"]}/>
        </Card>
        <Card title="Replacement Screens" icon="🖥">
          <Grid items={d.display?.compatible_screens} cols={["PART NO.","TYPE","QUALITY","NOTE"]}/>
        </Card>
      </>);
      case"storage": return(<>
        <Card title="Memory & Storage" icon="💾">
          <SpecRow label="RAM" value={<Badge color="green">{d.storage?.ram}</Badge>}/>
          <SpecRow label="RAM TYPE" value={<Badge color="purple">{d.storage?.ram_type}</Badge>}/>
          <SpecRow label="STORAGE" value={<span style={{display:"flex",gap:"4px",flexWrap:"wrap",justifyContent:"flex-end"}}>{d.storage?.storage_options?.map((s,i)=><Badge key={i} color="blue">{s}</Badge>)}</span>}/>
          <SpecRow label="STORAGE TYPE" value={<Badge color="orange">{d.storage?.storage_type}</Badge>}/>
          <SpecRow label="EXPANDABLE" value={d.storage?.expandable?<Badge color="green">Yes</Badge>:<Badge color="red">No</Badge>}/>
        </Card>
        <Card title="Same Storage Type Phones" icon="📋">
          <p style={{...RAJ,color:"#6b7280",fontSize:"12px"}}>Sharing <span style={{color:"#fb923c"}}>{d.storage?.storage_type}</span></p>
          <Chips items={d.storage?.same_storage_type_phones} color="blue"/>
        </Card>
      </>);
      case"battery": return(<>
        <Card title="Battery Specs" icon="🔋">
          <SpecRow label="CAPACITY" value={<span style={{color:"#4ade80",fontWeight:700,fontSize:"16px",...RAJ}}>{d.battery?.capacity}</span>}/>
          <SpecRow label="TYPE" value={d.battery?.type}/>
          <SpecRow label="REMOVABLE" value={d.battery?.removable?<Badge color="green">Yes</Badge>:<Badge color="red">No</Badge>}/>
          <SpecRow label="FAST CHARGE" value={<Badge color="orange">{d.battery?.fast_charging}</Badge>}/>
          <SpecRow label="WIRELESS" value={d.battery?.wireless_charging||"None"}/>
          <SpecRow label="REVERSE WL" value={d.battery?.reverse_wireless||"None"}/>
          <SpecRow label="OEM PART NO." value={<span style={{color:"#facc15",...MONO,fontSize:"12px"}}>{d.battery?.model_number}</span>}/>
        </Card>
        <Card title="Compatible Replacement Batteries" icon="🔌">
          <Grid items={d.battery?.compatible_batteries} cols={["PART NO.","CAPACITY","TYPE","NOTE"]}/>
        </Card>
      </>);
      case"connectivity": return(
        <Card title="Connectivity" icon="📡">
          <SpecRow label="SIM" value={d.connectivity?.sim}/><SpecRow label="SIM SLOTS" value={d.connectivity?.sim_slots}/>
          <SpecRow label="NETWORKS" value={<span style={{display:"flex",gap:"4px",flexWrap:"wrap",justifyContent:"flex-end"}}>{d.connectivity?.network?.map((n,i)=><Badge key={i} color="blue">{n}</Badge>)}</span>}/>
          <SpecRow label="WI-FI" value={d.connectivity?.wifi}/><SpecRow label="BLUETOOTH" value={d.connectivity?.bluetooth}/>
          <SpecRow label="NFC" value={d.connectivity?.nfc?<Badge color="green">Yes</Badge>:<Badge color="red">No</Badge>}/>
          <SpecRow label="USB" value={<Badge color="purple">{d.connectivity?.usb}</Badge>}/>
          <SpecRow label="USB OTG" value={d.connectivity?.usb_otg?<Badge color="green">Yes</Badge>:<Badge color="red">No</Badge>}/>
          <SpecRow label="3.5MM JACK" value={d.connectivity?.headphone_jack?<Badge color="green">Yes</Badge>:<Badge color="red">No</Badge>}/>
          <SpecRow label="GPS" value={d.connectivity?.gps}/>
        </Card>
      );
      case"camera": return(
        <Card title="Camera System" icon="📷">
          <SpecRow label="MAIN REAR" value={d.camera?.rear_main}/>
          <SpecRow label="ULTRAWIDE" value={d.camera?.rear_ultrawide||"N/A"}/>
          <SpecRow label="TELEPHOTO" value={d.camera?.rear_telephoto||"N/A"}/>
          <SpecRow label="FRONT" value={d.camera?.front}/><SpecRow label="VIDEO" value={d.camera?.video}/>
        </Card>
      );
      case"repair": return(<>
        <Card title="Repairability" icon="🔧">
          <SpecRow label="SCORE" value={<span style={{fontWeight:700,fontSize:"18px",...BN,
            color:parseInt(d.repair_notes?.repairability_score)>=7?"#4ade80":parseInt(d.repair_notes?.repairability_score)>=4?"#facc15":"#f87171"}}>
            {d.repair_notes?.repairability_score}</span>}/>
          <SpecRow label="DIFFICULTY" value={<Badge color="red">{d.repair_notes?.disassembly_difficulty}</Badge>}/>
          <SpecRow label="ENTRY POINT" value={d.repair_notes?.teardown_entry_point}/>
        </Card>
        <Card title="Tools Required" icon="🛠️"><Chips items={d.repair_notes?.special_tools_needed} color="orange"/></Card>
        <Card title="Common Issues" icon="⚠️">
          {d.repair_notes?.common_issues?.map((x,i)=>(
            <div key={i} style={{display:"flex",gap:"8px",marginBottom:"6px",alignItems:"flex-start"}}>
              <span style={{color:"#f87171",flexShrink:0}}>▸</span>
              <span style={{...RAJ,color:"#d4d4d8",fontSize:"14px"}}>{x}</span>
            </div>
          ))}
        </Card>
        <Card title="Service Bulletins" icon="📋">
          {d.repair_notes?.known_service_bulletins?.map((x,i)=>(
            <div key={i} style={{background:"#1a1400",border:"1px solid #ca8a04",borderRadius:"8px",
              padding:"8px 12px",marginBottom:"6px",...RAJ,color:"#d4d4d8",fontSize:"13px"}}>
              <span style={{color:"#facc15",marginRight:"6px"}}>!</span>{x}
            </div>
          ))}
        </Card>
      </>);
      default: return null;
    }
  };

  return (
    <div style={{minHeight:"100vh",background:"#0a0a0a",color:"#e4e4e7"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} input:focus,textarea:focus{outline:2px solid #ca8a04;outline-offset:0}`}</style>

      {/* HEADER */}
      <div style={{background:"#0d0d0d",borderBottom:"1px solid #1e1e1e",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:"760px",margin:"0 auto",padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <div style={{width:"36px",height:"36px",borderRadius:"8px",background:"linear-gradient(135deg,#ca8a04,#fbbf24)",
              display:"flex",alignItems:"center",justifyContent:"center",...BN,fontSize:"16px",color:"#000"}}>64</div>
            <div>
              <div style={{...BN,fontSize:"22px",letterSpacing:"0.18em",color:"#facc15",lineHeight:1}}>64MOBILES</div>
              <div style={{...MONO,fontSize:"9px",color:"#3f3f46",letterSpacing:"0.12em"}}>TECHNICIAN SPEC ENGINE</div>
            </div>
          </div>
          <Badge color="cyan">AI POWERED</Badge>
        </div>
      </div>

      <div style={{maxWidth:"760px",margin:"0 auto",padding:"16px"}}>
        {/* SEARCH */}
        <div style={{background:"#111",border:"1px solid #1e1e1e",borderRadius:"14px",padding:"16px",marginBottom:"16px"}}>
          <div style={{...BN,color:"#52525b",fontSize:"11px",letterSpacing:"0.2em",marginBottom:"8px"}}>SEARCH DEVICE</div>
          <div style={{display:"flex",gap:"8px"}}>
            <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&search()}
              placeholder="e.g. Samsung Galaxy S23, iPhone 14 Pro, Redmi Note 12..."
              style={{...RAJ,flex:1,background:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:"8px",
                padding:"10px 14px",color:"#e4e4e7",fontSize:"14px",fontWeight:600}}/>
            <button onClick={search} disabled={loading||!query.trim()}
              style={{...BN,background:loading||!query.trim()?"#1a1a1a":"#ca8a04",
                color:loading||!query.trim()?"#3f3f46":"#000",border:"none",borderRadius:"8px",
                padding:"10px 18px",fontSize:"14px",letterSpacing:"0.12em",
                cursor:loading||!query.trim()?"not-allowed":"pointer",whiteSpace:"nowrap",
                display:"flex",alignItems:"center",gap:"6px"}}>
              {loading?<><svg style={{animation:"spin 1s linear infinite",width:"13px",height:"13px"}} viewBox="0 0 24 24" fill="none">
                <circle opacity=".2" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path opacity=".8" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>FETCHING...</>:"GENERATE SPECS"}
            </button>
          </div>
          <p style={{...MONO,color:"#2a2a2a",fontSize:"11px",marginTop:"6px"}}>AI • CPU data • Part numbers • Compatibility lists • Repair notes</p>
        </div>

        {loading && (
          <div style={{background:"#111",border:"1px solid #1e1e1e",borderRadius:"14px",padding:"40px",textAlign:"center"}}>
            <div style={{width:"38px",height:"38px",margin:"0 auto 12px",borderRadius:"50%",
              border:"2px solid #1e1e1e",borderTopColor:"#ca8a04",animation:"spin 1s linear infinite"}}/>
            <p style={{...BN,color:"#a1a1aa",fontSize:"16px",letterSpacing:"0.12em"}}>GENERATING PROFILE</p>
            <p style={{...RAJ,color:"#52525b",fontSize:"12px",marginTop:"4px"}}>Fetching specs for <span style={{color:"#facc15"}}>{query}</span>...</p>
          </div>
        )}

        {error && <div style={{background:"#1a0808",border:"1px solid #7f1d1d",borderRadius:"10px",padding:"14px",...RAJ,color:"#f87171",fontSize:"14px"}}>{error}</div>}

        {data && (<>
          {/* DEVICE HEADER */}
          <div style={{background:"#111",border:"1px solid #1e1e1e",borderRadius:"14px",padding:"16px",marginBottom:"14px"}}>
            <div style={{...MONO,color:"#52525b",fontSize:"10px",letterSpacing:"0.2em",marginBottom:"2px"}}>{data.brand}</div>
            <h1 style={{...BN,fontSize:"30px",letterSpacing:"0.1em",color:"#facc15",margin:"0 0 10px",lineHeight:1}}>{data.model}</h1>
            <div style={{display:"flex",flexWrap:"wrap",gap:"6px",alignItems:"center"}}>
              <Badge color="gray">{data.year}</Badge>
              <Badge color="orange">{data.cpu?.chipset}</Badge>
              <Badge color="purple">{data.storage?.storage_type}</Badge>
              <Badge color="green">{data.battery?.capacity}</Badge>
              <div style={{marginLeft:"auto",textAlign:"right"}}>
                <div style={{...MONO,color:"#52525b",fontSize:"9px",letterSpacing:"0.15em"}}>REPAIR SCORE</div>
                <div style={{...BN,fontSize:"22px",color:parseInt(data.repair_notes?.repairability_score)>=7?"#4ade80":parseInt(data.repair_notes?.repairability_score)>=4?"#facc15":"#f87171"}}>
                  {data.repair_notes?.repairability_score}
                </div>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div style={{display:"flex",overflowX:"auto",gap:"5px",marginBottom:"14px",paddingBottom:"2px"}}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)}
                style={{...BN,display:"flex",alignItems:"center",gap:"5px",padding:"7px 13px",borderRadius:"8px",
                  fontSize:"12px",letterSpacing:"0.1em",whiteSpace:"nowrap",cursor:"pointer",border:"none",
                  background:tab===t.id?"#ca8a04":"#161616",color:tab===t.id?"#000":"#52525b"}}>
                {t.icon} {t.label.toUpperCase()}
                {t.id==="comments"&&<span style={{background:"#1a1400",color:"#facc15",borderRadius:"999px",padding:"0 5px",...MONO,fontSize:"9px"}}>3</span>}
              </button>
            ))}
          </div>
          {renderTab()}
        </>)}

        {!data&&!loading&&!error&&(<>
          <div style={{textAlign:"center",padding:"36px 16px"}}>
            <div style={{fontSize:"44px",marginBottom:"10px"}}>🔧</div>
            <h2 style={{...BN,fontSize:"26px",letterSpacing:"0.16em",color:"#e4e4e7",marginBottom:"6px"}}>TECHNICIAN SPEC ENGINE</h2>
            <p style={{...RAJ,color:"#52525b",fontSize:"14px",maxWidth:"340px",margin:"0 auto 20px",lineHeight:1.7}}>
              Full hardware specs, OEM part numbers, screen & battery replacements, tempered glass compatibility & repair data — all in one shot.
            </p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"7px",maxWidth:"300px",margin:"0 auto"}}>
              {["Samsung Galaxy A54","iPhone 15 Pro","Redmi Note 13","OnePlus 12R"].map(s=>(
                <button key={s} onClick={()=>setQuery(s)}
                  style={{...RAJ,background:"#111",border:"1px solid #1e1e1e",borderRadius:"8px",
                    padding:"10px 12px",fontSize:"12px",color:"#52525b",cursor:"pointer",textAlign:"left",fontWeight:700}}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <CommentsTab phone=""/>
        </>)}
      </div>
    </div>
  );
}
