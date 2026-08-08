const form=document.getElementById("registration-form")
const username=document.getElementById("username")
const email=document.getElementById("email")
const password=document.getElementById("password")
const confrimpassword=document.getElementById("confrimpassword")

form.addEventListener("submit"),function (e){
    e.preventdefault();

    const isrequiredvalid=checkRequired([username,email,
        password,confrimpassword]);

        let isformvalid=isrequiredvalid;

        if(isrequiredvalid){
            const isusernamevalid=checklength(username,3,15)
            const isemailvalid=checkemail(email)
            const ispasswordvalid=checklength(password,6,25)
            const ispasswordsmatch=checkpasswordsmatch(password,confrimpassword)
            
        }
};
function checklength(input,min,max){
    if (input.value.length<min) {
        showError(input,'${formatfieldname(input)} must be at least ${min} characters ')
    return false
    }
    else if(input.value.length>max) {
        showError(input,'${formatfieldname(input)} must be at least ${max} characters ')
    return false
}
else {
    showsuccess(input)
    return true
}}
function checkRequired(inputArray){
    let isvalid=true

    inputArray.foreach(input=>{
    if(input.value.trim()===""){
        showError(input,'${formatFiledname(input)} is required')
    isvalid=false;
    }
    else{
        showsuccess(input)
    }
    })
    return isvalid
}
function formatfieldname(input){

}
function showError(input,message){
    const formgroup=input.parentelement
    formgroup.classname="form-group error"
    const small= formgroup.queryselector("small")
    small.innertext=message
}
function showsuccess(input){
    const formgroup=input.parentelement
    formgroup.classname="form-group success"


}