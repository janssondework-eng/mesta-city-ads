import React, {useLayoutEffect, useRef} from 'react'
import {Composition, registerRoot, staticFile, useCurrentFrame, AbsoluteFill} from 'remotion'
import {Audio} from '@remotion/media'
import {engine} from './world.js'

function Game(){
 const canvas=useRef(null), draw=useRef(null)
 const frame=useCurrentFrame()
 useLayoutEffect(()=>{
   if(!draw.current)draw.current=engine(canvas.current.getContext('2d',{alpha:false}))
   draw.current(frame)
 },[frame])
 return <AbsoluteFill style={{backgroundColor:'#14132e'}}>
   <canvas width={1920} height={1080} ref={canvas} style={{imageRendering:'pixelated'}}/>
   <Audio src={staticFile('sound.wav')}/>
 </AbsoluteFill>
}
const Root=()=> <Composition id="PixelRPG" component={Game} width={1920} height={1080} fps={60} durationInFrames={1800}/>
registerRoot(Root)

