
import React, { useState } from 'react';

import CadastroScreen from './screens/CadastroScreen';
import CameraScreen from './screens/CameraScreen';
import PerfilScreen from './screens/PerfilScreen';

export default function App() {
  const [tela, setTela] = useState('cadastro');

  const [usuario, setUsuario] = useState({
    nome: '',
    email: '',
    telefone: '',
    foto: null
  });

  function atualizarUsuario(dados) {
    setUsuario({ ...usuario, ...dados });
  }

  if (tela === 'cadastro') {
    return (
      <CadastroScreen
        usuario={usuario}
        onAtualizar={atualizarUsuario}
        onAbrirCamera={() => setTela('camera')}
        onCadastrar={() => setTela('perfil')}
      />
    );
  }

  if (tela === 'camera') {
    return (
      <CameraScreen
        onFotoTirada={(foto) => {
          atualizarUsuario({ foto });
          setTela('cadastro');
        }}
      />
    );
  }

  return (
    <PerfilScreen
      usuario={usuario}
      aoVoltar={() => setTela('cadastro')}
    />
  );
}
