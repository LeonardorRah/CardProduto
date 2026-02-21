import React from 'react';
import styled from 'styled-components';
import CardProduto from './components/CardProduto';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  background-color: #f8f9fa;
  padding: 20px;
`;

const Titulo = styled.h1`
  color: #333;
  margin-bottom: 30px;
`;

const GridProdutos = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  max-width: 1200px;
  width: 100%;
`;

const produtos = [
  {
    id: 1,
    nome: 'Smartphone XYZ',
    preco: 1999.99
  },
  {
    id: 2,
    nome: 'Notebook Pro',
    preco: 4599.99
  },
  {
    id: 3,
    nome: 'Fone Bluetooth',
    preco: 299.99
  },
  {
    id: 4,
    nome: 'Mouse Gamer',
    preco: 159.99
  }
];

function App() {
  return (
    <Container>
      <Titulo>Produtos Disponíveis</Titulo>
      <GridProdutos>
        {produtos.map(produto => (
          <CardProduto key={produto.id} produto={produto} />
        ))}
      </GridProdutos>
    </Container>
  );
}

export default App;