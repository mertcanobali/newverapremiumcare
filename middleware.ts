import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';
 
export default createMiddleware(routing);
 
export const config = {
  // Sadece internal next dosyaları ve statik dosyalar hariç her şeyi yakala
  matcher: ['/', '/(tr|en)/:path*']
};