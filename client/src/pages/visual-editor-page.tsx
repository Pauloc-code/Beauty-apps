import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VisualEditor } from '@/components/VisualEditor';
import { Button } from '@/components/ui/button';
import { Eye, Monitor, Smartphone } from 'lucide-react';

export default function VisualEditorPage() {
  const [selectedPage, setSelectedPage] = useState('home');
  const [previewMode, setPreviewMode] = useState(false);

  const pages = [
    { id: 'home', label: 'Página Inicial', description: 'Tela principal do app móvel' },
    { id: 'servicos', label: 'Serviços', description: 'Lista de serviços oferecidos' },
    { id: 'portfolio', label: 'Portfolio', description: 'Galeria de trabalhos realizados' },
    { id: 'contato', label: 'Contato', description: 'Informações de contato' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Editor Visual</h1>
          <p className="text-gray-600 mt-1">
            Customize a aparência e conteúdo do app móvel em tempo real
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={previewMode ? "default" : "outline"}
            onClick={() => setPreviewMode(!previewMode)}
          >
            <Eye className="w-4 h-4 mr-2" />
            {previewMode ? 'Modo Edição' : 'Preview'}
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open('/app', '_blank')}
          >
            <Smartphone className="w-4 h-4 mr-2" />
            Ver App
          </Button>
        </div>
      </div>

      {/* Page Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Selecionar Página para Editar</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedPage} onValueChange={setSelectedPage}>
            <TabsList className="grid w-full grid-cols-4">
              {pages.map((page) => (
                <TabsTrigger key={page.id} value={page.id} className="text-center">
                  <div>
                    <div className="font-medium">{page.label}</div>
                    <div className="text-xs text-gray-500">{page.description}</div>
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Visual Editor */}
      <Card>
        <CardContent className="p-6">
          <VisualEditor page={selectedPage} />
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Como usar o Editor Visual
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <h4 className="font-medium mb-2">Gerenciar Componentes:</h4>
              <ul className="space-y-1">
                <li>• Arraste e solte para reordenar</li>
                <li>• Use o switch para ativar/desativar</li>
                <li>• Clique em "Editar" para personalizar</li>
                <li>• Clique na lixeira para remover</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Adicionar Conteúdo:</h4>
              <ul className="space-y-1">
                <li>• Clique em "Adicionar Componente"</li>
                <li>• Escolha o tipo desejado</li>
                <li>• Personalize o conteúdo e estilo</li>
                <li>• Visualize em tempo real</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}