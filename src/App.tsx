import { useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  Check,
  CircleCheck,
  CircleHelp,
  CircleX,
  Globe2,
  Menu,
  X,
} from 'lucide-react';

type AgeOption = {
  label: string;
  image: string;
};

type GoalOption = {
  label: string;
  image?: string;
};

type Gender = 'female' | 'male';
type TriedAnswer = 'yes' | 'no';
type Screen = 'age' | 'gender' | 'female' | 'male' | 'welcome' | 'goal' | 'tried' | 'tried-yes' | 'tried-no' | 'body-type';

type HeaderProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
  showBack?: boolean;
  onBack?: () => void;
  showProgress?: boolean;
  progressStep?: number;
};

const ageOptions: AgeOption[] = [
  { label: '40–49 anos', image: '/3fc08c80cbdc1f88d7a8f1fcb54122b5_(1).webp' },
  { label: '50–59 anos', image: '/image copy.png' },
  { label: '60–69 anos', image: '/image copy 2.png' },
  { label: '70+ anos', image: '/image copy 3.png' },
];

const femaleGoals: GoalOption[] = [
  {
    label: 'Perder peso',
    image: 'https://video.musclemonster.fit/webfunnel/c6/12/c61247e8760432c669c6f06019da1151.webp',
  },
  {
    label: 'Tonificar',
    image: 'https://video.musclemonster.fit/webfunnel/58/b0/58b0f30ee4a5807102c51c5527b74490.webp',
  },
  {
    label: 'Manter a forma',
    image: 'https://video.musclemonster.fit/webfunnel/6b/da/6bdaeb797fa31b1067489bda14e3d202.png',
  },
  {
    label: 'Melhorar a flexibilidade',
    image: 'https://video.musclemonster.fit/webfunnel/de/71/de71e5997347228b2c612c082a7fed04.png',
  },
  { label: 'Não tenho certeza' },
];

const maleGoals: GoalOption[] = [
  {
    label: 'Perder peso',
    image: 'https://video.musclemonster.fit/webfunnel/59/99/59992456b7a891cf00da2b86812ef667.png',
  },
  {
    label: 'Ficar firme e tonificado',
    image: 'https://video.musclemonster.fit/webfunnel/2e/c0/2ec0cfaee8f7a02222a8c35470e3471a.png',
  },
  {
    label: 'Melhorar a flexibilidade',
    image: 'https://video.musclemonster.fit/webfunnel/1b/32/1b3285fd735add58c37c4eee9daa363c.png',
  },
  {
    label: 'Manter a forma',
    image: 'https://video.musclemonster.fit/webfunnel/2f/f1/2ff10109b85c365eba05c4bc30fd0e6b.png',
  },
  { label: 'Não tenho certeza' },
];

const femaleBodyTypes: GoalOption[] = [
  { label: 'Magra', image: 'https://video.musclemonster.fit/webfunnel/ef/6d/ef6d6f5e8a475c3af32898eeed40858e.png' },
  { label: 'Corpo médio', image: 'https://video.musclemonster.fit/webfunnel/4d/61/4d61d784a2274ded3d36998209d21d43.png' },
  { label: 'Corpo forte', image: 'https://video.musclemonster.fit/webfunnel/49/6d/496d85204bd15b149451bb98b57642e1.png' },
  { label: 'Acima do peso', image: 'https://video.musclemonster.fit/webfunnel/2e/db/2edb4fc2c4152f66fdeab2b5b7cfbc72.png' },
];

const maleBodyTypes: GoalOption[] = [
  { label: 'Magro', image: 'https://video.musclemonster.fit/webfunnel/d0/a1/d0a139fdb8530d06f81cd3c9dd46bba7.webp' },
  { label: 'Corpo médio', image: 'https://video.musclemonster.fit/webfunnel/b9/35/b93523955e719751c46b4d6955df38ee.webp' },
  { label: 'Corpo forte', image: 'https://video.musclemonster.fit/webfunnel/6f/90/6f90f41989a4088278e83a842691c946.webp' },
  { label: 'Acima do peso', image: 'https://video.musclemonster.fit/webfunnel/29/fc/29fc0dc02290c2e65467b04f3b329cbd.webp' },
];

function Header({
  menuOpen,
  onMenuToggle,
  showBack = false,
  onBack,
  showProgress = false,
  progressStep = 1,
}: HeaderProps) {
  return (
    <>
      <header className={`quiz-header${showProgress ? ' progress-header' : ''}`}>
        {showBack && (
          <button className="back-button" type="button" aria-label="Voltar" onClick={onBack}>
            <ArrowLeft size={31} strokeWidth={1.8} />
          </button>
        )}

        <div className="brand" aria-label="Muscle Monster">
          <span className="brand-mark">
            <Accessibility size={29} strokeWidth={2.8} />
          </span>
          <span className="brand-name">Muscle Monster</span>
        </div>

        {showProgress && (
          <div className="progress-count" aria-label={`Pergunta ${progressStep} de 22`}>
            <strong>{progressStep}</strong><span>/</span>22
          </div>
        )}

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={onMenuToggle}
        >
          {menuOpen ? <X size={31} strokeWidth={2.4} /> : <Menu size={31} strokeWidth={2.4} />}
        </button>
      </header>
      {showProgress && (
        <div className="progress-line" aria-hidden="true">
          <span style={{ width: `${(progressStep / 22) * 100}%` }} />
        </div>
      )}
    </>
  );
}

function LanguagePill() {
  return (
    <div className="language-pill" aria-label="Idioma atual: Português">
      <Globe2 size={17} strokeWidth={1.9} />
      <span>Português</span>
    </div>
  );
}

function MenuPanel({ onClose, onHome }: { onClose: () => void; onHome: () => void }) {
  return (
    <div className="menu-panel">
      <button type="button" onClick={onHome}>Início</button>
      <button type="button" onClick={onClose}>Termos de uso</button>
      <button type="button" onClick={onClose}>Política de privacidade</button>
    </div>
  );
}

function AgeScreen({ onSelect }: { onSelect: () => void }) {
  return (
    <section className="quiz-content view-enter" aria-labelledby="age-title">
      <h1 id="age-title">Tai Chi na Cadeira para Iniciantes</h1>
      <p className="question">DE ACORDO COM A SUA <strong>IDADE</strong></p>
      <LanguagePill />

      <div className="age-grid">
        {ageOptions.map((option) => (
          <button className="age-card" key={option.label} type="button" onClick={onSelect}>
            <span className="age-image-wrap">
              <img src={option.image} alt={`Pessoas na faixa de ${option.label}`} />
            </span>
            <span className="age-label">{option.label}</span>
          </button>
        ))}
      </div>

      <LegalFooter />
    </section>
  );
}

function GenderScreen({ onSelect }: { onSelect: (gender: Gender | 'prefer-not-to-say') => void }) {
  return (
    <section className="gender-content view-enter" aria-labelledby="gender-title">
      <LanguagePill />
      <div className="gender-question">
        <h1 id="gender-title">Qual é o seu gênero?</h1>
        <div className="gender-options">
          <button type="button" onClick={() => onSelect('female')}>Feminino</button>
          <button type="button" onClick={() => onSelect('male')}>Masculino</button>
          <button type="button" onClick={() => onSelect('prefer-not-to-say')}>Prefiro não informar</button>
        </div>
      </div>
    </section>
  );
}

function ProofScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  const isFemale = gender === 'female';

  return (
    <section className="proof-content view-enter" aria-labelledby="proof-title">
      <LanguagePill />
      <div className="proof-stage">
        <div className="proof-copy">
          <h1 id="proof-title">
            {isFemale ? (
              <>Mais de 10 milhões<br />de mulheres</>
            ) : (
              <>Mais de 30 milhões<br />de homens</>
            )}
          </h1>
          <p>
            {isFemale ? (
              <>com mais de 50 anos já experimentaram<br />o MuscleMonster<sup>®</sup></>
            ) : (
              <>já começaram sua jornada de<br /><strong>Tai Chi na Cadeira</strong> com a gente</>
            )}
          </p>
        </div>
        <div className={`proof-image-wrap ${isFemale ? 'female-proof' : 'male-proof'}`}>
          <img
            src={isFemale ? '/image copy 6.png' : '/image copy 8.png'}
            alt={isFemale ? 'Mulheres praticando exercícios na cadeira' : 'Homens praticando exercícios na cadeira'}
          />
        </div>
      </div>
      <button className="continue-button" type="button" onClick={onContinue}>Continuar</button>
    </section>
  );
}

function WelcomeScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  const isFemale = gender === 'female';

  return (
    <section className="welcome-content view-enter" aria-labelledby="welcome-title">
      <LanguagePill />
      <div className="welcome-stage">
        <div className="welcome-copy">
          <h1 id="welcome-title">Bem-vindo à sua jornada de Tai Chi na Cadeira!</h1>
          <p>Sem tapete, sem pulos — ideal para as articulações! Ative todos os músculos do corpo usando apenas uma cadeira.</p>
        </div>
        <div className="welcome-image-wrap">
          <img
            src={isFemale ? '/image copy 6.png' : '/image copy 8.png'}
            alt={isFemale ? 'Mulher praticando Tai Chi na cadeira' : 'Homem praticando Tai Chi na cadeira'}
          />
        </div>
      </div>
      <button className="continue-button" type="button" onClick={onContinue}>Continuar</button>
    </section>
  );
}

function GoalScreen({ gender, onSelect }: { gender: Gender; onSelect: () => void }) {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const goals = gender === 'female' ? femaleGoals : maleGoals;

  return (
    <section className="goal-content view-enter" aria-labelledby="goal-title">
      <LanguagePill />
      <div className="goal-question">
        <h1 id="goal-title">O que você quer alcançar?</h1>
        <div className="goal-options">
          {goals.map((goal) => {
            const selected = selectedGoal === goal.label;

            return (
              <button
                className={`goal-option${selected ? ' selected' : ''}`}
                key={goal.label}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setSelectedGoal(goal.label);
                  onSelect();
                }}
              >
                <span>{goal.label}</span>
                {goal.image && <img src={goal.image} alt="" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TriedScreen({ onSelect }: { onSelect: (answer: TriedAnswer) => void }) {
  return (
    <section className="gender-content tried-content view-enter" aria-labelledby="tried-title">
      <LanguagePill />
      <div className="gender-question">
        <h1 id="tried-title">Você já experimentou o Tai Chi na Cadeira?</h1>
        <div className="gender-options tried-options">
          <button type="button" onClick={() => onSelect('yes')}>
            <span>Sim</span>
            <CircleCheck size={29} strokeWidth={1.8} />
          </button>
          <button type="button" onClick={() => onSelect('no')}>
            <span>Não</span>
            <CircleX size={29} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  );
}

function TriedProofScreen({ answer, gender, onContinue }: { answer: TriedAnswer; gender: Gender; onContinue: () => void }) {
  const isFemale = gender === 'female';
  const hasTried = answer === 'yes';

  return (
    <section className="proof-content tried-proof-content view-enter" aria-labelledby="tried-proof-title">
      <LanguagePill />
      <div className="proof-stage">
        <div className="proof-copy tried-proof-copy">
          <h1 id="tried-proof-title">
            {hasTried ? (
              <>Ótimo! Você já viu<br />como o Tai Chi na<br />Cadeira é incrível!</>
            ) : (
              <>Confie em mim!<br />Vale a pena tentar.</>
            )}
          </h1>
          <p className="benefit-intro">O Tai Chi na Cadeira ativa sua <strong>força sem esforço.</strong><br />Ele ajuda você a:</p>
          <ul className="benefit-list">
            <li>Movimentar-se livremente — melhorando a mobilidade das articulações sem forçar os músculos.</li>
            <li>Manter-se ativo com segurança — estimulando a circulação sentado ou em pé.</li>
            <li>Vencer limitações — transformando qualquer espaço no seu estúdio de exercícios.</li>
          </ul>
        </div>
        <div className="proof-image-wrap tried-proof-image">
          <img
            src={isFemale ? 'https://video.musclemonster.fit/webfunnel/88/8d/888d4241638eed38fc39c8bbc46a0cf7.webp' : 'https://video.musclemonster.fit/webfunnel/06/a5/06a5d71cd34ca2f16797ec829e80796b.webp'}
            alt={isFemale ? 'Mulher praticando Tai Chi na cadeira' : 'Homem praticando Tai Chi na cadeira'}
          />
        </div>
      </div>
      <button className="continue-button" type="button" onClick={onContinue}>Continuar</button>
    </section>
  );
}

function BodyTypeScreen({ gender }: { gender: Gender }) {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const bodyTypes = gender === 'female' ? femaleBodyTypes : maleBodyTypes;

  return (
    <section className="goal-content body-type-content view-enter" aria-labelledby="body-type-title">
      <LanguagePill />
      <div className="goal-question">
        <h1 id="body-type-title">Escolha o seu tipo físico atual</h1>
        <div className="goal-options">
          {bodyTypes.map((bodyType) => {
            const selected = selectedType === bodyType.label;

            return (
              <button
                className={`goal-option${selected ? ' selected' : ''}`}
                key={bodyType.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedType(bodyType.label)}
              >
                <span>{bodyType.label}</span>
                <img src={bodyType.image} alt="" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LegalFooter() {
  return (
    <footer className="quiz-footer">
      <p className="consent">
        <span className="consent-box" aria-hidden="true"><Check size={12} strokeWidth={2.4} /></span>
        <span>
          Ao continuar, você confirma e concorda com os nossos{' '}
          <a href="#termos">Termos de Uso</a> e <a href="#privacidade">Política de Privacidade</a>.
        </span>
      </p>
      <p className="review-copy">Leia antes de continuar</p>
      <p className="copyright">Copyright © 2026 Muscle Monster. Todos os direitos reservados.</p>
    </footer>
  );
}

function App() {
  const [screen, setScreen] = useState<Screen>('age');
  const [gender, setGender] = useState<Gender>('female');
  const [triedAnswer, setTriedAnswer] = useState<TriedAnswer>('no');
  const [menuOpen, setMenuOpen] = useState(false);

  const selectGender = (answer: Gender | 'prefer-not-to-say') => {
    const selectedGender: Gender = answer === 'male' ? 'male' : 'female';
    setGender(selectedGender);
    setScreen(selectedGender);
  };

  const selectTriedAnswer = (answer: TriedAnswer) => {
    setTriedAnswer(answer);
    setScreen(answer === 'yes' ? 'tried-yes' : 'tried-no');
  };

  const goBack = () => {
    if (screen === 'gender') {
      setScreen('age');
      return;
    }

    if (screen === 'goal') {
      setScreen('welcome');
      return;
    }

    if (screen === 'tried') {
      setScreen('goal');
      return;
    }

    if (screen === 'tried-yes' || screen === 'tried-no') {
      setScreen('tried');
      return;
    }

    if (screen === 'body-type') {
      setScreen(triedAnswer === 'yes' ? 'tried-yes' : 'tried-no');
    }
  };

  const goHome = () => {
    setScreen('age');
    setMenuOpen(false);
  };

  return (
    <main className={`quiz-page screen-${screen}`}>
      <Header
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        showBack={screen === 'gender' || screen === 'goal' || screen === 'tried' || screen === 'body-type'}
        onBack={goBack}
        showProgress={screen === 'gender' || screen === 'goal' || screen === 'tried' || screen === 'body-type'}
        progressStep={screen === 'goal' ? (gender === 'female' ? 2 : 3) : screen === 'tried' ? 4 : screen === 'body-type' ? 7 : 1}
      />

      {menuOpen && <MenuPanel onClose={() => setMenuOpen(false)} onHome={goHome} />}

      {screen === 'age' && <AgeScreen onSelect={() => setScreen('gender')} />}
      {screen === 'gender' && <GenderScreen onSelect={selectGender} />}
      {(screen === 'female' || screen === 'male') && (
        <ProofScreen gender={gender} onContinue={() => setScreen('welcome')} />
      )}
      {screen === 'welcome' && (
        <WelcomeScreen gender={gender} onContinue={() => setScreen('goal')} />
      )}
      {screen === 'goal' && <GoalScreen gender={gender} onSelect={() => setScreen('tried')} />}
      {screen === 'tried' && <TriedScreen onSelect={selectTriedAnswer} />}
      {(screen === 'tried-yes' || screen === 'tried-no') && (
        <TriedProofScreen
          answer={triedAnswer}
          gender={gender}
          onContinue={() => setScreen('body-type')}
        />
      )}
      {screen === 'body-type' && <BodyTypeScreen gender={gender} />}

      {screen !== 'age' && (
        <button className="help-button" type="button" aria-label="Abrir ajuda">
          <CircleHelp size={18} strokeWidth={2.1} />
          <span>Ajuda</span>
        </button>
      )}
    </main>
  );
}

export default App;
