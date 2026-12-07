import { Body, Controller, NotImplementedException, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('track')
@Controller('track')
export class TrackController {
  @Post()
  @ApiOperation({ summary: '埋点上报（支持批量事件数组）' })
  report(@Body() body: Record<string, unknown> | Record<string, unknown>[]): never {
    void body;
    throw new NotImplementedException('待对接 track_events 表 / 日志后实现');
  }
}
