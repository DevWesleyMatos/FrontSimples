import { useEffect, useState } from "react";

const API = "http://localhost:3300/api";

function App() {
  const [data, setData] = useState({
    users: [], products: [], categories: [], marks: [],
    payments: [], orders: [], status: [], addresses: [], offers: []
  });

  const [productForm, setProductForm] = useState({
    name: "", price: "", description: "", size: "", color: "", ref: "", markId: "", categoryId: ""
  });

  const [orderForm, setOrderForm] = useState({
    number: "", value: "", userId: "", deliveryId: "", paymentMethodId: "", statusId: ""
  });

  const loadAll = async () => {
    try {
      const paths = ["users", "products", "categories", "marks", "payment-methods", "orders", "status", "delivery-address", "offers"];
      const results = await Promise.all(paths.map(p => fetch(`${API}/${p}`).then(r => r.ok ? r.json() : [])));
      
      setData({
        users: results[0], products: results[1], categories: results[2],
        marks: results[3], payments: results[4], orders: results[5],
        status: results[6], addresses: results[7], offers: results[8]
      });
    } catch (err) { console.error("Erro ao carregar dados:", err); }
  };

  useEffect(() => { loadAll(); }, []);

  const handleAction = async (method, path, id = null, body = null) => {
    const url = id ? `${API}/${path}/${id}` : `${API}/${path}`;
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : null
    });
    loadAll();
  };

  const cardStyle = { background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", marginBottom: "20px" };
  const inputStyle = { padding: "10px", borderRadius: "4px", border: "1px solid #ddd", width: "100%", boxSizing: "border-box" };

  return (
    <div style={{ padding: "40px", backgroundColor: "#f4f7f6", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>🚀 DripStore Super Admin</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        
        {/* USUÁRIOS */}
        <div style={cardStyle}>
          <h3>👥 Usuários</h3>
          <button onClick={() => {
            const name = prompt("Nome:");
            const mail = prompt("Email:");
            if(name && mail) handleAction("POST", "users", null, { name, mail, password: "123", cpf: "0", cellphone: "0" });
          }}>+ Novo Usuário</button>
          <ul style={{ marginTop: "15px" }}>
            {data.users.map(u => (
              <li key={u.id} style={{ marginBottom: "8px", display: "flex", justifyContent: "space-between" }}>
                {u.name} ({u.mail})
                <button onClick={() => handleAction("DELETE", "users", u.id)} style={{ color: "red" }}>🗑️</button>
              </li>
            ))}
          </ul>
        </div>

        {/* MÉTODOS DE PAGAMENTO E STATUS */}
        <div style={cardStyle}>
          <h3>💳 Configurações (Pagamento & Status)</h3>
          <button onClick={() => {
            const n = prompt("Novo Método:");
            if(n) handleAction("POST", "payment-methods", null, { name: n });
          }}>+ Pagamento</button>
          <button onClick={() => {
            const n = prompt("Novo Status:");
            if(n) handleAction("POST", "status", null, { name: n });
          }} style={{ marginLeft: "10px" }}>+ Status</button>
          
          <div style={{ marginTop: "15px" }}>
             <strong>Métodos:</strong> {data.payments.map(p => p.name).join(", ")}
          </div>
          <div style={{ marginTop: "10px" }}>
             <strong>Status:</strong> {data.status.map(s => s.name).join(", ")}
          </div>
        </div>
      </div>

      {/* PRODUTOS - CRUD COMPLETO */}
      <div style={cardStyle}>
        <h3>👟 Catálogo de Produtos</h3>
        <form onSubmit={(e) => { e.preventDefault(); handleAction("POST", "products", null, { ...productForm, price: Number(productForm.price), markId: Number(productForm.markId), categoryId: Number(productForm.categoryId) }); }} 
              style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
          <input style={inputStyle} placeholder="Nome" onChange={e => setProductForm({...productForm, name: e.target.value})} />
          <input style={inputStyle} placeholder="Preço" type="number" onChange={e => setProductForm({...productForm, price: e.target.value})} />
          <input style={inputStyle} placeholder="Ref" onChange={e => setProductForm({...productForm, ref: e.target.value})} />
          <input style={inputStyle} placeholder="Cor" onChange={e => setProductForm({...productForm, color: e.target.value})} />
          <input style={inputStyle} placeholder="Tamanho" onChange={e => setProductForm({...productForm, size: e.target.value})} />
          
          <select style={inputStyle} onChange={e => setProductForm({...productForm, markId: e.target.value})}>
            <option>Marca</option>
            {data.marks.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <select style={inputStyle} onChange={e => setProductForm({...productForm, categoryId: e.target.value})}>
            <option>Categoria</option>
            {data.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button style={{ background: "#007bff", color: "white", border: "none", borderRadius: "4px" }}>Cadastrar</button>
        </form>

        <table width="100%" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#eee", textAlign: "left" }}>
              <th>Ref</th><th>Nome</th><th>Preço</th><th>Cor/Tam</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {data.products.map(p => (
              <tr key={p.id} style={{ borderBottom: "1px solid #eee" }}>
                <td>{p.ref}</td><td>{p.name}</td><td>R$ {p.price}</td><td>{p.color}/{p.size}</td>
                <td>
                  <button onClick={() => handleAction("DELETE", "products", p.id)} style={{ color: "red", border: "none", background: "none" }}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PEDIDOS - O FORMULÁRIO MAIS IMPORTANTE */}
      <div style={cardStyle}>
        <h3>🛒 Criar Novo Pedido</h3>
        <form onSubmit={(e) => { 
          e.preventDefault(); 
          handleAction("POST", "orders", null, { 
            ...orderForm, 
            value: Number(orderForm.value),
            userId: Number(orderForm.userId),
            deliveryId: Number(orderForm.deliveryId),
            paymentMethodId: Number(orderForm.paymentMethodId),
            statusId: Number(orderForm.statusId)
          }); 
        }} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
          <input style={inputStyle} placeholder="Nº Pedido" onChange={e => setOrderForm({...orderForm, number: e.target.value})} required />
          <input style={inputStyle} placeholder="Valor Total" type="number" onChange={e => setOrderForm({...orderForm, value: e.target.value})} required />
          
          <select style={inputStyle} onChange={e => setOrderForm({...orderForm, userId: e.target.value})} required>
            <option value="">Cliente</option>
            {data.users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>

          <select style={inputStyle} onChange={e => setOrderForm({...orderForm, deliveryId: e.target.value})} required>
            <option value="">Endereço</option>
            {data.addresses.map(a => <option key={a.id} value={a.id}>{a.address}</option>)}
          </select>

          <select style={inputStyle} onChange={e => setOrderForm({...orderForm, paymentMethodId: e.target.value})} required>
            <option value="">Pagamento</option>
            {data.payments.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>

          <select style={inputStyle} onChange={e => setOrderForm({...orderForm, statusId: e.target.value})} required>
            <option value="">Status</option>
            {data.status.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>

          <button style={{ gridColumn: "span 3", background: "#28a745", color: "white", padding: "12px", border: "none", borderRadius: "4px" }}>
            Finalizar Pedido
          </button>
        </form>

        <h4 style={{ marginTop: "30px" }}>Pedidos Recentes</h4>
        <table width="100%" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#333", color: "#fff" }}>
              <th>Nº</th><th>Cliente</th><th>Total</th><th>Status</th><th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {data.orders.map(o => (
              <tr key={o.id} style={{ textAlign: "center", borderBottom: "1px solid #ddd" }}>
                <td>{o.number}</td><td>{o.user?.name}</td><td>R$ {o.value}</td>
                <td>{o.status?.name}</td>
                <td><button onClick={() => handleAction("DELETE", "orders", o.id)}>🗑️</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;