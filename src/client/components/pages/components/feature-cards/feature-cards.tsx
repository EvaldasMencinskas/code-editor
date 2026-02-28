import { SVGIconBook } from '@cIcons/svg/svg-icon-book';
import { SVGIconCode2 } from '@cIcons/svg/svg-icon-code2';
import { SVGIconSparkles } from '@cIcons/svg/svg-icon-sparkles';
import React from 'react';

import { StyledFeatureCards } from './styles';

interface FeatureCard {
  id: number;
  iconBg: string;
  IconComponent: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  iconColor: string;
  title: string;
  description: string;
}

const featureCardsData: FeatureCard[] = [
  {
    id: 1,
    iconBg: 'icon_container_purple',
    IconComponent: SVGIconCode2,
    iconColor: '#c084fc',
    title: 'Sintaksės spalvinimas',
    description:
      'Automatinis kodo sintaksės paryškinimas palaikomoms kalboms: JavaScript, TypeScript, Python, HTML, CSS ir JSON'
  },
  {
    id: 2,
    iconBg: 'icon_container_pink',
    IconComponent: SVGIconSparkles,
    iconColor: '#f9a8d4',
    title: 'Vizualios anotacijos',
    description:
      'Klaidų ir įspėjimų vizualizacija su detaliais paaiškinimais ir interaktyvia hover funkcija'
  },
  {
    id: 3,
    iconBg: 'icon_container_blue',
    IconComponent: SVGIconBook,
    iconColor: '#60a5fa',
    title: 'Moksleiviams pritaikyta',
    description:
      'Paprasta sąsaja, padedanti suprasti klaidas ir mokytis programuoti įvairiomis kalbomis'
  }
];

export const FeatureCards = () => {
  return (
    <StyledFeatureCards>
      <div className="feature_cards_container">
        {featureCardsData.map((feature) => (
          <div key={feature.id} className="feature_card">
            <div className={`icon_container ${feature.iconBg}`}>
              <feature.IconComponent
                className="feature_icon"
                stroke={feature.iconColor}
              />
            </div>
            <h3 className="feature_title">{feature.title}</h3>
            <p className="feature_description">{feature.description}</p>
          </div>
        ))}
      </div>
    </StyledFeatureCards>
  );
};
