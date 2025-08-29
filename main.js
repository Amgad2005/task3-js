
function getValid(){
    var user=document.getElementById("user").value
    var email=document.getElementById("email").value
    var pass=document.getElementById("pass").value
    var confirm=document.getElementById("confirm").value
    var result=document.getElementById("result")
    result.setAttribute("class" , "alert alert-danger text-center")
    document.getElementById("submit").setAttribute("class" , "alert alert-danger text-center w-100 mt-4")
    if(user=="" && email=="" && pass=="" && confirm=="" ){
        result.innerHTML="Enter Data"
        return false
    }else if (user.length<5 || user.length>15){
        result.innerHTML="Enter user name between 5 to 15"
        return false
    }else if(email.indexof("@",2)==-1){
        result.innerHTML="Enter valid Email"
        return false
    }else if(pass<8){
        result.innerHTML="week password"
        return false
    }else if(pass != confirm){
        result.innerHTML="Matched password"
        return false
    }else{
        return true;
    }
}