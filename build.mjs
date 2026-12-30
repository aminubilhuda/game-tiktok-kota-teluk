import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const ui=readFileSync('overlay.js','utf8')
async function bundle(scene){
 const districts=scene==='scene.js'?['districts.js','becak.js','motion.js'].map(f=>readFileSync(f,'utf8')).join('\n'):''
 const result=await build({stdin:{contents:[readFileSync(scene,'utf8'),districts,ui].join('\n'),resolveDir:process.cwd()},bundle:true,target:'chrome90',minify:true,write:false})
 return result.outputFiles[0].text
}
const three=await bundle('scene.js'),flat=await bundle('flat.js')
writeFileSync('draw.js',`
function startFlatGame(){
 window.flatGame=true
 document.getElementById('world')?.remove()
 try{${flat}}catch(error){window.gameFailed()}
}
if(location.hash==='#ringan')startFlatGame()
else try{
 ${three}
 const view=document.getElementById('world')
 if(view)view.addEventListener('webglcontextlost',()=>{if(window.startWalk||window.startFilm)return window.gameFailed();location.replace('/game#ringan');location.reload()},{once:true})
}catch(error){if(window.startWalk||window.startFilm){console.error(error);window.gameFailed()}else startFlatGame()}
`)
