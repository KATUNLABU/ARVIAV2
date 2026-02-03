export interface ProductFamily {
    id: string;
    seriesName: string;
    type: 'Mono' | 'Color';
    category: 'Entry' | 'High' | 'Production'; // Production roughly maps to High spec in some contexts, but sticking to prompt structure "Entry" vs "High"
    models: string[];
    specs: {
        speed: string;
        scanSpeed: string;
        screen?: string;
        resolution?: string;
        capacity?: string;
        dadf?: string;
        features?: string[];
    };
    description: string;
    isFloor?: boolean; // "A Piso"
    isCompact?: boolean; // "Compacto"
    brochureUrl?: string;
    image: string;
}

export const products: ProductFamily[] = [
    {
        id: 'mono-entry',
        seriesName: 'Serie M2125-M3135',
        type: 'Mono',
        category: 'Entry',
        models: ['M2125', 'M2130', 'M3135'],
        specs: {
            speed: '25-35 ppm',
            scanSpeed: '80 ipm',
            dadf: '130 hojas',
            features: ['Diseño Compacto', 'Ideal para PYMES']
        },
        description: 'Eficiencia monocromática esencial con diseño compacto. Perfecta para oficinas que buscan minimizar costos sin sacrificar productividad.',
        isCompact: true,
        isFloor: false,
        brochureUrl: '/brochures/Arivia_M2125_M3135_Brochure_ES.pdf',
        image: '/M3135 (2).png'
    },
    {
        id: 'mono-high',
        seriesName: 'Serie M3145-M4155',
        type: 'Mono',
        category: 'High',
        models: ['M3145', 'M4155'],
        specs: {
            speed: '45-55 ppm',
            scanSpeed: 'Dual Scanner 160 ipm',
            capacity: 'Entrada máx. 3,200 hojas',
            features: ['Alto Volumen', 'Robusto']
        },
        description: 'Potencia monocromática para altos volúmenes de trabajo. Diseñada para entornos exigentes con necesidades de digitalización intensiva.',
        isCompact: false,
        isFloor: true,
        brochureUrl: '/brochures/Arivia_M3145_M4155_Brochure_ES.pdf',
        image: '/M4155 (1).png'
    },
    {
        id: 'color-entry',
        seriesName: 'Serie C2125-C2130',
        type: 'Color',
        category: 'Entry',
        models: ['C2125', 'C2130'],
        specs: {
            speed: '25-30 ppm', 
            scanSpeed: '80 ipm',
            resolution: '1200x2400 DPI',
            screen: 'Pantalla táctil 7"',
            features: ['Calidad brillante', 'Marketing interno']
        },
        description: 'Color profesional con calidad de imagen superior. Resolución impactante para materiales de marketing y presentaciones ejecutivas.',
        isCompact: true,
        isFloor: false,
        brochureUrl: '/brochures/Arivia_C2125_C2130_Brochure_ES.pdf',
        image: '/C2125.png'
    },
    {
        id: 'color-high',
        seriesName: 'Serie C3135-C4165',
        type: 'Color',
        category: 'High', 
        models: ['C3135', 'C3145', 'C4155', 'C4165'],
        specs: {
            speed: 'Hasta 65 ppm',
            scanSpeed: '270 ipm',
            screen: 'Pantalla 10.1"',
            features: ['Finalizadores Profesionales', 'Producción de Folletos']
        },
        description: 'Máxima productividad y acabado profesional para artes gráficas. Opciones de finalizado avanzado para crear folletos y manuales in-house.',
        isCompact: false,
        isFloor: true,
        brochureUrl: '/brochures/Arivia_C3135_C3165Brochure_ES.pdf',
        image: '/C4165 (1).png'
    }
];

export const getRecommendation = (type: 'mono' | 'color', speed: 'low' | 'high') => {
    return products.find(p => p.type.toLowerCase() === type && (speed === 'low' ? p.category === 'Entry' : p.category === 'High'));
};
