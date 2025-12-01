import createNextIntlPlugin from 'next-intl/plugin';

// DİKKAT: Buradaki 'src' kısmını sildik çünkü senin dosyaların ana dizinde.
const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default withNextIntl(nextConfig);