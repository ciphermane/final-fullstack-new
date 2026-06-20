function reply(){

    let msg =
    document.getElementById("msg").value;

    let answer;

    if(msg=="hi")

        answer = "Hello";

    else if(msg=="how are you")

        answer = "I am Fine";

    else if(msg=="bye")

        answer = "Goodbye";

    else

        answer = "I don't understand";

    document.getElementById("chat").innerHTML +=

    "<p class='user'>You : "
    + msg +
    "</p>" +

    "<p class='bot'>Bot : "
    + answer +
    "</p>";

    document.getElementById("msg").value = "";

}