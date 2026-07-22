let raceNumber = Math.floor(Math.random() * 1000);
let earlyRegistration = true;
let runnerAge = 19;
if  (runnerAge > 18 && earlyRegistration === true)
{
  raceNumber += 1000
  console.log(raceNumber);
}
if (runnerAge > 18 && earlyRegistration === true)
{
  console.log(`Number ${raceNumber} will race at 9:30 AM.`)}
  else if (runnerAge > 18 && earlyRegistration === false)
{
  console.log(`Number ${raceNumber} will race at 11 AM.`)
}
if (runnerAge < 18)
{
  console.log(`Number ${raceNumber} will race at 12:30 PM.`)
}
if (runnerAge === 18)
{
  console.log("Check with Registration Desk")
}