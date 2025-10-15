import random

print("/"*7,'Welcome to Guess the Killer Game',"/"*7)
print(" " * 10)

def intro():
    print(input("Tab Enter to Start"))
    print("You are a detective, you need to guess who is the killer in this case!")
    print("In this area you have some suspects...")
intro()

def Suspect_machine():
    y = []
    p1 = input("You meet the 1st suspect, named [Enter the name] :")
    y.append(p1)

    p2 = input("Then, you meet the 2nd suspect, named [Enter the name] :")

    y.append(p2)

    p3 = input("After that, you meet the 3rd suspect, named [Enter the name] :")
    y.append(p3)

    p4 = input("Not just 3 suspects, you meet the 4th suspect, named [Enter the name] :")
    y.append(p4)

    p5 = input("And another suspect, named [Enter the name] :")
    y.append(p5)

    print(" ")
    print("One of the name here is a killer", y)
    print(" ")
    print("You need to guess who the killer is")
    print("You just have 3 attempts to guess")
    print("Make sure to write it correctly!!!")
    print(" ")

    killer = random.choice(y)
    c = input("Guess the killer [Type the name of the killer] :")
    if killer == c:
        print(" ")
        print("Awesome, you win in 1 try?!?!?!?")
        print("You are the great detective in this world!")
        print(" "*2)

    elif c not in y: # if user put wrong name outside list
        print("Please enter the right name!")
        print("Updating the suspect", y)
        print("You wrong, you just have 2 attempts. the killer is getting closer...")
        print("-HINT- The killer has",len(killer),"characters")
        print(" " * 10)
        d = input("Guess the killer [Type the name of the killer]  :")
        if killer == d:
            print(" ")
            print("You are great!")
        elif d not in y:
            print(" ")
            print("Please enter the right name!")
            print("Updating the suspect", y)
            print("You just have 1 attempts. The killer is waiting for you...")

            print(" " * 10)
            e = input("Guess the killer [type the name of the killer]  :")
            if killer == e:
                print(" ")
                print("You almost be killed, but you can save others!")
            else:
                print("You died, killer win.")
        else:
            y.remove(d)
            print("[",d,"]", "has eliminated")
            print("Updating the suspect", y)
            print("You just have 1 attempts. The killer is waiting for you...")
            print("-HINT- The killer name's start with letter", killer[0])
            print(" " * 10)
            e = input("Guess the killer [Type the name of the killer]  :")
            if killer == e:
                print(" ")
                print("You almost be killed, but you can save others!")
            else:
                print(" ")
                print("[ You died, killer win. ]")
    else:
        y.remove(c)
        print("[",c,"]","has eliminated")
        print("Updating the suspect",y)
        print("You wrong, you just have 2 attempts. the killer is getting closer...")
        print("-HINT- The killer has", len(killer), "characters.")
        print(" " * 10)
        d = input("Guess the killer [Type the name of the killer]  :")
        if killer == d:
            print(" ")
            print("You are great!")
        elif d not in y:
            print("Please enter the right name!")
            print("Updating the suspect", y)
            print("You just have 1 attempts. The killer is waiting for you...")
            print("-HINT- The killer name's start with letter", killer[0])
            print(" " * 10)
            e = input("Guess the killer [Type the name of the killer]  :")
            if killer == e:
                print(" ")
                print("You almost be killed, but you can save others!")
            else:
                print(" ")
                print("[ You died, killer win. ]")
        else:
            y.remove(d)
            print("[",d,"]", "has eliminated")
            print("Updating the suspect", y)
            print("You just have 1 attempts. The killer is waiting for you...")
            print("-HINT- The killer name's start with letter", killer[0])
            print(" " * 10)
            e = input("Guess the killer [Type the name of the killer]  :")
            if killer == e:
                print(" ")
                print("You almost be killed, but you can save others!")
            else:
                print(" ")
                print("[ You died, killer win. ]")

    print(" " * 2)
    print("The killer is","[",killer,"]")
Suspect_machine()
def end_game():
    print(" ")
    print("Thankyou for playing the game")
    print("It is fun?, Do you want to play again?")
    u = input("[Yes or No] :")
    
    while u == "Yes":
        intro()
        end_game()

end_game()

