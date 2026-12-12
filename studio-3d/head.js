import {group,oval,loft,stroke,shade} from './geometry.js';

function parna(head,color){
  const wrap=group(head,'parna',0,.84,-.05);
  loft(wrap,shade(color,.74),[[-.33,.95,.83],[.04,1.125,1.026],[.44,1.07,.97],[.75,.86,.78],[.91,.48,.47],[.966,.01,.01]],
    (p,u,t)=>{p[1]+=.32*Math.cos(u)*(1-t)});
  // Each turn is a complete convex band. Successive turns cross at the brow.
  for(let j=0;j<5;j++){
    const w=[1.09,1.157,1.145,1.035,.83][j];
    const band=loft(wrap,shade(color,[.92,1,.96,1.04,1.02][j]),
      [[-.22,.87,.87],[-.144,.979,.979],[-.102,1,1],[.014,1.006,1.006],[.132,.974,.974],[.216,.88,.88]],
      (p,u,t)=>{
        const s=Math.sin(u),c=Math.cos(u);
        p[0]*=w;p[2]*=w*.927;
        p[1]+=-.115+j*.187+c*(.29-.049*j)+(.216-j*.04)*(j%2?1:-1)*s;
        p[1]+=.011*Math.sin(5*u+j+t);
      },88);
    band.name='Wrap '+(j+1);
  }
}

function keski(head,color){
  const wrap=group(head,'keski',0,.84,-.073);
  loft(wrap,color,[[-.47,.82,.83],[-.25,1.086,1.03],[.12,1.15,1.08],[.56,1.067,.98],[.92,.73,.71],[1.081,.245,.273],[1.09,.01,.01]],
    (p,u,t)=>{p[1]+=.32*Math.cos(u)*(1-t)});
  for(let j=0;j<7;j++){
    const w=[1.067,1.142,1.172,1.176,1.114,.983,.805][j];
    loft(wrap,shade(color,.85+.026*j),[[-.169,.91,.91],[-.086,.98,.98],[-.034,1,1],[.075,.994,.994],[.151,.937,.937]],
      (p,u)=>{
        p[0]*=w;p[2]*=w*.956;
        p[1]+=-.234+j*.178+Math.cos(u)*(.24-.031*j)+.064*Math.sin(u+.21*j);
      },88);
  }
}

function eye(head,side,c){
  const e=group(head,'eye',side*.418,.094,.861);
  e.rotation.y=side*.34;
  oval(e,'#fff4e4',0,0,0,.316,.163,.099);
  const iris=group(e,'iris',-side*.017,.005,.086);
  oval(iris,'#2b1917',0,0,0,.131,.141,.035);
  oval(iris,'#784328',0,-.005,.011,.114,.128,.036);
  oval(iris,c.eyeColour,0,.011,.024,.099,.11,.034);
  oval(iris,'#180f19',0,.005,.041,.079,.092,.025);
  oval(iris,'#fffdf7',-.041,.064,.063,.038,.039,.012);
  oval(iris,'#ffdeb0',.053,-.05,.061,.017,.017,.009);
  stroke(e,'#3c221b',[[-.323,-.001,0],[-.194,.129,.038],[0,.161,.048],[.195,.13,.038],[.323,.008,0]],.031,.17);
  stroke(e,shade(c.skinColour,.54),[[-.30,-.045,.01],[0,-.156,.036],[.3,-.045,.008]],.015);
  stroke(e,shade(c.skinColour,.72),[[-.278,.15,-.004],[0,.215,.029],[.27,.16,-.003]],.014);
  const brow=group(head,'brow',side*.42,.441,.862);
  brow.rotation.y=side*.34;
  stroke(brow,c.beardColour,[[-side*.34,.01,.018],[-side*.2,.052,.056],[side*.065,.093,.055],[side*.23,.042,.025],[side*.36,-.029,-.07]],.085,.15);
  return {e,brow};
}

function facialHair(head,c){
  const jaw=group(head,'jaw',0,-.48,0),color=c.beardColour;
  const beard=group(jaw,c.beard);
  const tapered=c.beard==='tapered';
  beard.scale.y=c.beardLength*(tapered?1.17:1);
  const profile=[[-1.29,.035,.03,0,.46],[-1.224,.36,.32,0,.438],[-1.05,.685,.597,0,.385],[-.76,.962,.799,0,.264],[-.46,1.068,.887,0,.216],[-.16,1.075,.857,0,.178],[.045,1.027,.811,0,.136],[.155,.981,.788,0,.111]];
  // The hairline dips below the lip in front and climbs to the ears.
  loft(beard,color,profile,(p,u,t)=>{
    const s=Math.sin(u),co=Math.cos(u);
    const ripple=.025*Math.sin(19*u+1.8*t)+.018*Math.sin(31*u-2*t)+.01*Math.cos(47*u);
    const back=Math.max(0,-co);
    if(tapered)p[0]*=1-.51*(1-t)**1.3;
    p[0]+=ripple*s;
    p[2]+=ripple*co+.48*back**1.6;
    p[1]+=.19*back;
    p[1]+=t*t*t*(.43*s*s-.44*Math.max(0,co)**3-.11);
  },128);
  for(let i=-8;i<=8;i++){
    const u=i*.163,s=Math.sin(u),co=Math.cos(u);
    const start=-.49+.42*s*s;
    const curl=tapered?.73:1;
    stroke(beard,shade(color,1.08+.17*Math.cos(i*3)),[
      [(tapered?.93:1.022)*s,start,.2+.87*co],[(tapered?.86:1.024)*s,-.61+.23*s*s,.26+.82*co],
      [.875*curl*s,-.87+.16*s*s,.302+.735*co],[.63*curl*s,-1.133+.18*s*s+.048*Math.sin(i*3),.393+.56*co]
    ],.089+.017*Math.sin(i*5),.15);
  }
  const lips=group(head,'mouth',0,-.538,1.04);
  oval(lips,shade(c.skinColour,1.1),0,-.058,-.045,.376,.169,.081);
  const opening=oval(lips,'#401b1c',0,-.026,.032,.31,.085,.047);
  const teeth=oval(lips,'#fff2dc',0,.007,.067,.248,.043,.021);
  const lip=stroke(lips,'#9b5039',[[-.32,.026,.045],[-.18,-.085,.079],[0,-.106,.087],[.18,-.085,.079],[.32,.026,.045]],.022);
  for(const side of [-1,1]){
    const m=group(head,'fullParted');
    stroke(m,color,[[side*.008,-.436,1.112],[side*.13,-.424,1.134],[side*.32,-.492,1.091],[side*.508,-.52,.976],[side*.637,-.456,.87]],.114,.09);
    stroke(m,shade(color,1.52),[[side*.061,-.404,1.176],[side*.217,-.429,1.216],[side*.41,-.503,1.134],[side*.591,-.481,.966]],.017);
  }
  return {jaw,lips,opening,lip,teeth};
}

export function createHead(parent,c){
  const head=group(parent,'head',0,8.12,0);
  head.scale.set(c.faceWidth*c.headSize/98,c.headSize/98,c.headSize/98);
  const skin=c.skinColour;
  loft(head,skin,[[-1.1,.12,.19,0,.18],[-.98,.578,.65,0,.11],[-.75,.862,.849,0,.063],[-.43,1.004,.98,0,.014],[-.19,1.065,1.002],[.122,1.039,.978],[.61,1.044,.995],[1.03,.93,.826],[1.36,.54,.55],[1.46,.05,.05]]);
  // A close-cut band of hair follows the occiput and tucks under the wrap.
  loft(head,shade(c.beardColour,.83),[[-.83,.78,.764],[-.58,.991,.94],[-.22,1.069,1.035],[.29,1.069,1.023],[.85,1.043,.999]],
    (p,u,t)=>{
      const back=Math.max(0,-Math.cos(u));
      p[2]-=.57*Math.max(0,Math.cos(u));
      p[0]*=.87+.14*Math.min(1,back*2.5);
      p[1]-=.06*back*(1-t)**3;
    });
  const eyes=[];
  for(const side of [-1,1]){
    const ear=group(head,'ear',side*1.077,-.137,-.047);
    ear.rotation.y=side*.48;
    oval(ear,skin,0,0,0,.223,.345,.156);
    oval(ear,shade(skin,.59),side*.02,.015,.105,.133,.21,.066);
    oval(ear,skin,-side*.04,-.06,.143,.083,.111,.038);
    eyes.push(eye(head,side,c));
    stroke(head,shade(skin,.64),[[side*.38,-.31,.929],[side*.493,-.405,.884],[side*.538,-.526,.819]],.014);
  }
  const nose=group(head,'broad nose',0,0,.904);
  nose.scale.x=c.noseWidth;
  loft(nose,skin,[[-.343,.089,.1,0,.205],[-.28,.19,.169,0,.196],[-.181,.179,.176,0,.16],[.025,.118,.117,0,.062],[.28,.137,.071,-.002,.006],[.378,.07,.031,0,-.013]]);
  for(const s of [-1,1]){
    oval(nose,skin,s*.148,-.254,.132,.112,.084,.114);
    oval(nose,shade(skin,.33),s*.138,-.31,.192,.056,.022,.044);
  }
  const wrap=c.headwear==='keski'?keski:parna;
  wrap(head,c.headwearColour);
  const {jaw,lips,opening,lip,teeth}=facialHair(head,c);
  return (time,mood,active)=>{
    const talk=mood==='Talk',smile=mood==='Smile';
    const speech=talk?.5+.32*Math.sin(time*15)+.18*Math.sin(time*24):0;
    const blink=active?Math.max(.055,Math.min(1,Math.abs(time%3.83-2.92)*12)):1;
    for(const {e,brow} of eyes){
      e.scale.y=blink*(smile?.9:1);
      brow.position.y=.435+(smile?.036:speech*.047);
    }
    head.rotation.set(.017*speech,active?.04*Math.sin(time*.89):0,smile?-.039:0);
    jaw.rotation.x=.084*speech;
    jaw.position.y=-.48-.049*speech;
    lips.scale.x=smile?1.1:talk?.82+.23*speech:.76;
    opening.scale.y=.085*(smile?1:talk?.3+1.33*speech:.19);
    opening.position.y=-.018-.052*speech;
    teeth.visible=smile||(talk&&speech>.36);
    teeth.position.y=smile?.007:-.03;
    lip.position.y=-.087*speech;
    lip.visible=smile||talk;
  };
}
