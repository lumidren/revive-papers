// Links between the two pages. The offline single-file build has only the home
// page, so there "Products" falls back to the home page's products section.
export const HAS_PRODUCTS_PAGE = import.meta.env.MODE !== 'single';
export const PRODUCTS_PAGE_HREF = HAS_PRODUCTS_PAGE ? 'products.html' : '#products';
export const HOME_HREF = './';
