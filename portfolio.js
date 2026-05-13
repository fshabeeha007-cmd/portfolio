function sendEmail(){
    const templateParams = {
        name:document.querySelector("#ab").value,
        email:document.querySelector("#cd").value,
        contactnumber:document.querySelector("#ef").value,
        message:document.querySelector("#msg").value,

    }
    console.log(templateParams);
    
    emailjs.send(
        "service_369b9mb",
        "template_r4728d7",
        templateParams
    )

    .then(() => {
        alert("Email sent !!");
    })

    .catch((err) => {
        alert("Email not sent !!");
        console.log(err);
        
    });
}
// function sendEmail() {

//     const templateParams = {
//         name: document.querySelector("#ab").value,
//         email: document.querySelector("#cd").value,
//         contactnumber: document.querySelector("#ef").value,
//         message: document.querySelector("#msg").value,
//     };

//     emailjs.send(
//         "service_369b9mb",
//         "template_9of5b0s",
//         templateParams
//     )

//     .then(function(response) {
//         alert("Email sent successfully!");
//     })

//     .catch(function(error) {
//         alert("Email not sent!");
//         console.log(error);
//     });

// }