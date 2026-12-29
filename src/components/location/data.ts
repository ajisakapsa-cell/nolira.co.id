export const PROJECT = {
  name: "Nolira",
  address: "Sukoharjo, Jawa Tengah",
  query: "-7.611750,110.791889",
};

// Waktu tempuh BELUM divalidasi. Ubah ke true setelah semuanya dicek.
export const SHOW_TIMES = false;

export type Place = { name: string; query: string; time: string };
export type Group = { title: string; places: Place[] };

export const GROUPS: Group[] = [
  {
    title: "SPBU",
    places: [{ name: "SPBU Baki", time: "4 menit", query: "-7.605745,110.791194" }],
  },
  {
    title: "Fasilitas kesehatan",
    places: [
      { name: "RS Dr. Oen Solo Baru", time: "3 menit", query: "-7.606682,110.797994" },
      { name: "RS Indriati", time: "5 menit", query: "-7.611403,110.809015" },
      { name: "RS Asa Bunda", time: "5 menit", query: "-7.604417,110.783890" },
    ],
  },
  {
    title: "Pusat perbelanjaan",
    places: [
      { name: "The Park Mall", time: "9 menit", query: "-7.598964,110.816217" },
      { name: "Pakuwon Mall", time: "10 menit", query: "-7.600655,110.814757" },
    ],
  },
  {
    title: "Kawasan bisnis",
    places: [
      { name: "CBD Solo Baru", time: "8–10 menit", query: "CBD Solo Baru, Sukoharjo" },
    ],
  },
  {
    title: "Fasilitas pendidikan",
    places: [
      { name: "Kampus Al Azhar Solo Baru", time: "3 menit", query: "-7.607737,110.792865" },
      { name: "Singapore Piaget Academy", time: "4 menit", query: "-7.609872,110.801399" },
    ],
  },
];
