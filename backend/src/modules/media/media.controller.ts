import { Body, Controller, NotImplementedException, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('media')
@ApiBearerAuth()
@Controller('media')
export class MediaController {
  @Post('presign')
  @ApiOperation({ summary: '获取华为云 OBS 预签名上传 URL（前端直传）' })
  presign(@Body() body: Record<string, unknown>): never {
    void body;
    throw new NotImplementedException('待接入华为云 OBS SDK 后实现');
  }
}
