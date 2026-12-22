import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:3003/products';

function BeanIcon() {
  return <svg viewBox="0 0 36 36" aria-hidden="true"><ellipse cx="18" cy="18" rx="11" ry="15" transform="rotate(38 18 18)" fill="currentColor"/><path d="M25 5C23 14 13 19 11 31" stroke="#f7f1e7" strokeWidth="2" fill="none"/></svg>;
}

function Header() {
  return <header className="header"><div className="headerInner">
    <Link className="brand" to="/"><span className="brandIcon"><BeanIcon /></span><span>Slow Bean<small>КОФЕЙНАЯ КОЛЛЕКЦИЯ</small></span></Link>
    <nav><Link className="navActive" to="/">Каталог</Link><a href="/#about">О коллекции</a></nav>
    <span className="headerTag"><span /> Обжарено с заботой</span>
  </div></header>;
}

function ProductCard({ product }) {
  return <Link to={'/product/' + product.id} className="productCard">
    <div className="cardImage" style={{ backgroundColor: productColors[product.id] || '#d5b392' }}>
      <img src={product.image} alt={'Пачка кофе ' + product.title} />
      {!product.inStock && <span className="soldBadge">Нет в наличии</span>}
      <span className="cardArrow" aria-hidden="true">↗</span>
    </div>
    <div className="cardBody">
      <div className="cardMeta"><span>{product.category} обжарка</span><span className="rating" style={{ color: product.rating > 4.5 ? '#42634d' : '#a66c2e' }}>★ {product.rating.toFixed(1)}</span></div>
      <h3>{product.title}</h3><p>{product.notes}</p>
      <div className="cardPrice">{product.price} ₽ <small>/ 250 г</small></div>
    </div>
  </Link>;
}

const productColors = {1:'#e9c4a8',2:'#e6d1a5',3:'#cbd6c2',4:'#e1c3cd',5:'#c4cfdc',6:'#e6c6ae'};
const categories = ['Все', 'Светлая', 'Средняя', 'Тёмная'];

function Catalog() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState('Все');
  useEffect(() => {
    axios.get(API).then(res => setItems(res.data))
      .catch(() => setError(true)).finally(() => setLoading(false));
  }, []);
  const filtered = category === 'Все' ? items : items.filter(item => item.category === category);
  return <>
    <section className="hero">
      <div className="heroCopy"><div className="eyebrow"><i /> КОЛЛЕКЦИЯ № 01</div>
        <h1>Кофе с<br/><em>характером</em></h1>
        <p>Зёрна из разных уголков мира. Найдите свой вкус среди наших авторских обжарок.</p>
        <a className="heroButton" href="#catalog">Смотреть каталог <span>↘</span></a>
      </div>
      <div className="heroArt" aria-hidden="true"><div className="artRings"/><div className="artLabel">SINGLE ORIGIN · 250 G</div><img src="/coffee/hero.svg" alt="" /></div>
    </section>
    <section id="catalog" className="catalog">
      <div className="sectionEyebrow"><i/> НАША КОЛЛЕКЦИЯ</div>
      <div className="sectionHeading"><h2>Каталог кофе</h2><span>{filtered.length} позиций</span></div>
      <div className="filters" aria-label="Фильтр по обжарке">
        {categories.map(cat => <button key={cat} className={category === cat ? 'selected' : ''} onClick={() => setCategory(cat)}>{cat}</button>)}
      </div>
      {loading ? <p className="status">Загрузка...</p> : error ? <p className="status">Не удалось загрузить каталог. Проверьте, запущен ли сервер на порту 3001.</p> :
        <div className="grid">{filtered.map(product => <ProductCard key={product.id} product={product}/>)}</div>}
    </section>
    <section id="about" className="about"><BeanIcon/><div><h2>О коллекции</h2><p>Slow Bean — коллекция кофе с выразительными вкусовыми нотами. В каждой пачке 250 г зерна.</p></div></section>
  </>;
}

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    setLoading(true); setError(false); setProduct(null);
    axios.get(API + '/' + id).then(res => { if (active) setProduct(res.data); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  return <section className="detail">
    <Link className="back" to="/">← Назад в каталог</Link>
    {loading ? <p className="status">Загрузка...</p> : error || !product ? <p className="status">Товар не найден или сервер недоступен.</p> :
      <div className="detailGrid">
        <div className="detailImage" style={{backgroundColor: productColors[product.id]}}><img src={product.image} alt={product.title}/></div>
        <div className="detailCopy"><div className="sectionEyebrow"><i/> {product.category.toUpperCase()} ОБЖАРКА</div>
          <h1>{product.title}</h1><div className="detailRating">★ {product.rating.toFixed(1)}</div>
          <p>{product.description}</p><p className="notes">Во вкусе · {product.notes}</p>
          <div className="detailPrice">{product.price} ₽ <small>/ 250 г</small></div>
          <span style={{color: product.inStock ? '#42634d' : '#a03e32'}}>{product.inStock ? '● В наличии' : '● Нет в наличии'}</span>
        </div>
      </div>}
  </section>;
}

function NotFound() {
  return <section className="notFound"><h1>404</h1><p>Страница не найдена</p><Link className="heroButton" to="/">На главную</Link></section>;
}

export default function App() {
  return <BrowserRouter><Header/><main className="container"><Routes>
    <Route path="/" element={<Catalog/>}/>
    <Route path="/product/:id" element={<ProductPage/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><footer>Slow Bean <span>© 2026 · Кофейная коллекция</span></footer></BrowserRouter>;
}
