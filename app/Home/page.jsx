'use client';

import { useState } from "react";
import { CargoQuote, CargoShipment, CargoContact } from "@/api/entities";
import { base44 } from "@/api/base44Client";

const C = { navy:"#1B2E5E", green:"#3DAF4B", blue:"#5BB8D4", gray:"#F0F4F8", dark:"#0D1B3E" };
const LOGO = "https://media.base44.com/images/public/69c09ccee411c2a95fdb9709/7310823eb_dda7d6dd-5088-4990-a625-2e74ae560fa0.jpeg";

function Navbar() {
  const links = ["Home","Services","Quote","Track","Contact"];
  return (
    <nav style={{background:C.navy,position:"sticky",top:0,zIndex:200,boxShadow:"0 2px 16px rgba(0,0,0,0.25)"}}>
      {/* Top row: logo centred */}
      <div style={{maxWidth:1200,margin:"0 auto",padding:"14px 20px 10px",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <a href="#home" style={{display:"flex",alignItems:"center",gap:14,textDecoration:"none"}}>
          <img src={LOGO} alt="Cyto-Link" style={{height:72,borderRadius:10,objectFit:"cover",boxShadow:"0 2px 10px rgba(0,0,0,0.3)"}} />
          <div>
            <div style={{color:C.green,fontWeight:900,fontSize:24,letterSpacing:2,whiteSpace:"nowrap"}}>CYTO-LINK LTD.</div>
            <div style={{color:C.blue,fontSize:12,letterSpacing:0.8,whiteSpace:"nowrap",marginTop:2}}>UK ↔ NIGERIA CARGO SPECIALISTS</div>
          </div>
        </a>
      </div>
      {/* Bottom row: nav links centred */}
      <div style={{borderTop:"1px solid rgba(255,255,255,0.1)",padding:"0 20px"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"center",gap:8,height:46}}>
          {links.map(l=>(
            <a key={l} href={`#${l.toLowerCase()}`} style={{color:"#c8d8f0",textDecoration:"none",fontSize:13,fontWeight:600,padding:"6px 14px",borderRadius:6,transition:"all 0.2s"}}
              onMouseEnter={e=>{e.target.style.color=C.green;e.target.style.background="rgba(61,175,75,0.12)"}}
              onMouseLeave={e=>{e.target.style.color="#c8d8f0";e.target.style.background="transparent"}}>{l}</a>
          ))}
          <a href="/dashboard" style={{background:C.green,color:"#fff",padding:"6px 16px",borderRadius:6,textDecoration:"none",fontSize:13,fontWeight:700,marginLeft:8}}>👤 My Account</a>
          <a href="#" onClick={e=>{e.preventDefault();base44.auth.redirectToLogin(window.location.href)}} style={{background:"rgba(255,255,255,0.15)",color:"#fff",padding:"6px 16px",borderRadius:6,textDecoration:"none",fontSize:13,fontWeight:700,marginLeft:4,border:"1px solid rgba(255,255,255,0.25)"}}>🔐 Login</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" style={{background:`linear-gradient(150deg,${C.dark} 0%,${C.navy} 55%,#174d2a 100%)`,color:"#fff",padding:"110px 24px 90px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(61,175,75,0.08)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:-60,left:-60,width:220,height:220,borderRadius:"50%",background:"rgba(91,184,212,0.07)",pointerEvents:"none"}}/>
      <div style={{maxWidth:820,margin:"0 auto",position:"relative"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(61,175,75,0.18)",border:"1px solid rgba(61,175,75,0.4)",color:C.green,padding:"6px 18px",borderRadius:20,fontSize:13,fontWeight:600,marginBottom:24}}>
          🚢 ✈️ &nbsp; Trusted UK–Nigeria Cargo Since 2015
        </div>
        <h1 style={{fontSize:"clamp(30px,5vw,58px)",fontWeight:900,margin:"0 0 22px",lineHeight:1.12}}>
          Ship Anything Between<br/><span style={{color:C.green}}>UK & Nigeria</span> — Fast & Safe
        </h1>
        <p style={{fontSize:17,color:"#bcd4ff",maxWidth:560,margin:"0 auto 40px",lineHeight:1.75}}>
          Air cargo in 5–7 days. Sea freight in 6–8 weeks. Door-to-door collection & delivery. Instant freight cost calculator.
        </p>
        <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap"}}>
          <a href="#quote" style={{background:C.green,color:"#fff",padding:"15px 38px",borderRadius:8,fontWeight:800,fontSize:15,textDecoration:"none"}}>Calculate Freight Cost</a>
          <a href="#track" style={{background:"transparent",color:"#fff",padding:"15px 38px",borderRadius:8,fontWeight:700,fontSize:15,textDecoration:"none",border:"2px solid rgba(255,255,255,0.35)"}}>Track My Shipment</a>
          </div>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginTop:14}}>
            <a href="#quote" style={{background:"rgba(255,255,255,0.12)",color:"#fff",padding:"13px 36px",borderRadius:8,fontWeight:700,fontSize:15,textDecoration:"none",border:"1px solid rgba(255,255,255,0.25)"}}>Get a Quote</a>
        </div>
        <div style={{display:"flex",gap:48,justifyContent:"center",marginTop:64,flexWrap:"wrap"}}>
          {[["500+","Happy Clients"],["10,000+","Deliveries"],["5–7 Days","Air Freight"],["6–8 Wks","Sea Freight"]].map(([n,l])=>(
            <div key={l}><div style={{fontSize:30,fontWeight:900,color:C.green}}>{n}</div><div style={{fontSize:12,color:"#8aa4cc",marginTop:2}}>{l}</div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const list=[
    {icon:"✈️",title:"Air Cargo",desc:"Express delivery in 5–7 business days. Perfect for urgent or valuable items.",price:"From £4.50/kg (Nigeria→UK) / £6.50/kg (UK→Nigeria)",color:C.blue},
    {icon:"🚢",title:"Sea Cargo",desc:"Cost-effective solution for large or heavy shipments. 6–8 weeks transit.",price:"From £3/kg",color:C.green},
    {icon:"🚪",title:"Door-to-Door",desc:"We collect from your UK address and deliver to any location in Nigeria.",price:"Included",color:C.navy},
    {icon:"📦",title:"Packing & Wrapping",desc:"Professional packing ensures your goods are protected throughout the journey.",price:"On request",color:"#8E44AD"},
    {icon:"🛃",title:"Customs Clearance",desc:"Full import/export documentation handled by our experienced team.",price:"Included",color:"#E67E22"},
    {icon:"📡",title:"Live Tracking",desc:"Real-time shipment updates at every stage, accessible 24/7 online.",price:"Free",color:"#E74C3C"},
  ];
  return (
    <section id="services" style={{background:C.gray,padding:"90px 24px"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:56}}>
          <div style={{display:"inline-block",background:C.green,color:"#fff",padding:"4px 16px",borderRadius:12,fontSize:12,fontWeight:700,marginBottom:12}}>WHAT WE OFFER</div>
          <h2 style={{fontSize:38,fontWeight:900,color:C.navy,margin:"0 0 14px"}}>Our Services</h2>
          <p style={{color:"#666",fontSize:16,maxWidth:480,margin:"0 auto"}}>End-to-end cargo solutions — from your door in the UK to anywhere in Nigeria.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:22}}>
          {list.map(s=>(
            <div key={s.title} style={{background:"#fff",borderRadius:14,padding:28,boxShadow:"0 4px 18px rgba(0,0,0,0.06)",borderTop:`4px solid ${s.color}`,transition:"all 0.25s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.boxShadow="0 10px 30px rgba(0,0,0,0.12)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 18px rgba(0,0,0,0.06)"}}>
              <div style={{fontSize:38,marginBottom:14}}>{s.icon}</div>
              <div style={{fontWeight:800,color:C.navy,fontSize:17,marginBottom:8}}>{s.title}</div>
              <div style={{color:"#666",fontSize:14,lineHeight:1.65,marginBottom:14}}>{s.desc}</div>
              <div style={{fontWeight:800,color:s.color,fontSize:15}}>{s.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  const [form,setForm]=useState({customer_name:"",customer_email:"",customer_phone:"",shipping_type:"air",route:"uk-nigeria",pickup_address:"",delivery_address:"",items:[{description:"",weight:"",length:"",width:"",height:"",quantity:1}]});
  const [result,setResult]=useState(null);
  const [loading,setLoading]=useState(false);
  const [done,setDone]=useState(false);
  const [qNum,setQNum]=useState("");

  const upd=(i,f,v)=>{const it=[...form.items];it[i]={...it[i],[f]:v};setForm({...form,items:it})};
  const addItem=()=>setForm({...form,items:[...form.items,{description:"",weight:"",length:"",width:"",height:"",quantity:1}]});
  const rmItem=i=>setForm({...form,items:form.items.filter((_,x)=>x!==i)});

  const calc=()=>{
    let tw=0,tv=0,cbm=0;
    form.items.forEach(it=>{
      const w=+it.weight||0,l=+it.length||0,wd=+it.width||0,h=+it.height||0,q=+it.quantity||1;
      tw+=w*q; tv+=(l*wd*h/5000)*q; cbm+=(l*wd*h/1000000)*q;
    });
    const ch=Math.max(tw,tv);
    const airRate = form.shipping_type==="air" ? (form.route==="nigeria-uk" ? 4.5 : 6.5) : 3;
    return {tw,tv:+tv.toFixed(2),cbm:+cbm.toFixed(4),ch:+ch.toFixed(2),cost:+(ch*airRate).toFixed(2)};
  };

  const handleCalc=e=>{e.preventDefault();setResult(calc())};
  const handleSubmit=async()=>{
    if(!form.customer_name||!form.customer_email)return alert("Please enter your name and email.");
    setLoading(true);
    try{
      const r=result||calc();
      const qn="CL-"+Math.random().toString(36).substr(2,8).toUpperCase();
      await CargoQuote.create({...form,quote_number:qn,total_weight:r.tw,volumetric_weight:r.tv,chargeable_weight:r.ch,cbm:r.cbm,estimated_cost:r.cost,currency:"£",status:"pending"});
      setQNum(qn);setDone(true);
    }catch{alert("Error submitting. Please try again.")}
    setLoading(false);
  };

  if(done)return(
    <section id="quote" style={{background:"#fff",padding:"90px 24px"}}>
      <div style={{maxWidth:560,margin:"0 auto",textAlign:"center",background:C.gray,borderRadius:20,padding:"60px 40px"}}>
        <div style={{fontSize:64,marginBottom:16}}>✅</div>
        <h2 style={{color:C.navy,fontWeight:900,fontSize:26,margin:"0 0 12px"}}>Quote Request Sent!</h2>
        <div style={{background:C.navy,color:C.green,fontFamily:"monospace",fontWeight:800,fontSize:20,padding:"12px 24px",borderRadius:10,display:"inline-block",margin:"8px 0 16px"}}>{qNum}</div>
        <p style={{color:"#555",fontSize:15,marginBottom:28}}>We'll contact you within 2 hours to confirm your booking. Save your quote number above!</p>
        <button onClick={()=>{setDone(false);setResult(null);setForm({...form,customer_name:"",customer_email:"",customer_phone:"",pickup_address:"",delivery_address:"",items:[{description:"",weight:"",length:"",width:"",height:"",quantity:1}]})}}
          style={{background:C.green,color:"#fff",padding:"13px 30px",borderRadius:8,border:"none",fontWeight:700,cursor:"pointer"}}>Get Another Quote</button>
      </div>
    </section>
  );

  return(
    <section id="quote" style={{background:"#fff",padding:"90px 24px"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <div style={{display:"inline-block",background:C.navy,color:"#fff",padding:"4px 16px",borderRadius:12,fontSize:12,fontWeight:700,marginBottom:12}}>INSTANT ESTIMATE</div>
          <h2 style={{fontSize:38,fontWeight:900,color:C.navy,margin:"0 0 12px"}}>Freight Cost Calculator</h2>
          <p style={{color:"#666",fontSize:16}}>Add your items, get an instant quote, and submit your booking request.</p>
        </div>
        <form onSubmit={handleCalc} style={{background:C.gray,borderRadius:18,padding:36}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:28}}>
            <div>
              <label style={{fontWeight:700,color:C.navy,fontSize:13,display:"block",marginBottom:8}}>Shipping Method</label>
              <select value={form.shipping_type} onChange={e=>setForm({...form,shipping_type:e.target.value})}
                style={{width:"100%",padding:"12px 14px",borderRadius:8,border:"1px solid #d0dce8",fontSize:14,background:"#fff",cursor:"pointer"}}>
                <option value="air">✈️ Air Cargo — {form.route==="nigeria-uk"?"£4.50/kg":"£6.50/kg"} (5–7 days)</option>
                <option value="sea">🚢 Sea Cargo — £3/kg (6–8 weeks)</option>
              </select>
            </div>
            <div>
              <label style={{fontWeight:700,color:C.navy,fontSize:13,display:"block",marginBottom:8}}>Route</label>
              <select value={form.route} onChange={e=>setForm({...form,route:e.target.value})}
                style={{width:"100%",padding:"12px 14px",borderRadius:8,border:"1px solid #d0dce8",fontSize:14,background:"#fff",cursor:"pointer"}}>
                <option value="uk-nigeria">🇬🇧 UK → 🇳🇬 Nigeria</option>
                <option value="nigeria-uk">🇳🇬 Nigeria → 🇬🇧 UK</option>
              </select>
            </div>
          </div>
          <div style={{marginBottom:28}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontWeight:800,color:C.navy,fontSize:16}}>📦 Cargo Items</div>
              <button type="button" onClick={addItem} style={{background:C.green,color:"#fff",border:"none",padding:"8px 16px",borderRadius:7,cursor:"pointer",fontWeight:700,fontSize:13}}>+ Add Item</button>
            </div>
            {form.items.map((it,idx)=>(
              <div key={idx} style={{background:"#fff",borderRadius:10,padding:"18px 20px",marginBottom:10,border:"1px solid #dce8f0",position:"relative"}}>
                {form.items.length>1&&<button type="button" onClick={()=>rmItem(idx)} style={{position:"absolute",top:8,right:10,background:"#fee2e2",color:"#c00",border:"none",borderRadius:5,padding:"2px 8px",cursor:"pointer",fontSize:13}}>✕</button>}
                <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr",gap:12,marginBottom:12}}>
                  <div>
                    <label style={{fontSize:11,color:"#777",display:"block",marginBottom:4}}>Description</label>
                    <input value={it.description} onChange={e=>upd(idx,"description",e.target.value)} placeholder="e.g. Clothing, Electronics"
                      style={{width:"100%",padding:"10px 12px",borderRadius:6,border:"1px solid #ddd",fontSize:14,boxSizing:"border-box"}}/>
                  </div>
                  <div>
                    <label style={{fontSize:11,color:"#777",display:"block",marginBottom:4}}>Weight (kg)</label>
                    <input type="number" min="0" value={it.weight} onChange={e=>upd(idx,"weight",e.target.value)} placeholder="0"
                      style={{width:"100%",padding:"10px 12px",borderRadius:6,border:"1px solid #ddd",fontSize:14,boxSizing:"border-box"}}/>
                  </div>
                  <div>
                    <label style={{fontSize:11,color:"#777",display:"block",marginBottom:4}}>Quantity</label>
                    <input type="number" min="1" value={it.quantity} onChange={e=>upd(idx,"quantity",e.target.value)}
                      style={{width:"100%",padding:"10px 12px",borderRadius:6,border:"1px solid #ddd",fontSize:14,boxSizing:"border-box"}}/>
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
                  {["length","width","height"].map(d=>(
                    <div key={d}>
                      <label style={{fontSize:11,color:"#777",display:"block",marginBottom:4}}>{d.charAt(0).toUpperCase()+d.slice(1)} (cm)</label>
                      <input type="number" min="0" value={it[d]} onChange={e=>upd(idx,d,e.target.value)} placeholder="0"
                        style={{width:"100%",padding:"10px 12px",borderRadius:6,border:"1px solid #ddd",fontSize:14,boxSizing:"border-box"}}/>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button type="submit" style={{width:"100%",background:C.navy,color:"#fff",padding:16,borderRadius:10,border:"none",fontWeight:800,fontSize:16,cursor:"pointer",marginBottom:20}}>
            🧮 Calculate Freight Cost
          </button>
          {result&&(
            <div style={{background:`linear-gradient(135deg,${C.navy},#243A6E)`,borderRadius:14,padding:28,color:"#fff"}}>
              <div style={{fontWeight:800,fontSize:18,marginBottom:18}}>📊 Your Estimate</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:14,marginBottom:18}}>
                {[["Actual Weight",`${result.tw} kg`],["Volumetric",`${result.tv} kg`],["Chargeable",`${result.ch} kg`],["CBM",`${result.cbm} m³`]].map(([l,v])=>(
                  <div key={l} style={{background:"rgba(255,255,255,0.1)",borderRadius:8,padding:"12px 14px",textAlign:"center"}}>
                    <div style={{fontSize:11,color:"#aac0e8",marginBottom:4}}>{l}</div>
                    <div style={{fontWeight:700,fontSize:16}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{background:C.green,borderRadius:12,padding:"20px 24px",textAlign:"center",marginBottom:24}}>
                <div style={{fontSize:13,opacity:0.9,marginBottom:4}}>Estimated Cost ({form.shipping_type==="air"?(form.route==="nigeria-uk"?"Air £4.50/kg":"Air £6.50/kg"):"Sea £3/kg"})</div>
                <div style={{fontSize:44,fontWeight:900}}>£{result.cost.toLocaleString()}</div>
                <div style={{fontSize:12,opacity:0.8,marginTop:4}}>{form.shipping_type==="air"?"Delivery in 5–7 business days":"Delivery in 6–8 weeks"}</div>
              </div>
              <div style={{fontWeight:700,fontSize:15,marginBottom:16}}>📋 Complete Your Details to Submit</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[["customer_name","Full Name","text"],["customer_email","Email","email"],["customer_phone","Phone / WhatsApp","tel"],["pickup_address","Pickup Address (UK)","text"]].map(([f,l,t])=>(
                  <div key={f}>
                    <label style={{fontSize:11,opacity:0.8,display:"block",marginBottom:4}}>{l}</label>
                    <input type={t} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})} placeholder={l}
                      style={{width:"100%",padding:"10px 12px",borderRadius:7,border:"none",fontSize:14,background:"rgba(255,255,255,0.15)",color:"#fff",boxSizing:"border-box"}}/>
                  </div>
                ))}
              </div>
              <div style={{marginTop:12,marginBottom:16}}>
                <label style={{fontSize:11,opacity:0.8,display:"block",marginBottom:4}}>Delivery Address (Nigeria)</label>
                <input value={form.delivery_address} onChange={e=>setForm({...form,delivery_address:e.target.value})} placeholder="Full delivery address in Nigeria"
                  style={{width:"100%",padding:"10px 12px",borderRadius:7,border:"none",fontSize:14,background:"rgba(255,255,255,0.15)",color:"#fff",boxSizing:"border-box"}}/>
              </div>
              <button type="button" onClick={handleSubmit} disabled={loading}
                style={{width:"100%",background:C.green,color:"#fff",padding:15,borderRadius:10,border:"none",fontWeight:800,fontSize:15,cursor:"pointer"}}>
                {loading?"Submitting...":"✅ Submit Quote Request"}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function TrackSection() {
  const [num,setNum]=useState("");
  const [ship,setShip]=useState(null);
  const [notFound,setNotFound]=useState(false);
  const [loading,setLoading]=useState(false);
  const steps=["booked","collected","in-transit","customs","out-for-delivery","delivered"];
  const labels={booked:"Booked",collected:"Collected","in-transit":"In Transit",customs:"Customs","out-for-delivery":"Out for Delivery",delivered:"Delivered"};

  const track=async e=>{
    e.preventDefault();if(!num.trim())return;
    setLoading(true);setNotFound(false);setShip(null);
    try{
      const res=await CargoShipment.filter({tracking_number:num.trim().toUpperCase()});
      res&&res.length>0?setShip(res[0]):setNotFound(true);
    }catch{setNotFound(true)}
    setLoading(false);
  };
  const idx=ship?steps.indexOf(ship.status):-1;

  return(
    <section id="track" style={{background:C.gray,padding:"90px 24px"}}>
      <div style={{maxWidth:720,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <div style={{display:"inline-block",background:C.blue,color:"#fff",padding:"4px 16px",borderRadius:12,fontSize:12,fontWeight:700,marginBottom:12}}>REAL-TIME TRACKING</div>
          <h2 style={{fontSize:38,fontWeight:900,color:C.navy,margin:"0 0 12px"}}>Track Your Shipment</h2>
          <p style={{color:"#666",fontSize:16}}>Enter your tracking number to see live status updates.</p>
        </div>
        <form onSubmit={track} style={{display:"flex",gap:10,marginBottom:28}}>
          <input value={num} onChange={e=>setNum(e.target.value)} placeholder="e.g. CL-ABC12345"
            style={{flex:1,padding:"15px 20px",borderRadius:10,border:"2px solid #d0dce8",fontSize:15,outline:"none"}}
            onFocus={e=>e.target.style.borderColor=C.green} onBlur={e=>e.target.style.borderColor="#d0dce8"}/>
          <button type="submit" style={{background:C.navy,color:"#fff",padding:"15px 28px",borderRadius:10,border:"none",fontWeight:700,fontSize:15,cursor:"pointer",whiteSpace:"nowrap"}}>
            {loading?"...":"🔍 Track"}
          </button>
        </form>
        {notFound&&<div style={{background:"#fff8e1",border:"1px solid #fbbf24",borderRadius:12,padding:"18px 24px",textAlign:"center",color:"#92400e",fontSize:14}}>⚠️ No shipment found for <strong>{num}</strong>. Please check your tracking number.</div>}
        {ship&&(
          <div style={{background:"#fff",borderRadius:16,padding:32,boxShadow:"0 6px 24px rgba(0,0,0,0.09)"}}>
            <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:24}}>
              <div>
                <div style={{fontSize:12,color:"#999",marginBottom:2}}>Tracking Number</div>
                <div style={{fontWeight:900,fontSize:20,color:C.navy,fontFamily:"monospace"}}>{ship.tracking_number}</div>
                <div style={{fontSize:13,color:"#888",marginTop:4}}>{ship.customer_name}</div>
              </div>
              <div style={{background:C.green,color:"#fff",padding:"10px 20px",borderRadius:20,fontWeight:700,fontSize:14,alignSelf:"flex-start"}}>{labels[ship.status]||ship.status}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:14,marginBottom:28}}>
              {[["Route",ship.route?.replace("uk","🇬🇧 UK").replace("nigeria","🇳🇬 Nigeria").replace("-"," → ")],["Method",ship.shipping_type==="air"?"✈️ Air Cargo":"🚢 Sea Cargo"],["Est. Delivery",ship.estimated_delivery||"TBC"],["Description",ship.description||"—"]].map(([l,v])=>(
                <div key={l} style={{background:C.gray,borderRadius:8,padding:"12px 14px"}}>
                  <div style={{fontSize:11,color:"#999",marginBottom:3}}>{l}</div>
                  <div style={{fontWeight:600,color:C.navy,fontSize:14}}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:13,fontWeight:700,color:C.navy,marginBottom:14}}>Shipment Progress</div>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",position:"relative"}}>
              <div style={{position:"absolute",top:13,left:"4%",right:"4%",height:3,background:"#e0e8f0",borderRadius:2,zIndex:0}}>
                <div style={{height:"100%",background:C.green,borderRadius:2,width:idx>=0?`${(idx/(steps.length-1))*100}%`:"0%",transition:"width 0.6s"}}/>
              </div>
              {steps.map((s,i)=>(
                <div key={s} style={{textAlign:"center",flex:1,position:"relative",zIndex:1}}>
                  <div style={{width:28,height:28,borderRadius:"50%",margin:"0 auto 6px",background:i<=idx?C.green:"#e0e8f0",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:i<=idx?"#fff":"#aaa",fontWeight:700,border:i===idx?`3px solid ${C.navy}`:"none"}}>
                    {i<=idx?"✓":i+1}
                  </div>
                  <div style={{fontSize:9,color:i<=idx?C.green:"#bbb",fontWeight:i===idx?800:400,lineHeight:1.3}}>{labels[s]}</div>
                </div>
              ))}
            </div>
            {ship.status_updates?.length>0&&(
              <div style={{marginTop:24,borderTop:"1px solid #eef2f8",paddingTop:18}}>
                <div style={{fontWeight:700,color:C.navy,fontSize:13,marginBottom:10}}>Recent Updates</div>
                {ship.status_updates.slice(-4).reverse().map((u,i)=>(
                  <div key={i} style={{display:"flex",gap:10,marginBottom:8,fontSize:13,color:"#555"}}>
                    <span style={{color:C.blue}}>🕐</span>
                    <span><strong>{new Date(u.date).toLocaleString()}</strong> — {u.note}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function WhyUs() {
  const pts=[
    {icon:"⚡",t:"Same-Day Collection",d:"Book before 12pm for same-day air cargo collection in London."},
    {icon:"💬",t:"WhatsApp Support",d:"Chat directly with our team anytime — fast, personal, no phone queues."},
    {icon:"💷",t:"No Hidden Fees",d:"Transparent pricing. The rate you see is the rate you pay."},
    {icon:"🛃",t:"Customs Experts",d:"We handle all paperwork so your shipment clears customs without delays."},
    {icon:"🗺️",t:"Nationwide Coverage",d:"Collection anywhere in the UK. Delivery anywhere in Nigeria."},
  ];
  return(
    <section style={{background:"#fff",padding:"90px 24px"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:52}}>
          <div style={{display:"inline-block",background:C.green,color:"#fff",padding:"4px 16px",borderRadius:12,fontSize:12,fontWeight:700,marginBottom:12}}>WHY CYTO-LINK</div>
          <h2 style={{fontSize:38,fontWeight:900,color:C.navy,margin:"0 0 12px"}}>Why Choose Us?</h2>
          <p style={{color:"#666",fontSize:16}}>Over a decade of trusted UK–Nigeria freight expertise.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:28}}>
          {pts.map(p=>(
            <div key={p.t} style={{display:"flex",gap:16,alignItems:"flex-start",padding:"20px 0"}}>
              <div style={{background:C.gray,borderRadius:12,width:52,height:52,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{p.icon}</div>
              <div>
                <div style={{fontWeight:800,color:C.navy,fontSize:15,marginBottom:5}}>{p.t}</div>
                <div style={{color:"#666",fontSize:13,lineHeight:1.6}}>{p.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open,setOpen]=useState(null);
  const faqs=[
    ["How long does shipping take?","Air cargo: 5–7 business days. Sea cargo: 6–8 weeks. Times may vary during peak seasons or due to customs delays."],
    ["How is the shipping cost calculated?","We charge per kilogram based on the higher of actual weight vs volumetric weight (L×W×H÷5000). Air cargo: £6.50/kg (UK→Nigeria), £4.50/kg (Nigeria→UK). Sea freight: £3/kg."],
    ["Do you offer door-to-door delivery?","Yes! We collect from your UK address and deliver directly to your recipient anywhere in Nigeria."],
    ["What items are prohibited?","Hazardous materials, weapons, narcotics, flammable liquids, perishable foods, and counterfeit goods. Contact us if unsure."],
    ["How do I track my shipment?","Once your shipment is booked, you'll receive a tracking number. Enter it in the Track Shipment section above for live updates."],
    ["Can I ship from Nigeria to UK?","Absolutely! We operate both UK → Nigeria and Nigeria → UK routes. Use our calculator for both directions."],
    ["How do I pay?","We accept bank transfer and cash. Payment details are provided when we confirm your booking."],
  ];
  return(
    <section id="faq" style={{background:C.gray,padding:"90px 24px"}}>
      <div style={{maxWidth:780,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <div style={{display:"inline-block",background:C.navy,color:"#fff",padding:"4px 16px",borderRadius:12,fontSize:12,fontWeight:700,marginBottom:12}}>FAQ</div>
          <h2 style={{fontSize:38,fontWeight:900,color:C.navy,margin:"0 0 12px"}}>Frequently Asked Questions</h2>
        </div>
        {faqs.map(([q,a],i)=>(
          <div key={i} style={{background:"#fff",borderRadius:12,marginBottom:10,overflow:"hidden",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
            <button onClick={()=>setOpen(open===i?null:i)}
              style={{width:"100%",padding:"18px 24px",background:"none",border:"none",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer",textAlign:"left"}}>
              <span style={{fontWeight:700,color:C.navy,fontSize:15}}>{q}</span>
              <span style={{color:C.green,fontWeight:800,fontSize:20,transition:"transform 0.2s",transform:open===i?"rotate(45deg)":"none"}}>+</span>
            </button>
            {open===i&&<div style={{padding:"0 24px 18px",color:"#555",fontSize:14,lineHeight:1.7}}>{a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form,setForm]=useState({name:"",email:"",phone:"",subject:"",message:""});
  const [done,setDone]=useState(false);
  const [loading,setLoading]=useState(false);

  const submit=async e=>{
    e.preventDefault();setLoading(true);
    try{await CargoContact.create({...form,status:"new"});setDone(true);}
    catch{alert("Error sending. Please try again.")}
    setLoading(false);
  };

  return(
    <section id="contact" style={{background:"#fff",padding:"90px 24px"}}>
      <div style={{maxWidth:680,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <div style={{display:"inline-block",background:C.green,color:"#fff",padding:"4px 16px",borderRadius:12,fontSize:12,fontWeight:700,marginBottom:12}}>CONTACT US</div>
          <h2 style={{fontSize:38,fontWeight:900,color:C.navy,margin:"0 0 12px"}}>Get In Touch</h2>
          <p style={{color:"#666",fontSize:16}}>Ready to ship? Have a question? We're here to help.</p>
        </div>
        <div style={{background:C.gray,borderRadius:18,padding:36}}>
          {done?(
            <div style={{textAlign:"center",padding:"40px 0"}}>
              <div style={{fontSize:56}}>✅</div>
              <div style={{fontWeight:900,color:C.navy,fontSize:22,margin:"16px 0 8px"}}>Message Sent!</div>
              <p style={{color:"#666"}}>We'll reply within 2 hours during business hours.</p>
              <button onClick={()=>{setDone(false);setForm({name:"",email:"",phone:"",subject:"",message:""})}}
                style={{background:C.green,color:"#fff",padding:"12px 28px",borderRadius:8,border:"none",fontWeight:700,cursor:"pointer",marginTop:16}}>Send Another</button>
            </div>
          ):(
            <form onSubmit={submit}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
                {[["name","Full Name","text"],["email","Email","email"],["phone","Phone / WhatsApp","tel"],["subject","Subject","text"]].map(([f,l,t])=>(
                  <div key={f}>
                    <label style={{fontWeight:700,color:C.navy,fontSize:13,display:"block",marginBottom:6}}>{l}</label>
                    <input required={["name","email","subject","message"].includes(f)} type={t} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})} placeholder={l}
                      style={{width:"100%",padding:"11px 14px",borderRadius:8,border:"1px solid #d0dce8",fontSize:14,boxSizing:"border-box"}}/>
                  </div>
                ))}
              </div>
              <div style={{marginBottom:18}}>
                <label style={{fontWeight:700,color:C.navy,fontSize:13,display:"block",marginBottom:6}}>Message</label>
                <textarea required rows={6} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us about your shipment or enquiry..."
                  style={{width:"100%",padding:"11px 14px",borderRadius:8,border:"1px solid #d0dce8",fontSize:14,resize:"vertical",boxSizing:"border-box",minHeight:140,display:"block"}}/>
              </div>
              <button type="submit" disabled={loading} style={{width:"100%",background:C.navy,color:"#fff",padding:14,borderRadius:10,border:"none",fontWeight:800,fontSize:15,cursor:"pointer"}}>
                {loading?"Sending...":"Send Message 📨"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return(
    <footer style={{background:C.dark,color:"#fff",padding:"56px 24px 28px"}}>
      <div style={{maxWidth:1100,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:36,marginBottom:48}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
              <img src={LOGO} alt="Cyto-Link" style={{height:60,borderRadius:8}}/>
              <div><div style={{color:C.green,fontWeight:900,fontSize:15}}>CYTO-LINK LTD.</div><div style={{color:C.blue,fontSize:10}}>UK ↔ NIGERIA CARGO</div></div>
            </div>
            <p style={{color:"#7a9abf",fontSize:13,lineHeight:1.75}}>Your trusted partner for air and sea freight between the United Kingdom and Nigeria. Fast, reliable, insured.</p>
          </div>
          <div>
            <div style={{fontWeight:800,color:C.green,marginBottom:14,fontSize:14}}>Quick Links</div>
            {["Home","Services","Track Shipment","FAQ","Contact"].map(l=>(
              <div key={l} style={{marginBottom:8}}><a href={`#${l.toLowerCase().replace(/ /g,"")}`} style={{color:"#7a9abf",textDecoration:"none",fontSize:13}}>{l}</a></div>
            ))}
          </div>
          <div>
            <div style={{fontWeight:800,color:C.green,marginBottom:14,fontSize:14}}>Shipping Rates</div>
            <div style={{color:"#7a9abf",fontSize:13,lineHeight:2}}>✈️ Air UK→NG: £6.50/kg — 5–7 days<br/>✈️ Air NG→UK: £4.50/kg — 5–7 days<br/>🚢 Sea: £3/kg — 6–8 weeks<br/>🚪 Door-to-Door included<br/>🛃 Customs included</div>
          </div>
          <div>
            <div style={{fontWeight:800,color:C.green,marginBottom:14,fontSize:14}}>Contact Us</div>
            <div style={{color:"#7a9abf",fontSize:13,lineHeight:2}}>📱 WhatsApp: +44 7397 147412<br/>📧 info@cyto-link.uk<br/>📍 Denver Industrial Estate, Ferry Lane North, Rainham Essex RM13 9DD<br/>📍 Lagos, Nigeria</div>
            <a href="https://wa.me/447397147412" target="_blank"
              style={{display:"inline-block",marginTop:14,background:"#25D366",color:"#fff",padding:"10px 20px",borderRadius:8,fontWeight:700,fontSize:13,textDecoration:"none"}}>💬 WhatsApp Us</a>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.08)",paddingTop:22,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <div style={{color:"#4a6a8a",fontSize:12}}>© 2026 Cyto-Link Ltd. All rights reserved.</div>
          <a href="/Admin" style={{color:"#4a6a8a",fontSize:12,textDecoration:"none"}}>Admin Login</a>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="https://wa.me/447397147412?text=Hello%20Cyto-Link%2C%20I%20have%20an%20enquiry%20about%20shipping."
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed", bottom: 28, right: 24, zIndex: 9999,
        display: "flex", alignItems: "center", gap: 10,
        background: "#25D366", color: "#fff",
        padding: hovered ? "13px 20px 13px 16px" : "14px",
        borderRadius: 50, textDecoration: "none",
        boxShadow: "0 4px 20px rgba(37,211,102,0.5)",
        transition: "all 0.3s ease",
        fontWeight: 700, fontSize: 14,
        overflow: "hidden", whiteSpace: "nowrap",
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="white" style={{flexShrink:0}}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {hovered && <span>Chat with us</span>}
    </a>
  );
}

export default function Home() {
  return(
    <div style={{fontFamily:"'Segoe UI',system-ui,Arial,sans-serif",margin:0,padding:0}}>
      <Navbar/><Hero/><Services/><QuoteSection/><TrackSection/><WhyUs/><Contact/><Footer/>
      <WhatsAppButton/>
    </div>
  );
}