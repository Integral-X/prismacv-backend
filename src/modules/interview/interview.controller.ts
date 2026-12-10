import { Controller, Get, Query, HttpCode, HttpStatus } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiPropertyOptional,
} from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Public } from '@/common/decorators/public.decorator';
import { PaginationQueryDto } from '@/shared/dto/pagination-query.dto';
import { InterviewService } from './interview.service';
import { InterviewDifficulty } from '@prisma/client';

class InterviewQuestionsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Filter by target role' })
  @IsOptional()
  @IsString()
  role?: string;

  @ApiPropertyOptional({ description: 'Filter by question category' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({
    description: 'Filter by difficulty',
    enum: InterviewDifficulty,
  })
  @IsOptional()
  @IsEnum(InterviewDifficulty)
  difficulty?: InterviewDifficulty;

  @ApiPropertyOptional({
    description: 'Set to "true" to shuffle results',
  })
  @IsOptional()
  @IsString()
  random?: string;
}

@ApiTags('Interview Preparation')
@Public()
@Controller('interview')
export class InterviewController {
  constructor(private readonly interviewService: InterviewService) {}

  @Get('questions')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List interview questions',
    description: 'Returns paginated interview questions with optional filters.',
  })
  @ApiQuery({ name: 'role', required: false })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({
    name: 'difficulty',
    required: false,
    enum: ['EASY', 'MEDIUM', 'HARD'],
  })
  @ApiQuery({ name: 'random', required: false })
  @ApiResponse({ status: 200, description: 'Paginated question list' })
  async getQuestions(@Query() query: InterviewQuestionsQueryDto) {
    const result = await this.interviewService.findAll(
      query,
      query.role,
      query.category,
      query.difficulty,
      query.random === 'true',
    );
    return {
      data: result.data.map(q => ({
        id: q.id,
        question: q.question,
        sampleAnswer: q.sampleAnswer ?? undefined,
        category: q.category,
        role: q.role,
        difficulty: q.difficulty,
        tips: q.tips ?? undefined,
      })),
      meta: result.meta,
    };
  }

  @Get('roles')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List interview roles',
    description: 'Returns distinct roles available for interview prep.',
  })
  @ApiResponse({ status: 200, type: [String] })
  async getRoles(): Promise<string[]> {
    return this.interviewService.getRoles();
  }

  @Get('categories')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'List interview categories',
    description: 'Returns distinct question categories.',
  })
  @ApiResponse({ status: 200, type: [String] })
  async getCategories(): Promise<string[]> {
    return this.interviewService.getCategories();
  }
}
