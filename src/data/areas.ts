export interface AreaItem {
  slug: string;
  name: string;
  kecamatan: string;
  description: string;
}

export const areas: AreaItem[] = [
  {
    slug: 'slf-canggu',
    name: 'Canggu',
    kecamatan: 'Kuta Utara',
    description: 'Spesialis SLF bangunan existing di Canggu — kawasan densitas vila & resto tertinggi di Kuta Utara.',
  },
  {
    slug: 'slf-seminyak',
    name: 'Seminyak',
    kecamatan: 'Kuta',
    description: 'Pengurusan SLF vila & komersial di Seminyak, Badung — termasuk kawasan Kerobokan dan Umalas.',
  },
  {
    slug: 'slf-kuta-utara',
    name: 'Kuta Utara',
    kecamatan: 'Kuta Utara',
    description: 'Jasa SLF bangunan existing di Kuta Utara — wilayah dengan penindakan Satpol PP tertinggi di Badung (110 kasus, 2025).',
  },
  {
    slug: 'slf-uluwatu',
    name: 'Uluwatu',
    kecamatan: 'Kuta Selatan',
    description: 'Konsultan SLF vila & akomodasi di Uluwatu, Kuta Selatan — kawasan premium tebing Badung selatan.',
  },
];
