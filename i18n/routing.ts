import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // Desteklenen diller
  locales: ['en', 'tr'],

  // Varsayılan dil
  defaultLocale: 'en'
});

// Fonksiyonun yeni adı: createNavigation
export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);