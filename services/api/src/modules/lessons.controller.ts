
import { Controller, Get, Inject, Post, Body } from '@nestjs/common';
import { Pool } from 'pg';

@Controller('/v1/lessons')
export class LessonsController {
  constructor(@Inject('PG') private readonly pg: Pool) {}

  @Get()
  async list() {
    const { rows } = await this.pg.query('SELECT id, slug, category, level, title, language, created_at FROM lessons ORDER BY created_at DESC LIMIT 50');
    return { items: rows };
  }

  @Post()
  async create(@Body() body: any) {
    const { slug, category, level, title, body_markdown, language } = body;
    const q = `INSERT INTO lessons (slug, category, level, title, body_markdown, language)
               VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`;
    const { rows } = await this.pg.query(q, [slug, category, level, title, body_markdown, language || 'en']);
    return { id: rows[0].id };
  }
}
