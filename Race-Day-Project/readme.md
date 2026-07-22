# Race Day

Race numbers are assigned randomly, and depending on a runner's age and registration status, they'll be assigned a different race time. In this project, we'll use control flow to sort runners into the correct race time slot.

## Tasks

**1.**
Race numbers are assigned randomly. We've provided the necessary code at the top of the file.

Check off this task after reading that line.

You can read the hint if you want to learn how it works!

**2.**
Create a variable that indicates whether a runner registered early or not.

Set it equal to a Boolean value. You'll change this later as you test different runner conditions.

**3.**
Create a variable for the runner's age and set it equal to a number.

You'll change this later as you test different runner conditions.

**4.**
Create a control flow statement that checks whether the runner is an adult AND registered early.

Add 1000 to their `raceNumber` if this is true.

**5.**
Create a separate control flow statement below the first (starting with `if` again). This statement will check age and registration time to determine race time.

For runners over 18 who registered early, log a statement to the console telling them that they will race at 9:30 am. Include their `raceNumber`.

**6.**
"Late adults run at 11:00 am"

Since we already checked for early adults we can write a statement like this: `else if` runner is over 18 AND did not register early they will race at 11:00am

Write the corresponding `else if` statement.

Within that, log a string to the console telling them that they will race at 11:00 am. Include their `raceNumber`.

**7.**
"Youth registrants run at 12:30 pm (regardless of registration)"

For people who are under 18, log a statement to the console telling them that they will race at 12:30 pm. Include their `raceNumber`.

**8.**
Enter different combinations of values for the two variables you created and run your code several times. Verify that the correct statements are printing to the console!

You can check your work using the examples provided in the hint.

**9.**
Don't forget about runners exactly 18 years old!

Add an `else` statement that logs a statement to the console telling the runner to see the registration desk.

**10.**
Click here for a video walkthrough from our experts to help you check your work!

## What I Learnt

- How to use `if`, `else if`, and `else` to build a chain of mutually exclusive conditions
- Combining multiple conditions in one check using the logical AND (`&&`) operator
- Using comparison operators (`>`, `<`, `===`) to compare ages and registration status
- Structuring conditions so each runner falls into exactly one branch, avoiding redundant or repeated checks
- Using template literals to include dynamic values (like `raceNumber`) inside console log messages
- Testing code by changing variable values and re-running to confirm each condition branch works correctly