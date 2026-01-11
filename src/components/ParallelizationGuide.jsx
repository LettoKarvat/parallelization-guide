import React, { useState } from 'react';
import { ChevronRight, Cpu, Network, Zap, AlertCircle, Code, Layers } from 'lucide-react';

const ParallelizationGuide = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedSection, setExpandedSection] = useState(null);

  const tabs = [
    { id: 'overview', name: 'Visão Geral', icon: Layers },
    { id: 'cpu', name: 'kernel_cpu.c', icon: Cpu },
    { id: 'mpi', name: 'kernel_mpi.c', icon: Network },
    { id: 'implementation', name: 'Como Implementar', icon: Code },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <h1 className="text-3xl font-bold mb-2">Guia Visual: Paralelização do Código φ⁴ 2D</h1>
          <p className="text-blue-100">Entenda passo a passo o que fazer no seu projeto</p>
        </div>

        <div className="flex border-b bg-gray-50 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                {tab.name}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'cpu' && <CPUTab />}
          {activeTab === 'mpi' && <MPITab />}
          {activeTab === 'implementation' && <ImplementationTab expandedSection={expandedSection} setExpandedSection={setExpandedSection} />}
        </div>
      </div>
    </div>
  );
};

const OverviewTab = () => (
  <div className="space-y-6">
    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
      <h3 className="font-bold text-blue-900 mb-2">🎯 Objetivo do Projeto</h3>
      <p className="text-blue-800">
        Transformar um código serial (que roda em 1 processador) em um código paralelo 
        (que roda em múltiplos processadores) usando MPI + OpenMP
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white border-2 border-gray-300 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-100 p-3 rounded-lg">
            <Cpu className="text-green-600" size={32} />
          </div>
          <div>
            <h3 className="font-bold text-lg">kernel_cpu.c</h3>
            <span className="text-sm text-green-600 font-medium">✅ JÁ PRONTO</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="bg-gray-50 p-3 rounded">
            <div className="font-medium text-sm text-gray-700 mb-2">Características:</div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Roda em 1 único processador</li>
              <li>• Processa grade COMPLETA (Gx × Gy)</li>
              <li>• Sem comunicação entre processos</li>
              <li>• Serve como REFERÊNCIA</li>
            </ul>
          </div>
          
          <div className="border-2 border-green-200 rounded p-3 bg-green-50">
            <div className="text-sm font-medium text-green-800 mb-2">Seu Papel:</div>
            <p className="text-sm text-green-700">
              📖 Estudar e entender a lógica<br/>
              ✓ Usar para comparar resultados
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-orange-300 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-100 p-3 rounded-lg">
            <Network className="text-orange-600" size={32} />
          </div>
          <div>
            <h3 className="font-bold text-lg">kernel_mpi.c</h3>
            <span className="text-sm text-orange-600 font-medium">⚠️ VOCÊ IMPLEMENTA</span>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="bg-gray-50 p-3 rounded">
            <div className="font-medium text-sm text-gray-700 mb-2">Características:</div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Roda em N processadores (MPI)</li>
              <li>• Cada processo tem pedaço da grade (Lx × Ly)</li>
              <li>• Precisa comunicar bordas</li>
              <li>• Usa OpenMP dentro de cada processo</li>
            </ul>
          </div>
          
          <div className="border-2 border-orange-200 rounded p-3 bg-orange-50">
            <div className="text-sm font-medium text-orange-800 mb-2">Seu Papel:</div>
            <p className="text-sm text-orange-700">
              💻 Implementar funções vazias<br/>
              🔄 Adicionar comunicação MPI<br/>
              ⚡ Adicionar OpenMP
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
      <h3 className="font-bold text-lg mb-4 text-purple-900">🔍 Diferença Visual</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="text-center mb-3">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              CPU: 1 Processador
            </span>
          </div>
          <div className="bg-white p-4 rounded border-2 border-green-300">
            <div className="grid grid-cols-8 gap-1">
              {Array.from({length: 64}).map((_, i) => (
                <div key={i} className="aspect-square bg-green-400 rounded-sm"></div>
              ))}
            </div>
            <p className="text-center text-xs mt-2 text-gray-600">Grade completa em 1 processo</p>
          </div>
        </div>
        
        <div>
          <div className="text-center mb-3">
            <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
              MPI: 4 Processadores
            </span>
          </div>
          <div className="bg-white p-4 rounded border-2 border-orange-300">
            <div className="grid grid-cols-2 gap-2">
              <div className="grid grid-cols-4 gap-1">
                {Array.from({length: 16}).map((_, i) => (
                  <div key={i} className="aspect-square bg-blue-400 rounded-sm"></div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {Array.from({length: 16}).map((_, i) => (
                  <div key={i} className="aspect-square bg-red-400 rounded-sm"></div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {Array.from({length: 16}).map((_, i) => (
                  <div key={i} className="aspect-square bg-yellow-400 rounded-sm"></div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {Array.from({length: 16}).map((_, i) => (
                  <div key={i} className="aspect-square bg-purple-400 rounded-sm"></div>
                ))}
              </div>
            </div>
            <p className="text-center text-xs mt-2 text-gray-600">Grade dividida em 4 processos</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CPUTab = () => (
  <div className="space-y-6">
    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
      <h3 className="font-bold text-green-900 mb-2">✅ Este código JÁ ESTÁ COMPLETO</h3>
      <p className="text-green-800">Você NÃO precisa modificá-lo. Use-o para entender a lógica!</p>
    </div>

    <div className="space-y-4">
      <h3 className="text-xl font-bold text-gray-800">Funções Principais Implementadas:</h3>

      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
          <h4 className="font-bold text-lg">1️⃣ kernel_clupdate()</h4>
          <p className="text-sm text-blue-100">Atualização clássica do campo</p>
        </div>
        <div className="p-4 space-y-3">
          <div className="bg-blue-50 p-3 rounded">
            <div className="font-medium text-sm mb-2">O que faz:</div>
            <p className="text-sm text-gray-700">
              Atualiza cada ponto da grade usando a equação de movimento
            </p>
          </div>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
            <div className="font-medium text-sm text-yellow-900 mb-1">🔑 Ponto Chave:</div>
            <p className="text-sm text-yellow-800">
              Usa condições periódicas de contorno: quando x=0, vizinho esquerdo é x=Lx-1
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
          <h4 className="font-bold text-lg">2️⃣ kernel_energy()</h4>
          <p className="text-sm text-purple-100">Cálculo da energia total do sistema</p>
        </div>
        <div className="p-4 space-y-3">
          <div className="bg-purple-50 p-3 rounded">
            <div className="font-medium text-sm mb-2">O que faz:</div>
            <p className="text-sm text-gray-700">
              Soma a energia de todos os pontos da grade e retorna energia média
            </p>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-3">
            <div className="font-medium text-sm text-green-900 mb-1">✓ Importante:</div>
            <p className="text-sm text-green-800">
              A energia deve ser CONSERVADA quando cooling=0. Use isso para validar!
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-indigo-50 border-2 border-indigo-300 rounded-lg p-4">
      <h4 className="font-bold text-indigo-900 mb-2">📚 Como Estudar Este Código:</h4>
      <ol className="space-y-2 text-sm text-indigo-800">
        <li>1. Leia kernel_clupdate() linha por linha</li>
        <li>2. Desenhe no papel como os vizinhos são acessados</li>
        <li>3. Entenda as condições periódicas de contorno</li>
        <li>4. Compare com a equação 2.5 do paper</li>
      </ol>
    </div>
  </div>
);

const MPITab = () => (
  <div className="space-y-6">
    <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
      <h3 className="font-bold text-orange-900 mb-2">⚠️ Este código está INCOMPLETO</h3>
      <p className="text-orange-800">Aqui você precisa IMPLEMENTAR as funções vazias!</p>
    </div>

    <div className="space-y-4">
      <h3 className="text-xl font-bold text-gray-800">Funções que Você Precisa Implementar:</h3>

      <div className="bg-white border-2 border-red-300 rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-lg">1️⃣ kernel_sendrecv_boundaries()</h4>
              <p className="text-sm text-red-100">Comunicação de bordas entre processos</p>
            </div>
            <AlertCircle size={32} />
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div className="bg-red-50 p-3 rounded">
            <div className="font-medium text-sm mb-2 text-red-900">❌ Estado Atual: VAZIA</div>
            <p className="text-sm text-red-700">Você precisa implementar esta função!</p>
          </div>

          <div className="bg-blue-50 p-4 rounded border border-blue-200">
            <div className="font-medium mb-3 text-blue-900">🎯 O que esta função deve fazer:</div>
            
            <div className="space-y-4">
              <div>
                <div className="font-medium text-sm text-gray-700 mb-2">Passo 1: Copiar bordas para send_buf</div>
                <p className="text-xs text-gray-600">Copiar primeira linha, última linha, primeira coluna, última coluna</p>
              </div>

              <div>
                <div className="font-medium text-sm text-gray-700 mb-2">Passo 2: Trocar com vizinhos usando MPI</div>
                <p className="text-xs text-gray-600">Usar MPI_Sendrecv para trocar dados com processos vizinhos</p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3">
                <div className="font-medium text-sm text-yellow-900">💡 Dica:</div>
                <p className="text-sm text-yellow-800">
                  Você precisa fazer 4 trocas: cima, baixo, esquerda, direita
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-red-300 rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-lg">2️⃣ kernel_clupdate() - Versão MPI</h4>
              <p className="text-sm text-orange-100">Atualização com comunicação</p>
            </div>
            <AlertCircle size={32} />
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div className="bg-green-50 p-4 rounded border border-green-200">
            <div className="font-medium mb-3 text-green-900">✅ Estrutura da Implementação:</div>
            
            <div className="space-y-3">
              <div className="bg-white p-3 rounded border">
                <div className="font-medium text-sm mb-2">Etapa 1: Comunicar bordas</div>
                <p className="text-xs text-gray-600">Chamar kernel_sendrecv_boundaries()</p>
              </div>

              <div className="bg-white p-3 rounded border">
                <div className="font-medium text-sm mb-2">Etapa 2: Atualizar INTERIOR (com OpenMP)</div>
                <p className="text-xs text-gray-600">Paralelizar loop Y com OpenMP</p>
              </div>

              <div className="bg-white p-3 rounded border">
                <div className="font-medium text-sm mb-2">Etapa 3: Atualizar BORDAS</div>
                <p className="text-xs text-gray-600">Usar recv_buf dos vizinhos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-2 border-red-300 rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-lg">3️⃣ kernel_energy() - Versão MPI</h4>
              <p className="text-sm text-purple-100">Cálculo de energia distribuído</p>
            </div>
            <AlertCircle size={32} />
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div className="bg-green-50 p-4 rounded border border-green-200">
            <div className="font-medium mb-3 text-green-900">✅ Implementação:</div>
            
            <div className="space-y-3">
              <p className="text-sm text-gray-700">Similar ao clupdate: comunicar bordas, calcular energia do interior e bordas, fazer redução global com kernel_globsum()</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
      <h4 className="font-bold text-red-900 mb-3">📝 Checklist de Implementação:</h4>
      <div className="space-y-2">
        <div className="text-sm">☐ Implementar kernel_sendrecv_boundaries()</div>
        <div className="text-sm">☐ Adaptar kernel_clupdate() para MPI</div>
        <div className="text-sm">☐ Adicionar OpenMP em loops internos</div>
        <div className="text-sm">☐ Adaptar kernel_energy() para MPI</div>
        <div className="text-sm">☐ Testar e comparar com versão CPU</div>
      </div>
    </div>
  </div>
);

const ImplementationTab = ({ expandedSection, setExpandedSection }) => {
  const sections = [
    { id: 'step1', title: 'Passo 1: Entender a Topologia MPI', icon: '🗺️', color: 'blue' },
    { id: 'step2', title: 'Passo 2: Implementar Comunicação de Bordas', icon: '📡', color: 'green' },
    { id: 'step3', title: 'Passo 3: Adaptar kernel_clupdate()', icon: '🔄', color: 'orange' },
    { id: 'step4', title: 'Passo 4: Adicionar OpenMP', icon: '⚡', color: 'purple' },
    { id: 'step5', title: 'Passo 5: Testar e Validar', icon: '✅', color: 'teal' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-4 rounded">
        <h3 className="font-bold text-indigo-900 mb-2">🎯 Roadmap Completo de Implementação</h3>
        <p className="text-indigo-800">Siga estes passos na ordem para implementar com sucesso!</p>
      </div>

      <div className="space-y-4">
        {sections.map((section, idx) => (
          <ImplementationStep
            key={section.id}
            {...section}
            stepNumber={idx + 1}
            isExpanded={expandedSection === section.id}
            onToggle={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
          />
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-300">
        <h3 className="font-bold text-lg mb-4 text-green-900 flex items-center gap-2">
          <Zap className="text-green-600" />
          Dicas Finais para o Sucesso
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded border border-green-200">
            <div className="font-medium text-sm mb-2 text-green-800">✅ Faça:</div>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>• Teste com grades pequenas primeiro</li>
              <li>• Compare bulk.dat com versão CPU</li>
              <li>• Use printf para debugar</li>
              <li>• Verifique conservação de energia</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded border border-red-200">
            <div className="font-medium text-sm mb-2 text-red-800">❌ Evite:</div>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>• Grades muito grandes no início</li>
              <li>• Esquecer sincronização de bordas</li>
              <li>• Misturar índices locais e globais</li>
              <li>• Deadlocks em MPI</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const ImplementationStep = ({ id, title, icon, color, stepNumber, isExpanded, onToggle }) => {
  const colorClasses = {
    blue: { bg: 'bg-blue-500', border: 'border-blue-300' },
    green: { bg: 'bg-green-500', border: 'border-green-300' },
    orange: { bg: 'bg-orange-500', border: 'border-orange-300' },
    purple: { bg: 'bg-purple-500', border: 'border-purple-300' },
    teal: { bg: 'bg-teal-500', border: 'border-teal-300' }
  };

  const classes = colorClasses[color];

  return (
    <div className={`bg-white border-2 ${classes.border} rounded-lg overflow-hidden`}>
      <button
        onClick={onToggle}
        className={`w-full ${classes.bg} text-white p-4 flex items-center justify-between hover:opacity-90 transition-opacity`}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div className="text-left">
            <div className="text-sm opacity-90">Etapa {stepNumber}</div>
            <div className="font-bold">{title}</div>
          </div>
        </div>
        <ChevronRight className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} size={24} />
      </button>
      
      {isExpanded && (
        <div className="p-6">
          {id === 'step1' && <Step1Content />}
          {id === 'step2' && <Step2Content />}
          {id === 'step3' && <Step3Content />}
          {id === 'step4' && <Step4Content />}
          {id === 'step5' && <Step5Content />}
        </div>
      )}
    </div>
  );
};

const Step1Content = () => (
  <div className="space-y-4">
    <p className="text-gray-700">
      Antes de implementar, você precisa entender como os processos MPI estão organizados.
    </p>
    
    <div className="bg-blue-50 p-4 rounded border border-blue-200">
      <div className="font-medium mb-3">Conceitos Importantes:</div>
      <ul className="text-sm text-gray-700 space-y-2">
        <li>• <strong>Gx × Gy</strong>: Grade total (ex: 128×128)</li>
        <li>• <strong>Lx × Ly</strong>: Pedaço de cada processo (ex: 64×64)</li>
        <li>• Estudar arquivos: comm.h, comm.c, vanilla.h</li>
      </ul>
    </div>
  </div>
);

const Step2Content = () => (
  <div className="space-y-4">
    <p className="text-gray-700">
      Esta é a função MAIS IMPORTANTE. Ela troca bordas entre processos vizinhos.
    </p>
    
    <div className="bg-green-50 p-4 rounded border border-green-200">
      <div className="font-medium mb-3">Passos:</div>
      <ol className="text-sm text-gray-700 space-y-2">
        <li>1. Copiar bordas locais para send_buf</li>
        <li>2. Usar MPI_Sendrecv para trocar com vizinhos</li>
        <li>3. Receber dados dos vizinhos em recv_buf</li>
      </ol>
    </div>
  </div>
);

const Step3Content = () => (
  <div className="space-y-4">
    <p className="text-gray-700">
      Adaptar kernel_clupdate do CPU para funcionar com MPI.
    </p>
    
    <div className="bg-orange-50 p-4 rounded border border-orange-200">
      <div className="font-medium mb-3">Estratégia:</div>
      <ol className="text-sm text-gray-700 space-y-2">
        <li>1. Comunicar bordas primeiro</li>
        <li>2. Atualizar pontos INTERNOS</li>
        <li>3. Atualizar BORDAS usando recv_buf</li>
      </ol>
    </div>
  </div>
);

const Step4Content = () => (
  <div className="space-y-4">
    <p className="text-gray-700">
      OpenMP paraleliza loops DENTRO de cada processo MPI.
    </p>
    
    <div className="bg-purple-50 p-4 rounded border border-purple-200">
      <div className="font-medium mb-3">Onde Adicionar:</div>
      <ul className="text-sm text-gray-700 space-y-2">
        <li>• Loop do interior em kernel_clupdate()</li>
        <li>• Loop em kernel_energy() com reduction</li>
        <li>• Loop em kernel_zeromode() com reduction</li>
      </ul>
    </div>
  </div>
);

const Step5Content = () => (
  <div className="space-y-4">
    <p className="text-gray-700">
      A validação é CRÍTICA. Prove que sua implementação está correta!
    </p>
    
    <div className="bg-teal-50 p-4 rounded border border-teal-200">
      <div className="font-medium mb-3">Checklist de Validação:</div>
      <ul className="text-sm text-gray-700 space-y-2">
        <li>✓ Comparar bulk.dat (CPU vs MPI devem ser idênticos)</li>
        <li>✓ Verificar conservação de energia</li>
        <li>✓ Testar com diferentes configurações</li>
        <li>✓ Medir weak e strong scaling</li>
      </ul>
    </div>
  </div>
);

export default ParallelizationGuide;
