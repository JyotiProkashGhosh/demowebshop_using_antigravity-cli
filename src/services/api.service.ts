import { ApiClient } from '../api/api-client';
import { logger } from '../logger/logger';
import { APIResponse } from 'playwright';

/**
 * ApiService encapsulates backend endpoints of the Demo Web Shop application,
 * utilizing the ApiClient wrapper for structured logging and HTTP request management.
 */
export class ApiService {
  private readonly client: ApiClient;

  constructor(client: ApiClient) {
    this.client = client;
  }

  /**
   * Fetches data for catalog categories.
   */
  public async getCategories(): Promise<APIResponse> {
    logger.info('ApiService: Fetching product catalog categories.');
    return await this.client.get('/catalog/categories');
  }

  /**
   * Submits a search request to the backend catalog.
   */
  public async searchProducts(term: string): Promise<APIResponse> {
    logger.info(`ApiService: Searching for products matching term: "${term}"`);
    return await this.client.post('/catalog/search', {
      params: { q: term },
    });
  }
}
export default ApiService;
