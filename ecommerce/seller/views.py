from django.shortcuts import render
from account.models import User,Seller


def home(request):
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
                 return render(request,"account/login.html")

def add_product(request):
    uid = User.objects.get(email = request.session["email"])
    sid = Seller.objects.get(user_fk = uid)

    context = {
         "uid" : uid,
         "sid" : sid
    }
    return render(request,"seller/add_product.html",context)
    