import React, { useState } from 'react';
import { useUIComponents } from '@/hooks/useUIComponents';
import { ComponentRenderer } from '@/components/ComponentRenderer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home, Briefcase, Image, Phone } from 'lucide-react';

interface MobileAppDynamicProps {
  onBack?: () => void;
}

export default function MobileAppDynamic({ onBack }: MobileAppDynamicProps) {
  const [activeSection, setActiveSection] = useState('home');
  
  const { components: homeComponents, loading: homeLoading } = useUIComponents('home');
  const { components: servicosComponents, loading: servicosLoading } = useUIComponents('servicos');
  const { components: portfolioComponents, loading: portfolioLoading } = useUIComponents('portfolio');
  const { components: contatoComponents, loading: contatoLoading } = useUIComponents('contato');

  const sections = [
    { id: 'home', label: 'Início', icon: Home, components: homeComponents, loading: homeLoading },
    { id: 'servicos', label: 'Serviços', icon: Briefcase, components: servicosComponents, loading: servicosLoading },
    { id: 'portfolio', label: 'Portfolio', icon: Image, components: portfolioComponents, loading: portfolioLoading },
    { id: 'contato', label: 'Contato', icon: Phone, components: contatoComponents, loading: contatoLoading },
  ];

  const currentSection = sections.find(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          )}
          <h1 className="text-lg font-bold text-primary">Beauty App</h1>
          <div className="w-16" /> {/* Spacer */}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto">
        <Tabs value={activeSection} onValueChange={setActiveSection}>
          {/* Tab Content */}
          <div className="min-h-[calc(100vh-140px)]">
            {sections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="mt-0">
                <div className="p-4 space-y-4">
                  {section.loading ? (
                    <div className="flex items-center justify-center h-64">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                        <p>Carregando...</p>
                      </div>
                    </div>
                  ) : section.components.length > 0 ? (
                    section.components.map((component) => (
                      <ComponentRenderer
                        key={component.id}
                        type={component.type}
                        content={component.content}
                        styles={component.styles}
                        position={component.position}
                      />
                    ))
                  ) : (
                    <Card className="text-center p-8">
                      <CardContent>
                        <section.icon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 mb-4">
                          Nenhum conteúdo configurado para {section.label}
                        </p>
                        <p className="text-sm text-gray-400">
                          Use o Editor Visual no painel administrativo para adicionar componentes
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            ))}
          </div>

          {/* Bottom Navigation */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
            <div className="max-w-md mx-auto">
              <TabsList className="grid w-full grid-cols-4 h-16 bg-transparent">
                {sections.map((section) => (
                  <TabsTrigger
                    key={section.id}
                    value={section.id}
                    className="flex flex-col items-center justify-center h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                  >
                    <section.icon className="w-5 h-5 mb-1" />
                    <span className="text-xs">{section.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}