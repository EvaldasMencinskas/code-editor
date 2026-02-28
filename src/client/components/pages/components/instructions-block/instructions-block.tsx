import { SVGIconBook } from '@cIcons/svg/svg-icon-book';
import React from 'react';

import { StyledInstructionsBlock } from './styles';

interface Instruction {
  id: number;
  title: string;
  content: React.ReactNode;
}

const instructionsData: Instruction[] = [
  {
    id: 1,
    title: 'Pažymėti eilutes',
    content: (
      <>
        Spauskite ant eilutės numerio kairėje pusėje. Norėdami pažymėti kelias
        eilutes, spauskite pirmą eilutę, tada spauskite antrą eilutę
      </>
    )
  },

  {
    id: 3,
    title: 'Rankinis įvedimas',
    content: 'Formoje galite įvesti eilutės numerį rankiniu būdu'
  },
  {
    id: 4,
    title: 'Peržiūrėti detales',
    content: (
      <>
        Užveskite pelės žymeklį ant{' '}
        <span className="instruction_highlight_red">raudonai</span> ar{' '}
        <span className="instruction_highlight_yellow">geltonai</span> pažymėtos
        eilutės kairėje pusėje. Spauskite ant eilutės numerio, kad
        užfiksuotumėte pranešimą ir galėtumėte jį perskaityti
      </>
    )
  },
  {
    id: 5,
    title: 'Užfiksuoti pranešimą',
    content: (
      <>
        Spauskite ant eilutės numerio su klaida ar įspėjimu, kad pranešimas
        liktų ekrane. Uždaryti galite paspaudę <kbd>Esc</kbd> arba{' '}
        <span className="instruction_highlight_blue">✕</span> mygtuką
      </>
    )
  },
  {
    id: 6,
    title: 'Redaguoti kodą',
    content:
      'Tiesiogiai keiskite kodą redaktoriuje - visi pakeitimai įsigalios iš karto'
  },
  {
    id: 7,
    title: 'Ištrinti anotaciją',
    content:
      'Užveskite pelę ant anotacijos dešiniame panely ir spauskite šiukšliadėžės ikoną'
  },
  {
    id: 8,
    title: 'Paieška',
    content: (
      <>
        Spauskite <kbd>Ctrl+F</kbd> (arba <kbd>Cmd+F</kbd> Mac) norėdami
        atidaryti paieškos langą
      </>
    )
  },
  {
    id: 9,
    title: 'Keli žymekliai',
    content: (
      <>
        Laikykite <kbd>Alt</kbd> ir spauskite norimose vietose, kad pridėtumėte
        kelis žymeklius ir redaguotumėte keliose vietose vienu metu
      </>
    )
  }
];

export const InstructionsBlock = () => {
  return (
    <StyledInstructionsBlock>
      <div className="instructions_container">
        <h3 className="instructions_heading">
          <SVGIconBook className="instructions_heading_icon" />
          Kaip naudotis
        </h3>

        <ul className="instructions_list">
          {instructionsData.map((instruction) => (
            <li key={instruction.id} className="instruction_item">
              <span className="instruction_bullet">•</span>
              <span className="instruction_content">
                <strong>{instruction.title}:</strong> {instruction.content}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </StyledInstructionsBlock>
  );
};
