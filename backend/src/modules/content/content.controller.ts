import { Controller, Get, NotImplementedException, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('content')
@Controller()
export class ContentController {
  @Get('pois')
  @ApiOperation({ summary: '讲解点列表（分类 / 搜索 / 距离排序，仅 published）' })
  list(@Query() query: Record<string, string>): never {
    void query;
    throw new NotImplementedException('待对接 pois 表后实现');
  }

  @Get('pois/nearby')
  @ApiOperation({ summary: '附近讲解点（按经纬度与半径）' })
  nearby(@Query() query: Record<string, string>): never {
    void query;
    throw new NotImplementedException('待对接 pois 表后实现');
  }

  @Get('pois/:id')
  @ApiOperation({ summary: '讲解点详情（含媒体、上一站/下一站）' })
  detail(@Param('id') id: string): never {
    void id;
    throw new NotImplementedException('待对接 pois 表后实现');
  }

  @Get('routes')
  @ApiOperation({ summary: '路线列表（建筑 / 美食 / 名人）' })
  routes(): never {
    throw new NotImplementedException('待对接 routes 表后实现');
  }

  @Get('routes/:id')
  @ApiOperation({ summary: '路线详情（有序讲解点）' })
  routeDetail(@Param('id') id: string): never {
    void id;
    throw new NotImplementedException('待对接 routes / route_pois 表后实现');
  }
}
