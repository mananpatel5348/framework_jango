from django.db import models

# Create your models here.

class User(models.Model):
    role = models.CharField(max_length = 30)
    username = models.CharField(max_length = 30)
    email = models.EmailField(unique=True, max_length = 30)
    password = models.CharField(max_length = 30)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.username
        
class Seller(models.Model):
    user_fk = models.ForeignKey(User,on_delete=models.CASCADE)
    shop_name = models.CharField(max_length= 30, null= True, blank= True)
    shop_contact = models.CharField(max_length=11, null= True, blank= True)

    def __str__(self):
        return self.user_fk.username