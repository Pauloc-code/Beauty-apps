import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { type UIComponent } from '@/services/firebase';

// Componentes base para renderização
const HeaderPrincipal: React.FC<any> = ({ titulo, subtitulo, customStyles }) => (
  <header 
    className="text-center py-8 px-4"
    style={customStyles}
  >
    <h1 className="text-3xl font-bold mb-2">{titulo || 'Título Principal'}</h1>
    <p className="text-lg text-gray-600">{subtitulo || 'Subtítulo do cabeçalho'}</p>
  </header>
);

const CardDeServico: React.FC<any> = ({ titulo, descricao, preco, imagemUrl, customStyles }) => (
  <Card className="mb-4" style={customStyles}>
    {imagemUrl && (
      <div className="w-full h-48 bg-gray-200 rounded-t-lg overflow-hidden">
        <img 
          src={imagemUrl} 
          alt={titulo} 
          className="w-full h-full object-cover"
        />
      </div>
    )}
    <CardHeader>
      <CardTitle>{titulo || 'Nome do Serviço'}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-600 mb-3">{descricao || 'Descrição do serviço'}</p>
      {preco && (
        <div className="flex justify-between items-center">
          <Badge variant="secondary">R$ {preco}</Badge>
          <Button size="sm">Agendar</Button>
        </div>
      )}
    </CardContent>
  </Card>
);

const BotaoDeAcao: React.FC<any> = ({ texto, link, customStyles }) => (
  <div className="text-center py-4" style={customStyles}>
    <Button 
      className="px-8 py-3 text-lg"
      onClick={() => link && window.open(link, '_blank')}
    >
      {texto || 'Botão de Ação'}
    </Button>
  </div>
);

const GaleriaDeFotos: React.FC<any> = ({ imagens, titulo, customStyles }) => (
  <section className="py-6" style={customStyles}>
    {titulo && <h2 className="text-2xl font-bold mb-4 text-center">{titulo}</h2>}
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {(imagens || []).map((img: string, index: number) => (
        <div key={index} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
          <img 
            src={img} 
            alt={`Galeria ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  </section>
);

const TextoDescritivo: React.FC<any> = ({ titulo, texto, customStyles }) => (
  <section className="py-6 px-4" style={customStyles}>
    {titulo && <h2 className="text-2xl font-bold mb-4">{titulo}</h2>}
    <p className="text-gray-700 leading-relaxed">{texto || 'Texto descritivo'}</p>
  </section>
);

const BannerPromocional: React.FC<any> = ({ titulo, subtitulo, imagemUrl, link, customStyles }) => (
  <div 
    className="relative bg-gradient-to-r from-primary to-accent text-white py-12 px-6 rounded-lg mb-6 cursor-pointer"
    style={{
      backgroundImage: imagemUrl ? `url(${imagemUrl})` : undefined,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      ...customStyles
    }}
    onClick={() => link && window.open(link, '_blank')}
  >
    <div className="relative z-10">
      <h2 className="text-3xl font-bold mb-2">{titulo || 'Promoção Especial'}</h2>
      <p className="text-xl">{subtitulo || 'Aproveite nossa oferta exclusiva'}</p>
    </div>
    {imagemUrl && <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg"></div>}
  </div>
);

const ListaDeContato: React.FC<any> = ({ telefone, email, endereco, customStyles }) => (
  <section className="py-6 px-4 bg-gray-50 rounded-lg" style={customStyles}>
    <h2 className="text-2xl font-bold mb-4">Entre em Contato</h2>
    <div className="space-y-2">
      {telefone && (
        <p className="flex items-center">
          <span className="font-semibold mr-2">Telefone:</span>
          <a href={`tel:${telefone}`} className="text-primary hover:underline">
            {telefone}
          </a>
        </p>
      )}
      {email && (
        <p className="flex items-center">
          <span className="font-semibold mr-2">Email:</span>
          <a href={`mailto:${email}`} className="text-primary hover:underline">
            {email}
          </a>
        </p>
      )}
      {endereco && (
        <p className="flex items-start">
          <span className="font-semibold mr-2">Endereço:</span>
          <span>{endereco}</span>
        </p>
      )}
    </div>
  </section>
);

// Mapa de componentes disponíveis
const componentMap: Record<string, React.FC<any>> = {
  'HeaderPrincipal': HeaderPrincipal,
  'CardDeServico': CardDeServico,
  'BotaoDeAcao': BotaoDeAcao,
  'GaleriaDeFotos': GaleriaDeFotos,
  'TextoDescritivo': TextoDescritivo,
  'BannerPromocional': BannerPromocional,
  'ListaDeContato': ListaDeContato,
};

// Tipos disponíveis para o editor
export const availableComponentTypes = [
  { value: 'HeaderPrincipal', label: 'Cabeçalho Principal' },
  { value: 'CardDeServico', label: 'Card de Serviço' },
  { value: 'BotaoDeAcao', label: 'Botão de Ação' },
  { value: 'GaleriaDeFotos', label: 'Galeria de Fotos' },
  { value: 'TextoDescritivo', label: 'Texto Descritivo' },
  { value: 'BannerPromocional', label: 'Banner Promocional' },
  { value: 'ListaDeContato', label: 'Informações de Contato' },
];

interface ComponentRendererProps {
  type: string;
  content: UIComponent['content'];
  styles: UIComponent['styles'];
  position: UIComponent['position'];
  isEditorMode?: boolean;
  onEdit?: () => void;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = ({ 
  type, 
  content, 
  styles, 
  position,
  isEditorMode = false,
  onEdit
}) => {
  const Component = componentMap[type];
  
  if (!Component) {
    return (
      <div className="p-4 border-2 border-dashed border-red-300 text-red-600 text-center">
        Componente não encontrado: {type}
      </div>
    );
  }

  const combinedStyles = {
    order: position?.ordem,
    ...styles
  };

  if (isEditorMode) {
    return (
      <div 
        className="relative group cursor-pointer border-2 border-dashed border-transparent hover:border-primary transition-colors"
        style={combinedStyles}
        onClick={onEdit}
      >
        <Component {...content} customStyles={styles} />
        {onEdit && (
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="sm" variant="outline" onClick={onEdit}>
              Editar
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={combinedStyles}>
      <Component {...content} customStyles={styles} />
    </div>
  );
};