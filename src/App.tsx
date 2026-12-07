import { useState } from 'react';
import {
  Accessibility,
  ArrowLeft,
  Check,
  CircleHelp,
  Globe2,
  Menu,
  X,
} from 'lucide-react';

type Gender = 'female' | 'male';
type TriedAnswer = 'yes' | 'no';
type Screen =
  | 'age'
  | 'gender'
  | 'gender-proof'
  | 'welcome'
  | 'goal'
  | 'tried'
  | 'tried-yes'
  | 'tried-no'
  | 'body-type'
  | 'target-zones'
  | 'chair-intro'
  | 'best-shape'
  | 'bends'
  | 'activity'
  | 'ai-intro'
  | 'focus'
  | 'sleep'
  | 'diets'
  | 'complete';

type ImageOption = {
  label: string;
  image: string;
  subtitle?: string;
};

type ZoneId = 'armsShoulders' | 'chest' | 'abs' | 'back' | 'glutes' | 'legs';

type ZoneOption = {
  id: ZoneId | 'fullBody' | 'fullBodySlimming';
  label: string;
};

const ageOptions: ImageOption[] = [
  { label: '40–49 anos', image: '/3fc08c80cbdc1f88d7a8f1fcb54122b5_(1).webp' },
  { label: '50–59 anos', image: '/image copy.png' },
  { label: '60–69 anos', image: '/image copy 2.png' },
  { label: '70+ anos', image: '/image copy 3.png' },
];

const femaleGoals: ImageOption[] = [
  { label: 'Perder peso', image: 'https://video.musclemonster.fit/webfunnel/c6/12/c61247e8760432c669c6f06019da1151.webp' },
  { label: 'Tonificar', image: 'https://video.musclemonster.fit/webfunnel/58/b0/58b0f30ee4a5807102c51c5527b74490.webp' },
  { label: 'Manter a forma', image: 'https://video.musclemonster.fit/webfunnel/6b/da/6bdaeb797fa31b1067489bda14e3d202.png' },
  { label: 'Melhorar a flexibilidade', image: 'https://video.musclemonster.fit/webfunnel/de/71/de71e5997347228b2c612c082a7fed04.png' },
  { label: 'Não tenho certeza', image: '' },
];

const maleGoals: ImageOption[] = [
  { label: 'Perder peso', image: 'https://video.musclemonster.fit/webfunnel/59/99/59992456b7a891cf00da2b86812ef667.png' },
  { label: 'Ficar firme e tonificado', image: 'https://video.musclemonster.fit/webfunnel/2e/c0/2ec0cfaee8f7a02222a8c35470e3471a.png' },
  { label: 'Melhorar a flexibilidade', image: 'https://video.musclemonster.fit/webfunnel/1b/32/1b3285fd735add58c37c4eee9daa363c.png' },
  { label: 'Manter a forma', image: 'https://video.musclemonster.fit/webfunnel/2f/f1/2ff10109b85c365eba05c4bc30fd0e6b.png' },
  { label: 'Não tenho certeza', image: '' },
];

const femaleBodyTypes: ImageOption[] = [
  { label: 'Magra', image: 'https://video.musclemonster.fit/webfunnel/00/ae/00ae324ce21492a67fc65732e99631dc.png' },
  { label: 'Tonificada', image: 'https://video.musclemonster.fit/webfunnel/a5/1c/a51c0f0126b06d938b98cb56bc09828e.png' },
  { label: 'Curvilínea', image: 'https://video.musclemonster.fit/webfunnel/36/94/3694750f72bdc18872d6d7286c687fc6.png' },
  { label: 'Média', image: 'https://video.musclemonster.fit/webfunnel/58/64/58644a66c9cf8dd5ad4a9dec13c65bdf.png' },
];

const maleBodyTypes: ImageOption[] = [
  { label: 'Magro', image: 'https://video.musclemonster.fit/webfunnel/71/94/719417aff4027623cd603822cb060065.webp' },
  { label: 'Atlético', image: 'https://video.musclemonster.fit/webfunnel/f2/5e/f25e092694601837527e5983f13f754f.webp' },
  { label: 'Definido', image: 'https://video.musclemonster.fit/webfunnel/e9/b9/e9b97505ccdbcecec12c29ec345bc828.webp' },
  { label: 'Musculoso', image: 'https://video.musclemonster.fit/webfunnel/a1/87/a187ee800d089b9bfb15a3d95bc28ec9.webp' },
];

const targetZoneSets: Record<Gender, ZoneOption[]> = {
  male: [
    { id: 'armsShoulders', label: 'Braços e ombros' },
    { id: 'chest', label: 'Peito' },
    { id: 'abs', label: 'Abdômen' },
    { id: 'glutes', label: 'Glúteos' },
    { id: 'legs', label: 'Pernas' },
    { id: 'fullBody', label: 'Corpo inteiro' },
  ],
  female: [
    { id: 'armsShoulders', label: 'Braços e ombros' },
    { id: 'chest', label: 'Peito' },
    { id: 'abs', label: 'Abdômen' },
    { id: 'back', label: 'Costas altas e baixas' },
    { id: 'glutes', label: 'Glúteos' },
    { id: 'legs', label: 'Pernas' },
    { id: 'fullBodySlimming', label: 'Emagrecimento do corpo inteiro' },
  ],
};

const allZones: Record<Gender, ZoneId[]> = {
  male: ['armsShoulders', 'chest', 'abs', 'glutes', 'legs'],
  female: ['armsShoulders', 'chest', 'abs', 'back', 'glutes', 'legs'],
};

const lastShapeOptions: ImageOption[] = [
  { label: 'Menos de um ano atrás', image: 'https://video.musclemonster.fit/webfunnel/76/ea/76ead3cf1ee2ca92dd430d2474312d85.webp' },
  { label: 'De 1 a 2 anos atrás', image: 'https://video.musclemonster.fit/webfunnel/16/be/16be105f442a1d8d42e7892833e71cfa.webp' },
  { label: 'Mais de 3 anos atrás', image: 'https://video.musclemonster.fit/webfunnel/4f/92/4f921e3ae3af6e5fbc87d2bbcbaccda7.webp' },
  { label: 'Estou confiante com meu corpo', image: 'https://video.musclemonster.fit/webfunnel/0d/08/0d08a20a0281b5673b1b72683c534ee1.webp' },
  { label: 'Nunca estive', image: 'https://video.musclemonster.fit/webfunnel/bb/66/bb66e3663bb62107be735653c93ee7d1.webp' },
];

const bendOptions: ImageOption[] = [
  { label: 'Nem perto', image: 'https://video.musclemonster.fit/webfunnel/82/02/8202d29911e6eef1c196e1b3ef06c7c5.png' },
  { label: 'Quase, mas ainda não', image: 'https://video.musclemonster.fit/webfunnel/f0/b7/f0b7ffbe14f9c298db24d8c4bd29c6af.png' },
  { label: 'Consigo tocar os dedos dos pés', image: 'https://video.musclemonster.fit/webfunnel/b7/c0/b7c0461fe80fff8def2920c186445e71.png' },
];

const activityOptions: ImageOption[] = [
  { label: 'Sedentário', subtitle: 'Pouco ou nenhum exercício', image: '' },
  { label: 'Levemente ativo', subtitle: 'Exercício 1–2 dias por mês', image: '' },
  { label: 'Moderadamente ativo', subtitle: 'Exercício 1–2 dias por semana', image: '' },
  { label: 'Muito ativo', subtitle: 'Exercício 3–5 dias por semana', image: '' },
];

const focusOptions = [
  'Perda de peso',
  'Modelagem corporal',
  'Queima de gordura',
  'Aumento da libido',
  'Lifting facial',
  'Antienvelhecimento',
  'Alívio do estresse',
  'Melhora da flexibilidade',
  'Força',
  'Mais energia',
];

const sleepOptions: ImageOption[] = [
  { label: 'Ruim, não dormi bem', image: '' },
  { label: 'Razoável, acordei algumas vezes', image: '' },
  { label: 'Boa, mas poderia descansar mais', image: '' },
  { label: 'Ótima, acordei bem descansado', image: '' },
];

const diets: ImageOption[] = [
  { label: 'Vegetariana', subtitle: 'Exclui carne', image: 'https://video.musclemonster.fit/webfunnel/72/e3/72e3d0698ca017590b956870368df8b3.webp' },
  { label: 'Vegana', subtitle: 'Exclui todos os produtos de origem animal', image: 'https://video.musclemonster.fit/webfunnel/2b/ac/2bacfb7caacfc0f8224a444a3c63607f.png' },
  { label: 'Cetogênica', subtitle: 'Poucos carboidratos e muita gordura', image: 'https://video.musclemonster.fit/webfunnel/1f/30/1f308b1ea0d9c2eeacb603fed0441cff.png' },
  { label: 'Mediterrânea', subtitle: 'Rica em alimentos de origem vegetal', image: 'https://video.musclemonster.fit/webfunnel/ed/e5/ede53a9ee1d258fa702454f8b610f6ce.webp' },
  { label: 'Não', subtitle: 'Não sigo nenhuma dessas dietas', image: 'https://video.musclemonster.fit/webfunnel/35/a8/35a8e352ae551fd7422a645289a71d35.png' },
];

const chairImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/5b/81/5b81fc3e984c881eedda97c3452df3a7.webp',
  female: 'https://video.musclemonster.fit/webfunnel/51/6d/516d00ed764a9be27c94bf3125efa5a0.webp',
};

const targetImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/7e/cc/7eccfd1916ab6ea9384bf5ca708a30f7.webp',
  female: 'https://video.musclemonster.fit/webfunnel/5e/74/5e7431911ccdae6f799cdeb830dc5a1e.webp',
};

const aiImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/29/ff/29ff337fdf96112760ef6b6bf764a476.webp',
  female: 'https://video.musclemonster.fit/webfunnel/45/bc/45bceed2812e5874f739171495cc7cca.webp',
};

const sleepImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/3d/3d/3d3d4712bdf87ce8f55cdef77d69a8f5.webp',
  female: 'https://video.musclemonster.fit/webfunnel/13/54/13542298415ab325fe28bee178f7ee88.webp',
};

function Header({
  menuOpen,
  onMenuToggle,
  showBack,
  onBack,
  progress,
}: {
  menuOpen: boolean;
  onMenuToggle: () => void;
  showBack: boolean;
  onBack: () => void;
  progress?: number;
}) {
  return (
    <>
      <header className="quiz-header">
        {showBack && (
          <button className="back-button" type="button" aria-label="Voltar" onClick={onBack}>
            <ArrowLeft size={31} strokeWidth={1.8} />
          </button>
        )}
        <div className="brand" aria-label="Muscle Monster">
          <span className="brand-mark"><Accessibility size={28} strokeWidth={2.7} /></span>
          <span className="brand-name">Muscle Monster</span>
        </div>
        {progress !== undefined && (
          <div className="progress-count" aria-label={`Pergunta ${progress} de 22`}>
            <strong>{progress}</strong><span>/</span>22
          </div>
        )}
        <button className="menu-button" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={onMenuToggle}>
          {menuOpen ? <X size={31} strokeWidth={2.3} /> : <Menu size={31} strokeWidth={2.3} />}
        </button>
      </header>
      {progress !== undefined && <div className="progress-line"><span style={{ width: `${(progress / 22) * 100}%` }} /></div>}
    </>
  );
}

function LanguagePill() {
  return <div className="language-pill"><Globe2 size={17} strokeWidth={1.9} /><span>Português</span></div>;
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
    <section className="quiz-content view-enter">
      <h1>Tai Chi na Cadeira para Iniciantes</h1>
      <p className="question">DE ACORDO COM A SUA <strong>IDADE</strong></p>
      <LanguagePill />
      <div className="age-grid">
        {ageOptions.map((option) => (
          <button className="age-card" key={option.label} type="button" onClick={onSelect}>
            <span className="age-image-wrap"><img src={option.image} alt="" /></span>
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
    <section className="simple-screen view-enter">
      <LanguagePill />
      <div className="simple-card">
        <h1>Qual é o seu gênero?</h1>
        <div className="simple-options">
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
    <section className="feature-screen view-enter">
      <LanguagePill />
      <div className="feature-layout proof-layout">
        <div className="feature-copy centered-copy">
          <h1>{isFemale ? <>Mais de 10 milhões<br />de mulheres</> : <>Mais de 30 milhões<br />de homens</>}</h1>
          <p>{isFemale ? 'com mais de 50 anos já experimentaram o MuscleMonster®' : 'já começaram sua jornada de Tai Chi na Cadeira com a gente'}</p>
        </div>
        <img className="feature-image proof-image" src={chairImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" />
      </div>
      <ContinueButton onClick={onContinue} />
    </section>
  );
}

function WelcomeScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  return (
    <section className="feature-screen view-enter">
      <LanguagePill />
      <div className="feature-layout">
        <div className="feature-copy">
          <h1>Bem-vindo à sua jornada de Tai Chi na Cadeira!</h1>
          <p>Sem tapete, sem pulos — ideal para as articulações! Ative todos os músculos do corpo usando apenas uma cadeira.</p>
        </div>
        <img className="feature-image" src={chairImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" />
      </div>
      <ContinueButton onClick={onContinue} />
    </section>
  );
}

function GoalScreen({ gender, onSelect }: { gender: Gender; onSelect: () => void }) {
  const goals = gender === 'female' ? femaleGoals : maleGoals;
  return <ChoiceListScreen title="O que você quer alcançar?" options={goals} onSelect={onSelect} className="goal-list" />;
}

function TriedScreen({ onSelect }: { onSelect: (answer: TriedAnswer) => void }) {
  return (
    <section className="simple-screen view-enter">
      <LanguagePill />
      <div className="simple-card">
        <h1>Você já experimentou o Tai Chi na Cadeira?</h1>
        <div className="simple-options">
          <button type="button" onClick={() => onSelect('yes')}>Sim</button>
          <button type="button" onClick={() => onSelect('no')}>Não</button>
        </div>
      </div>
    </section>
  );
}

function TriedProofScreen({ answer, gender, onContinue }: { answer: TriedAnswer; gender: Gender; onContinue: () => void }) {
  const hasTried = answer === 'yes';
  return (
    <section className="feature-screen view-enter">
      <LanguagePill />
      <div className="feature-layout tried-layout">
        <div className="feature-copy">
          <h1>{hasTried ? <>Ótimo! Você já viu<br />como o Tai Chi na<br />Cadeira é incrível!</> : <>Confie em mim!<br />Vale a pena tentar.</>}</h1>
          <p>O Tai Chi na Cadeira ativa sua <strong>força sem esforço.</strong> Ele ajuda você a:</p>
          <ul className="benefit-list">
            <li>Melhorar a mobilidade sem forçar as articulações.</li>
            <li>Manter-se ativo com segurança.</li>
            <li>Transformar qualquer espaço em seu estúdio.</li>
          </ul>
        </div>
        <img className="feature-image" src={chairImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" />
      </div>
      <ContinueButton onClick={onContinue} />
    </section>
  );
}

function BodyTypeScreen({ gender, onSelect }: { gender: Gender; onSelect: () => void }) {
  const options = gender === 'female' ? femaleBodyTypes : maleBodyTypes;
  return <ChoiceListScreen title="Escolha o tipo de corpo que você deseja ter" options={options} onSelect={onSelect} className="body-type-list" />;
}

function BodyFigure({ gender, selectedZones }: { gender: Gender; selectedZones: ZoneId[] }) {
  const active = new Set(selectedZones);
  return (
    <div className={`body-figure ${gender}`}>
      <img src={targetImages[gender]} alt="Figura mostrando as áreas do corpo selecionadas" />
      <div className="zone-overlay" aria-hidden="true">
        {allZones[gender].map((zone) => <span key={zone} className={`zone-glow zone-${zone}${active.has(zone) ? ' active' : ''}`} />)}
      </div>
    </div>
  );
}

function TargetZonesScreen({ gender, selectedZones, onToggle, onContinue }: { gender: Gender; selectedZones: ZoneId[]; onToggle: (id: ZoneOption['id']) => void; onContinue: () => void }) {
  const options = targetZoneSets[gender];
  const fullId = gender === 'female' ? 'fullBodySlimming' : 'fullBody';
  const fullSelected = selectedZones.length === allZones[gender].length;
  return (
    <section className="target-screen view-enter">
      <LanguagePill />
      <h1>Escolha as áreas que você quer trabalhar</h1>
      <div className="target-layout">
        <BodyFigure gender={gender} selectedZones={selectedZones} />
        <div className="target-options">
          {options.map((option) => {
            const selected = option.id === fullId ? fullSelected : selectedZones.includes(option.id as ZoneId);
            return <button key={option.id} className={`target-option${selected ? ' selected' : ''}`} type="button" aria-pressed={selected} onClick={() => onToggle(option.id)}>{option.label}</button>;
          })}
        </div>
      </div>
      <ContinueButton onClick={onContinue} />
    </section>
  );
}

function ChairIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  return (
    <section className="feature-screen intro-screen view-enter">
      <LanguagePill />
      <div className="feature-layout">
        <div className="feature-copy">
          <h1>Seu corpo ideal começa com uma cadeira — sem esforço!</h1>
          <p>O Tai Chi na Cadeira ajuda a queimar gordura de forma gentil e a fortalecer o corpo com baixo impacto, permitindo que você avance com segurança em direção aos seus objetivos. Cada movimento sentado respeita o seu corpo enquanto entrega resultados reais.</p>
        </div>
        <img className="feature-image intro-image" src={chairImages[gender]} alt="Pessoa fazendo Tai Chi sentada" />
      </div>
      <ContinueButton onClick={onContinue} />
    </section>
  );
}

function ChoiceListScreen({ title, options, onSelect, className = '' }: { title: string; options: ImageOption[]; onSelect: (label: string) => void; className?: string }) {
  return (
    <section className={`choice-screen view-enter ${className}`}>
      <LanguagePill />
      <h1>{title}</h1>
      <div className="choice-list">
        {options.map((option) => (
          <button className={`choice-card${option.image ? ' with-image' : ''}`} key={option.label} type="button" onClick={() => onSelect(option.label)}>
            <span className="choice-text"><strong>{option.label}</strong>{option.subtitle && <small>{option.subtitle}</small>}</span>
            {option.image && <img src={option.image} alt="" aria-hidden="true" />}
          </button>
        ))}
      </div>
    </section>
  );
}

function FeatureImageQuestion({ gender, title, image, onSelect }: { gender: Gender; title: string; image: string; onSelect: (label: string) => void }) {
  return (
    <section className="split-question view-enter">
      <LanguagePill />
      <h1>{title}</h1>
      <div className="split-question-layout">
        <img src={image} alt="Pessoa representando a pergunta" />
        <div className="choice-list split-choice-list">
          {(gender === 'female' ? sleepOptions : sleepOptions).map((option) => (
            <button className="choice-card" key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="choice-text"><strong>{option.label}</strong></span></button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FocusScreen({ selected, onToggle, onContinue }: { selected: string[]; onToggle: (label: string) => void; onContinue: () => void }) {
  return (
    <section className="choice-screen focus-screen view-enter">
      <LanguagePill />
      <h1>Escolha o seu foco</h1>
      <div className="focus-grid">
        {focusOptions.map((option) => {
          const isSelected = selected.includes(option);
          return <button className={`focus-option${isSelected ? ' selected' : ''}`} key={option} type="button" aria-pressed={isSelected} onClick={() => onToggle(option)}>{option}</button>;
        })}
      </div>
      <ContinueButton onClick={onContinue} disabled={selected.length === 0} />
    </section>
  );
}

function DietScreen({ selected, onSelect, onContinue }: { selected: string | null; onSelect: (label: string) => void; onContinue: () => void }) {
  return (
    <section className="choice-screen diet-screen view-enter">
      <LanguagePill />
      <h1>Você segue alguma destas dietas?</h1>
      <div className="choice-list">
        {diets.map((diet) => (
          <button className={`choice-card diet-card${selected === diet.label ? ' selected' : ''}`} key={diet.label} type="button" aria-pressed={selected === diet.label} onClick={() => onSelect(diet.label)}>
            <span className="choice-text"><strong>{diet.label}</strong><small>{diet.subtitle}</small></span>
            <img src={diet.image} alt="" aria-hidden="true" />
          </button>
        ))}
      </div>
      <ContinueButton onClick={onContinue} disabled={!selected} />
    </section>
  );
}

function AiIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  return (
    <section className="feature-screen intro-screen view-enter">
      <LanguagePill />
      <div className="feature-layout">
        <div className="feature-copy">
          <h1>Tenha resultados impressionantes em apenas 15 minutos por dia!</h1>
          <p>Como seu parceiro fitness com inteligência artificial, otimizamos continuamente os seus treinos com base no seu desempenho e na evolução dos seus objetivos.</p>
        </div>
        <img className="feature-image intro-image" src={aiImages[gender]} alt="Pessoa se exercitando" />
      </div>
      <ContinueButton onClick={onContinue} />
    </section>
  );
}

function ContinueButton({ onClick, disabled = false }: { onClick: () => void; disabled?: boolean }) {
  return <button className="continue-button" type="button" onClick={onClick} disabled={disabled}>Continuar</button>;
}

function LegalFooter() {
  return (
    <footer className="quiz-footer">
      <p className="consent"><span className="consent-box"><Check size={12} strokeWidth={2.4} /></span><span>Ao continuar, você concorda com os nossos <a href="#termos">Termos de Uso</a> e <a href="#privacidade">Política de Privacidade</a>.</span></p>
      <p className="review-copy">Leia antes de continuar</p>
      <p className="copyright">Copyright © 2026 Muscle Monster. Todos os direitos reservados.</p>
    </footer>
  );
}

function App() {
  const [screen, setScreen] = useState<Screen>('age');
  const [gender, setGender] = useState<Gender>('female');
  const [triedAnswer, setTriedAnswer] = useState<TriedAnswer>('no');
  const [targetZones, setTargetZones] = useState<ZoneId[]>([]);
  const [focus, setFocus] = useState<string[]>([]);
  const [diet, setDiet] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const progressByScreen: Partial<Record<Screen, number>> = {
    gender: 1,
    goal: 2,
    tried: 4,
    'body-type': 7,
    'target-zones': 10,
    'best-shape': 11,
    bends: 12,
    activity: 13,
    focus: 15,
    sleep: 16,
    diets: 17,
  };

  const goBack = () => {
    const previous: Partial<Record<Screen, Screen>> = {
      gender: 'age',
      'gender-proof': 'gender',
      welcome: 'gender-proof',
      goal: 'welcome',
      tried: 'goal',
      'tried-yes': 'tried',
      'tried-no': 'tried',
      'body-type': triedAnswer === 'yes' ? 'tried-yes' : 'tried-no',
      'target-zones': 'body-type',
      'chair-intro': 'target-zones',
      'best-shape': 'chair-intro',
      bends: 'best-shape',
      activity: 'bends',
      'ai-intro': 'activity',
      focus: 'ai-intro',
      sleep: 'focus',
      diets: 'sleep',
      complete: 'diets',
    };
    const next = previous[screen];
    if (next) setScreen(next);
  };

  const selectGender = (answer: Gender | 'prefer-not-to-say') => {
    setGender(answer === 'male' ? 'male' : 'female');
    setScreen('gender-proof');
  };

  const toggleTargetZone = (id: ZoneOption['id']) => {
    const zones = allZones[gender];
    const fullId = gender === 'female' ? 'fullBodySlimming' : 'fullBody';
    if (id === fullId) {
      setTargetZones((current) => current.length === zones.length ? [] : zones);
      return;
    }
    const zone = id as ZoneId;
    setTargetZones((current) => current.includes(zone) ? current.filter((item) => item !== zone) : [...current, zone]);
  };

  const toggleFocus = (label: string) => {
    setFocus((current) => current.includes(label) ? current.filter((item) => item !== label) : [...current, label]);
  };

  const goHome = () => {
    setScreen('age');
    setMenuOpen(false);
  };

  return (
    <main className={`quiz-page screen-${screen}`}>
      <Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} showBack={screen !== 'age'} onBack={goBack} progress={progressByScreen[screen]} />
      {menuOpen && <MenuPanel onClose={() => setMenuOpen(false)} onHome={goHome} />}
      {screen === 'age' && <AgeScreen onSelect={() => setScreen('gender')} />}
      {screen === 'gender' && <GenderScreen onSelect={selectGender} />}
      {screen === 'gender-proof' && <ProofScreen gender={gender} onContinue={() => setScreen('welcome')} />}
      {screen === 'welcome' && <WelcomeScreen gender={gender} onContinue={() => setScreen('goal')} />}
      {screen === 'goal' && <GoalScreen gender={gender} onSelect={() => setScreen('tried')} />}
      {screen === 'tried' && <TriedScreen onSelect={(answer) => { setTriedAnswer(answer); setScreen(answer === 'yes' ? 'tried-yes' : 'tried-no'); }} />}
      {(screen === 'tried-yes' || screen === 'tried-no') && <TriedProofScreen answer={triedAnswer} gender={gender} onContinue={() => setScreen('body-type')} />}
      {screen === 'body-type' && <BodyTypeScreen gender={gender} onSelect={() => setScreen('target-zones')} />}
      {screen === 'target-zones' && <TargetZonesScreen gender={gender} selectedZones={targetZones} onToggle={toggleTargetZone} onContinue={() => setScreen('chair-intro')} />}
      {screen === 'chair-intro' && <ChairIntroScreen gender={gender} onContinue={() => setScreen('best-shape')} />}
      {screen === 'best-shape' && <ChoiceListScreen title="Há quanto tempo você esteve na melhor forma da sua vida?" options={lastShapeOptions} onSelect={() => setScreen('bends')} />}
      {screen === 'bends' && <ChoiceListScreen title="Até onde você consegue fazer uma flexão sentada para frente?" options={bendOptions} onSelect={() => setScreen('activity')} />}
      {screen === 'activity' && <ChoiceListScreen title="Qual é o seu nível de atividade?" options={activityOptions} onSelect={() => setScreen('ai-intro')} className="activity-screen" />}
      {screen === 'ai-intro' && <AiIntroScreen gender={gender} onContinue={() => setScreen('focus')} />}
      {screen === 'focus' && <FocusScreen selected={focus} onToggle={toggleFocus} onContinue={() => setScreen('sleep')} />}
      {screen === 'sleep' && <FeatureImageQuestion gender={gender} title="Como está o seu sono?" image={sleepImages[gender]} onSelect={() => setScreen('diets')} />}
      {screen === 'diets' && <DietScreen selected={diet} onSelect={setDiet} onContinue={() => setScreen('complete')} />}
      {screen === 'complete' && <CompleteScreen onRestart={goHome} />}
      {screen !== 'age' && <button className="help-button" type="button" aria-label="Abrir ajuda"><CircleHelp size={18} strokeWidth={2.1} /><span>Ajuda</span></button>}
    </main>
  );
}

function CompleteScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <section className="complete-screen view-enter">
      <LanguagePill />
      <div className="complete-card"><span className="complete-mark"><Check size={34} /></span><h1>Seu plano personalizado está pronto!</h1><p>Suas respostas ajudam a montar uma jornada de Tai Chi na Cadeira feita para você.</p><ContinueButton onClick={onRestart} /></div>
    </section>
  );
}

export default App;
