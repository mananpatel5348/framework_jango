from django.shortcuts import render, redirect
from django.http import HttpResponse
from account.models import *


def register(request):
    if request.method == "POST":
        role = request.POST['role']
        email = request.POST['email']
        username = request.POST['username']
        password = request.POST['password']

        uid = User.objects.create(
            role=role,
            email=email,
            password=password,
            username=username
        )
        request.session['user_id'] = uid.id
        request.session['role'] = uid.role

        if role == "seller":
            Seller.objects.create(user_fk=uid)

        return redirect('account:login')

    return render(request, "account/register.html")


def login(request):
    if "email" in request.session:
        uid = User.objects.get(email = request.session["email"])
        if uid.role == "seller":
            sid = Seller.objects.get(user_fk = uid)
            context = {
                "uid" : uid,
                "sid" : sid
            }
            return render(request,"seller/index.html",context)
    else:
        if request.POST:
            email = request.POST["email"]
            password = request.POST["password"]

            uid = User.objects.get(email = email)
            if uid:
                if uid.role == "seller":
                    sid = Seller.objects.get(user_fk = uid)

                    # store in session 
                    request.session["email"] = uid.email

                    context = {
                        "sid" : sid,
                        "uid" : uid
                    }
                    return render(request,"seller/index.html",context)

        return render(request,"account/login.html")

def logout(request):
    if "email" in request.session:
        del request.session["email"]
        return render(request,"account/login.html")
    else:
        return render(request,"account/login.html")