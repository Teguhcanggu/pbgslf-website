export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  icon: string; // inline SVG path data
  href: string;
  badge?: string;
}

export const services: ServiceItem[] = [
  {
    slug: 'slf-bangunan-existing',
    title: 'SLF Bangunan Existing',
    shortDesc: 'Legalkan bangunan yang sudah berdiri: as-built drawing, pengkajian teknis, pengajuan SIMBG hingga SLF terbit.',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
    href: '/id/layanan/slf-bangunan-existing/',
    badge: 'Layanan Utama',
  },
  {
    slug: 'perpanjangan-slf',
    title: 'Perpanjangan SLF',
    shortDesc: 'SLF non-hunian wajib diperpanjang tiap 5 tahun (PP 16/2021). Kami urus pengkajian ulang & SIMBG.',
    icon: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99',
    href: '/id/layanan/perpanjangan-slf/',
  },
  {
    slug: 'pengkajian-teknis',
    title: 'Pengkajian Teknis & Audit',
    shortDesc: 'Audit struktur, MEP & arsitektur untuk SLF. Laporan pengkajian teknis sesuai SIMBG, ditandatangani arsitek IAI.',
    icon: 'M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z',
    href: '/id/layanan/pengkajian-teknis-audit-bangunan/',
  },
  {
    slug: 'pbg',
    title: 'Persetujuan Bangunan Gedung (PBG)',
    shortDesc: 'Urus PBG baru maupun PBG bangunan eksisting (pemutihan). Cek zonasi, gambar teknis, sidang TPA via SIMBG.',
    icon: 'M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z',
    href: '/id/layanan/pbg/',
  },
];
