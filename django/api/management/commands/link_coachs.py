from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from api.models import Adherent, Coach

class Command(BaseCommand):
    help = "Relie les coachs aux utilisateurs libres"

    def handle(self, *args, **kwargs):
        used_ids = list(Adherent.objects.values_list("user_id", flat=True)) + list(Coach.objects.exclude(user__isnull=True).values_list("user_id", flat=True))
        free_users = User.objects.exclude(id__in=used_ids)[:30]
        coaches = Coach.objects.filter(user__isnull=True)[:30]

        for coach, user in zip(coaches, free_users):
            coach.user = user
            coach.save()
            self.stdout.write(self.style.SUCCESS(f"Coach {coach} lié à User {user.username}"))
