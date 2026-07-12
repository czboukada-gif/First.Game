  let result = '';
  const score = JSON.parse(localStorage.getItem('score')) || 
  { Wins: 0 ,Losses: 0 ,Ties : 0 }; 
  JSON.parse(localStorage.getItem('score'))  ;
  DisplayScore() ;



function PlayGame(Hguess){
    comMove = PickCompMove() ;

    if (Hguess === 'Rock'){
    if(comMove === 'Rock'){
    result = 'Tie' ;
    } else if(comMove === 'Paper'){
    result = 'You Lose' ;
    } else if(comMove === 'Scissors'){
    result = 'You Win' ;
    }   
    }

    if (Hguess === 'Paper'){
    if(comMove === 'Rock'){
    result = 'You Win' ;
    } else if(comMove === 'Paper'){
    result = 'Tie' ;
    } else if(comMove === 'Scissors'){
    result = 'You Lose' ;
    }
    }

    if (Hguess === 'Scissors'){
    if(comMove === 'Rock'){
    result = 'You Lose' ;
    } else if(comMove === 'Paper'){
    result = 'You Win' ;
    } else if(comMove === 'Scissors'){
    result = 'Tie' ;
    }
    }

    if (result === 'You Win'){
    score.Wins = score.Wins + 1 ;
    } else if (result === 'You Lose'){
    score.Losses =  score.Losses + 1 ;
    } else if (result === 'Tie'){
    score.Ties = score.Ties + 1 ;
    }

    localStorage.setItem('score' , JSON.stringify(score)) ;

    DisplayResult();
    DisplayMoves(Hguess);
    DisplayScore();
}

function DisplayMoves(Hguess){
    document.querySelector('.js-moves').innerHTML = 
    `You <img class="moves-res" src="${Hguess}-emoji.png">
    - <img class="moves-res" src="${comMove}-emoji.png"> Computer ` ;
}

function DisplayResult(){
  document.querySelector(".js-result").innerText = `${result} `
}

function DisplayScore(){
  document.querySelector('.js-score').innerHTML = `Wins : ${score.Wins}  , Losses : ${score.Losses} , Ties : ${score.Ties} .`
}

function PickCompMove(){
    const compGuess = Math.random();
    let comMove = '' ;
    if(compGuess >= 0 && compGuess < 1/3) {
    comMove = 'Rock';
    } else if(compGuess >= 1/3 && compGuess <= 2/3 ) {
    comMove = 'Paper';
    } else if(compGuess >= 1/6 && compGuess <= 1 ) {
    comMove ='Scissors';
    } 
    return comMove ;  
}
