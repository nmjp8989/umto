import {group,oval,loft,stroke,patch,shade} from './geometry.js';
import {createHead} from './head.js';

function lowerBody(root,c){
  const pants=c.trouserColour,boot=c.shoeColour;
  loft(root,pants,[[3.26,.73,.393],[3.5,1.046,.634],[3.88,1.115,.657],[4.29,1.035,.609]]);
  for(const s of [-1,1]){
    const leg=group(root,'cargo',s*.555,0,0);
    loft(leg,pants,[[.495,.342,.35,s*.098],[.626,.395,.414,s*.097],[.745,.376,.389,s*.102],[.83,.396,.406,s*.097],[1.41,.381,.41,s*.09],[1.97,.40,.414,s*.05,.07],[2.104,.438,.444,s*.04,.058],[2.23,.422,.431,s*.039,.04],[2.89,.487,.52,s*.017],[3.51,.548,.61,0,0],[3.8,.49,.53]]);
    const pocket=group(leg,'cargo pocket',s*.31,2.7,.38);
    pocket.rotation.y=s*.62;
    patch(pocket,shade(pants,.92),0,0,0,.43,.48,.061);
    patch(pocket,shade(pants,1.16),0,.184,.061,.449,.138,.033);
    oval(pocket,'#b49565',0,.17,.102,.035,.035,.015);
    const foot=group(leg,'boot',s*.097,0,.017);
    foot.rotation.y=s*.145;
    loft(foot,'#32282a',[[.03,.399,.638,0,.19],[.089,.46,.72,0,.206],[.174,.46,.721,0,.204],[.203,.437,.686,0,.204]]);
    loft(foot,boot,[[.168,.444,.693,0,.199],[.31,.451,.683,0,.201],[.415,.422,.605,0,.131],[.52,.368,.424],[.683,.344,.371]]);
    for(let j=0;j<3;j++){
      const y=.428+j*.069,z=.655-j*.092;
      stroke(foot,shade(boot,1.9),[[-.204,y-.036,z-.07],[0,y,z],[.204,y-.036,z-.07]],.022,.65);
    }
  }
}

function vest(parent,c){
  const cloth=c.shirtColour;
  const torso=group(parent,'utilityVest');
  loft(torso,cloth,[[3.93,1.102,.656],[4,1.167,.712],[4.49,1.125,.703],[4.91,1.106,.717],[5.42,1.207,.757],[5.72,1.304,.721],[5.979,1.297,.649],[6.146,1.023,.548],[6.266,.576,.429],[6.281,.381,.31]]);
  loft(torso,shade(cloth,.66),[[3.946,1.134,.684],[3.99,1.174,.724],[4.046,1.173,.726]]);
  patch(torso,'#354339',0,5.024,.695,.307,2.052,.06);
  for(let j=0;j<4;j++)oval(torso,'#c59a5e',0,4.27+.439*j,.763,.038,.038,.016);
  for(const s of [-1,1]){
    stroke(torso,shade(cloth,1.28),[[s*.156,4,.754],[s*.169,5.02,.757],[s*.183,5.799,.742],[s*.501,6.186,.471]],.044,.83);
    const pouch=group(torso,'vest pockets',s*.65,0,.582);
    pouch.rotation.y=s*.378;
    for(const [y,h] of [[4.453,.474],[5.246,.511]]){
      patch(pouch,shade(cloth,.773),0,y,0,.585,h,.072);
      patch(pouch,shade(cloth,1.086),0,y+.143,.068,.603,.17,.045);
      oval(pouch,'#cbab70',0,y+.137,.121,.049,.049,.02);
    }
  }
  loft(torso,c.skinColour,[[5.89,.445,.396],[6.36,.436,.436],[7.34,.534,.491]]);
  loft(torso,'#364438',[[5.955,.709,.597],[6.202,.582,.528],[6.325,.472,.45]]);
}
function arm(parent,s,c){
  const skin=c.skinColour;
  const shoulder=group(parent,'shoulder',s*1.304,5.76,0);
  // One continuous surface across the bend. The hand pivots independently.
  loft(shoulder,skin,[[-2.39,.183,.194,s*.185,.318],[-2.08,.213,.228,s*.247,.209],
    [-1.68,.278,.298,s*.271,.068],[-1.42,.283,.293,s*.253,-.025],
    [-1.18,.269,.277,s*.229,-.06],[-.83,.314,.322,s*.184,-.041],
    [-.54,.335,.343,s*.144,-.02],[0,.327,.351],[.14,.227,.233]]);
  loft(shoulder,'#36463f',[[-.475,.352,.383,s*.152],[-.391,.38,.4,s*.145],[-.028,.398,.45,s*.038],[.247,.31,.367,-s*.049],[.32,.185,.227,-s*.068],[.339,.029,.04,-s*.07]]);
  loft(shoulder,'#263b34',[[-.506,.362,.389,s*.157],[-.47,.37,.401,s*.157],[-.413,.383,.409,s*.148]]);
  const elbow=group(shoulder,'elbow',s*.225,-1.14,-.042);

  const wrist=group(elbow,'wrist',-s*.041,-1.165,.271);
  wrist.rotation.z=-s*.112;
  const palm=group(wrist,'hand',0,-.193,.02);
  palm.rotation.y=s*.51;
  oval(palm,skin,0,-.049,.014,.254,.347,.176);
  for(let i=0;i<4;i++){
    const len=[.186,.218,.205,.16][i];
    const finger=group(palm,'finger',s*(i-1.5)*.116,-.179,.039);
    finger.rotation.x=-.29;
    oval(finger,skin,0,-len*.75,0,.069,len,.089);
    oval(finger,skin,0,-len*1.53,.046,.066,.098,.087);
  }
  oval(palm,skin,-s*.222,-.061,.126,.104,.223,.117).rotation.z=-s*.523;
  if(s===-1&&c.watch){
    const watch=group(wrist,'watch',0,.166,-.024);
    watch.rotation.x=-.29;
    loft(watch,'#422f25',[[-.091,.22,.238],[0,.225,.241],[.094,.228,.244]]);
    oval(watch,'#c69b61',0,0,.233,.17,.168,.056);
    oval(watch,'#202e32',0,0,.261,.14,.139,.048);
    stroke(watch,'#ffe7bb',[[-.081,.042,.311],[0,0,.315],[.041,.087,.31]],.012,.72);
  }
  return {shoulder,elbow};
}

export function character(scene,c){
  const root=group(scene,c.id);
  lowerBody(root,c);
  const upper=group(root,'chest');
  upper.scale.x=c.build;
  vest(upper,c);
  const arms=[arm(upper,-1,c),arm(upper,1,c)];
  const face=createHead(root,c);
  root.traverse(item=>{
    if(!item.isMesh)return;
    const part=item.parent.name;
    if(['parna','utilityVest','cargo','shoulder','vest pockets','cargo pocket'].includes(part)){
      item.material.roughness=1;
      // Fine cotton weave in object space so the texture turns with the mesh.
      item.material.onBeforeCompile=shader=>{
        shader.vertexShader='varying vec3 cloth;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncloth=position;');
        shader.fragmentShader='varying vec3 cloth;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
          vec2 uv=vec2(cloth.x+cloth.z,cloth.y)*125.;
          float fade=1.-smoothstep(.45,2.6,length(fwidth(uv)));
          diffuseColor.rgb*=1.+fade*.055*(sin(uv.x)*cos(uv.y)+.45*sin(uv.y*.58));
        `);
      };
    }
  });
  return {root,pose(time,mood,active){
    const breath=active?Math.sin(time*2.1):0;
    upper.position.y=.021*breath;
    for(const [i,{shoulder,elbow}] of arms.entries()){
      shoulder.rotation.z=(i*2-1)*(.018+.013*breath);
      elbow.rotation.x=-.063+.021*breath;
    }
    face(time,mood,active);
  }};
}
