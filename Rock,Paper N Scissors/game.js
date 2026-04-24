let wins =0
let losses =0
let draws =0

const emoji={
    Rock: "🪨",
    Paper: "📄",
    Scissors: "✂️"
};


function playGame(userChoice){

    const choices = ['Rock' , 'Paper' , 'Scissors'];

    const computerChoice = choices[ Math.floor(Math.random()*3)];

    document.getElementById("userChoice").innerHTML = emoji[userChoice];

    document.getElementById("computerChoice").innerHTML = emoji[computerChoice];

    let resultMessage = "";

    if(userChoice === computerChoice){
        resultMessage = "🤝 Its a draw!";
        draws++;
    }
    else if(
        (userChoice === "Rock" && computerChoice ==='Scissors') ||
        (userChoice === "Paper" && computerChoice ==='Rock')  ||
        (userChoice === "Scissors" && computerChoice ==='Paper')
    ){
        resultMessage = "🎉 You Win";
        wins++;
    }else{
        resultMessage = "😥 You Lose!" ;
         losses++;
    }

   document.getElementById("result").innerHTML = resultMessage;

   document.getElementById("wins").innerHTML = wins;

   document.getElementById("losses").innerHTML = losses;

   document.getElementById("draws").innerHTML = draws;
}

function resetGame(){
    wins=0;
    losses=0;
    draws=0;

    document.getElementById("wins").innerHTML=0;
    document.getElementById("losses").innerHTML=0;
    document.getElementById("draws").innerHTML=0;

    document.getElementById("userChoice").innerHTML="?";
    document.getElementById("computerChoice").innerHTML="?";
    document.getElementById("result").innerHTML="Pick a move to begin!";
}
