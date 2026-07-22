let myAge = 19;
/* This variable i created using let so it can be modified too is equal to my age in years */
let earlyYears = 2;
/* this variable called earlyyears account for the first 2 years of a dog where 1 year counts as 10.5 dog years */
 earlyYears *=10.5;
 let laterYears = (myAge - 2);
 /* Now we are accounting for the later years of the dog's life and as this value will change because after first 2 years, One dog year = 4 human years, We used let variable */
 laterYears *=4;
 /* Now conversion is complete,laterYears  and earlyyears(The first 2) have been accounted for in dogyears */
 console.log(`earlyYears=${earlyYears}`);
 console.log(`laterYears=${laterYears}`);
  var myAgeInDogYears = (earlyYears + laterYears);
 /* Now this variable myAgeInDogYears gives my age in dog years by adding the early years and later years */
 var myName;
 myName = 'Uzair Khan' .toLowerCase();
 /*Ths bulit in method tolowerCase converts all uppercase letters of the string which is my name to lowercase letters */
 console.log(`My name is ${myName}. I am ${myAge} years old in human years, which is ${myAgeInDogYears} years old in dog years.`);

