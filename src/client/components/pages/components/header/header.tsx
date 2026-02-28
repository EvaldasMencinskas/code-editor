import { SVGIconCode2 } from '@cIcons/svg/svg-icon-code2';
import { SVGIconSparkles } from '@cIcons/svg/svg-icon-sparkles';
import React from 'react';

import { StyledHeader } from './styles';

export const Header = () => {
  return (
    <StyledHeader>
      <div className="header_title_wrapper">
        <h1 className="page_title">
          <span className="title_icon spinning_icon_clockwise">
            <SVGIconSparkles />
          </span>
          Interaktyvus Kodo Redaktorius
          <span className="title_icon spinning_icon_counter_clockwise">
            <SVGIconCode2 />
          </span>
        </h1>
      </div>
      <p className="page_description">
        Modernus kodo redaktorius su sintaksės spalvinimu ir vizualiomis
        anotacijomis moksleiviams
      </p>
      <div className="badges_container">
        <div className="badge badge_purple">
          <span className="badge_icon">🎓</span>
          Edukacinė platforma
        </div>
        <div className="badge badge_pink">
          <span className="badge_icon">🎨</span>
          Sintaksės spalvinimas
        </div>
        <div className="badge badge_blue">
          <span className="badge_icon">💻</span>
          Atviro kodo
        </div>
      </div>
    </StyledHeader>
  );
};
