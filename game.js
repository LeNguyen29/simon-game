var btnColors = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

var gameStart = false;
var gameLevel = 0;

function playColorSound(color) {
    let sound = new Audio(`sounds/${color}.mp3`);
    sound.play();
}

function nextSequence() {
    userClickedPattern = [];

    let randomNumber = Math.floor(Math.random() * 4);

    let randomChosenColour = btnColors[randomNumber];
    gamePattern.push(randomChosenColour);

    $(`#${randomChosenColour}`).fadeOut(100).fadeIn(100);
    playColorSound(randomChosenColour);

    gameLevel++;
    $("h1").text(`Level ${gameLevel}`);
}

function btnClickHandler(color) {
    let userChosenColour = color;
    userClickedPattern.push(userChosenColour);

    playColorSound(color);
}

function animatePress(currentColor)
{
    $("#" + currentColor).addClass("pressed");

    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}

function checkAnswer(currentLevel) {
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
        console.log("Win");

        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function() {
                nextSequence();
            }, 1000);
        }
    }
    else
    {
        console.log("Lost");

        let sound = new Audio("sounds/wrong.mp3");
        sound.play();

        $("body").addClass("game-over");

        setTimeout(function(){
            $("body").removeClass("game-over");
        }, 200);

        $("h1").text("Game Over, Press Any Key to Restart");

        startOver();
    }
}

function startOver() {
    gameStart = false;
    gameLevel = 0;
    gamePattern = [];
}

$(".btn").on("click", function(event) {
    btnClickHandler(this.id);

    animatePress(this.id);
    checkAnswer(userClickedPattern.length - 1);
});

$(document).on("keydown", function(event) {
    if (!gameStart) {
        gameStart = true;
        nextSequence();
    }
})