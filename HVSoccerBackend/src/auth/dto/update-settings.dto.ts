import { IsString, IsOptional, IsObject, IsBoolean } from 'class-validator';

class NotificationSettingsDto {
  @IsBoolean()
  @IsOptional()
  email?: boolean;

  @IsBoolean()
  @IsOptional()
  push?: boolean;

  @IsBoolean()
  @IsOptional()
  sms?: boolean;
}

class IntegrationSettingsDto {
  @IsBoolean()
  @IsOptional()
  whatsapp?: boolean;

  @IsBoolean()
  @IsOptional()
  facebook?: boolean;

  @IsBoolean()
  @IsOptional()
  instagram?: boolean;
}

class DropiSettingsDto {
  @IsString()
  @IsOptional()
  currency?: string;

  @IsString()
  @IsOptional()
  language?: string;

  @IsString()
  @IsOptional()
  timezone?: string;

  @IsObject()
  @IsOptional()
  notifications?: NotificationSettingsDto;

  @IsObject()
  @IsOptional()
  integrations?: IntegrationSettingsDto;
}

export class UpdateUserSettingsDto {
  @IsString({ message: 'El nombre debe ser texto' })
  @IsOptional()
  firstName?: string;

  @IsString({ message: 'El apellido debe ser texto' })
  @IsOptional()
  lastName?: string;

  @IsString({ message: 'El teléfono debe ser texto' })
  @IsOptional()
  phone?: string;

  @IsString({ message: 'El departamento debe ser texto' })
  @IsOptional()
  department?: string;

  @IsString({ message: 'El cargo debe ser texto' })
  @IsOptional()
  position?: string;

  // Dropi specific settings
  @IsString({ message: 'La API Key de Dropi debe ser texto' })
  @IsOptional()
  dropiApiKey?: string;

  @IsString({ message: 'El nombre de la tienda debe ser texto' })
  @IsOptional()
  dropiStoreName?: string;

  @IsString({ message: 'La URL de la tienda debe ser texto' })
  @IsOptional()
  dropiStoreUrl?: string;

  @IsObject()
  @IsOptional()
  dropiSettings?: DropiSettingsDto;
}