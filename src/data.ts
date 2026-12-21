export const tags=['FULL STACK','QA TESTING','IT SUPPORT','APPLICATION SUPPORT','AUTOMATION','DATA ANALYTICS','ANDROID','UI / UX'] as const;
export type Project={id:number;title:string;description:string;tags:string[];color:string;image?:string;github?:string;live?:string};
export const projects:Project[]=[
{id:9,title:'Pulse',description:'Track website health, validate APIs and explore automated test reports.',tags:['FULL STACK','QA TESTING','IT SUPPORT','APPLICATION SUPPORT','AUTOMATION','DATA ANALYTICS'],color:'#052329',image:'/projects/pulse.webp',github:'https://github.com/Rajat-Prakash-Dhal/web-monitor',live:'https://web-monitor-8db.pages.dev'},
{id:1,title:'ConnectNow',description:'Real-time communication platform.',tags:['FULL STACK'],color:'#244d68'},
{id:2,title:'Nalla-Nudi',description:'Offline Kannada–English dictionary.',tags:['ANDROID','UI / UX'],color:'#235848'},
{id:3,title:'Raitha Varta',description:'Multilingual farming advisory application.',tags:['ANDROID'],color:'#c45c3f'},
{id:4,title:'SkillBarter',description:'A platform for exchanging skills.',tags:['ANDROID','UI / UX'],color:'#b29ac8'},
{id:5,title:'Drive Monitor',description:'Automated file security monitoring.',tags:['AUTOMATION','FULL STACK'],color:'#25252d'},
{id:6,title:'Escape Room',description:'Multiplayer browser-based puzzle game.',tags:['FULL STACK'],color:'#d98a64'},
{id:7,title:'Compiler Platform',description:'Container-based code execution project.',tags:['FULL STACK'],color:'#537b79'},
{id:8,title:'Milo',description:'Illustrated children’s storybook series.',tags:[],color:'#b87991'}];
// Temporary demonstration projects; remove this block before publishing.
const demoColors=['#244d68','#235848','#c45c3f','#b29ac8','#537b79'];
for(const [categoryIndex,tag] of tags.entries()){
 for(let i=0;i<5;i++) projects.push({id:100+categoryIndex*5+i,title:`Demo ${tag} ${i+1}`,description:`Placeholder ${tag.toLowerCase()} project ${i+1}.`,tags:[tag],color:demoColors[(categoryIndex+i)%demoColors.length]});
}
export const contact={email:'rajat@example.com',phone:'+12025550123',github:'https://github.com/',linkedin:'https://www.linkedin.com/',leetcode:'https://leetcode.com/',location:'Bengaluru, India'};
export const sections=[{title:'ABOUT',headline:'I build digital experiences with curiosity and care.',body:'I am Rajat Prakash Dhal, a computer science graduate interested in software, design and automation.'},{title:'SKILLS',headline:'Technology meets creativity.',body:'React, TypeScript, Kotlin, Jetpack Compose, Python, APIs and automation.'},{title:'EXPERIENCE',headline:'Learning through real projects.',body:'Android development internship and independent software projects.'}];
