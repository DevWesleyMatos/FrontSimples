import { useEffect, useState } from "react";

const API = "http://localhost:3300/api";

function App() {
  /* STATES */
  const [marks, setMarks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [markName, setMarkName] = useState("");
  const [categoryName, setCategoryName] = useState("");

  const [product, setProduct] = useState({
    name: "",
    description: "",
    size: "",
    color: "",
    price: "",
    ref: "",
    markId: "",
    categoryId: ""
  });

  /* LOADERS */
  const loadMarks = async () => {
    const res = await fetch(`${API}/marks`);
    setMarks(await res.json());
  };

  const loadCategories = async () => {
    const res = await fetch(`${API}/categories`);
    setCategories(await res.json());
  };

  const loadProducts = async () => {
    const res = await fetch(`${API}/Product`);
    setProducts(await res.json());
  };

  useEffect(() => {
    loadMarks();
    loadCategories();
    loadProducts();
  }, []);

  /* SUBMITS */
  const createMark = async (e) => {
    e.preventDefault();
    await fetch(`${API}/marks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: markName })
    });
    setMarkName("");
    loadMarks();
  };

  const createCategory = async (e) => {
    e.preventDefault();
    await fetch(`${API}/categories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: categoryName })
    });
    setCategoryName("");
    loadCategories();
  };

  const createProduct = async (e) => {
    e.preventDefault();
    await fetch(`${API}/Product`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...product,
        price: Number(product.price),
        markId: Number(product.markId),
        categoryId: Number(product.categoryId)
      })
    });

    setProduct({
      name: "",
      description: "",
      size: "",
      color: "",
      price: "",
      ref: "",
      markId: "",
      categoryId: ""
    });

    loadProducts();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Marca</h2>
      <form onSubmit={createMark}>
        <input
          placeholder="Nome da marca"
          value={markName}
          onChange={e => setMarkName(e.target.value)}
        />
        <button>Criar</button>
      </form>

      <table border="1">
        <thead><tr><th>ID</th><th>Nome</th></tr></thead>
        <tbody>
          {marks.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h2>Categoria</h2>
      <form onSubmit={createCategory}>
        <input
          placeholder="Nome da categoria"
          value={categoryName}
          onChange={e => setCategoryName(e.target.value)}
        />
        <button>Criar</button>
      </form>

      <table border="1">
        <thead><tr><th>ID</th><th>Nome</th></tr></thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h2>Produto</h2>
      <form onSubmit={createProduct}>
        <input placeholder="Nome" value={product.name}
          onChange={e => setProduct({ ...product, name: e.target.value })} />

        <input placeholder="Descrição" value={product.description}
          onChange={e => setProduct({ ...product, description: e.target.value })} />

        <input placeholder="Tamanho" value={product.size}
          onChange={e => setProduct({ ...product, size: e.target.value })} />

        <input placeholder="Cor" value={product.color}
          onChange={e => setProduct({ ...product, color: e.target.value })} />

        <input placeholder="Preço" type="number" value={product.price}
          onChange={e => setProduct({ ...product, price: e.target.value })} />

        <input placeholder="Ref" value={product.ref}
          onChange={e => setProduct({ ...product, ref: e.target.value })} />

        <select value={product.markId}
          onChange={e => setProduct({ ...product, markId: e.target.value })}>
          <option value="">Marca</option>
          {marks.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>

        <select value={product.categoryId}
          onChange={e => setProduct({ ...product, categoryId: e.target.value })}>
          <option value="">Categoria</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <button>Criar Produto</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Marca</th>
            <th>Categoria</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>R$ {p.price}</td>
              <td>{p.mark?.name}</td>
              <td>{p.category?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
