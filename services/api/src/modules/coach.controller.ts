
import { Controller, Post, Body } from '@nestjs/common';

/**
 * Minimal stub for the AI Coach endpoint.
 * Replace with retrieval + LLM call later.
 */
@Controller('/v1/coach')
export class CoachController {
  @Post('/messages')
  async message(@Body() body: any) {
    const content = (body?.content || '').toString();
    if (!content) return { message: 'Please provide content.' };
    // Educational-only stub response with a fake citation
    return {
      message: `Here's an educational explanation about: ${content}. (No personalized advice.)`,
      citations: [
        { title: 'Intro to Stocks', url: 'app://lesson/intro-stocks' }
      ]
    };
  }
}
