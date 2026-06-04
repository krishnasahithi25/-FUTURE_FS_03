function Bookingform(){
    window.location.href="restauranthome.html";
}
let order=document.getElementById("btn");
order.addEventListener("click",function(){
    let name=document.getElementById("name").value;
    let Phonenumber=document.getElementById("Phonenumber").value;
    let coupennumber=document.getElementById("coupennumber").value;
    let Address=document.getElementById("Address").value;
    if(name===""||Phonenumber===""||coupennumber===""||Address===""){
        alert("please fill the valid details as mentioned in the rows");
    }
    else{
        alert("you have successfully booked your table and have a nice day!!!");
        Bookingform(); 
    }
});