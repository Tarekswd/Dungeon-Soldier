let xp=0;
let health=100;
let gold=50;
let currentWeapon=0;
let fighting;
let monsterHealth;
let inventory =["stick"];
const button1= document.querySelector("#button1");
const button2= document.querySelector("#button2");
const button3= document.querySelector("#button3");
const text= document.querySelector("#text");
const xpText= document.querySelector("#xpText");
const healthText= document.querySelector("#healthText");
const goldText= document.querySelector("#goldText");
const monsterStats= document.querySelector("#monsterStats");
const monsterNameText= document.querySelector("#monsterName");
const monsterHealthText= document.querySelector("#monsterHealth");
var dodging=0
const weapons= [

{
	name : "stick",
	power: 5
},

{
	name: "dagger",
	power:10
},

{
	name: "hammer",
	power:50
},

{
	name:"sword",
	power:100
}

];

const monster=[
{
	name:"slime",
	level: 2,
	health: 20
},

{
	name: "fanged beast",
	level: 8,
	health:60
},

{
	name:"dragon",
	level:20,
	health:300
}
];

const locations=[
{
	name:"town",
"button text":["Go to the store","Go to the cave","Fight the Dragon"],
"button functions":[GoStore, GoCave, fightDungeon],
text: "Welcome to town"
},
{
name: "store",
"button text":["Buy 10 health for 10 gold","Buy Weapon for 30 gold","Go to the Town"],
"button functions":[buyHealth, buyWeapon, goTown],
text: "Welcome to the store"
},
{
name: "cave",
"button text":["Fight slime","Fight fanged Beast","Go to the Town"],
"button functions":[fightSlime, fightBeast, goTown],
text: "Welcome to the Cave"
},
{
name: "fight",
"button text":["Attack","Dodge","Go to the Town"],
"button functions":[attack, dodge, goTown],
text: "You are fighting a monster"
},
{
name: "kill monster",
"button text":["Go to the Town","Go to the Town","Go to the Town"],
"button functions":[goTown, goTown, goTown],
text: 'The monster screams "\AUGH!! OUCHH EHDEHI!" as it dies peacefully!'
},
{
name: "Dying",
"button text":["Replay?!","Replay?!","Replay?!"],
"button functions":[restart, restart, restart],
text: 'You scream "\AUGH!! OUCHH EHDEHI!" as you die peacefully!'
},
{
name: "Winning",
"button text":["Replay?!","Replay?!","Replay?!"],
"button functions":[restart, restart, restart],
text: 'You scream "\AUGH!! OUCHH EHDEHI!" as you hold the head of the killed dragon! CONGRATS ON COMPLETING THE GAME!!!!!'
}
]
function update(location)
{
	monsterStats.style.display="none";
	button1.innerText= location["button text"][0];
	button2.innerText= location["button text"][1];
	button3.innerText= location["button text"][2];
	button1.onclick= location["button functions"][0];
	button2.onclick= location["button functions"][1];;
	button3.onclick= location["button functions"][2];;
	text.innerText=location.text;
}
button1.onclick=GoStore;
button2.onclick=GoCave;
button3.onclick=fightDungeon;
function goTown()
{
update(locations[0])
}
function GoStore()
{
update(locations[1])
}
function GoCave()
{update(locations[2])
}

function buyHealth()
{
	
health+=10
gold-=10
if(gold>=0){
goldText.innerText=gold;
	healthText.innerText=health;}
else 
		text.innerText="NOT ENOUGH GOLD HBB";
}

function buyWeapon()
{
	if (gold>=30)
	{
		if(currentWeapon<3)
		{
gold-=30;
currentWeapon++;
goldText.innerText=gold;
let newWeapon=weapons[currentWeapon].name;
text.innerText="CONGRATS ON YOUR WEAPON!!! " + newWeapon;
inventory.push(newWeapon);
		text.innerText+=" in your inventory you have " + inventory;}
	else{
		text.innerText=" Congrats you have obtained the most powerful weapon " + newWeapon; 
	button2.innerText=" Sell weapon for 15 gold";
	button2.onclick=sellWeapon();}
	}
	
	else{
	text.innerText="NOT ENOUGH GOLD HBB";
	}

	
	function sellWeapon()
	{
		if(inventory.length>1)
		{
			gold+=15;
			gold.innerText=gold;
			let currentWeapon=inventory.shift;
			text.innerText="You have sold " + currentWeapon;
			text.innerText="in your inventory you have " + inventory;
		}
		else
		{
			text.innerText="You can't sell this weapon!!";
		}
	}
	
}


function fightSlime()
{
	fighting=0;
	goFight();
}
function fightBeast()
{
	fighting=1;
	goFight();
}

function fightDungeon()
{
	fighting=2;
	goFight();
}

function goFight()
{
	update(locations[3]);
	monsterHealth=monster[fighting].health;
	monsterStats.style.display="block";
	monsterNameText.innerText=monster[fighting].name;
	monsterHealthText.innerText=monsterHealth;
}

function attack()
{
	text.innerText="The " + monster[fighting].name + " is attacking";
	text.innerText+=" You attack it using your " + weapons[currentWeapon].name;
	
	health-= getMonsterAttackValue( monster[fighting].level);
	if (isMonsterHit)
	monsterHealth-=weapons[currentWeapon].power+ Math.floor(Math.random()*xp)+1;
else
	text.innerText="WOMP WOMP YOU MISS";
	healthText.innerText=health;
	monsterHealthText.innerText=monsterHealth;
	if (health<=0)
	lose();
else if (monsterHealth<=0){
	if(fighting==2)
		winGame();
	else
monsterDefeat();
}
if(Math.random()<=.1 && inventory.length!==1){
	text.innerText=" OPSIE DAISY! Your " + inventory.pop() + " JUST BROKE!" ;
currentWeapon--;}
}

function getMonsterAttackValue(level)
{
	let hit=(level*5)- (Math.floor(Math.random()*xp));
	return hit;
}

function isMonsterHit()
{
	return Math.random() > .3 || health <=30;
}
function dodge()
{
	text.innerText="You have dodged the attack from " + monster[fighting].name;
	dodging++;
	if (dodging==2){
		health-=5;
	healthText.innerText=health;
	text.innerText="You damage yourself while dodging because t3ebt";
	if(health==0)
	lose();
else
	dodging=0;}
}

function lose()
{
		text.innerText="You have LOST!!";
       update(locations[5]);
}
function monsterDefeat(){
	update(locations[4]);
gold+= Math.floor(monster[fighting].level *6.7);
xp+= monster[fighting].level;
goldText.innerText=gold;
xpText.innerText=xp;

}

function winGame()
{
	update(locations[6]);
}

function restart()
{
	xp=0;
    health=100;
    gold=50;
 currentWeapon=0;
inventory =["stick"];
goldText.innerText=gold;
healthText.innerText=health;
xpText.innerText=xp;
goTown();
}