import { Page } from 'playwright';
import { PageFactory } from '../pages/page-factory';
import { LoginPage } from '../pages/LoginPage';
import { HeaderComponent } from '../components/HeaderComponent';
import { NavigationComponent } from '../components/NavigationComponent';
import { AssertionHelper } from '../utils/assertion.helper';
import { config } from '../config/environment';
import { LoginCredentials } from '../models/LoginCredentials';
import { logger } from '../logger/logger';
import { ApiClient } from '../api/api-client';

/**
 * AuthenticationFlow is a Business Flow Orchestrator.
 * It manages cross-page user authentication scenarios by combining multiple Page Objects
 * and Components, keeping step definitions focused on Gherkin structure rather than execution details.
 */
export class AuthenticationFlow {
  private readonly pageFactory: PageFactory;
  private readonly header: HeaderComponent;
  private readonly navigation: NavigationComponent;

  constructor(page: Page, pageFactory: PageFactory) {
    this.pageFactory = pageFactory;
    this.header = new HeaderComponent(page);
    this.navigation = new NavigationComponent(page);
  }

  /**
   * Logs in using default registered user credentials loaded from Environment configuration.
   */
  public async loginAsRegisteredUser(): Promise<void> {
    logger.info('AuthenticationFlow: Logging in as default registered user.');
    const email = config.credentials.user.email;
    const password = config.credentials.user.pass;

    if (!email || !password) {
      throw new Error(
        'AuthenticationFlow: Default registered user credentials are not configured in environment (.env).'
      );
    }

    await this.loginWithCredentials({ email, password });
  }

  /**
   * Logs in using explicit credentials payload.
   */
  public async loginWithCredentials(credentials: LoginCredentials): Promise<void> {
    logger.info(`AuthenticationFlow: Logging in credentials for: ${credentials.email}`);
    const loginPage = this.pageFactory.getPage(LoginPage);
    await loginPage.open();
    await loginPage.login(credentials.email, credentials.password || '', credentials.rememberMe);
  }

  /**
   * Safe logout checks. If session is active, clicks logout; otherwise does nothing.
   */
  public async logout(): Promise<void> {
    logger.info('AuthenticationFlow: Executing user logout');
    const loginPage = this.pageFactory.getPage(LoginPage);
    const loggedIn = await loginPage.isLoggedIn();
    if (loggedIn) {
      await loginPage.clickLogout();
    } else {
      logger.debug('AuthenticationFlow: User session was already inactive.');
    }
  }

  /**
   * Asserts user is logged in, verifying logout button visibility and profile matching.
   */
  public async verifyLoggedIn(expectedEmail: string): Promise<void> {
    logger.info(`AuthenticationFlow: Verifying session state - Logged In as "${expectedEmail}"`);
    const loginPage = this.pageFactory.getPage(LoginPage);

    // Perform Gherkin validations using AssertionHelper
    await AssertionHelper.verifyVisible(loginPage.logoutLink);
    await AssertionHelper.verifyText(loginPage.loggedInCustomerLink, expectedEmail);
  }

  /**
   * Asserts user is logged out, verifying login indicators and invisibility of logout links.
   */
  public async verifyLoggedOut(): Promise<void> {
    logger.info('AuthenticationFlow: Verifying session state - Logged Out');
    const loginPage = this.pageFactory.getPage(LoginPage);

    await AssertionHelper.verifyVisible(this.header.loginLink);
    await AssertionHelper.verifyHidden(loginPage.logoutLink);
  }

  /**
   * Authenticates user and executes a post-login navigation callback.
   */
  public async loginAndNavigate(credentials: LoginCredentials, navigateAction: () => Promise<void>): Promise<void> {
    logger.info(`AuthenticationFlow: Logging in user ${credentials.email} and executing navigation`);
    await this.loginWithCredentials(credentials);
    await this.verifyLoggedIn(credentials.email);
    await navigateAction();
  }

  /**
   * Login as Administrator.
   */
  public async loginAsAdminPlaceholder(): Promise<void> {
    logger.info('AuthenticationFlow: Logging in as Administrator');
    const email = config.credentials.admin.email;
    const password = config.credentials.admin.pass;

    if (!email || !password) {
      throw new Error('AuthenticationFlow: Admin credentials are not configured in environment (.env).');
    }

    await this.loginWithCredentials({ email, password });
  }

  /**
   * Navigates directly as a guest without authenticating.
   */
  public async loginAsGuest(): Promise<void> {
    logger.info('AuthenticationFlow: Executing navigation flow as Guest');
    await this.navigation.navigateToHome();
  }

  /**
   * Performs fast API authentication bypassing UI form entry.
   */
  public async loginViaApiFast(credentials: LoginCredentials, page: Page): Promise<void> {
    logger.info(`AuthenticationFlow: Executing fast API pre-conditioned login for: ${credentials.email}`);
    const apiClient = new ApiClient(page.request);
    await apiClient.loginViaApi({
      email: credentials.email,
      password: credentials.password || '',
    });
    await page.goto(config.baseUrl);
  }
}
export default AuthenticationFlow;
