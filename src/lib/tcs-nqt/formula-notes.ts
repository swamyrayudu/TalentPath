import type { FormulaNote } from './types';

/** Teacher-style explanation of every formula and rule, by formula key (see formulaKey). */
export const FORMULA_NOTES: Record<string, FormulaNote> = {
  'number-system/primes/prime': {
    meaning: 'A prime number can be divided only by 1 and by itself. Think of 7 sweets: you can put them in 1 row of 7 or 7 rows of 1, and no other neat rectangle is possible.',
    why: 'The number 1 has only one factor, so it does not have the two factors a prime needs. Every even number above 2 can be divided by 2, so 2 is the only even prime.',
    use: 'Use it when a question says “prime”, or when a product must be split into primes.',
    example: {
      question: 'Is 51 a prime number?',
      steps: [
        '5 + 1 = 6, so 51 can be divided by 3.',
        '51 = 3 × 17.',
        'It has more than two factors, so 51 is not prime.',
      ],
    },
    mistake: 'Do not count 1 as a prime. And do not forget 2: if primes add up to an even or odd total that looks impossible, 2 is usually one of them.',
  },
  'number-system/primes/prime-test-for-n': {
    meaning: 'To check a number, try dividing it by 2, 3, 5, 7 and so on. You can stop once the prime is bigger than the square root of the number.',
    why: 'Factors come in pairs. If n = a × b, both cannot be bigger than √n, because their product would then be more than n. So if n has a factor, the smaller one shows up before √n.',
    use: 'Use it when you are asked “is this prime?” or “up to which number must you check?”',
    example: {
      question: 'Is 127 prime?',
      steps: [
        '√127 is a little over 11, so check 2, 3, 5, 7 and 11.',
        'It is odd, its digits add up to 10, and it does not end in 0 or 5.',
        '7 × 18 = 126 and 11 × 11 = 121, so neither 7 nor 11 divides it.',
        '127 is prime.',
      ],
    },
    mistake: 'Numbers like 91 and 119 look prime. Always try 7 and 13 as well.',
  },
  'number-system/primes/co-prime': {
    meaning: 'Two numbers are co-prime when the only number that divides both is 1. They do not have to be prime themselves.',
    why: '8 = 2 × 2 × 2 and 15 = 3 × 5. They share no prime, so nothing except 1 can divide both.',
    use: 'Use it when splitting a divisor: to test 72, you need 8 and 9, which are co-prime. It is also used in HCF and LCM pair questions.',
    example: {
      question: 'Are 14 and 25 co-prime?',
      steps: [
        '14 = 2 × 7.',
        '25 = 5 × 5.',
        'They share no prime, so they are co-prime.',
      ],
    },
    mistake: '9 and 15 are not co-prime, because 3 divides both.',
  },
  'number-system/primes/primes-below-100': {
    meaning: 'There are 25 primes from 1 to 100. A useful split is 15 up to 50 and 10 from 51 to 100.',
    why: 'There is no formula for this. It comes from listing them, so learning the count saves you a full minute in the test.',
    use: 'Use it when a question asks how many primes, or how many boxes or tickets with prime numbers, lie in a range.',
    example: {
      question: 'How many primes are there between 50 and 100?',
      steps: [
        'Up to 100 there are 25 primes, and up to 50 there are 15.',
        '25 − 15 = 10.',
      ],
    },
    mistake: 'Check whether the range includes its end numbers before you subtract.',
  },
  'number-system/primes/square-of-a-prime': {
    meaning: 'A number with exactly three factors is always the square of a prime, such as 4, 9, 25 or 49.',
    why: 'Factors come in pairs, so most numbers have an even count. Only a square has one factor paired with itself. If its root is prime, the list is just 1, p and p².',
    use: 'Use it when you see “exactly three factors”.',
    example: {
      question: 'Which number between 100 and 130 has exactly three factors?',
      steps: [
        'Look for the square of a prime.',
        '11 × 11 = 121, and 11 is prime.',
        'Its factors are 1, 11 and 121.',
      ],
    },
    mistake: '16 and 36 are squares too, but 4 and 6 are not prime, so they have more than three factors.',
  },
  'number-system/divisibility/divisible-by-2-4-or-8': {
    meaning: 'For 2 look at the last digit, for 4 the last two digits, and for 8 the last three. The digits before them do not matter.',
    why: '100 is divisible by 4 and 1,000 is divisible by 8. So everything before the last two or three digits is already divisible, and only the tail decides.',
    use: 'Use it when options are long numbers, or when a last digit is missing.',
    example: {
      question: 'Is 73,528 divisible by 8?',
      steps: [
        'Look only at 528.',
        '528 ÷ 8 = 66.',
        'It divides exactly, so 73,528 is divisible by 8.',
      ],
    },
    mistake: 'For 8, two digits are not enough. 124 ends in 24, but 124 is not divisible by 8.',
  },
  'number-system/divisibility/divisible-by-3-or-9': {
    meaning: 'Add all the digits. If the sum is divisible by 3, so is the number. If the sum is divisible by 9, so is the number.',
    why: '10, 100 and 1,000 are each one more than a multiple of 9. So every digit leaves itself as a remainder, and the remainders add up to the digit sum.',
    use: 'Use it to find a missing digit, or to find the least number to add or subtract.',
    example: {
      question: 'What is the smallest digit d that makes 52d7 divisible by 9?',
      steps: [
        '5 + 2 + 7 = 14.',
        'The next multiple of 9 is 18.',
        '18 − 14 = 4, so d = 4.',
      ],
    },
    mistake: 'This trick works for 3 and 9 only. Do not use the digit sum for 6 or 7.',
  },
  'number-system/divisibility/divisible-by-11': {
    meaning: 'Add every second digit, then add the other digits, and subtract. If you get 0, 11 or 22, the number is divisible by 11.',
    why: '10 is one less than 11, and 100 is one more than 99. So the places take turns giving −1 and +1, which is why the signs alternate.',
    use: 'Use it when a question gives 11, 22, 33 or 88, or a number with missing digits.',
    example: {
      question: 'Is 9,182 divisible by 11?',
      steps: [
        '9 + 8 = 17.',
        '1 + 2 = 3.',
        '17 − 3 = 14, which is not a multiple of 11. So it is not divisible.',
      ],
    },
    mistake: 'A result of 11 also counts, not only 0.',
  },
  'number-system/divisibility/divisible-by-6-12-or-72': {
    meaning: 'To test a big divisor, break it into two co-prime parts and test each part.',
    why: 'If 8 and 9 both divide a number and share no common factor, then 8 × 9 = 72 must divide it too.',
    use: 'Use it for 6, 12, 15, 18, 24, 36, 72 and 88, above all with missing digits.',
    example: {
      question: 'Is 4,356 divisible by 36?',
      steps: [
        '36 = 4 × 9.',
        'Last two digits: 56 ÷ 4 = 14, so 4 divides it.',
        'Digit sum: 4 + 3 + 5 + 6 = 18, so 9 divides it.',
        'Both work, so 36 divides it.',
      ],
    },
    mistake: 'Do not split 12 as 2 × 6. They share a 2, so passing both tests proves nothing.',
  },
  'number-system/divisibility/largest-multiple-below-n': {
    meaning: 'Divide the number, find the remainder, and take the remainder away. What is left is the largest multiple.',
    why: 'The remainder is exactly the part that did not fit. Remove it and everything fits.',
    use: 'Use it for “largest four-digit number divisible by …” or “how many are left over”.',
    example: {
      question: 'What is the largest three-digit number divisible by 23?',
      steps: [
        '23 × 43 = 989.',
        '999 − 989 = 10, so the remainder is 10.',
        '999 − 10 = 989.',
      ],
    },
    mistake: 'For the smallest number to add, use divisor − remainder instead.',
  },
  'number-system/divisibility/divisible-by-several-numbers': {
    meaning: 'If a number must be divisible by 4 and 6 together, it must be divisible by 12, their LCM.',
    why: 'The LCM is the first number that both can divide. All the other common multiples are just copies of it: 12, 24, 36 and so on.',
    use: 'Use it when you see “divisible by both”, “exactly by 5, 7 and 9” or “can be packed in 12s and in 15s”.',
    example: {
      question: 'How many numbers from 1 to 100 are divisible by both 6 and 8?',
      steps: [
        'The LCM of 6 and 8 is 24.',
        '24 × 4 = 96, and the next multiple is over 100.',
        'So there are 4 numbers.',
      ],
    },
    mistake: 'Do not multiply 6 × 8 = 48. That misses 24 and 72.',
  },
  'number-system/unit-digits/cycle-of-4': {
    meaning: 'When you keep multiplying 2, 3, 7 or 8 by itself, the last digit goes round in a circle of four and then starts again.',
    why: 'Only the last digit of a number decides the last digit of the product. 2, 4, 8, 16, 32: at 32 the last digit is 2 again, so the same four digits must repeat.',
    use: 'Use it for the unit digit of any large power whose base ends in 2, 3, 7 or 8.',
    example: {
      question: 'What is the unit digit of 3⁴²?',
      steps: [
        'The cycle of 3 is 3, 9, 7, 1.',
        '4 × 10 = 40 and 42 − 40 = 2, so the remainder is 2.',
        'The 2nd value is 9.',
      ],
    },
    mistake: 'If the base is 47, use the cycle of 7. Only its last digit matters.',
  },
  'number-system/unit-digits/cycle-of-2': {
    meaning: 'Powers of 4 end in 4 when the power is odd and in 6 when it is even. Powers of 9 end in 9 when odd and in 1 when even.',
    why: '4 × 4 = 16 ends in 6, and 6 × 4 = 24 ends in 4 again. So the last digit just swings between two values.',
    use: 'Use it when the base ends in 4 or 9. You only need to check whether the power is odd or even.',
    example: {
      question: 'What is the unit digit of 9³⁵ + 4²⁰?',
      steps: [
        '35 is odd, so the first ends in 9.',
        '20 is even, so the second ends in 6.',
        '9 + 6 = 15, so the unit digit is 5.',
      ],
    },
    mistake: 'Add the unit digits first, then take the last digit of that sum.',
  },
  'number-system/unit-digits/never-change': {
    meaning: 'A number ending in 0, 1, 5 or 6 always gives the same last digit, whatever the power.',
    why: '5 × 5 = 25 and 6 × 6 = 36: the last digit comes straight back. The same is true for 0 and 1.',
    use: 'Use it to skip the work at once when the base ends in one of these digits.',
    example: {
      question: 'What is the unit digit of 126⁵⁰ × 35?',
      steps: [
        '126⁵⁰ ends in 6.',
        '6 × 5 = 30.',
        'The unit digit is 0.',
      ],
    },
    mistake: 'An odd number × 5 ends in 5, but an even number × 5 ends in 0.',
  },
  'number-system/unit-digits/place-in-the-cycle': {
    meaning: 'Divide the power by 4. The remainder tells you which place in the cycle to read. If nothing is left over, read the 4th place.',
    why: 'The pattern repeats every 4 steps, so full rounds of 4 change nothing. Only the leftover steps matter.',
    use: 'Use it in every unit digit question with a large power, even when the power itself is a power.',
    example: {
      question: 'What is the unit digit of 8⁶⁴?',
      steps: [
        'The cycle of 8 is 8, 4, 2, 6.',
        '64 ÷ 4 = 16 with nothing left over.',
        'So read the 4th value, which is 6.',
      ],
    },
    mistake: 'Remainder 0 means the 4th value, not the 1st.',
  },
  'number-system/unit-digits/factorials': {
    meaning: 'From 5! onwards, every factorial ends in 0.',
    why: '5! contains both 2 and 5, and 2 × 5 = 10. Every later factorial includes 5!, so the zero stays.',
    use: 'Use it when factorials are added up. Only 1!, 2!, 3! and 4! can change the last digit.',
    example: {
      question: 'What is the unit digit of 3! + 4! + 7! + 9! ?',
      steps: [
        '3! = 6 and 4! = 24.',
        '7! and 9! both end in 0.',
        '6 + 24 = 30, so the unit digit is 0.',
      ],
    },
    mistake: 'If the factorials are multiplied instead of added, one zero makes the whole product end in 0.',
  },
  'number-system/remainders/remainder-of-a-product': {
    meaning: 'You do not need the full product. Swap each number for its remainder, multiply those small numbers, and divide once more.',
    why: 'Every number is “some full groups + a remainder”. The full groups always divide exactly, so only the remainders can leave anything behind.',
    use: 'Use it when large numbers are multiplied and you need only the remainder.',
    example: {
      question: 'What is the remainder when 38 × 45 is divided by 7?',
      steps: [
        '38 leaves 3 and 45 leaves 3.',
        '3 × 3 = 9.',
        '9 − 7 = 2, so the remainder is 2.',
      ],
    },
    mistake: 'If your product is still bigger than the divisor, divide again. The final remainder must be smaller than the divisor.',
  },
  'number-system/remainders/one-more-than-n': {
    meaning: 'If the base is just one more than the divisor, every power of it leaves remainder 1.',
    why: 'The base itself leaves 1. And 1 × 1 × 1 … is always 1, however many times you multiply.',
    use: 'Look for it whenever the base is close to the divisor, such as 8 with 7, or 25 with 24.',
    example: {
      question: 'What is the remainder when 16²⁰ is divided by 5?',
      steps: [
        '16 leaves 1 when divided by 5.',
        '1 to any power is 1.',
        'The remainder is 1.',
      ],
    },
    mistake: 'You can often create this: 2³ = 8 is one more than 7, so change powers of 2 into powers of 8.',
  },
  'number-system/remainders/one-less-than-n': {
    meaning: 'If the base is one less than the divisor, think of its remainder as −1. An even power gives +1, and an odd power gives −1, which means n − 1.',
    why: 'Being one short of a full group is the same as −1. Minus times minus is plus, so pairs cancel out.',
    use: 'Use it for questions like 7 to a power divided by 8, or 24 to a power divided by 25.',
    example: {
      question: 'What is the remainder when 12³³ is divided by 13?',
      steps: [
        '12 is one less than 13, so treat it as −1.',
        '33 is odd, so the result is −1.',
        '13 − 1 = 12, so the remainder is 12.',
      ],
    },
    mistake: 'A remainder is never negative. Turn −1 into n − 1 at the end.',
  },
  'number-system/remainders/fermat': {
    meaning: 'If p is a prime that does not divide a, then a to the power p − 1 leaves remainder 1.',
    why: 'The remainders of a, a², a³ … must repeat, because only a few remainders exist. For a prime p, the pattern always fits into p − 1 steps and ends on 1.',
    use: 'Use it when the divisor is a prime like 7, 11, 13 or 17 and the power is large.',
    example: {
      question: 'What is the remainder when 2³² is divided by 11?',
      steps: [
        '2¹⁰ leaves 1 when divided by 11.',
        '32 = 10 × 3 + 2, so only 2² is left.',
        '2² = 4, so the remainder is 4.',
      ],
    },
    mistake: 'It works only for a prime divisor. Do not use it with 9 or 15.',
  },
  'number-system/remainders/division-rule': {
    meaning: 'Every division can be written as divisor × quotient + remainder. Given any three of the four numbers, you can find the last one.',
    why: 'Dividing means making equal groups. Groups × size gives what was used, and the remainder is what was left.',
    use: 'Use it when a question gives only a remainder and asks about the number, or divides the same number by something else.',
    example: {
      question: 'A number divided by 15 gives quotient 6 and remainder 11. What is the number?',
      steps: [
        '15 × 6 = 90.',
        '90 + 11 = 101.',
      ],
    },
    mistake: 'If the new divisor divides the old one, you need only the old remainder. If it does not, this shortcut fails.',
  },
  'number-system/remainders/factorial-sums': {
    meaning: 'When factorials are added and divided, find the first factorial the divisor goes into. From there on, everything leaves 0.',
    why: 'Each factorial contains all the earlier ones. If 5! is divisible by 15, then 6! = 6 × 5! is too.',
    use: 'Use it for sums like 1! + 2! + 3! + … + 100!.',
    example: {
      question: 'What is the remainder when 1! + 2! + 3! + … + 20! is divided by 8?',
      steps: [
        '4! = 24 is divisible by 8, so all later terms leave 0.',
        '1 + 2 + 6 = 9.',
        '9 − 8 = 1, so the remainder is 1.',
      ],
    },
    mistake: 'Do not stop too early: 3! = 6 is not divisible by 8, so it must be added.',
  },
  'number-system/factors/number-of-factors': {
    meaning: 'Break the number into primes, add 1 to each power, and multiply the results.',
    why: 'A factor is made by choosing how many of each prime to take. With 2³ you can take none, one, two or three 2s, which is 4 choices. That is why you add 1.',
    use: 'Use it for “how many factors”, “in how many ways can it be arranged in rows” or “smallest number with 12 factors”.',
    example: {
      question: 'How many factors does 200 have?',
      steps: [
        '200 = 2³ × 5².',
        '(3 + 1) × (2 + 1) = 12.',
      ],
    },
    mistake: 'Break the number down fully into primes first. 200 = 8 × 25 will not work, because 8 and 25 are not primes.',
  },
  'number-system/factors/odd-factors': {
    meaning: 'To count the odd factors, throw away the power of 2 and count the factors of what remains.',
    why: 'Even one 2 makes a factor even. So for an odd factor, you have only one choice for 2: take none.',
    use: 'Use it for “odd factors”. For even factors, take all factors − odd factors.',
    example: {
      question: 'How many odd factors does 240 have?',
      steps: [
        '240 = 2⁴ × 3 × 5.',
        'Leave out the 2s: (1 + 1) × (1 + 1) = 4.',
      ],
    },
    mistake: '1 is also an odd factor, and this method already counts it.',
  },
  'number-system/factors/sum-of-factors': {
    meaning: 'For each prime, add up 1, the prime, its square and so on up to its power. Then multiply these sums.',
    why: 'When you multiply the brackets out, every factor appears exactly once. So the product is the sum of all the factors.',
    use: 'Use it when the question asks for the sum of the factors, not how many there are.',
    example: {
      question: 'What is the sum of all the factors of 12?',
      steps: [
        '12 = 2² × 3.',
        '(1 + 2 + 4) × (1 + 3) = 28.',
      ],
    },
    mistake: 'The sum includes 1 and the number itself. Subtract the number if the question says “other than itself”.',
  },
  'number-system/factors/perfect-squares': {
    meaning: 'In a perfect square, every prime has an even power. That also makes the number of factors odd.',
    why: 'A square is a number times itself, so each prime appears twice as often. Factors come in pairs, except the root, which pairs with itself, so the count is odd.',
    use: 'Use it for “least number to multiply to make a perfect square”, and for locker or bulb puzzles.',
    example: {
      question: 'What is the smallest number to multiply 48 by to make a perfect square?',
      steps: [
        '48 = 2⁴ × 3.',
        'The 3 has an odd power, so one more 3 is needed.',
        '48 × 3 = 144 = 12².',
      ],
    },
    mistake: 'For a perfect cube, the powers must be multiples of 3, not even.',
  },
  'number-system/factorial-zeros/trailing-zeros-in-n': {
    meaning: 'Divide n by 5, then by 25, then by 125, dropping the decimals each time. Add the results. That is the number of zeros at the end of n!.',
    why: 'Each zero needs a 10, which is 2 × 5. There are plenty of 2s, so count the 5s. Every 5th number gives one 5, and every 25th number gives one more.',
    use: 'Use it for “how many zeros at the end” or “for which n does n! end in 6 zeros”.',
    example: {
      question: 'How many zeros are at the end of 80! ?',
      steps: [
        '80 ÷ 5 = 16.',
        '80 ÷ 25 gives 3 after dropping the decimals.',
        '16 + 3 = 19.',
      ],
    },
    mistake: 'Do not stop after dividing by 5. At 25, 50, 75 and so on, there is an extra 5.',
  },
  'number-system/factorial-zeros/power-of-a-prime-p-in-n': {
    meaning: 'The same idea works for any prime. Divide n by p, by p², by p³, and add the whole parts.',
    why: 'Every p-th number gives one p. Every p²-th number gives a second one, and so on. Adding counts them all.',
    use: 'Use it for “highest power of 3 in 50!”. For a number like 12 = 2² × 3, count each prime and see which runs out first.',
    example: {
      question: 'What is the highest power of 2 that divides 20! ?',
      steps: [
        '20 ÷ 2 = 10, 20 ÷ 4 = 5.',
        '20 ÷ 8 gives 2 and 20 ÷ 16 gives 1.',
        '10 + 5 + 2 + 1 = 18.',
      ],
    },
    mistake: 'The formula is for primes. For 6 or 12, break the number into primes first.',
  },
  'number-system/factorial-zeros/why-5': {
    meaning: 'We count 5s, not 2s, because the 5s run out first.',
    why: 'Among 1 to 10 there are five even numbers but only two multiples of 5. So after pairing 2 × 5, some 2s are always left over.',
    use: 'Remember this when you forget the zero formula: you can rebuild it from here.',
    example: {
      question: 'How many zeros does 10! end in?',
      steps: [
        'The multiples of 5 are 5 and 10, so there are two 5s.',
        'There are more than two 2s.',
        'So 10! ends in 2 zeros.',
      ],
    },
    mistake: 'If a product contains only multiples of 5, the 2s may run out first. Then count the 2s instead.',
  },
  'number-system/number-bases/to-decimal': {
    meaning: 'Each place in a base is worth a power of that base. Multiply each digit by its place value and add.',
    why: 'In our own system, 345 means 3 hundreds, 4 tens and 5 ones. In base 7 the places are worth 49, 7 and 1 instead of 100, 10 and 1.',
    use: 'Use it to turn any base into decimal, or to find the base when the decimal value is given.',
    example: {
      question: 'What is (213) in base 5 as a decimal number?',
      steps: [
        'The places are worth 25, 5 and 1.',
        '2 × 25 + 1 × 5 + 3 = 58.',
      ],
    },
    mistake: 'The last digit is multiplied by 1, not by the base.',
  },
  'number-system/number-bases/from-decimal': {
    meaning: 'Keep dividing by the new base and write down each remainder. Then read the remainders from bottom to top.',
    why: 'The first remainder is the number of ones left over. The next is the number of “base” groups left over, and so on up.',
    use: 'Use it to write a decimal number in binary, base 8 or any other base.',
    example: {
      question: 'What is 29 in base 3?',
      steps: [
        '29 ÷ 3 gives 9 with remainder 2.',
        '9 ÷ 3 gives 3 remainder 0, 3 ÷ 3 gives 1 remainder 0, and 1 is left.',
        'Reading upwards, it is 1002.',
      ],
    },
    mistake: 'Read the remainders upwards. Reading downwards is the most common mistake here.',
  },
  'number-system/number-bases/base-16': {
    meaning: 'Base 16 needs 16 different digits, so after 9 it uses letters: A is 10, B is 11, up to F, which is 15.',
    why: 'One place can hold only one symbol. “10” would take two places, so a letter stands in for it.',
    use: 'Use it whenever you see letters inside a number, or the words base 16 or hexadecimal.',
    example: {
      question: 'What is (B4) in base 16 as a decimal number?',
      steps: [
        'B stands for 11.',
        '11 × 16 + 4 = 180.',
      ],
    },
    mistake: 'A is 10, not 1. Count on from 9.',
  },
  'number-system/number-bases/digits-allowed': {
    meaning: 'A base never uses its own number as a digit. Base 2 has only 0 and 1, and base 8 stops at 7.',
    why: 'When you reach the base, you have a full group, so you write 10 and move to the next place.',
    use: 'Use it to reject wrong options quickly, or to find the smallest possible base.',
    example: {
      question: 'What is the smallest base in which 3,426 can be a number?',
      steps: [
        'The largest digit is 6.',
        'The base must be more than 6.',
        'The smallest base is 7.',
      ],
    },
    mistake: 'Check your answer for an unknown base: it must be bigger than every digit in the question.',
  },
  'number-system/digit-puzzles/write-it-as': {
    meaning: 'A two-digit number with digits a and b is worth 10a + b, not a + b.',
    why: 'The first digit stands in the tens place. In 47, the 4 is really 40, so 47 = 10 × 4 + 7.',
    use: 'Start with this in every question about digits, reversing or “sum of digits”.',
    example: {
      question: 'A two-digit number is 6 times the sum of its digits. Which number is it?',
      steps: [
        '10a + b = 6a + 6b gives 4a = 5b.',
        'So a = 5 and b = 4.',
        'The number is 54, and 6 × 9 = 54.',
      ],
    },
    mistake: 'The reversed number is 10b + a. Do not write ba.',
  },
  'number-system/digit-puzzles/number-minus-reverse': {
    meaning: 'When you reverse a two-digit number, the change is always 9 times the difference between its digits.',
    why: '(10a + b) − (10b + a) leaves 9a − 9b, which is 9 × (a − b).',
    use: 'Use it when a number and its reverse are compared, or when a price is typed with its digits swapped.',
    example: {
      question: 'A number falls by 27 when its digits are reversed. By how much do the digits differ?',
      steps: [
        '9 × difference = 27.',
        '27 ÷ 9 = 3.',
      ],
    },
    mistake: 'If the “error” is not a multiple of 9, the digits were not simply swapped.',
  },
  'number-system/digit-puzzles/number-plus-reverse': {
    meaning: 'A two-digit number plus its reverse is always 11 times the sum of its digits.',
    why: '(10a + b) + (10b + a) makes 11a + 11b, which is 11 × (a + b).',
    use: 'Use it when a number and its reverse are added, for example two ages with swapped digits.',
    example: {
      question: 'A number and its reverse add up to 132. What is the sum of the digits?',
      steps: [
        '132 ÷ 11 = 12.',
      ],
    },
    mistake: 'This gives only the sum of the digits. You need one more fact to find the number.',
  },
  'hcf-lcm/finding/hcf': {
    meaning: 'The HCF is the largest number that divides all the given numbers. Take only the primes they share, each with its lowest power.',
    why: 'A common factor must fit inside every number. If one number has only two 2s, you cannot use three.',
    use: 'Use it when something is cut or packed into the largest equal pieces.',
    example: {
      question: 'What is the HCF of 48 and 60?',
      steps: [
        '48 = 2⁴ × 3 and 60 = 2² × 3 × 5.',
        'They share 2² and 3.',
        '4 × 3 = 12.',
      ],
    },
    mistake: 'A prime that is missing from even one number must be left out.',
  },
  'hcf-lcm/finding/lcm': {
    meaning: 'The LCM is the smallest number that all the given numbers divide. Take every prime you see, each with its highest power.',
    why: 'The LCM must contain each number completely. So for each prime, it needs as many as the greediest number has.',
    use: 'Use it when things repeat and meet again, or when a number must be divisible by all.',
    example: {
      question: 'What is the LCM of 16, 24 and 36?',
      steps: [
        '16 = 2⁴, 24 = 2³ × 3 and 36 = 2² × 3².',
        'Highest powers: 2⁴ × 3² = 144.',
      ],
    },
    mistake: 'Do not multiply the numbers together. That usually gives a common multiple that is far too big.',
  },
  'hcf-lcm/finding/quick-hcf': {
    meaning: 'The HCF of two numbers must also divide their difference. So the difference gives you a short list to try.',
    why: 'If 12 fits exactly into both numbers, it also fits exactly into the gap between them.',
    use: 'Use it to find the HCF of large, close numbers without breaking them into primes.',
    example: {
      question: 'What is the HCF of 323 and 340?',
      steps: [
        '340 − 323 = 17.',
        '17 is prime, and 17 × 19 = 323.',
        'So the HCF is 17.',
      ],
    },
    mistake: 'The difference itself is not always the HCF. Check that it divides both numbers.',
  },
  'hcf-lcm/finding/division-method': {
    meaning: 'Divide the bigger number by the smaller. Then divide the smaller by the remainder. Keep going until the remainder is 0. The last divisor is the HCF.',
    why: 'Any common factor of the two numbers also divides the remainder. So each step makes the numbers smaller but keeps the HCF the same.',
    use: 'Use it for large numbers, or when a question gives the quotients and the last divisor.',
    example: {
      question: 'What is the HCF of 252 and 105?',
      steps: [
        '252 = 105 × 2 + 42.',
        '105 = 42 × 2 + 21.',
        '42 = 21 × 2 with nothing left. The HCF is 21.',
      ],
    },
    mistake: 'The answer is the last divisor, not the last quotient.',
  },
  'hcf-lcm/finding/quick-check': {
    meaning: 'If you are given an HCF, the LCM must be divisible by it. Any other option is impossible.',
    why: 'The HCF divides each number, and each number divides the LCM. So the HCF must divide the LCM.',
    use: 'Use it to reject options in “which of these can never be the LCM”.',
    example: {
      question: 'The HCF of two numbers is 9. Can their LCM be 150?',
      steps: [
        '9 × 16 = 144, and 150 − 144 = 6.',
        '9 does not divide 150.',
        'So 150 is not possible.',
      ],
    },
    mistake: 'It works in one direction only. A multiple of the HCF is possible as the LCM, not certain.',
  },
  'hcf-lcm/product-rule/two-numbers': {
    meaning: 'For two numbers, HCF × LCM gives the same answer as multiplying the two numbers.',
    why: 'The HCF takes the lowest power of each prime, and the LCM takes the highest. Together they use both powers, which is exactly what the two numbers have.',
    use: 'Use it when three of these four are given: first number, second number, HCF, LCM.',
    example: {
      question: 'The HCF of two numbers is 6 and their LCM is 72. One number is 18. What is the other?',
      steps: [
        '6 × 72 = 432.',
        '432 ÷ 18 = 24.',
      ],
    },
    mistake: 'It works for two numbers only. For three numbers it is usually wrong.',
  },
  'hcf-lcm/product-rule/numbers-in-ratio-a-b': {
    meaning: 'If two numbers are in the ratio a : b, write them as aH and bH, where H is their HCF. Their LCM is then a × b × H.',
    why: 'Once the common part H is taken out, a and b share nothing. So the LCM needs H once, a once and b once.',
    use: 'Use it when a ratio is given with the HCF or LCM, or when you must count pairs of numbers.',
    example: {
      question: 'Two numbers are in the ratio 4 : 5 and their LCM is 140. What is their HCF?',
      steps: [
        'LCM = 4 × 5 × H = 20H.',
        '140 ÷ 20 = 7.',
        'The numbers are 28 and 35.',
      ],
    },
    mistake: 'The ratio must be in its lowest terms. When counting pairs, a and b must share no common factor.',
  },
  'hcf-lcm/same-remainder/smallest-number-leaving-r': {
    meaning: 'To leave the same remainder r with several divisors, take the LCM of the divisors and add r.',
    why: 'The LCM leaves 0 with every divisor. Adding r puts the same r extra on each one.',
    use: 'Use it for “when counted in 4s, 5s and 6s, 3 are always left”.',
    example: {
      question: 'What is the smallest number above 5 that leaves 5 when divided by 6, 8 and 9?',
      steps: [
        'The LCM of 6, 8 and 9 is 72.',
        '72 + 5 = 77.',
      ],
    },
    mistake: 'If there is a further condition, try LCM × 2 + r, LCM × 3 + r and so on.',
  },
  'hcf-lcm/same-remainder/remainder-always-k-less-than-the-divisor': {
    meaning: 'Sometimes the remainders are different, but each one is the same amount short of its divisor. Then the answer is LCM − that amount.',
    why: 'Being 2 short in every case means that adding 2 would make the number divide exactly by all. So the number is 2 less than the LCM.',
    use: 'Look for it when the remainders are different. Subtract each from its divisor and see if you get the same gap.',
    example: {
      question: 'What is the smallest number that leaves 3, 5 and 7 when divided by 5, 7 and 9?',
      steps: [
        'Each remainder is 2 less than its divisor.',
        'The LCM of 5, 7 and 9 is 315.',
        '315 − 2 = 313.',
      ],
    },
    mistake: 'Do not jump to LCM + r just because remainders are mentioned. Check the gaps first.',
  },
  'hcf-lcm/same-remainder/greatest-divisor-remainder-r': {
    meaning: 'To find the greatest divisor that leaves known remainders, subtract each remainder first. Then take the HCF.',
    why: 'Once you remove the remainder, what is left divides exactly. The greatest number that divides all of these is their HCF.',
    use: 'Use it for “greatest number that divides 245 and 1,029 leaving remainder 5”.',
    example: {
      question: 'What is the greatest number that divides 62 and 82 and leaves 2 each time?',
      steps: [
        '62 − 2 = 60 and 82 − 2 = 80.',
        'The HCF of 60 and 80 is 20.',
      ],
    },
    mistake: 'The answer must be bigger than every remainder. If not, something went wrong.',
  },
  'hcf-lcm/same-remainder/greatest-divisor-same-unknown-remainder': {
    meaning: 'If the remainder is the same but you do not know it, subtract the numbers from each other and take the HCF of the differences.',
    why: 'Both numbers carry the same leftover. Subtracting cancels it, so the difference divides exactly.',
    use: 'Use it when the question says “leaves the same remainder” but never says what it is.',
    example: {
      question: 'What is the greatest number that leaves the same remainder when it divides 35, 59 and 83?',
      steps: [
        '59 − 35 = 24 and 83 − 59 = 24.',
        'The HCF of the differences is 24.',
        '35 − 24 = 11, so the remainder is 11 each time.',
      ],
    },
    mistake: 'Take the HCF of the differences, not of the numbers.',
  },
  'hcf-lcm/word-problems/meet-again-ring-together': {
    meaning: 'When things repeat again and again, they meet at the LCM of their times.',
    why: 'A bell that rings every 6 minutes rings only at multiples of 6. Two bells ring together at a number that is a multiple of both, and the first such number is the LCM.',
    use: 'Use it for bells, lights, runners on a track, buses and turning wheels.',
    example: {
      question: 'Two buses leave a stand every 12 and 18 minutes. They leave together at 9:00 am. When do they next leave together?',
      steps: [
        'The LCM of 12 and 18 is 36.',
        '36 minutes after 9:00 am is 9:36 am.',
      ],
    },
    mistake: 'If they ask “how many times in one hour”, decide whether the first ring at the start is counted.',
  },
  'hcf-lcm/word-problems/largest-size-fewest-pieces': {
    meaning: 'When something must be cut or packed into the largest equal parts, use the HCF.',
    why: 'Each piece must fit exactly into every length, so its size divides all of them. The largest such size is the HCF.',
    use: 'Use it for tiles, ropes, cans, bags and equal rows.',
    example: {
      question: 'Ropes of 36 m and 48 m are cut into equal pieces, as long as possible. How long is each piece?',
      steps: [
        'The HCF of 36 and 48 is 12.',
        'Each piece is 12 m long.',
      ],
    },
    mistake: 'Largest piece means HCF. Smallest total means LCM. Decide this before you start.',
  },
  'hcf-lcm/word-problems/number-of-pieces': {
    meaning: 'Once you know the largest piece, divide each total by it and add. That gives the number of pieces.',
    why: 'Bigger pieces mean fewer pieces. So the HCF, the largest size, gives the smallest count.',
    use: 'Use it when the question asks “how many bags”, “how many rows” or “least number of tiles”.',
    example: {
      question: 'Lengths of 36 m and 48 m are cut into 12 m pieces. How many pieces are there?',
      steps: [
        '36 ÷ 12 = 3.',
        '48 ÷ 12 = 4.',
        '3 + 4 = 7.',
      ],
    },
    mistake: 'For floor tiles, multiply the count along the length by the count along the width. Do not add.',
  },
  'hcf-lcm/fractions/hcf-of-fractions': {
    meaning: 'For the HCF of fractions, take the HCF of the tops and the LCM of the bottoms.',
    why: 'You want a piece that fits into every fraction. A bigger bottom number makes a smaller piece, so the bottom has to be large enough for all: the LCM.',
    use: 'Use it for the largest cup or piece that measures several fractional amounts exactly.',
    example: {
      question: 'What is the HCF of 4/5 and 8/15?',
      steps: [
        'HCF of 4 and 8 is 4.',
        'LCM of 5 and 15 is 15.',
        'The HCF is 4/15.',
      ],
    },
    mistake: 'Make every fraction as simple as possible first.',
  },
  'hcf-lcm/fractions/lcm-of-fractions': {
    meaning: 'For the LCM of fractions, take the LCM of the tops and the HCF of the bottoms.',
    why: 'You want an amount that every fraction fits into. It has to be large, so its top is large and its bottom is small.',
    use: 'Use it when lap times or blinking times are given as fractions.',
    example: {
      question: 'What is the LCM of 3/4 and 9/10?',
      steps: [
        'LCM of 3 and 9 is 9.',
        'HCF of 4 and 10 is 2.',
        'The LCM is 9/2.',
      ],
    },
    mistake: 'The two rules are mirror images. To check, the LCM must be at least as big as the largest fraction.',
  },
  'hcf-lcm/fractions/simplify-first': {
    meaning: 'Before you use either rule, cancel each fraction down and turn mixed numbers into plain fractions.',
    why: '2/4 and 1/2 are the same amount, but the rules would treat them differently. Lowest terms remove that problem.',
    use: 'Do this first in every HCF or LCM question with fractions.',
    example: {
      question: 'What is the LCM of 2/4 and 3/4?',
      steps: [
        '2/4 = 1/2.',
        'LCM of 1 and 3 is 3. HCF of 2 and 4 is 2.',
        'The LCM is 3/2.',
      ],
    },
    mistake: '1 1/2 must become 3/2 before you start.',
  },
  'hcf-lcm/fractions/hcf-and-lcm-of-decimals': {
    meaning: 'Turn the decimals into whole numbers by multiplying all of them by the same 10 or 100. Solve, then divide back.',
    why: 'Multiplying everything by 10 makes the HCF and LCM 10 times bigger as well. So you simply undo it at the end.',
    use: 'Use it when lengths or times are decimals, such as 1.2, 0.8 and 2.',
    example: {
      question: 'What is the HCF of 0.24 and 0.36?',
      steps: [
        'Multiply by 100 to get 24 and 36.',
        'Their HCF is 12.',
        '12 ÷ 100 = 0.12.',
      ],
    },
    mistake: 'Move the point the same number of places in every number. For 0.5 and 0.25, use 50 and 25.',
  },
  'percentages/basics/x-percent-of-y': {
    meaning: 'Percent means “out of 100”. So x% of y is x parts out of every 100 parts of y.',
    why: '1% of a number is that number ÷ 100. Take x of those. Because multiplication works in any order, x% of y equals y% of x.',
    use: 'Use it in almost every percentage question. The flip helps with awkward numbers: 16% of 25 is the same as 25% of 16.',
    example: {
      question: 'What is 35% of 240?',
      steps: [
        '35 × 240 ÷ 100 = 84.',
      ],
    },
    mistake: '“Of the remaining” means you take the percentage of what is left, not of the original amount.',
  },
  'percentages/basics/what-percent-is-a-of-b': {
    meaning: 'Put the part on top and the whole below, then multiply by 100.',
    why: 'The fraction a ÷ b tells you how much of b you have. Multiplying by 100 only rewrites that fraction out of 100.',
    use: 'Use it for “what percent of the marks”, “what share of the votes” and similar questions.',
    example: {
      question: '18 is what percent of 72?',
      steps: [
        '18 ÷ 72 = 0.25.',
        '0.25 × 100 = 25%.',
      ],
    },
    mistake: 'The number after the word “of” goes below.',
  },
  'percentages/basics/find-the-whole': {
    meaning: 'If you know what p% is worth, find 1% first and then 100%.',
    why: 'If 30% is 84, then 1% is 84 ÷ 30. The whole is 100 of those.',
    use: 'Use it when the question gives a part and asks for the full amount: total salary, total votes or total marks.',
    example: {
      question: '45% of a number is 81. What is the number?',
      steps: [
        '81 ÷ 45 = 1.8, which is 1%.',
        '1.8 × 100 = 180.',
      ],
    },
    mistake: 'When someone spends in several steps, find the percentage that is finally left. Then use this rule once.',
  },
  'percentages/basics/fractions-to-know': {
    meaning: 'Some percentages are simple fractions in disguise. If you know them by heart, you can skip the long division.',
    why: 'A percentage is a fraction out of 100, so 100 ÷ 8 = 12.5 means that 1/8 is 12.5%.',
    use: 'Use them when you see 16.67%, 14.28%, 12.5% or 33.33% in a question.',
    example: {
      question: 'What is 12.5% of 640?',
      steps: [
        '12.5% is 1/8.',
        '640 ÷ 8 = 80.',
      ],
    },
    mistake: '0.33% is not 1/3. Look carefully at the decimal point.',
  },
  'percentages/change/percentage-change': {
    meaning: 'Find how much it changed, compare that with the old value, and write it out of 100.',
    why: 'A change means little by itself. ₹10 more on ₹20 is huge, but on ₹2,000 it is tiny. So we always measure it against where we started.',
    use: 'Use it for growth, increase, fall, “how much percent more” and “how much percent less”.',
    example: {
      question: 'A bill goes from ₹640 to ₹800. What is the percentage increase?',
      steps: [
        '800 − 640 = 160.',
        '160 ÷ 640 × 100 = 25%.',
      ],
    },
    mistake: 'Divide by the old value, never the new one. That is why “A is 25% more than B” does not mean “B is 25% less than A”.',
  },
  'percentages/change/after-an-increase-of-r-percent': {
    meaning: 'To raise a number by r%, multiply it by (100 + r)/100. For a cut, use (100 − r)/100.',
    why: 'The old value is 100%. Adding r% makes it (100 + r)% of the old value, which you get in one multiplication.',
    use: 'Use it for salaries, prices and populations that go up or down once.',
    example: {
      question: 'A salary of ₹24,000 rises by 15%. What is the new salary?',
      steps: [
        '24,000 × 1.15 = 27,600.',
      ],
    },
    mistake: 'For a 15% cut, multiply by 0.85, not by 0.15.',
  },
  'percentages/change/value-before-the-change': {
    meaning: 'If you know the value after a rise, divide by (100 + r)/100 to go back.',
    why: 'The new value was made by multiplying. Division is the way to undo multiplication.',
    use: 'Use it when the question gives today’s value and asks for the value before the change.',
    example: {
      question: 'After a 25% rise a phone costs ₹15,000. What did it cost before?',
      steps: [
        '15,000 ÷ 1.25 = 12,000.',
      ],
    },
    mistake: 'Do not take 25% off the new price. 25% of 15,000 is 3,750, which gives the wrong answer.',
  },
  'percentages/change/percentage-error': {
    meaning: 'Compare the size of the mistake with the correct value.',
    why: 'The correct value is the honest starting point, so it plays the part of the “old value”.',
    use: 'Use it when a number is copied, typed or measured wrongly.',
    example: {
      question: 'A 50 cm rod is measured as 48 cm. What is the percentage error?',
      steps: [
        '50 − 48 = 2.',
        '2 ÷ 50 × 100 = 4%.',
      ],
    },
    mistake: 'Divide by the correct value, not by the wrong one.',
  },
  'percentages/change/percent-and-percentage-points': {
    meaning: 'When a rate itself changes, there are two ways to say it. The simple gap is in “points”. The change compared with the old rate is in “percent”.',
    why: 'On ₹100, interest of ₹8 becomes ₹10. You earn ₹2 more, which is a quarter of the ₹8 you had before.',
    use: 'Use it when interest rates, tax rates or pass percentages go up or down.',
    example: {
      question: 'A tax rate rises from 5% to 6%. By what percent does the tax rise?',
      steps: [
        'The gap is 1 point.',
        '1 ÷ 5 × 100 = 20%.',
      ],
    },
    mistake: 'Read the question: “by what percent” does not mean “by how many points”.',
  },
  'percentages/successive/a-percent-then-b-percent': {
    meaning: 'For two changes one after another, add them, then add their product ÷ 100. Use minus signs for decreases.',
    why: 'The second change also acts on the extra amount from the first. That extra bit is the ab/100.',
    use: 'Use it for two rises, a rise and a fall, or an area when both sides change.',
    example: {
      question: 'A price rises by 20% and then by 5%. What is the total rise?',
      steps: [
        '20 + 5 + 20 × 5 ÷ 100 = 26%.',
      ],
    },
    mistake: 'Do not simply add 20 and 5. And mind the signs: two decreases give a plus in the last part.',
  },
  'percentages/successive/three-changes': {
    meaning: 'With three changes, join the first two into one, then join that with the third.',
    why: 'After the first two changes you have just one combined change, so the same rule works again.',
    use: 'Use it for three yearly rises, or for the volume of a box when three sides change.',
    example: {
      question: 'A price rises by 10%, 20% and 25%. What is the total rise?',
      steps: [
        '10 + 20 + 10 × 20 ÷ 100 = 32%.',
        '32 + 25 + 32 × 25 ÷ 100 = 65%.',
      ],
    },
    mistake: 'The order does not matter, so join the easiest pair first.',
  },
  'percentages/successive/plus-x-percent-then-minus-x-percent': {
    meaning: 'If something goes up by x% and then down by the same x%, you always end lower than you started.',
    why: 'The fall acts on a bigger number than the rise did, so it takes away more than was added.',
    use: 'Use it for a shop that raises a price and then gives the same percentage off.',
    example: {
      question: 'A price rises by 40% and then falls by 40%. What is the net change?',
      steps: [
        '40 × 40 ÷ 100 = 16.',
        'It is a fall of 16%.',
      ],
    },
    mistake: 'The answer is never 0, and it is a fall whichever change comes first.',
  },
  'percentages/successive/multiply-the-factors': {
    meaning: 'Turn every percentage into a multiplier and multiply them all. The answer compared with 1 tells you the total change.',
    why: 'Each change means “take this fraction of what you have now”. Doing them in turn is just multiplying.',
    use: 'Use it when there are three or more changes, or when you must go backwards from the final amount.',
    example: {
      question: 'A value rises by 25%, falls by 20% and rises by 10%. What is the total change?',
      steps: [
        '1.25 × 0.8 × 1.1 = 1.1.',
        '1.1 is 10% more than 1.',
      ],
    },
    mistake: 'To go backwards, divide the final amount by the product of the factors.',
  },
  'percentages/price-consumption/price-up-r-percent-same-spending': {
    meaning: 'If a price rises by r% and you want to spend the same money, you must buy r/(100 + r) less.',
    why: 'Take a price of 100 that becomes 125. Your 100 now buys only 100/125 of what it did, so 25/125 is lost.',
    use: 'Use it when a price goes up and the spending must stay the same.',
    example: {
      question: 'Sugar becomes 60% costlier. By what percent must a family cut its use to spend the same?',
      steps: [
        '60 ÷ 160 × 100 = 37.5%.',
      ],
    },
    mistake: 'The cut is always smaller than the rise. If your answer is equal to r, you divided by the wrong number.',
  },
  'percentages/price-consumption/price-down-r-percent-same-spending': {
    meaning: 'If the price falls by r%, the same money buys r/(100 − r) more.',
    why: 'When a price of 100 becomes 80, you save 20. That 20 buys more at the new, lower price of 80, so divide by 80.',
    use: 'Use it when a price goes down and the question asks how much more can be bought.',
    example: {
      question: 'The price of tea falls by 37.5%. How much more tea can you buy for the same money?',
      steps: [
        '37.5 ÷ 62.5 × 100 = 60%.',
      ],
    },
    mistake: 'The extra quantity is always a bigger percentage than the price cut.',
  },
  'percentages/price-consumption/expenditure': {
    meaning: 'Spending is price × quantity. If both change, treat them as two changes one after another.',
    why: 'Multiplying the new price factor by the new quantity factor gives the new spending directly.',
    use: 'Use it when both price and quantity change, or for ticket price and visitors, or hours and pay.',
    example: {
      question: 'A price rises by 10% and use falls by 20%. How does spending change?',
      steps: [
        '1.1 × 0.8 = 0.88.',
        'Spending falls by 12%.',
      ],
    },
    mistake: 'If the spending is fixed, divide the factors instead of multiplying.',
  },
  'percentages/price-consumption/same-money-different-quantity': {
    meaning: 'When a price drops, the money you save is what buys the extra quantity. So first find the saving, then divide by the extra quantity to get the new price.',
    why: 'You still spend the full amount. The part you no longer need for the old quantity pays for the extra.',
    use: 'Use it for “after a 10% cut, ₹900 buys 5 kg more”.',
    example: {
      question: 'After a 25% cut, ₹480 buys 4 kg more of nuts. What is the new price per kg?',
      steps: [
        'The saving is 25% of 480, and 480 × 0.25 = 120.',
        '120 ÷ 4 = 30, so the new price is ₹30.',
      ],
    },
    mistake: 'This gives the new price. For the original price, divide by (100 − r)/100 as well.',
  },
  'percentages/growth/growth-for-n-years': {
    meaning: 'Growth at the same rate each year means multiplying by the same factor each year.',
    why: 'In the second year, the new people or money also grow. So the increase gets bigger each year, just like compound interest.',
    use: 'Use it for populations, users or prices that grow at a fixed yearly rate.',
    example: {
      question: 'A town of 8,000 grows by 10% a year. What is its population after 2 years?',
      steps: [
        '8,000 × 1.1 × 1.1 = 9,680.',
      ],
    },
    mistake: 'Do not take 10% twice from the first number. That gives 9,600, which is too small.',
  },
  'percentages/growth/depreciation': {
    meaning: 'When something loses value at a fixed rate, multiply by (1 − r/100) each year.',
    why: 'Each year it keeps (100 − r)% of what it was worth at the start of that year.',
    use: 'Use it for machines, cars and phones that lose value.',
    example: {
      question: 'A machine worth ₹50,000 loses 20% of its value each year. What is it worth after 2 years?',
      steps: [
        '50,000 × 0.8 × 0.8 = 32,000.',
      ],
    },
    mistake: 'If it loses a fixed amount of rupees each year, simply subtract. Do not use this formula.',
  },
  'percentages/growth/value-n-years-ago': {
    meaning: 'To find the value some years ago, divide by the growth factor once for every year.',
    why: 'Growth multiplied it going forward, so going back you divide.',
    use: 'Use it for “how many lived there 2 years ago” or “what did it cost when it was new”.',
    example: {
      question: 'A town has 14,520 people and has grown by 10% a year. How many lived there 2 years ago?',
      steps: [
        '14,520 ÷ 1.21 = 12,000.',
      ],
    },
    mistake: 'Taking 10% off twice gives a different, wrong answer.',
  },
  'percentages/exams-elections/maximum-marks': {
    meaning: 'Marks scored + marks short gives the pass mark. The pass mark is the given percentage of the full marks.',
    why: 'If a student fails by 20 marks, then 20 more marks would have made them just pass. So adding gives the pass line.',
    use: 'Use it when a student “fails by” or “passes by” some marks.',
    example: {
      question: 'The pass mark is 40%. A student scores 150 and fails by 30. What are the full marks?',
      steps: [
        '150 + 30 = 180.',
        '180 ÷ 0.4 = 450.',
      ],
    },
    mistake: 'If the student passes by some marks, subtract them instead of adding.',
  },
  'percentages/exams-elections/two-candidates': {
    meaning: 'With two candidates, the winner’s % minus the loser’s % is the winning margin. The two add up to 100%.',
    why: 'Every valid vote goes to one of the two. If one has 58%, the other has 42%, and the gap is 16%.',
    use: 'Use it when the margin is given in votes and you need the total.',
    example: {
      question: 'The winner gets 60% and wins by 900 votes. How many valid votes are there?',
      steps: [
        '60 − 40 = 20%.',
        '900 ÷ 0.2 = 4,500.',
      ],
    },
    mistake: 'Remove the people who did not vote and the invalid votes first. The percentages are of the valid votes.',
  },
  'percentages/exams-elections/two-subjects': {
    meaning: 'Add the two groups, then subtract those counted in both. That gives everyone in at least one group.',
    why: 'Someone who passed both subjects was counted once in each. So you take away one of the two counts.',
    use: 'Use it for passed or failed in two subjects, or liking tea and coffee.',
    example: {
      question: '60% pass maths, 55% pass science and 35% pass both. What percent fail in both?',
      steps: [
        '60 + 55 − 35 = 80% pass in at least one.',
        '100 − 80 = 20%.',
      ],
    },
    mistake: 'Do not mix “passed” and “failed” in the same line. Choose one and stay with it.',
  },
  'percentages/exams-elections/negative-marking': {
    meaning: 'Multiply the right answers by the marks for each, and subtract what the wrong answers cost.',
    why: 'Right and wrong answers add up to the number attempted. So you have one unknown, and one equation is enough.',
    use: 'Use it for tests with minus marks, or pay with fines for absent days.',
    example: {
      question: 'A test has 50 questions with +3 for right and −1 for wrong. All are attempted and the score is 110. How many are right?',
      steps: [
        'If all were right, the score would be 150.',
        'Each wrong answer costs 3 + 1 = 4.',
        '40 ÷ 4 = 10 are wrong, so 40 are right.',
      ],
    },
    mistake: 'A wrong answer costs the lost marks and the marks you would have earned.',
  },
  'profit-loss/basics/profit-percent': {
    meaning: 'Find the profit in rupees, compare it with what you paid, and write it out of 100.',
    why: 'The cost is the money you put in. So the honest question is: for every ₹100 I spent, how much extra did I get?',
    use: 'Use it whenever a cost price and a selling price are known.',
    example: {
      question: 'A bag is bought for ₹450 and sold for ₹540. What is the profit percent?',
      steps: [
        '540 − 450 = 90.',
        '90 ÷ 450 × 100 = 20%.',
      ],
    },
    mistake: 'Always divide by the cost price. If the question says “20% of the selling price”, convert it first.',
  },
  'profit-loss/basics/selling-price': {
    meaning: 'Selling price is the cost with the profit added, in one multiplication. For a loss, use 100 − loss%.',
    why: 'Treat the cost as 100%. A profit of 15% makes the selling price 115% of the cost.',
    use: 'Use it when the cost and the profit percent are given.',
    example: {
      question: 'A shirt costs ₹800. At what price should it be sold for a 35% profit?',
      steps: [
        '800 × 1.35 = 1,080.',
      ],
    },
    mistake: 'Add costs such as transport and repairs to the cost price before you use this.',
  },
  'profit-loss/basics/cost-price': {
    meaning: 'To go back from the selling price to the cost, divide by the same factor.',
    why: 'The selling price is 115% of the cost, for example. Dividing by 1.15 brings you back to 100%.',
    use: 'Use it when the selling price and the profit or loss percent are given.',
    example: {
      question: 'A lamp is sold for ₹920 at a 15% profit. What did it cost?',
      steps: [
        '920 ÷ 1.15 = 800.',
      ],
    },
    mistake: 'Do not take 15% off the selling price. The 15% was measured on the cost.',
  },
  'profit-loss/basics/two-selling-prices': {
    meaning: 'When the same item has two possible selling prices, the gap in rupees equals the gap in percent of the cost.',
    why: 'From a 12% loss to an 8% profit you climb 20% of the cost. That climb is the extra money.',
    use: 'Use it for “had he sold it for ₹180 more, he would have gained 8%”.',
    example: {
      question: 'A clock is sold at a 5% loss. For ₹90 more, it would give a 10% profit. What did it cost?',
      steps: [
        'The gap is 5 + 10 = 15% of the cost.',
        '90 ÷ 0.15 = 600.',
      ],
    },
    mistake: 'Add the percentages when one is a loss and one a profit. Subtract them when both are profits.',
  },
  'profit-loss/basics/equal-profit-and-loss': {
    meaning: 'If one price gives a profit and another gives an equal loss, the cost is exactly halfway between them.',
    why: 'You go up by some amount to reach one price and down by the same amount to reach the other. The middle is where you began.',
    use: 'Use it for “the profit on selling at one price equals the loss on selling at another”.',
    example: {
      question: 'Selling at ₹900 gives the same profit as the loss at ₹700. What is the cost?',
      steps: [
        '(900 + 700) ÷ 2 = 800.',
      ],
    },
    mistake: 'It works only when the profit and loss are equal in rupees.',
  },
  'profit-loss/discount/discount': {
    meaning: 'The marked price is the price on the tag. Discount is always counted on that, not on the cost.',
    why: 'The buyer sees only the tag. The shopkeeper’s cost is hidden, so the offer is based on the tag price.',
    use: 'Use it to find the discount percent from the tag price and the price paid.',
    example: {
      question: 'A shirt marked ₹1,500 is sold for ₹1,140. What is the discount percent?',
      steps: [
        '1,500 − 1,140 = 360.',
        '360 ÷ 1,500 × 100 = 24%.',
      ],
    },
    mistake: 'Two bases are at work: discount on the marked price, profit on the cost price. Mixing them is the commonest mistake.',
  },
  'profit-loss/discount/selling-price': {
    meaning: 'Take the discount off 100 and use that share of the marked price.',
    why: 'With a 20% discount you pay 80 out of every ₹100 on the tag.',
    use: 'Use it to find what the customer pays, or divide to get back to the marked price.',
    example: {
      question: 'A table marked ₹2,400 has a 15% discount. What does the customer pay?',
      steps: [
        '2,400 × 0.85 = 2,040.',
      ],
    },
    mistake: 'GST is added after the discount, on the reduced price.',
  },
  'profit-loss/discount/marked-price-needed': {
    meaning: 'This tells the shopkeeper what tag to put on so that, even after the discount, the wanted profit remains.',
    why: 'The selling price can be written in two ways: from the cost with profit, and from the tag with discount. Set them equal and the marked price comes out.',
    use: 'Use it when cost, profit and discount are linked and the marked price is missing.',
    example: {
      question: 'An item costs ₹540. What should the marked price be for a 10% discount and a 20% profit?',
      steps: [
        '540 × 1.2 = 648.',
        '648 ÷ 0.9 = 720.',
      ],
    },
    mistake: 'Do not add 10% and 20% to get 30%. The two percentages are on different amounts.',
  },
  'profit-loss/discount/change-in-discount': {
    meaning: 'If the discount changes by a few percent, the price changes by that same percent of the marked price.',
    why: 'The cost stays the same, so the whole change in profit comes from the extra discount on the tag.',
    use: 'Use it for “when the discount goes from 10% to 15%, the profit drops by ₹90”.',
    example: {
      question: 'Raising the discount from 5% to 8% lowers the profit by ₹36. What is the marked price?',
      steps: [
        'The change is 3% of the marked price.',
        '36 ÷ 0.03 = 1,200.',
      ],
    },
    mistake: 'This gives the marked price, not the cost price.',
  },
  'profit-loss/successive-discounts/two-discounts-a-percent-and-b-percent': {
    meaning: 'Two discounts together are a little less than their sum. Take away ab/100.',
    why: 'The second discount is taken on an already reduced price, so it is worth less than it looks.',
    use: 'Use it to turn two discounts into one, or to compare two offers.',
    example: {
      question: 'What single discount equals 30% and then 20%?',
      steps: [
        '30 + 20 − 30 × 20 ÷ 100 = 44%.',
      ],
    },
    mistake: '“50% + 20% off” is not 70% off. It is 60%.',
  },
  'profit-loss/successive-discounts/final-price': {
    meaning: 'Turn each discount into what you still pay, and multiply them all with the marked price.',
    why: 'After a 30% discount you pay 0.7 of the price. After another 10%, you pay 0.9 of that.',
    use: 'Use it for the final price, for three or more discounts, or to go back to the marked price.',
    example: {
      question: 'A ₹5,000 phone has discounts of 20% and 15%. What is the final price?',
      steps: [
        '5,000 × 0.8 × 0.85 = 3,400.',
      ],
    },
    mistake: 'Multiply what you pay (0.8), not what is taken off (0.2).',
  },
  'profit-loss/successive-discounts/order-of-discounts': {
    meaning: '20% then 10% gives the same price as 10% then 20%.',
    why: 'Multiplication gives the same answer in any order: 0.8 × 0.9 = 0.9 × 0.8.',
    use: 'Use it to put the easier discount first. It also answers “which order is better for the buyer?”',
    example: {
      question: 'Which is cheaper on ₹1,000: 10% then 30%, or 30% then 10%?',
      steps: [
        '1,000 × 0.9 × 0.7 = 630.',
        '1,000 × 0.7 × 0.9 = 630.',
        'They are the same.',
      ],
    },
    mistake: 'This is only for percentages. With a fixed ₹200 coupon and a percentage, the order does matter.',
  },
  'profit-loss/articles/cp-of-x-sp-of-y': {
    meaning: 'If x articles cost as much as y articles sell for, the profit is (x − y) ÷ y. A minus answer means a loss.',
    why: 'Let each article cost ₹1. Then y articles cost ₹y but bring in ₹x. The extra x − y is the profit on ₹y.',
    use: 'Use it for “the cost price of 15 pens equals the selling price of 12 pens”.',
    example: {
      question: 'The cost of 18 pens equals the selling price of 15 pens. What is the profit percent?',
      steps: [
        '18 − 15 = 3.',
        '3 ÷ 15 × 100 = 20%.',
      ],
    },
    mistake: 'Divide by the number of articles sold, which is y.',
  },
  'profit-loss/articles/buy-x-get-y-free': {
    meaning: 'In “buy x get y free”, you take home x + y but pay for x. The free part of the total is the discount.',
    why: 'The tag price of everything you carry is for x + y items. You are let off y of them.',
    use: 'Use it to turn an offer into a percentage and compare it with another discount.',
    example: {
      question: 'What discount is “Buy 5, get 3 free”?',
      steps: [
        'You get 5 + 3 = 8 items.',
        '3 ÷ 8 × 100 = 37.5%.',
      ],
    },
    mistake: 'Divide by all the items you take, not by the ones you pay for.',
  },
  'profit-loss/articles/rates-like-5-for-20': {
    meaning: 'When rates are given as “5 for ₹20”, find the price of one item when buying and when selling. Then compare.',
    why: 'Two rates with different counts cannot be compared directly. One item each makes it fair.',
    use: 'Use it for fruit, pencils and other things sold in groups.',
    example: {
      question: 'Pens are bought at 4 for ₹30 and sold at 3 for ₹27. What is the profit percent?',
      steps: [
        '30 ÷ 4 = 7.5 and 27 ÷ 3 = 9.',
        '1.5 ÷ 7.5 × 100 = 20%.',
      ],
    },
    mistake: 'If equal numbers are bought at two rates, take a common number of each. Do not average “2 for ₹1” and “3 for ₹1”.',
  },
  'profit-loss/two-items/same-sp-one-plus-p-percent-and-one-minus-p-percent': {
    meaning: 'Sell two things at the same price, one at p% profit and one at p% loss, and you always lose p²/100 percent overall.',
    why: 'The item sold at a loss cost you more. So the loss is p% of a bigger amount, and the profit is p% of a smaller amount.',
    use: 'Use it only when both selling prices are equal and the percentages match.',
    example: {
      question: 'Two phones are sold at the same price, one at a 20% gain and one at a 20% loss. What is the overall result?',
      steps: [
        '20 × 20 ÷ 100 = 4.',
        'It is a loss of 4%.',
      ],
    },
    mistake: 'If the cost prices are equal instead, this rule does not apply. Then the gain and loss cancel.',
  },
  'profit-loss/two-items/same-cp': {
    meaning: 'If both items cost the same, add the two percentages with their signs and divide by 2.',
    why: 'Both percentages are taken on the same amount, so they can be averaged fairly.',
    use: 'Use it when the question says the two items cost the same.',
    example: {
      question: 'Two items cost the same. One gives a 30% gain and the other a 12% loss. What is the overall gain?',
      steps: [
        '(30 − 12) ÷ 2 = 9%.',
      ],
    },
    mistake: 'When the costs are different, use a weighted average instead.',
  },
  'profit-loss/two-items/a-sells-to-b-b-sells-to-c': {
    meaning: 'When an item passes from A to B to C, multiply one factor for each sale.',
    why: 'B’s cost is A’s selling price. So each profit or loss acts on the price before it.',
    use: 'Use it for chains of buyers, or for selling and buying back.',
    example: {
      question: 'A sells to B at a 10% gain, and B sells to C at a 30% gain. A paid ₹2,000. What does C pay?',
      steps: [
        '2,000 × 1.1 × 1.3 = 2,860.',
      ],
    },
    mistake: 'Do not add 10% and 30%. The second one acts on a higher price.',
  },
  'profit-loss/two-items/no-profit-no-loss-overall': {
    meaning: 'If the whole deal gives neither profit nor loss, the money lost on one item equals the money gained on the other.',
    why: 'The two amounts must cancel each other. Writing each as cost × percent gives the ratio of the costs.',
    use: 'Use it for “he sells one at a loss, one at a profit, and gains nothing overall”.',
    example: {
      question: 'Two goods cost ₹2,500 in all. One is sold at a 10% loss and the other at a 15% gain, with no overall profit. What did the first cost?',
      steps: [
        '10 × first = 15 × second, so first : second = 3 : 2.',
        '2,500 × 3 ÷ 5 = 1,500.',
      ],
    },
    mistake: 'The item with the smaller percentage has the larger cost.',
  },
  'profit-loss/false-weight/gain-percent': {
    meaning: 'The dealer charges for the full weight but gives less. His gain is the weight he kept, compared with the weight he gave.',
    why: 'His real cost is only for the goods he handed over. The part he kept back is pure profit on that cost.',
    use: 'Use it when goods are sold “at cost price” with a wrong weight.',
    example: {
      question: 'A dealer sells at cost price but gives 960 g for 1 kg. What is his gain?',
      steps: [
        '1,000 − 960 = 40.',
        '40 ÷ 960 × 100 = 4.17%.',
      ],
    },
    mistake: 'Divide by the weight given, not by 1,000.',
  },
  'profit-loss/false-weight/with-a-price-change-too': {
    meaning: 'If the price is changed as well, multiply the two factors: price factor × (true weight ÷ weight given).',
    why: 'One trick changes the money he gets, the other changes the goods he gives. Together they multiply.',
    use: 'Use it when the dealer adds a profit, or claims a loss, and also uses a false weight.',
    example: {
      question: 'A dealer adds 5% to the cost and gives 875 g for 1 kg. What is his gain?',
      steps: [
        'Price: 5% more means a factor of 1.05.',
        'Weight: he gives 875 g, which is 0.875 of a kg.',
        '1.05 ÷ 0.875 = 1.2.',
        '1.2 is 20% more than 1, so the gain is 20%.',
      ],
    },
    mistake: 'A claimed loss of 10% is a factor of 0.9. Even then the result can be a profit.',
  },
  'profit-loss/false-weight/cheating-twice': {
    meaning: 'Some dealers cheat when buying too. They take more than they pay for and give less than they charge for.',
    why: 'For the same money, he collects a big amount and hands over a small one. The comparison of the two is his gain.',
    use: 'Use it when the question describes a false weight in both buying and selling.',
    example: {
      question: 'A dealer takes 1,200 g for each kg he buys and gives 800 g for each kg he sells. What is his gain?',
      steps: [
        '1,200 ÷ 800 = 1.5.',
        'The gain is 50%.',
      ],
    },
    mistake: 'The two cheats do not simply add up. 20% + 20% is not the answer here.',
  },
  'averages/basics/average': {
    meaning: 'The average is what each one would get if the total were shared equally.',
    why: 'Pour everything into one pot and divide it into equal parts. Some had more and some had less, but the total stays the same.',
    use: 'Use it for marks, ages, weights, daily sales or spending per month.',
    example: {
      question: 'A shop sells 40, 55, 35 and 70 cups on four days. What is the average?',
      steps: [
        '40 + 55 + 35 + 70 = 200.',
        '200 ÷ 4 = 50.',
      ],
    },
    mistake: 'A day with 0 sales still counts as a day.',
  },
  'averages/basics/sum': {
    meaning: 'Turn the average back into a total by multiplying it by the count. Totals can be added and subtracted, but averages cannot.',
    why: 'If 5 people average 20, it is as if each had 20. So together they have 5 × 20 = 100.',
    use: 'Make this your first step in nearly every average question. Write the total before and the total after.',
    example: {
      question: 'The average of 6 numbers is 15. The average of five of them is 13. What is the sixth?',
      steps: [
        '6 × 15 = 90 and 5 × 13 = 65.',
        '90 − 65 = 25.',
      ],
    },
    mistake: 'Never subtract the averages directly.',
  },
  'averages/basics/change-every-number': {
    meaning: 'If you do the same thing to every number, the average changes in the same way.',
    why: 'Doubling every number doubles the total, and the count stays the same. Adding 5 to each of n numbers adds 5n to the total, which is 5 on the average.',
    use: 'Use it when every number is increased, multiplied or reduced by the same amount.',
    example: {
      question: 'The average of some numbers is 24. Each is halved and then 3 is added. What is the new average?',
      steps: [
        '24 ÷ 2 = 12.',
        '12 + 3 = 15.',
      ],
    },
    mistake: 'It works only if every number is changed. If just one changes, use totals.',
  },
  'averages/add-replace/new-member': {
    meaning: 'A new member must bring the old average for themselves, plus enough extra to lift everyone to the new average.',
    why: 'Imagine the newcomer carrying a bag. To raise the average by 1, they must hand 1 to every person, themselves included.',
    use: 'Use it when someone joins a group and the average changes.',
    example: {
      question: '9 friends average 20 years. A tenth joins and the average becomes 22. How old is the tenth?',
      steps: [
        'The rise is 2 for each of 10 people: 10 × 2 = 20.',
        '20 + 20 = 40.',
      ],
    },
    mistake: 'Use the new count, not the old one. If the average falls, subtract.',
  },
  'averages/add-replace/replacement': {
    meaning: 'When one person replaces another, the new one is different by the count × the change in average.',
    why: 'The number of people is the same, so any change in the total comes only from the swap.',
    use: 'Use it when a member leaves and another comes in, in teams, crews or classes.',
    example: {
      question: 'In a group of 8, a 50 kg person is replaced and the average rises by 2 kg. What does the new person weigh?',
      steps: [
        '8 × 2 = 16.',
        '50 + 16 = 66.',
      ],
    },
    mistake: 'If the average falls, the new person is lighter. Subtract.',
  },
  'averages/add-replace/wrong-entry': {
    meaning: 'A wrong entry changes the total by (correct − wrong). Share that over all n numbers to correct the average.',
    why: 'Only the total is wrong, not the count. Correcting the total by 20 with 40 students changes the average by half a mark.',
    use: 'Use it for marks or readings that were copied wrongly.',
    example: {
      question: 'The average of 20 marks was 60, but 85 had been written as 45. What is the correct average?',
      steps: [
        '85 − 45 = 40.',
        '40 ÷ 20 = 2.',
        '60 + 2 = 62.',
      ],
    },
    mistake: 'Watch the direction. If the wrong number was too small, the correct average goes up.',
  },
  'averages/weighted/combined-average': {
    meaning: 'To average two groups together, add their totals and divide by the total number of people.',
    why: 'A bigger group pulls the average towards itself. Using totals gives each person the same weight.',
    use: 'Use it when groups of different sizes are joined: boys and girls, or different days or prices.',
    example: {
      question: '30 students average 50 marks and 20 students average 70. What is the average of all?',
      steps: [
        '30 × 50 = 1,500 and 20 × 70 = 1,400.',
        '2,900 ÷ 50 = 58.',
      ],
    },
    mistake: 'Do not take (50 + 70) ÷ 2. It is correct only when the groups are equal in size.',
  },
  'averages/weighted/find-the-ratio-of-groups': {
    meaning: 'The two group sizes are in the ratio of the opposite distances from the combined average.',
    why: 'Think of a seesaw. The heavier group sits closer to the middle, so a small distance means a large group.',
    use: 'Use it when all three averages are known and you need the ratio of the groups.',
    example: {
      question: 'Men average 60 kg, women 50 kg, and everyone together 54 kg. What is the ratio of men to women?',
      steps: [
        'Men get the women’s distance: 54 − 50 = 4.',
        'Women get the men’s distance: 60 − 54 = 6.',
        '4 : 6 = 2 : 3.',
      ],
    },
    mistake: 'The distances swap sides. Writing them straight gives the ratio upside down.',
  },
  'averages/weighted/overlapping-groups': {
    meaning: 'If groups share a member, write each group as a sum. Then add or subtract the sums until the member you want is left.',
    why: 'Adding A + B and B + C counts B twice. Taking away A + B + C leaves exactly one B.',
    use: 'Use it for “A, B and C average … and A and B average …”, or temperatures of overlapping days.',
    example: {
      question: 'P, Q and R average 30. P and Q average 28, and Q and R average 33. What is Q?',
      steps: [
        '28 × 2 = 56 and 33 × 2 = 66.',
        '56 + 66 = 122 and 30 × 3 = 90.',
        '122 − 90 = 32.',
      ],
    },
    mistake: 'Change every average into a sum before you subtract.',
  },
  'averages/consecutive/evenly-spaced-numbers': {
    meaning: 'When numbers are evenly spaced, the average sits exactly in the middle. You need only the first and the last.',
    why: 'Pair the first with the last, the second with the second last, and so on. Every pair has the same middle.',
    use: 'Use it for consecutive numbers, multiples of a number, or odd or even numbers in a row.',
    example: {
      question: 'What is the average of 12, 17, 22, 27 and 32?',
      steps: [
        'They go up by 5 each time.',
        '(12 + 32) ÷ 2 = 22.',
      ],
    },
    mistake: 'The gaps must be equal. It fails for a list like 2, 3, 5, 7.',
  },
  'averages/consecutive/first-n-natural-numbers': {
    meaning: 'The average of 1, 2, 3 … up to n is half of n + 1.',
    why: 'The first is 1 and the last is n. The middle of the two is (n + 1) ÷ 2.',
    use: 'Use it for the average of the first so many natural numbers.',
    example: {
      question: 'What is the average of the first 25 natural numbers?',
      steps: [
        '(25 + 1) ÷ 2 = 13.',
      ],
    },
    mistake: 'This is the average. For the sum, multiply it by n.',
  },
  'averages/consecutive/first-n-odd-numbers': {
    meaning: 'The first n odd numbers have n as their average.',
    why: 'The first odd number is 1 and the n-th is 2n − 1. Half of their sum is n.',
    use: 'Use it for “average of the first 40 odd numbers”. Their sum is n × n.',
    example: {
      question: 'What is the average of the first 5 odd numbers?',
      steps: [
        '1 + 3 + 5 + 7 + 9 = 25.',
        '25 ÷ 5 = 5.',
      ],
    },
    mistake: '“First 50 odd numbers” is not the same as “odd numbers up to 50”. There are only 25 of those.',
  },
  'averages/consecutive/first-n-even-numbers': {
    meaning: 'The first n even numbers have n + 1 as their average.',
    why: 'They start at 2 and end at 2n. Half of their sum is n + 1.',
    use: 'Use it for “average of the first 20 even numbers”.',
    example: {
      question: 'What is the average of the first 4 even numbers?',
      steps: [
        '2 + 4 + 6 + 8 = 20.',
        '20 ÷ 4 = 5.',
      ],
    },
    mistake: 'Here the first even number is taken as 2, not 0.',
  },
  'averages/consecutive/sum-of-1-to-n': {
    meaning: 'To add 1 + 2 + 3 up to n, multiply n by the next number and halve it.',
    why: 'Write the list forwards and backwards. Each pair adds up to n + 1, there are n pairs, and you have counted everything twice.',
    use: 'Use it for page numbers, clock strikes, or any count that starts at 1.',
    example: {
      question: 'What is 1 + 2 + 3 + … up to 20?',
      steps: [
        '20 × 21 ÷ 2 = 210.',
      ],
    },
    mistake: 'If the list does not start at 1, subtract the missing part.',
  },
  'averages/cricket/runs-needed': {
    meaning: 'Multiply the target average by the new number of innings. Take away the runs already made. What is left must be scored now.',
    why: 'An average is a promise about the total. So find the total you need, then see how much you already have.',
    use: 'Use it for “how many runs are needed in the next innings to make the average 50”.',
    example: {
      question: 'A batter averages 40 after 9 innings. What must the 10th score be to make the average 43?',
      steps: [
        '43 × 10 = 430 and 40 × 9 = 360.',
        '430 − 360 = 70.',
      ],
    },
    mistake: 'Count the new innings in the new total.',
  },
  'averages/cricket/a-score-raises-the-average': {
    meaning: 'If one score lifts the average, the new average is that score minus the rise given to each earlier innings.',
    why: 'The big score first gives “rise” runs to every old innings. What it keeps for itself is the new average.',
    use: 'Use it when a score and the rise are given, but neither average is.',
    example: {
      question: 'A batter scores 80 in the 11th innings and the average rises by 3. What is the new average?',
      steps: [
        '10 × 3 = 30.',
        '80 − 30 = 50.',
      ],
    },
    mistake: 'Use the innings before this one: 10, not 11.',
  },
  'averages/cricket/bowling': {
    meaning: 'A bowling average is the runs given for each wicket. For a bowler, a smaller number is better.',
    why: 'It tells you the “cost” of one wicket. A cheap wicket is good.',
    use: 'Use it when runs given, wickets and a change in the bowling average appear.',
    example: {
      question: 'A bowler has 40 wickets at 15 runs each. He takes 10 more for 100 runs. What is the new average?',
      steps: [
        '40 × 15 = 600.',
        '600 + 100 = 700.',
        '700 ÷ 50 = 14.',
      ],
    },
    mistake: 'Divide by the wickets, not by the matches.',
  },
  'averages/cricket/run-rate': {
    meaning: 'The run rate is how many runs are made in each over. Runs still needed ÷ overs left gives the rate you need.',
    why: 'It is an ordinary average, with overs as the count.',
    use: 'Use it for a target in 20 or 50 overs.',
    example: {
      question: 'A team needs 200 in 20 overs and has 80 after 10 overs. What rate does it need now?',
      steps: [
        '200 − 80 = 120.',
        '120 ÷ 10 = 12.',
      ],
    },
    mistake: 'Use the overs that are left, not the full number.',
  },
  'ratio-ages/combining/a-b-and-b-c': {
    meaning: 'B appears in both ratios. Make B the same number in both, and then A, B and C can stand in one line.',
    why: 'A ratio does not change when you multiply both sides by the same number. So you can stretch each ratio until the B parts match.',
    use: 'Use it when two ratios share one person or thing.',
    example: {
      question: 'A : B = 3 : 4 and B : C = 5 : 6. What is A : B : C?',
      steps: [
        'Make B equal to 20.',
        '3 × 5 = 15 and 4 × 5 = 20.',
        '5 × 4 = 20 and 6 × 4 = 24.',
        'A : B : C = 15 : 20 : 24.',
      ],
    },
    mistake: 'If you need only A : C, just multiply the two fractions.',
  },
  'ratio-ages/combining/aa-bb-cc': {
    meaning: 'When different multiples are equal, the values are in the ratio of the upside-down numbers.',
    why: 'If 2 of A equals 3 of B, then A must be the bigger one. A large multiplier means a small value.',
    use: 'Use it for “half of A equals one-third of B” or “2A = 3B = 4C”.',
    example: {
      question: 'If 3A = 5B, what is A : B?',
      steps: [
        'A : B = 1/3 : 1/5.',
        'Multiply both by 15 to get 5 : 3.',
      ],
    },
    mistake: 'For fractions like A/2 = B/3, it is direct: A : B = 2 : 3.',
  },
  'ratio-ages/combining/adding-the-same-number': {
    meaning: 'Write the two numbers as ax and bx. Make the change the question describes, set the new ratio, and solve for x.',
    why: 'The ratio gives the shape but not the size. The letter x stands for the missing size.',
    use: 'Use it when the same number is added to or taken from both, or when incomes and savings are given.',
    example: {
      question: 'Two numbers are in the ratio 4 : 7. When 6 is added to each, the ratio becomes 2 : 3. What are they?',
      steps: [
        '3 × (4x + 6) = 2 × (7x + 6), so 12x + 18 = 14x + 12 and x = 3.',
        '4 × 3 = 12 and 7 × 3 = 21.',
      ],
    },
    mistake: 'You cannot add the number straight to the ratio parts 4 and 7.',
  },
  'ratio-ages/combining/value-of-an-expression': {
    meaning: 'If you know x : y, you may simply use those numbers for x and y in a longer expression.',
    why: 'Each term has the same unknown size in it, so that size cancels when you make a ratio.',
    use: 'Use it for “if x : y = 3 : 4, find (2x + 3y) : (3x + 2y)”.',
    example: {
      question: 'If x : y = 2 : 5, what is (3x + y) : (x + y)?',
      steps: [
        '3 × 2 + 5 = 11.',
        '2 + 5 = 7.',
        'The ratio is 11 : 7.',
      ],
    },
    mistake: 'It works only for ratios. It does not give you the real values of x and y.',
  },
  'ratio-ages/sharing/one-share': {
    meaning: 'Add the parts, find the value of one part, then multiply by the parts each person gets.',
    why: 'A ratio of 2 : 3 : 4 means the money is cut into 9 equal pieces. People simply take different numbers of pieces.',
    use: 'Use it whenever money or things are divided in a given ratio.',
    example: {
      question: '₹3,600 is shared in the ratio 3 : 4 : 5. What is the largest share?',
      steps: [
        '3 + 4 + 5 = 12 parts.',
        '3,600 ÷ 12 = 300.',
        '300 × 5 = 1,500.',
      ],
    },
    mistake: 'If fixed amounts are paid first, take them out before you share.',
  },
  'ratio-ages/sharing/difference-given': {
    meaning: 'If you know how much more one person gets, divide that by the difference in parts. That gives one part.',
    why: 'With 3 : 7, one person has 4 more pieces than the other. So the difference in money is exactly 4 pieces.',
    use: 'Use it when the difference is given instead of the total.',
    example: {
      question: 'Two shares are in the ratio 5 : 8 and differ by ₹450. What is the total?',
      steps: [
        '8 − 5 = 3 parts, and 450 ÷ 3 = 150.',
        '13 × 150 = 1,950.',
      ],
    },
    mistake: 'Do not divide the difference by the sum of the parts.',
  },
  'ratio-ages/sharing/coins': {
    meaning: 'With coins or notes, separate the number of coins from their value. Value = number × size.',
    why: 'Ten ₹5 coins and ten ₹1 coins are equal in number but not in money. You can only add up money.',
    use: 'Use it when a box holds different coins and the total value is given.',
    example: {
      question: 'A bag has ₹1 and ₹2 coins in equal numbers, worth ₹60 in all. How many coins are there?',
      steps: [
        'One of each kind is worth 1 + 2 = 3.',
        '60 ÷ 3 = 20 of each.',
        '20 × 2 = 40 coins.',
      ],
    },
    mistake: 'Check whether the given ratio is of the coins or of their values.',
  },
  'ratio-ages/proportion/a-b-c-d': {
    meaning: 'When two ratios are equal, the outside numbers multiplied together equal the inside numbers multiplied together.',
    why: 'a/b = c/d. Multiply both sides by b and by d, and the bottoms disappear, leaving a × d = b × c.',
    use: 'Use it to find one missing number in two equal ratios.',
    example: {
      question: 'If 6 : 9 = 10 : x, what is x?',
      steps: [
        '6 × x = 9 × 10, which is 90.',
        '90 ÷ 6 = 15.',
      ],
    },
    mistake: 'Multiply across, not along the same ratio.',
  },
  'ratio-ages/proportion/fourth-proportional-of-a-b-c': {
    meaning: 'The fourth proportional is the missing last number in a : b = c : ?.',
    why: 'From a × d = b × c, dividing by a gives d.',
    use: 'Use it when three numbers are given and the question says “fourth proportional”.',
    example: {
      question: 'What is the fourth proportional to 4, 7 and 12?',
      steps: [
        '7 × 12 ÷ 4 = 21.',
      ],
    },
    mistake: 'Keep the numbers in the order given.',
  },
  'ratio-ages/proportion/third-proportional-of-a-b': {
    meaning: 'The third proportional continues a pattern: a is to b as b is to the answer.',
    why: 'Here b is used twice, so a × answer = b × b.',
    use: 'Use it only when the question says “third proportional”.',
    example: {
      question: 'What is the third proportional to 9 and 15?',
      steps: [
        '15 × 15 ÷ 9 = 25.',
      ],
    },
    mistake: 'Square the second number, not the first.',
  },
  'ratio-ages/proportion/mean-proportional-of-a-b': {
    meaning: 'The mean proportional is the number that sits between a and b, with the same multiplying step on both sides.',
    why: 'If a : m = m : b, then m × m = a × b. So m is the square root of the product.',
    use: 'Use it when the question says “mean proportional”.',
    example: {
      question: 'What is the mean proportional between 4 and 25?',
      steps: [
        '4 × 25 = 100.',
        '√100 = 10.',
      ],
    },
    mistake: 'It is not the ordinary average, which would be 14.5.',
  },
  'ratio-ages/proportion/direct-and-inverse': {
    meaning: 'In direct proportion, both go up together, so their quotient is fixed. In inverse proportion, one goes up while the other comes down, so their product is fixed.',
    why: 'More pens cost more money: direct. More workers need fewer days: inverse.',
    use: 'Use it for maps, shadows, gears, eggs and hens, and “varies as the square of”.',
    example: {
      question: 'If 8 taps fill a tank in 6 hours, how long do 12 taps take?',
      steps: [
        'More taps need less time, so the product is fixed.',
        '8 × 6 = 48.',
        '48 ÷ 12 = 4 hours.',
      ],
    },
    mistake: 'Before you calculate, ask: will the answer be bigger or smaller? That tells you which kind it is.',
  },
  'ratio-ages/ages/difference': {
    meaning: 'If you are 25 years younger than your father today, you will be 25 years younger for ever.',
    why: 'Everybody gets one year older every year. So the gap never changes, although the ratio does.',
    use: 'Use it when a question says “when you were born” or “when I was your age”.',
    example: {
      question: 'A mother is 24 years older than her son. When will she be exactly twice as old as he is?',
      steps: [
        'The gap is always 24.',
        'She is twice his age when his age equals the gap.',
        'That is when he is 24 and she is 48.',
      ],
    },
    mistake: 'The ratio of ages does change with time. Only the difference is fixed.',
  },
  'ratio-ages/ages/n-years-ago-or-later': {
    meaning: 'When you move to the past or future, change everyone’s age by the same number of years.',
    why: 'Time passes equally for all. For a group of 4 people, 5 years adds 4 × 5 = 20 years to the total.',
    use: 'Use it with “five years ago” or “after 6 years”.',
    example: {
      question: 'Two sisters are 36 years old together. What will their ages add up to in 5 years?',
      steps: [
        'Each gets 5 years older: 2 × 5 = 10.',
        '36 + 10 = 46.',
      ],
    },
    mistake: 'Do not add the years only once to a total.',
  },
  'ratio-ages/ages/ratio-of-ages': {
    meaning: 'If ages are in the ratio 4 : 3, call them 4x and 3x. One more fact then gives x.',
    why: 'The ratio tells you the shape, and x is the size.',
    use: 'Use it whenever a ratio of ages is given.',
    example: {
      question: 'Ages are in the ratio 5 : 2, and in 6 years they will add up to 40. What are they now?',
      steps: [
        'Now they add up to 40 − 12 = 28.',
        '28 ÷ 7 = 4.',
        '5 × 4 = 20 and 2 × 4 = 8.',
      ],
    },
    mistake: 'Write the ages now first. Then move them to the past or future.',
  },
  'ratio-ages/partnership/same-time': {
    meaning: 'If all partners keep their money in for the same time, share the profit in the ratio of the money.',
    why: 'A person who puts in twice as much has done twice as much for the business, so gets twice the profit.',
    use: 'Use it when no one joins late or leaves early.',
    example: {
      question: 'A puts in ₹15,000 and B ₹25,000 for a year. The profit is ₹16,000. What is A’s share?',
      steps: [
        'The ratio is 3 : 5.',
        '16,000 × 3 ÷ 8 = 6,000.',
      ],
    },
    mistake: 'Simplify the ratio first. It keeps the numbers small.',
  },
  'ratio-ages/partnership/different-times': {
    meaning: 'If the times are different, multiply each person’s money by the months it stayed. Share the profit in that ratio.',
    why: '₹1,000 kept for 12 months works as hard as ₹2,000 kept for 6 months. Money × time measures that work.',
    use: 'Use it when a partner joins later, leaves early or changes the amount. It also works for sharing the rent of a field.',
    example: {
      question: 'A invests ₹8,000 for 12 months and B ₹12,000 for 6 months. The profit is ₹7,000. What is A’s share?',
      steps: [
        '8,000 × 12 = 96,000 and 12,000 × 6 = 72,000.',
        'The ratio is 4 : 3.',
        '7,000 × 4 ÷ 7 = 4,000.',
      ],
    },
    mistake: 'If B joins after 4 months, B’s money works for 8 months, not 4.',
  },
  'ratio-ages/partnership/working-partner': {
    meaning: 'A partner who does the work may get a salary or a percentage first. Share only what remains.',
    why: 'The salary is a payment for work. The rest is a reward for the money invested.',
    use: 'Use it when you see “working partner”, “for managing” or “after giving to charity”.',
    example: {
      question: 'The profit is ₹30,000. A takes 20% for managing, and the rest is shared 1 : 1 with B. How much does A get in all?',
      steps: [
        '30,000 × 0.2 = 6,000.',
        '30,000 − 6,000 = 24,000, and half is 12,000.',
        '6,000 + 12,000 = 18,000.',
      ],
    },
    mistake: 'A gets both the salary and a share. Do not forget the second part.',
  },
  'mixtures-alligation/alligation/cheaper-dearer': {
    meaning: 'Write the cheap price and the dear price with the mean price in the middle. Subtract across. The differences give the ratio, crosswise.',
    why: 'Every kg of the cheap one is below the mean, and every kg of the dear one is above it. The two must balance, so whichever is closer to the mean needs more kg.',
    use: 'Use it whenever two things are mixed and the final price or strength is known.',
    example: {
      question: 'Rice at ₹30 and ₹45 per kg is mixed to be worth ₹36 per kg. What is the ratio?',
      steps: [
        'Cheap: 45 − 36 = 9.',
        'Dear: 36 − 30 = 6.',
        '9 : 6 = 3 : 2.',
      ],
    },
    mistake: 'Use cost prices only. If a selling price is given, remove the profit first.',
  },
  'mixtures-alligation/alligation/where-alligation-works': {
    meaning: 'Alligation is not only for rice and tea. It works for anything that has an average.',
    why: 'Every average is a balance between a low group and a high group. The seesaw idea is always the same.',
    use: 'Use it for two interest rates, two speeds, two profit percentages, or the average marks of boys and girls.',
    example: {
      question: '₹6,000 is lent partly at 6% and partly at 9%, and earns 8% overall. How much is lent at 9%?',
      steps: [
        'At 6%: 9 − 8 = 1 part. At 9%: 8 − 6 = 2 parts.',
        '6,000 × 2 ÷ 3 = 4,000.',
      ],
    },
    mistake: 'With speeds, the ratio you get is of the times, not of the distances.',
  },
  'mixtures-alligation/changing/adding-water': {
    meaning: 'When you add water, only the water grows. So hold on to the milk: its amount is the same before and after.',
    why: 'You have poured in water, not milk. The thing that does not change is your bridge from the old mixture to the new one.',
    use: 'Use it for “how much water must be added”.',
    example: {
      question: '40 litres of a mixture is 75% milk. How much water makes it 60% milk?',
      steps: [
        'Milk is 40 × 0.75 = 30 litres.',
        '30 ÷ 0.6 = 50 litres in all.',
        '50 − 40 = 10 litres.',
      ],
    },
    mistake: 'The percentage is of the new total, not of the old one.',
  },
  'mixtures-alligation/changing/adding-pure-liquid': {
    meaning: 'When pure milk, acid or metal is added, the other part stays the same. Hold on to that.',
    why: 'Adding pure acid does not change the water. So find the water, and see what share it has at the end.',
    use: 'Use it for “how much pure acid” or “how much copper must be melted in”.',
    example: {
      question: '12 litres of a solution is 25% acid. How much pure acid makes it 40%?',
      steps: [
        'Water is 12 × 0.75 = 9 litres.',
        'In the end water is 60%, and 9 ÷ 0.6 = 15 litres.',
        '15 − 12 = 3 litres.',
      ],
    },
    mistake: 'Do not take 15% of 12. The total changes when you add something.',
  },
  'mixtures-alligation/changing/evaporation': {
    meaning: 'When water dries up, only water leaves. The salt, or the solid part of a fruit, stays.',
    why: 'Salt and pulp cannot evaporate. So their weight is the same before and after.',
    use: 'Use it for salt water, fresh and dry grapes, or seeds that dry in the sun.',
    example: {
      question: '20 kg of fresh fruit is 80% water. After drying it is 20% water. What does it weigh now?',
      steps: [
        'The solid part is 20 × 0.2 = 4 kg.',
        'This is now 80%, and 4 ÷ 0.8 = 5 kg.',
      ],
    },
    mistake: 'Work with the solid percentage, not the water percentage.',
  },
  'mixtures-alligation/changing/removing-some-mixture': {
    meaning: 'If you take out some of a mixture, every litre you remove is part milk and part water, in the same ratio.',
    why: 'A well-stirred mixture is the same everywhere. A spoonful has the same ratio as the full can.',
    use: 'Use it when some mixture is drawn off and something else is poured in.',
    example: {
      question: 'A can has 30 litres of milk and water in the ratio 2 : 1. Then 6 litres are taken out. How much milk is left?',
      steps: [
        'Milk was 20 litres.',
        '6 × 2 ÷ 3 = 4 litres of milk leave.',
        '20 − 4 = 16.',
      ],
    },
    mistake: 'Do not take all the removed litres from the milk.',
  },
  'mixtures-alligation/two-mixtures/follow-one-liquid': {
    meaning: 'Look at one liquid only. Find how much of it is in each vessel, add, and compare with the new total.',
    why: 'The milk from the two vessels ends up together. So its amounts simply add up, and so do the totals.',
    use: 'Use it when two mixtures with known amounts are poured together.',
    example: {
      question: '10 litres that is 30% milk is mixed with 15 litres that is 80% milk. What percent is milk now?',
      steps: [
        '10 × 0.3 = 3 and 15 × 0.8 = 12.',
        '3 + 12 = 15 litres in 25.',
        '15 ÷ 25 × 100 = 60%.',
      ],
    },
    mistake: 'Do not just add the ratios 4 : 1 and 1 : 2 part by part. First turn each into litres.',
  },
  'mixtures-alligation/two-mixtures/equal-volumes': {
    meaning: 'If equal amounts are mixed, the new fraction is simply the average of the two fractions.',
    why: 'Each vessel gives the same amount, so neither pulls harder than the other.',
    use: 'Use it for “equal quantities” or “three glasses of the same size”.',
    example: {
      question: 'Equal amounts of a 1 : 3 and a 3 : 1 milk and water mixture are combined. What fraction is milk?',
      steps: [
        'The milk fractions are 1/4 and 3/4.',
        '1/4 + 3/4 = 1, and half of it is 1/2.',
      ],
    },
    mistake: 'Turn the ratios into fractions of the whole first. 1 : 3 means 1/4, not 1/3.',
  },
  'mixtures-alligation/two-mixtures/find-the-mixing-ratio': {
    meaning: 'To find how much of each mixture to use, write the milk fraction of each and apply alligation.',
    why: 'The strength of a mixture behaves just like a price: weak is “cheap”, and strong is “dear”.',
    use: 'Use it for “in what ratio should they be mixed to get …”.',
    example: {
      question: 'In what ratio should 20% and 50% solutions be mixed to get 30%?',
      steps: [
        'Weak: 50 − 30 = 20.',
        'Strong: 30 − 20 = 10.',
        '20 : 10 = 2 : 1.',
      ],
    },
    mistake: 'Follow the same liquid in both vessels. Do not use milk in one and water in the other.',
  },
  'mixtures-alligation/replacement/left-after-n-rounds': {
    meaning: 'Each round leaves the same fraction of the milk behind. Multiply by that fraction once for every round.',
    why: 'If you take 8 litres from 40, you remove 1/5 of whatever is in the can. So 4/5 of the milk stays, every time.',
    use: 'Use it when the same amount is taken out and replaced with water again and again.',
    example: {
      question: '5 litres of milk are taken from 25 litres and replaced with water. This is done twice in all. How much milk is left?',
      steps: [
        'Each time 20 ÷ 25 = 0.8 stays.',
        '25 × 0.8 × 0.8 = 16.',
      ],
    },
    mistake: 'Do not subtract 5 litres twice. The second time you also remove some water.',
  },
  'mixtures-alligation/replacement/find-the-amount-removed': {
    meaning: 'If you know what is left at the end, take the root to find what one round leaves. Then you know what was removed.',
    why: 'Two rounds multiply the fraction by itself. A square root undoes that. For three rounds, use a cube root.',
    use: 'Use it when the amount removed or the size of the cask is missing.',
    example: {
      question: 'Milk drops from 100 litres to 81 litres after two equal rounds. How much is removed each time?',
      steps: [
        '81 ÷ 100 = 0.81 = 0.9 × 0.9.',
        'So 0.1 is removed each time.',
        '100 × 0.1 = 10 litres.',
      ],
    },
    mistake: 'If the final ratio of milk to water is 16 : 9, the milk is 16/25 of the total, not 16/9.',
  },
  'interest/simple/simple-interest': {
    meaning: 'Simple interest pays the same amount each year, always counted on the money you first put in.',
    why: 'R% of P is one year’s interest. For T years, you get it T times.',
    use: 'Use it when the question says “simple interest”.',
    example: {
      question: 'What is the simple interest on ₹7,500 at 8% a year for 3 years?',
      steps: [
        '7,500 × 8 × 3 ÷ 100 = 1,800.',
      ],
    },
    mistake: 'T must be in years. 9 months is 9/12 of a year.',
  },
  'interest/simple/amount': {
    meaning: 'The amount is everything you get back: your own money plus the interest.',
    why: 'The interest is extra. The money you lent also comes back.',
    use: 'Use it when a question says “amounts to” or “becomes”.',
    example: {
      question: '₹4,000 is lent at 5% simple interest for 6 years. What does it become?',
      steps: [
        '4,000 × 5 × 6 ÷ 100 = 1,200.',
        '4,000 + 1,200 = 5,200.',
      ],
    },
    mistake: '“Amount” and “interest” are not the same. Read which one is asked for.',
  },
  'interest/simple/yearly-interest': {
    meaning: 'With simple interest, every year adds the same sum. So the gap between two amounts tells you the interest for those years.',
    why: 'If it grows from ₹5,200 to ₹5,800 in 2 years, then ₹600 is two years of interest, and nothing else.',
    use: 'Use it when two amounts for two different times are given.',
    example: {
      question: 'A sum becomes ₹6,600 in 2 years and ₹7,500 in 5 years. What is the sum?',
      steps: [
        '7,500 − 6,600 = 900 in 3 years.',
        '900 ÷ 3 = 300 a year.',
        '6,600 − 2 × 300 = 6,000.',
      ],
    },
    mistake: 'This works for simple interest only.',
  },
  'interest/simple/n-times-in-t-years': {
    meaning: 'To become n times itself, a sum must earn n − 1 times itself as interest.',
    why: 'The first “one time” is your own money. Only the rest is interest.',
    use: 'Use it for “doubles”, “becomes three times” or “becomes 7/4 of itself”.',
    example: {
      question: 'A sum becomes 4 times itself in 20 years. What is the rate?',
      steps: [
        'The interest is 3 times the sum, or 300%.',
        '300 ÷ 20 = 15%.',
      ],
    },
    mistake: 'Becoming 3 times means an interest of 200%, not 300%.',
  },
  'interest/compound/amount': {
    meaning: 'Each year the interest joins your money, and next year it earns interest too. So multiply by the same factor every year.',
    why: 'After one year you have (1 + R/100) times the sum. That whole amount becomes the starting money for the next year.',
    use: 'Use it whenever the question says “compound interest” or “compounded yearly”.',
    example: {
      question: 'What does ₹10,000 become in 3 years at 20% compound interest?',
      steps: [
        '10,000 × 1.2 × 1.2 × 1.2 = 17,280.',
      ],
    },
    mistake: 'This gives the amount, not the interest.',
  },
  'interest/compound/interest': {
    meaning: 'Take the starting money away from the final amount. What is left is the compound interest.',
    why: 'The amount contains your own money plus all the interest it earned.',
    use: 'Use it when the question asks for “compound interest” and not “amount”.',
    example: {
      question: 'What is the compound interest on ₹5,000 for 2 years at 10%?',
      steps: [
        '5,000 × 1.1 × 1.1 = 6,050.',
        '6,050 − 5,000 = 1,050.',
      ],
    },
    mistake: 'Many wrong options are the full amount. Do not stop one step early.',
  },
  'interest/compound/different-rates-each-year': {
    meaning: 'If the rate changes every year, use a different factor for each year and multiply them all.',
    why: 'Each year stands on its own. It takes what is there and grows it by that year’s rate.',
    use: 'Use it when the question gives one rate for the first year and another for the second.',
    example: {
      question: '₹8,000 earns 10% in the first year and 25% in the second, compounded. What does it become?',
      steps: [
        '8,000 × 1.1 × 1.25 = 11,000.',
      ],
    },
    mistake: 'Do not add the rates to get 35%.',
  },
  'interest/compound/squares-and-cubes-to-know': {
    meaning: 'These squares and cubes appear again and again. Knowing them lets you see the rate at once.',
    why: 'If an amount grows to 1.44 times in 2 years, you should think “1.2 × 1.2”, which is 20%.',
    use: 'Use them to find a rate, or to multiply and divide quickly.',
    example: {
      question: 'At what rate does ₹10,000 become ₹12,100 in 2 years?',
      steps: [
        '12,100 ÷ 10,000 = 1.21 = 1.1 × 1.1.',
        'The rate is 10%.',
      ],
    },
    mistake: 'Match the power with the years. 1.331 is for 3 years, not 2.',
  },
  'interest/compound/consecutive-years': {
    meaning: 'From one year to the next, the money grows by just one year’s interest. So compare two neighbouring years.',
    why: 'The earlier amount is the full starting money for that one year. Its growth is simply R%.',
    use: 'Use it when the amounts after, say, 3 and 4 years are given.',
    example: {
      question: 'A deposit is ₹5,500 after 2 years and ₹6,050 after 3 years. What is the rate?',
      steps: [
        '6,050 − 5,500 = 550.',
        '550 ÷ 5,500 × 100 = 10%.',
      ],
    },
    mistake: 'The years must be next to each other. For a gap of 2 years, you need a square root.',
  },
  'interest/compound/equal-yearly-payments': {
    meaning: 'A payment made later is worth less today. So shrink each payment back to today, and together they must equal the loan.',
    why: 'The bank charges interest while it waits. Dividing by the factor removes that interest.',
    use: 'Use it when a loan is repaid in equal yearly payments at compound interest.',
    example: {
      question: 'A loan is repaid in two yearly payments of ₹1,210 at 10%. What was the loan?',
      steps: [
        '1,210 ÷ 1.1 = 1,100.',
        '1,210 ÷ 1.21 = 1,000.',
        '1,100 + 1,000 = 2,100.',
      ],
    },
    mistake: 'Do not just divide the loan by the number of payments. That forgets the interest.',
  },
  'interest/half-yearly/half-yearly': {
    meaning: 'If interest is added every six months, use half the yearly rate and count half-years.',
    why: '10% a year is 5% for six months. One year then has two rounds of interest.',
    use: 'Use it when you see “compounded half-yearly”.',
    example: {
      question: '₹20,000 is kept for 1 year at 20%, compounded half-yearly. What does it become?',
      steps: [
        'Use 10% for 2 periods.',
        '20,000 × 1.1 × 1.1 = 24,200.',
      ],
    },
    mistake: 'Change both things: the rate is halved and the number of periods is doubled.',
  },
  'interest/half-yearly/quarterly': {
    meaning: 'If interest is added every three months, use a quarter of the rate and count quarters.',
    why: 'A year has four quarters. Each earns a fourth of the yearly rate.',
    use: 'Use it when you see “compounded quarterly”.',
    example: {
      question: '₹20,000 is kept for 6 months at 8%, compounded quarterly. What does it become?',
      steps: [
        'Use 2% for 2 periods.',
        '20,000 × 1.02 × 1.02 = 20,808.',
      ],
    },
    mistake: '9 months is 3 quarters, not 9.',
  },
  'interest/half-yearly/why-more-often-pays-more': {
    meaning: 'The more often interest is added, the more you earn, because interest starts earning interest sooner.',
    why: 'At 10% twice in a year, the first ₹10 on every ₹100 earns another ₹1 in the second half.',
    use: 'Use it to compare two banks, or to find the true yearly rate.',
    example: {
      question: 'What yearly rate equals 10% compounded half-yearly?',
      steps: [
        '5 + 5 + 5 × 5 ÷ 100 = 10.25%.',
      ],
    },
    mistake: 'The extra is small. If your answer is far from the yearly rate, check it again.',
  },
  'interest/ci-si/ci-minus-si-1-year': {
    meaning: 'For the first year, simple and compound interest are exactly the same.',
    why: 'Compound interest is “interest on interest”. In the first year there is no earlier interest yet.',
    use: 'Use it to get one year’s interest from a simple interest figure. It then helps you with the second year.',
    example: {
      question: 'For 2 years the simple interest on a sum is ₹600. What is the compound interest for the first year?',
      steps: [
        '600 ÷ 2 = 300.',
        'The first year is the same in both, so it is ₹300.',
      ],
    },
    mistake: 'This is true only if interest is added once a year.',
  },
  'interest/ci-si/ci-minus-si-2-years': {
    meaning: 'For 2 years, compound interest is ahead by just one small thing: interest on the first year’s interest.',
    why: 'The first year’s interest is P × R/100. It earns R% in the second year, which gives P × (R/100)².',
    use: 'Use it when the difference between the two interests for 2 years is given or asked for.',
    example: {
      question: 'What is the difference between the two interests on ₹20,000 for 2 years at 5%?',
      steps: [
        '20,000 × 0.05 × 0.05 = 50.',
      ],
    },
    mistake: 'To find the sum, divide the difference by (R/100)².',
  },
  'interest/ci-si/ci-minus-si-3-years': {
    meaning: 'For 3 years, take the 2-year difference and multiply it by 3 + R/100.',
    why: 'Over three years, three “interest on interest” pieces appear, plus a tiny piece of interest on that.',
    use: 'Use it when the difference for 3 years is given or asked for.',
    example: {
      question: 'What is the difference on ₹10,000 for 3 years at 20%?',
      steps: [
        '10,000 × 0.2 × 0.2 = 400.',
        '400 × 3.2 = 1,280.',
      ],
    },
    mistake: 'Do not forget the R/100 part. Multiplying by 3 alone gives an answer that is slightly too small.',
  },
  'interest/growing/simple-interest': {
    meaning: 'With simple interest, a sum gains the same amount every year. So if it gains itself once in some years, it gains itself again in the same number of years.',
    why: 'The interest is always counted on the first amount. It never speeds up.',
    use: 'Use it for “doubles in 8 years at simple interest, when does it become 4 times?”.',
    example: {
      question: 'A sum doubles in 6 years at simple interest. When does it become 5 times?',
      steps: [
        'It needs to gain 4 times itself.',
        '4 × 6 = 24 years.',
      ],
    },
    mistake: 'To become 5 times, count 4 gains, not 5.',
  },
  'interest/growing/compound-interest': {
    meaning: 'With compound interest, doubling repeats. After every such period the money doubles again: 2, 4, 8, 16 times.',
    why: 'Each period multiplies whatever is there. So the times are equal steps, but the money jumps.',
    use: 'Use it when “doubles” or “3 times” is given with compound interest.',
    example: {
      question: 'A sum becomes 3 times itself in 4 years at compound interest. When does it become 27 times?',
      steps: [
        '27 = 3 × 3 × 3, which is 3 steps.',
        '3 × 4 = 12 years.',
      ],
    },
    mistake: 'Do not use this with simple interest. There it would take much longer.',
  },
  'time-work/together/one-days-work': {
    meaning: 'If a job takes 10 days, then one day finishes 1/10 of it. This is the key to every work question.',
    why: 'The whole job is 1. Spread it evenly over 10 days, and each day gets a tenth.',
    use: 'Use it to turn “days” into “work per day”. Rates can be added, but days cannot.',
    example: {
      question: 'A does a job in 8 days. How much is done in 3 days?',
      steps: [
        'One day does 1/8.',
        '3 × 1/8 = 3/8 of the job.',
      ],
    },
    mistake: 'Never add the days of two people. Working together must take less time, not more.',
  },
  'time-work/together/two-people': {
    meaning: 'For two people, multiply their days and divide by the sum of their days.',
    why: 'Their rates are 1/a and 1/b. Adding them gives (a + b)/ab, and turning that over gives the days.',
    use: 'Use it as a quick method for exactly two people or two pipes.',
    example: {
      question: 'A takes 12 days and B takes 6 days. How long do they take together?',
      steps: [
        '12 × 6 ÷ 18 = 4 days.',
      ],
    },
    mistake: 'It works for two only. For three people, use the LCM method.',
  },
  'time-work/together/lcm-method': {
    meaning: 'Imagine the job as a number of small units. Choose the LCM of the days, so every person does a whole number of units each day.',
    why: 'The size of the job does not matter for the answer. So choose a size that avoids fractions.',
    use: 'Use it in almost every work question, and always when someone leaves or joins.',
    example: {
      question: 'A, B and C take 12, 15 and 20 days. How long do they take together?',
      steps: [
        'Let the job be 60 units.',
        'A does 5, B does 4 and C does 3 a day.',
        '5 + 4 + 3 = 12, and 60 ÷ 12 = 5 days.',
      ],
    },
    mistake: 'Divide the units by the rate, not by the number of people.',
  },
  'time-work/together/three-pairs': {
    meaning: 'If you know the rates of A + B, B + C and C + A, add all three. Everyone is counted twice, so halve it.',
    why: 'A is in two of the pairs, and so are B and C. Half of the sum is therefore A + B + C.',
    use: 'Use it when only pairs are given.',
    example: {
      question: 'A and B take 10 days, B and C 15 days, and A and C 6 days. How long do all three take?',
      steps: [
        'Let the job be 30 units: the pairs do 3, 2 and 5 a day.',
        '3 + 2 + 5 = 10, and half is 5.',
        '30 ÷ 5 = 6 days.',
      ],
    },
    mistake: 'To find one person, subtract the other pair’s rate from the rate of all three.',
  },
  'time-work/together/extra-time-each': {
    meaning: 'If A alone needs x days more than both together, and B alone needs y days more, the time together is the square root of x × y.',
    why: 'Write 1/(t + x) + 1/(t + y) = 1/t. When you simplify it, everything cancels except t² = xy.',
    use: 'Use it when only the extra times are given.',
    example: {
      question: 'A alone takes 9 hours more than A and B together, and B alone takes 4 hours more. How long do they take together?',
      steps: [
        '9 × 4 = 36.',
        '√36 = 6 hours.',
      ],
    },
    mistake: 'x and y are the extra times, not the full times.',
  },
  'time-work/efficiency/twice-as-fast': {
    meaning: 'A person who works twice as fast needs only half the time for the same job.',
    why: 'Speed × time gives the work. If the work is fixed and speed doubles, time must halve.',
    use: 'Use it for “twice as fast”, “three times as good a workman” and similar.',
    example: {
      question: 'A is 4 times as fast as B. B takes 20 days. How long does A take?',
      steps: [
        '20 ÷ 4 = 5 days.',
      ],
    },
    mistake: '“Twice as long” means half as fast. Read whether they speak of time or of speed.',
  },
  'time-work/efficiency/efficiency-a-b': {
    meaning: 'If speeds are in the ratio a : b, the times are in the ratio b : a.',
    why: 'The faster one takes less time. So the ratio flips over.',
    use: 'Use it when a ratio of speeds is given with a difference in days.',
    example: {
      question: 'A and B work in the ratio 5 : 3, and A takes 6 days less than B. How long does A take?',
      steps: [
        'Times are 3 : 5, a gap of 2 parts.',
        '6 ÷ 2 = 3 days for one part.',
        '3 × 3 = 9 days.',
      ],
    },
    mistake: 'Do not use the ratio of speeds directly for the days.',
  },
  'time-work/efficiency/x-percent-more-efficient': {
    meaning: '“A is 25% more efficient than B” means that when B does 100 units, A does 125.',
    why: 'Efficiency is just another word for work per day. A percentage more means a bigger rate.',
    use: 'Use it when a percentage links two workers.',
    example: {
      question: 'A is 60% more efficient than B. B takes 24 days. How long does A take?',
      steps: [
        'A works at 1.6 times B’s rate.',
        '24 ÷ 1.6 = 15 days.',
      ],
    },
    mistake: '60% more efficient does not mean 60% fewer days.',
  },
  'time-work/leaving/work-in-stages': {
    meaning: 'Go step by step. Take the job as LCM units, subtract what is already done, and divide the rest by the rate of those who remain.',
    why: 'Each stage has its own team and its own speed. So work out each stage separately.',
    use: 'Use it when someone leaves, joins late or falls ill in the middle.',
    example: {
      question: 'A takes 10 days and B 15 days. They work together for 4 days, and then A leaves. How long does B need?',
      steps: [
        'Let the job be 30 units: 3 + 2 = 5 a day.',
        '4 × 5 = 20 done, and 30 − 20 = 10 left.',
        '10 ÷ 2 = 5 days.',
      ],
    },
    mistake: 'Check whether the question asks for the remaining days or the total days.',
  },
  'time-work/leaving/someone-leaves-x-days-early': {
    meaning: 'If someone leaves before the end, pretend they stayed. Add the work they would have done, and divide by the full rate.',
    why: 'With the pretend work added, everyone works from start to finish. One simple division is then enough.',
    use: 'Use it for “A leaves 3 days before the work is finished”.',
    example: {
      question: 'A takes 12 days and B 24 days. A leaves 3 days before the end. How long does the job take?',
      steps: [
        'Let the job be 24 units: rates 2 and 1.',
        '24 + 3 × 2 = 30.',
        '30 ÷ 3 = 10 days.',
      ],
    },
    mistake: 'This is for leaving before the end. If A leaves after some days from the start, use the step-by-step method.',
  },
  'time-work/alternate/one-round': {
    meaning: 'When people take turns, find the work done in one full turn. Treat that as one block.',
    why: 'The turns repeat exactly. So instead of counting single days, count whole blocks.',
    use: 'Use it for work on alternate days or alternate hours, and for a helper who comes every third day.',
    example: {
      question: 'A takes 6 days and B takes 12 days, on alternate days. How much is done in 2 days?',
      steps: [
        'Let the job be 12 units.',
        '2 + 1 = 3 units in 2 days.',
      ],
    },
    mistake: 'Look at who starts. It can change the answer.',
  },
  'time-work/alternate/after-the-full-rounds': {
    meaning: 'After the full rounds, a little work is left. Give it to the people one by one, in order.',
    why: 'The last round may not be needed fully. The job might end during someone’s turn.',
    use: 'Use it when the block does not fit exactly into the work.',
    example: {
      question: 'A does 5 units and B does 4 units on alternate days, and the job has 32 units. How long does it take, starting with A?',
      steps: [
        'One round is 5 + 4 = 9 units.',
        '3 rounds do 27 in 6 days, and 32 − 27 = 5 are left.',
        'A does 5 in one day.',
        '6 + 1 = 7 days.',
      ],
    },
    mistake: 'Do not divide 32 by the average of 4.5. That gives a slightly wrong answer.',
  },
  'time-work/alternate/one-step-forward-one-step-back': {
    meaning: 'When progress goes up and then down, the last climb finishes the job. There is no slip after reaching the top.',
    why: 'Near the end, one more forward step is enough. So take that step out first and see how many full rounds you need before it.',
    use: 'Use it for a frog in a well, a monkey on a pole, or one person building while another breaks.',
    example: {
      question: 'A snail climbs 5 m by day and slips 3 m at night, on a 15 m wall. On which day does it reach the top?',
      steps: [
        'Set aside the last climb: 15 − 5 = 10.',
        'It gains 5 − 3 = 2 m a day, and 10 ÷ 2 = 5 days.',
        'It gets there on day 5 + 1 = 6.',
      ],
    },
    mistake: 'Dividing 15 by 2 gives 7.5, which is too many days.',
  },
  'time-work/men-days/man-days-rule': {
    meaning: 'Multiply men, days and hours to get the total effort. For the same work, the effort is the same.',
    why: 'One man working one hour is one unit of effort. A wall needs a fixed number of such units, however you arrange them.',
    use: 'Use it when men, days, hours or the size of the work change.',
    example: {
      question: '12 men working 8 hours a day finish a job in 10 days. How long do 16 men take, working 6 hours a day?',
      steps: [
        '12 × 8 × 10 = 960.',
        '16 × 6 = 96.',
        '960 ÷ 96 = 10 days.',
      ],
    },
    mistake: 'If the work is twice as big, the effort must double as well. That is what W is for.',
  },
  'time-work/men-days/more-workers': {
    meaning: 'More hands finish the same work sooner. If the men double, the days halve.',
    why: 'Men × days is fixed for the same job. When one goes up, the other must come down.',
    use: 'Use it as a quick check: decide first whether your answer should be bigger or smaller.',
    example: {
      question: '15 men take 12 days. How long do 20 men take?',
      steps: [
        '15 × 12 = 180.',
        '180 ÷ 20 = 9 days.',
      ],
    },
    mistake: 'It holds only if the work is the same and everyone works at the same speed.',
  },
  'time-work/men-days/men-and-women': {
    meaning: 'You cannot add men and boys directly. First find how many boys equal one man, and change everybody into boys.',
    why: 'A man and a boy may do different amounts each day. Using one kind of worker makes them countable.',
    use: 'Use it for “4 men or 6 women” and for groups with men, women and boys.',
    example: {
      question: '3 men or 5 women do a job in 12 days. How long do 6 men and 5 women take?',
      steps: [
        '6 men are 2 of the first group, and 5 women are 1 more.',
        '2 + 1 = 3 groups.',
        '12 ÷ 3 = 4 days.',
      ],
    },
    mistake: '“4 men or 6 women” means either group alone. “And” means both together.',
  },
  'time-work/men-days/food-for-people': {
    meaning: 'Food for 40 people for 20 days is 800 “person-days” of food. New people only change how fast it is eaten.',
    why: 'Each person eats one day’s share a day. The store is a fixed number of shares.',
    use: 'Use it for camps, forts and hostels where people join or leave.',
    example: {
      question: 'Food lasts 60 people for 25 days. After 5 days, 15 people leave. How long will the rest last?',
      steps: [
        '60 × 20 = 1,200 person-days are left.',
        '60 − 15 = 45 people.',
        '1,200 ÷ 45 = 26 2/3 days.',
      ],
    },
    mistake: 'First subtract the days that have passed.',
  },
  'time-work/wages/same-days': {
    meaning: 'If people work together for the same days, pay them in the ratio of their speeds.',
    why: 'The one who works faster does more of the job. Wages are for work done, not for time spent.',
    use: 'Use it when all of them start and finish together.',
    example: {
      question: 'A takes 6 days and B takes 12 days. They finish a job together for ₹1,800. What is A’s share?',
      steps: [
        'Their rates are 2 : 1.',
        '1,800 × 2 ÷ 3 = 1,200.',
      ],
    },
    mistake: 'Do not use the ratio of days, 6 : 12. That would pay the slower one more.',
  },
  'time-work/wages/different-days': {
    meaning: 'If they work for different numbers of days, find the part of the job each one did. Pay in that ratio.',
    why: 'Work done is rate × days. A slower person who works longer can still earn more.',
    use: 'Use it when someone leaves early, or when a third person helps.',
    example: {
      question: 'A can do a job in 10 days and works for 4 days. B finishes the rest. They get ₹3,000. What is A’s share?',
      steps: [
        'A does 4/10 of the job.',
        '3,000 × 4 ÷ 10 = 1,200.',
      ],
    },
    mistake: 'Find the share of the work first. The days alone do not decide the pay.',
  },
  'pipes-cisterns/filling/rate-of-a-pipe': {
    meaning: 'A pipe is just a worker who fills a tank. If it needs 6 hours, it fills 1/6 each hour.',
    why: 'The full tank is 1. Spread evenly over 6 hours, each hour gives a sixth.',
    use: 'Use it to turn hours into a rate, so that pipes can be added or subtracted.',
    example: {
      question: 'A pipe fills a tank in 12 hours. How much is full after 5 hours?',
      steps: [
        'One hour fills 1/12.',
        '5 × 1/12 = 5/12 of the tank.',
      ],
    },
    mistake: 'Hours cannot be added. Only the rates can.',
  },
  'pipes-cisterns/filling/two-pipes': {
    meaning: 'Two pipes together take the product of their times ÷ the sum of their times.',
    why: 'It is the work formula again: 1/a + 1/b turned upside down.',
    use: 'Use it for exactly two filling pipes that are open together.',
    example: {
      question: 'Pipes fill a tank in 20 and 5 hours. How long do they take together?',
      steps: [
        '20 × 5 ÷ 25 = 4 hours.',
      ],
    },
    mistake: 'If one of them is a drain, use a minus sign. If there are three pipes, use the LCM.',
  },
  'pipes-cisterns/filling/lcm-method': {
    meaning: 'Imagine a tank that holds as many units as the LCM of the times. Then every pipe fills a whole number of units each hour.',
    why: 'The real size of the tank does not change the time. A friendly size keeps the fractions away.',
    use: 'Use it in almost every pipe question, above all with three pipes or a drain.',
    example: {
      question: 'Pipes fill a tank in 8, 12 and 24 hours. How long do they take together?',
      steps: [
        'Let the tank hold 24 units.',
        '3 + 2 + 1 = 6 units an hour.',
        '24 ÷ 6 = 4 hours.',
      ],
    },
    mistake: 'Write each pipe’s rate next to its name before you add.',
  },
  'pipes-cisterns/emptying/net-rate': {
    meaning: 'Add what comes in, and subtract what goes out. The result is what the tank really gains each hour.',
    why: 'Water flows in and out at the same moment. Only the difference stays in the tank.',
    use: 'Use it whenever a drain or an outlet is open with filling pipes.',
    example: {
      question: 'Pipes fill a tank in 6 and 12 hours, and a drain empties it in 8 hours. All are open. How long does it take?',
      steps: [
        'Let the tank hold 24 units.',
        '4 + 2 − 3 = 3 units an hour.',
        '24 ÷ 3 = 8 hours.',
      ],
    },
    mistake: 'If the pipes open at different times, first work out how much is already in the tank.',
  },
  'pipes-cisterns/emptying/full-tank': {
    meaning: 'If the drain is faster than the inlet, the water level goes down. A full tank will then become empty.',
    why: 'The net rate is negative, so the tank loses that much every hour.',
    use: 'Use it when a full tank has both an inlet and a drain open.',
    example: {
      question: 'An inlet fills a tank in 20 hours and a drain empties it in 12. The full tank has both open. When is it empty?',
      steps: [
        'Let the tank hold 60 units.',
        '5 − 3 = 2 units go out each hour.',
        '60 ÷ 2 = 30 hours.',
      ],
    },
    mistake: 'Such a tank can never fill up. If the question asks for filling time, check your signs.',
  },
  'pipes-cisterns/leak/leak-alone': {
    meaning: 'If a tank usually fills in a hours but takes b hours with a leak, the leak alone would empty it in ab ÷ (b − a) hours.',
    why: 'The leak’s rate is 1/a − 1/b. Put over a common bottom and turned upside down, it becomes this formula.',
    use: 'Use it when the normal time and the slower time are both given.',
    example: {
      question: 'A tank fills in 6 hours but takes 8 with a leak. How long would the leak take to empty it?',
      steps: [
        '6 × 8 ÷ 2 = 24 hours.',
      ],
    },
    mistake: 'If you are given the extra time, such as “2 hours more”, add it first to get b.',
  },
  'pipes-cisterns/leak/leak-rate': {
    meaning: 'The leak’s speed is the speed you should have minus the speed you really have.',
    why: 'The pipe brings in the full amount. Whatever is missing has escaped through the leak.',
    use: 'Use it when litres are given, when there are two leaks, or when you know a leak’s time.',
    example: {
      question: 'A tap brings 10 litres a minute, but a tank gains only 7. How much does the leak lose in an hour?',
      steps: [
        '10 − 7 = 3 litres a minute.',
        '3 × 60 = 180 litres.',
      ],
    },
    mistake: 'Keep the units the same. Do not mix litres per minute with tanks per hour.',
  },
  'pipes-cisterns/closing/before-and-after-closing': {
    meaning: 'First find how much is filled before the pipe is closed. The pipes that remain then fill the rest at their own rate.',
    why: 'Before and after closing are two separate stages, each with its own speed.',
    use: 'Use it when a pipe is closed, blocked or opened after some time.',
    example: {
      question: 'Pipes fill a tank in 10 and 15 minutes. Both run for 3 minutes, and then the first is closed. How much longer does it take?',
      steps: [
        'Let the tank hold 30 units: 3 + 2 = 5 a minute.',
        '3 × 5 = 15 filled, and 15 are left.',
        '15 ÷ 2 = 7.5 minutes.',
      ],
    },
    mistake: 'Read whether they ask for the extra time or the total time.',
  },
  'pipes-cisterns/closing/closed-x-minutes-early': {
    meaning: 'If the total time is fixed, one pipe runs for the whole time. Find its share. The other pipe must have filled what is missing.',
    why: 'The pipe that never closes is easy to work out. The remainder tells you how long the other one was open.',
    use: 'Use it for “after how many minutes should B be closed so that the tank fills in 30 minutes”.',
    example: {
      question: 'A fills a tank in 40 minutes and B in 20 minutes. When should B be closed to fill the tank in 24 minutes?',
      steps: [
        'A alone fills 24 ÷ 40 = 0.6 of it.',
        'B must fill 0.4 of it.',
        '0.4 × 20 = 8 minutes.',
      ],
    },
    mistake: 'The answer is the time B stays open, counted from the start.',
  },
  'pipes-cisterns/alternate/one-round': {
    meaning: 'If pipes are opened in turn, add up what one full round puts in. Then count the rounds.',
    why: 'Every round is the same, so it can be treated as a single step.',
    use: 'Use it for “opened for one hour each in turn”.',
    example: {
      question: 'Pipes fill a tank in 6 and 12 hours. They are opened for one hour each in turn. How long does it take?',
      steps: [
        'Let the tank hold 12 units: 2 + 1 = 3 in 2 hours.',
        '12 ÷ 3 = 4 rounds.',
        '4 × 2 = 8 hours.',
      ],
    },
    mistake: 'If the rounds do not fit exactly, finish the rest pipe by pipe, in order.',
  },
  'pipes-cisterns/alternate/with-a-drain': {
    meaning: 'When one of the pipes is a drain, the tank gets full during a filling turn, not at the end of a round.',
    why: 'The filling pipe pushes the level up to the top before the drain gets its next turn.',
    use: 'Use it when a filling pipe and a drain take turns.',
    example: {
      question: 'A pipe adds 4 units in one hour, and a drain then removes 1 in the next. The tank holds 16. When is it full?',
      steps: [
        'Set aside the last filling: 16 − 4 = 12.',
        'Each round adds 4 − 1 = 3, so 12 ÷ 3 = 4 rounds, or 8 hours.',
        '8 + 1 = 9 hours.',
      ],
    },
    mistake: 'Dividing 16 by 3 ignores the last filling and gives a wrong answer.',
  },
  'speed-distance-trains/basics/distance': {
    meaning: 'Speed is how far you go in one hour. Multiply it by the hours, and you have the distance.',
    why: 'At 60 km/h you cover 60 km every hour. In 3 hours that is 60 three times.',
    use: 'Use it everywhere. Cover the one you want: D = S × T, S = D ÷ T, T = D ÷ S.',
    example: {
      question: 'A car covers 260 km in 4 hours. How far does it go in 7 hours at the same speed?',
      steps: [
        '260 ÷ 4 = 65 km/h.',
        '65 × 7 = 455 km.',
      ],
    },
    mistake: 'Keep the units together: km with hours, metres with seconds.',
  },
  'speed-distance-trains/basics/km-h-to-m-s': {
    meaning: 'To change km/h into m/s, multiply by 5/18.',
    why: '1 km is 1,000 m and 1 hour is 3,600 seconds. 1,000/3,600 becomes 5/18.',
    use: 'Use it in train questions, where lengths are in metres and times are in seconds.',
    example: {
      question: 'What is 108 km/h in m/s?',
      steps: [
        '108 ÷ 18 = 6.',
        '6 × 5 = 30 m/s.',
      ],
    },
    mistake: 'The number must get smaller: 36 km/h is only 10 m/s. Use that as a check.',
  },
  'speed-distance-trains/basics/m-s-to-km-h': {
    meaning: 'To change m/s into km/h, multiply by 18/5.',
    why: 'It is the same change done backwards, so the fraction is turned over.',
    use: 'Use it when you found a speed in m/s but the options are in km/h.',
    example: {
      question: 'What is 35 m/s in km/h?',
      steps: [
        '35 ÷ 5 = 7.',
        '7 × 18 = 126 km/h.',
      ],
    },
    mistake: 'The number must get bigger here.',
  },
  'speed-distance-trains/basics/same-distance': {
    meaning: 'For the same distance, the faster one takes less time. If speeds are 3 : 4, times are 4 : 3.',
    why: 'Speed × time is the fixed distance. When one goes up, the other goes down in the same proportion.',
    use: 'Use it when two people cover the same distance, or the same person goes at two speeds.',
    example: {
      question: 'Two cars go at 60 and 80 km/h over the same road. The slower takes 8 hours. How long does the faster take?',
      steps: [
        'Speeds are 3 : 4, so times are 4 : 3.',
        '8 ÷ 4 × 3 = 6 hours.',
      ],
    },
    mistake: 'If the time is the same instead, distances are in the same ratio as the speeds.',
  },
  'speed-distance-trains/average/average-speed': {
    meaning: 'Average speed is the whole distance divided by the whole time, including any stops.',
    why: 'It is the one steady speed that would have taken you the same distance in the same time.',
    use: 'Use it in every average speed question. The other rules are only short cuts for this one.',
    example: {
      question: 'A bus covers 100 km in 2 hours and then 140 km in 4 hours. What is its average speed?',
      steps: [
        '100 + 140 = 240 km.',
        '2 + 4 = 6 hours.',
        '240 ÷ 6 = 40 km/h.',
      ],
    },
    mistake: 'Resting time counts as time.',
  },
  'speed-distance-trains/average/two-equal-distances': {
    meaning: 'For going and coming back over the same road, use 2xy ÷ (x + y).',
    why: 'You spend more time at the slower speed, so the average is pulled towards the slower one.',
    use: 'Use it for a return trip, or for two equal halves of a distance.',
    example: {
      question: 'A man drives to a town at 20 km/h and returns at 30 km/h. What is his average speed?',
      steps: [
        '2 × 20 × 30 ÷ 50 = 24 km/h.',
      ],
    },
    mistake: 'For three equal parts, this formula does not work. Take a sample distance instead.',
  },
  'speed-distance-trains/average/two-equal-times': {
    meaning: 'If you drive for equal times at two speeds, the average is simply half of their sum.',
    why: 'Each speed is used for the same number of hours, so neither counts more.',
    use: 'Use it only when the question says equal time, such as “half of the time”.',
    example: {
      question: 'A car runs at 50 km/h for 2 hours and at 70 km/h for 2 hours. What is the average?',
      steps: [
        '(50 + 70) ÷ 2 = 60 km/h.',
      ],
    },
    mistake: '“Half of the distance” and “half of the time” are different. Read that word twice.',
  },
  'speed-distance-trains/average/why-not-the-plain-average': {
    meaning: 'When the distances are equal, the plain average of the speeds is always too high.',
    why: 'The slow part eats up more hours. So the slow speed counts for more.',
    use: 'Remember it when an option equals the plain average. That option is usually the trap.',
    example: {
      question: 'Is the average of 40 and 60 km/h over equal distances 50 km/h?',
      steps: [
        '2 × 40 × 60 ÷ 100 = 48.',
        'It is 48 km/h, not 50.',
      ],
    },
    mistake: 'If the time for the first half is already used up, no speed can save the average.',
  },
  'speed-distance-trains/late-early/speed-becomes-a-b-of-usual': {
    meaning: 'If you go at 3/4 of your usual speed, you need 4/3 of your usual time.',
    why: 'The distance is the same, so speed and time are upside-down fractions of each other.',
    use: 'Use it when only a fraction of the usual speed and the delay are given.',
    example: {
      question: 'At 4/5 of the usual speed, Riya is 12 minutes late. What is her usual time?',
      steps: [
        'The time becomes 5/4 of usual, so 1/4 of it is extra.',
        '12 × 4 = 48 minutes.',
      ],
    },
    mistake: 'The delay is a part of the usual time, not of the new time.',
  },
  'speed-distance-trains/late-early/late-by-x-early-by-y': {
    meaning: 'One speed makes you late and another makes you early. The full gap between the two arrivals is late + early.',
    why: 'The slower trip takes that much longer over the same road. The formula turns this gap back into a distance.',
    use: 'Use it when two speeds are given, with minutes late and minutes early.',
    example: {
      question: 'At 6 km/h a boy is 10 minutes late, and at 8 km/h he is 5 minutes early. How far is the school?',
      steps: [
        '10 + 5 = 15 minutes, which is 0.25 hour.',
        '6 × 8 ÷ 2 × 0.25 = 6 km.',
      ],
    },
    mistake: 'If both are late, subtract the minutes. Always change minutes to hours.',
  },
  'speed-distance-trains/late-early/stops-in-an-hour': {
    meaning: 'Stops make a bus cover less in an hour. The distance it loses, at its full speed, tells you how long it stood still.',
    why: 'Take one hour. Without stops it would have covered the full distance. The missing kilometres are the stopping time.',
    use: 'Use it for “how many minutes does the train stop per hour”.',
    example: {
      question: 'A bus runs at 60 km/h without stops and 45 km/h with stops. How long does it stop in each hour?',
      steps: [
        '60 − 45 = 15 km are lost.',
        '15 ÷ 60 × 60 = 15 minutes.',
      ],
    },
    mistake: 'Divide by the speed without stops, not the one with stops.',
  },
  'speed-distance-trains/late-early/meeting-the-car-early': {
    meaning: 'If a car meets someone on the way and turns back, it skips the last piece of road twice: once going and once coming.',
    why: 'Both skipped pieces are the same length, so each saves half of the total time.',
    use: 'Use it in the puzzle where a person walks to meet the car and they get home early.',
    example: {
      question: 'A car gets home 30 minutes early because it met its passenger on the way. How much earlier than usual did they meet?',
      steps: [
        'The saving is for two equal pieces of road.',
        '30 ÷ 2 = 15 minutes.',
      ],
    },
    mistake: 'The walker started earlier than usual too. Add that time to find how long they walked.',
  },
  'speed-distance-trains/trains/pole-or-person': {
    meaning: 'To pass a pole, a train must move its own full length.',
    why: 'The pole is a point. The engine reaches it first, and the last coach leaves it one train length later.',
    use: 'Use it for a pole, a tree, a signal or a standing person.',
    example: {
      question: 'A 240 m train runs at 54 km/h. How long does it take to pass a pole?',
      steps: [
        '54 × 5 ÷ 18 = 15 m/s.',
        '240 ÷ 15 = 16 seconds.',
      ],
    },
    mistake: 'Change km/h into m/s first, since the length is in metres.',
  },
  'speed-distance-trains/trains/platform-or-bridge': {
    meaning: 'To cross a platform, the train must cover the platform and its own length.',
    why: 'Crossing starts when the engine enters and ends when the last coach leaves. In that time the engine has moved platform + train.',
    use: 'Use it for platforms, bridges and tunnels.',
    example: {
      question: 'A 150 m train crosses a 250 m bridge at 72 km/h. How long does it take?',
      steps: [
        '72 × 5 ÷ 18 = 20 m/s.',
        '150 + 250 = 400 m.',
        '400 ÷ 20 = 20 seconds.',
      ],
    },
    mistake: 'Forgetting the train’s own length is the commonest mistake.',
  },
  'speed-distance-trains/trains/pole-and-platform-times': {
    meaning: 'Compare the two crossings. The extra seconds are spent only on the extra metres.',
    why: 'In both cases the train covers its own length. That part cancels when you subtract.',
    use: 'Use it when a pole and a platform, or two platforms, are given with their times.',
    example: {
      question: 'A train passes a pole in 8 seconds and a 180 m platform in 20 seconds. How long is it?',
      steps: [
        '20 − 8 = 12 seconds for 180 m.',
        '180 ÷ 12 = 15 m/s.',
        '15 × 8 = 120 m.',
      ],
    },
    mistake: 'Do not divide the platform length by the full crossing time.',
  },
  'speed-distance-trains/trains/whole-train-inside': {
    meaning: 'The whole train is inside a tunnel only after its tail has entered and before its engine comes out.',
    why: 'When the tail enters, the engine is already one train length in. So it has only tunnel − train left to run.',
    use: 'Use it when the question asks how long the train is “completely inside” or “not visible”.',
    example: {
      question: 'A 100 m train at 25 m/s goes through a 600 m tunnel. How long is it completely inside?',
      steps: [
        '600 − 100 = 500 m.',
        '500 ÷ 25 = 20 seconds.',
      ],
    },
    mistake: 'Crossing completely uses a plus sign. Completely inside uses a minus sign.',
  },
  'speed-distance-trains/relative/opposite-directions': {
    meaning: 'When two move towards each other, or away from each other in opposite directions, add their speeds.',
    why: 'Both help to close the gap. If one covers 40 km and the other 60 km in an hour, the gap shrinks by 100 km.',
    use: 'Use it for trains from two stations, or people walking towards each other.',
    example: {
      question: 'Two cars are 270 km apart and drive towards each other at 40 and 50 km/h. When do they meet?',
      steps: [
        '40 + 50 = 90 km/h.',
        '270 ÷ 90 = 3 hours.',
      ],
    },
    mistake: 'If one starts earlier, first take off the distance it covers alone.',
  },
  'speed-distance-trains/relative/same-direction': {
    meaning: 'When two move in the same direction, subtract their speeds. Only the difference closes the gap.',
    why: 'The one in front keeps running away. Each hour the faster one gains only the extra kilometres.',
    use: 'Use it for police and thief, a late start, or one train overtaking another.',
    example: {
      question: 'A bus is 40 km ahead and moves at 50 km/h. A car follows at 70 km/h. When does it catch the bus?',
      steps: [
        '70 − 50 = 20 km/h.',
        '40 ÷ 20 = 2 hours.',
      ],
    },
    mistake: 'Find the head start in km first. It is speed × the time the first one had alone.',
  },
  'speed-distance-trains/relative/two-trains-crossing': {
    meaning: 'For two trains to cross each other fully, together they must cover both their lengths.',
    why: 'Crossing starts when the engines meet and ends when the last coaches part. In between, both lengths pass by.',
    use: 'Use it whenever two trains cross, in either direction.',
    example: {
      question: 'Trains of 120 m and 180 m run towards each other at 25 and 35 m/s. How long do they take to cross?',
      steps: [
        '120 + 180 = 300 m.',
        '25 + 35 = 60 m/s.',
        '300 ÷ 60 = 5 seconds.',
      ],
    },
    mistake: 'If a person sits in one train and watches the other, use only the other train’s length.',
  },
  'speed-distance-trains/relative/after-they-meet': {
    meaning: 'Two trains meet and go on. The one that needs less time afterwards is the faster one. The ratio of speeds is the root of the times, crossed over.',
    why: 'After the meeting, each covers the road the other has just finished. Comparing the two gives a square, so a square root appears.',
    use: 'Use it when the times after the meeting are given.',
    example: {
      question: 'After meeting, A needs 4 hours and B needs 9 hours to finish. What is the ratio of their speeds?',
      steps: [
        '√9 = 3 goes to A.',
        '√4 = 2 goes to B.',
        'The ratio is 3 : 2.',
      ],
    },
    mistake: 'The times cross over. A gets the root of B’s time.',
  },
  'speed-distance-trains/races/a-beats-b-by-x-m': {
    meaning: '“A beats B by 20 m” means that when A finishes, B is still 20 m behind.',
    why: 'Both have run for the same time. So their distances are in the ratio of their speeds.',
    use: 'Use it in every race question. Write how far each has run at the moment the winner finishes.',
    example: {
      question: 'In a 400 m race, A beats B by 40 m. What is the ratio of their speeds?',
      steps: [
        'B has run 400 − 40 = 360 m.',
        '400 : 360 = 10 : 9.',
      ],
    },
    mistake: 'If A gives B a start, B simply has less to run. Do not treat it as extra speed.',
  },
  'speed-distance-trains/races/first-meeting-on-a-track': {
    meaning: 'On a circular track, two runners meet when the faster one has gained a full lap, or when together they have covered one lap.',
    why: 'In opposite directions they share one lap between them. In the same direction the faster must catch up from behind by a whole lap.',
    use: 'Use it for the first time they meet anywhere on the track.',
    example: {
      question: 'Two boys run around a 300 m track in the same direction at 7 and 5 m/s. When do they first meet?',
      steps: [
        '7 − 5 = 2 m/s.',
        '300 ÷ 2 = 150 seconds.',
      ],
    },
    mistake: 'Opposite direction: add. Same direction: subtract.',
  },
  'speed-distance-trains/races/meeting-at-the-start': {
    meaning: 'To meet at the starting point, each must finish whole laps. So take the LCM of the lap times.',
    why: 'A runner is at the start only after 1, 2, 3 … full laps. All are there together at a common multiple.',
    use: 'Use it when the question says “together at the starting point again”.',
    example: {
      question: 'Two runners take 40 and 60 seconds for a lap. When are they together at the start again?',
      steps: [
        'The LCM of 40 and 60 is 120.',
        'It takes 120 seconds.',
      ],
    },
    mistake: 'Meeting anywhere on the track usually happens earlier than this.',
  },
  'boats-streams/basics/downstream': {
    meaning: 'Going with the flow, the river carries you too. So add the speed of the stream.',
    why: 'The water moves forward under the boat, like walking on a moving belt in the same direction.',
    use: 'Use it when the boat goes downstream, or “with the current”.',
    example: {
      question: 'A boat does 14 km/h in still water and the stream flows at 3 km/h. How fast does it go downstream?',
      steps: [
        '14 + 3 = 17 km/h.',
      ],
    },
    mistake: 'The speed “in still water” is the boat alone, without any help.',
  },
  'boats-streams/basics/upstream': {
    meaning: 'Going against the flow, the river pushes you back. So subtract the speed of the stream.',
    why: 'Each hour the boat moves forward, but the water carries it back a little.',
    use: 'Use it when the boat goes upstream, or “against the current”.',
    example: {
      question: 'A boat does 14 km/h in still water and the stream flows at 3 km/h. How fast does it go upstream?',
      steps: [
        '14 − 3 = 11 km/h.',
      ],
    },
    mistake: 'If the engine stops, the boat drifts downstream at the speed of the stream.',
  },
  'boats-streams/basics/boat-in-still-water': {
    meaning: 'The boat’s own speed is exactly halfway between its downstream and upstream speeds.',
    why: 'One has the stream added and the other has it taken away. When you add the two, the stream cancels.',
    use: 'Use it when both speeds are known and the boat’s speed is asked for.',
    example: {
      question: 'A boat does 20 km/h downstream and 12 km/h upstream. What is its speed in still water?',
      steps: [
        '(20 + 12) ÷ 2 = 16 km/h.',
      ],
    },
    mistake: 'Turn distances and times into speeds first. Do not average the times.',
  },
  'boats-streams/basics/stream': {
    meaning: 'The stream’s speed is half the gap between the downstream and upstream speeds.',
    why: 'Downstream is boat + stream and upstream is boat − stream. The gap contains the stream twice.',
    use: 'Use it when the speed of the river, the current or the wind is asked for.',
    example: {
      question: 'A boat does 20 km/h downstream and 12 km/h upstream. How fast is the stream?',
      steps: [
        '(20 − 12) ÷ 2 = 4 km/h.',
      ],
    },
    mistake: 'Do not forget to halve. 8 is a very common wrong option.',
  },
  'boats-streams/time-distance/downstream-time': {
    meaning: 'Going downstream, divide the distance by boat + stream.',
    why: 'It is just time = distance ÷ speed, with the downstream speed.',
    use: 'Use it for any trip with the current.',
    example: {
      question: 'A boat does 9 km/h in a 3 km/h stream. How long does it take to go 60 km downstream?',
      steps: [
        '9 + 3 = 12 km/h.',
        '60 ÷ 12 = 5 hours.',
      ],
    },
    mistake: 'Find the correct speed first. Do not divide by 9.',
  },
  'boats-streams/time-distance/upstream-time': {
    meaning: 'Going upstream, divide the distance by boat − stream.',
    why: 'The stream slows you down, so the same distance takes longer.',
    use: 'Use it for any trip against the current.',
    example: {
      question: 'A boat does 9 km/h in a 3 km/h stream. How long does it take to go 60 km upstream?',
      steps: [
        '9 − 3 = 6 km/h.',
        '60 ÷ 6 = 10 hours.',
      ],
    },
    mistake: 'The upstream time must be longer than the downstream time. If it is not, you swapped them.',
  },
  'boats-streams/time-distance/floating-objects': {
    meaning: 'A hat in the water does not row. It moves only as fast as the stream.',
    why: 'Seen from the water, the hat stands still. So if you row away from it for 15 minutes, you need 15 minutes to row back to it.',
    use: 'Use it for a lost hat, a bottle, or a boat whose engine has failed.',
    example: {
      question: 'A bottle floats 6 km in 2 hours. How fast is the stream?',
      steps: [
        'The bottle moves with the water.',
        '6 ÷ 2 = 3 km/h.',
      ],
    },
    mistake: 'Do not use the boat’s speed for something that is only floating.',
  },
  'boats-streams/round-trip/total-time': {
    meaning: 'A round trip has two different speeds. Find the time each way and add them.',
    why: 'The distance is the same both ways, but the river helps once and hinders once.',
    use: 'Use it for “goes and comes back” when the total time is given or asked for.',
    example: {
      question: 'A boat does 9 km/h in a 3 km/h stream. How long does it take to go 36 km and return?',
      steps: [
        'Down: 36 ÷ 12 = 3 hours.',
        'Up: 36 ÷ 6 = 6 hours.',
        '3 + 6 = 9 hours.',
      ],
    },
    mistake: 'Add stopping time if the boat halts somewhere.',
  },
  'boats-streams/round-trip/total-time-one-step': {
    meaning: 'This gives the total time for a round trip in a single step.',
    why: 'Add D/(b + s) and D/(b − s) over a common bottom. The s on top cancels, leaving 2Db.',
    use: 'Use it to find the distance quickly when the total time is known.',
    example: {
      question: 'A boat does 5 km/h in a 1 km/h stream. A round trip takes 5 hours. How far away is the place?',
      steps: [
        '5 × 5 − 1 × 1 = 24.',
        'Time is 2 × D × 5 ÷ 24 = 5 hours, so D = 5 × 24 ÷ 10.',
        '5 × 24 ÷ 10 = 12 km.',
      ],
    },
    mistake: 'D is the distance one way, not both ways.',
  },
  'boats-streams/round-trip/average-speed': {
    meaning: 'This is the average speed for going and coming back on a river.',
    why: 'It comes from 2D ÷ total time. It is always a little less than the boat’s speed in still water.',
    use: 'Use it when the distance is not given at all.',
    example: {
      question: 'A boat does 8 km/h in a 4 km/h stream. What is its average speed for a round trip?',
      steps: [
        '8 × 8 − 4 × 4 = 48.',
        '48 ÷ 8 = 6 km/h.',
      ],
    },
    mistake: 'The river does not “cancel out” on a round trip. It always costs you time.',
  },
  'boats-streams/ratios/upstream-takes-k-times-as-long': {
    meaning: 'If upstream takes k times as long, then boat : stream is (k + 1) : (k − 1).',
    why: 'The speeds are k : 1. The boat is half their sum and the stream is half their difference.',
    use: 'Use it for “takes twice as long to go upstream as downstream”.',
    example: {
      question: 'A boat takes 3 times as long upstream as downstream. The stream flows at 4 km/h. How fast is the boat?',
      steps: [
        'boat : stream = (3 + 1) : (3 − 1), which is 2 : 1.',
        '4 × 2 = 8 km/h.',
      ],
    },
    mistake: 'k compares the times. The speeds are the other way round.',
  },
  'boats-streams/ratios/two-different-trips': {
    meaning: 'When two trips are described, call the two speeds u (up) and d (down). Each trip gives one equation.',
    why: 'Each trip’s time is distance ÷ speed. Two trips give two facts, and two facts are enough for two unknowns.',
    use: 'Use it for “30 km up and 44 km down in 10 hours, 40 km up and 55 km down in 13 hours”.',
    example: {
      question: 'A boat goes 12 km up and 40 km down in 7 hours, and 16 km up and 30 km down in 7 hours. How fast is the stream?',
      steps: [
        'Try 4 up and 10 down: 12 ÷ 4 = 3 and 40 ÷ 10 = 4, which is 7 hours.',
        'Test the second trip: 16 ÷ 4 = 4 and 30 ÷ 10 = 3, which is 7 hours again.',
        'The stream is (10 − 4) ÷ 2 = 3 km/h.',
      ],
    },
    mistake: 'In the exam, try speeds that divide the distances exactly. It is faster than solving the equations.',
  },
  'permutation-combination/counting/and-means-multiply': {
    meaning: 'If one step can be done in 4 ways and the next in 3 ways, the two together can be done in 4 × 3 ways.',
    why: 'Each choice in the first step opens up all the choices of the second. Imagine 4 doors, and behind each of them 3 more.',
    use: 'Use it when you do one thing and then another: letters then digits, shirt then trousers.',
    example: {
      question: 'A lock has 2 letters from A to F and then 1 digit. Letters may repeat. How many codes are there?',
      steps: [
        '6 × 6 × 10 = 360.',
      ],
    },
    mistake: '“And then” means multiply. “Or” means add.',
  },
  'permutation-combination/counting/or-means-add': {
    meaning: 'If something can happen in separate ways that cannot happen together, add the counts.',
    why: 'The cases do not overlap, so counting each and adding misses nothing and repeats nothing.',
    use: 'Use it for “or”, or when you split a hard question into cases.',
    example: {
      question: 'A student picks one book from 5 novels or 4 comics. How many choices are there?',
      steps: [
        '5 + 4 = 9.',
      ],
    },
    mistake: 'If the cases overlap, subtract the common part.',
  },
  'permutation-combination/counting/leading-zero': {
    meaning: 'A number cannot begin with 0. So the first place has one choice fewer.',
    why: '0452 is really 452, a three-digit number. So it must not be counted as a four-digit one.',
    use: 'Use it whenever 0 is one of the digits.',
    example: {
      question: 'How many 3-digit numbers can be made from 0, 1, 2, 3 without repeating?',
      steps: [
        'First place: 3 choices.',
        'Then 3 and 2 choices are left.',
        '3 × 3 × 2 = 18.',
      ],
    },
    mistake: 'For PIN codes and passwords, 0 at the front is allowed.',
  },
  'permutation-combination/counting/restricted-place-first': {
    meaning: 'If a place has a condition, fill that place first. Fill the free places afterwards.',
    why: 'If you leave the strict place for last, its choices may already be used up.',
    use: 'Use it for even or odd numbers, numbers divisible by 5, or a person who must sit in one seat.',
    example: {
      question: 'How many 3-digit even numbers can be made from 1, 2, 3, 4, 5, 6 without repeating?',
      steps: [
        'Last digit: 2, 4 or 6, so 3 choices.',
        'The other two places: 5 and 4 choices.',
        '3 × 5 × 4 = 60.',
      ],
    },
    mistake: 'If both the first and the last place have conditions, look at the cases with 0 separately.',
  },
  'permutation-combination/counting/sum-of-all-the-numbers': {
    meaning: 'When every arrangement of some digits is added up, each digit visits every place equally often.',
    why: 'With 4 digits there are 24 numbers, so each digit sits 6 times in the ones place, 6 times in the tens, and so on.',
    use: 'Use it for “find the sum of all numbers formed with the digits …”.',
    example: {
      question: 'What is the sum of all 3-digit numbers formed with 1, 2 and 3, each used once?',
      steps: [
        'Digits add up to 6, and each visits a place 2! = 2 times.',
        '6 × 2 × 111 = 1,332.',
      ],
    },
    mistake: 'It does not work directly when 0 is one of the digits.',
  },
  'permutation-combination/words/all-different': {
    meaning: 'n different things can be placed in a row in n! ways. That means n × (n − 1) × … × 1.',
    why: 'The first place has n choices, the next has one fewer, and so on until one thing is left.',
    use: 'Use it for words with all different letters, or people standing in a line.',
    example: {
      question: 'How many arrangements does the word PLANT have?',
      steps: [
        'It has 5 different letters.',
        '5 × 4 × 3 × 2 × 1 = 120.',
      ],
    },
    mistake: 'Check for repeated letters first.',
  },
  'permutation-combination/words/repeated-letters': {
    meaning: 'If a letter is repeated, divide by the factorial of how often it appears.',
    why: 'Swapping two equal letters does not make a new word. So each word was counted too many times.',
    use: 'Use it for words like BANANA, or for balls and flags of the same colour.',
    example: {
      question: 'How many arrangements does the word LEVEL have?',
      steps: [
        '5 letters, with L twice and E twice.',
        '120 ÷ (2 × 2) = 30.',
      ],
    },
    mistake: 'Divide once for every letter that repeats, not only for one of them.',
  },
  'permutation-combination/words/r-out-of-n': {
    meaning: 'To arrange only r things out of n, multiply r numbers going down from n.',
    why: 'You have only r places to fill. After that, you stop.',
    use: 'Use it when both choosing and order matter: codes, medals, president and secretary.',
    example: {
      question: 'In how many ways can gold and silver medals go to 9 runners?',
      steps: [
        '9 × 8 = 72.',
      ],
    },
    mistake: 'If the order does not matter, use nCr instead.',
  },
  'permutation-combination/words/position-in-the-dictionary': {
    meaning: 'To find a word’s place in the dictionary, count every word that would be printed before it. Then add 1.',
    why: 'The dictionary first lists all words with the smallest first letter. Then it moves to the next one.',
    use: 'Use it for “at which position does the word appear”.',
    example: {
      question: 'Arrange the letters of CAB in dictionary order. At which position is CAB?',
      steps: [
        'Words starting with A: 2. Words starting with B: 2.',
        'CAB is the first word starting with C.',
        '2 + 2 + 1 = 5.',
      ],
    },
    mistake: 'At each step, use only the letters that are still left.',
  },
  'permutation-combination/words/everything-in-a-wrong-place': {
    meaning: 'This counts the ways in which nobody gets the right thing: every letter goes into a wrong envelope.',
    why: 'It is counted by taking all ways, removing those with one right, adding back those with two right, and so on. It is easier to remember the first few answers.',
    use: 'Use it for “no letter in its own envelope” or “nobody gets their own hat”.',
    example: {
      question: 'In how many ways can 3 people all take a wrong hat?',
      steps: [
        'All ways: 6.',
        'Exactly one right: 3 ways. All right: 1 way. Exactly two right is impossible.',
        '6 − 3 − 1 = 2.',
      ],
    },
    mistake: '“All wrong” is not the same as “not all right”.',
  },
  'permutation-combination/together/together': {
    meaning: 'Tie the ones who must stay together into one parcel. Arrange the parcel with the others, then arrange inside it.',
    why: 'They always move together, so they behave like one single person. But they can still swap places inside.',
    use: 'Use it for “must sit together” or “vowels are always together”.',
    example: {
      question: '6 people stand in a line, and 3 friends must be together. In how many ways?',
      steps: [
        'The friends are one parcel, so there are 4 items: 4! = 24.',
        'Inside: 3! = 6.',
        '24 × 6 = 144.',
      ],
    },
    mistake: 'Do not forget to arrange inside the parcel.',
  },
  'permutation-combination/together/not-together': {
    meaning: 'For two people who must not be together, take all the ways minus the ways with them together. For more people, seat the others first and use the gaps.',
    why: 'People in different gaps always have someone between them, so they can never touch.',
    use: 'Use it for “no two girls sit together” or “refuse to stand together”.',
    example: {
      question: '3 men and 2 women stand in a line, with the women apart. In how many ways?',
      steps: [
        'Men: 3! = 6.',
        'There are 4 gaps for the women: 4 × 3 = 12.',
        '6 × 12 = 72.',
      ],
    },
    mistake: 'n people make n + 1 gaps in a line, but only n gaps in a circle.',
  },
  'permutation-combination/together/taking-turns': {
    meaning: 'For boys and girls to alternate, arrange the boys, arrange the girls, and double it, because either can start.',
    why: 'The pattern can be BGBG… or GBGB…. Each pattern has its places fixed.',
    use: 'Use it when the two groups are equal in size and stand in a line.',
    example: {
      question: '3 boys and 3 girls stand alternately in a line. In how many ways?',
      steps: [
        '3! = 6 for the boys and 6 for the girls.',
        '2 × 6 × 6 = 72.',
      ],
    },
    mistake: 'If there is one more boy than girls, only one pattern is possible, so do not double.',
  },
  'permutation-combination/together/a-before-b': {
    meaning: 'If A must come before B, but not necessarily next to B, exactly half of all the orders are fine.',
    why: 'For every order with A first, swap the two and you get an order with B first. So the two kinds are equal in number.',
    use: 'Use it for “Dr Sen speaks before Dr Roy”.',
    example: {
      question: '5 people speak one after another, and Ana speaks before Ben. How many orders are there?',
      steps: [
        'All orders: 5! = 120.',
        '120 ÷ 2 = 60.',
      ],
    },
    mistake: 'For three people in a fixed order, divide by 3!, which is 6.',
  },
  'permutation-combination/circular/round-table': {
    meaning: 'Around a round table there is no first seat. So fix one person and arrange the others.',
    why: 'If everyone moves one chair to the left, it is still the same seating. Fixing one person removes these copies.',
    use: 'Use it for people sitting around a round table.',
    example: {
      question: 'In how many ways can 4 friends sit around a round table?',
      steps: [
        'Fix one friend.',
        '3! = 6.',
      ],
    },
    mistake: 'If the chairs are numbered, they are all different. Then use n!.',
  },
  'permutation-combination/circular/necklace-or-garland': {
    meaning: 'A necklace can be picked up and turned over. So divide the round-table answer by 2.',
    why: 'The clockwise order seen from behind becomes anticlockwise. Both are the same necklace.',
    use: 'Use it for necklaces, garlands and key rings.',
    example: {
      question: 'How many necklaces can be made from 5 different beads?',
      steps: [
        '(5 − 1)! = 24.',
        '24 ÷ 2 = 12.',
      ],
    },
    mistake: 'People at a table cannot be turned over. Do not divide by 2 there.',
  },
  'permutation-combination/circular/two-together': {
    meaning: 'If two people must sit side by side at a round table, treat them as one. Then let them swap.',
    why: 'Tying two people leaves n − 1 items around the table, which gives (n − 2)!. The pair can sit in 2 orders.',
    use: 'Use it for couples or friends who sit together at a round table.',
    example: {
      question: 'In how many ways can 6 people sit around a table with two friends together?',
      steps: [
        '4! = 24.',
        '24 × 2 = 48.',
      ],
    },
    mistake: 'For “not together”, subtract this from (n − 1)!.',
  },
  'permutation-combination/selection/choose-r-from-n': {
    meaning: 'nCr counts the ways to pick r things from n when the order does not matter.',
    why: 'Pick them in order first. Each group of r is then counted r! times, so divide by r!.',
    use: 'Use it for teams, committees, and choosing questions or cards.',
    example: {
      question: 'In how many ways can 3 students be chosen from 9?',
      steps: [
        '9 × 8 × 7 ÷ 6 = 84.',
      ],
    },
    mistake: 'Choosing Ana and Ben is the same as choosing Ben and Ana. If the roles are different, order matters.',
  },
  'permutation-combination/selection/choose-or-leave-out': {
    meaning: 'Choosing 8 to take is the same as choosing 2 to leave behind.',
    why: 'Every group you pick decides exactly one group you do not pick. So the two counts are equal.',
    use: 'Use it to make a large nCr small, or when nCa = nCb is given.',
    example: {
      question: 'What is 12C10?',
      steps: [
        'It equals 12C2.',
        '12 × 11 ÷ 2 = 66.',
      ],
    },
    mistake: 'If nCa = nCb and a and b differ, then a + b = n.',
  },
  'permutation-combination/selection/at-least-one': {
    meaning: 'For “at least one”, count everything and take away the cases with none.',
    why: '“At least one” has many cases, but “none” is just one. So it is quicker to remove it.',
    use: 'Use it whenever you see “at least one”, with choices or with probability.',
    example: {
      question: 'A team of 3 is chosen from 4 men and 3 women with at least one woman. In how many ways?',
      steps: [
        'All: 7C3 = 35.',
        'No women: 4C3 = 4.',
        '35 − 4 = 31.',
      ],
    },
    mistake: 'The opposite of “at least one” is “none”, not “exactly one”.',
  },
  'permutation-combination/selection/identical-items': {
    meaning: 'If items of one kind look the same, the only question is how many you take: 0, 1, 2 and so on.',
    why: 'With 4 apples you have 5 choices, from none to all four. Multiply the kinds, and remove the case of taking nothing.',
    use: 'Use it for identical fruits, coins or balls.',
    example: {
      question: 'A box has 3 pens and 2 pencils, identical within each kind. In how many ways can you take one or more?',
      steps: [
        '4 × 3 = 12.',
        '12 − 1 = 11.',
      ],
    },
    mistake: 'If the items are all different, use 2 × 2 × 2 … instead, because each one is taken or not.',
  },
  'permutation-combination/selection/two-equal-teams-without-names': {
    meaning: 'When you split people into two equal groups that have no names, each split is counted twice. So halve it.',
    why: 'Choosing Ana’s six also fixes the other six. Later you choose those other six and get the same split again.',
    use: 'Use it for “two teams of 6 to play each other”.',
    example: {
      question: 'In how many ways can 6 children be split into two groups of 3?',
      steps: [
        '6C3 = 20.',
        '20 ÷ 2 = 10.',
      ],
    },
    mistake: 'If the teams have names, such as Red and Blue, do not halve.',
  },
  'permutation-combination/selection/sharing-n-identical-things': {
    meaning: 'To share identical sweets so that everyone gets at least one, put them in a line and cut the line.',
    why: 'n sweets have n − 1 gaps. For r people you need r − 1 cuts, so choose the gaps to cut.',
    use: 'Use it for identical things given to different people, each getting at least one.',
    example: {
      question: 'In how many ways can 6 identical sweets be given to 3 children, each getting one or more?',
      steps: [
        'There are 5 gaps and 2 cuts.',
        '5 × 4 ÷ 2 = 10.',
      ],
    },
    mistake: 'If someone may get nothing, the formula changes to (n + r − 1)C(r − 1).',
  },
  'permutation-combination/shapes/handshakes-matches-or-lines': {
    meaning: 'If everyone meets everyone else once, the number of meetings is n(n − 1) ÷ 2.',
    why: 'Each of n people meets n − 1 others. But A with B and B with A is one meeting, so halve it.',
    use: 'Use it for handshakes, matches where each team plays every other once, or lines joining points.',
    example: {
      question: '9 teams play each other once. How many matches are there?',
      steps: [
        '9 × 8 ÷ 2 = 36.',
      ],
    },
    mistake: 'If each pair plays twice, do not divide by 2.',
  },
  'permutation-combination/shapes/triangles-from-n-points': {
    meaning: 'Any 3 points make a triangle, as long as they are not on one straight line.',
    why: 'A triangle is fixed by its 3 corners, and the order does not matter. So it is a simple selection.',
    use: 'Use it for triangles made from given points.',
    example: {
      question: 'How many triangles can be made from 7 points, with no three in a line?',
      steps: [
        '7 × 6 × 5 ÷ 6 = 35.',
      ],
    },
    mistake: 'If some points are in a line, subtract the groups of 3 taken from that line.',
  },
  'permutation-combination/shapes/diagonals-of-an-n-sided-shape': {
    meaning: 'From each corner you can draw a diagonal to every corner except itself and its two neighbours.',
    why: 'That gives n − 3 for each of n corners. Each diagonal has two ends, so halve it.',
    use: 'Use it for diagonals, or to find the number of sides from the diagonals.',
    example: {
      question: 'How many diagonals does an 8-sided shape have?',
      steps: [
        '8 × 5 ÷ 2 = 20.',
      ],
    },
    mistake: 'The sides are not diagonals.',
  },
  'permutation-combination/shapes/squares-on-an-n-times-n-board': {
    meaning: 'A chessboard has small squares, but also 2 × 2 squares, 3 × 3 squares and so on. Add them all.',
    why: 'A 1 × 1 square can sit in n × n places, a 2 × 2 square in (n − 1) × (n − 1) places, and so on.',
    use: 'Use it for “how many squares of all sizes”.',
    example: {
      question: 'How many squares are there on a 4 × 4 board?',
      steps: [
        '16 + 9 + 4 + 1 = 30.',
      ],
    },
    mistake: 'Count squares only. The number of rectangles is much larger.',
  },
  'permutation-combination/shapes/routes-on-a-grid': {
    meaning: 'To go from one corner to the other, you take a fixed number of steps right and up. Only their order can change.',
    why: 'A route is like a word made of the letters E and N. So count the arrangements with repeated letters.',
    use: 'Use it for shortest routes on streets or grids.',
    example: {
      question: 'How many shortest routes go 3 blocks east and 2 blocks north?',
      steps: [
        '5 steps, of which 2 go north.',
        '5 × 4 ÷ 2 = 10.',
      ],
    },
    mistake: 'Count blocks, not the corners.',
  },
  'permutation-combination/shapes/knock-out-matches': {
    meaning: 'In a knock-out, each match sends one player home. Everybody except the winner must go home.',
    why: 'So the matches are exactly as many as the losers.',
    use: 'Use it for knock-out tournaments of any size. No rounds need to be counted.',
    example: {
      question: '20 players enter a knock-out. How many matches are played?',
      steps: [
        'All but one must lose: 20 − 1 = 19.',
      ],
    },
    mistake: 'This is not for a league, where a loser keeps playing.',
  },
  'permutation-combination/shapes/parallelograms': {
    meaning: 'A parallelogram needs two lines from each direction. Choose them and multiply.',
    why: 'Two lines of one set give the left and right sides. Two of the other set give the top and bottom.',
    use: 'Use it for parallel lines crossing other parallel lines, or for rectangles on a grid.',
    example: {
      question: '4 parallel lines cross 3 other parallel lines. How many parallelograms are there?',
      steps: [
        '4C2 = 6 and 3C2 = 3.',
        '6 × 3 = 18.',
      ],
    },
    mistake: 'For rectangles on a 4 × 3 grid of boxes, there are 5 and 4 lines, not 4 and 3.',
  },
  'probability/basics/probability': {
    meaning: 'Count the results you want, and divide by all the results that could happen.',
    why: 'If all results are equally likely, each has the same small share. You collect one share for each result you want.',
    use: 'Use it in every probability question where the results are equally likely.',
    example: {
      question: 'A number is picked from 1 to 20. What is the probability that it is a multiple of 6?',
      steps: [
        'The multiples are 6, 12 and 18, so 3 numbers.',
        'The probability is 3/20.',
      ],
    },
    mistake: 'The answer is never more than 1 and never less than 0.',
  },
  'probability/basics/not-happening': {
    meaning: 'Something either happens or it does not. The two chances add up to 1.',
    why: 'Together they cover everything possible, and that is certain.',
    use: 'Use it when “not” is easier to count, and always for “at least one”.',
    example: {
      question: 'The probability of winning is 0.28. What is the probability of not winning?',
      steps: [
        '1 − 0.28 = 0.72.',
      ],
    },
    mistake: 'Make sure you find the real opposite. The opposite of “more than 3” is “3 or less”.',
  },
  'probability/basics/odds-in-favour-a-b': {
    meaning: 'Odds of 3 : 5 in favour means 3 chances for and 5 against, so 8 in all.',
    why: 'Odds compare the good with the bad. Probability compares the good with everything.',
    use: 'Use it when the word “odds” appears.',
    example: {
      question: 'The odds against a horse are 5 : 2. What is the probability that it wins?',
      steps: [
        'Against 5, for 2, so 7 in all.',
        'The probability is 2/7.',
      ],
    },
    mistake: '“In favour” and “against” swap the numbers.',
  },
  'probability/basics/a-or-b': {
    meaning: 'For “A or B”, add the two chances and take away what was counted twice.',
    why: 'A result that fits both A and B sits in both lists. It should count only once.',
    use: 'Use it for “divisible by 3 or 5”, or “a red card or a king”.',
    example: {
      question: 'A number is picked from 1 to 20. What is the probability that it is divisible by 2 or 5?',
      steps: [
        '10 numbers by 2, 4 by 5, and 2 by both.',
        '10 + 4 − 2 = 12.',
        '12/20 = 3/5.',
      ],
    },
    mistake: 'If nothing can be both, there is nothing to subtract.',
  },
  'probability/coins/n-coins': {
    meaning: 'Each coin has 2 results. For n coins, multiply 2 by itself n times.',
    why: 'Every new coin doubles the list: each old result can be followed by a head or a tail.',
    use: 'Use it as the bottom number in coin questions. Three coins give 8, and four give 16.',
    example: {
      question: 'How many results do 6 coins have?',
      steps: [
        '2⁶ = 64.',
      ],
    },
    mistake: 'Tossing one coin 3 times is the same as tossing 3 coins once.',
  },
  'probability/coins/exactly-r-heads': {
    meaning: 'Choose which r coins show heads. Divide by all the results.',
    why: 'Each way of picking r coins to be heads gives one good result.',
    use: 'Use it for “exactly 2 heads”. For “at least 4 heads”, add the cases of 4, 5 and so on.',
    example: {
      question: '5 coins are tossed. What is the probability of exactly 2 heads?',
      steps: [
        '5C2 = 10 ways.',
        '2⁵ = 32 results.',
        '10/32 = 5/16.',
      ],
    },
    mistake: 'Exactly 2 is not the same as at least 2.',
  },
  'probability/coins/at-least-one-head': {
    meaning: 'At least one head means anything except all tails. All tails is just one result.',
    why: 'Remove that one result from the total, and everything else has a head.',
    use: 'Use it for “at least one head” or “at least one tail”.',
    example: {
      question: '5 coins are tossed. What is the probability of at least one head?',
      steps: [
        'All tails is 1 result in 32.',
        '1 − 1/32 = 31/32.',
      ],
    },
    mistake: 'Do not count one head, two heads and so on separately. That wastes time.',
  },
  'probability/coins/when-you-already-know-something': {
    meaning: 'If you are told something about the result, cross out everything that does not fit. Then count again in the smaller list.',
    why: 'The information has made some results impossible. The total is now smaller.',
    use: 'Use it for “given that at least one is a head” or “she says it is a face card”.',
    example: {
      question: 'Two coins are tossed, and at least one is a head. What is the probability of two heads?',
      steps: [
        'HH, HT and TH are possible.',
        'Only 1 of these 3 fits, so it is 1/3.',
      ],
    },
    mistake: 'Do not use the old total. TT is no longer possible, so the bottom is 3, not 4.',
  },
  'probability/dice/two-dice': {
    meaning: 'Two dice give 6 × 6 = 36 results, because each dice can show 6 numbers.',
    why: 'Think of a red and a blue dice. Red 2 with blue 5 is different from red 5 with blue 2.',
    use: 'Use 36 as the bottom number whenever two dice are thrown.',
    example: {
      question: 'What is the probability of a 3 and a 5 with two dice?',
      steps: [
        'It can be 3 then 5, or 5 then 3: 2 ways.',
        '2/36 = 1/18.',
      ],
    },
    mistake: 'Count (3, 5) and (5, 3) separately, but (4, 4) only once.',
  },
  'probability/dice/ways-to-get-sums-2-to-12': {
    meaning: 'The number of ways to get a sum climbs from 1 (sum 2) to 6 (sum 7), and then falls back to 1 (sum 12).',
    why: 'A sum of 7 works with any number on the first dice. A sum of 2 needs exactly 1 and 1.',
    use: 'Use it for every question about the sum of two dice.',
    example: {
      question: 'What is the probability that the sum is 5?',
      steps: [
        'There are 4 ways for a sum of 5.',
        '4/36 = 1/9.',
      ],
    },
    mistake: 'For sums above 7, count 13 − sum. A sum of 9 has 4 ways.',
  },
  'probability/dice/a-double': {
    meaning: 'A double means both dice show the same number. There are 6 of them.',
    why: 'Whatever the first dice shows, only 1 of the 6 numbers on the second one matches.',
    use: 'Use it for “both show the same number”, and for “the first is greater than the second”.',
    example: {
      question: 'What is the probability that the two dice show different numbers?',
      steps: [
        '36 − 6 = 30.',
        '30/36 = 5/6.',
      ],
    },
    mistake: 'Without doubles, the remaining 30 results split equally: 15 with the first bigger, 15 with it smaller.',
  },
  'probability/dice/three-or-more-dice': {
    meaning: 'Every extra dice multiplies the results by 6. Three dice give 216.',
    why: 'Each of the 36 results of two dice can be followed by 6 numbers on the third.',
    use: 'Use it when three or more dice are thrown, or one dice is thrown several times.',
    example: {
      question: 'Three dice are thrown. What is the probability that all show the same number?',
      steps: [
        '6 × 6 × 6 = 216.',
        '6 results fit: 1-1-1 up to 6-6-6.',
        '6/216 = 1/36.',
      ],
    },
    mistake: 'For a sum with three dice, count every order. 1, 1, 2 can come in 3 orders.',
  },
  'probability/cards/the-pack': {
    meaning: 'A pack has 52 cards: 4 suits with 13 cards each. Hearts and diamonds are red. Spades and clubs are black.',
    why: 'Every card question is built on these numbers, so learn them once.',
    use: 'Use it to find the top and bottom numbers in any card question.',
    example: {
      question: 'What is the probability of drawing a black card that is a 7?',
      steps: [
        'There are two black sevens.',
        '2/52 = 1/26.',
      ],
    },
    mistake: 'If some cards are taken out first, the total is no longer 52.',
  },
  'probability/cards/face-cards': {
    meaning: 'The face cards are king, queen and jack. There are 3 in each suit, so 12 in the pack.',
    why: 'They are the cards with a face drawn on them. The ace has none.',
    use: 'Use it for “face card” or “picture card”.',
    example: {
      question: 'What is the probability of drawing a red face card?',
      steps: [
        'Two red suits with 3 each: 6 cards.',
        '6/52 = 3/26.',
      ],
    },
    mistake: 'An ace is not a face card.',
  },
  'probability/cards/two-cards-together': {
    meaning: 'When two cards are drawn together, order does not matter. There are 52 × 51 ÷ 2 = 1,326 pairs.',
    why: 'The first card has 52 choices and the second 51. Each pair is then counted twice.',
    use: 'Use it for “two cards are drawn together”. Count the good pairs the same way.',
    example: {
      question: 'Two cards are drawn together. What is the probability that both are kings?',
      steps: [
        'Pairs of kings: 4 × 3 ÷ 2 = 6.',
        '6/1326 = 1/221.',
      ],
    },
    mistake: 'You may also multiply 4/52 × 3/51. Do not mix the two methods in one line.',
  },
  'probability/balls/one-ball': {
    meaning: 'The chance of a colour is the number of balls of that colour divided by all the balls.',
    why: 'Every ball is equally likely to be picked.',
    use: 'Use it when one ball is drawn, or to find how many balls of a colour there are.',
    example: {
      question: 'A bag has 5 red and 7 blue balls. What is the probability of red?',
      steps: [
        '5 + 7 = 12 balls.',
        'The probability is 5/12.',
      ],
    },
    mistake: 'Divide by all the balls, not only by the others.',
  },
  'probability/balls/two-balls-not-put-back': {
    meaning: 'If the first ball is not put back, the bag has one ball fewer for the second draw.',
    why: 'The first draw has changed the bag. So the top and bottom numbers may both be smaller.',
    use: 'Use it for “without replacement” and for “drawn together”.',
    example: {
      question: 'A bag has 5 red and 4 blue balls. Two are drawn without putting back. What is the probability that both are red?',
      steps: [
        '5/9 × 4/8 = 20/72.',
        '20/72 = 5/18.',
      ],
    },
    mistake: 'Reduce the top only if the first ball was of the same colour.',
  },
  'probability/balls/two-balls-put-back': {
    meaning: 'If the first ball is put back, nothing has changed. The second draw has the same chances.',
    why: 'The bag is full again, so the first result cannot influence the second.',
    use: 'Use it for “with replacement” or “put back”.',
    example: {
      question: 'A bag has 2 red and 3 blue balls. One is drawn, put back, and one is drawn again. What is the probability of two reds?',
      steps: [
        '2/5 × 2/5 = 4/25.',
      ],
    },
    mistake: 'Look for the words “put back”. They decide which rule you need.',
  },
  'probability/balls/different-colours': {
    meaning: 'For two different colours, the order can be red–blue or blue–red. So double the product, or count pairs.',
    why: 'Both orders end in the same result: one of each. You must include both.',
    use: 'Use it for “one red and one blue” or “all different colours”.',
    example: {
      question: 'A bag has 3 red and 2 blue balls. Two are drawn together. What is the probability of one of each?',
      steps: [
        '3 × 2 = 6 good pairs.',
        '5 × 4 ÷ 2 = 10 pairs in all.',
        '6/10 = 3/5.',
      ],
    },
    mistake: 'For the same colour, add the cases “both red” and “both blue”.',
  },
  'probability/balls/choosing-a-bag-first': {
    meaning: 'If a bag is chosen first, work out each bag separately, multiply by the chance of choosing it, and add.',
    why: 'There are two separate roads to a red ball: through bag 1 or through bag 2. Add the chances of the roads.',
    use: 'Use it for two bags, or for “late when it rains and late when it does not”.',
    example: {
      question: 'Bag 1 has 1 red in 4 balls, and bag 2 has 3 red in 4. A bag is chosen at random. What is the chance of red?',
      steps: [
        '1/2 × 1/4 = 1/8 and 1/2 × 3/4 = 3/8.',
        '1/8 + 3/8 = 1/2.',
      ],
    },
    mistake: 'Do not pour the two bags together, unless they hold the same number of balls.',
  },
  'probability/independent/both-happen': {
    meaning: 'If two things do not affect each other, the chance of both is the product of their chances.',
    why: 'Out of the times the first happens, the second still happens in its usual share. A share of a share means multiplying.',
    use: 'Use it for two people solving a problem, two machines working, or several shots at a target.',
    example: {
      question: 'Two bulbs work with chances 3/4 and 2/3. What is the chance that both work?',
      steps: [
        '3/4 × 2/3 = 1/2.',
      ],
    },
    mistake: 'Multiply only if one does not influence the other.',
  },
  'probability/independent/at-least-one-happens': {
    meaning: 'For at least one success, find the chance that all fail and take it from 1.',
    why: '“All fail” is a single case and easy to multiply. Everything else has at least one success.',
    use: 'Use it for “the problem is solved”, “the target is hit” or “at least one is selected”.',
    example: {
      question: 'Two students solve a problem with chances 1/4 and 2/5. What is the chance that it is solved?',
      steps: [
        'Both fail: 3/4 × 3/5 = 9/20.',
        '1 − 9/20 = 11/20.',
      ],
    },
    mistake: 'Do not just add the chances. The answer could become more than 1.',
  },
  'probability/independent/exactly-one-happens': {
    meaning: 'Exactly one means the first does it and the second does not, or the other way round. Add the two cases.',
    why: 'The two cases cannot happen together, so they can be added safely.',
    use: 'Use it for “only one of them is selected” or “they contradict each other”.',
    example: {
      question: 'Two shooters hit with chances 1/2 and 1/3. What is the chance that exactly one hits?',
      steps: [
        '1/2 × 2/3 = 1/3 and 1/2 × 1/3 = 1/6.',
        '1/3 + 1/6 = 1/2.',
      ],
    },
    mistake: 'Do not forget the “does not” part in each case.',
  },
  'geometry-mensuration/triangles/angles-of-a-triangle': {
    meaning: 'The three inside angles of any triangle always add up to 180°.',
    why: 'Tear off the three corners of a paper triangle and put them side by side. They make a straight line.',
    use: 'Use it to find a missing angle, or angles in a ratio.',
    example: {
      question: 'Two angles of a triangle are 48° and 75°. What is the third?',
      steps: [
        '48 + 75 = 123.',
        '180 − 123 = 57°.',
      ],
    },
    mistake: 'An outside angle equals the sum of the two far inside angles.',
  },
  'geometry-mensuration/triangles/right-triangle': {
    meaning: 'In a triangle with a right angle, the squares of the two short sides add up to the square of the longest side.',
    why: 'Squares drawn on the two short sides have together exactly the area of the square on the longest side.',
    use: 'Use it for ladders, poles, diagonals and shortest distances. The triples save you the square roots.',
    example: {
      question: 'A right triangle has short sides 9 cm and 12 cm. How long is the longest side?',
      steps: [
        '81 + 144 = 225.',
        '√225 = 15 cm.',
      ],
    },
    mistake: 'c is always the longest side, opposite the right angle.',
  },
  'geometry-mensuration/triangles/area-of-a-triangle': {
    meaning: 'The area is half of base × height. If only the three sides are known, use the second form, where s is half the perimeter.',
    why: 'A triangle is exactly half of a rectangle with the same base and height.',
    use: 'Use the first form when the height is known, and the second when only the sides are known.',
    example: {
      question: 'A triangle has a base of 18 cm and a height of 7 cm. What is its area?',
      steps: [
        '18 × 7 ÷ 2 = 63 cm².',
      ],
    },
    mistake: 'The height must be at a right angle to the base. A slanting side is not the height.',
  },
  'geometry-mensuration/triangles/polygon': {
    meaning: 'The inside angles of an n-sided shape add up to (n − 2) × 180°. The outside angles always add up to 360°.',
    why: 'From one corner you can cut the shape into n − 2 triangles. Walking once around it turns you a full 360°.',
    use: 'Use the outside angle to find the number of sides quickly: 360 ÷ outside angle.',
    example: {
      question: 'Each inside angle of a regular polygon is 120°. How many sides does it have?',
      steps: [
        'The outside angle is 180 − 120 = 60°.',
        '360 ÷ 60 = 6 sides.',
      ],
    },
    mistake: 'Inside and outside angles at one corner add up to 180°.',
  },
  'geometry-mensuration/triangles/third-side': {
    meaning: 'A third side must be long enough to join the other two, but not so long that they cannot reach.',
    why: 'If two sticks of 3 and 4 are laid flat, their ends are 7 apart at most and 1 at least. A real triangle lies in between.',
    use: 'Use it for “how many whole-number lengths can the third side have”.',
    example: {
      question: 'Two sides are 5 cm and 8 cm. How many whole-number lengths can the third side have?',
      steps: [
        'It is more than 3 and less than 13.',
        'From 4 to 12 there are 12 − 4 + 1 = 9 lengths.',
      ],
    },
    mistake: 'The two end values are not allowed. They would make a flat line.',
  },
  'geometry-mensuration/triangles/similar-triangles': {
    meaning: 'If two triangles have the same shape and one has sides 3 times as long, its area is 9 times as large.',
    why: 'Both the base and the height become 3 times as long. The area needs both, so 3 × 3.',
    use: 'Use it when a line is drawn parallel to one side, or when shapes are enlarged.',
    example: {
      question: 'The sides of two similar triangles are in the ratio 2 : 5. What is the ratio of their areas?',
      steps: [
        '2² = 4 and 5² = 25.',
        'The ratio is 4 : 25.',
      ],
    },
    mistake: 'For the part that is left over, subtract the small area from the big one.',
  },
  'geometry-mensuration/quadrilaterals/rectangle': {
    meaning: 'For a rectangle, area is length × breadth, the perimeter is twice their sum, and the diagonal comes from the right-triangle rule.',
    why: 'The area counts unit squares in rows. The perimeter walks along two lengths and two breadths.',
    use: 'Use it for floors, carpets, tiles, fences and fields.',
    example: {
      question: 'A rectangle is 12 cm by 5 cm. What are its area and its diagonal?',
      steps: [
        '12 × 5 = 60 cm².',
        '144 + 25 = 169, and √169 = 13 cm.',
      ],
    },
    mistake: 'Change all lengths into the same unit before you multiply.',
  },
  'geometry-mensuration/quadrilaterals/square': {
    meaning: 'A square’s area is side × side. If you know only the diagonal, square it and halve it.',
    why: 'Four small right triangles made by the diagonals fill the square. Together they are half of a square built on the diagonal.',
    use: 'Use it when a diagonal is given, or when a square is compared with a rectangle.',
    example: {
      question: 'The diagonal of a square is 20 cm. What is its area?',
      steps: [
        '20 × 20 ÷ 2 = 200 cm².',
      ],
    },
    mistake: 'Do not find the side with √2. The short way avoids it.',
  },
  'geometry-mensuration/quadrilaterals/parallelogram-rhombus-trapezium': {
    meaning: 'A parallelogram is base × height. A rhombus is half the product of its diagonals. A trapezium is half the sum of the parallel sides × the distance between them.',
    why: 'Each can be cut and moved to make a rectangle. The trapezium uses the average of its two parallel sides.',
    use: 'Use the one that matches the shape. The trapezium comes up for fields and canals.',
    example: {
      question: 'A trapezium has parallel sides of 14 cm and 20 cm, 9 cm apart. What is its area?',
      steps: [
        '(14 + 20) ÷ 2 = 17.',
        '17 × 9 = 153 cm².',
      ],
    },
    mistake: 'In a rhombus, the half diagonals and the side make a right triangle. Use that for the perimeter.',
  },
  'geometry-mensuration/quadrilaterals/path-around': {
    meaning: 'To find the area of a path or border, take the outer rectangle and subtract the inner one.',
    why: 'The path is what remains when the inside is removed.',
    use: 'Use it for a path around a park, a picture frame or a border on a floor.',
    example: {
      question: 'A 40 m by 25 m garden has a 2 m wide path outside it. What is the area of the path?',
      steps: [
        'Outer: 44 × 29 = 1,276.',
        'Inner: 40 × 25 = 1,000.',
        '1,276 − 1,000 = 276 m².',
      ],
    },
    mistake: 'The width counts twice on each side: add or subtract 2w, not w.',
  },
  'geometry-mensuration/quadrilaterals/two-crossing-paths': {
    meaning: 'For two paths crossing in the middle, add both strips and subtract the small square where they cross.',
    why: 'The crossing belongs to both strips, so it is counted twice.',
    use: 'Use it when one path runs along the length and one along the breadth.',
    example: {
      question: 'A field is 50 m by 30 m, with two crossing paths 4 m wide. What is the area of the paths?',
      steps: [
        '50 × 4 + 30 × 4 = 320.',
        '4 × 4 = 16 is counted twice.',
        '320 − 16 = 304 m².',
      ],
    },
    mistake: 'To find the grass left, subtract this from the area of the field.',
  },
  'geometry-mensuration/circles/area-of-a-circle': {
    meaning: 'The area of a circle is π times the radius times the radius.',
    why: 'Cut a circle into many thin slices and lay them side by side. They make almost a rectangle: r high and πr wide.',
    use: 'Use it for the space inside a circle: grass, a plate or a pond.',
    example: {
      question: 'What is the area of a circle of radius 14 cm? (π = 22/7)',
      steps: [
        '22/7 × 14 × 14 = 616 cm².',
      ],
    },
    mistake: 'Use the radius, not the diameter.',
  },
  'geometry-mensuration/circles/circumference': {
    meaning: 'The distance once around a circle is 2πr, or π × diameter.',
    why: 'Every circle is a little more than 3 times as long around as it is across. That number is π.',
    use: 'Use it for fences, wheels, ropes and bent wires.',
    example: {
      question: 'A circular park has a radius of 35 m. How long is a fence around it? (π = 22/7)',
      steps: [
        '2 × 22/7 × 35 = 220 m.',
      ],
    },
    mistake: 'If the circumference grows by some length, the radius grows by that length ÷ 2π, for a circle of any size.',
  },
  'geometry-mensuration/circles/arc-and-sector': {
    meaning: 'A slice of a circle is a fraction of it. The fraction is the angle ÷ 360.',
    why: 'The full turn is 360°. A slice of 90° is a quarter of the turn, so it is a quarter of the area and of the edge.',
    use: 'Use it for a clock hand, a slice of pizza, or a cow tied at a corner.',
    example: {
      question: 'What is the area swept in 15 minutes by a minute hand 7 cm long? (π = 22/7)',
      steps: [
        'Full circle: 22/7 × 7 × 7 = 154.',
        '15 minutes is a quarter.',
        '154 ÷ 4 = 38.5 cm².',
      ],
    },
    mistake: 'At the corner of a square field, the cow gets a quarter of the circle, not all of it.',
  },
  'geometry-mensuration/circles/wheel': {
    meaning: 'Each full turn moves a wheel forward by one circumference.',
    why: 'Imagine a strip of paint on the wheel. In one turn it prints a line as long as the edge of the wheel.',
    use: 'Use it for turns, distance and the speed of a wheel.',
    example: {
      question: 'A wheel 98 cm across makes 200 turns. How far does it go? (π = 22/7)',
      steps: [
        'One turn: 22/7 × 98 = 308 cm.',
        '308 × 200 = 61600 cm, which is 616 m.',
      ],
    },
    mistake: 'Watch the units: cm to metres means dividing by 100.',
  },
  'geometry-mensuration/circles/ring-or-circular-track': {
    meaning: 'For a circular track, subtract the area of the inner circle from the area of the outer one.',
    why: 'The track is the part that is inside the big circle but outside the small one.',
    use: 'Use it for running tracks, rings and pipes seen from the end.',
    example: {
      question: 'A ring has radii of 10 cm and 4 cm. What is its area? (π = 22/7)',
      steps: [
        '100 − 16 = 84.',
        '22/7 × 84 = 264 cm².',
      ],
    },
    mistake: 'Do not subtract the radii first. (10 − 4)² gives a wrong answer.',
  },
  'geometry-mensuration/cubes/cuboid': {
    meaning: 'A box holds length × breadth × height. Its outside has 6 faces in 3 equal pairs.',
    why: 'One layer has l × b small cubes, and there are h layers. For the surface, add three different faces and double.',
    use: 'Use it for bricks, tanks, boxes and walls.',
    example: {
      question: 'A box is 10 cm by 6 cm by 5 cm. What are its volume and surface area?',
      steps: [
        '10 × 6 × 5 = 300 cm³.',
        '60 + 30 + 50 = 140, and 2 × 140 = 280 cm².',
      ],
    },
    mistake: 'For an open box, leave out the top face.',
  },
  'geometry-mensuration/cubes/cube': {
    meaning: 'A cube has equal edges. Its volume is the edge three times, and it has 6 equal square faces.',
    why: 'It is a box in which l, b and h are the same.',
    use: 'Use it for dice, cubes cut into smaller cubes, and melted cubes.',
    example: {
      question: 'A cube has a surface area of 96 cm². What is its volume?',
      steps: [
        '96 ÷ 6 = 16, so the edge is 4 cm.',
        '4 × 4 × 4 = 64 cm³.',
      ],
    },
    mistake: 'When edges double, the surface becomes 4 times and the volume 8 times as large.',
  },
  'geometry-mensuration/cubes/longest-rod-in-a-box': {
    meaning: 'The longest straight rod in a room goes from a bottom corner to the opposite top corner.',
    why: 'Use the right-triangle rule twice: first across the floor, then up the wall.',
    use: 'Use it for “longest rod” or “longest pole” in a box or room.',
    example: {
      question: 'What is the longest rod that fits in a 6 m by 3 m by 2 m box?',
      steps: [
        '36 + 9 + 4 = 49.',
        '√49 = 7 m.',
      ],
    },
    mistake: 'Do not stop with the floor diagonal.',
  },
  'geometry-mensuration/cubes/four-walls-of-a-room': {
    meaning: 'The four walls together make one long rectangle: the perimeter of the floor × the height.',
    why: 'Unfold the walls, and they stand in a line.',
    use: 'Use it for painting or papering the walls of a room.',
    example: {
      question: 'A room is 8 m by 5 m and 4 m high. What is the area of its four walls?',
      steps: [
        '2 × (8 + 5) × 4 = 104 m².',
      ],
    },
    mistake: 'Subtract doors and windows if they are mentioned. The ceiling is not included.',
  },
  'geometry-mensuration/cubes/painted-cube-cut-into-n-times-n-times-n': {
    meaning: 'When a painted cube is cut, the corner cubes have 3 painted faces, the edge cubes 2, the face cubes 1, and the hidden ones none.',
    why: 'A cube has 8 corners, 12 edges and 6 faces. Along each edge, the two corner cubes are left out, so n − 2 remain.',
    use: 'Use it for painted cubes cut into equal small cubes. n is the number of small cubes along one edge.',
    example: {
      question: 'A painted cube is cut into 5 × 5 × 5 small cubes. How many have exactly one painted face?',
      steps: [
        '5 − 2 = 3.',
        '6 × 3 × 3 = 54.',
      ],
    },
    mistake: 'First find n: a 12 cm cube cut into 3 cm pieces has n = 4.',
  },
  'geometry-mensuration/cubes/rise-of-water': {
    meaning: 'A solid put into water pushes up exactly its own volume of water. Spread that over the base to get the rise.',
    why: 'The water has nowhere to go but up. The extra volume fills a flat layer over the whole base.',
    use: 'Use it when a stone, ball or cube is dropped into a tank and sinks completely.',
    example: {
      question: 'A 600 cm³ stone sinks in a tank with a base of 20 cm by 15 cm. How much does the water rise?',
      steps: [
        '20 × 15 = 300 cm².',
        '600 ÷ 300 = 2 cm.',
      ],
    },
    mistake: 'Use the base of the tank, not of the solid.',
  },
  'geometry-mensuration/cubes/three-faces-known': {
    meaning: 'If you know the areas of three faces that meet at a corner, multiply them and take the square root.',
    why: 'The faces are lb, bh and hl. Multiplied together, each length appears twice, so you get the volume squared.',
    use: 'Use it when only face areas are given.',
    example: {
      question: 'Three faces have areas of 6, 8 and 12 cm². What is the volume?',
      steps: [
        '6 × 8 × 12 = 576.',
        '√576 = 24 cm³.',
      ],
    },
    mistake: 'Do not multiply the areas and stop. That is the square of the volume.',
  },
  'geometry-mensuration/solids/cylinder': {
    meaning: 'A cylinder is a pile of equal circles. Its volume is the circle’s area × the height. Its side opens into a rectangle.',
    why: 'Cut the label off a tin and flatten it. Its length is 2πr and its width is h.',
    use: 'Use it for tanks, wells, pipes and rollers.',
    example: {
      question: 'A cylinder has a radius of 7 cm and a height of 6 cm. What is its volume? (π = 22/7)',
      steps: [
        '22/7 × 7 × 7 × 6 = 924 cm³.',
      ],
    },
    mistake: 'For a closed tin, add the two circles to the side to get the total surface.',
  },
  'geometry-mensuration/solids/cone': {
    meaning: 'A cone holds exactly one third of a cylinder with the same base and height.',
    why: 'Fill a cone with sand and pour it into the cylinder. You need three cones to fill it.',
    use: 'Use it for tents, heaps of sand and ice-cream cones. Use l for the slanting side.',
    example: {
      question: 'A cone has a radius of 6 cm and a height of 8 cm. What is its slant height?',
      steps: [
        '36 + 64 = 100.',
        '√100 = 10 cm.',
      ],
    },
    mistake: 'Volume uses the straight height h. The curved surface uses the slant height l.',
  },
  'geometry-mensuration/solids/sphere': {
    meaning: 'A ball holds four-thirds of π × radius cubed. Its skin is as large as 4 flat circles.',
    why: 'These come from advanced mathematics, so just learn them. Remember: r³ for volume and r² for area.',
    use: 'Use it for balls, bubbles, and half-balls (take half the volume).',
    example: {
      question: 'What is the volume of a ball of radius 3 cm, in terms of π?',
      steps: [
        '3 × 3 × 3 = 27.',
        '27 × 4 ÷ 3 = 36, so it is 36π cm³.',
      ],
    },
    mistake: 'A solid half-ball also has a flat circle. Its total surface is 3πr².',
  },
  'geometry-mensuration/solids/melting': {
    meaning: 'When metal is melted and shaped again, or earth is dug and spread, the volume does not change.',
    why: 'Nothing is added and nothing is lost. Only the shape is new.',
    use: 'Use it for coins melted into a cylinder, big balls into small ones, or a well and its platform.',
    example: {
      question: 'How many balls of radius 1 cm can be made from one of radius 4 cm?',
      steps: [
        'The radius is 4 times as large.',
        '4 × 4 × 4 = 64 balls.',
      ],
    },
    mistake: 'Volumes are equal, but surface areas are not.',
  },
  'geometry-mensuration/percent-change/change-in-area': {
    meaning: 'The area depends on two sides. If both change, treat it as two percentage changes, one after the other.',
    why: 'Area is length × breadth. So the new area factor is the length factor × the breadth factor.',
    use: 'Use it for rectangles whose sides change, or for errors in measuring.',
    example: {
      question: 'The length rises by 30% and the breadth falls by 20%. How does the area change?',
      steps: [
        '1.3 × 0.8 = 1.04.',
        'The area rises by 4%.',
      ],
    },
    mistake: 'If the area must stay the same, divide instead of multiplying.',
  },
  'geometry-mensuration/percent-change/all-lengths-times-k': {
    meaning: 'If every length becomes k times as long, areas become k² times and volumes k³ times as large.',
    why: 'Area is made of two lengths and volume of three. Each length brings its own k.',
    use: 'Use it for squares, circles, cubes and balls that grow or shrink.',
    example: {
      question: 'The radius of a circle increases by 30%. By what percent does its area increase?',
      steps: [
        '1.3 × 1.3 = 1.69.',
        'It increases by 69%.',
      ],
    },
    mistake: 'To go back from area to length, take the square root.',
  },
  'geometry-mensuration/percent-change/change-in-a-cylinder': {
    meaning: 'A cylinder’s volume uses the radius twice and the height once. So count the radius change twice.',
    why: 'The formula is πr²h. The r² means r × r.',
    use: 'Use it when the radius and height of a cylinder or cone change.',
    example: {
      question: 'The radius rises by 10% and the height falls by 10%. How does the volume change?',
      steps: [
        '1.1 × 1.1 × 0.9 = 1.089.',
        'It rises by 8.9%.',
      ],
    },
    mistake: 'For the curved surface, the radius counts only once.',
  },
  'algebra-progressions/linear/two-unknowns': {
    meaning: 'To solve for two unknowns, make one of them match in both equations. Subtract, and it disappears.',
    why: 'You may add or subtract equal things on both sides. When one letter cancels, only one is left to find.',
    use: 'Use it for prices of pens and books, fractions, and ages with two facts.',
    example: {
      question: 'If 3x + 2y = 19 and x + 2y = 9, what are x and y?',
      steps: [
        'Subtract: 2x = 10, so x = 5.',
        '9 − 5 = 4, and half of it is 2, so y = 2.',
      ],
    },
    mistake: 'Put your answer back into both equations. It takes five seconds.',
  },
  'algebra-progressions/linear/add-or-subtract-the-lines': {
    meaning: 'Before solving, look at what is asked. Adding or subtracting the two lines may give it straight away.',
    why: 'The question often wants x + y, not x and y. Then finding each one is wasted effort.',
    use: 'Use it when the numbers are mirrored, such as 2x + 3y and 3x + 2y.',
    example: {
      question: 'If 4x + y = 17 and x + 4y = 13, what is x + y?',
      steps: [
        'Add them: 5x + 5y = 30.',
        '30 ÷ 5 = 6.',
      ],
    },
    mistake: 'With three items and only two bills, you cannot find each price. Look for a combination.',
  },
  'algebra-progressions/linear/word-problems': {
    meaning: 'Give the unknown a letter. Then turn each sentence of the story into one equation.',
    why: 'Once a story is written in symbols, the confusing words are gone and only arithmetic is left.',
    use: 'Use it for heads and legs, notes of two kinds, giving money to each other, and candles.',
    example: {
      question: 'There are 25 cars and scooters with 70 wheels. How many cars are there?',
      steps: [
        'If all were scooters: 25 × 2 = 50 wheels.',
        '70 − 50 = 20 extra, and each car adds 2.',
        '20 ÷ 2 = 10 cars.',
      ],
    },
    mistake: 'When A gives money to B, A goes down and B goes up. Change both.',
  },
  'algebra-progressions/linear/work-backwards': {
    meaning: 'If you know the end of the story, walk back to the start and undo each step.',
    why: 'Every step can be reversed: undo + with −, and undo × with ÷. The last step is undone first.',
    use: 'Use it when the final number is given and the starting number is asked for.',
    example: {
      question: 'A number is doubled, 6 is added, and the result is halved to give 20. What is the number?',
      steps: [
        'Undo the halving: 20 × 2 = 40.',
        'Undo adding 6: 40 − 6 = 34.',
        'Undo the doubling: 34 ÷ 2 = 17.',
      ],
    },
    mistake: 'If one-third is taken away, two-thirds is left. Divide by 2/3 when you go back.',
  },
  'algebra-progressions/quadratic/for-ax2-plus-bx-plus-c-0': {
    meaning: 'You can find the sum and the product of the two answers without solving the equation.',
    why: 'If the roots are p and q, then (x − p)(x − q) = x² − (p + q)x + pq. Compare this with the equation.',
    use: 'Use it when the question asks about the roots together, or when a student copied one term wrongly.',
    example: {
      question: 'What are the sum and product of the roots of x² − 9x + 20 = 0?',
      steps: [
        'Sum: 9. Product: 20.',
        'The roots are 4 and 5, since 4 + 5 = 9 and 4 × 5 = 20.',
      ],
    },
    mistake: 'Mind the minus sign: the sum is −b/a.',
  },
  'algebra-progressions/quadratic/factorise': {
    meaning: 'Look for two numbers that multiply to the last term and add up to the middle one.',
    why: 'Splitting the middle term lets you write the expression as two brackets. One of them must be 0.',
    use: 'Use it for most exam equations. The numbers are usually small.',
    example: {
      question: 'What are the roots of x² − 11x + 24 = 0?',
      steps: [
        '3 × 8 = 24 and 3 + 8 = 11.',
        'The roots are 3 and 8.',
      ],
    },
    mistake: 'For a length or an age, throw away the negative root.',
  },
  'algebra-progressions/quadratic/discriminant-b2-minus-4ac': {
    meaning: 'Work out b² − 4ac. Its sign tells you what kind of roots there are.',
    why: 'It stands under the square root in the full formula. You cannot take the root of a negative number, and the root of 0 gives one single answer.',
    use: 'Use it for “equal roots”, “real roots” or “no real roots”.',
    example: {
      question: 'For which k does x² + 8x + k = 0 have equal roots?',
      steps: [
        '8 × 8 = 64, so 64 − 4k = 0.',
        '64 ÷ 4 = 16, so k = 16.',
      ],
    },
    mistake: 'Equal roots means exactly 0, not “more than 0”.',
  },
  'algebra-progressions/quadratic/endless-roots': {
    meaning: 'When a root goes on forever, take away the first layer and the same thing is still inside. So call it x.',
    why: 'Endless minus one layer is still endless. That gives x² = number + x, which is an ordinary equation.',
    use: 'Use it for √(6 + √(6 + √(6 + …))).',
    example: {
      question: 'What is √(12 + √(12 + √(12 + …)))?',
      steps: [
        'x² = 12 + x.',
        '4 × 4 = 16 and 12 + 4 = 16, so x = 4.',
      ],
    },
    mistake: 'The value is positive, so ignore the negative root.',
  },
  'algebra-progressions/quadratic/largest-area-or-product': {
    meaning: 'If two numbers have a fixed total, their product is largest when they are equal.',
    why: 'Take 20: 1 × 19 = 19, 8 × 12 = 96 and 10 × 10 = 100. The closer they are, the larger the product.',
    use: 'Use it for the largest field with a given fence, or the largest product.',
    example: {
      question: 'Two numbers add up to 14. What is their largest possible product?',
      steps: [
        'Make them equal: 7 and 7.',
        '7 × 7 = 49.',
      ],
    },
    mistake: 'If a wall is one side of the field, only three sides need a fence. Then the best shape is not a square.',
  },
  'algebra-progressions/identities/squares': {
    meaning: 'When you square a sum, you get both squares and also twice the product.',
    why: 'Draw a square with side a + b. It splits into a square a², a square b² and two rectangles ab.',
    use: 'Use it to square numbers in your head: 53² = 50² + 2 × 50 × 3 + 3².',
    example: {
      question: 'What is 104²?',
      steps: [
        '10000 + 800 + 16 = 10816.',
      ],
    },
    mistake: '(a + b)² is not a² + b². The middle part is the one people forget.',
  },
  'algebra-progressions/identities/difference-of-squares': {
    meaning: 'The difference of two squares is their sum × their difference.',
    why: 'When you multiply (a + b)(a − b), the middle terms +ab and −ab cancel.',
    use: 'Use it to avoid squaring large numbers, or to multiply numbers like 998 × 1,002.',
    example: {
      question: 'What is 67² − 33²?',
      steps: [
        '67 + 33 = 100 and 67 − 33 = 34.',
        '100 × 34 = 3,400.',
      ],
    },
    mistake: 'It works for a minus sign only. a² + b² cannot be split like this.',
  },
  'algebra-progressions/identities/reciprocals': {
    meaning: 'Square x + 1/x and take away 2. For x − 1/x, square it and add 2.',
    why: 'In the middle you get 2 × x × 1/x, which is just 2. So it is easy to remove.',
    use: 'Use it whenever x and 1/x appear together.',
    example: {
      question: 'If x + 1/x = 6, what is x² + 1/x²?',
      steps: [
        '6 × 6 = 36.',
        '36 − 2 = 34.',
      ],
    },
    mistake: 'Do not find x itself. It is usually an ugly number.',
  },
  'algebra-progressions/identities/cubes': {
    meaning: 'To get a³ + b³ from the sum and the product, cube the sum and subtract 3 × product × sum.',
    why: 'Cubing a + b gives a³ + b³ and also 3ab(a + b). Take that extra part away.',
    use: 'Use it when a + b and ab are known.',
    example: {
      question: 'If a + b = 7 and ab = 10, what is a³ + b³?',
      steps: [
        '7 × 7 × 7 = 343.',
        '3 × 10 × 7 = 210.',
        '343 − 210 = 133.',
      ],
    },
    mistake: 'When a + b = 1, the sum becomes very simple. Look out for decimals that add up to 1.',
  },
  'algebra-progressions/identities/cubes-of-reciprocals': {
    meaning: 'Cube x + 1/x and subtract 3 times x + 1/x.',
    why: 'It is the rule for a³ + b³ with b = 1/x. The product ab is then 1.',
    use: 'Use it for “if x + 1/x = 3, find x³ + 1/x³”.',
    example: {
      question: 'If x + 1/x = 4, what is x³ + 1/x³?',
      steps: [
        '4 × 4 × 4 = 64.',
        '64 − 3 × 4 = 52.',
      ],
    },
    mistake: 'Do not subtract only 3. It is 3 times the value.',
  },
  'algebra-progressions/identities/three-squares': {
    meaning: 'Squaring three numbers added together gives their squares plus twice every pair product.',
    why: 'Each pair is met twice when you multiply the brackets: a × b and b × a.',
    use: 'Use it when a² + b² + c² and ab + bc + ca are given or asked for.',
    example: {
      question: 'If a + b + c = 9 and ab + bc + ca = 26, what is a² + b² + c²?',
      steps: [
        '9 × 9 = 81.',
        '81 − 2 × 26 = 29.',
      ],
    },
    mistake: 'Do not forget to double the pair products.',
  },
  'algebra-progressions/identities/difference-of-cubes': {
    meaning: 'To get a³ − b³ from the difference and the product, cube the difference and add 3 × product × difference.',
    why: 'Cubing a − b takes away 3ab(a − b). So you put it back.',
    use: 'Use it when a − b and ab are known.',
    example: {
      question: 'If a − b = 3 and ab = 10, what is a³ − b³?',
      steps: [
        '3 × 3 × 3 = 27.',
        '3 × 10 × 3 = 90.',
        '27 + 90 = 117, and indeed 125 − 8 = 117.',
      ],
    },
    mistake: 'Here you add. For a³ + b³ you subtract.',
  },
  'algebra-progressions/ap/nth-term': {
    meaning: 'In an AP you add the same number d every time. To reach the n-th term, you take n − 1 steps.',
    why: 'You are already standing on the first term. So only n − 1 steps are needed, not n.',
    use: 'Use it to find any far-off term, or d and a from two given terms.',
    example: {
      question: 'What is the 15th term of 7, 10, 13, …?',
      steps: [
        'The step is 3, and 15 − 1 = 14 steps are needed.',
        '7 + 14 × 3 = 49.',
      ],
    },
    mistake: 'Do not multiply by 15. That goes one step too far.',
  },
  'algebra-progressions/ap/sum-of-an-ap': {
    meaning: 'Take the average of the first and last terms, and multiply by the number of terms.',
    why: 'First + last equals second + second last, and so on. So every pair gives the same sum.',
    use: 'Use it for savings that grow by a fixed amount, seats in rows, or multiples of a number.',
    example: {
      question: 'What is the sum of 4, 9, 14, … up to 12 terms?',
      steps: [
        'The last term is 4 + 11 × 5 = 59.',
        '(4 + 59) × 12 ÷ 2 = 378.',
      ],
    },
    mistake: 'Find the last term first. The number of terms must be exact.',
  },
  'algebra-progressions/ap/number-of-terms': {
    meaning: 'To count the terms, find how many steps lie between the first and the last, and add 1.',
    why: 'Fence posts: 5 gaps need 6 posts. The terms are the posts.',
    use: 'Use it for “how many numbers between 100 and 300 are divisible by 7”.',
    example: {
      question: 'How many terms are there in 6, 10, 14, …, 102?',
      steps: [
        '(102 − 6) ÷ 4 = 24.',
        '24 + 1 = 25.',
      ],
    },
    mistake: 'Forgetting the + 1 is the usual mistake.',
  },
  'algebra-progressions/ap/three-numbers-in-ap': {
    meaning: 'If three numbers are in AP, name the middle one a. Then their sum is just 3a.',
    why: 'The −d and +d cancel when you add. So the sum gives you the middle number at once.',
    use: 'Use it when the sum and the product of three terms are given.',
    example: {
      question: 'Three numbers in AP add up to 24 and their product is 440. What are they?',
      steps: [
        'The middle one is 24 ÷ 3 = 8.',
        '440 ÷ 8 = 55 = 5 × 11.',
        'They are 5, 8 and 11.',
      ],
    },
    mistake: 'Do not call them a, a + d and a + 2d here. It makes the sums longer.',
  },
  'algebra-progressions/ap/a-term-from-the-sum': {
    meaning: 'The sum of 10 terms minus the sum of 9 terms leaves only the 10th term.',
    why: 'Both sums contain the same first 9 terms. Subtracting removes them.',
    use: 'Use it when a formula for the sum is given, such as 3n² + 5n.',
    example: {
      question: 'The sum of n terms is n² + 2n. What is the 6th term?',
      steps: [
        'Sum of 6: 36 + 12 = 48.',
        'Sum of 5: 25 + 10 = 35.',
        '48 − 35 = 13.',
      ],
    },
    mistake: 'The formula gives a total, not a term. Do not stop at 48.',
  },
  'algebra-progressions/gp/nth-term': {
    meaning: 'In a GP you multiply by the same number r every time. To reach the n-th term, multiply n − 1 times.',
    why: 'The first term needs no multiplication. Each later term needs one more.',
    use: 'Use it for doubling, halving, bouncing balls and compound growth.',
    example: {
      question: 'What is the 6th term of 5, 10, 20, …?',
      steps: [
        'r = 2, and 6 − 1 = 5 multiplications are needed.',
        '5 × 32 = 160.',
      ],
    },
    mistake: 'The power is n − 1, not n.',
  },
  'algebra-progressions/gp/sum-of-a-gp': {
    meaning: 'This adds up n terms of a GP in one step.',
    why: 'Multiply the sum by r and subtract the original. Nearly every term cancels, and only the two ends remain.',
    use: 'Use it for chain messages, grains on a chessboard and other quick growth.',
    example: {
      question: 'What is 1 + 3 + 9 + … up to 6 terms?',
      steps: [
        '3⁶ = 729.',
        '(729 − 1) ÷ (3 − 1) = 364.',
      ],
    },
    mistake: 'For doubling from 1, just take the next term and subtract 1.',
  },
  'algebra-progressions/gp/endless-sum': {
    meaning: 'If each term is a fixed fraction of the one before, the endless sum does not grow forever. It settles at a ÷ (1 − r).',
    why: 'The terms soon become almost nothing. So the total comes closer and closer to one number.',
    use: 'Use it for a ball that keeps bouncing, or players who take turns until someone wins.',
    example: {
      question: 'What is 12 + 4 + 4/3 + … without end?',
      steps: [
        'r = 1/3, so 1 − r = 2/3.',
        '12 ÷ 2 × 3 = 18.',
      ],
    },
    mistake: 'It works only if r is between −1 and 1. For a ball, count both up and down.',
  },
  'algebra-progressions/gp/three-numbers-in-gp': {
    meaning: 'If three numbers are in GP, name the middle one a. Then their product is just a³.',
    why: 'The ÷ r and × r cancel when you multiply. So the product gives you the middle number at once.',
    use: 'Use it when the product of three terms is given.',
    example: {
      question: 'Three numbers in GP have a product of 512 and add up to 28. What are they?',
      steps: [
        '8 × 8 × 8 = 512, so the middle one is 8.',
        'The other two add up to 20 and multiply to 64.',
        'They are 4 and 16.',
      ],
    },
    mistake: 'Use the product first, then the sum.',
  },
  'algebra-progressions/gp/repeating-decimals': {
    meaning: 'Two digits that repeat forever, right after the point, are simply those digits ÷ 99.',
    why: '0.232323… is 23/100 + 23/10,000 + …, a GP with r = 1/100. Its endless sum is 23/99.',
    use: 'Use it to turn a repeating decimal into a fraction. One repeating digit goes over 9, and three go over 999.',
    example: {
      question: 'What fraction is 0.454545…?',
      steps: [
        'It is 45/99.',
        'Divide both by 9 to get 5/11.',
      ],
    },
    mistake: '0.45 without repeating is 45/100. The dots make the difference.',
  },
  'algebra-progressions/indices-logs/multiply-and-divide': {
    meaning: 'When you multiply powers of the same base, add the powers. When you divide, subtract them.',
    why: '2³ × 2² is (2 × 2 × 2) × (2 × 2), which is five 2s.',
    use: 'Use it to simplify, or to take out a common factor such as 3ˣ.',
    example: {
      question: 'What is 5⁷ ÷ 5⁴?',
      steps: [
        '7 − 4 = 3.',
        '5³ = 125.',
      ],
    },
    mistake: 'The bases must be the same. 2³ × 3² cannot be joined like this.',
  },
  'algebra-progressions/indices-logs/power-of-a-power': {
    meaning: 'A power raised to another power: multiply the two. Anything to the power 0 is 1, and a minus power means “one over”.',
    why: '(2³)² is 2³ × 2³, which is six 2s: 3 × 2 = 6.',
    use: 'Use it to rewrite 8, 9, 27 or 32 as powers of 2 or 3, and for fractional powers.',
    example: {
      question: 'What is 16 to the power 3/4?',
      steps: [
        '16 = 2⁴.',
        '4 × 3 ÷ 4 = 3.',
        '2³ = 8.',
      ],
    },
    mistake: 'A minus power does not make the number negative: 2⁻³ is 1/8.',
  },
  'algebra-progressions/indices-logs/logs': {
    meaning: 'A log asks “which power?”. log of a product becomes a sum, and log of a quotient becomes a difference.',
    why: 'Logs are powers. When you multiply numbers, powers add up, so the logs add up too.',
    use: 'Use it to join two logs into one, or to bring a power down to the front.',
    example: {
      question: 'What is log₁₀ 25 + log₁₀ 4?',
      steps: [
        '25 × 4 = 100.',
        'log₁₀ 100 = 2.',
      ],
    },
    mistake: 'log (a + b) is not log a + log b. And you can only take the log of a positive number.',
  },
  'algebra-progressions/indices-logs/digits-in-ab': {
    meaning: 'To count the digits of a huge power, find b × log₁₀ a, take the whole part and add 1.',
    why: '10² has 3 digits and 10³ has 4. So a number with log 2-point-something has 3 digits.',
    use: 'Use it for “how many digits are there in 2⁶⁴”.',
    example: {
      question: 'Given log₁₀ 2 = 0.301, how many digits does 2³⁰ have?',
      steps: [
        '30 × 0.301 = 9.03.',
        'The whole part is 9, and 9 + 1 = 10 digits.',
      ],
    },
    mistake: 'Always add 1 to the whole part. Do not round it.',
  },
  'algebra-progressions/indices-logs/same-base': {
    meaning: 'If two powers with the same base are equal, their powers must be equal as well.',
    why: 'Each power of 2 is a different number. So the same result can come only from the same power.',
    use: 'Use it for equations like 2ˣ = 8ʸ⁺¹. First write everything with one base.',
    example: {
      question: 'If 4ˣ = 32, what is x?',
      steps: [
        '4 = 2² and 32 = 2⁵.',
        '2x = 5, and 5 ÷ 2 = 2.5.',
      ],
    },
    mistake: 'Make the bases equal first. You cannot compare 4 with 32 directly.',
  },
  'algebra-progressions/indices-logs/comparing-large-powers': {
    meaning: 'To compare large powers, take out a common power from all. Then only small bases are left to compare.',
    why: '2⁶⁰ is (2⁵)¹², which is 32¹². When all powers are 12, the largest base wins.',
    use: 'Use it for “which is the largest: 2⁶⁰, 3⁴⁸, 4³⁶ or 5²⁴”.',
    example: {
      question: 'Which is larger, 2⁴⁰ or 3³⁰?',
      steps: [
        'The HCF of 40 and 30 is 10.',
        '2⁴ = 16 and 3³ = 27.',
        '27 is larger, so 3³⁰ is larger.',
      ],
    },
    mistake: 'Do not judge by the base or the power alone.',
  },
  'algebra-progressions/indices-logs/chain-of-logs': {
    meaning: 'In a chain of logs, the middle numbers cancel, and only the first base and the last number remain.',
    why: 'log₂ 3 is log 3 ÷ log 2, and log₃ 4 is log 4 ÷ log 3. Multiply them, and log 3 disappears.',
    use: 'Use it when each log starts with the number the last one ended on.',
    example: {
      question: 'What is log₃ 5 × log₅ 9?',
      steps: [
        'The 5s cancel, leaving log₃ 9.',
        '3² = 9, so the answer is 2.',
      ],
    },
    mistake: 'It works for multiplying only, not for adding.',
  },
  'data-interpretation/tables/read-the-table-first': {
    meaning: 'Before any sum, spend five seconds reading what the table is about: title, units, rows and columns.',
    why: 'Many wrong answers come from good arithmetic on the wrong row, or from missing the word “thousands”.',
    use: 'Do this once for each table. It helps you with all of its questions.',
    example: {
      question: 'A table titled “Sales in thousands” shows 45 for May. How much was sold in May?',
      steps: [
        'The unit is thousands.',
        '45 × 1,000 = 45,000.',
      ],
    },
    mistake: 'Look for small notes under the table as well.',
  },
  'data-interpretation/tables/share': {
    meaning: 'A share is the part divided by the total, written out of 100.',
    why: 'It tells you how large one piece is, compared with the whole.',
    use: 'Use it for “what percent of the total”, pass percentages and market shares.',
    example: {
      question: 'A shop sold 80 fans out of 320 items. What share were fans?',
      steps: [
        '80 ÷ 320 × 100 = 25%.',
      ],
    },
    mistake: 'For an overall pass percentage, use total passed ÷ total who took it. Do not average the percentages.',
  },
  'data-interpretation/tables/use-only-what-you-need': {
    meaning: 'You do not need every number in the table. Pick the row and column that the question names, and ignore the rest.',
    why: 'A set gives you only a minute or so per question. Extra numbers are there to slow you down.',
    use: 'Use it for large tables, and whenever only one year or one city is asked about.',
    example: {
      question: 'A table has 5 cities and 6 years. How many numbers do you need to compare two cities in one year?',
      steps: [
        'One year, two cities: just 2 numbers.',
      ],
    },
    mistake: 'Put your finger on the row. It is easy to slip to the next line.',
  },
  'data-interpretation/growth/growth-percent': {
    meaning: 'Growth is the change divided by the old value, out of 100.',
    why: 'The old value is where you started, so it is what you compare with.',
    use: 'Use it to compare one year with the year before it.',
    example: {
      question: 'Sales go from 250 to 290. What is the growth?',
      steps: [
        '290 − 250 = 40.',
        '40 ÷ 250 × 100 = 16%.',
      ],
    },
    mistake: 'The base changes every year. For 2024, divide by 2023, not by the first year.',
  },
  'data-interpretation/growth/several-years': {
    meaning: 'For the growth over several years, use only the first and the last value.',
    why: 'You want to know how far you are from the start. The path in between does not matter.',
    use: 'Use it for “from 2020 to 2024”.',
    example: {
      question: 'Sales are 120 in 2020, 90 in 2022 and 180 in 2024. What is the growth from 2020 to 2024?',
      steps: [
        '180 − 120 = 60.',
        '60 ÷ 120 × 100 = 50%.',
      ],
    },
    mistake: 'Do not add the yearly percentages.',
  },
  'data-interpretation/growth/number-or-percent': {
    meaning: 'The year with the largest jump in numbers may not have the largest growth in percent.',
    why: 'A jump of 25 is huge when you start at 50, but small when you start at 300.',
    use: 'Remember it for “in which year was the percentage growth highest”.',
    example: {
      question: 'Sales go 50, 75, 105. Which rise is larger in percent?',
      steps: [
        '25 ÷ 50 × 100 = 50%.',
        '30 ÷ 75 × 100 = 40%.',
        'The first rise is larger in percent, although the second is larger in number.',
      ],
    },
    mistake: 'Skip the years with a fall at once. They cannot be the highest.',
  },
  'data-interpretation/pie/full-circle': {
    meaning: 'The full pie is 360°, and it stands for 100%. So 1% is a slice of 3.6°.',
    why: '360 shared among 100 percent gives 3.6 each.',
    use: 'Use it to move between degrees and percent.',
    example: {
      question: 'A slice has 54°. What percent is it?',
      steps: [
        '54 ÷ 3.6 = 15%.',
      ],
    },
    mistake: 'The degrees must add up to 360. Use that to find a missing slice.',
  },
  'data-interpretation/pie/angle-to-amount': {
    meaning: 'A slice’s amount is its fraction of the circle × the total.',
    why: 'A slice of 90° is a quarter of the circle, so it stands for a quarter of the money or people.',
    use: 'Use it when the total is given and the angles are shown.',
    example: {
      question: 'A family spends ₹40,000 a month. Food has a 126° slice. How much is spent on food?',
      steps: [
        '126 ÷ 360 = 0.35.',
        '40,000 × 0.35 = 14,000.',
      ],
    },
    mistake: 'To compare two slices, you can compare the angles directly. No total is needed.',
  },
  'data-interpretation/pie/percent-to-angle': {
    meaning: 'To draw or find an angle from a percentage, multiply it by 3.6.',
    why: 'Each percent takes 3.6° of the circle.',
    use: 'Use it when percentages are given and an angle is asked for, also after the total has changed.',
    example: {
      question: 'Rent is 35% of a budget. What angle does it have?',
      steps: [
        '35 × 3.6 = 126°.',
      ],
    },
    mistake: 'If one part grows, the total grows too. Find the new percentage first.',
  },
  'data-interpretation/average-ratio/combined-average': {
    meaning: 'Multiply each average by its number of people, add the totals, and divide by all the people.',
    why: 'A shop with 50 workers should count for more than a shop with 20. Totals take care of that.',
    use: 'Use it when a table shows group sizes and group averages.',
    example: {
      question: '20 people earn ₹400 on average, and 30 people earn ₹500. What is the average of all?',
      steps: [
        '20 × 400 + 30 × 500 = 23,000.',
        '23,000 ÷ 50 = 460.',
      ],
    },
    mistake: 'Never average the averages when the group sizes are different.',
  },
  'data-interpretation/average-ratio/ratio': {
    meaning: 'Write the two numbers side by side and divide both by the same number until nothing more fits.',
    why: 'A ratio only compares. Dividing both sides equally does not change the comparison.',
    use: 'Use it for “what is the ratio of … to …”.',
    example: {
      question: 'What is the ratio of 360 to 480?',
      steps: [
        'Divide both by 120.',
        '360 ÷ 120 = 3 and 480 ÷ 120 = 4.',
        'The ratio is 3 : 4.',
      ],
    },
    mistake: 'Keep the order of the question. “P to Q” means P comes first.',
  },
  'data-interpretation/average-ratio/average-of-averages': {
    meaning: 'The average of two averages is right only if both groups are equal in size.',
    why: 'The bigger group has more people behind its number, so it must pull more.',
    use: 'Remember it when an option is exactly the middle of the given averages. It is usually a trap.',
    example: {
      question: '10 students average 90 and 40 students average 60. Is the average 75?',
      steps: [
        '10 × 90 + 40 × 60 = 3,300.',
        '3,300 ÷ 50 = 66.',
        'No, it is 66.',
      ],
    },
    mistake: 'The true average lies closer to the larger group.',
  },
  'data-interpretation/caselets/turn-words-into-a-table': {
    meaning: 'A caselet is a table hidden in a paragraph. Draw the table first, and the questions become easy.',
    why: 'Reading the paragraph again for each question wastes time. A small table with rows and columns holds everything.',
    use: 'Use it whenever the data is given in words, such as boys and girls, hostel and home.',
    example: {
      question: 'Of 300 people, 60% are men, and 1/3 of the men drive. How many men drive?',
      steps: [
        'Men: 300 × 0.6 = 180.',
        '180 ÷ 3 = 60.',
      ],
    },
    mistake: 'Check every “of the rest” and “of the others”. It changes what you take the percentage of.',
  },
  'data-interpretation/caselets/two-groups-that-overlap': {
    meaning: 'Add the two groups, subtract the people in both, and add those in neither. That gives everybody.',
    why: 'People in both groups were counted twice. People in neither were not counted at all.',
    use: 'Use it for two subjects, two drinks or two newspapers.',
    example: {
      question: 'Of 90 people, 50 like tea, 45 like coffee and 15 like both. How many like neither?',
      steps: [
        '50 + 45 − 15 = 80.',
        '90 − 80 = 10.',
      ],
    },
    mistake: '“Only tea” means tea minus both.',
  },
  'data-interpretation/caselets/three-groups': {
    meaning: 'For three groups, add all three, subtract the three overlaps, and add back the part in the middle.',
    why: 'Someone in all three was added 3 times and then subtracted 3 times. So they must be put back once.',
    use: 'Use it for three newspapers, three games or three subjects.',
    example: {
      question: 'Three clubs have 30, 25 and 20 members. Pairs share 8, 6 and 5 members, and 3 are in all three. How many people are there?',
      steps: [
        '30 + 25 + 20 = 75.',
        '75 − 8 − 6 − 5 = 56.',
        '56 + 3 = 59.',
      ],
    },
    mistake: 'Check whether “both A and B” includes those who are in all three. It usually does.',
  },
  'data-interpretation/caselets/exactly-one-at-least-two': {
    meaning: 'To count people in two or more groups, add the overlaps and subtract twice the middle. Take that from “at least one” to get exactly one.',
    why: 'Someone in all three groups is counted in all three overlaps, but should count once. So two of the three counts are removed.',
    use: 'Use it for “exactly one”, “only one” or “at least two”.',
    example: {
      question: 'Pairs of clubs share 8, 6 and 5 members, and 3 are in all three. How many are in at least two clubs?',
      steps: [
        '8 + 6 + 5 = 19.',
        '19 − 2 × 3 = 13.',
      ],
    },
    mistake: '“Exactly two” is different: subtract the middle 3 times instead of 2.',
  },
  'number-theory/factorial-sums': {
    meaning: 'In a sum of factorials, find the first factorial that contains the divisor. All terms from there on leave 0.',
    why: 'Each factorial is built from the one before. Once the divisor is inside, it stays inside.',
    use: 'Use it for remainders of 1! + 2! + … + 100!, whatever the divisor.',
    example: {
      question: 'What is the remainder when 1! + 2! + … + 60! is divided by 5?',
      steps: [
        '5! = 120, so all terms from 5! leave 0.',
        '1 + 2 + 6 + 24 = 33.',
        '33 − 30 = 3, so the remainder is 3.',
      ],
    },
    mistake: 'Check from which factorial the divisor is really contained. For 9, it is 6!, not 3!.',
  },
  'number-theory/last-two-digits-of-7n': {
    meaning: 'The last two digits of powers of 7 repeat in a circle of four: 07, 49, 43, 01.',
    why: '7⁴ = 2,401 ends in 01. Multiplying by 01 changes nothing, so the pattern starts again.',
    use: 'Use it when the last two digits, or the remainder on dividing by 100, are asked for.',
    example: {
      question: 'What are the last two digits of 7²⁰²³?',
      steps: [
        '2,023 = 4 × 505 + 3, so the remainder is 3.',
        'The 3rd value is 43.',
      ],
    },
    mistake: 'Remainder 0 means the 4th value, 01.',
  },
  'number-theory/power-of-a-prime-p-in-n': {
    meaning: 'To find how many times a prime p divides n!, divide n by p, p², p³ and so on, and add the whole parts.',
    why: 'Every p-th number brings one p, and every p²-th number brings one more.',
    use: 'Use it for the highest power of a number in a factorial, and for trailing zeros.',
    example: {
      question: 'What is the highest power of 7 in 60! ?',
      steps: [
        '60 ÷ 7 gives 8 after dropping the decimals.',
        '60 ÷ 49 gives 1.',
        '8 + 1 = 9.',
      ],
    },
    mistake: 'For a number like 6 or 10, work with its largest prime.',
  },
  'number-theory/1-x-plus-1-y-1-n': {
    meaning: 'For 1/x + 1/y = 1/n, the number of positive pairs (x, y) is the number of factors of n².',
    why: 'The equation can be rewritten as (x − n)(y − n) = n². So each factor of n² gives one pair.',
    use: 'Use it for “how many ordered pairs of positive whole numbers satisfy …”.',
    example: {
      question: 'How many ordered pairs satisfy 1/x + 1/y = 1/4?',
      steps: [
        '4² = 16 = 2⁴.',
        '4 + 1 = 5 pairs.',
      ],
    },
    mistake: 'If (x, y) and (y, x) count as the same, use (factors + 1) ÷ 2.',
  },
  'counting-probability/n-identical-items-r-people': {
    meaning: 'To share n identical things among r people, line them up and place r − 1 dividers. The formula depends on whether someone may get nothing.',
    why: 'If all get at least 1, the dividers go into the n − 1 gaps. If 0 is allowed, things and dividers can be mixed freely.',
    use: 'Use it for identical coins or sweets given to people, or x + y + z = 10 in whole numbers.',
    example: {
      question: 'In how many ways can 5 identical pens go to 3 children, if some may get none?',
      steps: [
        '7C2 is needed.',
        '7 × 6 ÷ 2 = 21.',
      ],
    },
    mistake: 'The things must be identical. If they are different, use r × r × r … instead.',
  },
  'counting-probability/derangements': {
    meaning: 'A derangement is an arrangement in which nothing is in its own place.',
    why: 'Each new number comes from the two before: D₅ = 4 × (D₄ + D₃).',
    use: 'Use it for letters in wrong envelopes, or when exactly some of them are right.',
    example: {
      question: '5 letters go into 5 envelopes. In how many ways is exactly 1 right?',
      steps: [
        'Choose the right one: 5 ways.',
        'The other 4 are all wrong: 9 ways.',
        '5 × 9 = 45.',
      ],
    },
    mistake: '“Exactly 4 right out of 5” is impossible. The last one would be right too.',
  },
  'counting-probability/grid-paths': {
    meaning: 'A shortest route has m steps right and n steps up. Choose which of the m + n steps go up.',
    why: 'Every order of the steps gives a different route, and every route is such an order.',
    use: 'Use it for routes on streets. For routes through a point, multiply the two parts.',
    example: {
      question: 'How many shortest routes go 4 right and 3 up?',
      steps: [
        '7C3 is needed.',
        '7 × 6 × 5 ÷ 6 = 35.',
      ],
    },
    mistake: 'To avoid a point, subtract the routes that pass through it.',
  },
  'counting-probability/conditional': {
    meaning: 'P(A | B) is the chance of A when you already know that B has happened.',
    why: 'B is now certain, so only the results inside B count. Among them, look for those that are also in A.',
    use: 'Use it for “given that” and “it is known that”.',
    example: {
      question: 'A dice shows an even number. What is the chance that it is more than 3?',
      steps: [
        'The even numbers are 2, 4 and 6.',
        '4 and 6 fit, so it is 2/3.',
      ],
    },
    mistake: 'Divide by P(B), not by P(A).',
  },
  'counting-probability/expected-value': {
    meaning: 'The expected value is what you would get on average if you played very many times.',
    why: 'Each result counts as often as it happens. So multiply every value by its chance and add.',
    use: 'Use it for games, prizes and “is it worth playing?”.',
    example: {
      question: 'You win ₹60 with chance 1/6 and nothing otherwise. What do you win on average?',
      steps: [
        '60 × 1/6 = 10.',
        'On average it is ₹10 a game.',
      ],
    },
    mistake: 'Subtract the price of the ticket if there is one.',
  },
  'advanced-arithmetic/circular-track-same-direction': {
    meaning: 'Two runners on a circular track, going the same way, meet when the faster one is a full lap ahead.',
    why: 'The faster one must run one whole extra lap to catch the slower one from behind.',
    use: 'Use it for the first meeting anywhere on the track. In opposite directions, divide by the sum of the speeds.',
    example: {
      question: 'A track is 800 m long. Two riders go the same way at 12 and 8 m/s. When do they first meet?',
      steps: [
        '12 − 8 = 4 m/s.',
        '800 ÷ 4 = 200 seconds.',
      ],
    },
    mistake: 'Meeting at the starting point is a different question. That needs the LCM of the lap times.',
  },
  'advanced-arithmetic/alternate-days': {
    meaning: 'When people work on alternate days, find what one full cycle does. Count the cycles, then finish day by day.',
    why: 'The cycle repeats exactly, so it can be treated as one big step.',
    use: 'Use it for work in turns, and for helpers who come every second or third day.',
    example: {
      question: 'A does 1/8 and B 1/12 of a job on alternate days. How much is done in 2 days?',
      steps: [
        'Let the job be 24 units: 3 and 2 a day.',
        '3 + 2 = 5 units, so 5/24 of the job.',
      ],
    },
    mistake: 'Check who starts and who does the last piece.',
  },
  'advanced-arithmetic/head-start': {
    meaning: 'If one has a head start, find the gap first. Then divide it by the difference of the speeds.',
    why: 'Each hour the faster one closes only the difference. So the gap shrinks slowly.',
    use: 'Use it for police and thief, or a second train that leaves later.',
    example: {
      question: 'A train leaves at 9 am at 50 km/h. Another follows at 11 am at 75 km/h. When does it catch up?',
      steps: [
        'The gap is 50 × 2 = 100 km.',
        '75 − 50 = 25 km/h.',
        '100 ÷ 25 = 4 hours after 11 am, which is 3 pm.',
      ],
    },
    mistake: 'Count the time from when the second one starts.',
  },
  'advanced-arithmetic/ci-consecutive-years': {
    meaning: 'At compound interest, two amounts one year apart differ by one year’s interest on the earlier one.',
    why: 'The earlier amount is the money that works during that year.',
    use: 'Use it when amounts for two years in a row are given.',
    example: {
      question: 'A sum is ₹7,200 after 2 years and ₹8,640 after 3 years. What is the rate?',
      steps: [
        '8,640 − 7,200 = 1,440.',
        '1,440 ÷ 7,200 × 100 = 20%.',
      ],
    },
    mistake: 'Divide by the earlier amount, not by the first sum.',
  },
  'advanced-di/weighted-percentage': {
    meaning: 'For an overall percentage, add up all who qualified and divide by all who appeared.',
    why: 'A large centre counts more than a small one. Averaging the percentages treats them as equal.',
    use: 'Use it for overall pass percentages and combined market shares.',
    example: {
      question: '50% of 200 and 80% of 100 people qualify. What is the overall percentage?',
      steps: [
        '100 + 80 = 180 qualify out of 300.',
        '180 ÷ 300 × 100 = 60%.',
      ],
    },
    mistake: '(50 + 80) ÷ 2 = 65 is the trap answer.',
  },
  'advanced-di/revenue': {
    meaning: 'Revenue is units sold × price. Work it out row by row, and only then add or compare.',
    why: 'A product with fewer sales can still earn more if its price is high.',
    use: 'Use it when one table gives units and another gives prices.',
    example: {
      question: 'A sells 200 units at ₹50 and B sells 90 at ₹120. Which earns more?',
      steps: [
        '200 × 50 = 10,000.',
        '90 × 120 = 10,800.',
        'B earns more.',
      ],
    },
    mistake: 'Do not compare only the units or only the prices.',
  },
  'advanced-di/missing-value': {
    meaning: 'If one box in a row is empty, subtract the known numbers from the row total.',
    why: 'The total is all the boxes added together. Remove the known ones, and only the missing one is left.',
    use: 'Use it for tables with blanks. Start with a row or column that has only one blank.',
    example: {
      question: 'A row has 45, 30, a blank and 25, and its total is 140. What is missing?',
      steps: [
        '45 + 30 + 25 = 100.',
        '140 − 100 = 40.',
      ],
    },
    mistake: 'Check your number in the column total as well.',
  },
  'complex-arrangements/grid-method': {
    meaning: 'Draw a table with one row for each person and one column for each property: city, job, colour.',
    why: 'Your head cannot hold twelve facts, but paper can. When a box is filled, it often rules out others.',
    use: 'Use it when each person has two or more properties.',
    example: {
      question: 'Three friends have three jobs. Ana is not a doctor, and Ben is the lawyer. The jobs are doctor, lawyer and pilot. Who is the pilot?',
      steps: [
        'Ben is the lawyer, so Ana is a doctor or a pilot.',
        'Ana is not a doctor, so Ana is the pilot.',
      ],
    },
    mistake: 'Also write what is not possible. A cross is as useful as a tick.',
  },
  'complex-arrangements/order-of-clues': {
    meaning: 'Do not follow the clues in the order they are printed. Start with the exact ones, then the relative ones, and leave the “not” clues for last.',
    why: 'An exact clue fills a box at once. A “not” clue helps only when few boxes are left.',
    use: 'Use it in every seating or floor puzzle.',
    example: {
      question: 'Which clue comes first: “P is not at an end”, “Q is third” or “R is next to Q”?',
      steps: [
        '“Q is third” gives an exact place.',
        'Next comes “R is next to Q”, and last “P is not at an end”.',
      ],
    },
    mistake: 'Read all the clues once before you start writing.',
  },
  'complex-arrangements/two-cases': {
    meaning: 'If a clue allows two positions, draw both. Carry on with each until one of them breaks a clue.',
    why: 'Guessing one of them could cost you the whole set. Two small drawings are safer.',
    use: 'Use it when a clue says “next to” or “two seats away”.',
    example: {
      question: 'Q is third in a row of 5 and R is next to Q. P sits at place 4. Where is R?',
      steps: [
        'R can be at 2 or 4.',
        'Place 4 is taken by P, so R is at 2.',
      ],
    },
    mistake: 'Cross out the failed case clearly, so you do not use it again.',
  },
  'cryptarithm-logic/two-digit-letters': {
    meaning: 'A two-digit word AB is worth 10A + B. Add its reverse, and you get 11 × (A + B).',
    why: '(10A + B) + (10B + A) makes 11A + 11B.',
    use: 'Use it when AB + BA appears in a puzzle.',
    example: {
      question: 'AB + BA = 143. What is A + B?',
      steps: [
        '143 ÷ 11 = 13.',
      ],
    },
    mistake: 'A and B are digits, so A + B can be at most 18, or 17 if they differ.',
  },
  'cryptarithm-logic/leading-carry': {
    meaning: 'If two numbers are added and the answer has one digit more, that new first digit must be 1.',
    why: 'The largest carry from two digits is 1, because 9 + 9 + 1 = 19.',
    use: 'Use it first in puzzles like SEND + MORE = MONEY. It fixes one letter at once.',
    example: {
      question: 'In AB + CD = EFG, what is E?',
      steps: [
        'Two two-digit numbers add up to at most 198.',
        'So the new first digit E is 1.',
      ],
    },
    mistake: 'With three numbers added together, the carry can also be 2.',
  },
  'cryptarithm-logic/binary': {
    meaning: 'In binary there are only 0 and 1. So 1 + 1 becomes 0 with a 1 carried to the next place.',
    why: 'Two is written as 10 in binary, just as ten is written as 10 in our own system.',
    use: 'Use it to add binary numbers in columns.',
    example: {
      question: 'What is 101 + 11 in binary?',
      steps: [
        '101 is 5 and 11 is 3, and 5 + 3 = 8.',
        '8 in binary is 1000.',
      ],
    },
    mistake: 'When a column has 1 + 1 + 1, write 1 and carry 1.',
  },
  'cryptarithm-logic/weighing-coins': {
    meaning: 'Put the coins into three groups, not two. Each weighing then leaves only a third of them.',
    why: 'A balance has three results: left heavy, right heavy or equal. So one weighing can separate three groups.',
    use: 'Use it for “least number of weighings to find the heavy coin”.',
    example: {
      question: 'How many weighings find one heavy coin among 20?',
      steps: [
        '3 × 3 = 9 is too few, and 3 × 3 × 3 = 27 is enough.',
        'So 3 weighings are needed.',
      ],
    },
    mistake: 'This is for a coin known to be heavier. If you do not know whether it is heavy or light, it takes more.',
  },
  'series/look-at-the-gaps': {
    meaning: 'Write the gap between each pair of neighbours. If the gaps make no pattern, write the gaps between the gaps.',
    why: 'Most series are built by adding something. The gaps show you what was added.',
    use: 'Do this first in every number series. It solves about half of them.',
    example: {
      question: 'What comes next: 3, 7, 13, 21, 31?',
      steps: [
        'The gaps are 4, 6, 8, 10.',
        'The next gap is 12.',
        '31 + 12 = 43.',
      ],
    },
    mistake: 'Write the gaps down. Doing them in your head leads to slips.',
  },
  'series/multiplying-squares-and-primes': {
    meaning: 'If the gaps grow very fast, the series multiplies. Try “times 2 plus 1” and similar. Also look for squares, cubes and primes.',
    why: 'Adding grows slowly, but multiplying grows quickly. The speed tells you which one to try.',
    use: 'Use it when the last number is much larger than the first.',
    example: {
      question: 'What comes next: 5, 11, 23, 47?',
      steps: [
        '5 × 2 + 1 = 11 and 11 × 2 + 1 = 23.',
        '47 × 2 + 1 = 95.',
      ],
    },
    mistake: 'Test your rule on every pair, not only on the first one.',
  },
  'series/two-series-in-one': {
    meaning: 'Sometimes two series are mixed. Read the 1st, 3rd and 5th numbers alone, and then the 2nd, 4th and 6th.',
    why: 'Two simple patterns look confusing when they take turns.',
    use: 'Use it when the numbers go up, down, up, down, or when the series is long.',
    example: {
      question: 'What comes next: 2, 20, 4, 17, 6, 14?',
      steps: [
        'Odd places: 2, 4, 6, so the next is 8.',
        'Even places: 20, 17, 14.',
        'The next number is in an odd place, so it is 8.',
      ],
    },
    mistake: 'Check which of the two series the missing place belongs to.',
  },
  'series/letters': {
    meaning: 'Change letters into their positions: A is 1, B is 2, up to Z, which is 26. Then solve it as a number series.',
    why: 'Your eye sees patterns in numbers more easily than in letters. EJOTY marks 5, 10, 15, 20 and 25, so you never count from A.',
    use: 'Use it for letter series and for most coding questions.',
    example: {
      question: 'What comes next: C, F, I, L?',
      steps: [
        'Positions: 3, 6, 9, 12.',
        'The next is 15, which is O.',
      ],
    },
    mistake: 'After Z, go on with A again.',
  },
  'coding-decoding/reversed-alphabet': {
    meaning: 'In the reversed alphabet, A becomes Z, B becomes Y, and so on. The two positions always add up to 27.',
    why: 'A is 1 and Z is 26, which is 27 together. When one goes up by 1, the other goes down by 1.',
    use: 'Use it when early letters turn into late ones, such as A into Z or D into W.',
    example: {
      question: 'In the reversed alphabet, what is the code for E?',
      steps: [
        'E is 5.',
        '27 − 5 = 22, which is V.',
      ],
    },
    mistake: 'The sum is 27, not 26.',
  },
  'coding-decoding/shift-code': {
    meaning: 'Write the word above its code. See how many steps each letter has moved.',
    why: 'Usually every letter follows the same rule, or a simple one like +1, +2, +3.',
    use: 'Use it first in every letter-coding question.',
    example: {
      question: 'If BAD is coded as DCF, how is CAB coded?',
      steps: [
        'B to D, A to C and D to F are all +2.',
        'C to E, A to C and B to D.',
        'The code is ECD.',
      ],
    },
    mistake: 'Check all letters. The step may change from letter to letter.',
  },
  'coding-decoding/sentence-code': {
    meaning: 'If two sentences share one word, their codes share one code word. That is its code.',
    why: 'Nothing else is the same in both, so the common word and the common code must belong together.',
    use: 'Use it when whole sentences are coded, not single words.',
    example: {
      question: '“red car” is “pa lo” and “red bus” is “lo mi”. What is “car”?',
      steps: [
        '“red” is in both, and so is “lo”. So red = lo.',
        'The other word in the first is “pa”, so car = pa.',
      ],
    },
    mistake: 'The code words need not stand in the same order as the real words.',
  },
  'coding-decoding/swapped-symbols': {
    meaning: 'First write the line again with the real signs. Only then calculate, with × and ÷ before + and −.',
    why: 'If you change signs while calculating, you mix old and new signs.',
    use: 'Use it when the question says “+ means ×” and so on.',
    example: {
      question: 'If + means ×, and × means −, what is 5 + 3 × 4?',
      steps: [
        'Rewrite it: 5 × 3 − 4.',
        '15 − 4 = 11.',
      ],
    },
    mistake: 'Do not calculate from left to right. The order of operations still counts.',
  },
  'blood-relations/mothers-or-fathers-brother': {
    meaning: 'The brother of your mother or of your father is your uncle. A sister of theirs is your aunt.',
    why: 'He is in your parents’ generation, but he is not your parent.',
    use: 'Use it when a clue goes up one step to a parent and then sideways to a brother.',
    example: {
      question: 'K is the brother of Sita’s mother. How is K related to Sita?',
      steps: [
        'Go up from Sita to her mother.',
        'Then sideways to her brother.',
        'K is Sita’s uncle.',
      ],
    },
    mistake: 'Check whether the person is male or female. A name alone does not tell you.',
  },
  'blood-relations/sons-or-daughters-son': {
    meaning: 'The son of your son or of your daughter is your grandson. The daughter of either is your granddaughter.',
    why: 'You go down two steps: to your child, and then to your child’s child.',
    use: 'Use it when a clue goes down two generations.',
    example: {
      question: 'P is the father of Q, and R is the son of Q. How is R related to P?',
      steps: [
        'One step down from P is Q.',
        'One more step down is R, a male.',
        'R is the grandson of P.',
      ],
    },
    mistake: 'It does not matter whether Q is a man or a woman.',
  },
  'blood-relations/spouses-brother': {
    meaning: 'The brother of your husband or wife is your brother-in-law. Your sister’s husband is one too.',
    why: '“In-law” means that the relation comes through a marriage, not through birth.',
    use: 'Use it when the path crosses a marriage.',
    example: {
      question: 'A is the wife of B, and C is the brother of B. How is C related to A?',
      steps: [
        'From A go to her husband B.',
        'Then go to his brother C.',
        'C is A’s brother-in-law.',
      ],
    },
    mistake: 'Draw a double line for marriage and a single line for children. It keeps the two apart.',
  },
  'blood-relations/only-son-of-my-father': {
    meaning: '“The only son of my father” is the speaker, if the speaker is a man. If it is a woman, he is her brother.',
    why: 'The father has just one son. A male speaker is a son himself, so it must be him.',
    use: 'Use it for riddles about photographs and pointing at people.',
    example: {
      question: 'A man says: “Her mother is the wife of my father’s only son.” Who is she?',
      steps: [
        'My father’s only son is the man himself.',
        'So her mother is his wife.',
        'She is his daughter.',
      ],
    },
    mistake: 'Start from the end of the sentence and work back to the beginning.',
  },
  'direction-sense/shortest-distance': {
    meaning: 'Add up all north and south moves, and all east and west moves. The two results form a right triangle.',
    why: 'Moves in opposite directions cancel. What is left is one straight step north or south and one east or west.',
    use: 'Use it when the question asks how far the person is from the start.',
    example: {
      question: 'A man walks 9 m north, 12 m east and then 4 m south. How far is he from the start?',
      steps: [
        'North: 9 − 4 = 5 m. East: 12 m.',
        '25 + 144 = 169.',
        '√169 = 13 m.',
      ],
    },
    mistake: 'The total distance walked is not the distance from the start.',
  },
  'direction-sense/morning-shadow': {
    meaning: 'In the morning the sun is in the east, so shadows fall to the west.',
    why: 'A shadow always falls on the side away from the sun.',
    use: 'Use it when a question says “one morning” or “after sunrise”.',
    example: {
      question: 'One morning Anu sees her shadow right in front of her. Which way is she facing?',
      steps: [
        'Morning shadows point west.',
        'Her shadow is in front, so she faces west.',
      ],
    },
    mistake: 'At noon there is hardly any shadow, so nothing can be said.',
  },
  'direction-sense/evening-shadow': {
    meaning: 'In the evening the sun is in the west, so shadows fall to the east.',
    why: 'It is the same rule: the shadow is opposite to the sun.',
    use: 'Use it when a question says “one evening” or “before sunset”.',
    example: {
      question: 'One evening a pole’s shadow falls to Raj’s left. Which way is he facing?',
      steps: [
        'Evening shadows point east.',
        'If east is on his left, he faces south.',
      ],
    },
    mistake: 'Draw the four directions on paper. Left and right change when the person turns.',
  },
  'direction-sense/common-triples': {
    meaning: 'These sets of three numbers always fit a right triangle. If you see two of them, you know the third.',
    why: '3 × 3 + 4 × 4 = 25, which is 5 × 5. All multiples work too, such as 9-12-15.',
    use: 'Use it to skip the square root in distance questions.',
    example: {
      question: 'Sam walks 15 m south and 8 m west. How far is he from the start?',
      steps: [
        '8 and 15 belong to 8-15-17.',
        'He is 17 m away.',
      ],
    },
    mistake: 'The largest number is always the slanting side.',
  },
  'seating-arrangement/facing-north': {
    meaning: 'If the people in a row face north, just like you looking at the paper, their left is your left.',
    why: 'You both look in the same direction. If they face south, left and right are swapped.',
    use: 'Use it for rows. Draw a small arrow to remember which way they face.',
    example: {
      question: 'Five people face north. P is at the left end, and Q is second to the right of P. In which place is Q?',
      steps: [
        'P is in place 1.',
        'Two places to the right is place 3.',
      ],
    },
    mistake: 'For a row facing south, their left is on your right.',
  },
  'seating-arrangement/facing-the-centre': {
    meaning: 'At a round table where all face the centre, going to someone’s right means going anticlockwise.',
    why: 'Imagine yourself at the bottom of the circle, looking up at the centre. Your right hand points to the right, which is the anticlockwise way.',
    use: 'Use it for every circle question where people face the centre.',
    example: {
      question: 'A, B, C and D sit around a table facing the centre, in clockwise order. Who is on A’s right?',
      steps: [
        'Right means anticlockwise.',
        'One step back from A is D.',
      ],
    },
    mistake: 'If they face outside, right becomes clockwise.',
  },
  'seating-arrangement/opposite-in-a-circle-of-n': {
    meaning: 'In a circle with an even number of people, the person opposite is half the circle away.',
    why: 'With 8 people, 4 steps to the left or 4 to the right bring you to the same seat.',
    use: 'Use it for “sits opposite” with 6 or 8 people.',
    example: {
      question: '8 people sit in seats 1 to 8 around a table. Who is opposite seat 3?',
      steps: [
        '8 ÷ 2 = 4.',
        '3 + 4 = 7, so it is seat 7.',
      ],
    },
    mistake: 'With an odd number of people, nobody sits exactly opposite.',
  },
  'syllogism/all-a-are-b': {
    meaning: 'If all A are B, the A circle lies inside the B circle. So some B are A, but perhaps not all.',
    why: 'All dogs are animals, but not all animals are dogs.',
    use: 'Use it whenever a statement starts with “all” or “every”.',
    example: {
      question: 'All cars are machines. Does it follow that all machines are cars?',
      steps: [
        'The car circle is inside the machine circle.',
        'There can be machines outside it.',
        'So it does not follow. Only “some machines are cars” does.',
      ],
    },
    mistake: 'Turning an “all” sentence around is the commonest trap.',
  },
  'syllogism/no-a-is-b': {
    meaning: 'If no A is B, the two circles do not touch. So no B is A either.',
    why: 'Not touching works in both directions.',
    use: 'Use it for statements with “no” or “none”.',
    example: {
      question: 'No fish is a bird. Is it certain that no bird is a fish?',
      steps: [
        'The two circles are apart.',
        'So yes, it is certain.',
      ],
    },
    mistake: 'This one can be turned around safely. “All” cannot.',
  },
  'syllogism/some-a-are-b': {
    meaning: 'If some A are B, the circles overlap. So some B are A. Nothing more is certain.',
    why: 'The shared part belongs to both. What lies outside it is unknown.',
    use: 'Use it for statements with “some”.',
    example: {
      question: 'Some students are singers. Does it follow that some students are not singers?',
      steps: [
        '“Some” may even mean all.',
        'So it does not follow.',
      ],
    },
    mistake: 'In these questions, “some” means “at least one”, not “only some”.',
  },
  'syllogism/all-plus-all': {
    meaning: 'If all A are B and all B are C, then all A are C.',
    why: 'A small circle sits in a middle one, which sits in a large one. So the small one is inside the large one.',
    use: 'Use it when two “all” statements share a middle word.',
    example: {
      question: 'All buses are vehicles. All vehicles need fuel. What follows for buses?',
      steps: [
        'Buses are inside vehicles, and vehicles are inside things that need fuel.',
        'So all buses need fuel.',
      ],
    },
    mistake: '“All A are B” and “some B are C” gives nothing about A and C.',
  },
  'syllogism/either-or': {
    meaning: '“Some A are B” and “no A is B” are exact opposites. If neither is certain alone, one of the two must still be true.',
    why: 'Either the circles touch or they do not. There is no third way.',
    use: 'Use it when both conclusions fail alone, but talk about the same two things.',
    example: {
      question: 'Conclusions: “Some cups are pots” and “No cup is a pot”. Neither is certain. What is the answer?',
      steps: [
        'They are about the same pair and are opposites.',
        'So either the first or the second is true.',
      ],
    },
    mistake: 'Both conclusions must have the same two things in them.',
  },
  'data-sufficiency/step-1': {
    meaning: 'Cover statement II with your hand. Can you answer with statement I alone?',
    why: 'The question is not “what is the answer” but “is this enough to find it”. So each statement needs its own test.',
    use: 'This is always your first step.',
    example: {
      question: 'What is x? Statement I says x + 3 = 10. Is it enough alone?',
      steps: [
        'Only x = 7 fits.',
        'One single answer, so it is enough.',
      ],
    },
    mistake: 'Do not use anything from statement II here.',
  },
  'data-sufficiency/step-2': {
    meaning: 'Now forget statement I, and test statement II alone.',
    why: 'What you learned from I may trick you into thinking that II is enough.',
    use: 'This is always your second step, even if statement I was enough.',
    example: {
      question: 'What is x? Statement II says x² = 49. Is it enough alone?',
      steps: [
        'x can be 7 or −7.',
        'Two answers, so it is not enough.',
      ],
    },
    mistake: 'A square usually hides a negative answer as well.',
  },
  'data-sufficiency/step-3': {
    meaning: 'Put the two together only if each of them failed alone.',
    why: 'If one of them is already enough, the answer to the question is settled.',
    use: 'This is your last step.',
    example: {
      question: 'How old is Ria? I: she is 4 years older than Sam. II: Sam is 12. Which do you need?',
      steps: [
        'I alone fails and II alone fails.',
        'Together: 12 + 4 = 16.',
        'Both are needed.',
      ],
    },
    mistake: 'Even together they may not be enough. Then the answer is “cannot be found”.',
  },
  'data-sufficiency/yes-no-questions': {
    meaning: 'In a yes/no question, a sure “no” is also an answer. So such a statement is enough.',
    why: 'The question asks whether you can decide. “Definitely no” is a clear decision.',
    use: 'Use it for questions that start with “Is …?”.',
    example: {
      question: 'Is n even? Statement I says n = 2k + 1 for a whole number k. Is it enough?',
      steps: [
        'Then n is always odd.',
        'The answer is a sure “no”, so it is enough.',
      ],
    },
    mistake: 'Only “sometimes yes, sometimes no” means that it is not enough.',
  },
  'critical-reasoning/assumption': {
    meaning: 'An assumption is something the speaker believes but does not say. Without it, the statement makes no sense.',
    why: 'Test it by saying the opposite. If the statement falls apart, it was an assumption.',
    use: 'Use it for questions with “Assumptions: I … II …”.',
    example: {
      question: '“Take the bus to reach on time.” Is “the bus runs today” an assumption?',
      steps: [
        'Say the opposite: the bus does not run today.',
        'Then the advice is useless.',
        'So it is an assumption.',
      ],
    },
    mistake: 'Something that is merely true or likely is not an assumption.',
  },
  'critical-reasoning/conclusion': {
    meaning: 'A conclusion must follow from the statement alone, with nothing added.',
    why: 'If you can imagine a case where the statement is true but the conclusion is false, it does not follow.',
    use: 'Use it for “Which conclusion must be true?”.',
    example: {
      question: '“Every room on this floor has a fan. Room 12 is on this floor.” What must be true?',
      steps: [
        'All rooms on the floor have a fan.',
        'Room 12 is one of them.',
        'So room 12 has a fan.',
      ],
    },
    mistake: 'Do not use your own knowledge of the world.',
  },
  'critical-reasoning/strong-argument': {
    meaning: 'A strong argument gives a real and important reason that is directly about the question.',
    why: 'Feelings, habits and “others do it” may sound good, but prove nothing.',
    use: 'Use it for “Should …?” questions with arguments for and against.',
    example: {
      question: 'Should helmets be compulsory? “Yes, they reduce head injuries.” Is it strong?',
      steps: [
        'It is about the main point, which is safety.',
        'It is realistic and important.',
        'So it is strong.',
      ],
    },
    mistake: 'Whether you agree or not does not matter.',
  },
  'critical-reasoning/course-of-action': {
    meaning: 'A good course of action helps to solve the problem, can really be done, and is not too extreme.',
    why: 'An action that creates a bigger problem than it solves is no solution.',
    use: 'Use it for questions with “Actions: I … II …”.',
    example: {
      question: 'Many people fall ill from river water. Action: “Warn people and supply clean water.” Does it follow?',
      steps: [
        'It deals with the problem directly.',
        'It can be done.',
        'So it follows.',
      ],
    },
    mistake: '“Close the whole city” type actions are nearly always wrong.',
  },
  'clocks-calendars/angle': {
    meaning: 'Put the hour H and the minutes M into 30H − 5.5M, and drop the minus sign if there is one.',
    why: 'The hour hand moves 30° an hour and half a degree a minute. The minute hand moves 6° a minute. The difference is 5.5M.',
    use: 'Use it for the angle between the hands at any time.',
    example: {
      question: 'What is the angle at 5:30?',
      steps: [
        '30 × 5 = 150 and 5.5 × 30 = 165.',
        '165 − 150 = 15°.',
      ],
    },
    mistake: 'If the answer is more than 180°, subtract it from 360°. For 12 o’clock, use H = 0.',
  },
  'clocks-calendars/hands-overlap': {
    meaning: 'The two hands lie on each other 11 times in 12 hours, so 22 times a day.',
    why: 'Between two meetings, a little more than an hour passes: about 65.45 minutes. So 12 hours have room for only 11.',
    use: 'Use it for “how many times do the hands overlap”.',
    example: {
      question: 'How often do the hands overlap from midnight to the next midnight?',
      steps: [
        '11 times in 12 hours.',
        '11 × 2 = 22 times.',
      ],
    },
    mistake: 'It is not 24. The hands form a right angle 44 times a day.',
  },
  'clocks-calendars/odd-days': {
    meaning: 'An ordinary year pushes the weekday forward by 1. A leap year pushes it by 2.',
    why: '365 = 52 weeks + 1 day. 366 = 52 weeks + 2 days.',
    use: 'Use it to find the weekday of the same date in another year.',
    example: {
      question: '15 August 2021 was a Sunday. What day was 15 August 2022?',
      steps: [
        'No 29 February lies between them, so the shift is 1 day.',
        'It was a Monday.',
      ],
    },
    mistake: 'Count 2 days only if a 29 February lies between the two dates.',
  },
  'clocks-calendars/leap-year': {
    meaning: 'A year divisible by 4 is a leap year. But a year ending in 00 must be divisible by 400.',
    why: 'A year is a little shorter than 365.25 days. Skipping three century years in every four hundred years corrects this.',
    use: 'Use it before you count odd days.',
    example: {
      question: 'Were 1900 and 2000 leap years?',
      steps: [
        '1900 is not divisible by 400, so it was not.',
        '2000 ÷ 400 = 5, so it was.',
      ],
    },
    mistake: '2100 will not be a leap year either.',
  },
  'analogy-odd-one-out/number-pairs': {
    meaning: 'To link two numbers, try the square, the square plus or minus 1, the square plus the number, the cube, and then simple multiples.',
    why: 'Test writers use these few links again and again.',
    use: 'Use it for number pairs like 6 : 42.',
    example: {
      question: '5 : 26 is like 8 : ?',
      steps: [
        '5 × 5 + 1 = 26.',
        '8 × 8 + 1 = 65.',
      ],
    },
    mistake: 'If two links fit the first pair, look at the options to see which one is meant.',
  },
  'analogy-odd-one-out/word-pairs': {
    meaning: 'Say the link as a full sentence. Then use the very same sentence for the second pair.',
    why: 'A clear sentence stops you from choosing a word that is only “somehow related”.',
    use: 'Use it for word pairs.',
    example: {
      question: 'Bird : Nest is like Bee : ?',
      steps: [
        '“A bird lives in a nest.”',
        '“A bee lives in a …” gives hive.',
      ],
    },
    mistake: 'Keep the order. “A lives in B” is not “B lives in A”.',
  },
  'analogy-odd-one-out/odd-one-out': {
    meaning: 'Do not look for the strange one. Look for what three of the four have in common.',
    why: 'Each item is special in some way. Only a shared property tells you which one is left out.',
    use: 'Use it for “find the odd one out”.',
    example: {
      question: 'Which is the odd one out: 9, 16, 25, 30?',
      steps: [
        '9, 16 and 25 are squares.',
        '30 is not a square.',
      ],
    },
    mistake: 'If a property fits only two of them, it is the wrong property.',
  },
  'ranking-order/total': {
    meaning: 'Add the ranks from both sides and subtract 1. That gives the number of people.',
    why: 'The person was counted twice, once from the left and once from the right.',
    use: 'Use it when one person’s place from both ends is given.',
    example: {
      question: 'Lata is 9th from the top and 14th from the bottom. How many students are there?',
      steps: [
        '9 + 14 = 23.',
        '23 − 1 = 22.',
      ],
    },
    mistake: 'It works for one person only, not for two different people.',
  },
  'ranking-order/other-end': {
    meaning: 'To find the rank from the other end, subtract the rank from the total and add 1.',
    why: 'Subtracting gives the people behind you. Then you must count yourself.',
    use: 'Use it to change “from the top” into “from the bottom”.',
    example: {
      question: 'In a class of 45, Dev is 12th from the top. What is his rank from the bottom?',
      steps: [
        '45 − 12 = 33.',
        '33 + 1 = 34.',
      ],
    },
    mistake: 'Do not stop at 33.',
  },
  'ranking-order/between-two-people': {
    meaning: 'To count the people between two persons, add their ranks from the two ends and take that from the total.',
    why: 'Everybody up to the first person and everybody from the second one on is removed. Those in the middle are left.',
    use: 'Use it when one rank is from the left and the other is from the right.',
    example: {
      question: 'In a row of 50, A is 15th from the left and B is 20th from the right. How many are between them?',
      steps: [
        '15 + 20 = 35.',
        '50 − 35 = 15.',
      ],
    },
    mistake: 'If the two ranks add up to more than the total, they overlap. Then it is left + right − total − 2.',
  },
  'quick-puzzles/two-sets': {
    meaning: 'Add the two groups and subtract those in both. That gives the people in at least one group. The rest are in neither.',
    why: 'People in both groups were counted twice.',
    use: 'Use it for two games, two languages or two drinks.',
    example: {
      question: 'Of 40 students, 22 learn Hindi, 18 learn French and 7 learn both. How many learn neither?',
      steps: [
        '22 + 18 − 7 = 33.',
        '40 − 33 = 7.',
      ],
    },
    mistake: '“Only Hindi” means Hindi minus both.',
  },
  'quick-puzzles/new-operator': {
    meaning: 'A new sign is just a small recipe. Put the numbers in and follow it, starting with the innermost bracket.',
    why: 'The sign has no meaning of its own. The question tells you all you need.',
    use: 'Use it for signs like $, @ or # with a given rule.',
    example: {
      question: 'If a # b means 2a + b, what is 3 # (1 # 4)?',
      steps: [
        '1 # 4 is 2 × 1 + 4 = 6.',
        '3 # 6 is 2 × 3 + 6 = 12.',
      ],
    },
    mistake: 'Keep the order. a # b may differ from b # a.',
  },
  'quick-puzzles/climb-and-slip': {
    meaning: 'Take the last climb out first. Then divide what is left by the gain of one round, and add the last climb.',
    why: 'Once the top is reached, there is no slipping back.',
    use: 'Use it for monkeys on poles and snails in wells.',
    example: {
      question: 'A snail climbs 4 m by day and slips 2 m at night, in a 10 m well. On which day does it get out?',
      steps: [
        '10 − 4 = 6 m before the last climb.',
        'It gains 2 m a day, and 6 ÷ 2 = 3 days.',
        'It gets out on day 3 + 1 = 4.',
      ],
    },
    mistake: 'Dividing 10 by 2 gives 5, which is one day too many.',
  },
  'sentence-completion/contrast-words': {
    meaning: 'Words like “although” and “but” turn the sentence around. The two halves say opposite things.',
    why: 'These words exist to show a surprise. If one half is good, the other must be bad.',
    use: 'Look for them before you look at the options.',
    example: {
      question: 'Although the test was hard, most students found it ___. (tiring / manageable)',
      steps: [
        '“Although” shows a contrast.',
        'Hard is opposed to manageable.',
        'The answer is “manageable”.',
      ],
    },
    mistake: 'Do not pick a word just because it fits well next to the blank.',
  },
  'sentence-completion/support-words': {
    meaning: 'Words like “because” and “therefore” keep the same direction. The two halves agree.',
    why: 'They show a reason or a result, so one half explains the other.',
    use: 'Use it when you see because, so, therefore or moreover.',
    example: {
      question: 'Because the road was flooded, the buses were ___. (delayed / early)',
      steps: [
        '“Because” gives a reason.',
        'A flood makes buses late.',
        'The answer is “delayed”.',
      ],
    },
    mistake: 'Check which half is the reason and which is the result.',
  },
  'sentence-completion/fixed-pairs': {
    meaning: 'Some words always go with the same small word: capable of, depend on, comply with.',
    why: 'There is no rule behind them. They are habits of the language, so learn them as pairs.',
    use: 'Use it when the options are small words such as of, on, to and with.',
    example: {
      question: 'She is capable ___ leading the team. (of / to)',
      steps: [
        '“Capable” always takes “of”.',
        'She is capable of leading the team.',
      ],
    },
    mistake: 'Do not translate from your own language. The small word is often different.',
  },
  'sentence-completion/tone': {
    meaning: 'First decide whether the blank needs a good word or a bad one. Then look at the options.',
    why: 'This removes two of the four options in a few seconds.',
    use: 'Use it when you do not know every word in the options.',
    example: {
      question: 'The manager praised her ___ work. (careless / thorough)',
      steps: [
        '“Praised” is positive.',
        'So the blank needs a positive word.',
        'The answer is “thorough”.',
      ],
    },
    mistake: 'Look at the whole sentence. One “not” turns the tone around.',
  },
  'passage-recall/first-read': {
    meaning: 'While you read, catch six things: who, what, where, when, why, and how it ended.',
    why: 'You cannot remember every word. These six points carry the whole story.',
    use: 'Use it during the first reading, before the passage disappears.',
    example: {
      question: '“On Monday, Ravi missed his train to Pune because of rain, so he took a bus.” What do you keep?',
      steps: [
        'Who and when: Ravi, Monday.',
        'What and why: missed the train to Pune, because of rain.',
        'Result: took a bus.',
      ],
    },
    mistake: 'Do not try to learn sentences by heart.',
  },
  'passage-recall/writing': {
    meaning: 'Write the points in the same order as the passage, in full sentences of your own.',
    why: 'The order helps you remember, and the reader can check your text against the original.',
    use: 'Use it when you start to type.',
    example: {
      question: 'Turn “Ravi, Monday, train, rain, bus” into sentences.',
      steps: [
        'On Monday, Ravi missed his train because of rain.',
        'So he went by bus.',
      ],
    },
    mistake: 'Do not add your own opinion or new facts.',
  },
  'passage-recall/keep': {
    meaning: 'Names, numbers and reasons must be right. They are the easiest things to check.',
    why: 'A summary with a wrong name or date shows that the passage was not understood.',
    use: 'Say them in your head once more just before the passage disappears.',
    example: {
      question: '“The shop sold 240 lamps in May, as prices fell by 10%.” What must be kept?',
      steps: [
        'Numbers: 240 lamps and 10%.',
        'Time: May.',
        'Reason: prices fell.',
      ],
    },
    mistake: 'If you are not sure of a number, leave it out. A wrong one is worse.',
  },
  'email-writing/subject': {
    meaning: 'The subject line tells the reader in a few words what the email is about.',
    why: 'People get many emails. A clear subject gets yours opened.',
    use: 'Write it before the email itself.',
    example: {
      question: 'You want leave on 5 June for a wedding. What is a good subject?',
      steps: [
        'Say what and when.',
        '“Leave request for 5 June”.',
      ],
    },
    mistake: '“Hello” or “Important” says nothing.',
  },
  'email-writing/opening': {
    meaning: 'Greet the person, and say in the first sentence why you are writing.',
    why: 'A busy reader should know the purpose at once.',
    use: 'Use it to open every formal email.',
    example: {
      question: 'How do you open a leave request to your manager?',
      steps: [
        'Dear Ms Rao,',
        'I am writing to request one day of leave on 5 June.',
      ],
    },
    mistake: 'Do not start with a long story or with “How are you?”.',
  },
  'email-writing/body': {
    meaning: 'Explain the situation, give the reason, and say what you would like to happen. Use every phrase the question gives you.',
    why: 'The reader can act only if they know what you want. The given phrases are part of the task.',
    use: 'Use it for the middle part, in two or three short paragraphs.',
    example: {
      question: 'What goes into the body of the leave request?',
      steps: [
        'Reason: my sister’s wedding is on that day.',
        'What I have done: Arun will handle my calls.',
        'What I want: please approve my leave.',
      ],
    },
    mistake: 'Tick off each given phrase. One missing phrase costs marks.',
  },
  'email-writing/close': {
    meaning: 'Thank the reader or name the next step. Then sign off and write your name.',
    why: 'A polite ending leaves a good impression and shows that the email is complete.',
    use: 'Use it for the last two lines.',
    example: {
      question: 'How do you close the leave request?',
      steps: [
        'Thank you for your help.',
        'Yours sincerely,',
        'Meera Shah',
      ],
    },
    mistake: 'No “Bye” or “Thx” in a formal email.',
  },
  'reading-comprehension/main-idea': {
    meaning: 'The main idea is what the whole passage is about, not one interesting line.',
    why: 'Every paragraph should support it. If an option fits only one paragraph, it is a detail.',
    use: 'Use it for “What is the passage mainly about?” or “best title”.',
    example: {
      question: 'A passage tells how bees help farms, why they are dying, and how to save them. What is the main idea?',
      steps: [
        '“How bees make honey” is not in it.',
        '“Why bees are dying” is only one part.',
        '“Bees matter to farms and need protection” covers everything.',
      ],
    },
    mistake: 'Options that are too wide are wrong as well.',
  },
  'reading-comprehension/detail': {
    meaning: 'For a detail question, you must be able to put your finger on the line that says it.',
    why: 'The answer is written in the text, though often in other words.',
    use: 'Use it for questions with who, when, where, how many or “according to the passage”.',
    example: {
      question: 'The text says: “The library shuts at 8 pm, except on Sundays.” When does it shut on Monday?',
      steps: [
        'Monday is not a Sunday.',
        'So it shuts at 8 pm.',
      ],
    },
    mistake: 'Options often use words from the text, but change one small fact.',
  },
  'reading-comprehension/inference': {
    meaning: 'An inference is not written, but it must be true if the text is true.',
    why: 'You take one small, safe step from the text. A big step is guessing.',
    use: 'Use it for “It can be inferred that …”.',
    example: {
      question: '“After the new bridge opened, the ferry lost most of its passengers.” What can be inferred?',
      steps: [
        'People need another way to cross.',
        'So most of them now use the bridge.',
      ],
    },
    mistake: 'Reject options with “always”, “never” or “all”, unless the text really says so.',
  },
  'reading-comprehension/word-meaning': {
    meaning: 'Put each option in place of the word and read the sentence again. The one that keeps the meaning is right.',
    why: 'Many words have several meanings. Only the sentence shows which one is meant.',
    use: 'Use it for “The word … in the passage means …”.',
    example: {
      question: '“The river bank was muddy.” Does “bank” mean money house or side?',
      steps: [
        '“The river money house was muddy” makes no sense.',
        '“The river side was muddy” does.',
      ],
    },
    mistake: 'The usual meaning of the word is often the trap.',
  },
  'error-spotting/each-every-either-neither': {
    meaning: '“Each”, “every”, “either” and “neither” speak of one at a time. So the verb is singular.',
    why: 'Even with many people around, the sentence looks at them one by one.',
    use: 'Check it whenever a sentence starts with one of these words.',
    example: {
      question: 'Each of the players (has / have) a locker.',
      steps: [
        '“Each” is singular.',
        'Each of the players has a locker.',
      ],
    },
    mistake: 'The plural word just before the verb is there to mislead you.',
  },
  'error-spotting/one-of-the': {
    meaning: 'After “one of the” comes a plural noun, but the verb goes with “one”.',
    why: 'You choose one person out of a group. The group is plural, the one is singular.',
    use: 'Check it whenever you see “one of”.',
    example: {
      question: 'One of the (window / windows) (is / are) broken.',
      steps: [
        '“One of the” needs a plural: windows.',
        'The verb goes with “one”: is.',
        'One of the windows is broken.',
      ],
    },
    mistake: 'Both mistakes are common. Check the noun and the verb.',
  },
  'error-spotting/along-with-as-well-as': {
    meaning: 'With “along with”, “as well as” and “together with”, the verb follows the first noun.',
    why: 'The part after these words is extra. You could put it in brackets.',
    use: 'Check it when two nouns are joined by something other than “and”.',
    example: {
      question: 'The captain, along with his players, (is / are) ready.',
      steps: [
        'Leave out the extra part: The captain … ready.',
        'The captain is ready.',
      ],
    },
    mistake: 'With “and”, the verb is plural: The captain and the coach are ready.',
  },
  'error-spotting/since-for': {
    meaning: 'Use “since” with a starting point and “for” with a length of time.',
    why: '“Since” answers “from when?”. “For” answers “how long?”.',
    use: 'Check it in sentences with “has been” or “have lived”.',
    example: {
      question: 'I have worked here (since / for) five years.',
      steps: [
        'Five years is a length of time.',
        'I have worked here for five years.',
      ],
    },
    mistake: '“I am working here since 2020” is wrong. Say “I have been working here since 2020”.',
  },
  'error-spotting/no-sooner-than': {
    meaning: '“No sooner” goes with “than”. “Hardly” and “scarcely” go with “when”.',
    why: 'These are fixed pairs, like a lock and its key.',
    use: 'Check it when a sentence starts with one of these words.',
    example: {
      question: 'No sooner had I sat down (when / than) the bell rang.',
      steps: [
        '“No sooner” needs “than”.',
        'No sooner had I sat down than the bell rang.',
      ],
    },
    mistake: 'The verb comes before the subject here: “had I”, not “I had”.',
  },
  'error-spotting/never-plural': {
    meaning: 'Words like information, furniture and advice have no plural. No -s and no “an”.',
    why: 'English treats them as a mass, like water. To count them, say “a piece of”.',
    use: 'Check it whenever one of these words ends in -s.',
    example: {
      question: 'He gave me two (advices / pieces of advice).',
      steps: [
        '“Advice” has no plural.',
        'He gave me two pieces of advice.',
      ],
    },
    mistake: 'The verb is singular too: The furniture is new.',
  },
  'para-jumbles/opening-line': {
    meaning: 'The first sentence introduces someone or something. It needs nothing before it.',
    why: '“He”, “this” and “however” point back to something. So they cannot come first.',
    use: 'Use it to find the opening sentence.',
    example: {
      question: 'Which comes first? P: “It was built in 1890.” Q: “The old clock tower stands in the square.”',
      steps: [
        '“It” in P points back to something.',
        'Q introduces the tower.',
        'So Q comes first.',
      ],
    },
    mistake: 'A sentence with a date is not always the first one.',
  },
  'para-jumbles/noun-before-pronoun': {
    meaning: 'A person is named first and called “he” or “she” afterwards.',
    why: 'The reader must know who is meant.',
    use: 'Use it to join two sentences into a fixed pair.',
    example: {
      question: 'Order these: P: “She won the race.” Q: “Asha trained for a year.”',
      steps: [
        '“She” means Asha.',
        'So Q comes before P.',
      ],
    },
    mistake: 'If there are two women, check which one “she” means.',
  },
  'para-jumbles/a-before-the': {
    meaning: 'Something new gets “a”. When it is mentioned again, it gets “the”.',
    why: '“The” means “the one you already know”.',
    use: 'Use it when the same thing appears in two sentences.',
    example: {
      question: 'Order these: P: “The dog followed him home.” Q: “He met a dog on the road.”',
      steps: [
        '“A dog” is the first mention.',
        'So Q comes before P.',
      ],
    },
    mistake: 'Things like the sun or the police take “the” even the first time.',
  },
  'para-jumbles/time-and-cause': {
    meaning: 'Follow the order of time: first, then, finally. And a cause comes before its effect.',
    why: 'A story runs forward. Something cannot happen before its reason.',
    use: 'Use it when the sentences describe steps or events.',
    example: {
      question: 'Order these: P: “So the match was stopped.” Q: “Heavy rain began at noon.”',
      steps: [
        '“So” shows a result.',
        'The rain is the reason.',
        'So Q comes before P.',
      ],
    },
    mistake: 'Find the sure pairs first, and then look for the option that contains them.',
  },
  'vocabulary/prefixes': {
    meaning: 'The first part of a word often tells you whether it is good or bad.',
    why: 'Many English words are built from Latin and Greek pieces that keep their meaning.',
    use: 'Use it when you do not know a word in the options.',
    example: {
      question: 'What could “malfunction” mean?',
      steps: [
        '“Mal-” means bad.',
        '“Function” means working.',
        'It means working badly.',
      ],
    },
    mistake: 'Not every word that starts with these letters has the prefix. “Mall” does not.',
  },
  'vocabulary/often-tested': {
    meaning: 'These words appear often in placement tests. Learn each one with a simple partner word.',
    why: 'A pair is easier to remember than a long meaning: lucid – clear, scarce – rare, diligent – hard-working.',
    use: 'Go through the list for five minutes a day.',
    example: {
      question: 'Which word is closest to “diligent”: lazy, hard-working or loud?',
      steps: [
        '“Diligent” means working with care and effort.',
        '“Hard-working” is closest.',
      ],
    },
    mistake: 'Read whether they want the same meaning or the opposite.',
  },
  'vocabulary/often-confused': {
    meaning: 'These pairs look or sound alike, but mean different things.',
    why: 'One letter changes the meaning. “Affect” is usually a verb, and “effect” is usually a noun.',
    use: 'Use it when two options look almost the same.',
    example: {
      question: 'Lack of sleep will (affect / effect) your score.',
      steps: [
        'A verb is needed.',
        'Lack of sleep will affect your score.',
      ],
    },
    mistake: 'A “principal” leads a school. A “principle” is a rule.',
  },
  'grammar/a-or-an': {
    meaning: 'Choose “a” or “an” by the first sound of the next word, not by its first letter.',
    why: '“An” is there to make speaking easier before a vowel sound.',
    use: 'Use it for words like hour, university, honest and MBA.',
    example: {
      question: 'He is (a / an) honest man.',
      steps: [
        'The h is silent, so the word starts with an o sound.',
        'He is an honest man.',
      ],
    },
    mistake: '“University” starts with a “yoo” sound, so it is “a university”.',
  },
  'grammar/in-on-at': {
    meaning: '“In” is for long times and large places, “on” for days, and “at” for exact times and points.',
    why: 'They go from wide to narrow: in June, on Monday, at 9 o’clock.',
    use: 'Use it when the blank stands before a time or a place.',
    example: {
      question: 'The meeting is (in / on / at) Friday (in / on / at) 10 am.',
      steps: [
        'Friday is a day: on.',
        '10 am is an exact time: at.',
      ],
    },
    mistake: 'Say “in the morning”, but “at night”.',
  },
  'grammar/first-conditional': {
    meaning: 'For something that may really happen: “if” with the present, and “will” in the other half.',
    why: 'The “if” part already points to the future, so it does not need “will”.',
    use: 'Use it for real plans and real possibilities.',
    example: {
      question: 'If you press this button, the light (will turn / would turn) on.',
      steps: [
        '“Press” is present, so this is a real possibility.',
        'If you press this button, the light will turn on.',
      ],
    },
    mistake: 'Never write “if it will rain”.',
  },
  'grammar/second-conditional': {
    meaning: 'For something imagined now: “if” with the past, and “would” in the other half.',
    why: 'The past form here does not mean yesterday. It means “not real”.',
    use: 'Use it for dreams and advice, such as “If I were you”.',
    example: {
      question: 'If I (have / had) wings, I would fly.',
      steps: [
        'It is imagined, and the other half has “would”.',
        'If I had wings, I would fly.',
      ],
    },
    mistake: 'Say “If I were”, not “If I was”, in formal English.',
  },
  'grammar/third-conditional': {
    meaning: 'For a past that cannot be changed: “if” with “had” and the third form, and “would have” in the other half.',
    why: 'Both halves are over. So both go one step further back.',
    use: 'Use it for regrets and missed chances.',
    example: {
      question: 'If she had left early, she (would catch / would have caught) the bus.',
      steps: [
        '“Had left” is the past that did not happen.',
        'She would have caught the bus.',
      ],
    },
    mistake: 'Never write “if she would have left”.',
  },
  'idioms-voice-speech/passive': {
    meaning: 'In the passive, the object moves to the front. Then come a form of “be” and the third form of the verb.',
    why: 'The passive puts the action first, and the person who did it is less important.',
    use: 'Use it for “change the voice”.',
    example: {
      question: 'Change: “The cook made the soup.”',
      steps: [
        'The object is “the soup”.',
        '“Made” is past, so use “was made”.',
        'The soup was made by the cook.',
      ],
    },
    mistake: 'Keep the same tense. Only “be” shows the time.',
  },
  'idioms-voice-speech/reported-speech': {
    meaning: 'When you report what someone said, the verb goes one step back in time. Words for time and person change too.',
    why: 'You are telling it later, and from your own point of view.',
    use: 'Use it for “change into indirect speech”.',
    example: {
      question: 'Change: She said, “I can meet you today.”',
      steps: [
        '“Can” becomes “could”, and “I” becomes “she”.',
        '“Today” becomes “that day”.',
        'She said that she could meet me that day.',
      ],
    },
    mistake: 'Facts that are always true can stay in the present: He said that the earth is round.',
  },
  'idioms-voice-speech/one-word': {
    meaning: 'One word can replace a whole phrase. Learn the ones that come up often.',
    why: 'Many can be guessed from their parts: “bi-” is two and “lingual” is about language, so bilingual is a speaker of two languages.',
    use: 'Use it for “one word for …”.',
    example: {
      question: 'One word for “able to use both hands equally well”?',
      steps: [
        '“Ambi-” means both.',
        '“Dexter” is about skill with the hands.',
        'The word is ambidextrous.',
      ],
    },
    mistake: '“Illegible” is for bad handwriting. “Illiterate” is a person who cannot read.',
  },
};
