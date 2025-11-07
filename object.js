function main() {
  let todoList = {
    1: { tanggal: "05/11/2025", kegiatan: "Beli makan" },
    2: { tanggal: "06/11/2025", kegiatan: "Kerjakan tugas kuliah" },
    3: { tanggal: "07/11/2025", kegiatan: "Pergi ke bank" },
    4: { tanggal: "08/11/2025", kegiatan: "Belajar DSA" },
    5: { tanggal: "09/11/2025", kegiatan: "Bersih-bersih kamar" },
  };

  function tambahTodo(tanggal, kegiatan) {
    const newKey = Object.keys(todoList).length + 1;
    todoList[newKey] = { tanggal, kegiatan };
  }

  console.time("⏱ Object add 1000 todos");
  for (let i = 0; i < 1000; i++) {
    tambahTodo(`10/11/2025 +${i}`, `Kegiatan ke-${i}`);
  }
  console.timeEnd("⏱ Object add 1000 todos");

  //   const newKey = Object.keys(todoList).length + 1;
  //   todoList[newKey] = { tanggal: "10/11/2025", kegiatan: "Pergi olahraga" };

  //   for (let i = 1; i <= Object.keys(todoList).length; i++) {
  //     const item = {
  //       aktivitas: todoList[i].kegiatan,
  //       waktu: todoList[i].tanggal,
  //     };
  //     console.log(item);
  //   }
}

main();
