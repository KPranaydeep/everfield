// A personal planning rubric. Uppercase marks a direct opportunity, lowercase a secondary one.
export const dims=[
 ['M','Money','Net rupees earned or expenses avoided'],
 ['H','Physical health','Active minutes or a repeatable physical skill'],
 ['R','Close relationships','A shared experience or a real conversation'],
 ['B','Rest & nutrition','A meal prepared or a routine that protects rest'],
 ['L','Learning','Something you can now explain or do'],
 ['E','Emotional wellbeing','A change in mood you noticed'],
 ['S','Social life','A new contact or repeated group activity'],
 ['C','Career','A work sample, skill or useful contact'],
 ['I','Independent living','A task you can handle yourself'],
 ['P','Purpose & values','Time spent acting on a personal value'],
 ['A','Creativity','An original piece you finished'],
 ['V','Service to others','Someone who benefited from your help']
]
export const defaultPriorities=[3,3,3,1,1,1,1,1,1,1,1,1]
export const priorities=j=>j.priorities||defaultPriorities
const directory={
'Walking':'He','Running':'He','Cycling':'Him','Swimming':'Hl','Gentle mobility':'He','Calisthenics':'Hl','Yoga':'He','Table tennis':'HSr',
'Trekking':'HSe','Local history walks':'Lhp','Motorcycle touring':'Lie','Route mapping':'ILa','Geocaching':'Lhs','Travel journaling':'Aep','Train spotting':'Le','Camping':'ISr',
'Photo walks':'Ahl','Photography':'Acm','Cinema':'el','Short films':'Acs','Video editing':'ACm','Storyboarding':'Acl','Stop motion':'ACl','Photo essays':'Apl',
'Birdwatching':'Leh','Stargazing':'Le','Nature listening':'El','Gardening':'Ieh','Cloud watching':'Ea','Tree identification':'Lh','Nature journaling':'ALe','Butterfly spotting':'Le',
'Sketching':'Ael','Origami':'Al','Watercolour':'Ae','Calligraphy':'Al','Embroidery':'Ali','Pottery':'Als','Paper collage':'Ae','Bookbinding':'Ail',
'Singing':'Ael','Social dancing':'HSr','Chair dancing':'hae','Dance at home':'HaE','Rhythm practice':'La','Field recording':'Al','Keyboard':'ALe','Flute':'ALe',
'Group walks':'HSR','Film club':'Srl','Book club':'SLr','Podcast club':'Slr','Volunteering':'VPS','Improv':'ASc','Public speaking':'CSl','Quizzing':'SLr',
'Badminton':'HSr','Chess':'Lsr','Carrom':'Sre','Puzzle solving':'Le','Sudoku':'L','Crosswords':'L','Board games':'SRl','Ultimate frisbee':'HSr',
'Telugu storytelling':'RAs','Reading':'Le','Writing':'Alc','Journaling':'Epa','Language practice':'Lcs','Poetry':'Ae','Translation':'Lcv','Letter writing':'Ra',
'Creative coding':'ACL','Data visualisation':'CLa','Game design':'ALc','3D modelling':'ACl','Pixel art':'Al','Robotics':'LCa','Digital archiving':'Irv','Web design':'ACm',
'Cooking':'MIB','Baking':'Iar','Tea tasting':'el','Coffee brewing':'il','Food styling':'Ac','Recipe collecting':'Rib','Flower arranging':'Ae','Mending':'MIl',
'Oral history':'RLP','Family history':'RPl','Muggu patterns':'Apl','Heritage sketching':'Alp','Folk music listening':'ple','Museum visits':'Lp','Textile appreciation':'Lpa','Coin collecting':'L'
}
const catalog=new Map(Object.entries(directory).map(([n,v])=>[n.toLowerCase(),v]))
export const mapFor=name=>{
 const code=catalog.get(name.trim().toLowerCase())||''
 return dims.map(([letter])=>code.includes(letter)?2:code.includes(letter.toLowerCase())?1:0)
}
export const net=h=>h?.returns==null&&h?.spent==null?null:(h.returns||0)-(h.spent||0)
export const rupees=n=>(n<0?'−':'')+'₹'+Math.abs(n).toLocaleString('en-IN',{maximumFractionDigits:2})
export function observed(h){
 const money=net(h)
 return dims.map((_,i)=>i===0&&money!==null?Math.sign(money)*2:h?.outcomes?.[i]??null)
}
export const coverage=j=>dims.map((_,i)=>j.hobbies.some(h=>h.status==='Active'&&(observed(h)[i]??mapFor(h.name)[i])===2))
export function utility(j,name,h,covered){
 const w=priorities(j),base=mapFor(name),actual=observed(h)
 const values=base.map((v,i)=>actual[i]??v)
 const gain=values.map((x,i)=>x*w[i]*(covered?.[i]&&x>0?0.5:1))
 const top=gain.filter(x=>x>0).sort((a,b)=>b-a).slice(0,3)
 const max=2*[...w].sort((a,b)=>b-a).slice(0,3).reduce((a,b)=>a+b,0)
 const raw=top.concat(gain.filter(x=>x<0)).reduce((a,b)=>a+b,0)
 const fraction=max?Math.max(0,Math.min(1,raw/max)):0
 const labels=dims.map((d,i)=>({name:d[1],weight:gain[i],id:i})).filter(x=>x.weight>0).sort((a,b)=>b.weight-a.weight).slice(0,3)
 return {fraction,labels,actual,values,raw}
}
export function cue(name){
 return ({
 'Cooking':'Replace one meal you would have bought. Record the price avoided and the groceries used.',
 'Mending':'Repair one item you would have paid to fix. Subtract materials from the repair cost avoided.',
 'Group walks':'Invite someone you want to see more often. Count minutes walked and whether you both want to repeat it.',
 'Running':'Log minutes you actually ran and how you felt afterward.',
 'Badminton':'Play with a friend and record active minutes, court cost and whether you reconnect.',
 'Photo walks':'Finish a three-frame story and log time on foot.',
 'Video editing':'Make a 20-second portfolio sample. Record earnings only after payment.',
 'Photography':'Make one portrait for someone who wants one. Count income only if you receive a fee.',
 'Cycling':'If you enjoy cycling, log a trip that replaced a paid ride and deduct your costs.',
 'Web design':'Build a one-page portfolio sample. Record only paid work as income.',
 'Translation':'Translate a short message for someone who asks for help. Check whether it made their task easier.',
 'Digital archiving':'Help a relative organise photos they choose. Check whether they can find them afterward.',
 'Cinema':'Notice whether you felt restored or learned something. If neither happened, record that too.',
 'Oral history':'Ask a relative about a childhood memory. Write down one thing you learned.',
 'Letter writing':'Write to someone you want to stay close to. Track whether it opens a conversation.',
 'Volunteering':'Name the person or group helped and the task you completed.',
 'Recipe collecting':'Cook a dish with a relative and save their version of the recipe.',
 'Telugu storytelling':'Share a story with someone close and invite one in return.'
 })[name]
}
export function result(h){
 const a=observed(h),plus=[],minus=[]
 a.forEach((x,i)=>{if(x>0)plus.push(dims[i][1]);if(x<0)minus.push(dims[i][1])})
 return [net(h)!==null?'Net '+rupees(net(h)):null,plus.length?'Helped · '+plus.join(', '):null,minus.length?'Cost · '+minus.join(', '):null,a.some(x=>x===0)&&!plus.length&&!minus.length?'No change reported':null].filter(Boolean).join(' / ')
}
export function reviewAdvice(j,h){
 const a=observed(h),w=priorities(j),known=a.some((x,i)=>x!==null&&w[i]>0)
 if(!known)return 'Check results'
 const balance=a.reduce((n,x,i)=>n+(x??0)*w[i],0)
 return balance<0?'Reconsider':balance===0?'Change the trial':a.some((x,i)=>x<0&&w[i]>0)?'Review trade-offs':'Keep if sustainable'
}
