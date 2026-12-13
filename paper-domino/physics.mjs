import R from '@dimforge/rapier3d-compat'
import fs from 'node:fs'
await R.init()
const world=new R.World({x:0,y:-16,z:0})
world.timestep=1/240
world.numSolverIterations=8
world.createCollider(R.ColliderDesc.cuboid(18,.3,5).setTranslation(0,-.3,0).setFriction(1))
const pieces=Array.from({length:11},(_,i)=>{
 const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(i*1.03,1.18,0).setLinearDamping(1.7).enabledRotations(false,false,true).enabledTranslations(true,true,false))
 world.createCollider(R.ColliderDesc.cuboid(.145,1.18,.83).setFriction(1.2).setRestitution(.075),body)
 if(!i)body.setLinvel({x:2.55,y:0,z:0},true); if(!i)body.setAngvel({x:0,y:0,z:-2.65},true)
 return body
})
const states=[]
for(let k=0;k<241;k++){
 states.push(pieces.map(b=>[b.translation().x,b.translation().y,2*Math.atan2(b.rotation().z,b.rotation().w)].map(v=>+v.toFixed(5))))
 for(let j=0;j<4;j++)world.step()
}
console.log(pieces.map((b,i)=>states.findIndex(s=>Math.abs(s[i][2])>.01)),states.at(-1))
fs.writeFileSync('public/domino.json',JSON.stringify(states))


