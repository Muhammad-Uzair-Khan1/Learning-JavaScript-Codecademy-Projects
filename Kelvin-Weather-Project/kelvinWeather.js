const Kelvin = 293;
/*  The above line of code declares today's temperature 
in Kelvin Scale.*/ 
let Celsius = (Kelvin - 273);
/* The above line of code converts the temperature from Kelvin scale to 
Celsius Scale and it also declares the temprature in Celsius Scale. */
let Fahrenheit =(Celsius * (9/5)) + 32;
/* The above line of code converts temperature from Celsius Scale to 
Fahrenheit Scale and it also declares the temperature in Fahrenheit 
Scale.*/
Fahrenheit = Math.floor(Fahrenheit);
/* After conversion from celsius scale to fahrenheit scale, The 
temperature in fahrenheit scale usually has decimal value, To enusre the
  fahrenheit temperature remains an integar, We use the floor method in
   math object to round the Fahrenhiet Temprature */
console.log(`The temperature is ${Fahrenheit} degrees Fahrenheit.`);
git config --global user.name "Uzair Khan"
git congfig --global user.email "Muhammaduzairkhan486@gmail.com"

 
