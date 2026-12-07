import {
  Body,
  Controller,
  Delete,
  Get,
  NotImplementedException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('cms')
@ApiBearerAuth()
@Controller('admin')
export class CmsController {
  @Get('pois')
  @ApiOperation({ summary: '[后台] 讲解点列表（含草稿）' })
  listPois(): never {
    throw new NotImplementedException('待对接 pois 表与管理端鉴权后实现');
  }

  @Post('pois')
  @ApiOperation({ summary: '[后台] 新建讲解点' })
  createPoi(@Body() body: Record<string, unknown>): never {
    void body;
    throw new NotImplementedException('待对接 pois 表与管理端鉴权后实现');
  }

  @Patch('pois/:id')
  @ApiOperation({ summary: '[后台] 更新讲解点' })
  updatePoi(@Param('id') id: string, @Body() body: Record<string, unknown>): never {
    void id;
    void body;
    throw new NotImplementedException('待对接 pois 表与管理端鉴权后实现');
  }

  @Delete('pois/:id')
  @ApiOperation({ summary: '[后台] 删除讲解点' })
  deletePoi(@Param('id') id: string): never {
    void id;
    throw new NotImplementedException('待对接 pois 表与管理端鉴权后实现');
  }

  @Post('pois/:id/publish')
  @ApiOperation({ summary: '[后台] 发布 / 下线讲解点' })
  publishPoi(@Param('id') id: string, @Body() body: Record<string, unknown>): never {
    void id;
    void body;
    throw new NotImplementedException('待对接 pois 表与管理端鉴权后实现');
  }

  @Get('routes')
  @ApiOperation({ summary: '[后台] 路线列表' })
  listRoutes(): never {
    throw new NotImplementedException('待对接 routes 表与管理端鉴权后实现');
  }
}
