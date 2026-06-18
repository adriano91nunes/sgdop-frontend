import React, { useState } from 'react';

export default function App() {
  // Estados da Aplicação (Tudo gerenciado no Cliente - Características de CSR)
  const [pedido, setPedido] = useState({
    cargo: 'OPERACIONAL',
    destino: '',
    temPernoite: true,
  });
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState(null);
  const [historicoMemoria, setHistoricoMemoria] = useState([]);

  // Manipulador dos inputs do formulário
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPedido({
      ...pedido,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Simulação de submissão para a API (Processamento em tempo real sem Refresh)
  const enviarPedido = (e) => {
    e.preventDefault();
    setErro(null);
    setResultado(null);

    // Validação de borda rápida do SPA
    if (!pedido.destino.trim()) {
      setErro('O destino é obrigatório.');
      return;
    }

    try {
      // Mimetizando a inteligência exata do seu backend NestJS no cliente:
      const tabelaCargos = { OPERACIONAL: 200, TECNICO: 350, GESTAO: 600 };
      
      if (!tabelaCargos[pedido.cargo.toUpperCase()]) {
        throw new Error(`BadRequestException: Cargo "${pedido.cargo}" não é aceito pelo sistema.`);
      }

      let valorBase = tabelaCargos[pedido.cargo.toUpperCase()];
      let adicional = ['PORTO ALEGRE', 'BRASILIA'].includes(pedido.destino.toUpperCase()) ? 1.3 : 1.0;
      let fPernoite = pedido.temPernoite ? 1.0 : 0.5;
      
      const valorTotal = valorBase * adicional * fPernoite;

      const novaDiariaJson = {
        id: historicoMemoria.length + 1,
        cargo: pedido.cargo,
        destino: pedido.destino,
        temPernoite: pedido.temPernoite,
        valorTotal: valorTotal
      };

      // Atualiza o estado do cliente de forma dinâmica
      setResultado(novaDiariaJson);
      setHistoricoMemoria([novaDiariaJson, ...historicoMemoria]);
    } catch (err) {
      setErro(err.message);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', padding: '40px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Header da SPA */}
        <header style={{ borderBottom: '2px solid #10b981', paddingBottom: '20px', marginBottom: '40px' }}>
          <h1 style={{ color: '#fff', margin: 0 }}>SGDOP <span style={{color: '#10b981', fontSize: '24px'}}> - Painel CSR/SPA</span></h1>
          <p style={{ color: '#94a3b8', margin: '5px 0 0 0' }}>Interface reativa simulando integração com API NestJS</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
          
          {/* Formulário */}
          <section style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <h2 style={{ color: '#10b981', marginTop: 0, fontSize: '22px' }}>Nova Solicitação de Diária</h2>
            
            <form onSubmit={enviarPedido} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Cargo do Servidor:</label>
                <select name="cargo" value={pedido.cargo} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '6px', backgroundColor: '#0f172a', color: '#fff', border: '1px solid #475569' }}>
                  <option value="OPERACIONAL">Operacional (R$ 200,00)</option>
                  <option value="TECNICO">Técnico (R$ 350,00)</option>
                  <option value="GESTAO">Gestão (R$ 600,00)</option>
                  <option value="INVALIDO">Cargo Inválido (Simular Erro de Validação)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Cidade de Destino:</label>
                <input type="text" name="destino" value={pedido.destino} onChange={handleInputChange} placeholder="Ex: Porto Alegre, Brasília, Pelotas..." style={{ width: '100%', padding: '10px', borderRadius: '6px', backgroundColor: '#0f172a', color: '#fff', border: '1px solid #475569' }} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" name="temPernoite" id="temPernoite" checked={pedido.temPernoite} onChange={handleInputChange} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                <label htmlFor="temPernoite" style={{ cursor: 'pointer', fontWeight: 'bold' }}>Haverá pernoite? (Caso negativo, aplica redutor de 50%)</label>
              </div>

              <button type="submit" style={{ backgroundColor: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>
                Processar e Registrar Diária
              </button>
            </form>
          </section>

          {/* Resposta JSON Sucesso */}
          {resultado && (
            <section style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid #10b981' }}>
              <h3 style={{ color: '#10b981', margin: '0 0 10px 0' }}>Retorno JSON da API (Simulado):</h3>
              <pre style={{ margin: 0, background: '#0f172a', padding: '15px', borderRadius: '6px', overflowX: 'auto', color: '#34d399', fontFamily: 'monospace' }}>
                {JSON.stringify(resultado, null, 2)}
              </pre>
            </section>
          )}

          {/* Resposta de Erro Tratado */}
          {erro && (
            <section style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid #ef4444' }}>
              <h3 style={{ color: '#ef4444', margin: '0 0 10px 0' }}>Erro Capturado (HttpException):</h3>
              <p style={{ margin: 0, color: '#fca5a5', fontFamily: 'monospace' }}>{erro}</p>
            </section>
          )}

          {/* Grid de Listagem Dinâmica */}
          <section style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 style={{ color: '#fff', marginTop: 0, fontSize: '20px' }}>Listagem em Memória Ativa (Sem Carregamento de Página)</h2>
            {historicoMemoria.length === 0 ? (
              <p style={{ color: '#64748b', margin: 0 }}>Nenhum registro renderizado.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {historicoMemoria.map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', backgroundColor: '#0f172a', borderRadius: '6px', borderLeft: '4px solid #10b981' }}>
                    <div>
                      <strong style={{ color: '#fff' }}>{item.cargo}</strong> <span>➡️ {item.destino}</span>
                      <small style={{ display: 'block', color: '#64748b' }}>Pernoite: {item.temPernoite ? 'Sim' : 'Não'}</small>
                    </div>
                    <span style={{ fontWeight: 'bold', color: '#10b981', fontSize: '18px' }}>
                      R$ {item.valorTotal.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>
      </div>
    </div>
  );
}