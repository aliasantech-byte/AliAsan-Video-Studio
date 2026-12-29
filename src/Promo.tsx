import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/700.css';

const NAVY = '#06152d';
const BLUE = '#168be8';
const GOLD = '#f5c84b';
const WHITE = '#f7faff';

const pages = [
  {tag:'آموزش آسان', title:'تکنولوژی را\nساده یاد بگیر', items:['آموزش موبایل و اندروید','ترفندهای ویندوز','امنیت و هوش مصنوعی'], voice:'در علی آسان، آموزش‌های تکنولوژی را ساده و کاربردی یاد می‌گیری.'},
  {tag:'ابزارهای آسان', title:'ابزارهای کاربردی\nهمیشه همراهت', items:['ابزارهای مفید موبایل','برنامه‌های کاربردی','راهکارهای سریع و آسان'], voice:'با ابزارهای کاربردی علی آسان، کارهای روزمره‌ات را آسان‌تر انجام بده.'},
  {tag:'خدمات دیجیتال', title:'راهکارهای دیجیتال\nبرای کار و زندگی', items:['طراحی و توسعه وب‌سایت','ساخت اپلیکیشن و ابزار','راهکارهای دیجیتال کسب‌وکار'], voice:'برای خدمات دیجیتال و راهکارهای هوشمند، علی آسان همراه شماست.'},
];

const PhoneScreen: React.FC<{page:number; frame:number}> = ({page,frame}) => {
  const data = pages[page];
  const appear = spring({frame:frame-8,fps:30,config:{damping:18,stiffness:90}});
  return <div style={{height:'100%',width:'100%',boxSizing:'border-box',padding:'8% 7%',background:'radial-gradient(circle at 50% 0%,#173e70,#08172f 62%,#040b19)',fontFamily:'Vazirmatn',color:WHITE,direction:'rtl',display:'flex',flexDirection:'column'}}>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:12,color:'#b9d8fa'}}>
      <span>● ● ●</span><span>ALI ASAN</span>
    </div>
    <div style={{marginTop:'12%',color:GOLD,fontSize:13,fontWeight:700}}>{data.tag}</div>
    <div style={{fontSize:'clamp(23px,3vw,39px)',fontWeight:700,lineHeight:1.55,whiteSpace:'pre-line',marginTop:10,opacity:appear,transform:`translateY(${(1-appear)*18}px)`}}>{data.title}</div>
    <div style={{height:3,width:'38%',background:`linear-gradient(90deg,${GOLD},${BLUE})`,borderRadius:8,margin:'7% 0 4% auto'}}/>
    {data.items.map((item,i)=><div key={item} style={{display:'flex',alignItems:'center',gap:10,marginTop:12,padding:'12px 10px',borderRadius:13,background:'rgba(255,255,255,.07)',border:'1px solid rgba(123,185,255,.18)',fontSize:12,opacity:interpolate(frame,[8+i*5,22+i*5],[0,1],{extrapolateRight:'clamp'})}}>
      <span style={{width:24,height:24,flexShrink:0,borderRadius:8,display:'grid',placeItems:'center',background:i===1?GOLD:BLUE,color:NAVY,fontWeight:700}}>✓</span><span>{item}</span>
    </div>)}
    <div style={{marginTop:'auto',textAlign:'center',fontSize:10,letterSpacing:2,color:'#8fb9e8'}}>ALIASAN.IR</div>
  </div>;
};

export const Promo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width,height} = useVideoConfig();
  const vertical = height>width;
  const scene = frame<150?0:frame<300?1:frame<450?2:3;
  const localFrame = frame%150;
  const intro = spring({frame,fps:30,config:{damping:18,stiffness:65}});
  const phoneWidth = vertical?Math.min(width*.66,(height*.68)/1.92):Math.min((height*.56)/1.92,430);
  const phoneHeight = phoneWidth*1.92;
  const showPhone = true;
  const fade = (a:number,b:number)=>interpolate(frame,[a,a+18,b-18,b],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const narration = frame<150?pages[0].voice:frame<300?pages[1].voice:frame<450?pages[2].voice:'برای آموزش‌ها و خدمات بیشتر، علی آسان را دنبال کنید.';
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 35%,#153b68 0%,#091c39 42%,#020815 100%)',overflow:'hidden',fontFamily:'Vazirmatn',color:WHITE}}>
    <Sequence from={0} durationInFrames={150}><Audio src={staticFile('voice-1.mp3')} volume={0.92}/></Sequence>
    <Sequence from={150} durationInFrames={150}><Audio src={staticFile('voice-2.mp3')} volume={0.92}/></Sequence>
    <Sequence from={300} durationInFrames={150}><Audio src={staticFile('voice-3.mp3')} volume={0.92}/></Sequence>
    <Sequence from={450} durationInFrames={150}><Audio src={staticFile('voice-4.mp3')} volume={0.92}/></Sequence>
    <Img src={staticFile('images/mobile-promo.png')} style={{position:'absolute',width:vertical?'100%':'55%',height:'100%',left:vertical?'0':'-5%',top:0,objectFit:'cover',opacity:0.10,filter:'blur(8px) saturate(1.2)'}}/>
    {Array.from({length:34},(_,i)=><div key={i} style={{position:'absolute',left:`${(i*31.7+frame*.12)%100}%`,top:`${(i*19.3+frame*.055)%100}%`,width:3+i%3,height:3+i%3,borderRadius:20,background:i%3===0?GOLD:BLUE,opacity:.45,boxShadow:'0 0 12px currentColor'}}/>)}
    <div style={{position:'absolute',top:vertical?'4%':'5%',left:0,right:0,textAlign:'center',fontSize:vertical?19:17,letterSpacing:3,color:GOLD,fontWeight:700}}>ALIASAN  •  آموزش آسان تکنولوژی</div>
    {showPhone && <div style={{position:'absolute',left:'50%',top:vertical?'13%':'11%',transform:`translateX(-50%) scale(${interpolate(intro,[0,1],[.9,1],{extrapolateRight:'clamp'})})`,width:phoneWidth,height:phoneHeight,borderRadius:vertical?48:42,padding:10,boxSizing:'border-box',background:'linear-gradient(135deg,#d9e8ff,#506783 18%,#071326 55%,#a7c5e9)',boxShadow:'0 30px 90px rgba(0,0,0,.62),0 0 45px rgba(22,139,232,.25)'}}>
      <div style={{height:'100%',borderRadius:vertical?39:34,overflow:'hidden',border:'1px solid rgba(255,255,255,.24)',background:NAVY,position:'relative'}}>
        <div style={{position:'absolute',zIndex:3,top:8,left:'50%',transform:'translateX(-50%)',width:65,height:13,borderRadius:20,background:'#02050b'}}/>
        {scene===3?<div style={{height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:18,boxSizing:'border-box',background:'radial-gradient(circle,#17477c,#06152d 70%)'}}>
          <Img src={staticFile('logo/aliasan.png')} style={{width:'82%',height:'auto',maxHeight:'62%',objectFit:'contain',borderRadius:'50%',boxShadow:'0 0 35px rgba(22,139,232,.55)'}}/>
          <div style={{fontSize:vertical?24:20,fontWeight:700,color:WHITE,marginTop:18}}>ALIASAN را دنبال کنید</div>
        </div>:<PhoneScreen page={scene} frame={localFrame}/>}
      </div>
    </div>}
    <div style={{position:'absolute',left:vertical?'6%':'7%',right:vertical?'6%':'7%',bottom:vertical?'5%':'7%',textAlign:'center',opacity:fade(0,600)}}>
      <div style={{fontSize:vertical?27:30,fontWeight:700,color:scene===3?GOLD:WHITE,lineHeight:1.6}}>{narration}</div>
      {scene===3&&<div style={{fontSize:vertical?20:22,color:BLUE,marginTop:12,fontWeight:700}}>علی آسان | آموزش آسان تکنولوژی</div>}
    </div>
  </AbsoluteFill>;
};
