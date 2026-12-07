import { Body, Controller, Get, NotImplementedException, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('share')
@Controller('shares')
export class ShareController {
  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: '创建分享（生成 share id 与落地快照）' })
  create(@Body() body: Record<string, unknown>): never {
    void body;
    throw new NotImplementedException('待对接 shares 表后实现');
  }

  @Get(':id')
  @ApiOperation({ summary: '分享落地页数据（公开，对应 /share/:id）' })
  detail(@Param('id') id: string): never {
    void id;
    throw new NotImplementedException('待对接 shares 表后实现');
  }
}
