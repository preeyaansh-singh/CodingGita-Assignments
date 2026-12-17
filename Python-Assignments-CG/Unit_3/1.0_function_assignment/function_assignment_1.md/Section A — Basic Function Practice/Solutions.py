# Q1. Display a Welcome Message

def display_welcome():
    print("================================")
    print("   Welcome to Python Programming")
    print("       Let's learn Functions!")
    print("================================")

display_welcome()
display_welcome()
display_welcome()


# Q2. Student Introduction Card

def display_student_card(name, age, course):
    print("+--------------------------------+")
    print("|         STUDENT CARD           |")
    print("+--------------------------------+")
    print(f"| Name  : {name:<23}|")
    print(f"| Age   : {age:<23}|")
    print(f"| Course: {course:<23}|")
    print("+--------------------------------+")

display_student_card("Rahul", 18, "B.Tech")
display_student_card("Priya", 19, "BCA")
display_student_card("Aman", 20, "B.Sc")


# Q3. Square, Cube, and Double

def calculate_square(number):
    print("Square:", number ** 2)

def calculate_cube(number):
    print("Cube:", number ** 3)

def calculate_double(number):
    print("Double:", number * 2)

calculate_square(2)
calculate_cube(2)
calculate_double(2)

calculate_square(4)
calculate_cube(4)
calculate_double(4)

calculate_square(5)
calculate_cube(5)
calculate_double(5)


# Q4. Simple Interest Calculator

def calculate_simple_interest(principal, rate, time):
    simple_interest = (principal * rate * time) / 100
    total_amount = principal + simple_interest

    print("Principal:", principal)
    print(f"Rate: {rate}%")
    print(f"Time: {time} years")
    print(f"Simple Interest: {simple_interest:g}")
    print(f"Total Amount: {total_amount:g}")

calculate_simple_interest(5000, 5, 2)
calculate_simple_interest(10000, 7, 3)
calculate_simple_interest(2500, 4, 1)


# Q5. Even or Odd Checker

def check_even_odd(number):
    if number % 2 == 0:
        print(f"{number} is an Even number.")
    else:
        print(f"{number} is an Odd number.")

check_even_odd(12)
check_even_odd(7)
check_even_odd(0)
check_even_odd(-5)