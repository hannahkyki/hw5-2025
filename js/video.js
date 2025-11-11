var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	//initialize video element
	video = this.document.querySelector("#player1");

	//turn off autoplay
	video.autoplay = false;

	//turn off looping
	video.loop = false;
});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");

	//play the video
	video.play();

	//update volume information
	document.querySelector("#volume").innerHTML = (video.volume * 100) + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");

	//pause the video
	video.pause();
});

document.querySelector("#slider").addEventListener("change", function() {
	console.log("Volume slider changed");

	//get volume from slider
	var newVolume = document.querySelector("#slider").value;

	//change volume
	video.volume = newVolume * 0.01;

	//set volume text
	document.querySelector("#volume").innerHTML = newVolume + "%";
});

document.querySelector("#slower").addEventListener("click", function() {
	//make playback rate 0.1 slower
	video.playbackRate -= 0.10;

	//log new playback rate
	console.log(video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	//make playback rate 0.1 faster
	video.playbackRate += 0.10;

	//log new playback rate
	console.log(video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	//skip forward 10 seconds, or restart if video length exceeded
	if (video.duration < (video.currentTime + 10)) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	};

	//log new location of video
	console.log(video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	//mute or unmute video
	if (video.muted) {
		video.muted = false;
		document.querySelector("#mute").innerHTML = "Mute";
	} else {
		video.muted = true;
		document.querySelector("#mute").innerHTML = "Unmute";
	};
});

document.querySelector("#vintage").addEventListener("click", function() {
	//add oldSchool class to video
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	//remove oldSchool class from video
	video.classList.remove("oldSchool");
});