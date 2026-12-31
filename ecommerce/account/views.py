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
    return render(request,"account/login.html")