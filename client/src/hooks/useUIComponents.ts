import { useState, useEffect } from 'react';
import { uiComponentsService, type UIComponent } from '@/services/firebase';

export const useUIComponents = (page: string, includeInactive = false) => {
  const [components, setComponents] = useState<UIComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const unsubscribe = uiComponentsService.subscribeToComponents(
      page, 
      (data) => {
        try {
          const filteredComponents = includeInactive 
            ? data 
            : data.filter(c => c.isActive);
          
          setComponents(filteredComponents);
          setLoading(false);
        } catch (err) {
          console.error('Erro ao processar componentes:', err);
          setError('Erro ao carregar componentes');
          setLoading(false);
        }
      }
    );
    
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [page, includeInactive]);

  return { components, loading, error };
};

export const useUIComponentsEditor = (page: string) => {
  const { components, loading, error } = useUIComponents(page, true);

  const updateComponent = async (id: string, updates: Partial<UIComponent>) => {
    try {
      await uiComponentsService.updateComponent(id, updates);
    } catch (err) {
      console.error('Erro ao atualizar componente:', err);
      throw err;
    }
  };

  const createComponent = async (componentData: Omit<UIComponent, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await uiComponentsService.createComponent(componentData);
    } catch (err) {
      console.error('Erro ao criar componente:', err);
      throw err;
    }
  };

  const deleteComponent = async (id: string) => {
    try {
      await uiComponentsService.deleteComponent(id);
    } catch (err) {
      console.error('Erro ao deletar componente:', err);
      throw err;
    }
  };

  const reorderComponents = async (newComponents: UIComponent[]) => {
    try {
      await uiComponentsService.updateComponentPositions(newComponents);
    } catch (err) {
      console.error('Erro ao reordenar componentes:', err);
      throw err;
    }
  };

  return {
    components,
    loading,
    error,
    updateComponent,
    createComponent,
    deleteComponent,
    reorderComponents
  };
};