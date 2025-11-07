function main() {
  let tanggal = [
    "05/11/2025",
    "06/11/2025",
    "07/11/2025",
    "08/11/2025",
    "09/11/2025",
  ];

  let kegiatan = [
    "Beli makan",
    "Kerjakan tugas kuliah",
    "Pergi ke bank",
    "Belajar DSA",
    "Bersih-bersih kamar",
  ];

  
  function tambahTodo(tgl, aktivitas) {
    tanggal.push(tgl);
    kegiatan.push(aktivitas);
  }
  
  console.time("⏱ Array add 1000 todos");
  for (let i = 0; i < 1000; i++) {
    tambahTodo(`10/11/2025 +${i}`, `Kegiatan ke-${i}`);
  }
  console.timeEnd("⏱ Array add 1000 todos");

  // tanggal.push("10/11/2025");
  // kegiatan.push("Pergi olahraga");

  // for (let i = 0; i < tanggal.length; i++) {
  //   const item = {
  //     aktivitas: kegiatan[i],
  //     waktu: tanggal[i],
  //   };
  //   console.log(item);
  // }
}

main();
