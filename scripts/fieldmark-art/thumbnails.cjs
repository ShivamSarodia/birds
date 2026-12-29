// Build responsive WebPs from the checked-in originals with ImageMagick 7.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const exec=require('node:util').promisify(require('node:child_process').execFile);
const root=path.resolve(__dirname,'../..'),guide=path.join(root,'dist/fieldmark');
const read=name=>fs.readFileSync(path.join(guide,name+'.js'),'utf8');
const {birds,guideArt,examplePhotos}=new Function(read('birds')+read('variants')+read('guide')+
 ';return {birds,guideArt,examplePhotos}')();
const out=path.join(root,'build/fieldmark-thumbs');
const inputs=new Map();
for(const bird of birds){
 const views=guideArt[bird.id];
 if(views){
  // Include every seasonal cover, as well as the smaller gallery previews.
  for(const [i,v] of views.entries()){
   const key='guide/'+v.file;
   inputs.set(key,inputs.get(key)||i===0||!!(v.months&&!v.view));
  }
 }else{
  const photo=bird.photos[examplePhotos[bird.i]||0];
  if(photo[3])throw Error('Provide a local cover for '+bird.name);
  inputs.set('photos/'+photo[0]+'.webp',true);
 }
}
const jobs=[...inputs];
let files=0;
async function build(){
 while(jobs.length){
  const [key,cover]=jobs.pop();
  const input=path.join(key.startsWith('guide/')?guide:path.dirname(guide),key);
  const args=[input,'-strip','-quality','82'];
  for(const edge of cover?[160,320,480]:[160,320]){
   const output=path.join(out,String(edge),key);
   fs.mkdirSync(path.dirname(output),{recursive:true});
   args.push('(','+clone','-thumbnail',edge+'x'+edge+'>','-write',output,'+delete',')');
   files++;
  }
  await exec('magick',[...args,'null:'],{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
 }
}
Promise.all(Array.from({length:Math.min(4,os.availableParallelism())},build))
 .then(()=>console.log(files,'previews from',inputs.size,'originals in',out))
 .catch(e=>{console.error(e);process.exitCode=1});
