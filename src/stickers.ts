import { bot } from '.';
//import * as logger from './logger';

import { InputFile } from 'grammy';
import type { Sticker } from 'grammy/types';

export async function sticker2file(stk: Sticker): Promise<InputFile> {
  return new InputFile((await bot.api.getFile(stk.file_id)).toString(), (stk.set_name ? stk.set_name + '+' : '') + stk.file_id + '.webp.png');
}
