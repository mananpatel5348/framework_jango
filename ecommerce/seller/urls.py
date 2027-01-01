from django.urls import path
from django.contrib import admin
from . import views

app_name = "seller"

urlpatterns = [
    path('',views.home,name="home"),
    path('add-product/',views.add_product,name="add-product"),
]
