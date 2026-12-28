import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/700.css';

const navy = '#08152d';
const gold = '#ffd34e';

const scenes = [
  {from: 0, to: 78, title: 'دنیای تکنولوژی', sub: 'ساده‌تر از همیشه', tag: 'ALI ASAN'},
  {from: 78, to: 156, title: 'یاد بگیر؛', sub: 'هوشمندانه‌تر زندگی کن', tag: 'آموزش آسان'},
  {from: 156, to: 246, title: 'ابزارهای کاربردی', sub: 'آموزش • اپلیکیشن • خدمات دیجیتال', tag: 'راهکارهای آسان'},
  {from: 246, to: 360, title: 'علی آسان', sub: 'آموزش آسان تکنولوژی', tag: 'آینده رو یاد بگیر'}
];

const Orb: React.FC<{frame:number; compact:boolean}> = ({frame, compact}) => {
  const spin = frame * 0.7;
  return <div style={{position:'relative', width:compact?310:360, height:compact?310:360, perspective:900}}>
    <div style={{position:'absolute',inset:10,borderRadius:'50%',border:'3px solid rgba(255,211,78,.55)',transform:`rotateX(68deg) rotateZ(${spin}deg)`,boxShadow:'0 0 34px rgba(255,211,78,.32)'}}/>
    <div style={{position:'absolute',inset:30,borderRadius:'50%',border:'2px solid rgba(75,173,255,.65)',transform:`rotateY(68deg) rotateZ(${-spin*0.7}deg)`}}/>
    <div style={{position:'absolute',inset:55,borderRadius:'50%',background:'radial-gradient(circle at 30% 25%,#fff2ad 0%,#ffd34e 17%,#e49a19 48%,#80500d 100%)',boxShadow:'0 22px 65px rgba(0,0,0,.5),0 0 55px rgba(255,211,78,.35)',display:'flex',alignItems:'center',justifyContent:'center',transform:`rotateY(${Math.sin(frame/35)*8}deg)`}}>
      <div style={{fontFamily:'Vazirmatn',fontWeight:700,fontSize:compact?142:160,color:navy,textShadow:'0 4px 0 rgba(255,255,255,.35)',lineHeight:1}}>A</div>
    </div>
    <div style={{position:'absolute',top:18,right:30,width:22,height:22,borderRadius:'50%',background:'#fff4bc',boxShadow:'0 0 30px #ffd34e'}}/>
  </div>;
};

export const Promo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width,height} = useVideoConfig();
  const vertical = height > width;
  const scene = scenes.find(s => frame >= s.from && frame < s.to) ?? scenes[3];
  const local = frame - scene.from;
  const opacity = interpolate(local,[0,12,scene.to-scene.from-12,scene.to-scene.from],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const lift = interpolate(local,[0,18],[42,0],{extrapolateRight:'clamp'});
  const glow = 0.55 + Math.sin(frame/13)*0.12;
  const titleSize = vertical ? 78 : 86;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 42%, #173967 0%, #08152d 55%, #040a17 100%)',color:'white',fontFamily:'Vazirmatn, sans-serif',overflow:'hidden'}}>
    <AbsoluteFill style={{opacity:.22,backgroundImage:'linear-gradient(rgba(120,180,255,.12) 1px, transparent 1px),linear-gradient(90deg,rgba(120,180,255,.12) 1px,transparent 1px)',backgroundSize:vertical?'72px 72px':'90px 90px',transform:'perspective(700px) rotateX(58deg) scale(1.7) translateY(20%)'}}/>
    {Array.from({length:18}).map((_,i)=> <div key={i} style={{position:'absolute',left:`${(i*47+frame*(i%3+1)*.12)%100}%`,top:`${(i*29+frame*(i%4+1)*.08)%100}%`,width:4+(i%3)*2,height:4+(i%3)*2,borderRadius:'50%',background:i%2?gold:'#6bc5ff',opacity:.25+(i%4)*.12,boxShadow:'0 0 15px currentColor'}}/>)}
    <div style={{position:'absolute',top:vertical?'7%':'8%',left:0,right:0,textAlign:'center',fontSize:vertical?25:22,letterSpacing:5,color:gold,fontWeight:700}}>ALI ASAN • TECHNOLOGY</div>
    <div style={{position:'absolute',left:0,right:0,top:vertical?'17%':'12%',height:vertical?'38%':'68%',display:'flex',alignItems:'center',justifyContent:'center',transform:`scale(${0.96+glow*.06})`}}>
      <Orb frame={frame} compact={vertical}/>
    </div>
    <div style={{position:'absolute',left:vertical?'7%':'10%',right:vertical?'7%':'10%',top:vertical?'57%':'28%',textAlign:'center',opacity,transform:`translateY(${lift}px)`}}>
      <div style={{fontSize:titleSize,fontWeight:700,lineHeight:1.55,textShadow:'0 5px 25px rgba(0,0,0,.4)'}}>{scene.title}</div>
      <div style={{fontSize:vertical?37:34,color:gold,fontWeight:700,marginTop:vertical?16:4}}>{scene.sub}</div>
      <div style={{margin:'30px auto 0',width:vertical?390:460,height:3,background:'linear-gradient(90deg,transparent,#ffd34e,transparent)',boxShadow:'0 0 18px rgba(255,211,78,.7)'}}/>
      <div style={{fontSize:vertical?25:22,color:'#c8d8ef',marginTop:22,letterSpacing:1}}>{scene.tag}</div>
    </div>
    <div style={{position:'absolute',bottom:vertical?'6%':'7%',left:0,right:0,textAlign:'center',fontSize:vertical?25:21,color:'#c4d2e8'}}>آینده رو یاد بگیر، نه اینکه فقط منتظرش بمونی!</div>
  </AbsoluteFill>;
};