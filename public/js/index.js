let users = []
function premiereLettreMajuscule(caractere){
   let letre1Majuscule = caractere.charAt(0).toUpperCase() + caractere.slice(1).toLowerCase()
   if (letre1Majuscule === caractere) {
    return true
    
   }else{
   return false
    
   }
   
}



