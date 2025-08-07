import React, { useState, useEffect } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { ComponentRenderer, availableComponentTypes } from '@/components/ComponentRenderer';
import { useUIComponentsEditor } from '@/hooks/useUIComponents';
import { type UIComponent } from '@/services/firebase';
import { Plus, GripVertical, Edit2, Eye, EyeOff, Trash2, Save } from 'lucide-react';

interface SortableComponentProps {
  component: UIComponent;
  onEdit: (component: UIComponent) => void;
  onToggleActive: (id: string, isActive: boolean) => void;
  onDelete: (id: string) => void;
}

const SortableComponent: React.FC<SortableComponentProps> = ({ 
  component, 
  onEdit, 
  onToggleActive, 
  onDelete 
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: component.id! });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border rounded-lg p-3 mb-2 ${component.isActive ? 'bg-white' : 'bg-gray-100'}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div {...attributes} {...listeners} className="cursor-grab">
            <GripVertical className="w-4 h-4 text-gray-400" />
          </div>
          <Badge variant="outline">{component.type}</Badge>
          <span className="text-sm font-medium">
            {component.content.titulo || component.content.texto || 'Sem título'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Switch
            checked={component.isActive}
            onCheckedChange={(checked) => onToggleActive(component.id!, checked)}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit(component)}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete(component.id!)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="opacity-60 pointer-events-none">
        <ComponentRenderer
          type={component.type}
          content={component.content}
          styles={component.styles}
          position={component.position}
        />
      </div>
    </div>
  );
};

interface ComponentEditorProps {
  component: UIComponent | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (component: UIComponent) => void;
}

const ComponentEditor: React.FC<ComponentEditorProps> = ({ 
  component, 
  isOpen, 
  onClose, 
  onSave 
}) => {
  const [editedComponent, setEditedComponent] = useState<UIComponent | null>(component);

  useEffect(() => {
    setEditedComponent(component);
  }, [component]);

  if (!editedComponent) return null;

  const handleSave = () => {
    if (editedComponent) {
      onSave(editedComponent);
      onClose();
    }
  };

  const updateContent = (key: string, value: any) => {
    setEditedComponent(prev => prev ? {
      ...prev,
      content: { ...prev.content, [key]: value }
    } : null);
  };

  const updateStyle = (key: string, value: any) => {
    setEditedComponent(prev => prev ? {
      ...prev,
      styles: { ...prev.styles, [key]: value }
    } : null);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-[500px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Editar Componente</SheetTitle>
        </SheetHeader>
        
        <div className="space-y-6 mt-6">
          <Tabs defaultValue="content" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="content">Conteúdo</TabsTrigger>
              <TabsTrigger value="style">Estilo</TabsTrigger>
            </TabsList>
            
            <TabsContent value="content" className="space-y-4">
              {editedComponent.type === 'HeaderPrincipal' && (
                <>
                  <div>
                    <Label htmlFor="titulo">Título</Label>
                    <Input
                      id="titulo"
                      value={editedComponent.content.titulo || ''}
                      onChange={(e) => updateContent('titulo', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="subtitulo">Subtítulo</Label>
                    <Input
                      id="subtitulo"
                      value={editedComponent.content.subtitulo || ''}
                      onChange={(e) => updateContent('subtitulo', e.target.value)}
                    />
                  </div>
                </>
              )}

              {editedComponent.type === 'CardDeServico' && (
                <>
                  <div>
                    <Label htmlFor="titulo">Título do Serviço</Label>
                    <Input
                      id="titulo"
                      value={editedComponent.content.titulo || ''}
                      onChange={(e) => updateContent('titulo', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea
                      id="descricao"
                      value={editedComponent.content.descricao || ''}
                      onChange={(e) => updateContent('descricao', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="preco">Preço</Label>
                    <Input
                      id="preco"
                      value={editedComponent.content.preco || ''}
                      onChange={(e) => updateContent('preco', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="imagemUrl">URL da Imagem</Label>
                    <Input
                      id="imagemUrl"
                      value={editedComponent.content.imagemUrl || ''}
                      onChange={(e) => updateContent('imagemUrl', e.target.value)}
                    />
                  </div>
                </>
              )}

              {editedComponent.type === 'BotaoDeAcao' && (
                <>
                  <div>
                    <Label htmlFor="texto">Texto do Botão</Label>
                    <Input
                      id="texto"
                      value={editedComponent.content.texto || ''}
                      onChange={(e) => updateContent('texto', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="link">Link (opcional)</Label>
                    <Input
                      id="link"
                      value={editedComponent.content.link || ''}
                      onChange={(e) => updateContent('link', e.target.value)}
                    />
                  </div>
                </>
              )}

              {editedComponent.type === 'TextoDescritivo' && (
                <>
                  <div>
                    <Label htmlFor="titulo">Título</Label>
                    <Input
                      id="titulo"
                      value={editedComponent.content.titulo || ''}
                      onChange={(e) => updateContent('titulo', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="texto">Texto</Label>
                    <Textarea
                      id="texto"
                      rows={5}
                      value={editedComponent.content.texto || ''}
                      onChange={(e) => updateContent('texto', e.target.value)}
                    />
                  </div>
                </>
              )}

              {editedComponent.type === 'BannerPromocional' && (
                <>
                  <div>
                    <Label htmlFor="titulo">Título</Label>
                    <Input
                      id="titulo"
                      value={editedComponent.content.titulo || ''}
                      onChange={(e) => updateContent('titulo', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="subtitulo">Subtítulo</Label>
                    <Input
                      id="subtitulo"
                      value={editedComponent.content.subtitulo || ''}
                      onChange={(e) => updateContent('subtitulo', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="imagemUrl">URL da Imagem de Fundo</Label>
                    <Input
                      id="imagemUrl"
                      value={editedComponent.content.imagemUrl || ''}
                      onChange={(e) => updateContent('imagemUrl', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="link">Link</Label>
                    <Input
                      id="link"
                      value={editedComponent.content.link || ''}
                      onChange={(e) => updateContent('link', e.target.value)}
                    />
                  </div>
                </>
              )}

              {editedComponent.type === 'ListaDeContato' && (
                <>
                  <div>
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      value={editedComponent.content.telefone || ''}
                      onChange={(e) => updateContent('telefone', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      value={editedComponent.content.email || ''}
                      onChange={(e) => updateContent('email', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="endereco">Endereço</Label>
                    <Textarea
                      id="endereco"
                      value={editedComponent.content.endereco || ''}
                      onChange={(e) => updateContent('endereco', e.target.value)}
                    />
                  </div>
                </>
              )}
            </TabsContent>
            
            <TabsContent value="style" className="space-y-4">
              <div>
                <Label htmlFor="corDeFundo">Cor de Fundo</Label>
                <Input
                  id="corDeFundo"
                  type="color"
                  value={editedComponent.styles.corDeFundo || '#ffffff'}
                  onChange={(e) => updateStyle('backgroundColor', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="corDoTexto">Cor do Texto</Label>
                <Input
                  id="corDoTexto"
                  type="color"
                  value={editedComponent.styles.corDoTexto || '#000000'}
                  onChange={(e) => updateStyle('color', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="padding">Padding</Label>
                <Input
                  id="padding"
                  placeholder="Ex: 16px"
                  value={editedComponent.styles.padding || ''}
                  onChange={(e) => updateStyle('padding', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="margin">Margin</Label>
                <Input
                  id="margin"
                  placeholder="Ex: 16px"
                  value={editedComponent.styles.margin || ''}
                  onChange={(e) => updateStyle('margin', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="borderRadius">Border Radius</Label>
                <Input
                  id="borderRadius"
                  placeholder="Ex: 8px"
                  value={editedComponent.styles.borderRadius || ''}
                  onChange={(e) => updateStyle('borderRadius', e.target.value)}
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex space-x-2 pt-4">
            <Button onClick={handleSave} className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

interface VisualEditorProps {
  page: string;
}

export const VisualEditor: React.FC<VisualEditorProps> = ({ page }) => {
  const { 
    components, 
    loading, 
    error,
    updateComponent,
    createComponent,
    deleteComponent,
    reorderComponents 
  } = useUIComponentsEditor(page);
  
  const [selectedComponent, setSelectedComponent] = useState<UIComponent | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newComponentType, setNewComponentType] = useState('');
  const { toast } = useToast();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
      const oldIndex = components.findIndex((item) => item.id === active.id);
      const newIndex = components.findIndex((item) => item.id === over.id);
      
      const newComponents = arrayMove(components, oldIndex, newIndex);
      
      try {
        await reorderComponents(newComponents);
        toast({
          title: "Ordem atualizada",
          description: "A ordem dos componentes foi salva com sucesso.",
        });
      } catch (error) {
        toast({
          title: "Erro",
          description: "Erro ao atualizar a ordem dos componentes.",
          variant: "destructive",
        });
      }
    }
  };

  const handleEditComponent = (component: UIComponent) => {
    setSelectedComponent(component);
    setIsEditorOpen(true);
  };

  const handleSaveComponent = async (component: UIComponent) => {
    try {
      await updateComponent(component.id!, component);
      toast({
        title: "Componente atualizado",
        description: "As alterações foram salvas com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar o componente.",
        variant: "destructive",
      });
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      await updateComponent(id, { isActive });
      toast({
        title: isActive ? "Componente ativado" : "Componente desativado",
        description: `O componente foi ${isActive ? 'ativado' : 'desativado'} com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao alterar o status do componente.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteComponent = async (id: string) => {
    try {
      await deleteComponent(id);
      toast({
        title: "Componente removido",
        description: "O componente foi removido com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao remover o componente.",
        variant: "destructive",
      });
    }
  };

  const handleAddComponent = async () => {
    if (!newComponentType) return;

    const newComponent: Omit<UIComponent, 'id' | 'createdAt' | 'updatedAt'> = {
      page,
      type: newComponentType,
      content: {},
      position: { ordem: components.length },
      styles: {},
      isActive: true
    };

    try {
      await createComponent(newComponent);
      setIsAddDialogOpen(false);
      setNewComponentType('');
      toast({
        title: "Componente adicionado",
        description: "O novo componente foi criado com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao criar o componente.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Carregando editor...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 p-8">
        <p>Erro ao carregar o editor: {error}</p>
      </div>
    );
  }

  return (
    <div className="visual-editor">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Editor Visual - Página: {page}</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Componente
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Adicionar Novo Componente</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="componentType">Tipo de Componente</Label>
                <Select value={newComponentType} onValueChange={setNewComponentType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableComponentTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex space-x-2">
                <Button onClick={handleAddComponent} disabled={!newComponentType}>
                  Criar
                </Button>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lista de Componentes */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Componentes ({components.length})</h3>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={components.map(c => c.id!)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2">
                {components.map((component) => (
                  <SortableComponent
                    key={component.id}
                    component={component}
                    onEdit={handleEditComponent}
                    onToggleActive={handleToggleActive}
                    onDelete={handleDeleteComponent}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
          
          {components.length === 0 && (
            <Card className="text-center p-8">
              <CardContent>
                <p className="text-gray-500 mb-4">Nenhum componente encontrado</p>
                <Button onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Primeiro Componente
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Preview */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Preview da Página</h3>
          <Card className="h-[600px] overflow-y-auto">
            <CardContent className="p-4">
              {components.filter(c => c.isActive).map((component) => (
                <ComponentRenderer
                  key={component.id}
                  type={component.type}
                  content={component.content}
                  styles={component.styles}
                  position={component.position}
                />
              ))}
              {components.filter(c => c.isActive).length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  Nenhum componente ativo para exibir
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <ComponentEditor
        component={selectedComponent}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveComponent}
      />
    </div>
  );
};