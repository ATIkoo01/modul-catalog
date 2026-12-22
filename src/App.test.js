import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios');

test('показывает каталог после загрузки', async () => {
  axios.get.mockResolvedValue({ data: [{ id: '1', title: 'Эфиопия Гуджи', category: 'Светлая', price: 890, rating: 4.9, inStock: true, image: '/coffee/1.svg', notes: 'Персик' }] });
  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Эфиопия Гуджи' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Эфиопия Гуджи/ })).toHaveAttribute('href', '/product/1');
});
