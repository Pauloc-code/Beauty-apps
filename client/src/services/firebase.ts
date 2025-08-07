// Versão simplificada para demonstração local - migração para Firebase em produção
import { useState, useEffect } from 'react';

export interface UIComponent {
  id?: string;
  page: string;
  type: string;
  content: {
    texto?: string;
    imagemUrl?: string;
    link?: string;
    titulo?: string;
    subtitulo?: string;
    descricao?: string;
    preco?: string;
    telefone?: string;
    email?: string;
    endereco?: string;
    imagens?: string[];
    [key: string]: any;
  };
  position: {
    ordem: number;
    x?: number;
    y?: number;
  };
  styles: {
    corDeFundo?: string;
    corDoTexto?: string;
    tamanho?: string;
    padding?: string;
    margin?: string;
    borderRadius?: string;
    backgroundColor?: string;
    color?: string;
    [key: string]: any;
  };
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Dados de exemplo para demonstração
const sampleComponents: UIComponent[] = [
  {
    id: '1',
    page: 'home',
    type: 'HeaderPrincipal',
    content: {
      titulo: 'Bem-vinda ao Beauty Studio',
      subtitulo: 'Onde sua beleza se transforma em arte'
    },
    position: { ordem: 0 },
    styles: {
      backgroundColor: '#fdf2f8',
      color: '#831843',
      padding: '24px'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    page: 'home',
    type: 'CardDeServico',
    content: {
      titulo: 'Manicure Francesa',
      descricao: 'Unha francesa clássica com acabamento profissional',
      preco: '45.00',
      imagemUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300'
    },
    position: { ordem: 1 },
    styles: {
      margin: '16px 0',
      borderRadius: '12px'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    page: 'home',
    type: 'BotaoDeAcao',
    content: {
      texto: 'Agendar Horário',
      link: '/agendamento'
    },
    position: { ordem: 2 },
    styles: {
      backgroundColor: '#ec4899',
      color: '#ffffff',
      padding: '16px'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '4',
    page: 'servicos',
    type: 'HeaderPrincipal',
    content: {
      titulo: 'Nossos Serviços',
      subtitulo: 'Descubra todos os nossos tratamentos de beleza'
    },
    position: { ordem: 0 },
    styles: {
      backgroundColor: '#fef3c7',
      color: '#92400e',
      padding: '24px'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '5',
    page: 'portfolio',
    type: 'GaleriaDeFotos',
    content: {
      titulo: 'Nossos Trabalhos',
      imagens: [
        'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300',
        'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=300',
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300'
      ]
    },
    position: { ordem: 0 },
    styles: {
      padding: '24px'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '6',
    page: 'contato',
    type: 'ListaDeContato',
    content: {
      telefone: '(11) 99999-9999',
      email: 'contato@beautystudio.com',
      endereco: 'Rua das Flores, 123 - Centro, São Paulo - SP'
    },
    position: { ordem: 0 },
    styles: {
      backgroundColor: '#f3f4f6',
      borderRadius: '12px',
      padding: '24px'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Storage local temporário (será substituído pelo Firebase)
let localComponents = [...sampleComponents];
let componentListeners: Array<(components: UIComponent[]) => void> = [];

export const uiComponentsService = {
  // Buscar componentes ativos de uma página
  getActiveComponents: async (page: string): Promise<UIComponent[]> => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simula latência
    return localComponents.filter(c => c.page === page && c.isActive);
  },

  // Buscar TODOS os componentes (para modo editor)
  getAllComponents: async (page: string): Promise<UIComponent[]> => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simula latência
    return localComponents.filter(c => c.page === page);
  },

  // Criar novo componente
  createComponent: async (componentData: Omit<UIComponent, 'id' | 'createdAt' | 'updatedAt'>) => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simula latência
    const newComponent: UIComponent = {
      ...componentData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    localComponents.push(newComponent);
    
    // Notifica listeners
    componentListeners.forEach(listener => {
      const pageComponents = localComponents.filter(c => c.page === componentData.page);
      listener(pageComponents);
    });
    
    return { id: newComponent.id };
  },

  // Atualizar componente
  updateComponent: async (id: string, updates: Partial<UIComponent>) => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simula latência
    const index = localComponents.findIndex(c => c.id === id);
    if (index !== -1) {
      localComponents[index] = {
        ...localComponents[index],
        ...updates,
        updatedAt: new Date()
      };
      
      // Notifica listeners
      const page = localComponents[index].page;
      componentListeners.forEach(listener => {
        const pageComponents = localComponents.filter(c => c.page === page);
        listener(pageComponents);
      });
    }
  },

  // Deletar componente
  deleteComponent: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simula latência
    const componentToDelete = localComponents.find(c => c.id === id);
    localComponents = localComponents.filter(c => c.id !== id);
    
    if (componentToDelete) {
      // Notifica listeners
      componentListeners.forEach(listener => {
        const pageComponents = localComponents.filter(c => c.page === componentToDelete.page);
        listener(pageComponents);
      });
    }
  },

  // Escutar mudanças em tempo real
  subscribeToComponents: (page: string, callback: (components: UIComponent[]) => void) => {
    // Chama imediatamente com dados atuais
    const pageComponents = localComponents.filter(c => c.page === page);
    callback(pageComponents);
    
    // Adiciona listener
    const listener = (components: UIComponent[]) => {
      const filteredComponents = components.filter(c => c.page === page);
      callback(filteredComponents);
    };
    componentListeners.push(listener);
    
    // Retorna função de cleanup
    return () => {
      componentListeners = componentListeners.filter(l => l !== listener);
    };
  },

  // Atualizar posições em lote (para drag and drop)
  updateComponentPositions: async (components: UIComponent[]) => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simula latência
    for (let i = 0; i < components.length; i++) {
      const component = components[i];
      if (component.id) {
        await uiComponentsService.updateComponent(component.id, {
          position: { ...component.position, ordem: i }
        });
      }
    }
  }
};

// Função para inicializar com dados de exemplo
export const initializeSampleData = () => {
  console.log('🔥 Firebase Firestore simulado inicializado com dados de exemplo');
  console.log(`📱 ${sampleComponents.length} componentes de exemplo carregados`);
};