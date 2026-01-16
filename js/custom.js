var images=[]
var allImages= document.querySelectorAll('.imageTag');
 allImages.forEach((value,index)=>{
    images.push(value.src);
    console.log(value.src);
    value.addEventListener('click',()=>{
        document.querySelector('.visibility-hidden').style.opacity=1
        document.querySelector('.visibility-hidden').style.visibility='visible'
        document.querySelector('#img-center').src=value.src

    })
 });
 console.log(images)
var close=document.querySelector('.inner')
close.addEventListener('click',()=>{
    document.querySelector('.visibility-hidden').style.opacity=0
    document.querySelector('.visibility-hidden').style.visibility='hidden'
})

var left=document.querySelector('.left')
var i;
left.addEventListener('click',()=>{
    i=0;
    var currentimg=document.querySelector('#img-center').src
        images.forEach((val,ind)=>{
            if(val==currentimg){
             i=ind;
             console.log(ind)
            }
        })
        if(i<=0){
            i=images.length
            console.log(i)
        }
        
        if(i>0){
            document.querySelector('#img-center').src=images[i-1]
            console.log("hello")
        }

})


var right=document.querySelector('.right')
var j;
right.addEventListener('click',()=>{
    i=0;
    var currentimg=document.querySelector('#img-center').src
        images.forEach((val,ind)=>{
            if(val==currentimg){
             i=ind;
             console.log(ind)
            }
        })
        if(i>=images.length-1){
            i=-1
            console.log("hi")
        }
        
        if(i<images.length-1){
            document.querySelector('#img-center').src=images[i+1]
            console.log("hello")
        }
})
