/**
 * Global Constants used across the automation framework.
 */

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  CART: '/cart',
  WISHLIST: '/wishlist',
  SITEMAP: '/sitemap',
  CONTACT_US: '/contactus',
  COMPUTERS: '/computers',
  BOOKS: '/books',
  ELECTRONICS: '/electronics',
} as const;

export const API_ENDPOINTS = {
  AUTH_COOKIE: '/customer/login',
  SEARCH: '/catalog/search',
  ADD_TO_CART: '/addproducttocart/catalog',
} as const;

export const SELECTOR_ATTRIBUTES = {
  DATA_TEST_ID: 'data-testid',
  ARIA_LABEL: 'aria-label',
  ID: 'id',
  NAME: 'name',
} as const;
