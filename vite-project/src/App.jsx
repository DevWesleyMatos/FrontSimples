import { useEffect, useState } from "react";

const API = "http://localhost:3300/api";

function App() {
  const [data, setData] = useState({
    categories: [], marks: [], products: [],
    offers: [], status: [], addresses: []
  });

  const loadAll = async () => {
    try {
      const paths = ["categories", "marks", "products", "offers", "status", "delivery-address"];
      const responses = await Promise.all(paths.map(p => fetch(`${API}/${p}`)));
      const jsons = await Promise.all(responses.map(r => r.ok ? r.json() : []));
      
      setData({
        categories: jsons[0], marks: jsons[1], products: jsons[2],
        offers: jsons[3], status: jsons[4], addresses: jsons[5]
      });
    } catch (err) { console.error("Erro ao carregar dados", err); }
  };

  useEffect(() => { loadAll(); }, []);

  /* 2. OPERAÇÕES GENÉRICAS (CREATE, UPDATE, DELETE) */
  
  const handleCreate = async (path, body) => {
    await fetch(`${API}/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    loadAll();
  };

  const handleUpdate = async (path, id, body) => {
    await fetch(`${API}/${path}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    loadAll();
  };

  const handleDelete = async (path, id) => {
    if (window.confirm("Confirmar exclusão?")) {
      await fetch(`${API}/${path}/${id}`, { method: "DELETE" });
      loadAll();
    }
  };

  /* ESTILOS RÁPIDOS */
  const sectionStyle = { background: "#fff", padding: "15px", borderRadius: "8px", marginBottom: "20px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" };
  const btnEdit = { color: "blue", cursor: "pointer", marginRight: "10px", border: "none", background: "none" };
  const btnDel = { color: "red", cursor: "pointer", border: "none", background: "none" };

  return (
    <div style={{ padding: "30px", backgroundColor: "#f4f7f6", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>🚀 DripStore Full CRUD Manager</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        
        {/* CATEGORIAS */}
        <div style={sectionStyle}>
          <h3>📂 Categorias</h3>
          <button onClick={() => { const n = prompt("Nome:"); if(n) handleCreate("categories", {name: n}) }}>+ Add</button>
          <ul>
            {data.categories.map(c => (
              <li key={c.id}>{c.name} 
                <button style={btnEdit} onClick={() => { const n = prompt("Novo nome:", c.name); if(n) handleUpdate("categories", c.id, {name: n}) }}>✏️</button>
                <button style={btnDel} onClick={() => handleDelete("categories", c.id)}>🗑️</button>
              </li>
            ))}
          </ul>
        </div>

        {/* MARCAS */}
        <div style={sectionStyle}>
          <h3>🏷️ Marcas</h3>
          <button onClick={() => { const n = prompt("Nome:"); if(n) handleCreate("marks", {name: n, image_url: ""}) }}>+ Add</button>
          <ul>
            {data.marks.map(m => (
              <li key={m.id}>{m.name} 
                <button style={btnEdit} onClick={() => { const n = prompt("Novo nome:", m.name); if(n) handleUpdate("marks", m.id, {name: n, image_url: m.image_url}) }}>✏️</button>
                <button style={btnDel} onClick={() => handleDelete("marks", m.id)}>🗑️</button>
              </li>
            ))}
          </ul>
        </div>

        {/* STATUS */}
        <div style={sectionStyle}>
          <h3>📌 Status</h3>
          <button onClick={() => { const n = prompt("Nome do status:"); if(n) handleCreate("status", {name: n}) }}>+ Add</button>
          <ul>
            {data.status.map(s => (
              <li key={s.id}>{s.name} 
                <button style={btnEdit} onClick={() => { const n = prompt("Novo status:", s.name); if(n) handleUpdate("status", s.id, {name: n}) }}>✏️</button>
                <button style={btnDel} onClick={() => handleDelete("status", s.id)}>🗑️</button>
              </li>
            ))}
          </ul>
        </div>

        {/* OFFERS */}
        <div style={sectionStyle}>
          <h3>💰 Ofertas</h3>
          <button onClick={() => { 
            const n = prompt("Nome:"); const v = prompt("Valor:");
            if(n) handleCreate("offers", {name: n, value: Number(v)}) 
          }}>+ Add</button>
          <ul>
            {data.offers.map(o => (
              <li key={o.id}>{o.name} (R${o.value}) 
                <button style={btnEdit} onClick={() => { 
                  const n = prompt("Novo nome:", o.name); const v = prompt("Novo valor:", o.value);
                  if(n) handleUpdate("offers", o.id, {name: n, value: Number(v)}) 
                }}>✏️</button>
                <button style={btnDel} onClick={() => handleDelete("offers", o.id)}>🗑️</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ENDEREÇOS */}
      <section style={sectionStyle}>
        <h3>🏠 Endereços de Entrega</h3>
        <button onClick={() => {
          const a = prompt("Endereço:"); const c = prompt("Cidade:");
          if(a) handleCreate("delivery-address", { address: a, city: c })
        }}>+ Novo Endereço</button>
        <table width="100%" border="1" style={{ borderCollapse: "collapse", marginTop: "10px" }}>
          <thead><tr><th>Endereço</th><th>Cidade</th><th>Ações</th></tr></thead>
          <tbody>
            {data.addresses.map(ad => (
              <tr key={ad.id}>
                <td>{ad.address}</td><td>{ad.city}</td>
                <td>
                  <button onClick={() => { const n = prompt("Novo Endereço:", ad.address); if(n) handleUpdate("delivery-address", ad.id, {address: n, city: ad.city}) }}>✏️</button>
                  <button onClick={() => handleDelete("delivery-address", ad.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* PRODUTOS */}
      <section style={sectionStyle}>
        <h3>👟 Tabela de Produtos</h3>
        <table width="100%" border="1" style={{ borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "#333", color: "#fff" }}>
            <tr><th>Nome</th><th>Preço</th><th>Marca</th><th>Categoria</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {data.products.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td><td>R$ {p.price}</td>
                <td>{p.mark?.name}</td><td>{p.category?.name}</td>
                <td>
                  <button onClick={() => { const n = prompt("Novo nome:", p.name); if(n) handleUpdate("products", p.id, {name: n, price: Number(p.price), markId: p.markId, categoryId: p.categoryId}) }}>✏️</button>
                  <button onClick={() => handleDelete("products", p.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;