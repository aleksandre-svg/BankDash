from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    profile_picture = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name', 'profile_picture',
            'date_of_birth', 'present_address', 'permanent_address',
            'city', 'country', 'postal_code', 'is_email_verified', 'two_factor_authentication',
            'prefered_currency', 'prefered_timezone', 'password'
        ]
        extra_kwargs = {
            'id': {'read_only': True},
            'password': {'write_only': True, 'required': False},
        }

    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = User.objects.create_user(**validated_data)
        if password:
            user.set_password(password)
            user.save(update_fields=['password'])
        return user

    def to_representation(self, instance):
        if isinstance(instance, serializers.empty) or getattr(instance, 'is_anonymous', False):
            return {}
        return super().to_representation(instance)