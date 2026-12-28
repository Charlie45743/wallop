const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];export{hex};
export const RAR=[{n:'Common',c:hex('#d8dbe6'),m:1},{n:'Uncommon',c:hex('#7be06a'),m:1.4},{n:'Rare',c:hex('#5bb8ff'),m:1.9},{n:'Epic',c:hex('#c98aff'),m:2.6},{n:'Legendary',c:hex('#ffc53d'),m:4}];
// ground/dirt: dust colours. plight: how much the player glows. step: footstep recording. air: background recording.
export const BIOMES=[
 {k:'a',name:'Greenback Hills',song:'a',air:'ambA',step:'stepG',ground:[.42,.8,.36],dirt:[.55,.36,.25],plight:.12,sky:['#1f62b8','#3f8fdc','#7fc0ee','#cfe9e6'].map(hex),sun:[.27,.27,17],sunC:hex('#fff6cf'),amb:[1,1,1],tint:[1,1,1],deep:hex('#2a1622'),grade:[1.02,1.01,1],cloud:[1,1,1,.95],vig:.32,
  mobs:[['gobbo',10,0],['buzzer',5,.7],['porker',4,1.3],['puffcap',4,2],['jellyby',4,1.6],['coat',3,1.1],['postie',3,2.1]],boss:'bigob',mini:'stag',props:[['oak',6],['oak2',3],['pine',5],['pineS',5],['bush',7],['rock1',3],['rock2',4],['sun',5],['fence',3],['ruin',1.4]],amb2:'leaf'},
 {k:'b',name:'Bonebake Desert',song:'b',air:'ambB',step:'stepD',ground:[.93,.74,.45],dirt:[.8,.45,.27],plight:.12,sky:['#4b2470','#b53c68','#f07a4a','#ffc867'].map(hex),sun:[.3,.42,24],sunC:hex('#fff0b0'),amb:[1.02,.93,.9],tint:[1,1,1],deep:hex('#3a1420'),grade:[1.03,.99,.97],cloud:[1,.74,.68,.9],vig:.36,
  mobs:[['scuttle',9,0],['wrapps',5,0],['prickles',5,.6],['vultch',5,1.1],['digby',4,.8],['lou',3.4,.9]],boss:'gulper',mini:'sarco',props:[['saguaro',7],['barrel',6],['palm',4],['mesa',3],['ribs',1.6],['skullP',2],['scrub',7],['totem',2],['rock2',2]],amb2:'sand'},
 {k:'c',name:'Spook Hollow',song:'c',air:'ambC',step:'stepG',ground:[.3,.62,.5],dirt:[.36,.27,.45],plight:.75,sky:['#140f33','#2a1c55','#4d2f7c','#8a4a98'].map(hex),sun:[.28,.29,25],sunC:hex('#f3ecff'),stars:1,amb:[.6,.56,.84],tint:[.92,.9,1],deep:hex('#0b0716'),grade:[1.3,1.28,1.3],cloud:[.45,.36,.66,.8],vig:.45,
  mobs:[['flit',9,0],['jack',7,0],['boo',5,.5],['slab',4,1],['rattle',5,.5],['nurse',3,.8]],boss:'hollow',mini:'moth',props:[['dead',6],['grave1',7],['grave2',5],['lampP',4],['caps',5],['pumpk',4],['jackP',4],['ironf',4],['crypt',1.3],['pineS',1.5]],amb2:'fly'},
 {k:'d',name:'Frostbite Peaks',song:'d',air:'ambD',step:'stepS',ice:.45,ground:[.93,.96,1],dirt:[.5,.68,.88],plight:.3,sky:['#1b2a68','#3f5cb4','#8ea2e2','#f2c4da'].map(hex),sun:[.27,.28,16],sunC:hex('#fff6ea'),stars:.55,aurora:1,amb:[.86,.92,1.08],tint:[.92,.95,1.03],deep:hex('#0e1a3c'),grade:[.99,1.01,1.03],cloud:[.78,.8,.98,.85],vig:.34,
  mobs:[['pengu',9,0],['frosty',5,0],['wisp',5,.5],['yetling',5,1],['rolly',4,.7],['sweep',3.4,.6]],boss:'yeti',mini:'mammoth',props:[['spine',8],['spineS',7],['iceR',5],['snowRk',5],['snowM',2.4],['igloo',1],['cabin',1]],amb2:'snow'},
 {k:'e',name:'The Underoven',song:'e',air:'ambE',step:'stepR',emi:1,ground:[.62,.42,.38],dirt:[.36,.2,.18],plight:.4,sky:['#1c0710','#4f101c','#a02c20','#ff8436'].map(hex),sun:[.3,.33,26],sunC:hex('#ffb84d'),amb:[.98,.76,.72],tint:[1,.94,.94],deep:hex('#170407'),grade:[1.04,.98,.96],cloud:[.4,.17,.17,.85],vig:.42,
  mobs:[['pepper',9,0],['flamey',6,0],['toasty',5,.4],['potto',4,.8],['banger',5,.5],['squirty',4,.7]],boss:'chef',mini:'china',props:[['charT',6],['spikeR',7],['fork',3],['spoon',2.4],['skillet',2],['vent',4],['shaker',1.6],['candleP',3]],amb2:'ember'}];
BIOMES.push({k:'f',name:'The Toybox',song:'f',air:'ambF',step:'stepG',ground:[.9,.4,.62],dirt:[.35,.55,.6],plight:.35,sky:['#13203f','#1f5a74','#4fa39a','#f2d08a'].map(hex),sun:[.3,.3,22],sunC:hex('#fff4d0'),amb:[.98,.97,.98],tint:[1,1,1],deep:hex('#1a1230'),grade:[1.01,1,1],cloud:[.62,.7,.78,.85],vig:.34,
  mobs:[['windup',9,0],['socko',6,0],['dart',5,.5],['blocky',4,.9],['hoovie',3,.6],['postie',2.5,1.4]],boss:'teddy',mini:'tiger',props:[['btnT',7],['spool',4],['spool2',4],['yarnB',4],['yarnS',5],['pins',4],['cubes',3],['cube1',4],['pencilP',4],['jackB',2],['domT',3],['dhouse',1.3]],amb2:'fly'});
// how tough each stage's own crowd is, and how tough each step of a run should be. Lets stages turn up in any order
export const POW=[1,1.4,2.6,1.7,4,2.4],STEP=[1,1.6,2.6,5,9,13],BSTEP=[1125,1190,2500,3400,5400,6800];
export const STAGES=[0,1,3,2,4,5],NST=6,STAGE_TIME=180;
// hp, speed, touch damage, xp gem, hit height, radius, behaviour
export const MOBS={
 gobbo:{n:'Gobbo',hp:14,sp:48,dmg:7,xp:1,h:24,r:9,ai:'walk',c:'#e24a4a'},buzzer:{n:'Buzzer',hp:10,sp:60,dmg:7,xp:1,h:22,r:9,ai:'fly',c:'#f2c230'},porker:{n:'Porker',hp:28,sp:44,dmg:12,xp:2,h:20,r:12,ai:'charge',c:'#a06a50',say:'snort'},puffcap:{n:'Puffcap',hp:20,sp:30,dmg:8,xp:2,h:26,r:10,ai:'lob',c:'#e0564a'},
 scuttle:{n:'Scuttle',hp:17,sp:80,dmg:8,xp:1,h:15,r:11,ai:'walk',c:'#d9603a'},wrapps:{n:'Wrapps',hp:44,sp:32,dmg:12,xp:2,h:32,r:10,ai:'walk',c:'#e6d7a8'},prickles:{n:'Prickles',hp:25,sp:34,dmg:9,xp:2,h:30,r:9,ai:'shoot',c:'#3fae6a'},vultch:{n:'Vultch',hp:18,sp:78,dmg:10,xp:2,h:20,r:11,ai:'dive',c:'#6a5a80',say:'caw'},
 pengu:{n:'Pengu',hp:21,sp:60,dmg:10,xp:1,h:26,r:9,ai:'charge',c:'#3a4a7a',say:'goose'},frosty:{n:'Frosty',hp:34,sp:26,dmg:10,xp:2,h:36,r:10,ai:'shoot',shot:'snow',c:'#eef6ff'},wisp:{n:'Wisp',hp:19,sp:82,dmg:10,xp:2,h:24,r:9,ai:'fly',c:'#7fe4ff'},yetling:{n:'Yetling',hp:50,sp:62,dmg:13,xp:3,h:28,r:11,ai:'hop',c:'#e8f0ff'},
 flit:{n:'Flit',hp:19,sp:90,dmg:10,xp:1,h:18,r:9,ai:'fly',c:'#d05aa0'},jack:{n:'Jack',hp:42,sp:70,dmg:12,xp:2,h:32,r:11,ai:'hop',c:'#f08a30'},boo:{n:'Boo',hp:34,sp:48,dmg:11,xp:2,h:30,r:10,ai:'ghost',c:'#cfe0ff'},slab:{n:'Slab',hp:120,sp:26,dmg:18,xp:4,h:34,r:13,ai:'walk',c:'#8a8a9e'},
 pepper:{n:'Pepper',hp:40,sp:72,dmg:12,xp:2,h:28,r:9,ai:'charge',c:'#e8362a'},flamey:{n:'Flamey',hp:30,sp:86,dmg:12,xp:2,h:26,r:9,ai:'fly',c:'#ff8a30',lt:[1,.55,.2]},toasty:{n:'Toasty',hp:58,sp:30,dmg:13,xp:3,h:25,r:12,ai:'lob',shot:'toast',c:'#cfd3dd',say:'lever'},potto:{n:'Potto',hp:165,sp:25,dmg:20,xp:6,h:32,r:14,ai:'walk',c:'#7bd04a'},
 jellyby:{n:'Jellyby',hp:24,sp:34,dmg:8,xp:2,h:22,r:11,ai:'hop',split:1,c:'#4fd09a',tip:'Bursts into two smaller ones when beaten.'},digby:{n:'Digby',hp:30,sp:58,dmg:11,xp:2,h:18,r:11,ai:'burrow',c:'#6a5040',tip:'Digs under you and pops up. Watch for moving dirt.'},rattle:{n:'Sir Rattle',hp:46,sp:40,dmg:12,xp:3,h:34,r:11,ai:'walk',shield:1,c:'#3a62c0',tip:'His shield blocks weapons. Slam or slide into him to break it.'},rolly:{n:'Rolly',hp:52,sp:88,dmg:13,xp:3,h:30,r:14,ai:'roll',c:'#eef6ff',tip:'Rolls downhill fast. Slow to turn round.'},banger:{n:'Banger',hp:34,sp:92,dmg:20,xp:2,h:32,r:9,ai:'kami',c:'#c0703a',tip:'Runs up to you and explodes.'},
 windup:{n:'Windup',hp:34,sp:66,dmg:11,xp:2,h:20,r:11,ai:'charge',c:'#6aa0b8',say:'windup'},socko:{n:'Socko',hp:44,sp:66,dmg:12,xp:2,h:34,r:10,ai:'hop',c:'#a060d0'},dart:{n:'Dart',hp:28,sp:92,dmg:12,xp:2,h:18,r:11,ai:'dive',c:'#f4f0e4',say:'toss'},blocky:{n:'Blocky',hp:120,sp:28,dmg:17,xp:5,h:44,r:12,ai:'walk',split:1,c:'#e04a40'}};
Object.assign(MOBS,{
 coat:{n:'Definitely A Man',hp:38,sp:36,dmg:9,xp:3,h:44,r:10,ai:'walk',burst:'gobbo',c:'#b08a58',tip:'Three gobbos in a coat. They jump out when it is beaten.'},
 postie:{n:'Postie',hp:17,sp:112,dmg:8,xp:3,h:22,r:11,ai:'post',any:1,c:'#7f93b8',say:'flap',tip:'Flies over and drops parcels that explode.'},
 lou:{n:'Lasso Lou',hp:32,sp:44,dmg:7,xp:3,h:32,r:10,ai:'lasso',c:'#e0b04a',tip:'Throws a rope that pulls you in. Go fast to snap it.'},
 nurse:{n:'Nurse Nightshade',hp:46,sp:52,dmg:9,xp:4,h:32,r:10,ai:'nurse',c:'#e6f2f0',lt:[.45,1,.75],tip:'Shields and heals other enemies. Beat her first.'},
 sweep:{n:'Sweep',hp:46,sp:30,dmg:13,xp:3,h:30,r:12,ai:'curl',c:'#8a7468',tip:'Throws curling stones. Slide into one to knock it back.'},
 squirty:{n:'Squirty',hp:50,sp:46,dmg:12,xp:3,h:38,r:9,ai:'squirt',c:'#d92f2a',tip:'Leaves puddles of hot sauce that burn you.'},
 hoovie:{n:'Hoovie',hp:74,sp:50,dmg:11,xp:4,h:28,r:12,ai:'hoover',c:'#d94a5c',tip:'Sucks up your gems and gold. Beat it to get more back.'},
 mimic:{n:'Chompy',hp:150,sp:60,dmg:15,xp:16,h:28,r:13,ai:'chomp',any:1,c:'#a8642e',tip:'A monster that looks like a chest. It moves as if breathing.'}});
// what an enemy does, for the ones without a tip of their own
export const AITIP={walk:'Walks straight at you.',fly:'Flies straight at you.',charge:'Stops, then charges at you.',lob:'Throws things in an arc from far away.',shoot:'Shoots at you from a distance.',dive:'Circles above you, then dives.',hop:'Jumps at you.',ghost:'Floats through hills to reach you.'};
export const FLYERS=new Set(['fly','dive','ghost','post','nurse']);
for(const k in MOBS)MOBS[k].k=k;
export const BOSS={bigob:{name:'Big Gob',hp:900,dmg:18,h:64,r:27,roar:'roarA'},gulper:{name:'The Gulper',hp:820,dmg:20,h:0,r:18,roar:'roarB'},yeti:{name:'Grandpa Yeti',hp:1250,dmg:20,h:78,r:26,roar:'roarD'},hollow:{name:'Old Hollow',hp:1700,dmg:18,h:92,r:26,roar:'roarC'},chef:{name:'Chef Beelzebun',hp:2300,dmg:22,h:92,r:27,roar:'roarE'},teddy:{name:'Mr Stuffing',hp:1700,dmg:20,h:84,r:27,roar:'roarF'}};
// mini-bosses: one turns up partway through every stage. The gate stays shut until it is beaten, and each carries a trophy found nowhere else
Object.assign(BOSS,{stag:{name:'Lord Topiary',dmg:15,h:74,r:24,roar:'roarStag',c:'#4faa4a',trophy:'antler'},sarco:{name:'King Tim',dmg:16,h:92,r:18,roar:'roarSarco',c:'#e8b83a',trophy:'scarab'},moth:{name:'Lady Rosetta',dmg:15,h:78,r:30,mid:1,roar:'roarMoth',c:'#d8486a',trophy:'rosewin'},mammoth:{name:'Woolly Jumper',dmg:16,h:72,r:32,roar:'roarMam',c:'#d8403a',trophy:'runwool'},china:{name:'General Thermidor',dmg:18,h:66,r:30,roar:'roarChina',c:'#f2f6ff',trophy:'glue'},tiger:{name:'Paper Tiger',dmg:17,h:62,r:30,roar:'roarTiger',c:'#f08a3a',trophy:'squad'}});
for(const k of['stag','sarco','moth','mammoth','china','tiger'])Object.assign(BOSS[k],{mini:1,hp:1});
// named villains from the wanted posters. t: the trick each one has up their sleeve
export const OUTLAWS={
 fingers:{mob:'gobbo',b:0,hat:'bowler',name:'Fingers McGob',for:'Stealing 400 left shoes',t:'steal',t2:'blink',tip:'Steals gold. Teleports behind you'},
 baron:{mob:'buzzer',b:0,hat:'top',name:'Baron von Buzz',for:'Running a honey racket',t:'gang',t2:'bomb',tip:'Calls helpers. Throws dynamite'},
 pinchy:{mob:'scuttle',b:1,hat:'cow',name:'Pinchy Malone',for:'Eleven counts of pinching',t:'dash',t2:'quake',tip:'Charges, then shakes the ground'},
 auntie:{mob:'wrapps',b:1,hat:'bow',name:'Auntie Bandage',for:'Refusing to stay buried',t:'mend',t2:'gang',tip:'Heals when you stop hitting her'},
 flapula:{mob:'flit',b:2,hat:'top',name:'Count Flapula',for:'Biting the postman',t:'gang',t2:'blink',tip:'Calls helpers. Teleports behind you'},
 nipper:{mob:'jack',b:2,hat:'bowler',name:'Jack the Nipper',for:'Impersonating a vegetable',t:'double',t2:'bomb',tip:'Splits into two at half health'},
 pete:{mob:'pengu',b:3,hat:'crown',name:'Cold Feet Pete',for:'Selling ice to penguins',t:'spray',t2:'dash',tip:'Throws snowballs, then charges'},
 biglad:{mob:'yetling',b:3,hat:'bow',name:'Big Small',for:'Eating a ski lift',t:'stomp',t2:'spray',tip:'Lands hard. Throws snowballs'},
 reg:{mob:'pepper',b:4,hat:'cow',name:'Hot Reg',for:'Arson, mostly',t:'burn',t2:'dash',tip:'Leaves a trail of fire, then charges'},
 crumbs:{mob:'toasty',b:4,hat:'bowler',name:'Crumbs Capone',for:'Organised breakfast',t:'spray',t2:'bomb',tip:'Throws toast, then dynamite'},
 argyle:{mob:'socko',b:5,hat:'crown',name:'Argyle the Vile',for:'Losing his other half',t:'stomp',t2:'blink',tip:'Jumps and lands hard, then teleports'},
 sue:{mob:'blocky',b:5,hat:'top',name:'Square Eyes Sue',for:'Watching telly past nine',t:'double',t2:'quake',tip:'Splits into two at half health'}};
// one surprise a stage. l: how long it lasts, tag: the line under the clock
export const EVENTS={
 piano:{n:'Pianos are falling',tag:'Dodge the falling pianos',l:15,ic:'piano'},
 herd:{n:'Stampede!',tag:'Jump over the stampede',l:13,ic:'hoof'},
 gold:{n:'Gold rush',tag:'Enemies drop triple gold',l:16,ic:'coinI'},
 dark:{n:'The lights went out',tag:'Enemies give double XP',l:19,ic:'bulb'},
 drop:{n:'A crate is landing',tag:'Reach the crate in time',l:24,ic:'sack'},
 giant:{n:'Giant enemies',tag:'Slower, but give triple XP',l:18,ic:'shroom'}};
// challenge levels, one more after each win. Each keeps everything below it
export const GRUDGE=[0,'Enemies have 12% more health','Elite enemies come in pairs','Chests cost 30% more gold','Enemies move 10% faster','Bosses have 30% more health','Food heals half as much','Hordes are 50% bigger','The snail shop costs 30% more','You start with 20% less health','Bosses start at their fastest'];
export const DIFFS=[{k:'easy',name:'Easy',d:'Fewer, weaker enemies. Earn 20% fewer buttons.',hp:.72,dmg:.62,n:.8,sil:.8},{k:'normal',name:'Normal',d:'The standard game. Start here.',hp:1,dmg:1,n:1,sil:1},{k:'hard',name:'Hard',d:'Enemies have 40% more health and hit 30% harder. Earn 50% more buttons.',hp:1.4,dmg:1.3,n:1.18,sil:1.5},{k:'night',name:'Nightmare',d:'Enemies have 95% more health and hit 65% harder. Earn 120% more buttons.',hp:1.95,dmg:1.65,n:1.35,sil:2.2}];
// fin: the special move, ready when the purple bar is full
export const HEROES=[
 {k:'dunk',name:'Sir Dunk',wep:'mallet',cost:0,v:'M',desc:'Slams hit 40% harder.',fin:'Cannonball',fd:'Jumps up and crashes down on everyone nearby.',mod:s=>{s.slam*=1.4;s.hpMax+=15}},
 {k:'gristle',name:'Gristle',wep:'bone',cost:100,v:'M',desc:'Weapons fire one extra projectile. 10 less health.',fin:'Bone Storm',fd:'Throws bones in every direction, and they fly back.',mod:s=>{s.count+=1;s.hpMax-=10}},
 {k:'cappy',name:'Cappy',wep:'orange',cost:220,v:'P',desc:'Heals 0.7 HP a second. A little slower.',fin:'Hot Spring',fd:'Heals 40% and burns enemies near you.',mod:s=>{s.regen+=.7;s.hpMax+=20;s.speed*=.96}},
 {k:'duchess',name:'The Duchess',wep:'hen',cost:400,v:'G',desc:'Can jump three times. Hold jump to glide.',fin:'Stampede',fd:'Sends out a dozen hens that explode.',mod:s=>{s.jumps+=1;s.glide=1}},
 {k:'bert',name:'Skittles',wep:'bowl',cost:600,v:'M',desc:'Hits knock enemies back 60% further. +8% damage.',fin:'Strike',fd:'Rolls a giant bowling ball through everyone.',mod:s=>{s.knock*=1.6;s.dmg*=1.08;s.hpMax+=10}},
 {k:'baabara',name:'Baabara',wep:'dog',cost:850,v:'S',desc:'Wool blocks 2 hits, then grows back. Faster without it.',fin:'Counting Sheep',fd:'Sheep jump across and send enemies to sleep.',mod:s=>{s.wool=2;s.hpMax-=5}},
 {k:'shelldon',name:'Shelldon',wep:'bub',cost:1150,v:'M',desc:'Slides do double damage and go further.',fin:'Shell Shock',fd:'Spins for four seconds. Nothing can hurt you.',mod:s=>{s.ram*=2;s.soap+=1;s.armor+=.08}},
 {k:'bins',name:'Bins',wep:'junk',cost:1500,v:'R',desc:'Finds a free item every so often as you beat enemies.',fin:'Bin Day',fd:'A bin lorry drives through and runs everyone over.',mod:s=>{s.bin=1}},
 {k:'bogwick',name:'Bogwick',wep:'jar',cost:1900,v:'C',desc:'Weapons are 20% bigger and 10% faster.',fin:'Thunderclap',fd:'Lightning hits every enemy on screen.',mod:s=>{s.size*=1.2;s.cd*=1.1}}];
export const HLVL=20,heroNeed=l=>Math.round(120*l**1.55),heroLvl=x=>{let l=1;while(l<HLVL&&x>=heroNeed(l))l++;return l};
// what a hero's level is worth
export const HPERK={5:'Special move starts half charged',10:'+1 reroll, better first weapon',15:'Special move hits 40% harder',20:'Gold-coloured hero'};
// kills it takes a weapon to earn each star. A star is +5% damage for good
export const STARS=[300,1500,6000],starsOf=n=>STARS.filter(v=>n>=v).length;
const P=(k,l,b)=>({k,l,b});const dmg=P('dmg','damage',.16),cd=P('cd','attack speed',.11),size=P('size','size',.12),cnt=(l,b=1)=>({k:'count',l,b,flat:1});
export const EVO_LVL=6;
// snack: the snack that evolves this weapon once it reaches level 6
export const WEPS={
 mallet:{name:'Big Mallet',desc:'Swings a hammer at enemies in front of you.',cd:1.0,dmg:21,up:[dmg,cd,size,cnt('swing')],snack:'dmg',evo:'The Flattener',ed:'Every swing sends a shockwave along the ground.'},
 bone:{name:'Boomer Bone',desc:'Flies out and comes back. Hits both ways.',cd:1.15,dmg:10,up:[dmg,cd,size,cnt('bone')],snack:'speed',evo:'Bone Blizzard',ed:'Throws bones in every direction.'},
 gun:{name:'Blunderbuss',desc:'Fires a short, wide blast of pellets.',cd:1.3,dmg:6,up:[dmg,cd,cnt('pellets',2)],snack:'count',evo:'Quad Rudeness',ed:'Fires both ways. Some pellets explode.',q:'stage2'},
 hen:{name:'Angry Hens',desc:'Hens run at enemies and explode.',cd:1.7,dmg:18,up:[dmg,cd,size,cnt('hen')],snack:'luck',evo:'Golden Goose',ed:'Bigger explosions, extra chicks, and enemies drop gold.'},
 jar:{name:'Storm Jar',desc:'Lightning strikes a nearby enemy.',cd:1.25,dmg:14,up:[dmg,cd,cnt('bolt')],snack:'cd',evo:'Thunder Barrel',ed:'Each strike jumps to three more enemies.'},
 saw:{name:'Pet Saws',desc:'Saws circle you and cut what they touch.',cd:.4,dmg:8,up:[dmg,size,cnt('saw')],snack:'armor',evo:'Buzz Family',ed:'Adds a second ring of saws.',q:'ram40'},
 sock:{name:'Hot Socks',desc:'Leaves a trail of fire behind you.',cd:.35,dmg:6,up:[dmg,size,P('dur','burn time',.25)],snack:'hp',evo:'Lava Socks',ed:'The flames explode when they burn out.'},
 moon:{name:'Pocket Moon',desc:'A ball that rolls away and drags enemies with it.',cd:3.4,dmg:7,up:[dmg,cd,size,P('dur','lifetime',.18)],snack:'xp',evo:'Pocket Black Hole',ed:'A much stronger pull that drags in everyone nearby.',q:'stage3'},
 laser:{name:'Zap Pistol',desc:'Fires a beam through every enemy in line.',cd:1.5,dmg:13,up:[dmg,cd,size,cnt('beam')],snack:'crit',evo:'Disco Death',ed:'Beams spin all the way round you.',q:'big'},
 needle:{name:'Knitting Needles',desc:'Fast needles that home in on enemies.',cd:.62,dmg:8,up:[dmg,cd,cnt('needle')],snack:'regen',evo:'Cardigan of Doom',ed:'Each needle bounces between four enemies.',q:'k1000'},
 orange:{name:'Orange Mortar',desc:'Throws oranges that explode.',cd:1.55,dmg:20,up:[dmg,cd,size,cnt('orange')],snack:'size',evo:'Fruit Salad',ed:'Each orange splits into three more.',q:'chest15'},
 bub:{name:'Bubble Wand',desc:'Slow bubbles that lift enemies and slow them.',cd:.95,dmg:12,up:[dmg,cd,size,cnt('bubble')],snack:'jump',evo:'Bath Time',ed:'Popped bubbles split into smaller ones.',q:'bub1'},
 horn:{name:'Party Horn',desc:'A loud blast that pushes back everyone around you.',cd:2.3,dmg:15,up:[dmg,cd,size,cnt('honk')],snack:'size',evo:'Cruise Ship',ed:'A huge blast that also stuns.',q:'slam10'},
 mole:{name:'Mole Mates',desc:'Moles pop up and hit enemies from below.',cd:1.7,dmg:21,up:[dmg,cd,size,cnt('mole')],snack:'dmg',evo:'Mole Mob',ed:'Each mole pops up twice and throws dynamite.',q:'pots60'},
 bowl:{name:'Bowling Ball',desc:'Rolls along the ground. Hits harder downhill.',cd:1.8,dmg:13,up:[dmg,cd,size,cnt('ball')],snack:'hp',evo:'Gutter Royalty',ed:'Two extra balls, and they all explode.',q:'bell1'},
 yoyo:{name:'Yo-yo',desc:'Flies out, spins on the spot, then comes back.',cd:1.45,dmg:7,up:[dmg,cd,size,cnt('yo-yo')],snack:'jump',evo:'Walk the Dog',ed:'Runs far along the ground, both ways.',q:'hoop1'},
 trap:{name:'Mouse Traps',desc:'Drops traps behind you that snap shut on enemies.',cd:1.7,dmg:26,up:[dmg,cd,size,cnt('trap')],snack:'crit',evo:'The Big Cheese',ed:'Traps pull enemies in and hit a wide area.',q:'out1'},
 domino:{name:'Dominoes',desc:'A row of dominoes falls on enemies in front.',cd:1.6,dmg:17,up:[dmg,cd,size,cnt('domino',2)],snack:'xp',evo:'Chain Reaction',ed:'Falls both ways and ends in an explosion.',q:'evo1'},
 tea:{name:'Scalding Tea',desc:'Leaves hot puddles that burn and slow enemies.',cd:1.5,dmg:11,up:[dmg,cd,size,cnt('splash')],snack:'regen',evo:'Storm in a Teacup',ed:'Every puddle explodes.',q:'level15'},
 rod:{name:'Fishing Rod',desc:'Hooks an enemy and drags them through the others.',cd:1.5,dmg:17,up:[dmg,cd,size,cnt('hook')],snack:'luck',evo:'Deep Sea Trawler',ed:'Three more hooks, and each drags a whole group.',q:'b_gulper2'},
 brolly:{name:'Rude Umbrella',desc:'Pops open to hit enemies and block shots.',cd:1.35,dmg:17,up:[dmg,cd,size,cnt('pop')],snack:'armor',evo:'Stormbrella',ed:'Opens on every side and throws shots back.',q:'ev3'},
 blower:{name:'Leaf Blower',desc:'Blows a long gust that pushes and hurts enemies.',cd:2.1,dmg:5,up:[dmg,cd,size,P('dur','blow time',.2)],snack:'cd',evo:'Hurricane Deirdre',ed:'Two gusts that sweep all the way round you.',q:'shop5'},
 hive:{name:'Loose Beehive',desc:'Bees chase enemies and sting them one by one.',cd:2.5,dmg:5,up:[dmg,cd,P('dur','bee life',.2),cnt('bee')],snack:'regen',evo:'The Swarm',ed:'Every enemy the bees beat becomes another bee.',q:'pin3'},
 trolley:{name:'Runaway Trolley',desc:'A trolley that scoops up enemies, then crashes.',cd:3,dmg:11,up:[dmg,cd,size,cnt('trolley')],snack:'speed',evo:'Express Checkout',ed:'Two more trolleys, and much bigger crashes.',q:'shot5'},
 gnomes:{name:'Garden Gnomes',desc:'Places a gnome that throws flowerpots.',cd:4,dmg:19,up:[dmg,cd,P('dur','gnome life',.2),cnt('gnome')],snack:'luck',evo:'Gnome Man\'s Land',ed:'Gnomes throw twice as fast, then explode.',q:'dig3'},
 fwork:{name:'Fireworks',desc:'Rockets go up, then come down on enemies.',cd:1.7,dmg:21,up:[dmg,cd,size,cnt('rocket')],snack:'count',evo:'Grand Finale',ed:'Every explosion throws out five smaller ones.',q:'jack'},
 junk:{name:'Load of Rubbish',desc:'Throws tins that bounce, boots that hit hard and banana skins that trip.',cd:1.25,dmg:12,up:[dmg,cd,size,cnt('piece')],snack:'hp',evo:'Skip Fire',ed:'Every piece explodes.',q:'food40'},
 dog:{name:'Good Dog',desc:'A dog herds enemies into one spot and bites them.',cd:3.7,dmg:11,up:[dmg,cd,P('dur','walk time',.2),cnt('dog')],snack:'speed',evo:'Best in Show',ed:'Two more dogs, and a bark that stuns.',q:'elite15'},
 gull:{name:'Rude Seagull',desc:'Picks up the biggest enemy and drops it on the others.',cd:2.4,dmg:22,up:[dmg,cd,size,cnt('gull')],snack:'jump',evo:'Seaside Special',ed:'Two more gulls, and every drop explodes.',q:'fly400'},
 punch:{name:'Long Arm',desc:'Punches one enemy back into the ones behind.',cd:1.3,dmg:18,up:[dmg,cd,size,cnt('glove')],snack:'armor',evo:'Haymaker',ed:'Twice the reach, and punched enemies explode.',q:'slam500'}};
for(const k in WEPS)WEPS[k].k=k;
// snacks: eat one, get the stat. s_* icons are the food, t_* patches stand for the plain stat (prizes and the shed)
export const SNACKS={
 dmg:{name:'Hot Chilli',l:'damage',b:.12},cd:{name:'Black Coffee',l:'attack speed',b:.09},size:{name:'Big Pie',l:'weapon size',b:.1},count:{name:'Popcorn',l:'projectile',h:'for every weapon',flat:1,b:1,rare:1},speed:{name:'Fizzy Pop',l:'move speed',b:.07},hp:{name:'Cheese',l:'max HP',flat:1,b:20},
 regen:{name:'Honey',l:'HP per second',flat:1,b:.4,dec:1},armor:{name:'Coconut',l:'less damage taken',b:.07},crit:{name:'Sour Lemon',l:'crit chance',h:'Crits do double damage',b:.08},luck:{name:'Fortune Cookie',l:'luck',h:'Rarer upgrades',b:.12},jump:{name:'Jelly',l:'jump height',b:.09},xp:{name:'Sardines',l:'XP',b:.1}};
export const ITEMS={
 whet:{r:0,name:'Whetstone',d:'+12% damage',f:s=>s.dmg*=1.12},shoes:{r:0,name:'Loud Trainers',d:'+9% move speed',f:s=>s.speed*=1.09},jerky:{r:0,name:'Mystery Drumstick',d:'+25 max HP, full heal',f:(s,p)=>{s.hpMax+=25;p.hp=s.hpMax}},clover:{r:0,name:'Fat Clover',d:'+15% luck, for better upgrades and items',f:s=>s.luck+=.15},magnet:{r:0,name:'Fridge Magnet',d:'Pick up gems and gold from 40% further away',f:s=>s.magnet*=1.4},helmet:{r:0,name:'Rude Helmet',d:'Sliding into enemies does 50% more damage',f:s=>s.ram*=1.5},coinI:{r:0,name:'Lucky Penny',d:'+25% gold',f:s=>s.gold*=1.25},
 sandwich:{r:0,name:'Old Sandwich',d:'Heal 0.5 HP a second',f:s=>s.regen+=.5},glove:{r:0,name:'Boxing Glove',d:'+8% damage. Hits knock enemies back 25% further',f:s=>{s.knock*=1.25;s.dmg*=1.08}},bell:{r:0,name:'Dinner Bell',d:'+10% attack speed',f:s=>s.cd*=1.1},duck:{r:0,name:'Rubber Duck',d:'+12% jump height, +6% move speed',f:s=>{s.jump*=1.12;s.speed*=1.06}},map:{r:0,name:'Treasure Map',d:'Shows chests and everything else on the map. +10% XP',f:s=>{s.map=1;s.xp*=1.1}},
 cap:{r:0,name:'Flat Cap',d:'Special move charges 25% faster',f:s=>s.flair*=1.25},pass:{r:0,name:'Bus Pass',d:'+6% move speed, +8% XP',f:s=>{s.speed*=1.06;s.xp*=1.08}},pick:{r:0,name:'Cocktail Stick',d:'Critical hits do 30% more damage',f:s=>s.critD+=.3},door:{r:0,name:'Door Wedge',d:'Take 8% less damage',f:s=>s.armor+=.08},biscuit:{r:0,name:'Biscuit Tin',d:'Food heals 60% more',f:s=>s.food*=1.6,q:'food30'},
 spring:{r:2,name:'Spring Boots',d:'+1 jump',f:s=>s.jumps++},soap:{r:2,name:'Wet Soap',d:'Slides go faster and last longer',f:s=>s.soap++},tooth:{r:2,name:'Vampire Tooth',d:'6% of your hits heal 1 HP',f:s=>s.steal+=.06},anvil:{r:2,name:'Pocket Anvil',d:'Slams are 25% wider and hit 40% harder',f:s=>{s.slam*=1.4;s.slamR*=1.25}},skull:{r:2,name:'Smug Skull',d:'+9% crit chance. Crits do double damage',f:s=>s.crit+=.09},dice:{r:2,name:'Loaded Dice',d:'+3 rerolls when you level up',f:(s,p)=>p.rerolls+=3},
 cactusI:{r:2,name:'Hug Cactus',d:'Enemies that touch you take 25 damage',f:s=>s.thorn+=25},lens:{r:2,name:'Big Lens',d:'Weapons are 15% bigger',f:s=>s.size*=1.15},egg:{r:2,name:'Suspicious Egg',d:'Hatches an exploding hen every 10 seconds',f:s=>s.egg++},lidI:{r:2,name:'Saucepan Lid',d:'Blocks one hit every 14 seconds',f:s=>s.lid++},kettle:{r:2,name:'Angry Kettle',d:'+35% damage below half HP',f:s=>s.kettle++},
 swat:{r:2,name:'Fly Swatter',d:'+40% damage to flying enemies',f:s=>s.swat+=.4,q:'fly100'},crowbar:{r:2,name:'Crowbar',d:'Chests cost 25% less gold',f:s=>s.crow++,q:'locks25'},whoop:{r:2,name:'Whoopee Cushion',d:'Landing from a high fall blasts enemies away',f:s=>s.whoop++,q:'air3'},timer:{r:2,name:'Egg Timer',d:'Double attack speed for 4 of every 20 seconds',f:s=>s.timer++},ticket:{r:2,name:'Golden Ticket',d:'When you pick a prize, the choices are rarer',f:s=>s.ticket++,q:'bell5'},speedo:{r:2,name:'Speedometer',d:'The faster you move, the more damage you do',f:s=>s.speedo++,q:'hoop5'},
 battery:{r:3,name:'Leaky Battery',d:'Moving builds up a shock that hits enemies near you',f:s=>s.battery++,q:'fast'},shroom:{r:3,name:'Growth Shroom',d:'+18% weapon size, +15% damage, and you get bigger',f:s=>{s.size*=1.18;s.dmg*=1.15;s.big+=.12}},candle:{r:3,name:'Soul Candle',d:'1 in 4 enemies you beat releases a ghost that attacks',f:s=>s.candle+=.25,q:'k500'},bomb:{r:3,name:'Party Bomb',d:'1 in 10 enemies you beat explodes',f:s=>s.bomb+=.1},curse:{r:3,name:'Cursed Coin',d:'+50% gold and XP, but enemies have 20% more health',f:s=>{s.gold*=1.5;s.xp*=1.5;s.curse*=1.2},q:'thief'},
 icecube:{r:3,name:'Smug Ice Cube',d:'1 in 10 hits freezes the enemy',f:s=>s.frz+=.1,q:'b_yeti1'},crown:{r:3,name:'Second-hand Crown',d:'Every weapon fires 1 extra projectile',f:s=>s.count++,q:'b_gulper'},droneI:{r:3,name:'Little Drone',d:'A drone follows you and shoots enemies',f:s=>s.drone++,q:'lvl25'},globe:{r:3,name:'Snow Globe',d:'When you get hit, enemies near you freeze',f:s=>s.globe++,q:'nohit'},echo:{r:3,name:'Echo Shell',d:'Slams hit again half a second later',f:s=>s.echo++,q:'slam20'},pig:{r:3,name:'Piggy Bank',d:'+1% damage for every 12 gold you hold, up to 40%',f:s=>s.pig++,q:'gold500'},badge:{r:2,name:'Sheriff Badge',d:'+30% damage to elites, outlaws and bosses',f:s=>s.badge+=.3,q:'out20'},rocket:{r:3,name:'Rocket Laces',d:'Every jump you make in the air causes an explosion',f:s=>s.rocket++,q:'slam200'},
 wings:{r:4,name:'Borrowed Wings',d:'+1 jump. Hold jump to glide',f:s=>{s.jumps++;s.glide=1},q:'air4'},heart2:{r:4,name:'Spare Heart',d:'Come back to life once, with half health',f:s=>s.revive++,q:'stage4'},jelly:{r:4,name:'Time Jelly',d:'Hits slow enemies by 45%',f:s=>s.slow=1,q:'ot60'},
 footy:{r:4,name:'Football Boots',d:'Slides do double damage. Other slide items add to it',f:s=>s.boots++,q:'fast2'},
 sunI:{r:4,name:'Pocket Sun',d:'Burns enemies standing near you',f:s=>s.sun++,q:'b_yeti'},clone:{r:4,name:'Handsome Mirror',d:'Weapons have a 25% chance to fire twice',f:s=>s.clone+=.25,q:'b_hollow'},gnome:{r:4,name:'Golden Gnome',d:'+2% damage for every level you have',f:s=>s.gnome+=.02,q:'win'},
 cat:{r:4,name:'Unlucky Cat',d:'18% chance that a hit does nothing to you',f:s=>s.dodge=1-(1-s.dodge)*.82,q:'out5'},mega:{r:4,name:'Megaphone',d:'Special move charges 40% faster and hits 50% harder',f:s=>{s.flair*=1.4;s.fin*=1.5},q:'fin25'},shadow:{r:4,name:'Spare Shadow',d:'A shadow repeats your slams and slides',f:s=>s.shadow++,q:'b_teddy'}};
Object.assign(ITEMS,{baguette:{r:0,name:'Long Baguette',d:'+8% weapon size, +6% damage',f:s=>{s.size*=1.08;s.dmg*=1.06}},
 popper:{r:2,name:'Party Popper',d:'Levelling up blasts enemies near you',f:s=>s.popper++},flask:{r:2,name:'Hot Flask',d:'+6% damage for each danger level (the flames)',f:s=>s.flask+=.06,q:'heat5'},
 book:{r:3,name:'Little Black Book',d:'+3% damage every time you get hurt, up to 45%',f:s=>s.book+=.03,q:'evAll'},
 scone:{r:4,name:'Priceless Scone',d:'+1% damage for every 80 gold you have picked up',f:s=>s.scone++,q:'mim3'}});
Object.assign(ITEMS,{plaster:{r:0,name:'Big Plaster',d:'Heal 1 HP every 12 kills',f:s=>s.plaster++},stapler:{r:0,name:'Stapler',d:'+4% crit chance, +6% damage',f:s=>{s.crit+=.04;s.dmg*=1.06}},
 rock:{r:2,name:'Pet Rock',d:'+5% damage now, and 5% more every new stage',f:s=>{s.dmg*=1.05;s.rock++}},card:{r:2,name:'Loyalty Card',d:'Every fourth chest is free',f:s=>s.card++},marbles:{r:2,name:'Loose Marbles',d:'Sliding drops marbles that trip enemies',f:s=>s.marb++,q:'ram2k'},
 conker:{r:3,name:'Lucky Conker',d:'Every 20th hit does 6 times the damage',f:s=>s.conk++,q:'fin20'},whistle:{r:3,name:'Referee\'s Whistle',d:'Special moves freeze every enemy on screen for 3 seconds',f:s=>s.whis++,q:'fins12'},
 button:{r:4,name:'Big Red Button',d:'Hits every enemy on screen every 45 seconds',f:s=>s.btn++,q:'elite80'}});
// trophies. tro: the mini-boss who drops it
Object.assign(ITEMS,{antler:{r:4,tro:'stag',name:'Hedge Antlers',d:'Slams grow a hedge that hurts enemies',f:s=>s.hedge++},scarab:{r:4,tro:'sarco',name:'Golden Scarab',d:'Gold you pick up turns into beetles that attack',f:s=>s.scarb++},rosewin:{r:4,tro:'moth',name:'Rose Window',d:'Critical hits throw out shards of glass',f:s=>s.rose++},
 runwool:{r:4,tro:'mammoth',name:'Runaway Wool',d:'A huge ball of wool rolls behind you, over enemies',f:s=>s.woolb++},glue:{r:4,tro:'china',name:'Gold Glue',d:'Once a stage, a hit that would kill you leaves half health',f:s=>s.glue++},squad:{r:4,tro:'tiger',name:'Paper Squadron',d:'Paper planes attack the strongest enemy nearby',f:s=>s.squad++}});
for(const k in ITEMS)ITEMS[k].k=k;
// the shed: permanent upgrades bought with buttons. base: price of the first level, each one after costs 30% more
export const PERKS=[{k:'grit',name:'More Health',icon:'t_hp',d:'+8 max HP',max:10,f:(s,n)=>s.hpMax+=8*n},{k:'muscle',name:'Strength',icon:'t_dmg',d:'+4% damage',max:10,base:35,f:(s,n)=>s.dmg*=1+.04*n},{k:'legs',name:'Speed',icon:'t_speed',d:'+3% move speed',max:5,f:(s,n)=>s.speed*=1+.03*n},{k:'hide',name:'Armour',icon:'t_armor',d:'Take 3% less damage',max:8,base:35,f:(s,n)=>s.armor+=.03*n},
 {k:'greed',name:'Gold and XP',icon:'coinI',d:'+6% gold and XP',max:8,f:(s,n)=>{s.gold*=1+.06*n;s.xp*=1+.06*n}},{k:'fluke',name:'Luck',icon:'t_luck',d:'+5% luck, better finds',max:8,f:(s,n)=>s.luck+=.05*n},{k:'lunch',name:'Healing',icon:'sandwich',d:'+0.1 HP a second',max:6,f:(s,n)=>s.regen+=.1*n},{k:'stage',name:'Special Move',icon:'mega',d:'Charges 6% faster',max:8,f:(s,n)=>s.flair*=1+.06*n},
 {k:'planb',name:'Rerolls',icon:'dice',d:'+1 reroll every run',max:5,base:45,f:(s,n)=>s.rr+=n},{k:'keys',name:'Cheap Chests',icon:'crowbar',d:'Chests cost 25% less',max:1,base:450,f:(s,n)=>s.crow+=n},{k:'dip',name:'Free Item',icon:'sack',d:'Start with a random item',max:2,base:300,f:(s,n)=>s.dip+=n},{k:'kick',name:'Head Start',icon:'glove',d:'Start with 1 extra upgrade',max:2,base:250,f:(s,n)=>s.kick+=n}];
export const perkMax=q=>q.max,perkCost=(q,n)=>Math.round((q.base||30)*1.3**n/5)*5;
export const AFFIX={swift:'Fast',splitty:'Splitting',boomy:'Exploding',chonky:'Giant'};
// how to do each kind of quest, by its saved counter
export const QHELP={kills:'Weapons fire on their own. Just keep moving near enemies.',stage:'Beat the boss at the gate, then press E to go through.',ramK:'Hold S on a slope to slide, then slide through enemies.',chests:'Walk up to a chest and press E. Later ones cost gold.',pots:'Walk, slide or slam through the clay pots.',slamBest:'Press S in the air to slam. Fall further to hit a wider area.',slamK:'Press S in the air to slam.',mph:'Hold S down long hills. Pause shows your top speed.',hoops:'Jump through each hoop in the line before time runs out.',outs:'Press E at a wanted poster, then beat the outlaw on it.',outU:'Press E at a wanted poster, then beat the outlaw on it.',fins:'Press Q when the purple bar is full.',finBest:'Press Q when the purple bar is full, in the middle of a crowd.',lvl:'Pick up the blue gems that enemies drop.',evos:'Get a weapon to level 6 and eat the snack shown on its card.',evoBest:'Get a weapon to level 6 and eat the snack shown on its card.',evoN:'Get a weapon to level 6 and eat the snack shown on its card.',buys:'Find the snail in a stage and press E.',evs:'One happens in most stages, like a stampede or falling pianos.',evU:'Pianos, stampede, gold rush, lights out, crate, giant enemies.',air:'Jump off a hilltop at speed and use your extra jumps.',food:'Enemies and pots sometimes drop it.',elites:'Elites are bigger, with a name and a health bar above them.',minis:'One attacks partway through every stage.',miniU:'One attacks partway through every stage.',flyK:'Any enemy that flies counts.',thieves:'A gold gobbo runs past once a stage. Beat it before it escapes.',shots:'Press E at a cannon to climb in.',pinatas:'Jump or slide into the hanging donkey until it bursts.',digs:'Slam three times on an X on the ground.',jackpots:'Pull the lever until you get three crowns.',mimics:'Look for chests that move as if breathing.',returns:'Sweeps in Frostbite Peaks throw them. Slide into the stones.',hoovs:'Hoovies live in The Toybox and suck up gems and gold.',gold:'Save it up. Chests, the shop and slots spend it.',clean:'From the moment the boss arrives until it is beaten.',over:'Each stage lasts 3 minutes. Stay after the clock hits zero.',heatBest:'Beat enemies quickly without getting hurt. Flames show the level.',bootK:'Find the Football Boots, then slide through enemies.',played:'Unlock heroes with buttons on the hero screen.',wonN:'Beat the boss of The Toybox, the sixth stage.',wins:'Beat the boss of The Toybox, the sixth stage.',foundN:'The Collection shows how to get each one.',hl:'Heroes gain levels from every run you play with them.',starN:'A weapon earns stars at 300, 1,500 and 6,000 kills.',winHard:'Pick Hard under the heroes before you start.',winNight:'Pick Nightmare under the heroes before you start.',loops:'Press Keep going on the win screen.',grudge:'Set the challenge level on the hero screen.'};
// s: saved counter, g: goal, r: silver, u: what it unlocks
export const QPAGES=['Easy','Medium','Hard','Very long'];
export const QUESTS=[
 // first steps
 {p:0,k:'k100',d:'Beat 100 enemies',s:'kills',g:100,r:15},
 {p:0,k:'stage2',d:'Reach stage 2',s:'stage',g:2,r:20,u:'gun'},
 {p:0,k:'big',d:'Beat Big Gob',s:'b_bigob',g:1,r:20,u:'laser'},
 {p:0,k:'ram40',d:'Beat 150 enemies by sliding into them',s:'ramK',g:150,r:20,u:'saw'},
 {p:0,k:'chest15',d:'Open 15 chests',s:'chests',g:15,r:20,u:'orange'},
 {p:0,k:'pots60',d:'Smash 200 pots',s:'pots',g:200,r:20,u:'mole'},
 {p:0,k:'slam10',d:'Hit 14 enemies with one slam',s:'slamBest',g:14,r:20,u:'horn'},
 {p:0,k:'fast',d:'Reach 150 mph',s:'mph',g:150,r:20,u:'battery'},
 {p:0,k:'bell1',d:'Burst a donkey pinata',s:'pinatas',g:1,r:25,u:'bowl'},
 {p:0,k:'hoop1',d:'Jump through a full line of hoops',s:'hoops',g:1,r:25,u:'yoyo'},
 {p:0,k:'out1',d:'Beat 2 outlaws',s:'outs',g:2,r:25,u:'trap'},
 {p:0,k:'fin1',d:'Use your special move',s:'fins',g:1,r:20},
 {p:0,k:'k500',d:'Beat 2,000 enemies',s:'kills',g:2000,r:25,u:'candle'},
 {p:0,k:'level15',d:'Reach level 22 in one run',s:'lvl',g:22,r:25,u:'tea'},
 {p:0,k:'stage3',d:'Reach stage 3',s:'stage',g:3,r:30,u:'moon'},
 {p:0,k:'evo1',d:'Evolve 2 weapons',s:'evos',g:2,r:40,u:'domino'},
 {p:0,k:'shop5',d:'Buy 15 things from the snail shop',s:'buys',g:15,r:25,u:'blower'},
 {p:0,k:'ev3',d:'Survive 3 surprise events',s:'evs',g:3,r:25,u:'brolly'},
 {p:0,k:'bub1',d:'Stay in the air for 3 seconds',s:'air',g:3,r:20,u:'bub'},
 {p:0,k:'food40',d:'Eat 40 pieces of food',s:'food',g:40,r:20,u:'junk'},
 {p:0,k:'elite15',d:'Beat 15 elites',s:'elites',g:15,r:25,u:'dog'},
 {p:0,k:'fins12',d:'Use your special move 12 times',s:'fins',g:12,r:25,u:'whistle'},
 {p:0,k:'mini1',d:'Beat 2 mini-bosses',s:'minis',g:2,r:25},
 // out and about
 {p:1,k:'fly400',d:'Beat 400 flying enemies',s:'flyK',g:400,r:40,u:'gull'},
 {p:1,k:'k1000',d:'Beat 6,000 enemies',s:'kills',g:6000,r:40,u:'needle'},
 {p:1,k:'b_gulper2',d:'Beat The Gulper twice',s:'b_gulper',g:2,r:40,u:'rod'},
 {p:1,k:'b_gulper',d:'Beat The Gulper 8 times',s:'b_gulper',g:8,r:60,u:'crown'},
 {p:1,k:'b_yeti1',d:'Beat Grandpa Yeti twice',s:'b_yeti',g:2,r:50,u:'icecube'},
 {p:1,k:'b_yeti',d:'Beat Grandpa Yeti 8 times',s:'b_yeti',g:8,r:70,u:'sunI'},
 {p:1,k:'stage4',d:'Reach stage 4',s:'stage',g:4,r:40,u:'heart2'},
 {p:1,k:'b_hollow',d:'Beat Old Hollow 3 times',s:'b_hollow',g:3,r:60,u:'clone'},
 {p:1,k:'win',d:'Win a run by beating all 6 stages',s:'wins',g:1,r:120,u:'gnome'},
 {p:1,k:'b_teddy',d:'Beat Mr Stuffing twice',s:'b_teddy',g:2,r:100,u:'shadow'},
 {p:1,k:'thief',d:'Catch 12 golden gobbos',s:'thieves',g:12,r:40,u:'curse'},
 {p:1,k:'bell5',d:'Survive 12 surprise events',s:'evs',g:12,r:50,u:'ticket'},
 {p:1,k:'shot5',d:'Fire yourself out of 5 cannons',s:'shots',g:5,r:40,u:'trolley'},
 {p:1,k:'pin3',d:'Burst 3 donkey pinatas',s:'pinatas',g:3,r:40,u:'hive'},
 {p:1,k:'dig3',d:'Dig up 3 buried chests',s:'digs',g:3,r:40,u:'gnomes'},
 {p:1,k:'hoop5',d:'Finish 4 lines of hoops',s:'hoops',g:4,r:50,u:'speedo'},
 {p:1,k:'out5',d:'Beat 9 different outlaws',s:'outU',g:9,r:80,u:'cat'},
 {p:1,k:'locks25',d:'Open 60 chests',s:'chests',g:60,r:30,u:'crowbar'},
 {p:1,k:'food30',d:'Eat 250 pieces of food',s:'food',g:250,r:40,u:'biscuit'},
 {p:1,k:'fly100',d:'Beat 1,500 flying enemies',s:'flyK',g:1500,r:40,u:'swat'},
 {p:1,k:'jack',d:'Win the slot machine jackpot 3 times',s:'jackpots',g:3,r:40,u:'fwork'},
 {p:1,k:'mim3',d:'Beat 3 chests that attack you',s:'mimics',g:3,r:60,u:'scone'},
 {p:1,k:'out20',d:'Beat 8 outlaws',s:'outs',g:8,r:50,u:'badge'},
 {p:1,k:'buys40',d:'Buy 120 things from the snail shop',s:'buys',g:120,r:100},
 // showing off
 {p:2,k:'lvl25',d:'Reach level 38 in one run',s:'lvl',g:38,r:50,u:'droneI'},
 {p:2,k:'slam200',d:'Beat 1,500 enemies with slams',s:'slamK',g:1500,r:50,u:'rocket'},
 {p:2,k:'slam20',d:'Hit 28 enemies with one slam',s:'slamBest',g:28,r:60,u:'echo'},
 {p:2,k:'air3',d:'Stay in the air for 4 seconds',s:'air',g:4,r:40,u:'whoop'},
 {p:2,k:'air4',d:'Stay in the air for 6 seconds',s:'air',g:6,r:80,u:'wings'},
 {p:2,k:'evAll',d:'Survive all 6 kinds of surprise event',s:'evU',g:6,r:80,u:'book'},
 {p:2,k:'ret20',d:'Knock back 20 curling stones',s:'returns',g:20,r:80},
 {p:2,k:'hoov15',d:'Beat 15 Hoovies that stole from you',s:'hoovs',g:15,r:80},
 {p:2,k:'gold500',d:'Hold 800 gold at once',s:'gold',g:800,r:60,u:'pig'},
 {p:2,k:'fast2',d:'Reach 190 mph',s:'mph',g:190,r:60,u:'footy'},
 {p:2,k:'fast3',d:'Reach 250 mph',s:'mph',g:250,r:150},
 {p:2,k:'nohit',d:'Beat a boss without getting hit',s:'clean',g:1,r:80,u:'globe'},
 {p:2,k:'ot60',d:'Survive 60 seconds after time runs out',s:'over',g:60,r:60,u:'jelly'},
 {p:2,k:'fin25',d:'Use your special move 150 times',s:'fins',g:150,r:80,u:'mega'},
 {p:2,k:'finB',d:'Beat 40 enemies with one special move',s:'finBest',g:40,r:120},
 {p:2,k:'heat5',d:'Reach danger level 5',s:'heatBest',g:5,r:60,u:'flask'},
 {p:2,k:'evo3',d:'Evolve 4 weapons in one run',s:'evoBest',g:4,r:120},
 {p:2,k:'tackle',d:'Beat 800 enemies using Football Boots',s:'bootK',g:800,r:120},
 {p:2,k:'lvl45',d:'Reach level 60 in one run',s:'lvl',g:60,r:200},
 {p:2,k:'gold2k',d:'Hold 2,000 gold at once',s:'gold',g:2000,r:200},
 {p:2,k:'slam500',d:'Beat 500 enemies with slams',s:'slamK',g:500,r:40,u:'punch'},
 {p:2,k:'ram2k',d:'Beat 2,000 enemies by sliding into them',s:'ramK',g:2000,r:50,u:'marbles'},
 {p:2,k:'fin20',d:'Beat 20 enemies with one special move',s:'finBest',g:20,r:50,u:'conker'},
 {p:2,k:'elite80',d:'Beat 80 elites',s:'elites',g:80,r:80,u:'button'},
 // the long haul
 {p:3,k:'k10000',d:'Beat 25,000 enemies',s:'kills',g:25000,r:200},
 {p:3,k:'k50000',d:'Beat 100,000 enemies',s:'kills',g:100000,r:500},
 {p:3,k:'k150000',d:'Beat 300,000 enemies',s:'kills',g:300000,r:1000},
 {p:3,k:'cast',d:'Play as all 9 heroes',s:'played',g:9,r:200},
 {p:3,k:'won6',d:'Win with 4 different heroes',s:'wonN',g:4,r:400},
 {p:3,k:'won12',d:'Win with all 9 heroes',s:'wonN',g:9,r:1000},
 {p:3,k:'out12',d:'Beat all 12 outlaws',s:'outU',g:12,r:400},
 {p:3,k:'bell40',d:'Burst 15 donkey pinatas',s:'pinatas',g:15,r:250},
 {p:3,k:'hoop40',d:'Finish 15 lines of hoops',s:'hoops',g:15,r:300},
 {p:3,k:'evoAll',d:'Evolve all 30 weapons',s:'evoN',g:30,r:500},
 {p:3,k:'items',d:'Find every item',s:'foundN',g:76,r:400},
 {p:3,k:'mini6',d:'Beat all 6 mini-bosses',s:'miniU',g:6,r:400},
 {p:3,k:'hl10',d:'Get a hero to level 10',s:'hl',g:10,r:200},
 {p:3,k:'hl20',d:'Get a hero to level 20',s:'hl',g:20,r:500},
 {p:3,k:'star20',d:'Earn 20 weapon stars',s:'starN',g:20,r:300},
 {p:3,k:'star60',d:'Earn all 90 weapon stars',s:'starN',g:90,r:1500},
 {p:3,k:'ev40',d:'Survive 40 surprise events',s:'evs',g:40,r:300},
 {p:3,k:'hard',d:'Win on Hard',s:'winHard',g:1,r:250},
 {p:3,k:'night',d:'Win on Nightmare',s:'winNight',g:1,r:500},
 {p:3,k:'loop',d:'Win, keep going, and beat another boss',s:'loops',g:1,r:150},
 {p:3,k:'gr3',d:'Win on challenge level 3',s:'grudge',g:3,r:300},
 {p:3,k:'gr10',d:'Win on challenge level 10',s:'grudge',g:10,r:1500}];
