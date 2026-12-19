import {
  Controller,
  Get,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';
import { SearchService } from './search.service.js';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('suggestions')
  getSuggestions(
    @Query('q', new DefaultValuePipe('')) query: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe)
    limit: number,
  ) {
    const safeLimit = Math.min(Math.max(limit, 1), 20);

    return {
      query,
      suggestions: this.searchService.getSuggestions(query, safeLimit),
    };
  }
}
