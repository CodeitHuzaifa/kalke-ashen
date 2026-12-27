const get=id=>document.getElementById(id)
const play=get('play'), msg=get('msg'), log=get('log')
let deadline, timer, hits, target
log.onclick=()=>get('news').showModal()
function finish(win){
 clearInterval(timer)
 timer=null
 msg.value=win?'ফাইল পাস! আজই কাজ হলো!':'অফিস বন্ধ! কালকে আসেন।'
 play.textContent='আবার খেলুন'
 play.disabled=log.disabled=false
}
function tick(){
 const left=Math.max(0,Math.ceil((deadline-Date.now())/1000))
 get('time').value='00:'+String(left).padStart(2,'0')
 if(!left) finish(false)
}
function next(){
 target=(target+1+Math.floor(Math.random()*2))%3
 msg.value=['ফাইল জমা','সই নিন','সিল নিন'][hits%3]+' — '+ '১২৩'[target]+' নম্বর টেবিল'
 play.textContent='টেবিলে চাপ দিন · '+hits+'/9'
}
play.onclick=()=>{
 hits=target=0
 deadline=Date.now()+30000
 play.disabled=log.disabled=true
 get('count').value='০ / ৩'
 next()
 timer=setInterval(tick,100)
 tick()
}
document.querySelectorAll('.desk').forEach((button,i)=>button.onclick=()=>{
 if(!timer)return
 tick()
 if(!timer)return
 if(i!==target){
 deadline-=3000
 msg.value='ভুল! −৩ সেকেন্ড। যান '+ '১২৩'[target]+' নম্বরে'
 tick()
 return
 }
 hits++
 get('count').value='০১২৩'[Math.floor(hits/3)]+' / ৩'
 if(hits===9)finish(true)
 else next()
})
