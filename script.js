const input=document.getElementById('file');
const toptext=document.getElementById('uppertext');
const bottomtext=document.getElementById('bottomtext');
const canvas=document.getElementById('meme');
const downloadbtn=document.getElementById('download');

let image;
input.addEventListener("change",(event)=>{
 const imageurl= URL.createObjectURL(event.target.files[0])

 image=new Image();
 image.src=imageurl;

 image.addEventListener('load',()=>{
    if(!image)return;
    updatememecanvas(image,canvas,toptext.value,bottomtext.value);

 }, { once: true });

});

 toptext.addEventListener('change',()=>{
     updatememecanvas(image,canvas,toptext.value,bottomtext.value);
 });
  
 bottomtext.addEventListener('change',()=>{
     updatememecanvas(image,canvas,toptext.value,bottomtext.value);
 });

 function updatememecanvas(image,canvas,toptext,bottomtext)
 
 {
    const ctx=canvas.getContext('2d');
    const width=image.width;
    const height=image.height;
    const fontsize=Math.floor(width/10);
    const yoffset =height/25;

    canvas.width=width;35
    canvas.height=height;
    ctx.drawImage(image,0,0);

  ctx.strokeStyle = "black";
  ctx.lineWidth = Math.floor(fontsize / 4);
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.lineJoin = "round";
  ctx.font = `${fontsize}px sans-serif`;

  ctx.textBaseline='top';
  ctx.strokeText(toptext,width/2,yoffset);
  ctx.fillText(toptext,width/2,yoffset);


  ctx.textBaseline='bottom';
  ctx.strokeText(bottomtext,width/2,height-yoffset);
  ctx.fillText(bottomtext,width/2,height-yoffset);

 };

 downloadbtn.addEventListener('click',()=>{

    if(!image){
        alert("please select an image ");
        return;
    }
    const link=document.createElement('a');
    link.href=canvas.toDataURL("image/png");
    link.download="meme.png";

    link.click();
 })

