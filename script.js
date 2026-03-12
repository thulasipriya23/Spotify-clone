
// Show Spotify logo first then songs

setTimeout(function(){

document.getElementById("homeScreen").style.display="none";

document.getElementById("mainContent").style.display="block";

},3000);


// Songs list

let songs=[
"songs/song1.mp3",
"songs/song2.mp3",
"songs/song3.mp3"
];

let songNames=[
"Song 1",
"Song 2",
"Song 3"
];

let index=0;

let audio=new Audio(songs[0]);

let progressBar=document.getElementById("progressBar");


// Play selected song

function playSong(i){

index=i;

audio.src=songs[index];

audio.play();

document.getElementById("songName").innerText=songNames[index];

}


// Play current

function playCurrent(){

audio.play();

}


// Pause

function pauseSong(){

audio.pause();

}


// Next song

function nextSong(){

index++;

if(index>=songs.length){

index=0;

}

playSong(index);

}


// Previous song

function previousSong(){

index--;

if(index<0){

index=songs.length-1;

}

playSong(index);

}


// Progress bar update

audio.addEventListener("timeupdate",()=>{

let progress=parseInt((audio.currentTime/audio.duration)*100);

progressBar.value=progress;

});


// Progress control

progressBar.addEventListener("change",()=>{

audio.currentTime=progressBar.value*audio.duration/100;

});
