let w=10,g,r,c,run=0;
function setup(){
  createCanvas(600,600);
  r=height/w;c=width/w;
  g=initG();
  frameRate(15);
}
function initG(){
  let a=new Array(r);
  for(let i=0;i<r;i++){
    a[i]=new Array(c).fill(0).map(()=>random()>0.8?1:0);
  }
  return a;
}
function draw(){
  background(255);
  for(let i=0;i<r;i++){
    for(let j=0;j<c;j++){
      if(g[i][j]){fill(0);rect(j*w,i*w,w,w);}
    }
  }
  if(run)g=upd();
}
function upd(){
  let nG=new Array(r);
  for(let i=0;i<r;i++){
    nG[i]=new Array(c);
    for(let j=0;j<c;j++){
      let n=cnt(i,j);
      if(g[i][j])nG[i][j]=(n==2||n==3)?1:0;
      else nG[i][j]=(n==3)?1:0;
    }
  }
  return nG;
}
function cnt(y,x){
  let s=0;
  for(let i=-1;i<2;i++){
    for(let j=-1;j<2;j++){
      if(i==0&&j==0)continue;
      s+=g[(y+i+r)%r][(x+j+c)%c];
    }
  }
  return s;
}
function keyPressed(){if(key==' ')run=!run;}
function mousePressed(){
  let i=floor(mouseY/w),j=floor(mouseX/w);
  if(i>=0&&i<r&&j>=0&&j<c)g[i][j]=1-g[i][j];
}