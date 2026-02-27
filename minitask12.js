const url = "https://jsonplaceholder.typicode.com/users"
fetch(url)
    .then((response) => {
        return response.json();
    })
    .then (users =>{
        let emailIsLower = users.map(user => {
            return user.email.toLowerCase();
        });

        console.log(emailIsLower);
    })
    .catch(error => console.log(error));


const toLowerCase = async (url) => {
    try{
        const response = await fetch(url);
        if (!response.ok){
            throw response.status
        }
        const users = await response.json();
        const email = users.map(user => user.email.toLowerCase())
        console.log(email)
    } catch (error){
        console.log(error);
    }
};
toLowerCase(url);

//manual toLowerCase
function toLowerCaseManual (string){
    let lowercase = " "
    for (let i = 0;i <string.length; i++){
        let char = string.charCodeAt(i)
        if(char >= 65 && char <= 90){
        lowercase += String.fromCharCode(char+32)
        } else {
            lowercase += string[i]
        }
    }
    return lowercase
}

fetch(url)
    .then(response => response.json())
    .then((users)=>{
        const email = users.map(user => toLowerCaseManual(user.email))
        console.log(email)
    })
    .catch(error => console.log(error))

const manualMethod = async (url) => {
    try{
        const response = await fetch(url);
        if (!response.ok){
            throw response.status
        }
        const users = await response.json();
        const email = users.map(user => toLowerCaseManual(user.email))
        console.log(email)
    } catch (error){
        console.log(error);
    }
};
manualMethod(url);