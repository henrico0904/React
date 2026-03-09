function Bebidas() {
  const bebidas = [
    { id: 1, nome: "Coca-cola", preco: 5.0 },
    { id: 2, nome: "Pepsi", preco: 4.5 },
  ];

  return (
    <>
      <ul> 
        {bebidas.map((bebida) => (
          <li key={bebida.id}>
            {bebida.nome} - R$ {bebida.preco.toFixed(2)}
          </li>
        ))}
      </ul>
    </> 
  );
}

export default Bebidas;
