let plateau = [[5,5,5,5,5,5,5],[5,5,5,5,5,5,5]];
let graines_capturees = [0,0];
let joueur_actuel = 0;
let partie_terminee = false;
function afficherGraines(n){var html='<div class="graines">';for(var k=0;k<n;k++){html+='<div class="graine"></div>';}html+='</div>';return html;}
function afficherPlateau(){afficherRangee('rangee-j2',1);afficherRangee('rangee-j1',0);document.getElementById('score-j1').textContent=graines_capturees[0];document.getElementById('score-j2').textContent=graines_capturees[1];document.getElementById('joueur-actuel').textContent=joueur_actuel===0?'Joueur 1':'Joueur 2';}
function afficherRangee(id,joueur){var r=document.getElementById(id);r.innerHTML='';for(var i=0;i<7;i++){var c=document.createElement('div');c.className='case';c.innerHTML=afficherGraines(plateau[joueur][i]);if(!partie_terminee&&joueur===joueur_actuel){(function(j,k){c.addEventListener('click',function(){choisirCase(j,k);});})(joueur,i);}r.appendChild(c);}}
function afficherMessage(t){document.getElementById('message').textContent=t;}
function choisirCase(joueur,index){if(plateau[joueur][index]===0){afficherMessage("Case vide!");return;}semer(joueur,index);}
function semer(joueur,index){var graines=plateau[joueur][index];plateau[joueur][index]=0;var p=joueur,i=index;while(graines>0){if(p===0){if(i>0){i--;}else{p=1;i=0;}}else{if(i<6){i++;}else{p=0;i=6;}}plateau[p][i]++;graines--;}verifierRecolte(joueur,p,i);}
function verifierRecolte(joueur,dp,di){var adv=1-joueur;if(dp===adv&&di!==0){var i=di,total=0;while(i>=1){var g=plateau[adv][i];if(g>=2&&g<=4){total+=g;plateau[adv][i]=0;i--;}else{break;}}if(total>0){graines_capturees[joueur]+=total;afficherMessage("Joueur "+(joueur+1)+" recolte "+total+" graine(s)!");}else{afficherMessage('');}}else{afficherMessage('');}joueur_actuel=1-joueur;verifierFinPartie();afficherPlateau();}
function verifierFinPartie(){var t=plateau[0].reduce(function(a,b){return a+b;},0)+plateau[1].reduce(function(a,b){return a+b;},0);if(graines_capturees[0]>=40){afficherMessage("Joueur 1 gagne!");partie_terminee=true;return;}if(graines_capturees[1]>=40){afficherMessage("Joueur 2 gagne!");partie_terminee=true;return;}if(t<10){graines_capturees[0]+=plateau[0].reduce(function(a,b){return a+b;},0);graines_capturees[1]+=plateau[1].reduce(function(a,b){return a+b;},0);plateau=[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]];if(graines_capturees[0]>graines_capturees[1]){afficherMessage("Joueur 1 gagne!");}else if(graines_capturees[1]>graines_capturees[0]){afficherMessage("Joueur 2 gagne!");}else{afficherMessage("Match nul!");}partie_terminee=true;}}
document.getElementById('btn-restart').addEventListener('click',function(){plateau=[[5,5,5,5,5,5,5],[5,5,5,5,5,5,5]];graines_capturees=[0,0];joueur_actuel=0;partie_terminee=false;afficherMessage("Joueur 1, choisissez une case.");afficherPlateau();});
afficherMessage("Joueur 1, choisissez une case.");
afficherPlateau();
