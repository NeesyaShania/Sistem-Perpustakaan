export default function BukuTable({ data, onEdit, onDelete }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const canEdit = ["admin", "petugas"].includes(user?.role);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Judul</th>
          <th>Penulis</th>
          <th>Tahun</th>
          {canEdit && <th>Aksi</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((buku) => (
          <tr key={buku.id}>
            <td>{buku.judul}</td>
            <td>{buku.penulis}</td>
            <td>{buku.tahun}</td>
            {canEdit && (
              <td>
                <button onClick={() => onEdit(buku)}>Edit</button>
                <button onClick={() => onDelete(buku.id)}>Hapus</button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
