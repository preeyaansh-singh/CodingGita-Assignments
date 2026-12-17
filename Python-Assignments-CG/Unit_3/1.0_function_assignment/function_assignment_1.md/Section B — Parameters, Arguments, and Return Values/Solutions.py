# Q6. Find the Larger Number

def find_largest(number_1, number_2):
    if number_1 >= number_2:
        return number_1
    else:
        return number_2

result = find_largest(25, 40)
print("Largest number:", result)

result = find_largest(90, 15)
print("Largest number:", result)

result = find_largest(12, 12)
print("Largest number:", result)

result = find_largest(-5, -2)
print("Largest number:", result)


# Q7. Temperature Converter

def celsius_to_fahrenheit(celsius):
    return (9 / 5) * celsius + 32

def fahrenheit_to_celsius(fahrenheit):
    return (5 / 9) * (fahrenheit - 32)

fahrenheit = celsius_to_fahrenheit(0)
print(fahrenheit)

fahrenheit = celsius_to_fahrenheit(25)
print(fahrenheit)

fahrenheit = celsius_to_fahrenheit(100)
print(fahrenheit)

celsius = fahrenheit_to_celsius(32)
print(round(celsius, 2))

celsius = fahrenheit_to_celsius(68)
print(round(celsius, 2))

celsius = fahrenheit_to_celsius(98.6)
print(round(celsius, 2))


# Q8. Difference Between print() and return

def calculate_sum_1(a, b):
    print(a + b)

def calculate_sum_2(a, b):
    return a + b

result_1 = calculate_sum_1(10, 20)
result_2 = calculate_sum_2(10, 20)

print(result_2)
print("Result from first function:", result_1)
print("Result from second function:", result_2)

result_1 = calculate_sum_1(5, 7)
result_2 = calculate_sum_2(5, 7)

print(result_2)
print("Result from first function:", result_1)
print("Result from second function:", result_2)

result_1 = calculate_sum_1(100, 250)
result_2 = calculate_sum_2(100, 250)

print(result_2)
print("Result from first function:", result_1)
print("Result from second function:", result_2)

# Predicted Output for 10 and 20:
# 30
# 30
# Result from first function: None
# Result from second function: 30

# 1. calculate_sum_2() returns a value.
# 2. The first variable contains None because the function
#    does not have a return statement.
# 3. No, print() only displays a value. To store a calculated
#    result outside the function, we must use return.


# Q9. Total Marks and Percentage

def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
    total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
    percentage = (total / 500) * 100
    return total, percentage

total, percentage = calculate_result(75, 80, 65, 90, 70)
print("Total Marks:", total)
print(f"Percentage: {percentage:.1f}%")

total, percentage = calculate_result(50, 60, 55, 65, 70)
print("Total Marks:", total)
print(f"Percentage: {percentage:.1f}%")

total, percentage = calculate_result(100, 95, 90, 85, 80)
print("Total Marks:", total)
print(f"Percentage: {percentage:.1f}%")


# Q10. Rectangle Area and Perimeter

def rectangle_details(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter

area, perimeter = rectangle_details(10, 5)
print("Area:", area)
print("Perimeter:", perimeter)

area, perimeter = rectangle_details(8, 4)
print("Area:", area)
print("Perimeter:", perimeter)

area, perimeter = rectangle_details(7, 7)
print("Area:", area)
print("Perimeter:", perimeter)