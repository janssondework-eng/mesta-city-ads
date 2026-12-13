import React, {useLayoutEffect,useRef,useState} from 'react'
import {Composition, registerRoot, staticFile, useCurrentFrame, useDelayRender, AbsoluteFill} from 'remotion'
import {Audio} from '@remotion/media'
import {plates,artist} from './print.js'

let cache=null
function Pages(){
 const ref=useRef(null)
 const frame=useCurrentFrame()
 const {delayRender,continueRender,cancelRender}=useDelayRender()
 const [lock]=useState(()=>delayRender('Загрузка рисунков и кириллицы'))
 const pen=useRef(null)
 useLayoutEffect(()=>{
   let active=true
   if(!cache)cache=plates(staticFile)
   const hold=delayRender('Печать страницы '+frame)
   cache.then(images=>{
     if(!active)return
     if(!pen.current)pen.current=artist(ref.current.getContext('2d',{alpha:false}),images)
     pen.current(frame);continueRender(hold);continueRender(lock)
   }).catch(cancelRender)
   return ()=>{active=false;continueRender(hold)}
 },[frame])
 return <canvas width={1920} height={1080} ref={ref}/>
}
function Film(){
 return <AbsoluteFill style={{backgroundColor:'#F3F0E8'}}>
   <Pages/>
   <Audio src={staticFile('sound.wav')}/>
 </AbsoluteFill>
}
function Root(){return <Composition id="Manga" component={Film} width={1920} height={1080} fps={60} durationInFrames={1800}/>}
registerRoot(Root)

