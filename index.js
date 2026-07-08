for(var i= 0; i<document.querySelectorAll(".drum").length; i++){


    document.querySelectorAll(".drum")[i].addEventListener("click", clickDrum);    //handleClick is a function which we are calling here
                                                                           //addEventlistener helps to identify what happent as the first parameter and the second parameter is the function which want it to perform
 function clickDrum(){
    alert("I clicked");
 };


}



                                          
