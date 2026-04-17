
function calculateAge(){

let dob = document.getElementById("dob").value;

if(dob===""){
alert("Select DOB first");
return;
}

let birthDate = new Date(dob);
let today = new Date();

if(birthDate > today){
alert("Future date not allowed");
return;
}

// Age calculation
let years = today.getFullYear() - birthDate.getFullYear();
let months = today.getMonth() - birthDate.getMonth();
let days = today.getDate() - birthDate.getDate();

if(days < 0){
let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
days += prevMonth;
months--;
}

if(months < 0){
months += 12;
years--;
}

// total days
let totalDays = Math.floor((today - birthDate)/(1000*60*60*24));

// next birthday
let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

if(nextBirthday < today){
nextBirthday.setFullYear(today.getFullYear()+1);
}

let daysLeft = Math.ceil((nextBirthday - today)/(1000*60*60*24));

// day of birth
let options = { weekday: 'long' };
let dayOfBirth = birthDate.toLocaleDateString('en-US', options);

// zodiac
let zodiac = getZodiac(birthDate.getDate(), birthDate.getMonth()+1);

document.getElementById("result").innerHTML = `
<b>Age:</b> ${years} Years ${months} Months ${days} Days <br><br>
<b>Total Days Lived:</b> ${totalDays} days <br>
<b>Born on:</b> ${dayOfBirth} <br>
<b>Zodiac:</b> ${zodiac} <br>
🎉 Next Birthday in <b>${daysLeft}</b> days
`;
}

function getZodiac(d,m){
const z = [
["Capricorn",20],["Aquarius",19],["Pisces",21],
["Aries",20],["Taurus",21],["Gemini",21],
["Cancer",23],["Leo",23],["Virgo",23],
["Libra",23],["Scorpio",22],["Sagittarius",22]
];
return d < z[m-1][1] ? z[m-1][0] : z[m][0];
}

// dark mode
function toggleMode(){
document.body.classList.toggle("dark");
}


