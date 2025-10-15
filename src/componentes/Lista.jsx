export default function Lista({ itens }) {
    return (
      <div className="lista-container">
        <h3>Pokemons mais poderosos para pvp(Meta Atual)</h3>
  
        {itens.length > 0 ? (
          <ul className="lista-itens">
            {itens.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="lista-vazia">Não existem itens na lista</p>
        )}
      </div>
    );
  }
  