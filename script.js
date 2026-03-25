function show(id){
    document.querySelectorAll("section").forEach(s=>s.style.display="none");
    document.getElementById(id).style.display="block";
}

function register(){
    if(!rname.value.trim()){ nameError.innerText="Name cannot be empty"; return; }
    show('success');
}

function login(){
    if(!lemail.value.trim()){ loginEmailError.innerText="Enter email"; return; }
    show('courses');
}

function openPayment(){ pay.style.display="flex"; }
function closePay(){ pay.style.display="none"; }

function payNow(){
    if(!card.value || !expiry.value || !cvv.value){
        payError.innerText="Payment declined due to unusual activity";
        return;
    }
    alert("Payment Successful");
}
