import { Body, Controller, HttpCode, HttpException, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('auth')
@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '注册账户（username + password + favorite）' })
  register(@Body() body: Record<string, unknown>) {
    return this.authService.register(body);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '登录（username + password）' })
  login(@Body() body: Record<string, unknown>) {
    return this.authService.login(body);
  }

  @Post('verify-identity')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '找回密码前验证身份（username + favorite）' })
  verifyIdentity(@Body() body: Record<string, unknown>) {
    return this.authService.verifyIdentity(body);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: '重置密码（username + password）' })
  resetPassword(@Body() body: Record<string, unknown>) {
    return this.authService.resetPassword(body);
  }

  @Post('auth/wechat')
  @ApiOperation({ summary: '微信登录（尚未接入）' })
  wechat(): never {
    throw new HttpException('账号连接服务尚未接入', HttpStatus.NOT_IMPLEMENTED);
  }
}
