'use client';

import { useMemo, useState } from 'react';

type Product = { id: number; code: string; name: string; brand: string; stock: number; cost: number; price: number };
type Sale = { id: number; description: string; total: number; date: string; channel: 'Balcão' | 'WhatsApp' };
type Entry = { id: number; title: string; value: number; due: string; status: 'Pendente' | 'Pago' };

const initialProducts: Product[] = [
  { id: 1, code: 'DET001', name: 'Kit transmissão Titan 150', brand: 'Riffel', stock: 12, cost: 78.5, price: 119.9 },
  { id: 2, code: 'DET002', name: 'Pastilha de freio dianteira', brand: 'Cobreq', stock: 4, cost: 18, price: 34.9 },
  { id: 3, code: 'DET003', name: 'Lâmpada farol H4', brand: 'Philips', stock: 8, cost: 21, price: 31.9 },
  { id: 4, code: 'DET004', name: 'Cabo de embreagem Titan', brand: 'Schulz', stock: 2, cost: 13, price: 25.9 }
];
const initialSales: Sale[] = [
  { id: 1, description: 'Kit transmissão Titan 150', total: 119.9, date: 'Hoje', channel: 'Balcão' },
  { id: 2, description: 'Lâmpada H4 + instalação', total: 45.9, date: 'Hoje', channel: 'WhatsApp' },
  { id: 3, description: 'Pastilha de freio', total: 34.9, date: 'Ontem', channel: 'Balcão' }
];
const initialBills: Entry[] = [
  { id: 1, title: 'Fornecedor – compra de peças', value: 1280, due: '12/12/2026', status: 'Pendente' },
  { id: 2, title: 'Aluguel', value: 1500, due: '15/12/2026', status: 'Pendente' },
  { id: 3, title: 'Internet e telefone', value: 149.9, due: '08/12/2026', status: 'Pago' }
];
const money = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Home() {
  const [tab, setTab] = useState('Visão geral');
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [bills, setBills] = useState(initialBills);
  const [notice, setNotice] = useState('');
  const [docName, setDocName] = useState('');
  const [notes, setNotes] = useState('');
  const [newProduct, setNewProduct] = useState({ code: '', name: '', brand: '', stock: '0', cost: '0', price: '0' });
  const [saleProduct, setSaleProduct] = useState(String(initialProducts[0].id));
  const [saleChannel, setSaleChannel] = useState<'Balcão' | 'WhatsApp'>('Balcão');
  const [saleQty, setSaleQty] = useState('1');
  const [billTitle, setBillTitle] = useState('');
  const [billValue, setBillValue] = useState('');
  const [billDue, setBillDue] = useState('');

  const totalSales = useMemo(() => sales.reduce((sum, s) => sum + s.total, 0), [sales]);
  const pendingBills = useMemo(() => bills.filter(b => b.status === 'Pendente').reduce((sum, b) => sum + b.value, 0), [bills]);
  const stockValue = useMemo(() => products.reduce((sum, p) => sum + p.stock * p.cost, 0), [products]);
  const lowStock = products.filter(p => p.stock <= 3).length;

  function addProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!newProduct.code || !newProduct.name) return setNotice('Informe o código e a descrição do produto.');
    setProducts(prev => [...prev, { id: Date.now(), code: newProduct.code, name: newProduct.name, brand: newProduct.brand, stock: Number(newProduct.stock), cost: Number(newProduct.cost), price: Number(newProduct.price) }]);
    setNewProduct({ code: '', name: '', brand: '', stock: '0', cost: '0', price: '0' });
    setNotice('Produto cadastrado nesta demonstração.');
  }

  function registerSale(e: React.FormEvent) {
    e.preventDefault();
    const product = products.find(p => p.id === Number(saleProduct));
    const qty = Number(saleQty);
    if (!product || qty < 1) return setNotice('Selecione um produto e uma quantidade válida.');
    if (product.stock < qty) return setNotice('Estoque insuficiente para essa venda.');
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, stock: p.stock - qty } : p));
    setSales(prev => [{ id: Date.now(), description: `${qty}x ${product.name}`, total: product.price * qty, date: 'Agora', channel: saleChannel }, ...prev]);
    setNotice('Venda registrada e estoque baixado nesta demonstração.');
  }

  function addBill(e: React.FormEvent) {
    e.preventDefault();
    if (!billTitle || !billValue || !billDue) return setNotice('Preencha descrição, valor e vencimento.');
    setBills(prev => [{ id: Date.now(), title: billTitle, value: Number(billValue), due: new Date(`${billDue}T12:00:00`).toLocaleDateString('pt-BR'), status: 'Pendente' }, ...prev]);
    setBillTitle(''); setBillValue(''); setBillDue(''); setNotice('Conta adicionada nesta demonstração.');
  }

  function uploadDoc(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocName(file.name);
    setNotice('Arquivo selecionado. A leitura automática e o armazenamento serão ativados na integração com o servidor.');
  }

  const nav = ['Visão geral', 'Produtos e estoque', 'Registrar venda', 'Notas e boletos', 'Contas a pagar', 'Acordos e anotações'];

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">DM</div><div><strong>DetMoto</strong><span>VALE DO AÇO · GESTÃO</span></div></div>
      <div className="store-label">MENU PRINCIPAL</div>
      <nav>{nav.map((item, i) => <button key={item} className={tab === item ? 'nav-item active' : 'nav-item'} onClick={() => { setTab(item); setNotice(''); }}><span className="nav-icon">{['▦','▣','＋','⇧','▤','✎'][i]}</span>{item}</button>)}</nav>
      <div className="sidebar-bottom"><div className="avatar">D</div><div><strong>Administrador</strong><span>Perfil do dono</span></div><span className="online-dot"/></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div><span className="eyebrow">PAINEL DE CONTROLE</span><h1>{tab}</h1></div><div className="top-actions"><span className="today">10 DE DEZEMBRO DE 2026</span><div className="avatar small">D</div></div></header>
      {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')}>×</button></div>}
      {tab === 'Visão geral' && <>
        <div className="welcome"><div><span className="eyebrow light">RESUMO DA OPERAÇÃO</span><h2>Bom trabalho. Vamos cuidar dos números?</h2><p>Acompanhe o movimento da DETMOTOS em um só lugar.</p></div><div className="welcome-symbol">⚙</div></div>
        <div className="metrics">
          <Metric label="Vendas registradas" value={money(totalSales)} hint="Soma das vendas demonstrativas" icon="↗" />
          <Metric label="Contas pendentes" value={money(pendingBills)} hint={`${bills.filter(b => b.status === 'Pendente').length} contas em aberto`} icon="▤" />
          <Metric label="Valor em estoque" value={money(stockValue)} hint="Custo estimado das mercadorias" icon="▣" />
          <Metric label="Itens com estoque baixo" value={String(lowStock)} hint="Produtos com 3 unidades ou menos" icon="!" />
        </div>
        <div className="content-grid"><section className="panel"><div className="panel-head"><div><h3>Movimentações recentes</h3><p>Últimas vendas registradas</p></div><button className="text-button" onClick={() => setTab('Registrar venda')}>Nova venda +</button></div><div className="table-wrap"><table><thead><tr><th>PRODUTO</th><th>CANAL</th><th>DATA</th><th>VALOR</th></tr></thead><tbody>{sales.slice(0, 5).map(s => <tr key={s.id}><td className="strong-cell">{s.description}</td><td><span className="tag">{s.channel}</span></td><td>{s.date}</td><td className="money-cell">{money(s.total)}</td></tr>)}</tbody></table></div></section>
          <section className="panel"><div className="panel-head"><div><h3>Contas a vencer</h3><p>Compromissos cadastrados</p></div><button className="text-button" onClick={() => setTab('Contas a pagar')}>Ver todas</button></div>{bills.filter(b => b.status === 'Pendente').slice(0, 4).map(b => <div className="bill-row" key={b.id}><div className="bill-icon">R$</div><div className="bill-info"><strong>{b.title}</strong><span>Vencimento: {b.due}</span></div><b>{money(b.value)}</b></div>)}</section></div>
      </>}
      {tab === 'Produtos e estoque' && <section className="panel"><div className="panel-head"><div><h3>Cadastro de produtos</h3><p>Consulte quantidades, custos e preços de venda.</p></div></div><form className="form-grid" onSubmit={addProduct}><Field label="Código"><input value={newProduct.code} onChange={e => setNewProduct({...newProduct, code:e.target.value})} placeholder="Ex.: DET005" /></Field><Field label="Descrição"><input value={newProduct.name} onChange={e => setNewProduct({...newProduct, name:e.target.value})} placeholder="Nome da peça" /></Field><Field label="Marca"><input value={newProduct.brand} onChange={e => setNewProduct({...newProduct, brand:e.target.value})} placeholder="Fabricante" /></Field><Field label="Quantidade"><input type="number" min="0" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock:e.target.value})} /></Field><Field label="Custo unitário (R$)"><input type="number" min="0" step="0.01" value={newProduct.cost} onChange={e => setNewProduct({...newProduct, cost:e.target.value})} /></Field><Field label="Preço de venda (R$)"><input type="number" min="0" step="0.01" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price:e.target.value})} /></Field><button className="primary-button form-submit">Cadastrar produto</button></form><div className="table-wrap"><table><thead><tr><th>CÓDIGO</th><th>PRODUTO</th><th>MARCA</th><th>ESTOQUE</th><th>CUSTO</th><th>VENDA</th></tr></thead><tbody>{products.map(p => <tr key={p.id}><td>{p.code}</td><td className="strong-cell">{p.name}</td><td>{p.brand || '—'}</td><td><span className={p.stock <= 3 ? 'stock-low' : 'stock-ok'}>{p.stock}</span></td><td>{money(p.cost)}</td><td className="money-cell">{money(p.price)}</td></tr>)}</tbody></table></div></section>}
      {tab === 'Registrar venda' && <section className="panel narrow"><div className="panel-head"><div><h3>Nova venda</h3><p>O estoque será baixado após registrar a venda.</p></div></div><form className="stack-form" onSubmit={registerSale}><Field label="Produto"><select value={saleProduct} onChange={e => setSaleProduct(e.target.value)}>{products.map(p => <option key={p.id} value={p.id}>{p.code} · {p.name} (saldo: {p.stock})</option>)}</select></Field><Field label="Quantidade"><input type="number" min="1" value={saleQty} onChange={e => setSaleQty(e.target.value)} /></Field><Field label="Canal da venda"><select value={saleChannel} onChange={e => setSaleChannel(e.target.value as 'Balcão' | 'WhatsApp')}><option>Balcão</option><option>WhatsApp</option></select></Field><button className="primary-button">Registrar venda e baixar estoque</button></form></section>}
      {tab === 'Notas e boletos' && <section className="panel narrow"><div className="panel-head"><div><h3>Central de documentos</h3><p>Envie notas fiscais, boletos e comprovantes.</p></div></div><div className="upload-zone"><div className="upload-icon">⇧</div><h3>Enviar documento</h3><p>PDF, XML, JPG ou PNG. Tamanho máximo recomendado: 15 MB.</p><label className="upload-button">Escolher arquivo<input type="file" accept=".pdf,.xml,image/png,image/jpeg" onChange={uploadDoc} hidden /></label>{docName && <div className="file-selected">Arquivo selecionado: <strong>{docName}</strong></div>}</div><div className="info-box"><strong>Como vai funcionar na versão conectada</strong><p>O arquivo será armazenado com acesso restrito. A leitura automática vai sugerir fornecedor, itens, quantidades, valores e vencimentos. O dono ou funcionário autorizado confere os dados antes de confirmar a entrada no estoque ou criar uma conta.</p></div></section>}
      {tab === 'Contas a pagar' && <section className="panel"><div className="panel-head"><div><h3>Contas a pagar</h3><p>Organize vencimentos e acompanhe o que já foi pago.</p></div></div><form className="form-grid bills-form" onSubmit={addBill}><Field label="Descrição"><input value={billTitle} onChange={e => setBillTitle(e.target.value)} placeholder="Fornecedor, aluguel..." /></Field><Field label="Valor (R$)"><input type="number" min="0" step="0.01" value={billValue} onChange={e => setBillValue(e.target.value)} placeholder="0,00" /></Field><Field label="Vencimento"><input type="date" value={billDue} onChange={e => setBillDue(e.target.value)} /></Field><button className="primary-button form-submit">Adicionar conta</button></form><div className="table-wrap"><table><thead><tr><th>DESCRIÇÃO</th><th>VENCIMENTO</th><th>VALOR</th><th>STATUS</th><th>AÇÃO</th></tr></thead><tbody>{bills.map(b => <tr key={b.id}><td className="strong-cell">{b.title}</td><td>{b.due}</td><td className="money-cell">{money(b.value)}</td><td><span className={b.status === 'Pago' ? 'status-paid' : 'status-pending'}>{b.status}</span></td><td>{b.status === 'Pendente' ? <button className="small-button" onClick={() => setBills(prev => prev.map(x => x.id === b.id ? {...x, status:'Pago'} : x))}>Marcar pago</button> : '—'}</td></tr>)}</tbody></table></div></section>}
      {tab === 'Acordos e anotações' && <section className="panel narrow"><div className="panel-head"><div><h3>Histórico de acordos externos</h3><p>Registre negociações com fornecedores, bancos e outros credores.</p></div></div><Field label="Anotações do acordo"><textarea rows={9} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Credor, valor negociado, quantidade de parcelas, datas, contatos, promessas de pagamento e observações..." /></Field><p className="muted-note">Nesta versão inicial, as anotações ficam apenas nesta sessão do navegador. O salvamento permanente será conectado ao banco de dados.</p><button className="primary-button" onClick={() => setNotice('Anotação registrada apenas nesta demonstração. A persistência será ativada com o banco de dados.')}>Registrar anotação</button></section>}
      <footer>DETMOTOS · VALE DO AÇO <span>Versão inicial de demonstração — dados de exemplo</span></footer>
    </section>
  </main>;
}

function Metric({ label, value, hint, icon }: { label: string; value: string; hint: string; icon: string }) { return <div className="metric-card"><div className="metric-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small>{hint}</small></div>; }
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="field"><span>{label}</span>{children}</label>; }
