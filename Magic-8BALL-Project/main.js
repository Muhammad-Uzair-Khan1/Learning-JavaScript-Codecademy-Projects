let userName = 'Uzair';
 let nameLength = userName.length;
nameLength >= 1 ? console.log(`Hello ${userName}!`) : console.log("Hello!");
userQuestion = "Will Pakistan qualify for 2030 WC?";
 nameLength >= 1 ? console.log(`${userQuestion} by ${userName}`) : console.log(`${userQuestion}`);
 let randomNumber = Math.floor(Math.random()*8);
 let eightBall = '';
 switch (randomNumber)
 {
  case 0:
  eightBall = 'It is certain'
  break;
  case 1:
  eightBall = 'Reply hazy try again'
  break;
  case 2:
  eightBall = 'Cannot predict now'
  break;
  case 3:
  eightBall = 'Do not count on it'
  break;
  case 4:
  eightBall =  'My sources say no'
  break;
  case 5:
  eightBall = 'Outlook not so good'
  break;
  case 6:
   eightBall = 'Signs point to yes'
   break;
   case 7:
   eightBall = 'If Abdullah Iqbal plays'
   break;
   default:
   console.log("Error")
   break;
}
console.log(eightBall);