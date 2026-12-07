import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ description: '用户名（唯一）', example: 'traveler' })
  @IsString()
  @MinLength(3)
  @MaxLength(32)
  username!: string;

  @ApiProperty({ description: '密码（明文传输，服务端 bcrypt 哈希存储）', example: 'secret123' })
  @IsString()
  @MinLength(6)
  @MaxLength(64)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ description: '用户名', example: 'traveler' })
  @IsString()
  username!: string;

  @ApiProperty({ description: '密码', example: 'secret123' })
  @IsString()
  password!: string;
}
