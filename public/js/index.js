let users = []
function premiereLettreMajuscule(caractere){
   let letre1Majuscule = caractere.charAt(0).toUpperCase()
   console.log(letre1Majuscule);
   console.log(caractere.charAt());
   if (letre1Majuscule === caractere.charAt()) {
    return true
    
   }else{
   return false
   }
   
}
function chaqueLittreMajuscule(caractere2){
let changeEnTable = caractere2.split(" ")
let longeurTble = changeEnTable.length
let contour = 0
 changeEnTable.forEach((e)=>{
     let letre1Majuscule = e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()
     if (e === letre1Majuscule) {
        contour+=1
     }
})
if (longeurTble === contour) {
    return(true)
}else{
    return false
}
}
// function longeurNomComplet(caractere3){
//     let contour2 = 0
//    let changeEnTable2 = caractere3.split("")
//    console.log(changeEnTable2);
   
// changeEnTable2.forEach((e)=>{
//     if(e === " "){
//         contour2+=1
//     }
// })
// console.log(longeurNomComplet(contour2));
// // let longeurNom = changeEnTable.length - contour2
// // return longeurNom
// }
// console.log(longeurNomComplet("siham z"));


const checkSpecialChar = (caractere4) => /^[a-zA-Z ]+$/.test(caractere4)











let userChoix =prompt("quelle fonction veux-tu ?")
 if (userChoix === "Sign Up"){
      let fullName = prompt("entrer votre nom complet :")
      if (premiereLettreMajuscule(fullName.trim())) {
        if (chaqueLittreMajuscule(fullName.trim())) {
            if (checkSpecialChar(fullName)) {
                alert("bravo")
            }else{
                alert("le nom complet ne doit pas contient les caractere")
            }
        }else{
            alert("Tout les première lettre doivent etre majuscule")
        }
      }else{
        alert("première lettre doit etre majuscule")
      }
}else if (userChoix === "Log In"){

}else if(userChoix === "Change Password"){
    
}else if (userChoix === "exit"){
     
}else{
    alert("vous devez choisir une fonction")
}


