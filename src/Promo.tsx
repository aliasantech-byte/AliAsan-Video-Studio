import React from 'react';
import {
  AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig
} from 'remotion';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/700.css';

const GOLD = '#ffd34e';
const BLUE = '#49b8ff';
const NAVY = '#07152d';
const WHITE = '#f6f9ff';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const ParticleField: React.FC<{frame:number; vertical:boolean}> = ({frame, vertical}) => (
  <>
    {Array.from({length:42}, (_,i) => {
      const x = (i*37.7 + frame*(0.12 + (i%4)*0.055)) % 100;
      const y = (i*23.9 + frame*(0.07 + (i%5)*0.035)) % 100;
      const size = 2 + (i%4)*1.5;
      return <div key={i} style={{
        position:'absolute', left:`${x}%`, top:`${y}%`, width:size, height:size,
        borderRadius:99, background:i%3===0?GOLD:BLUE, opacity:.22+(i%5)*.09,
        boxShadow:`0 0 15px ${i%3===0?GOLD:BLUE}`
      }}/>;
    })}
    <div style={{
      position:'absolute',left:'-20%',right:'-20%',bottom:vertical?'-8%':'-35%',height:'58%',
      transform:'perspective(700px) rotateX(68deg)',
      backgroundImage:'linear-gradient(rgba(73,184,255,.13) 1px, transparent 1px),linear-gradient(90deg,rgba(73,184,255,.13) 1px,transparent 1px)',
      backgroundSize:vertical?'58px 58px':'76px 76px',
      maskImage:'linear-gradient(to bottom,transparent,black 35%,transparent)'
    }}/>
  </>
);

const BrandCore: React.FC<{frame:number; scale:number}> = ({frame,scale}) => {
  const turn = frame*1.25;
  const pulse = 1 + Math.sin(frame/8)*.025;
  return <div style={{width:scale,height:scale,position:'relative',transform:`scale(${pulse})`,transformStyle:'preserve-3d'}}>
    <div style={{position:'absolute',inset:'3%',borderRadius:'50%',border:`5px solid ${GOLD}`,transform:`rotateX(72deg) rotateZ(${turn}deg)`,boxShadow:`0 0 24px ${GOLD}, inset 0 0 18px ${GOLD}`}}/>
    <div style={{position:'absolute',inset:'10%',borderRadius:'50%',border:`3px solid ${BLUE}`,transform:`rotateY(70deg) rotateZ(${-turn*.72}deg)`,boxShadow:`0 0 28px ${BLUE}`}}/>
    <div style={{position:'absolute',inset:'17%',borderRadius:'50%',background:'radial-gradient(circle at 30% 23%,#fff8d8 0%,#ffe47a 12%,#ffc52e 38%,#b86b0a 78%,#56320a 100%)',boxShadow:'0 25px 65px rgba(0,0,0,.55),0 0 65px rgba(255,195,46,.42)',display:'flex',alignItems:'center',justifyContent:'center',transform:`rotateY(${Math.sin(frame/24)*9}deg)`,transformStyle:'preserve-3d'}}>
      <div style={{fontSize:scale*.48,fontWeight:700,color:NAVY,lineHeight:1,textShadow:'0 4px 0 rgba(255,255,255,.28)',transform:'translateY(-2%)'}}>A</div>
      <div style={{position:'absolute',width:'18%',height:'18%',borderRadius:'50%',background:'#fff9d6',filter:'blur(2px)',top:'12%',left:'17%',opacity:.75}}/>
    </div>
    {[0,1,2,3,4,5].map(i=><div key={i} style={{position:'absolute',width:scale*.045,height:scale*.045,borderRadius:50,background:i%2?BLUE:GOLD,boxShadow:`0 0 20px ${i%2?BLUE:GOLD}`,left:`${50+43*Math.cos(turn/35+i*Math.PI/3)}%`,top:`${50+43*Math.sin(turn/35+i*Math.PI/3)}%`}}/>)}
  </div>;
};

const Phone: React.FC<{frame:number; vertical:boolean}> = ({frame,vertical}) => {
  const rise = spring({frame:frame-88,fps:30,config:{damping:14,stiffness:75}});
  return <div style={{width:vertical?245:220,height:vertical?440:390,position:'relative',opacity:interpolate(rise,[0,1],[0,1]),transform:`perspective(1100px) rotateY(${vertical?-13: -19}deg) rotateX(5deg) rotateZ(${-5+Math.sin(frame/18)*1.4}deg) translateY(${(1-rise)*90}px)`,transformStyle:'preserve-3d',borderRadius:38,padding:9,background:'linear-gradient(135deg,#d9e8ff,#344b70 22%,#091326 58%,#8ca5c8)',boxShadow:'25px 35px 65px rgba(0,0,0,.48),0 0 38px rgba(73,184,255,.18)'}}>
    <div style={{height:'100%',borderRadius:30,overflow:'hidden',background:'linear-gradient(160deg,#102b50,#071326 75%)',border:'1px solid rgba(255,255,255,.2)',padding:17,boxSizing:'border-box',fontFamily:'Vazirmatn'}}>
      <div style={{height:8,width:68,borderRadius:9,background:'#020711',margin:'0 auto 24px'}}/>
      <div style={{color:GOLD,fontSize:13,fontWeight:700,textAlign:'right'}}>علی آسان</div>
      <div style={{fontSize:23,color:WHITE,fontWeight:700,textAlign:'right',lineHeight:1.55,marginTop:18}}>تکنولوژی<br/>به زبان ساده</div>
      <div style={{height:3,width:'55%',margin:'13px 0 17px auto',background:GOLD,borderRadius:5}}/>
      {['آموزش موبایل','ابزارهای کاربردی','امنیت دیجیتال'].map((s,i)=><div key={s} style={{display:'flex',alignItems:'center',gap:9,marginTop:13,background:'rgba(255,255,255,.075)',border:'1px solid rgba(255,255,255,.08)',padding:'10px 9px',borderRadius:13,color:'#e6f0ff',fontSize:12}}>
        <div style={{width:25,height:25,borderRadius:8,background:i===1?GOLD:BLUE,opacity:.9}}/>
        <span style={{flex:1,textAlign:'right'}}>{s}</span>
      </div>)}
      <div style={{position:'absolute',bottom:25,left:25,right:25,height:5,borderRadius:9,background:'rgba(255,255,255,.25)'}}/>
    </div>
  </div>;
};

const ServiceTile: React.FC<{title:string; sub:string; x:number; y:number; frame:number; index:number}> = ({title,sub,x,y,frame,index}) => {
  const p = spring({frame:frame-(170+index*9),fps:30,config:{damping:13,stiffness:80}});
  const bob = Math.sin(frame/13+index)*7;
  return <div style={{position:'absolute',left:`${x}%`,top:`${y}%`,width:220,padding:'17px 19px',borderRadius:20,background:'linear-gradient(145deg,rgba(27,58,98,.94),rgba(7,19,40,.96))',border:'1px solid rgba(121,191,255,.35)',boxShadow:'0 18px 38px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.12)',opacity:p,transform:`translateY(${(1-p)*45+bob}px) rotateY(-12deg) rotateX(5deg)`,fontFamily:'Vazirmatn',textAlign:'right'}}>
    <div style={{fontSize:23,color:index%2?GOLD:BLUE,fontWeight:700,marginBottom:5}}>✦</div>
    <div style={{fontSize:20,color:WHITE,fontWeight:700}}>{title}</div>
    <div style={{fontSize:12,color:'#a9c5e8',marginTop:5}}>{sub}</div>
  </div>;
};

export const Promo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width,height,fps} = useVideoConfig();
  const vertical = height>width;
  const t = frame/fps;
  const titleSize = vertical?66:76;
  const headerStyle: React.CSSProperties = {position:'absolute',top:vertical?'4.5%':'5%',left:0,right:0,textAlign:'center',fontSize:vertical?19:18,letterSpacing:4,color:GOLD,fontWeight:700};
  const fade = (start:number,end:number) => interpolate(frame,[start,start+14,end-12,end],[0,1,1,0],clamp);
  const scene1 = fade(0,86);
  const scene2 = fade(78,174);
  const scene3 = fade(166,274);
  const scene4 = interpolate(frame,[264,282,360,390],[0,1,1,0],clamp);
  const logoScale = vertical?Math.min(width*.72,430):Math.min(height*.66,470);
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 34%,#173b68 0%,#0a1c39 38%,#050c1b 78%,#020611 100%)',color:WHITE,fontFamily:'Vazirmatn, sans-serif',overflow:'hidden'}}>
    <AbsoluteFill style={{background:'linear-gradient(115deg,rgba(255,255,255,.035),transparent 28%,transparent 72%,rgba(73,184,255,.045))'}}/>
    <ParticleField frame={frame} vertical={vertical}/>
    <div style={headerStyle}>ALI ASAN <span style={{color:BLUE}}> / </span> TECHNOLOGY</div>

    {/* Scene 1 — cinematic 3D brand reveal */}
    <div style={{position:'absolute',inset:0,opacity:scene1,transform:`scale(${interpolate(frame,[0,70],[.82,1.08],clamp)})`}}>
      <div style={{position:'absolute',left:0,right:0,top:vertical?'12%':'8%',display:'flex',justifyContent:'center'}}>
        <BrandCore frame={frame} scale={logoScale}/>
      </div>
      <div style={{position:'absolute',left:'5%',right:'5%',top:vertical?'59%':'65%',textAlign:'center'}}>
        <div style={{fontSize:titleSize,fontWeight:700,textShadow:'0 8px 35px rgba(0,0,0,.45)'}}>فناوری، یک قدم ساده‌تر</div>
        <div style={{fontSize:vertical?31:30,color:GOLD,marginTop:12}}>با علی آسان</div>
      </div>
    </div>

    {/* Scene 2 — floating smartphone */}
    <div style={{position:'absolute',inset:0,opacity:scene2}}>
      <div style={{position:'absolute',left:vertical?'50%':'67%',top:vertical?'20%':'18%',transform:vertical?'translateX(-50%)':'translateX(-50%)'}}>
        <Phone frame={frame} vertical={vertical}/>
      </div>
      <div style={{position:'absolute',left:vertical?'7%':'7%',right:vertical?'7%':'38%',top:vertical?'70%':'31%',textAlign:vertical?'center':'right',transform:`translateY(${interpolate(frame,[82,120],[50,0],clamp)}px)`}}>
        <div style={{fontSize:titleSize,fontWeight:700,lineHeight:1.45}}>یادگیری<br/>بدون پیچیدگی</div>
        <div style={{fontSize:vertical?27:26,color:GOLD,marginTop:12}}>آموزش‌هایی که به کار می‌آیند</div>
      </div>
    </div>

    {/* Scene 3 — service ecosystem */}
    <div style={{position:'absolute',inset:0,opacity:scene3}}>
      <div style={{position:'absolute',top:vertical?'16%':'18%',left:'5%',right:'5%',textAlign:'center'}}>
        <div style={{fontSize:titleSize,fontWeight:700}}>همراه دنیای دیجیتال</div>
        <div style={{fontSize:vertical?25:24,color:GOLD,marginTop:8}}>دانش، ابزار و راهکار در یک مسیر</div>
      </div>
      <div style={{position:'absolute',left:vertical?'50%':'50%',top:vertical?'40%':'43%',transform:'translateX(-50%)'}}>
        <BrandCore frame={frame+80} scale={vertical?190:175}/>
      </div>
      {vertical ? <>
        <ServiceTile title="آموزش تکنولوژی" sub="یادگیری ساده و کاربردی" x={4} y={65} frame={frame} index={0}/>
        <ServiceTile title="ابزارهای آسان" sub="امکانات مفید برای موبایل" x={48} y={65} frame={frame} index={1}/>
        <ServiceTile title="خدمات دیجیتال" sub="راهکار برای کسب‌وکارها" x={25} y={81} frame={frame} index={2}/>
      </> : <>
        <ServiceTile title="آموزش تکنولوژی" sub="یادگیری ساده و کاربردی" x={4} y={65} frame={frame} index={0}/>
        <ServiceTile title="ابزارهای آسان" sub="امکانات مفید برای موبایل" x={39} y={65} frame={frame} index={1}/>
        <ServiceTile title="خدمات دیجیتال" sub="راهکار برای کسب‌وکارها" x={73} y={65} frame={frame} index={2}/>
      </>}
    </div>

    {/* Scene 4 — premium end card */}
    <div style={{position:'absolute',inset:0,opacity:scene4}}>
      <div style={{position:'absolute',left:0,right:0,top:vertical?'17%':'9%',display:'flex',justifyContent:'center',transform:`scale(${interpolate(frame,[270,310],[.7,1],clamp)})`}}>
        <BrandCore frame={frame+150} scale={vertical?logoScale*.72:logoScale*.68}/>
      </div>
      <div style={{position:'absolute',left:'5%',right:'5%',top:vertical?'60%':'57%',textAlign:'center'}}>
        <div style={{fontSize:vertical?78:90,fontWeight:700,color:WHITE,textShadow:'0 8px 30px rgba(0,0,0,.45)'}}>علی آسان</div>
        <div style={{fontSize:vertical?34:38,color:GOLD,fontWeight:700,marginTop:4}}>آموزش آسان تکنولوژی</div>
        <div style={{height:4,width:vertical?330:430,margin:'28px auto',borderRadius:8,background:`linear-gradient(90deg,transparent,${GOLD},${BLUE},transparent)`,boxShadow:`0 0 25px ${BLUE}`}}/>
        <div style={{fontSize:vertical?24:25,color:'#d1e2fa'}}>آینده رو یاد بگیر، نه اینکه فقط منتظرش بمونی!</div>
        <div style={{fontSize:vertical?20:19,color:'#86b8eb',marginTop:26,letterSpacing:2}}>FOLLOW  •  LEARN  •  GROW</div>
      </div>
    </div>

    <div style={{position:'absolute',bottom:vertical?'2.5%':'3%',left:0,right:0,textAlign:'center',fontSize:12,color:'rgba(190,211,239,.5)',letterSpacing:3}}>ALIASAN.IR</div>
  </AbsoluteFill>;
};
