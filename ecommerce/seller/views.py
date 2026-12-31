from django.shortcuts import render


def index(request):
    return render(request, "seller/index.html")


def add_product(request):
    return render(request, "seller/add_product.html")


def view_product(request):
    return render(request, "seller/view_product.html")


def edit_product(request):
    return render(request, "seller/edit_product.html")
