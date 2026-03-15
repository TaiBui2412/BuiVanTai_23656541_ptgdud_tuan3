import React, { useState, useMemo } from 'react';

// Mock 100 sản phẩm
const products = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 100) + 1,
}));

function ProductFilter() {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Log thời gian render
  console.time('ProductFilter render');

  // useMemo cho danh sách sau filter
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchName = p.name.toLowerCase().includes(search.toLowerCase());
      const matchMin = minPrice === '' || p.price >= Number(minPrice);
      const matchMax = maxPrice === '' || p.price <= Number(maxPrice);
      return matchName && matchMin && matchMax;
    });
  }, [search, minPrice, maxPrice]);

  // useMemo cho tổng tiền
  const total = useMemo(() => {
    return filteredProducts.reduce((sum, p) => sum + p.price, 0);
  }, [filteredProducts]);

  console.timeEnd('ProductFilter render');

  return (
    <div>
      <h2>Product Filter</h2>
      <input
        placeholder="Search name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <input
        placeholder="Min price"
        type="number"
        value={minPrice}
        onChange={e => setMinPrice(e.target.value)}
      />
      <input
        placeholder="Max price"
        type="number"
        value={maxPrice}
        onChange={e => setMaxPrice(e.target.value)}
      />
      <div>
        <strong>Tổng tiền:</strong> {total}
      </div>
      <ul>
        {filteredProducts.map(p => (
          <li key={p.id}>
            {p.name} - {p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductFilter;