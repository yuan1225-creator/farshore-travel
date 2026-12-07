import {
  Body,
  Controller,
  Delete,
  Get,
  NotImplementedException,
  Param,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('user')
@ApiBearerAuth()
@Controller('me')
export class UserController {
  @Get('favorites')
  @ApiOperation({ summary: '我的收藏列表' })
  listFavorites(): never {
    throw new NotImplementedException('待对接 favorites 表与鉴权后实现');
  }

  @Post('favorites')
  @ApiOperation({ summary: '添加收藏' })
  addFavorite(@Body() body: Record<string, unknown>): never {
    void body;
    throw new NotImplementedException('待对接 favorites 表与鉴权后实现');
  }

  @Delete('favorites/:poiId')
  @ApiOperation({ summary: '取消收藏' })
  removeFavorite(@Param('poiId') poiId: string): never {
    void poiId;
    throw new NotImplementedException('待对接 favorites 表与鉴权后实现');
  }

  @Get('checkins')
  @ApiOperation({ summary: '我的打卡 / 足迹列表' })
  listCheckins(): never {
    throw new NotImplementedException('待对接 checkins 表与鉴权后实现');
  }

  @Post('checkins')
  @ApiOperation({ summary: '打卡（幂等）' })
  checkin(@Body() body: Record<string, unknown>): never {
    void body;
    throw new NotImplementedException('待对接 checkins 表与鉴权后实现');
  }

  @Post('sync')
  @ApiOperation({ summary: '登录后合并本地收藏 / 打卡（幂等 upsert）' })
  sync(@Body() body: Record<string, unknown>): never {
    void body;
    throw new NotImplementedException('待对接 favorites / checkins 表后实现');
  }
}
