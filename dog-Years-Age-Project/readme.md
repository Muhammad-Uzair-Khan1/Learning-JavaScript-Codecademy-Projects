# Dog Years

Dogs mature at a faster rate than human beings. We often say a dog's age can be calculated in "dog years" to account for their growth compared to a human of the same age. In some ways, we could say that time moves quickly for dogs — 8 years in a human's life equates to 45 years in a dog's life.

**How old would you be if you were a dog?**

This project uses JavaScript, math operators, and variables to convert a human age into dog years.

## The Conversion Rule

* The first two years of a dog's life count as **10.5 dog years** each.
* Each year following equates to **4 dog years**.

## What This Project Covers

* Declaring and assigning variables
* Using the multiplication assignment operator (`*=`)
* Basic arithmetic operators
* String methods (`.toLowerCase()`)
* String interpolation with template literals
* `console.log()` for output

## How It Works

1. Store your age in `myAge`.
2. Store `2` in `earlyYears` (the "early" phase of a dog's life).
3. Multiply `earlyYears` by `10.5` using `*=`.
4. Subtract `2` from `myAge` and store the result in `laterYears`.
5. Multiply `laterYears` by `4` using `*=`.
6. Add `earlyYears` and `laterYears` together into `myAgeInDogYears`.
7. Store your lowercase name in `myName` using `.toLowerCase()`.
8. Log a sentence with your name, human age, and dog age using string interpolation.

## Example Output

```
My name is jamie. I am 28 years old in human years, which is 125 years old in dog years.
```

## Tasks Checklist

- [x] Create `myAge` variable
- [x] Create `earlyYears` variable
- [x] Multiply `earlyYears` by `10.5`
- [x] Create `laterYears` variable
- [x] Multiply `laterYears` by `4`
- [x] Check `earlyYears` and `laterYears` values in the console
- [x] Create `myAgeInDogYears` variable
- [x] Create `myName` variable using `.toLowerCase()`
- [x] Log the final sentence using string interpolation
- [x] Try changing `myAge` to test different results

## Running the Project

Run the JavaScript file using Node.js, or paste the code into your browser's developer console. Change the value of `myAge` and `myName` to try it out for yourself!