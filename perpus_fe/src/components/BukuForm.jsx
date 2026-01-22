import { useEffect, useState } from "react";

export default function BukuForm({ onSubmit, editData }) {
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [tahun, setTahun] = useState("");

  useEffect(() => {
    if (editData) {
      setJudul(editData.judul);
      setPenulis(editData.penulis);
      setTahun(editData.tahun);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ judul, penulis, tahun });
    setJudul("");
    setPenulis("");
    setTahun("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Judul"
        value={judul}
        onChange={(e) => setJudul(e.target.value)}
      />
      <input
        placeholder="Penulis"
        value={penulis}
        onChange={(e) => setPenulis(e.target.value)}
      />
      <input
        placeholder="Tahun"
        value={tahun}
        onChange={(e) => setTahun(e.target.value)}
      />
      <button type="submit">
        {editData ? "Update" : "Tambah"}
      </button>
    </form>
  );
}
