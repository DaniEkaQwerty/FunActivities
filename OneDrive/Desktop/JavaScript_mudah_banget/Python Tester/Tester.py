# i = 0
# while i < 10 :
#     i += 1
#     j = i*3
#     print("3 *", i, "=", j)

# let a = [];
# for (let i = 0; i < 10; i ++){
#     a[i] = i + 1;
# }
# console.log(a)

# a = []
# for i in range(0,10):
#     i += 1
#     a[i] = i
#     print(a)   


# def fibonacci(n):
#     fib_list = []
#     a, b = 0, 1
#     for i in range(n):
#         fib_list.append(a)
#         a, b = b, a + b
#         print(n)
# n = 10
# result = fibonacci(n)
# print("Deret Fibonacci:", result)

def fibonacci(n):
    fib_list = [0, 1]
    for i in range(2, n):
        fib_list.append(fib_list[i-1] + fib_list[i-2])
    return fib_list

# Menghasilkan 10 angka pertama dalam deret Fibonacci
n = 10
result = fibonacci(n)
print("Deret Fibonacci:", result)
t= 0
if t < 10:
    print(t)