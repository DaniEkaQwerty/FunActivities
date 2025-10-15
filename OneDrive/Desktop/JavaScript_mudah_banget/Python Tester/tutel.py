import turtle

pen = turtle.Turtle()
pen.speed(10)
pen.penup()
pen.goto(-90,20)
pen.pendown()
pen.color("Red")
pen.fillcolor("yellow")
# pen.speed(11)

pen.begin_fill()
for i in range(11):
    pen.forward(150)
    pen.left(150)
pen.end_fill()

pen.forward(150)
pen.left(120)
pen.forward(90)
pen.right(300)
pen.forward(90)
pen.backward(90)
pen.right(300)
pen.backward(90)

# turtle.done()


# import turtle

# # Membuat layar dan turtle
# layar = turtle.Screen()
# p = turtle.Turtle()


# # Mengubah warna garis dan mengisi warna lingkaran
# p.color("blue")  # Mengubah warna garis menjadi biru
# p.fillcolor("yellow")  # Mengubah warna isi lingkaran menjadi kuning
# # Menggambar dan mengisi lingkaran
# p.begin_fill()  # Mulai mengisi warna di dalam bentuk
# p.circle(100)  # Menggambar lingkaran dengan jari-jari 100
# p.end_fill()  # Selesai mengisi warna di dalam bentuk
# Menutup layar ketika di-klik
turtle.done()

# import turtle


# t = turtle.Pen()
# t.speed(100)
# t.color("blue")
# t.fillcolor("blue")
# t.begin_fill()
# for i in range(4):
#     t.forward(200)
#     t.left(120)
# t.end_fill()


# t1 = turtle.Pen()
# t1.speed(100)
# t1.penup()
# t1.goto(-200,60)
# t1.pendown
# t1.color("blue")
# t1.fillcolor("green")
# t1.begin_fill()
# for i in range(4):
#     t1.forward(200)
#     t1.left(120)
# t1.end_fill()

# t2 = turtle.Pen()
# t2.speed(100)
# t2.penup()
# t2.goto(-200,-60)
# t2.pendown
# t2.color("blue")
# t2.fillcolor("green")
# t2.begin_fill()
# for i in range(4):
#     t2.forward(200)
#     t2.left(120)
# t2.end_fill()

# turtle.done()