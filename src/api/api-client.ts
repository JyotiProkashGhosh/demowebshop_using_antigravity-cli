import { APIRequestContext, APIResponse } from 'playwright';
import { config } from '../config/environment';
import { logger } from '../logger/logger';

/**
 * ApiClient wraps Playwright's native APIRequestContext.
 * It provides common HTTP methods with built-in request/response logging,
 * automatic base URL resolution, and centralized error handling.
 */
export class ApiClient {
  private readonly context: APIRequestContext;

  constructor(context: APIRequestContext) {
    this.context = context;
  }

  /**
   * Resolves endpoint URL by appending config.apiBaseUrl if it's relative.
   */
  private resolveUrl(endpoint: string): string {
    return endpoint.startsWith('http')
      ? endpoint
      : `${config.apiBaseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  }

  /**
   * Sends a GET request.
   */
  public async get(endpoint: string, options?: Parameters<APIRequestContext['get']>[1]): Promise<APIResponse> {
    const url = this.resolveUrl(endpoint);
    logger.info(`API Request: GET -> ${url}`);
    try {
      const response = await this.context.get(url, options);
      logger.debug(`API Response: GET -> [Status: ${response.status()}]`);
      return response;
    } catch (error) {
      logger.error(`API Error: GET request to ${url} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Sends a POST request.
   */
  public async post(endpoint: string, options?: Parameters<APIRequestContext['post']>[1]): Promise<APIResponse> {
    const url = this.resolveUrl(endpoint);
    logger.info(`API Request: POST -> ${url}`);
    try {
      const response = await this.context.post(url, options);
      logger.debug(`API Response: POST -> [Status: ${response.status()}]`);
      return response;
    } catch (error) {
      logger.error(`API Error: POST request to ${url} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Sends a PUT request.
   */
  public async put(endpoint: string, options?: Parameters<APIRequestContext['put']>[1]): Promise<APIResponse> {
    const url = this.resolveUrl(endpoint);
    logger.info(`API Request: PUT -> ${url}`);
    try {
      const response = await this.context.put(url, options);
      logger.debug(`API Response: PUT -> [Status: ${response.status()}]`);
      return response;
    } catch (error) {
      logger.error(`API Error: PUT request to ${url} failed: ${(error as Error).message}`);
      throw error;
    }
  }

  /**
   * Sends a DELETE request.
   */
  public async delete(endpoint: string, options?: Parameters<APIRequestContext['delete']>[1]): Promise<APIResponse> {
    const url = this.resolveUrl(endpoint);
    logger.info(`API Request: DELETE -> ${url}`);
    try {
      const response = await this.context.delete(url, options);
      logger.debug(`API Response: DELETE -> [Status: ${response.status()}]`);
      return response;
    } catch (error) {
      logger.error(`API Error: DELETE request to ${url} failed: ${(error as Error).message}`);
      throw error;
    }
  }
}
export default ApiClient;
