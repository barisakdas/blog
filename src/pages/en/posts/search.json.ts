import { aramaKayitlari } from '../../../aramaMetni';

export const GET = async () => Response.json(await aramaKayitlari('en'));
