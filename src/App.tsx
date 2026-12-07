import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Accessibility, ArrowLeft, Check, CircleHelp, Globe2, Menu, X } from 'lucide-react';

type Gender = 'female' | 'male';
type TriedAnswer = 'yes' | 'no';
type Screen =
  | 'age' | 'gender' | 'gender-proof' | 'welcome' | 'goal' | 'tried' | 'tried-yes' | 'tried-no'
  | 'body-type' | 'target-zones' | 'chair-intro' | 'best-shape' | 'bends' | 'activity' | 'ai-intro'
  | 'focus' | 'sleep' | 'diets' | 'height' | 'weight' | 'dream-weight' | 'age-input' | 'goal-now'
  | 'profile-summary' | 'occasion' | 'event-date' | 'plan' | 'analyzing' | 'app-promo' | 'complete';

type ImageOption = { label: string; image: string; subtitle?: string };
type ZoneId = 'armsShoulders' | 'chest' | 'abs' | 'back' | 'glutes' | 'legs';
type ZoneOption = { id: ZoneId | 'fullBody' | 'fullBodySlimming'; label: string };
type BmiCategory = 'underweight' | 'normal' | 'overweight';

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
    { id: 'armsShoulders', label: 'Braços e ombros' }, { id: 'chest', label: 'Peito' },
    { id: 'abs', label: 'Abdômen' }, { id: 'glutes', label: 'Glúteos' },
    { id: 'legs', label: 'Pernas' }, { id: 'fullBody', label: 'Corpo inteiro' },
  ],
  female: [
    { id: 'armsShoulders', label: 'Braços e ombros' }, { id: 'chest', label: 'Peito' },
    { id: 'abs', label: 'Abdômen' }, { id: 'back', label: 'Costas altas e baixas' },
    { id: 'glutes', label: 'Glúteos' }, { id: 'legs', label: 'Pernas' },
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

const focusOptions = ['Perda de peso', 'Modelagem corporal', 'Queima de gordura', 'Aumento da libido', 'Lifting facial', 'Antienvelhecimento', 'Alívio do estresse', 'Melhora da flexibilidade', 'Força', 'Mais energia'];

const sleepOptions: ImageOption[] = [
  { label: 'Ruim, não dormi bem', image: '' }, { label: 'Razoável, acordei algumas vezes', image: '' },
  { label: 'Boa, mas poderia descansar mais', image: '' }, { label: 'Ótima, acordei bem descansado', image: '' },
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
const goalNowImage = 'https://video.musclemonster.fit/webfunnel/40/43/4043d7efffeef84519170af7bd38556d.webp';
const summaryImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/4b/9a/4b9acb3e724278a060951b88a293ad54.webp',
  female: 'https://video.musclemonster.fit/webfunnel/15/35/15353c137a6ede9933706e048b65459d.webp',
};
const fitnessImage = 'https://dailyyogaappimage.dailyyoga.com/69/f0/69f0fe8d17c39776ef58a58f9c0f27b1.png';
const targetImage = 'https://dailyyogaappimage.dailyyoga.com/6d/ae/6dae2350b9fbd482d7519ffa57cc04ad.png';
const ageGroupImage = 'https://dailyyogaappimage.dailyyoga.com/9b/29/9b2988d84c54169e002aa939dfe0ac2e.png';
const thumbsUpImage = 'https://dailyyogaappimage.dailyyoga.com/25/95/259574cf942225e2648fb9731a9d93c2.webp';
const analysisFeaturedImage = 'https://video.musclemonster.fit/webfunnel/41/f3/41f3376aa522ea0bf768666a16a0be6d.webp';
const promoImage = 'https://video.musclemonster.fit/webfunnel/f3/36/f33696599f0c1478b8efea33bc24df18.webp';
const numberOneImage = 'https://dailyyogaappimage.dailyyoga.com/f4/19/f419ac69a96fe3a554b3360805821dff.png?w=246&h=141';
const analysisImages = [
  'https://video.musclemonster.fit/webfunnel/51/6d/516d00ed764a9be27c94bf3125efa5a0.webp',
  'https://video.musclemonster.fit/webfunnel/5b/81/5b81fc3e984c881eedda97c3452df3a7.webp',
  'https://video.musclemonster.fit/webfunnel/59/99/59992456b7a891cf00da2b86812ef667.png',
  'https://video.musclemonster.fit/webfunnel/2e/c0/2ec0cfaee8f7a02222a8c35470e3471a.png',
  'https://video.musclemonster.fit/webfunnel/29/ff/29ff337fdf96112760ef6b6bf764a476.webp',
  'https://video.musclemonster.fit/webfunnel/45/bc/45bceed2812e5874f739171495cc7cca.webp',
  'https://video.musclemonster.fit/webfunnel/3d/3d/3d3d4712bdf87ce8f55cdef77d69a8f5.webp',
  'https://video.musclemonster.fit/webfunnel/13/54/13542298415ab325fe28bee178f7ee88.webp',
  'https://video.musclemonster.fit/webfunnel/7e/cc/7eccfd1916ab6ea9384bf5ca708a30f7.webp',
];

const occasionOptions: ImageOption[] = [
  { label: 'Férias', image: 'https://video.musclemonster.fit/webfunnel/3d/59/3d59d7651d71b70a5fc39514a10d4554.webp' },
  { label: 'Casamento', image: 'https://video.musclemonster.fit/webfunnel/81/50/8150fada6928d17016ccc2291a540262.webp' },
  { label: 'Evento esportivo', image: 'https://video.musclemonster.fit/webfunnel/75/dd/75dd88494df655787befff02f312a6d3.webp' },
  { label: 'Viagem à praia', image: 'https://video.musclemonster.fit/webfunnel/50/10/501039eb65f79aeabdd4b0d17718dc54.webp' },
  { label: 'Reencontro', image: 'https://video.musclemonster.fit/webfunnel/dd/3e/dd3e10a6c058f39b48fa975edde836f2.webp' },
  { label: 'Evento familiar', image: 'https://video.musclemonster.fit/webfunnel/41/00/4100ffc889feabca74cad9cf91a8c999.webp' },
  { label: 'Outro', image: 'https://video.musclemonster.fit/webfunnel/32/de/32dea22e2f34659059bf7d2eb7542860.webp' },
  { label: 'Não', image: 'https://video.musclemonster.fit/webfunnel/c1/f3/c1f3d16d65138b7b130516357d2339d7.webp' },
];

const bmiMessages: Record<BmiCategory, string> = {
  underweight: 'De acordo com os NIH, estar abaixo do peso pode aumentar o risco de imunidade fraca e osteoporose. Você pode focar em melhorar a força e a vitalidade.',
  normal: 'De acordo com a OMS, manter um IMC normal está ligado a uma vida mais longa e a uma melhor saúde geral. Continue assim!',
  overweight: 'De acordo com o CDC, estar acima do peso aumenta o risco de doenças cardiovasculares. Você pode focar em um gerenciamento saudável do peso.',
};

function Header({ menuOpen, onMenuToggle, showBack, onBack, progress }: { menuOpen: boolean; onMenuToggle: () => void; showBack: boolean; onBack: () => void; progress?: number }) {
  return <>
    <header className="quiz-header">
      {showBack && <button className="back-button" type="button" aria-label="Voltar" onClick={onBack}><ArrowLeft size={31} strokeWidth={1.8} /></button>}
      <div className="brand" aria-label="Muscle Monster"><span className="brand-mark"><Accessibility size={28} strokeWidth={2.7} /></span><span className="brand-name">Muscle Monster</span></div>
      {progress !== undefined && <div className="progress-count" aria-label={`Pergunta ${progress} de 22`}><strong>{progress}</strong><span>/</span>22</div>}
      <button className="menu-button" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={onMenuToggle}>{menuOpen ? <X size={31} strokeWidth={2.3} /> : <Menu size={31} strokeWidth={2.3} />}</button>
    </header>
    {progress !== undefined && <div className="progress-line"><span style={{ width: `${(progress / 22) * 100}%` }} /></div>}
  </>;
}

function LanguagePill() { return <div className="language-pill"><Globe2 size={17} strokeWidth={1.9} /><span>Português</span></div>; }
function MenuPanel({ onClose, onHome }: { onClose: () => void; onHome: () => void }) { return <div className="menu-panel"><button type="button" onClick={onHome}>Início</button><button type="button" onClick={onClose}>Termos de uso</button><button type="button" onClick={onClose}>Política de privacidade</button></div>; }
function ContinueButton({ onClick, disabled = false }: { onClick: () => void; disabled?: boolean }) { return <button className="continue-button" type="button" onClick={onClick} disabled={disabled}>Continuar</button>; }

function AgeScreen({ onSelect }: { onSelect: (label: string) => void }) {
  return <section className="quiz-content view-enter"><h1>Tai Chi na Cadeira para Iniciantes</h1><p className="question">DE ACORDO COM A SUA <strong>IDADE</strong></p><LanguagePill /><div className="age-grid">{ageOptions.map((option) => <button className="age-card" key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="age-image-wrap"><img src={option.image} alt="" /></span><span className="age-label">{option.label}</span></button>)}</div><LegalFooter /></section>;
}

function GenderScreen({ onSelect }: { onSelect: (gender: Gender | 'prefer-not-to-say') => void }) {
  return <section className="simple-screen view-enter"><LanguagePill /><div className="simple-card"><h1>Qual é o seu gênero?</h1><div className="simple-options"><button type="button" onClick={() => onSelect('female')}>Feminino</button><button type="button" onClick={() => onSelect('male')}>Masculino</button><button type="button" onClick={() => onSelect('prefer-not-to-say')}>Prefiro não informar</button></div></div></section>;
}

function ProofScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  const isFemale = gender === 'female';
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout proof-layout"><div className="feature-copy centered-copy"><h1>{isFemale ? <>Mais de 10 milhões<br />de mulheres</> : <>Mais de 30 milhões<br />de homens</>}</h1><p>{isFemale ? 'com mais de 50 anos já experimentaram o MuscleMonster®' : 'já começaram sua jornada de Tai Chi na Cadeira com a gente'}</p></div><img className="feature-image proof-image" src={chairImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function WelcomeScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Bem-vindo à sua jornada de Tai Chi na Cadeira!</h1><p>Sem tapete, sem pulos — ideal para as articulações! Ative todos os músculos do corpo usando apenas uma cadeira.</p></div><img className="feature-image" src={chairImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function GoalScreen({ gender, onSelect }: { gender: Gender; onSelect: () => void }) { return <ChoiceListScreen title="O que você quer alcançar?" options={gender === 'female' ? femaleGoals : maleGoals} onSelect={onSelect} className="goal-list" />; }
function TriedScreen({ onSelect }: { onSelect: (answer: TriedAnswer) => void }) { return <section className="simple-screen view-enter"><LanguagePill /><div className="simple-card"><h1>Você já experimentou o Tai Chi na Cadeira?</h1><div className="simple-options"><button type="button" onClick={() => onSelect('yes')}>Sim</button><button type="button" onClick={() => onSelect('no')}>Não</button></div></div></section>; }

function TriedProofScreen({ answer, gender, onContinue }: { answer: TriedAnswer; gender: Gender; onContinue: () => void }) {
  const hasTried = answer === 'yes';
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout tried-layout"><div className="feature-copy"><h1>{hasTried ? <>Ótimo! Você já viu<br />como o Tai Chi na<br />Cadeira é incrível!</> : <>Confie em mim!<br />Vale a pena tentar.</>}</h1><p>O Tai Chi na Cadeira ativa sua <strong>força sem esforço.</strong> Ele ajuda você a:</p><ul className="benefit-list"><li>Melhorar a mobilidade sem forçar as articulações.</li><li>Manter-se ativo com segurança.</li><li>Transformar qualquer espaço em seu estúdio.</li></ul></div><img className="feature-image" src={chairImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function BodyTypeScreen({ gender, onSelect }: { gender: Gender; onSelect: (label: string) => void }) { return <ChoiceListScreen title="Escolha o tipo de corpo que você deseja ter" options={gender === 'female' ? femaleBodyTypes : maleBodyTypes} onSelect={onSelect} className="body-type-list" />; }

function BodyFigure({ gender, selectedZones }: { gender: Gender; selectedZones: ZoneId[] }) {
  const active = new Set(selectedZones);
  return <div className={`body-figure ${gender}`}><img src={targetImages[gender]} alt="Figura mostrando as áreas do corpo selecionadas" /><div className="zone-overlay" aria-hidden="true">{allZones[gender].map((zone) => <span key={zone} className={`zone-glow zone-${zone}${active.has(zone) ? ' active' : ''}`} />)}</div></div>;
}

function TargetZonesScreen({ gender, selectedZones, onToggle, onContinue }: { gender: Gender; selectedZones: ZoneId[]; onToggle: (id: ZoneOption['id']) => void; onContinue: () => void }) {
  const options = targetZoneSets[gender];
  const fullId = gender === 'female' ? 'fullBodySlimming' : 'fullBody';
  const fullSelected = selectedZones.length === allZones[gender].length;
  return <section className="target-screen view-enter"><LanguagePill /><h1>Escolha as áreas que você quer trabalhar</h1><div className="target-layout"><BodyFigure gender={gender} selectedZones={selectedZones} /><div className="target-options">{options.map((option) => { const selected = option.id === fullId ? fullSelected : selectedZones.includes(option.id as ZoneId); return <button key={option.id} className={`target-option${selected ? ' selected' : ''}`} type="button" aria-pressed={selected} onClick={() => onToggle(option.id)}>{option.label}</button>; })}</div></div><ContinueButton onClick={onContinue} disabled={selectedZones.length === 0} /></section>;
}

function ChairIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Seu corpo ideal começa com uma cadeira — sem esforço!</h1><p>O Tai Chi na Cadeira ajuda a queimar gordura de forma gentil e a fortalecer o corpo com baixo impacto, permitindo que você avance com segurança em direção aos seus objetivos. Cada movimento sentado respeita o seu corpo enquanto entrega resultados reais.</p></div><img className="feature-image intro-image" src={chairImages[gender]} alt="Pessoa fazendo Tai Chi sentada" /></div><ContinueButton onClick={onContinue} /></section>; }

function ChoiceListScreen({ title, options, onSelect, className = '' }: { title: string; options: ImageOption[]; onSelect: (label: string) => void; className?: string }) {
  return <section className={`choice-screen view-enter ${className}`}><LanguagePill /><h1>{title}</h1><div className="choice-list">{options.map((option) => <button className={`choice-card${option.image ? ' with-image' : ''}`} key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="choice-text"><strong>{option.label}</strong>{option.subtitle && <small>{option.subtitle}</small>}</span>{option.image && <img src={option.image} alt="" aria-hidden="true" />}</button>)}</div></section>;
}

function FeatureImageQuestion({ title, image, options, onSelect }: { title: string; image: string; options: ImageOption[]; onSelect: (label: string) => void }) {
  return <section className="split-question view-enter"><LanguagePill /><h1>{title}</h1><div className="split-question-layout"><img src={image} alt="Pessoa representando a pergunta" /><div className="choice-list split-choice-list">{options.map((option) => <button className="choice-card" key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="choice-text"><strong>{option.label}</strong></span></button>)}</div></div></section>;
}

function FocusScreen({ selected, onToggle, onContinue }: { selected: string[]; onToggle: (label: string) => void; onContinue: () => void }) {
  return <section className="choice-screen focus-screen view-enter"><LanguagePill /><h1>Escolha o seu foco</h1><div className="focus-grid">{focusOptions.map((option) => { const isSelected = selected.includes(option); return <button className={`focus-option${isSelected ? ' selected' : ''}`} key={option} type="button" aria-pressed={isSelected} onClick={() => onToggle(option)}>{option}</button>; })}</div><ContinueButton onClick={onContinue} disabled={selected.length === 0} /></section>;
}

function DietScreen({ onSelect }: { onSelect: (label: string) => void }) { return <section className="choice-screen diet-screen view-enter"><LanguagePill /><h1>Você segue alguma destas dietas?</h1><div className="choice-list">{diets.map((diet) => <button className="choice-card diet-card" key={diet.label} type="button" onClick={() => onSelect(diet.label)}><span className="choice-text"><strong>{diet.label}</strong><small>{diet.subtitle}</small></span><img src={diet.image} alt="" aria-hidden="true" /></button>)}</div></section>; }

function UnitToggle({ first, second }: { first: string; second: string }) { return <div className="unit-toggle" aria-label={`Unidade em ${second}`}><span>{first}</span><strong>{second}</strong></div>; }

function MeasureInfoCard({ title, children, variant = 'info', image }: { title: string; children: ReactNode; variant?: 'info' | 'goal'; image?: string }) {
  return <div className={`measure-info-card ${variant}`} role="status"><span className="measure-info-icon">{image ? <img className="measure-info-image" src={image} alt="" /> : <CircleHelp size={17} strokeWidth={2.4} />}</span><div><strong>{title}</strong><p>{children}</p></div></div>;
}

function NumberInputScreen({ question, unit, unitToggle, value, onChange, min, max, helper, info, onContinue, buttonAtBottom = false, className = '' }: { question: string; unit: string; unitToggle: [string, string]; value: string; onChange: (value: string) => void; min: number; max: number; helper: string; info?: ReactNode; onContinue: () => void; buttonAtBottom?: boolean; className?: string }) {
  const numeric = Number(value);
  const isValid = value !== '' && Number.isFinite(numeric) && numeric >= min && numeric <= max;
  return <section className={`choice-screen measure-screen ${buttonAtBottom ? 'measure-bottom-button' : ''} ${className} view-enter`}><LanguagePill /><h1>{question}</h1>{unitToggle[0] && <UnitToggle first={unitToggle[0]} second={unitToggle[1]} />}<div className="measure-input-wrap"><input className="measure-input" type="number" inputMode="numeric" min={min} max={max} placeholder="0" value={value} onChange={(event) => onChange(event.target.value)} aria-label={question} /><span className="measure-unit">{unit}</span></div>{helper && <p className="measure-helper">{helper}</p>}{info}<ContinueButton onClick={onContinue} disabled={!isValid} /></section>;
}

function HeightScreen({ height, onChange, onContinue }: { height: string; onChange: (value: string) => void; onContinue: () => void }) { return <NumberInputScreen question="Qual é a sua altura?" unit="cm" unitToggle={['FT', 'CM']} value={height} onChange={onChange} min={90} max={243} helper="Insira um valor de 90 cm a 243 cm" info={<MeasureInfoCard title="Calculando seu índice de massa corporal (IMC)">O IMC é uma ferramenta comum para avaliar o risco de diversos problemas de saúde.</MeasureInfoCard>} onContinue={onContinue} />; }
function getBmiCategory(bmi: number): BmiCategory { if (bmi < 18.5) return 'underweight'; if (bmi < 25) return 'normal'; return 'overweight'; }

function BmiCard({ bmi }: { bmi: number }) {
  const category = getBmiCategory(bmi);
  const marker = Math.min(96, Math.max(4, ((bmi - 12) / 28) * 100));
  const labels: Record<BmiCategory, string> = { underweight: 'Abaixo do peso', normal: 'Normal', overweight: 'Acima do peso' };
  return <div className="bmi-card" role="status"><div className="bmi-card-header"><strong>Seu IMC:</strong><span className={`bmi-status ${category}`}>{labels[category]}</span></div><div className="bmi-meter"><span className="bmi-marker" style={{ left: `${marker}%` }}>{bmi.toFixed(1)}</span></div><div className="bmi-labels"><span>Abaixo do peso</span><span>Normal</span><span>Acima do peso</span></div><p>{bmiMessages[category]}</p></div>;
}

function WeightScreen({ weight, onChange, height, onContinue }: { weight: string; onChange: (value: string) => void; height: string; onContinue: () => void }) {
  const numeric = Number(weight);
  const heightM = Number(height) / 100;
  const bmi = Number.isFinite(numeric) && numeric > 0 && heightM > 0 ? numeric / (heightM * heightM) : 0;
  const showCard = numeric >= 25 && numeric <= 300 && heightM >= 0.9;
  return <NumberInputScreen question="Qual é o seu peso atual?" unit="kg" unitToggle={['LB', 'KG']} value={weight} onChange={onChange} min={25} max={300} helper="Insira um valor de 25 kg a 300 kg" info={showCard ? <BmiCard bmi={bmi} /> : undefined} onContinue={onContinue} buttonAtBottom />;
}

function DreamWeightScreen({ dreamWeight, onChange, currentWeight, onContinue }: { dreamWeight: string; onChange: (value: string) => void; currentWeight: string; onContinue: () => void }) {
  const current = Number(currentWeight);
  const dream = Number(dreamWeight);
  const showCard = Number.isFinite(dream) && dream >= 25 && dream <= 300 && Number.isFinite(current) && current > 0;
  const percent = showCard ? Math.round(((current - dream) / current) * 100) : 0;
  const isLoss = percent >= 0;
  return <NumberInputScreen question="Qual é o seu peso desejado?" unit="kg" unitToggle={['LB', 'KG']} value={dreamWeight} onChange={onChange} min={25} max={300} helper="Insira um valor de 25 kg a 300 kg" info={showCard ? <MeasureInfoCard title={isLoss ? 'Objetivo desafiador:' : 'Objetivo possível:'} variant="goal" image={thumbsUpImage}>{isLoss ? <>Você perderá <strong>{Math.abs(percent)}% do seu peso.</strong></> : <>Você ganhará <strong>{Math.abs(percent)}% do seu peso.</strong></>}<br />Alcançar esse objetivo exige disciplina, alimentação saudável e bons hábitos.<br />Isso pode reduzir riscos à saúde e melhorar seu condicionamento.</MeasureInfoCard> : undefined} onContinue={onContinue} buttonAtBottom />;
}

function AgeInputScreen({ age, onChange, onContinue }: { age: string; onChange: (value: string) => void; onContinue: () => void }) { return <NumberInputScreen question="Qual é a sua idade?" unit="" unitToggle={['', '']} value={age} onChange={onChange} min={13} max={100} helper="" info={<MeasureInfoCard title="Pedimos sua idade para personalizar seu plano.">Vamos personalizar um plano de treino adequado à sua faixa etária.</MeasureInfoCard>} onContinue={onContinue} className="age-input-screen" />; }

function ProfileSummaryScreen({ gender, ageGroup, bodyType, activity, height, weight, onContinue }: { gender: Gender; ageGroup: string; bodyType: string; activity: string; height: string; weight: string; onContinue: () => void }) {
  const heightM = Number(height) / 100;
  const bmi = Number(weight) / (heightM * heightM);
  const category = getBmiCategory(bmi);
  const bmiText = category === 'normal' ? 'Bom começo para seus objetivos fitness. Com hábitos consistentes, você pode construir um corpo mais forte e saudável.' : 'Um IMC pouco saudável pode aumentar riscos à saúde. Um plano consistente pode ajudar você a melhorar sua condição física.';
  const shapeOptions = gender === 'female' ? femaleBodyTypes : maleBodyTypes;
  const selectedShape = shapeOptions.find((option) => option.label === bodyType)?.image;
  const profileImage = selectedShape || summaryImages[gender];
  return <section className="profile-summary-screen view-enter"><LanguagePill /><h1>Aqui está o resumo do seu perfil de saúde</h1><div className="profile-summary-layout"><div className="profile-summary-card"><div className="profile-person"><img src={profileImage} alt="Pessoa representando seu perfil" /></div><div className="profile-facts"><div className="profile-fact"><img src={fitnessImage} alt="" /><span><small>Nível de atividade</small><strong>{activity || 'Moderadamente ativo'}</strong></span></div><div className="profile-fact"><img src={targetImage} alt="" /><span><small>Tipo físico</small><strong>{bodyType || 'Personalizado'}</strong></span></div><div className="profile-fact"><img src={ageGroupImage} alt="" /><span><small>Faixa etária</small><strong>{ageGroup || 'Sua faixa etária'}</strong></span></div></div></div><div className="profile-bmi-card"><h2>Índice de Massa Corporal (IMC)</h2><strong className="profile-bmi-value">Você — {Number.isFinite(bmi) ? bmi.toFixed(1) : '—'}</strong><p className="profile-bmi-normal">Normal — 21,5</p><div className="profile-bmi-meter"><span className={`profile-bmi-marker ${category}`} style={{ left: `${Math.min(96, Math.max(4, ((bmi - 12) / 28) * 100))}%` }} /></div><div className="profile-bmi-labels"><span>BAIXO</span><span>NORMAL</span><span>OBESO</span></div><div className={`profile-risk-card ${category}`}><strong>{category === 'normal' ? 'Bom começo para seus objetivos fitness' : 'Riscos de um IMC pouco saudável'}</strong><p>{bmiText}</p></div></div></div><ContinueButton onClick={onContinue} /></section>;
}

function OccasionScreen({ onSelect }: { onSelect: (label: string) => void }) { return <section className="occasion-screen choice-screen view-enter"><LanguagePill /><h1>Existe alguma ocasião especial se aproximando?</h1><p className="occasion-subtitle">Com motivação, seus objetivos ficarão mais fáceis de alcançar.</p><div className="occasion-list">{occasionOptions.map((option) => <button className="choice-card occasion-card" key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="choice-text"><strong>{option.label}</strong></span><img src={option.image} alt="" aria-hidden="true" /></button>)}</div></section>; }

function EventDateScreen({ value, onChange, onContinue, onSkip }: { value: string; onChange: (value: string) => void; onContinue: () => void; onSkip: () => void }) {
  const formattedDate = value ? new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${value}T12:00:00`)) : 'Selecione uma data';
  return <section className="event-date-screen view-enter"><LanguagePill /><h1>Quando será o seu evento?</h1><p>Quando soubermos disso, poderemos montar um plano para ajudar você a entrar em forma.<br />Seus dados não serão compartilhados com terceiros.</p><label className="date-field"><span>{formattedDate}</span><input type="date" value={value} onChange={(event) => onChange(event.target.value)} aria-label="Data do evento" /></label><ContinueButton onClick={onContinue} disabled={!value} /><button className="skip-button" type="button" onClick={onSkip}>Pular esta pergunta</button></section>;
}

function PlanChart({ current, target, date }: { current: number; target: number; date: string }) {
  const difference = current - target;
  const labels = [current, Math.round(current - difference * .28), Math.round(current - difference * .56), target];
  const dateLabel = date ? new Intl.DateTimeFormat('pt-BR', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T12:00:00`)) : 'sua data';
  return <div className="chart-card"><svg viewBox="0 0 410 190" role="img" aria-label="Gráfico de progresso estimado"><defs><linearGradient id="plan-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff9a5b" stopOpacity=".34" /><stop offset="1" stopColor="#ff9a5b" stopOpacity=".03" /></linearGradient><linearGradient id="plan-line" x1="0" x2="1"><stop stopColor="#ff552c" /><stop offset=".6" stopColor="#ff9d2d" /><stop offset="1" stopColor="#52c9f5" /></linearGradient></defs><g className="chart-grid"><path d="M35 20V155M110 20V155M185 20V155M260 20V155M335 20V155" /><path d="M35 155H380" /></g><path className="chart-area" d="M35 42 C85 93, 112 82, 185 105 S290 130, 380 143 V155 H35 Z" /><path className="chart-line" d="M35 42 C85 93, 112 82, 185 105 S290 130, 380 143" /><circle className="point first" cx="35" cy="42" r="6" /><circle className="point" cx="110" cy="82" r="5" /><circle className="point" cx="185" cy="105" r="5" /><circle className="point last" cx="380" cy="143" r="6" /></svg><div className="chart-labels"><b style={{ left: '1%' }}>{Math.round(current)} kg</b><b style={{ left: '27%' }}>{labels[1]} kg</b><b style={{ left: '53%' }}>{labels[2]} kg</b><b className="expected" style={{ left: '76%' }}>Resultado esperado<br />{Math.round(target)} kg</b></div><div className="chart-months"><span>Hoje</span><span>+1 mês</span><span>+2 meses</span><span>{dateLabel}</span></div></div>;
}

function PlanScreen({ currentWeight, targetWeight, eventDate, onContinue }: { currentWeight: string; targetWeight: string; eventDate: string; onContinue: () => void }) {
  const current = Number(currentWeight) || 80;
  const target = Number(targetWeight) || Math.max(30, current - 10);
  return <section className="plan-screen view-enter"><LanguagePill /><div className="plan-layout"><div className="plan-copy"><h1>Acreditamos que este é o plano que você vai precisar — diferente de qualquer outro.</h1><p>Com base nas informações que você forneceu, você alcançará seu objetivo</p><strong>{Math.round(target)} kg até {eventDate ? new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${eventDate}T12:00:00`)) : 'a sua data'}</strong><span>Prepare-se para surpreender todo mundo</span></div><PlanChart current={current} target={target} date={eventDate} /></div><ContinueButton onClick={onContinue} /></section>;
}

function AnalyzingScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => setProgress((current) => Math.min(current + 2, 100)), 120);
    const timeout = window.setTimeout(onFinish, 6500);
    return () => { window.clearInterval(interval); window.clearTimeout(timeout); };
  }, [onFinish]);
  const showFeatured = progress >= 70;
  return <section className="analyzing-screen view-enter"><div className="analysis-progress"><span className="progress-ring" style={{ '--progress': `${progress * 3.6}deg` } as CSSProperties}>{progress}%</span><strong>Criando seu plano personalizado.</strong></div><h1>Analisando seus dados</h1><p>Aguarde enquanto criamos seu plano personalizado</p>{showFeatured ? <div className="featured-analysis"><img src={analysisFeaturedImage} alt="Resultados do programa" /><div className="rating-card"><strong>32,5 mil</strong><span>★★★★★</span><small>Avaliações de 5 estrelas</small></div></div> : <div className="analysis-collage">{analysisImages.map((image, index) => <img key={image} src={image} alt="Exercício na cadeira" style={{ animationDelay: `${index * 90}ms` }} />)}</div>}</section>;
}

function GoalNowScreen({ onContinue }: { onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Ótimo! Agora entendemos o seu objetivo!</h1><p>Com mais de 1.000 guias de movimentos passo a passo e mais de 500 planos de treino criados por especialistas, personalizamos cada sessão para as suas necessidades. Sua transformação começa agora!</p></div><img className="feature-image intro-image" src={goalNowImage} alt="Pessoa se exercitando em casa" /></div><ContinueButton onClick={onContinue} /></section>; }
function AiIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Tenha resultados impressionantes em apenas 15 minutos por dia!</h1><p>Como seu parceiro fitness com inteligência artificial, otimizamos continuamente os seus treinos com base no seu desempenho e na evolução dos seus objetivos.</p></div><img className="feature-image intro-image" src={aiImages[gender]} alt="Pessoa se exercitando" /></div><ContinueButton onClick={onContinue} /></section>; }

function AppPromo({ onContinue }: { onContinue: () => void }) { return <section className="app-promo-screen view-enter"><LanguagePill /><div className="app-promo-layout"><div className="app-promo-copy"><img className="number-one-image" src={numberOneImage} alt="Aplicativo fitness número um" /><h1>Comece sua jornada de Tai Chi na Cadeira agora!</h1><p>A escolha de milhões para se movimentar melhor, ganhar confiança e cuidar do corpo todos os dias.</p></div><img className="app-promo-photo" src={promoImage} alt="Homem sorrindo com o aplicativo" /></div><p className="save-data-copy">Crie uma conta para salvar seus dados</p><ContinueButton onClick={onContinue} /></section>; }

function CompleteScreen({ onRestart }: { onRestart: () => void }) { return <section className="complete-screen view-enter"><LanguagePill /><div className="complete-card"><span className="complete-mark"><Check size={34} /></span><h1>Seu plano personalizado está pronto!</h1><p>Suas respostas ajudam a montar uma jornada de Tai Chi na Cadeira feita para você.</p><ContinueButton onClick={onRestart} /></div></section>; }
function LegalFooter() { return <footer className="quiz-footer"><p className="consent"><span className="consent-box"><Check size={12} strokeWidth={2.4} /></span><span>Ao continuar, você concorda com os nossos <a href="#termos">Termos de Uso</a> e <a href="#privacidade">Política de Privacidade</a>.</span></p><p className="review-copy">Leia antes de continuar</p><p className="copyright">Copyright © 2026 Muscle Monster. Todos os direitos reservados.</p></footer>; }

export default function App() {
  const [screen, setScreen] = useState<Screen>('age');
  const [gender, setGender] = useState<Gender>('female');
  const [triedAnswer, setTriedAnswer] = useState<TriedAnswer>('no');
  const [targetZones, setTargetZones] = useState<ZoneId[]>([]);
  const [focus, setFocus] = useState<string[]>([]);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [dreamWeight, setDreamWeight] = useState('');
  const [age, setAge] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [bodyType, setBodyType] = useState('');
  const [activity, setActivity] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const progressByScreen: Partial<Record<Screen, number>> = { gender: 1, goal: 2, tried: 4, 'body-type': 7, 'target-zones': 10, 'best-shape': 11, bends: 12, activity: 13, focus: 15, sleep: 16, diets: 17, height: 18, weight: 19, 'dream-weight': 20, 'age-input': 21, 'goal-now': 22 };
  const goBack = () => {
    const previous: Partial<Record<Screen, Screen>> = { gender: 'age', 'gender-proof': 'gender', welcome: 'gender-proof', goal: 'welcome', tried: 'goal', 'tried-yes': 'tried', 'tried-no': 'tried', 'body-type': triedAnswer === 'yes' ? 'tried-yes' : 'tried-no', 'target-zones': 'body-type', 'chair-intro': 'target-zones', 'best-shape': 'chair-intro', bends: 'best-shape', activity: 'bends', 'ai-intro': 'activity', focus: 'ai-intro', sleep: 'focus', diets: 'sleep', height: 'diets', weight: 'height', 'dream-weight': 'weight', 'age-input': 'dream-weight', 'goal-now': 'age-input', 'profile-summary': 'goal-now', occasion: 'profile-summary', 'event-date': 'occasion', plan: 'event-date' };
    const next = previous[screen];
    if (next) setScreen(next);
  };
  const selectGender = (answer: Gender | 'prefer-not-to-say') => { setGender(answer === 'male' ? 'male' : 'female'); setScreen('gender-proof'); };
  const toggleTargetZone = (id: ZoneOption['id']) => {
    const zones = allZones[gender];
    const fullId = gender === 'female' ? 'fullBodySlimming' : 'fullBody';
    if (id === fullId) { setTargetZones((current) => current.length === zones.length ? [] : zones); return; }
    const zone = id as ZoneId;
    setTargetZones((current) => current.includes(zone) ? current.filter((item) => item !== zone) : [...current, zone]);
  };
  const toggleFocus = (label: string) => setFocus((current) => current.includes(label) ? current.filter((item) => item !== label) : [...current, label]);
  const goHome = () => { setScreen('age'); setMenuOpen(false); };
  const hideBack = screen === 'age' || screen === 'profile-summary' || screen === 'occasion' || screen === 'event-date' || screen === 'plan' || screen === 'analyzing' || screen === 'app-promo' || screen === 'complete';

  return <main className={`quiz-page screen-${screen}`}><Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} showBack={!hideBack} onBack={goBack} progress={progressByScreen[screen]} />{menuOpen && <MenuPanel onClose={() => setMenuOpen(false)} onHome={goHome} />}
    {screen === 'age' && <AgeScreen onSelect={(label) => { setAgeGroup(label); setScreen('gender'); }} />}
    {screen === 'gender' && <GenderScreen onSelect={selectGender} />}
    {screen === 'gender-proof' && <ProofScreen gender={gender} onContinue={() => setScreen('welcome')} />}
    {screen === 'welcome' && <WelcomeScreen gender={gender} onContinue={() => setScreen('goal')} />}
    {screen === 'goal' && <GoalScreen gender={gender} onSelect={() => setScreen('tried')} />}
    {screen === 'tried' && <TriedScreen onSelect={(answer) => { setTriedAnswer(answer); setScreen(answer === 'yes' ? 'tried-yes' : 'tried-no'); }} />}
    {(screen === 'tried-yes' || screen === 'tried-no') && <TriedProofScreen answer={triedAnswer} gender={gender} onContinue={() => setScreen('body-type')} />}
    {screen === 'body-type' && <BodyTypeScreen gender={gender} onSelect={(label) => { setBodyType(label); setScreen('target-zones'); }} />}
    {screen === 'target-zones' && <TargetZonesScreen gender={gender} selectedZones={targetZones} onToggle={toggleTargetZone} onContinue={() => setScreen('chair-intro')} />}
    {screen === 'chair-intro' && <ChairIntroScreen gender={gender} onContinue={() => setScreen('best-shape')} />}
    {screen === 'best-shape' && <ChoiceListScreen title="Há quanto tempo você esteve na melhor forma da sua vida?" options={lastShapeOptions} onSelect={() => setScreen('bends')} />}
    {screen === 'bends' && <ChoiceListScreen title="Até onde você consegue fazer uma flexão sentada para frente?" options={bendOptions} onSelect={() => setScreen('activity')} />}
    {screen === 'activity' && <ChoiceListScreen title="Qual é o seu nível de atividade?" options={activityOptions} onSelect={(label) => { setActivity(label); setScreen('ai-intro'); }} className="activity-screen" />}
    {screen === 'ai-intro' && <AiIntroScreen gender={gender} onContinue={() => setScreen('focus')} />}
    {screen === 'focus' && <FocusScreen selected={focus} onToggle={toggleFocus} onContinue={() => setScreen('sleep')} />}
    {screen === 'sleep' && <FeatureImageQuestion title="Como está o seu sono?" image={sleepImages[gender]} options={sleepOptions} onSelect={() => setScreen('diets')} />}
    {screen === 'diets' && <DietScreen onSelect={() => setScreen('height')} />}
    {screen === 'height' && <HeightScreen height={height} onChange={setHeight} onContinue={() => setScreen('weight')} />}
    {screen === 'weight' && <WeightScreen weight={weight} onChange={setWeight} height={height} onContinue={() => setScreen('dream-weight')} />}
    {screen === 'dream-weight' && <DreamWeightScreen dreamWeight={dreamWeight} onChange={setDreamWeight} currentWeight={weight} onContinue={() => setScreen('age-input')} />}
    {screen === 'age-input' && <AgeInputScreen age={age} onChange={setAge} onContinue={() => setScreen('goal-now')} />}
    {screen === 'goal-now' && <GoalNowScreen onContinue={() => setScreen('profile-summary')} />}
    {screen === 'profile-summary' && <ProfileSummaryScreen gender={gender} ageGroup={ageGroup} bodyType={bodyType} activity={activity} height={height} weight={weight} onContinue={() => setScreen('occasion')} />}
    {screen === 'occasion' && <OccasionScreen onSelect={() => setScreen('event-date')} />}
    {screen === 'event-date' && <EventDateScreen value={eventDate} onChange={setEventDate} onContinue={() => setScreen('plan')} onSkip={() => setScreen('plan')} />}
    {screen === 'plan' && <PlanScreen currentWeight={weight} targetWeight={dreamWeight} eventDate={eventDate} onContinue={() => setScreen('analyzing')} />}
    {screen === 'analyzing' && <AnalyzingScreen onFinish={() => setScreen('app-promo')} />}
    {screen === 'app-promo' && <AppPromo onContinue={() => setScreen('complete')} />}
    {screen === 'complete' && <CompleteScreen onRestart={goHome} />}
    {screen !== 'age' && screen !== 'profile-summary' && screen !== 'occasion' && screen !== 'event-date' && screen !== 'plan' && screen !== 'analyzing' && screen !== 'app-promo' && <button className="help-button" type="button" aria-label="Abrir ajuda"><CircleHelp size={18} strokeWidth={2.1} /><span>Ajuda</span></button>}
  </main>;
}
