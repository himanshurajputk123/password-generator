const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let passwordOneEl = document.querySelector("#passwordOne")
let passwordTwoEl = document.querySelector("#passwordTwo")
let messageEl = document.querySelector("#message-el")

let passwordLength = 15

function getRandomCharacter() {
    let randomChar = Math.floor(Math.random() * characters.length)
    return characters[randomChar]
}

function generateRandomPassword() {
    let randomPasswordOne = ""
    let randomPasswordTwo = ""
    for (let i = 0; i < passwordLength; i++) {
        randomPasswordOne += getRandomCharacter()
        randomPasswordTwo += getRandomCharacter()
    }
    passwordOneEl.textContent = randomPasswordOne;
    passwordTwoEl.textContent = randomPasswordTwo;

    updateMessage()
}

function clearPasswords(){
  passwordOneEl.textContent = ""
  passwordTwoEl.textContent = ""

  updateMessage()
}

function updateMessage() {
    if(passwordOneEl.textContent !== "" && passwordTwoEl.textContent !== "") {
        messageEl.textContent = "Click password to copy it."
    } else {
        messageEl.textContent = "Click Generate password to generate passwords."
    }
}

function copyPassword(passwordEl){
  let password = passwordEl.textContent

  if(password === ""){
    messageEl.textContent = "Generate a password first!"
    return
  }

  navigator.clipboard.writeText(password)
    .then(() => {
      messageEl.textContent = "Password copied successfully!"
    })
    .catch(()=> {
      messageEl.textContent = "Unable to copy password!"
    })
}

passwordOneEl.addEventListener("click", () => {
  copyPassword(passwordOneEl)
})

passwordTwoEl.addEventListener("click", ()=> {
  copyPassword(passwordTwoEl)
})