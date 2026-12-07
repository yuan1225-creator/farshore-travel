import { Body, Controller, Get, NotImplementedException, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  @Post('register')
  @ApiOperation({ summary: '注册（用户名+密码），注册后自动登录并返回 JWT' })
  register(@Body() dto: RegisterDto): never {
    void dto;
    throw new NotImplementedException('待对接数据库 users 表后实现');
  }

  @Post('login')
  @ApiOperation({ summary: '登录，校验 bcrypt 后返回 JWT' })
  login(@Body() dto: LoginDto): never {
    void dto;
    throw new NotImplementedException('待对接数据库 users 表后实现');
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: '获取当前登录用户信息' })
  me(): never {
    throw new NotImplementedException('待对接鉴权守卫与数据库后实现');
  }
}
