let text1=document.getElementById('text1')
let text2=document.getElementById('text2')
let add=document.getElementById('add')
let result=document.getElementById('result')
let sub=document.getElementById('sub')
let mul=document.getElementById('mul')
let divi=document.getElementById('divi')
let modu=document.getElementById('modu')

function myadd(params) {
    let a=Number(text1.value)
   let b=Number(text2.value)
   let c=a+b
   result.innerText=c

}


function mysub(params) {
    let a=Number(text1.value)
   let b=Number(text2.value)
   let c=a-b
   result.innerText=c

}


function mymul(params) {
    let a=Number(text1.value)
   let b=Number(text2.value)
   let c=a*b
   result.innerText=c

}


function mymul(params) {
    let a=Number(text1.value)
   let b=Number(text2.value)
   let c=a/b
   result.innerText=c

}


function mydivi(params) {
    let a=Number(text1.value)
   let b=Number(text2.value)
   let c=a/b
   result.innerText=c

}



function mymodu(params) {
    let a=Number(text1.value)
   let b=Number(text2.value)
   let c=a%b
   result.innerText=c

}

add.addEventListener('click',myadd)
sub.addEventListener('click',mysub)
mul.addEventListener('click',mymul)
divi.addEventListener('click',mydivi)
modu.addEventListener('click',mymodu)