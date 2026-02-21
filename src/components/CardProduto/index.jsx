import React, { useState } from 'react';
import styled from 'styled-components';

// Estilização com Styled Components
const CardContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  max-width: 250px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const ProdutoNome = styled.h3`
  color: #333;
  margin: 0 0 10px 0;
  font-size: 1.2rem;
`;

const ProdutoPreco = styled.p`
  color: #2c3e50;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 0 15px 0;
`;

const BotaoAdicionar = styled.button`
  background-color: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.adicionado ? '#146c43' : '#5a6268'};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

const CardProduto = ({ produto }) => {
  const [adicionado, setAdicionado] = useState(false);

  const handleAdicionar = () => {
    setAdicionado(!adicionado);
  };

  return (
    <CardContainer>
      <ProdutoNome>{produto.nome}</ProdutoNome>
      <ProdutoPreco>
        {new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        }).format(produto.preco)}
      </ProdutoPreco>
      <BotaoAdicionar 
        adicionado={adicionado}
        onClick={handleAdicionar}
      >
        {adicionado ? '✓ Adicionado' : 'Adicionar ao carrinho'}
      </BotaoAdicionar>
    </CardContainer>
  );
};

export default CardProduto;