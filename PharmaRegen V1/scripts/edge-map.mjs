// Red and green encode inward normals on a rounded lens. Neutral in the centre.
import sharp from 'sharp'
const width=820,height=72,r=height/2
const pixels=Buffer.alloc(width*height*3,128)
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const dx=Math.max(r-x-.5,0)+Math.min(width-r-x-.5,0)
  const dy=r-y-.5
  const distance=Math.hypot(dx,dy)
  if(distance<=r-8||distance>r)continue
  const bend=125*((distance-r+8)/8)**1.6/distance
  const i=3*(width*y+x)
  pixels[i]=Math.round(128+dx*bend)
  pixels[i+1]=Math.round(128+dy*bend)
}
await sharp(pixels,{raw:{width,height,channels:3}}).png().toFile('public/pictures/edge-map.png')
