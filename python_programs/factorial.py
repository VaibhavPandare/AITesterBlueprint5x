num=int(input("Enter a number to find its factorial: "))
factorial=1
if num<0:
    print("Factorial does not exist for negative numbers")  
else:
    for i in range(1,num+1):
        factorial=factorial*i
    print("The factorial of",num,"is",factorial)