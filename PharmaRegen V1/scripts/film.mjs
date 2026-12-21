import sharp from 'sharp'

// A high-pass tile with wrapped neighbours keeps the seam invisible.
const size=160
let seed=29
const noise=Float32Array.from({length:size*size},()=>((seed=seed*16807%2147483647)/2147483647)-.5)
const pixels=Uint8ClampedArray.from(noise,(value,i)=>{
  const x=i%size,y=i-x
  const adjacent=noise[y+(x+1)%size]+noise[y+(x+size-1)%size]+
    noise[(i+size)%noise.length]+noise[(i+noise.length-size)%noise.length]
  return 127.5+192*(value-adjacent/4)
})
await sharp(Buffer.from(pixels),{raw:{width:size,height:size,channels:1}})
  .toColourspace('b-w').png().toFile('public/identity/grain.png')
