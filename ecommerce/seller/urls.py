from django.urls import path
from . import views

app_name = "seller"

urlpatterns = [
    path('', views.index, name='index'),
    path('index.html', views.index, name='index_page'),
    path('add_product.html', views.add_product, name='add_product'),
    path('view_product.html', views.view_product, name='view_product'),
    path('edit_product.html', views.edit_product, name='edit_product'),
]
