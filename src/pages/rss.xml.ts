import type { APIContext } from 'astro';
import { akis } from '../akis';

export const GET = (c: APIContext) => akis('tr', c);
