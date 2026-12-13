import React,{useState,useLayoutEffect,useRef} from 'react'
import {Composition, registerRoot, staticFile, useCurrentFrame, useDelayRender, AbsoluteFill} from 'remotion'
import {Audio} from '@remotion/media'
import {ThreeCanvas} from '@remotion/three'
import {useThree} from '@react-three/fiber'
import {make} from './main.js'

function Pictures(){
 const frame=useCurrentFrame()
 const {gl,invalidate,scene}=useThree()
 const {delayRender,continueRender,cancelRender}=useDelayRender()
 const [movie,setMovie]=useState(null)
 const job=useRef(null)
 useLayoutEffect(()=>{
   let active=true
   const h=delayRender('Бумажный город')
   if(!job.current)job.current=make(gl,staticFile)
   job.current.then(draw=>{
     if(!active)return
     draw(frame);setMovie(()=>draw)
     continueRender(h)
   }).catch(cancelRender)
   return ()=>{active=false;continueRender(h)}
 },[gl])
 useLayoutEffect(()=>{
   if(!movie)return
   if(!scene.getObjectByName('FinalPass')){
     const full=movie.screen.children[0].clone()
     full.name='FinalPass';full.frustumCulled=false;scene.add(full)
   }
   movie(frame)
   invalidate()
 },[movie,frame,scene,invalidate])
 return null
}
function Film(){
 return <AbsoluteFill>
   <ThreeCanvas name="Места́ · Бумажный город" width={1920} height={1080} dpr={1} frameloop="demand" gl={{preserveDrawingBuffer:true,antialias:false,powerPreference:'high-performance'}}><Pictures/></ThreeCanvas>
   <Audio src={staticFile('score.wav')} />
 </AbsoluteFill>
}
function Root(){return <Composition id="Mesta" component={Film} width={1920} height={1080} fps={60} durationInFrames={1800}/>}
registerRoot(Root)


