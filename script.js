var quiz = [

{
    type:"single",
    question:"Which language is used to design web pages?",
    options:["HTML","Python","Java","C"],
    answer:"HTML"
},

{
    type:"multi",
    question:"Which of the following are programming languages?",
    options:["Python","JavaScript","CSS","HTML"],
    answer:["Python","JavaScript"]
},

{
    type:"fill",
    question:"Fill in the blank: CSS stands for ______ Style Sheets.",
    answer:"Cascading"
},

{
  
    type:"single",
    question:"Which language is used for styling web pages?",
    options:["HTML","CSS","Python","Java"],
    answer:"CSS"

},

{
    type:"fill",
    question:"JavaScript makes a website __________.",
    answer:"interactive"
}

];

var current = 0;
var score = 0;

showQuestion();

function showQuestion(){

    document.getElementById("number").innerHTML =
    "Question " + (current+1) + " of " + quiz.length;

    document.getElementById("question").innerHTML =
    quiz[current].question;

    var output = "";

    if(quiz[current].type=="single"){

        for(var i=0;i<quiz[current].options.length;i++){

            output += "<div class='option'>";
            output += "<input type='radio' name='ans' value='"+quiz[current].options[i]+"'>";
            output += quiz[current].options[i];
            output += "</div>";

        }

    }

    else if(quiz[current].type=="multi"){

        for(var i=0;i<quiz[current].options.length;i++){

            output += "<div class='option'>";
            output += "<input type='checkbox' value='"+quiz[current].options[i]+"'>";
            output += quiz[current].options[i];
            output += "</div>";

        }

    }

    else{

        output = "<input type='text' id='fill' placeholder='Type your answer'>";

    }

    document.getElementById("options").innerHTML = output;

}

function nextQuestion(){

    checkAnswer();

    current++;

    if(current==quiz.length){

        document.querySelector(".container").innerHTML =
        "<h1>Quiz Finished!</h1>" +
        "<h2>Your Score: "+score+" / "+quiz.length+"</h2>" +
        "<button onclick='location.reload()'>Restart Quiz</button>";

    }

    else{

        showQuestion();

    }

}

function checkAnswer(){

    if(quiz[current].type=="single"){

        var radio = document.getElementsByName("ans");

        for(var i=0;i<radio.length;i++){

            if(radio[i].checked){

                if(radio[i].value==quiz[current].answer){

                    score++;

                }

            }

        }

    }

    else if(quiz[current].type=="multi"){

        var check = document.querySelectorAll("input[type='checkbox']");

        var count = 0;
        var wrong = false;

        for(var i=0;i<check.length;i++){

            if(check[i].checked){

                if(quiz[current].answer.indexOf(check[i].value)!=-1){

                    count++;

                }

                else{

                    wrong = true;

                }

            }

        }

        if(count==quiz[current].answer.length && wrong==false){

            score++;

        }

    }

    else{

        var text = document.getElementById("fill").value;

        if(text.toLowerCase()==quiz[current].answer.toLowerCase()){

            score++;

        }

    }

}