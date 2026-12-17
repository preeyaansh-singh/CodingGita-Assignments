# Q11. Personalized Greeting

def greet_user(name, message="Welcome to Python!"):
    print(f"Hello {name}!")
    print(message)
    print()

greet_user("Rahul", "Good Morning!")
greet_user("Priya")
greet_user("Aman", message="Keep Learning!")
greet_user("Preeyaansh", "Happy Coding!")


# Q12. Electricity Bill Calculator

def calculate_electricity_bill(units, rate=7):
    return units * rate

bill_1 = calculate_electricity_bill(100)
bill_2 = calculate_electricity_bill(100, 8)
bill_3 = calculate_electricity_bill(rate=6, units=100)

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Bill 3:", bill_3)

print(calculate_electricity_bill(150, 8))
print(calculate_electricity_bill(rate=6, units=200))


# Q13. Employee Salary Calculator

def calculate_salary(basic_salary, bonus=2000, deduction=500):
    return basic_salary + bonus - deduction

print(calculate_salary(25000))
print(calculate_salary(25000, 3000))
print(calculate_salary(25000, 3000, 1000))
print(calculate_salary(basic_salary=25000, deduction=800, bonus=4000))

# Parameters with default values must be placed after
# parameters without default values because Python requires
# mandatory positional parameters to appear before optional
# positional parameters. Otherwise, it raises a SyntaxError.


# Q14. Number Digit Counter

def count_digits(number):
    if number < 0:
        number = -number

    if number == 0:
        return 1

    count = 0

    while number > 0:
        count += 1
        number //= 10

    return count

print("Total digits:", count_digits(7))
print("Total digits:", count_digits(4826))
print("Total digits:", count_digits(90000))
print("Total digits:", count_digits(0))


# Q15. Sum of Digits

def sum_of_digits(number):
    if number < 0:
        number = -number

    total = 0

    while number > 0:
        digit = number % 10
        total += digit
        number //= 10

    return total

print("Sum of digits:", sum_of_digits(123))
print("Sum of digits:", sum_of_digits(482))
print("Sum of digits:", sum_of_digits(9005))
print("Sum of digits:", sum_of_digits(7))


# Q16. Reverse a Number

def reverse_number(number):
    sign = 1

    if number < 0:
        sign = -1
        number = -number

    reversed_number = 0

    while number > 0:
        digit = number % 10
        reversed_number = reversed_number * 10 + digit
        number //= 10

    return reversed_number * sign

print("Reversed number:", reverse_number(123))
print("Reversed number:", reverse_number(4826))
print("Reversed number:", reverse_number(900))
print("Reversed number:", reverse_number(7))


# Q17. Palindrome Number Checker

def is_palindrome(number):
    if number < 0:
        return False

    original_number = number
    reversed_number = 0

    while number > 0:
        digit = number % 10
        reversed_number = reversed_number * 10 + digit
        number //= 10

    return original_number == reversed_number

result = is_palindrome(121)
print("121 is a palindrome:", result)

result = is_palindrome(1331)
print("1331 is a palindrome:", result)

result = is_palindrome(123)
print("123 is a palindrome:", result)

result = is_palindrome(7)
print("7 is a palindrome:", result)


# Q18. Prime Number Checker

def is_prime(number):
    if number <= 1:
        return False

    divisor = 2

    while divisor * divisor <= number:
        if number % divisor == 0:
            return False

        divisor += 1

    return True

print("2 is prime:", is_prime(2))
print("17 is prime:", is_prime(17))
print("21 is prime:", is_prime(21))
print("1 is prime:", is_prime(1))
print("0 is prime:", is_prime(0))


# Q19. Display Prime Numbers in a Range

def display_primes(start, end):
    count = 0
    number = start

    print("Prime numbers:", end=" ")

    while number <= end:
        if number > 1:
            divisor = 2
            prime = True

            while divisor * divisor <= number:
                if number % divisor == 0:
                    prime = False
                    break

                divisor += 1

            if prime:
                print(number, end=" ")
                count += 1

        number += 1

    if count == 0:
        print("No prime numbers", end="")

    print()
    print("Total prime numbers:", count)

display_primes(1, 10)
display_primes(10, 30)
display_primes(20, 25)
display_primes(14, 16)


# Q20. Student Result Report

def display_student_report(name, mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    percentage = (total / 300) * 100

    if percentage >= 40:
        result = "PASS"
    else:
        result = "FAIL"

    print("================================")
    print("         STUDENT REPORT")
    print("================================")
    print("Name       :", name)
    print("Subject 1  :", mark_1)
    print("Subject 2  :", mark_2)
    print("Subject 3  :", mark_3)
    print("--------------------------------")
    print("Total      :", total, "/ 300")
    print(f"Percentage : {percentage:.2f}%")
    print("Result     :", result)
    print("================================")

display_student_report("Rahul", 75, 80, 65)
display_student_report("Priya", 35, 45, 40)
display_student_report("Aman", 20, 30, 25)
display_student_report("Neha", 100, 100, 100)