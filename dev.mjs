import {context} from 'esbuild'
const ctx=await context({stdin:{contents:''},write:false})
const server=await ctx.serve({host:'127.0.0.1',port:Number(process.env.PORT)||4173,servedir:'docs'})
console.log('Local: http://localhost:'+server.port+'/')
