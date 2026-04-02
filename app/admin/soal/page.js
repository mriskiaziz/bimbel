"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function AdminPage() {
  const [form, setForm] = useState({
    paketId: "",
    kategoriId: "",
    soal: "",
    opsi: ["", "", "", ""],
    jawabanBenar: "",
    gambarUrl: "",
  });

  const [paketOptions, setPaketOptions] = useState([]);
  const [kategoriOptions, setKategoriOptions] = useState([]);
  const [getid, setgetid] = useState(null);
  const [isPostData, setIsPostData] = useState(false);
  const [globalData, setglobalData] = useState([]);
  const [method, setmethod] = useState("POST");

  useEffect(() => {
    const fetchItems = async () => {
      const soalRes = await fetch("/api/items?collectionName=soal");
      const soalData = await soalRes.json();
      setglobalData(soalData);

      const paketRes = await fetch("/api/items?collectionName=paketSoal");
      const paketData = await paketRes.json();
      setPaketOptions(paketData);

      const kategoriRes = await fetch("/api/items?collectionName=kategoriSoal");
      const kategoriData = await kategoriRes.json();
      setKategoriOptions(kategoriData);
    };

    fetchItems();
  }, [isPostData]);

  const reset = () =>
    setForm({
      paketId: "",
      kategoriId: "",
      soal: "",
      opsi: ["", "", "", ""],
      jawabanBenar: "",
      gambarUrl: "",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (method === "POST") {
      const res = await fetch("/api/soal", {
        method: "POST",
        body: JSON.stringify(form),
      });
      if (res.ok) {
        reset();
        setIsPostData(!isPostData);
      }
    } else {
      if (getid) {
        await fetch(`/api/soal?id=${getid}`, {
          method: "PATCH",
          body: JSON.stringify(form),
        });
      }
      reset();
      setIsPostData(!isPostData);
    }
  };

  const handleOpsiChange = (index, value) => {
    const updatedOpsi = [...form.opsi];
    updatedOpsi[index] = value;
    setForm({ ...form, opsi: updatedOpsi });
  };

  const handleJawabanBenarChange = (e) => {
    setForm({ ...form, jawabanBenar: e.target.value });
  };

  const nomorKeAbjad = (nomor) => {
    return String.fromCharCode(65 + nomor);
  };

  const startEditing = (item) => {
    setgetid(item.id);
    setForm({
      paketId: item.paketId,
      kategoriId: item.kategoriId,
      soal: item.soal,
      opsi: item.opsi,
      jawabanBenar: item.jawabanBenar,
      gambarUrl: item.gambarUrl,
    });
    setmethod("PATCH");
  };

  const handleDeleteItem = async (id) => {
    await fetch(`/api/akses/data?model=soal&&id=${id}`, {
      method: "DELETE",
    });
    setIsPostData(!isPostData);
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 mb-6 md:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm font-medium">
              Paket ID
            </label>
            <select
              value={form.paketId}
              onChange={(e) =>
                setForm({ ...form, paketId: e.target.value })
              }
              className="border rounded-lg w-full p-2.5"
              required
            >
              <option value="">Select Paket</option>
              {paketOptions.map((paket) => (
                <option key={paket.id} value={paket.id}>
                  {paket.namaPaket}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Kategori ID
            </label>
            <select
              value={form.kategoriId}
              onChange={(e) =>
                setForm({ ...form, kategoriId: e.target.value })
              }
              className="border rounded-lg w-full p-2.5"
              required
            >
              <option value="">Select Kategori</option>
              {kategoriOptions.map((kategori) => (
                <option key={kategori.id} value={kategori.id}>
                  {kategori.namaKategori}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Soal */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">
            Soal
          </label>
          <textarea
            value={form.soal}
            onChange={(e) =>
              setForm({ ...form, soal: e.target.value })
            }
            className="border rounded-lg w-full p-2.5 resize-y"
            rows={5}
            placeholder="Tulis soal di sini..."
            required
          />
        </div>

        {/* Opsi */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">
            Opsi
          </label>
          {form.opsi.map((opsi, index) => (
            <textarea
              key={index}
              value={opsi}
              onChange={(e) =>
                handleOpsiChange(index, e.target.value)
              }
              className="border rounded-lg w-full p-2.5 mb-2 resize-y"
              rows={2}
              placeholder={`Opsi ${String.fromCharCode(65 + index)}`}
              required
            />
          ))}
        </div>

        {/* Jawaban */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">
            Jawaban Benar
          </label>
          <select
            value={form.jawabanBenar}
            onChange={handleJawabanBenarChange}
            className="border rounded-lg w-full p-2.5"
            required
          >
            <option value="">Pilih Jawaban</option>
            {form.opsi.map((_, index) => (
              <option key={index} value={index}>
                {String.fromCharCode(65 + index)}
              </option>
            ))}
          </select>
        </div>

        {/* Gambar */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium">
            Gambar URL
          </label>
          <input
            type="text"
            value={form.gambarUrl}
            onChange={(e) =>
              setForm({ ...form, gambarUrl: e.target.value })
            }
            className="border rounded-lg w-full p-2.5"
            placeholder="Opsional"
          />
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          Submit
        </button>
      </form>

      {/* Table */}
      <div className="mt-10 overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr>
              <th>No</th>
              {columns.map((col, i) => (
                <th key={i}>{col.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {globalData.map((item, i) => (
              <tr key={item.id}>
                <td>{i + 1}</td>

                {columns.map((col, j) => (
                  <td key={j}>
                    {col.key === "opsi"
                      ? item.opsi.map((e, k) => (
                          <div key={k}>
                            {nomorKeAbjad(k)}. {e}
                          </div>
                        ))
                      : col.key === "jawabanBenar"
                      ? nomorKeAbjad(parseInt(item[col.key]))
                      : item[col.key]}
                  </td>
                ))}

                <td>
                  <button onClick={() => startEditing(item)}>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const columns = [
  { label: "Paket ID", key: "paketId" },
  { label: "Kategori ID", key: "kategoriId" },
  { label: "Soal", key: "soal" },
  { label: "Opsi", key: "opsi" },
  { label: "Jawaban Benar", key: "jawabanBenar" },
  { label: "Gambar", key: "gambarUrl" },
];