var clickStart = document.getElementById("clickStart");
var startPg = document.getElementById("startPg");
var introVid = document.getElementById("introVid");
var bgAud = document.getElementById("bgAud");
var gameAud = document.getElementById("gameAud");
var creditsPage = document.getElementById("creditsPage");
var creditsPage2 = document.getElementById("creditsPage2");
var introScene = document.getElementById("introScene");
var startVid1 = document.getElementById("startVid1");
var startVid2 = document.getElementById("startVid2");
var startVid3 = document.getElementById("startVid3");
var startVid4 = document.getElementById("startVid4");
var startVid5 = document.getElementById("startVid5");
var startVid6 = document.getElementById("startVid6");
var readyVid = document.getElementById("readyVid");
var startGameBtn = document.getElementById("startGameBtn");
var naviContainer = document.getElementById("naviContainer");
var startVid7 = document.getElementById("startVid7");
var startVid8 = document.getElementById("startVid8");
var playAgain = document.getElementById("playAgain");
var wrongAud = document.getElementById("wrongAud");
var correctAud = document.getElementById("correctAud");

var bgGameBtn = document.getElementById("bgGameBtn");

//audio----start 
var bgCounter = 0;
var bgGameCounter = 0;

function playBgMusic() {
    bgAud.currentTime = 0;
    bgAud.play();
    bgAud.loop = true;
    //bgAudBtn.style.background = "url(assets/images/music.png)";

}

function muteAud() {
    bgAud.volume = 0;
    gameAud.volume = 0;
    bgAudBtn.style.background = "url(assets/images/music1.png)";
    bgGameBtn.style.background = "url(assets/images/music1.png)";
}

function unmuteAud() {
   
    bgAud.volume = 1;
    gameAud.volume = 1;
    bgAudBtn.style.background = "url(assets/images/music.png)";
    bgGameBtn.style.background = "url(assets/images/music.png)";
}

function playGameAud() {
    gameAud.currentTime = 0;
    gameAud.play();
    gameAud.loop = true;
    //bgGameBtn.style.background = "url(assets/images/music.png)";
}



$("#bgGameBtn").click(function () {

    if (bgGameCounter == 0) {
        muteAud();
        bgGameCounter++;
    } else {
        unmuteAud();
        bgGameCounter--;
    }

});


$("#bgAudBtn").click(function () {

    if (bgCounter == 0) {
        muteAud();
        bgCounter++;
    } else {
        unmuteAud();
        bgCounter--;
    }

});


$("#clickStart").click(function () {
    
    startPg.style.display = "block";
    clickStart.style.display = "none";
    introVid.play();

});


function creditOnended() {
    creditsPage.style.display = "none";
    creditsPage2.style.display = "block";
    
    
    setTimeout(function () {
            
            clickStart.style.display = "block";
            clickStart.play();
            creditsPage2.style.display = "none";
     }, 3000)
    
    

}




introVid.addEventListener("play", function() {
  setTimeout(function() {
     startGameBtn.style.display = "block";
  }, 3000);
});


introVid.onended = function () {
playBgMusic();
   



};




$("#startGameBtn").click(function () {
    introVid.style.display = "none";
    startVid1.style.display = "block";
    startVid1.play();
    
    naviContainer.style.display = "block";
    startGameBtn.style.display = "none";

});


startVid1.onended = function () {
    $("#rightBtn").addClass("blink");
 setTimeout(function () {
               $("#rightBtn").click(); 
     
            }, 2000);

};

startVid2.onended = function () {
    $("#rightBtn").addClass("blink");

};

startVid3.onended = function () {
    $("#rightBtn").addClass("blink");

};

startVid4.onended = function () {
    $("#rightBtn").addClass("blink");

};

startVid5.onended = function () {
    $("#rightBtn").addClass("blink");

};

startVid6.onended = function () {
    $("#rightBtn").addClass("blink");

};

var vidNum = 1;
$("#rightBtn").click(function () {
    vidNum++;
    console.log(vidNum)
    $("#rightBtn").removeClass("blink");
   
    switch (vidNum) {


        case 2:

            startVid1.style.display = "none";
            startVid2.currentTime = 0;
            startVid2.style.display = "block";
            startVid2.play();
            break;
        case 3:
            startVid2.style.display = "none";
            startVid3.currentTime = 0;
            startVid3.style.display = "block";
            startVid3.play();

            break;
        case 4:
            startVid3.style.display = "none";
            startVid4.currentTime = 0;
            startVid4.style.display = "block";
            startVid4.play();

            break;
        case 5:
            startVid4.style.display = "none";
            startVid5.currentTime = 0;
            startVid5.style.display = "block";
            startVid5.play();

            break;
        case 6:
            startVid5.style.display = "none";
            startVid6.currentTime = 0;
            startVid6.style.display = "block";
            startVid6.play();


            break;

        case 7:
            startVid6.style.display = "none";
            readyVid.currentTime = 0;
            readyVid.style.display = "block";
            readyVid.play();
            bgAud.pause();
            playGameAud();
            getRandomImage();
            //naviContainer.style.display = "none";

            break;
        case 8:
            document.getElementById("scoreArea").style.display = "none";
            startVid7.style.display = "none";
            startVid8.currentTime = 0;
            startVid8.style.display = "block";
            startVid8.play();
            playAgain.style.display = "block";
            naviContainer.style.display = "none";

            break;


    }



});



$("#leftBtn").click(function () {


    switch (vidNum) {
        case 1:
            startVid1.style.display = "none";
            introVid.style.display = "block";
            introVid.currentTime = 0;
            introVid.play();
            naviContainer.style.display = "none";
            pauseBgMusic();
            bgCounter = 0;
            vidNum--;

            break;
        case 2:
            startVid2.style.display = "none";
            startVid1.style.display = "block";
            startVid1.currentTime = 0;
            startVid1.play();
            vidNum--;

            break;
        case 3:
            startVid3.style.display = "none";
            startVid2.style.display = "block";
            startVid2.currentTime = 0;
            startVid2.play();
            vidNum--;

            break;
        case 4:
            startVid4.style.display = "none";
            startVid3.style.display = "block";
            startVid3.currentTime = 0;
            startVid3.play();
            vidNum--;

            break;
        case 5:
            startVid5.style.display = "none";
            startVid4.style.display = "block";
            startVid4.currentTime = 0;
            startVid4.play();
            vidNum--;

            break;
        case 6:
            startVid6.style.display = "none";
            startVid5.style.display = "block";
            startVid5.currentTime = 0;
            startVid5.play();
            vidNum--;


            break;

        case 7:
            //startVid6.style.display = "block";
            //readyVid.style.display = "none";
            //startVid6.play();
            // naviContainer.style.display = "block";

            break;
        case 8:
            startVid7.style.display = "block";
            startVid8.style.display = "none";
            startVid7.play();
            // naviContainer.style.display = "block";

            break;

    }
    console.log(vidNum)


});








var timerVar;
var totalSeconds = 0;
var hour = 0;
var minute = 0;
var seconds = 0;


function countTimer() {
    ++totalSeconds;
    if (totalSeconds == 1200) {
        //Make timer stop
        //Game over

    }

    hour = Math.floor(totalSeconds / 3600);
    minute = Math.floor((totalSeconds - hour * 3600) / 60);
    seconds = totalSeconds - (hour * 3600 + minute * 60);
    if (hour < 10)
        hour = "0" + hour;
    if (minute < 10)
        minute = "0" + minute;
    if (seconds < 10)
        seconds = "0" + seconds;
    document.getElementById("timer").innerHTML = minute + ":" + seconds;
}


/*var timerSetTimeout;
function startTime() {
    var presentTime = document.getElementById('timer').innerHTML;
    var timeArray = presentTime.split(/[:]+/);
    var m = timeArray[0];
    var s = checkSecond((timeArray[1] - 1));
    //var m2;
    if (s == 59) {
        m = m - 1;
    };



    if (m < 0) {
        document.getElementById('timer').innerHTML = "00:00";
       // tryAgainScreen();

    } else {

        if (m.toString().length < 2) {
            document.getElementById('timer').innerHTML = "0" + m + ":" + s;


        } else {
            document.getElementById('timer').innerHTML = m + ":" + s;


        }
        timerSetTimeout = setTimeout(startTime, 1000);

    }


}

function checkSecond(sec) {
    if (sec < 10 && sec >= 0) {
        sec = "0" + sec
    }; // add zero in front of numbers < 10
    if (sec < 0) {
        sec = "59"
    };
    return sec;
}*/



var randomArr = []; //for use 
var randomArr1 = []; //for Name image
var randomArr2 = []; //for Diagram image

function getRandomArray() {

    randomArr = [];
    while (randomArr.length < 10) {
        var r = Math.floor(Math.random() * 10);
        if (randomArr.indexOf(r) === -1) randomArr.push(r);
    }

    randomArr1 = [];
    while (randomArr1.length < 10) {
        var s = Math.floor(Math.random() * 10);
        if (randomArr1.indexOf(s) === -1) randomArr1.push(s);
    }

    randomArr2 = [];
    while (randomArr2.length < 10) {
        var t = Math.floor(Math.random() * 10);
        if (randomArr2.indexOf(t) === -1) randomArr2.push(t);
    }
    console.log(randomArr);
    console.log(randomArr1);
    console.log(randomArr2);

}





function getRandomImage() {
    for (var i = 0; i < 10; i++) {

        /*document.getElementById("digramArea").innerHTML += "<div id='dia" + randomArr1[i] + "' class='dia diaNum" + i + "'></div>";

        document.getElementById("nameArea").innerHTML += "<div id='name" + randomArr2[i] + "' class='names nameNum" + i + "'></div>";*/


        $("#dia" + randomArr1[i]).addClass("diaNum" + i);
        $("#name" + randomArr1[i]).addClass("nameNum" + i);

    }

}


var qnNum = 0;

function getRandomUse() {
    console.log("randomArr Qn num:" + randomArr[qnNum]);

    diaCorrect = false;
    nameCorrect = false;
    numOfTry = 0;

    $('.names').css('pointer-events', 'auto');
    $('.dia').css('pointer-events', 'auto');

    $("#use" + randomArr[qnNum]).css('display', 'block');
    $('#wellDone').css('display', 'none');

}



getRandomArray();
//getRandomImage();

function gameStart() {
    //getRandomImage();
    //playGameAud();
    getRandomUse();
    timerVar = setInterval(countTimer, 1000);
     $('#gameContainer').css('display', 'block');


}



var diaClick = 0;
var penalty = 0;
var numOfTry = 0;
var diaCorrect = false;
var nameCorrect = false;

$(".dia").click(function () {
    var id = $(this).attr('id');
    var diaId = id.slice(3);
    console.log("hello Diagram:" + randomArr[qnNum] + " : " + parseInt(diaId))

    if (randomArr[qnNum] == parseInt(diaId)) {

        console.log("correct");
        correctAud.play();
        document.getElementById(id).innerHTML = "<div class='diaTick'></div>";
        diaCorrect = true;

        if (nameCorrect == true) {

            setTimeout(function () {
                $("#use" + randomArr[qnNum]).css('display', 'none');
                $("#dia" + diaId).css('display', 'none');
                $("#name" + diaId).css('display', 'none');
                qnNum++;
            }, 1000);


            setTimeout(getRandomUse, 1000)

            $('.names').css('pointer-events', 'auto');
            $('.dia').css('pointer-events', 'auto');

            $('#wellDone').css('display', 'block');

            if (qnNum == 9) {

               gameAud.currentTime = 0;
               gameAud.pause();
                playBgMusic();

                $("#gamePage").css('display', 'none');
                readyVid.style.display = "none";
                startVid7.style.display = "block";
                startVid7.play();
                clearInterval(timerVar);

                document.getElementById("penaltyBox").innerHTML = penalty;
                 document.getElementById("timeTaken").innerHTML = parseInt(minute) + "min " + parseInt(seconds) + "s";
                document.getElementById("leftBtn").style.background = "url(assets/images/3_butts_block1.png)";
                document.getElementById("leftBtn").style.pointerEvents = "none";
                document.getElementById("homeBtn").style.background = "url(assets/images/3_butts_block2.png)";
                document.getElementById("homeBtn").style.pointerEvents = "none";
                setTimeout(function () {
                    document.getElementById("scoreArea").style.display = "block";

                }, 3000);
            }
        }

    } else {
        $('#tryAgain').css('display', 'block');
        console.log("wrong");
        wrongAud.play();
        document.getElementById(id).innerHTML = "<div class='diaCross'></div>";
        totalSeconds = totalSeconds + 4;
        penalty++;

        document.getElementById("penaltyArea").innerHTML = penalty;
        setTimeout(tryAgain, 1000);


    }


    $('.dia').css('pointer-events', 'none');



});


$(".names").click(function () {
    var id = $(this).attr('id');
    var nameId = id.slice(4);

    console.log("hello Names:" + randomArr[qnNum] + " : " + parseInt(nameId))

    if (randomArr[qnNum] == parseInt(nameId)) {

        console.log("correct");
        correctAud.play();
        document.getElementById(id).innerHTML = "<div class='nameTick'></div>";
        nameCorrect = true;

        if (diaCorrect == true) {


            setTimeout(function () {
                $("#use" + randomArr[qnNum]).css('display', 'none');
                $("#dia" + nameId).css('display', 'none');
                $("#name" + nameId).css('display', 'none');
                qnNum++;

            }, 1000);


            setTimeout(getRandomUse, 1000);

            $('.names').css('pointer-events', 'auto');
            $('.dia').css('pointer-events', 'auto');

            $('#wellDone').css('display', 'block');

            if (qnNum == 9) {
                gameAud.currentTime = 0;
                gameAud.pause();
                 playBgMusic();

                $("#gamePage").css('display', 'none');
                readyVid.style.display = "none";
                startVid7.style.display = "block";
                startVid7.play();
                clearInterval(timerVar);
                document.getElementById("leftBtn").style.background = "url(assets/images/3_butts_block1.png)";
                document.getElementById("leftBtn").style.pointerEvents = "none";
                document.getElementById("homeBtn").style.background = "url(assets/images/3_butts_block2.png)";
                document.getElementById("homeBtn").style.pointerEvents = "none";

                document.getElementById("penaltyBox").innerHTML = penalty;
                document.getElementById("timeTaken").innerHTML = parseInt(minute) + "min " + parseInt(seconds) + "s";
                setTimeout(function () {
                    document.getElementById("scoreArea").style.display = "block";
                }, 3000);
            }
        }

    } else {
        wrongAud.play();
        $('#tryAgain').css('display', 'block');
        console.log("wrong");
        document.getElementById(id).innerHTML = "<div class='nameCross'></div>";
        totalSeconds = totalSeconds + 4;
        penalty++;

        document.getElementById("penaltyArea").innerHTML = penalty;

        setTimeout(tryAgain, 1000);


    }


    $('.names').css('pointer-events', 'none');

});




function tryAgain() {
    numOfTry++;
    $(".diaCross").remove();
    $(".nameCross").remove();
    $('#tryAgain').css('display', 'none');

    if (numOfTry == 5) {


        document.getElementById("dia" + randomArr[qnNum]).innerHTML = "<div class='diaTick'></div>";
        document.getElementById("name" + randomArr[qnNum]).innerHTML = "<div class='nameTick'></div>";
        $('.names').css('pointer-events', 'auto');
        $('.dia').css('pointer-events', 'auto');
        correctAud.play();


        setTimeout(function () {
            $("#dia" + randomArr[qnNum]).css('display', 'none');
            $("#name" + randomArr[qnNum]).css('display', 'none');
            $("#use" + randomArr[qnNum]).css('display', 'none');

            qnNum++;
            getRandomUse();
        }, 2000);







    } else {

        $('.dia').css('pointer-events', 'auto');
        $('.names').css('pointer-events', 'auto');

    }
}




/*
startVid1.onended = function () {
    startVid1.style.display = "none";
      startVid2.style.display = "block";
     startVid2.play();
    vidNum = 2;
    

};

startVid2.onended = function () {
    startVid2.style.display = "none";
      startVid3.style.display = "block";
     startVid3.play();
    vidNum = 3;

};

startVid3.onended = function () {
    startVid3.style.display = "none";
      startVid4.style.display = "block";
     startVid4.play();
    vidNum = 4;

};

startVid4.onended = function () {
    startVid4.style.display = "none";
      startVid5.style.display = "block";
     startVid5.play();
    vidNum = 5;

};

startVid5.onended = function () {
    startVid5.style.display = "none";
      startVid6.style.display = "block";
     startVid6.play();
    vidNum = 6;

};

startVid6.onended = function () {
startVid6.style.display = "none";
    readyVid.style.display = "block";
    readyVid.play();
    naviContainer.style.display = "none";   
vidNum = 7;
};
*/

readyVid.onended = function () {
    //Gamestart 
    gameStart();
    $('#gamePage').css('display', 'block');

};


/*
creditsClip.onended = function () {

    


    setTimeout(function () {
        $("#dialogue1").fadeOut(600, function () {
            // Animation complete.
            menuPg.style.display = "block";

        });

    }, 5000);

};


});
*/


function resetImage() {
    for (var i = 0; i < 10; i++) {


        $(".dia").removeClass("diaNum" + i);
        $(".names").removeClass("nameNum" + i);

    }

}
$("#homeBtn").click(function () {

    /*    document.getElementById("digramArea").innerHTML = "";
        document.getElementById("nameArea").innerHTML = "";*/

    /*   $(".dia").remove();
    $(".names").remove();*/
    
     startGameBtn.style.display = "none";
    
   /* setTimeout(function () {
                startGameBtn.style.display = "block";
                
     }, 4000);*/
       document.getElementById("leftBtn").style.background = "";
    document.getElementById("leftBtn").style.pointerEvents = "auto";
    document.getElementById("homeBtn").style.background = "";
    document.getElementById("homeBtn").style.pointerEvents = "auto";
    $(".diaTick").remove();
    $(".nameTick").remove();
    $(".diaCross").remove();
    $(".nameCross").remove();
    resetImage();
    
    introVid.currentTime = 0;
    startVid1.currentTime = 0;
    startVid2.currentTime = 0;
    startVid3.currentTime = 0;
    startVid4.currentTime = 0;
    startVid5.currentTime = 0;
    startVid6.currentTime = 0;
    startVid7.currentTime = 0;
    startVid8.currentTime = 0;
    readyVid.currentTime = 0;

    introVid.style.display = "block";
    startVid1.style.display = "none";
    startVid2.style.display = "none";
    startVid3.style.display = "none";
    startVid4.style.display = "none";
    startVid5.style.display = "none";
    startVid6.style.display = "none";
    startVid7.style.display = "none";
    startVid8.style.display = "none";
    introVid.play();
    naviContainer.style.display = "none";
    bgAud.pause();
    bgCounter = 0;
    vidNum = 1;

    totalSeconds = 0;
    hour = 0;
    minute = 0;
    seconds = 0;
    getRandomArray();
    getRandomImage();

    diaClick = 0;
    penalty = 0;
    numOfTry = 0;
    diaCorrect = false;
    nameCorrect = false;
    qnNum = 0;



    $("#use0").css('display', '');
    $("#use1").css('display', '');
    $("#use2").css('display', '');
    $("#use3").css('display', '');
    $("#use4").css('display', '');
    $("#use5").css('display', '');
    $("#use6").css('display', '');
    $("#use7").css('display', '');
    $("#use8").css('display', '');
    $("#use9").css('display', '');


    $("#dia0").css('display', '');
    $("#dia1").css('display', '');
    $("#dia2").css('display', '');
    $("#dia3").css('display', '');
    $("#dia4").css('display', '');
    $("#dia5").css('display', '');
    $("#dia6").css('display', '');
    $("#dia7").css('display', '');
    $("#dia8").css('display', '');
    $("#dia9").css('display', '');


    $("#name0").css('display', '');
    $("#name1").css('display', '');
    $("#name2").css('display', '');
    $("#name3").css('display', '');
    $("#name4").css('display', '');
    $("#name5").css('display', '');
    $("#name6").css('display', '');
    $("#name7").css('display', '');
    $("#name8").css('display', '');
    $("#name9").css('display', '');

    document.getElementById("penaltyArea").innerHTML = penalty;
   
 
});



$("#playAgain").click(function () {

    /*    document.getElementById("digramArea").innerHTML = "";
        document.getElementById("nameArea").innerHTML = "";*/

    /*   $(".dia").remove();
    $(".names").remove();*/
    document.getElementById("leftBtn").style.background = "url(assets/images/3_butts_01.png)";
    document.getElementById("leftBtn").style.pointerEvents = "auto";
    document.getElementById("homeBtn").style.background = "url(assets/images/3_butts_02.png)";
    document.getElementById("homeBtn").style.pointerEvents = "auto";
    playAgain.style.display = "none";
    $(".diaTick").remove();
    $(".nameTick").remove();
    $(".diaCross").remove();
    $(".nameCross").remove();
    resetImage();

    introVid.style.display = "none";
    startVid1.style.display = "none";
    startVid2.style.display = "block";
    startVid3.style.display = "none";
    startVid4.style.display = "none";
    startVid5.style.display = "none";
    startVid6.style.display = "none";
    startVid7.style.display = "none";
    startVid8.style.display = "none";
    startVid2.play();
    naviContainer.style.display = "block";
    bgAud.play();
    bgAud.currentTime=0;
    bgCounter = 0;
    vidNum = 2;

    totalSeconds = 0;
    hour = 0;
    minute = 0;
    seconds = 0;
    getRandomArray();
    getRandomImage();

    diaClick = 0;
    penalty = 0;
    numOfTry = 0;
    diaCorrect = false;
    nameCorrect = false;
    qnNum = 0;



    $("#use0").css('display', '');
    $("#use1").css('display', '');
    $("#use2").css('display', '');
    $("#use3").css('display', '');
    $("#use4").css('display', '');
    $("#use5").css('display', '');
    $("#use6").css('display', '');
    $("#use7").css('display', '');
    $("#use8").css('display', '');
    $("#use9").css('display', '');


    $("#dia0").css('display', '');
    $("#dia1").css('display', '');
    $("#dia2").css('display', '');
    $("#dia3").css('display', '');
    $("#dia4").css('display', '');
    $("#dia5").css('display', '');
    $("#dia6").css('display', '');
    $("#dia7").css('display', '');
    $("#dia8").css('display', '');
    $("#dia9").css('display', '');


    $("#name0").css('display', '');
    $("#name1").css('display', '');
    $("#name2").css('display', '');
    $("#name3").css('display', '');
    $("#name4").css('display', '');
    $("#name5").css('display', '');
    $("#name6").css('display', '');
    $("#name7").css('display', '');
    $("#name8").css('display', '');
    $("#name9").css('display', '');

    document.getElementById("penaltyArea").innerHTML = penalty;
    
    introVid.currentTime = 0;
    startVid1.currentTime = 0;
    startVid2.currentTime = 0;
    startVid3.currentTime = 0;
    startVid4.currentTime = 0;
    startVid5.currentTime = 0;
    startVid6.currentTime = 0;
    startVid7.currentTime = 0;
    startVid8.currentTime = 0;
    readyVid.currentTime = 0;

});
