from rest_framework import permissions, viewsets
from .models import Card
from .serializers import CardSerializer


class CardViewSet(viewsets.ModelViewSet):
    serializer_class = CardSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if not user or user.is_anonymous:
            return Card.objects.none()
        return Card.objects.filter(card_holder=user)

    def perform_create(self, serializer):
        serializer.save(card_holder=self.request.user)