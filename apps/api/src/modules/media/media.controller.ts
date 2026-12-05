// Serves generated audio from CONTENT_DIR/audio. Only plain file names; no paths.
import { Controller, Get, NotFoundException, Param, Res } from '@nestjs/common';
import type { Response } from 'express';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

export function contentDir() {
  return resolve(process.env.CONTENT_DIR ?? join(__dirname, '../../../../../content'));
}

@Controller('v1/media')
export class MediaController {
  @Get('audio/:file')
  audio(@Param('file') file: string, @Res() res: Response) {
    if (!/^[a-z0-9-]+\.(wav|mp3|ogg)$/.test(file)) throw new NotFoundException({ code: 'NOT_FOUND' });
    const path = join(contentDir(), 'audio', file);
    if (!existsSync(path)) throw new NotFoundException({ code: 'NOT_FOUND' });
    res.setHeader('Cache-Control', 'private, max-age=86400');
    res.sendFile(path);
  }
}
