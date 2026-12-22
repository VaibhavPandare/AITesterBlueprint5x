num1=int(input("Enter the first side of the triangle: "))
num2=int(input("Enter the second side of the triangle: "))
num3=int(input("Enter the third side of the triangle: "))   

if num1==num2 and num2==num3:
    print("The triangle is an Equilateral triangle")    
if num1==num2 or num2==num3 or num1==num3:
    print("The triangle is an Isosceles triangle")
if num1!=num2 and num2!=num3 and num1!=num3:
    print("The triangle is a Scalene triangle")