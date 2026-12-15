import sharp from 'sharp'
import {readdirSync, copyFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root='public/identity/'
const entries=readdirSync(root).filter(name=>/^P\d{3}$/.test(name)).sort()
const sheet=[]
for(const [i,id] of entries.entries()){
  for(const file of ['logo','black','reverse','icon']){
    const path=root+id+'/'+file
    const {data,info}=await sharp(path+'.svg',{density:288}).resize(file==='icon'?64:1440).png().toBuffer({resolveWithObject:true})
    assert.equal(info.channels,4)
    await sharp(data).toFile(path+'.png')
    if(file==='logo')sheet.push({input:await sharp(data).resize({width:264,height:70,fit:'contain',background:'#ffffff'}).png().toBuffer(),left:i%5*300+18,top:Math.floor(i/5)*88+9})
  }
}
copyFileSync(root+'P001/icon.svg',root+'icon.svg')
await sharp({create:{width:1500,height:Math.ceil(entries.length/5)*88,channels:3,background:'#fff'}}).composite(sheet).png().toFile(root+'sheet.png')
assert.equal(entries.length,100)

let seed=3
const texture=Buffer.alloc(128*128*4)
for(let i=0;i<texture.length;i+=4){
 seed=(seed*16807)%2147483647
 texture.set([77,52,30,seed%14],i)
}
await sharp(texture,{raw:{width:128,height:128,channels:4}}).png().toFile(root+'grain.png')
