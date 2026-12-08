import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Armchair, ArrowLeft, Check, CircleHelp, Globe2, Menu, X } from 'lucide-react';

type Gender = 'female' | 'male';
type TriedAnswer = 'yes' | 'no';
type Screen =
  | 'age' | 'gender' | 'gender-proof' | 'welcome' | 'goal' | 'tried' | 'tried-yes' | 'tried-no'
  | 'current-body-type' | 'body-type' | 'target-zones' | 'chair-intro' | 'best-shape' | 'bends' | 'activity' | 'ai-intro'
  | 'focus' | 'sleep' | 'diets' | 'height' | 'weight' | 'dream-weight' | 'age-input' | 'goal-now'
  | 'profile-summary' | 'occasion' | 'event-date' | 'plan' | 'analyzing' | 'app-promo' | 'mandar' | 'purchase' | 'complete';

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

const femaleCurrentBodyTypes: ImageOption[] = [
  { label: 'Magra', image: 'https://video.musclemonster.fit/webfunnel/ef/6d/ef6d6f5e8a475c3af32898eeed40858e.png' },
  { label: 'Média', image: 'https://video.musclemonster.fit/webfunnel/4d/61/4d61d784a2274ded3d36998209d21d43.png' },
  { label: 'Corpulenta', image: 'https://video.musclemonster.fit/webfunnel/49/6d/496d85204bd15b149451bb98b57642e1.png' },
  { label: 'Tamanho grande', image: 'https://video.musclemonster.fit/webfunnel/2e/db/2edb4fc2c4152f66fdeab2b5b7cfbc72.png' },
];
const maleCurrentBodyTypes: ImageOption[] = [
  { label: 'Magro', image: 'https://video.musclemonster.fit/webfunnel/d0/a1/d0a139fdb8530d06f81cd3c9dd46bba7.webp' },
  { label: 'Médio', image: 'https://video.musclemonster.fit/webfunnel/b9/35/b93523955e719751c46b4d6955df38ee.webp' },
  { label: 'Corpulento', image: 'https://video.musclemonster.fit/webfunnel/6f/90/6f90f41989a4088278e83a842691c946.webp' },
  { label: 'Acima do peso', image: 'https://video.musclemonster.fit/webfunnel/29/fc/29fc0dc02290c2e65467b04f3b329cbd.webp' },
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
  { label: 'Bom, mas poderia descansar mais', image: '' }, { label: 'Ótimo, acordei bem descansado', image: '' },
];

const diets: ImageOption[] = [
  { label: 'Vegetariana', subtitle: 'Exclui carne', image: 'https://video.musclemonster.fit/webfunnel/72/e3/72e3d0698ca017590b956870368df8b3.webp' },
  { label: 'Vegana', subtitle: 'Exclui todos os produtos de origem animal', image: 'https://video.musclemonster.fit/webfunnel/2b/ac/2bacfb7caacfc0f8224a444a3c63607f.png' },
  { label: 'Cetogênica', subtitle: 'Poucos carboidratos e muita gordura', image: 'https://video.musclemonster.fit/webfunnel/1f/30/1f308b1ea0d9c2eeacb603fed0441cff.png' },
  { label: 'Mediterrânea', subtitle: 'Rica em alimentos de origem vegetal', image: 'https://video.musclemonster.fit/webfunnel/ed/e5/ede53a9ee1d258fa702454f8b610f6ce.webp' },
  { label: 'Não', subtitle: 'Não sigo nenhuma dessas dietas', image: 'https://video.musclemonster.fit/webfunnel/35/a8/35a8e352ae551fd7422a645289a71d35.png' },
];

const triedProofImages: Record<TriedAnswer, string> = {
  yes: 'https://video.musclemonster.fit/webfunnel/a9/45/a945bd5021c69e1b26cb82db6ca3552a.webp',
  no: 'https://video.musclemonster.fit/webfunnel/10/dc/10dcbf32e22d47905734fd252fc2c3b0.png',
};
const ageInputImage = 'https://video.musclemonster.fit/webfunnel/1f/03/1f03cc8af9aba2eda81e6e4d5fde44aa.png';
const profileRiskImage = 'https://dailyyogaappimage.dailyyoga.com/fe/18/fe18bb472afb4cbf9143ab7d833b3fef.webp';
const overweightImages: Record<Gender, string> = { male: 'https://video.musclemonster.fit/webfunnel/f3/08/f308fc4d55dc5ce4cc708262cc0c0499.webp', female: 'https://video.musclemonster.fit/webfunnel/c3/de/c3de2021432e021c91625f92fbf0c82d.webp' };
const mandarOneImage = 'https://bolt.new/api/upload/files%2F6903704-2026-12-08T02-18-28-739Z-Mandar_01.png?projectId=73519429';
const mandarTwoImage = 'https://bolt.new/api/upload/files%2F6903704-2026-12-08T02-18-33-440Z-Mandar_02.png?projectId=73519429';

const spImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/94/89/94899f02b2616a6c7ff70955c3dda139.webp',
  female: 'https://video.musclemonster.fit/webfunnel/f2/7f/f27fce2db50b76fa760e4327829e6122.webp',
};


const wlcmImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/f5/04/f50477d4bfcd9f1f3fc3277fca49ee43.webp',
  female: 'https://dailyyogaappimage.dailyyoga.com/62/b6/62b6807db3d138e9e7e48341f79f9afe.webp',
};

const greatImages: Record<Gender, string> = {
  male: 'https://video.musclemonster.fit/webfunnel/06/a5/06a5d71cd34ca2f16797ec829e80796b.webp',
  female: 'https://video.musclemonster.fit/webfunnel/88/8d/888d4241638eed38fc39c8bbc46a0cf7.webp',
};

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
  { label: 'Casamento', image: 'https://video.musclemonster.fit/webfunnel/dd/3e/dd3e10a6c058f39b48fa975edde836f2.webp' },
  { label: 'Evento esportivo', image: 'https://video.musclemonster.fit/webfunnel/81/50/8150fada6928d17016ccc2291a540262.webp' },
  { label: 'Viagem à praia', image: 'https://video.musclemonster.fit/webfunnel/41/00/4100ffc889feabca74cad9cf91a8c999.webp' },
  { label: 'Reencontro', image: 'https://video.musclemonster.fit/webfunnel/75/dd/75dd88494df655787befff02f312a6d3.webp' },
  { label: 'Evento familiar', image: 'https://video.musclemonster.fit/webfunnel/32/de/32dea22e2f34659059bf7d2eb7542860.webp' },
  { label: 'Outro', image: 'https://video.musclemonster.fit/webfunnel/50/10/501039eb65f79aeabdd4b0d17718dc54.webp' },
  { label: 'Não', image: 'https://video.musclemonster.fit/webfunnel/c1/f3/c1f3d16d65138b7b130516357d2339d7.webp' },
];

const bmiMessages: Record<BmiCategory, string> = {
  underweight: 'De acordo com os NIH, estar abaixo do peso pode aumentar o risco de imunidade fraca e osteoporose. Você pode focar em melhorar a força e a vitalidade.',
  normal: 'De acordo com a OMS, manter um IMC normal está ligado a uma vida mais longa e a uma melhor saúde geral. Continue assim!',
  overweight: 'De acordo com o CDC, estar acima do peso aumenta o risco de doenças cardiovasculares. Você pode focar em um gerenciamento saudável do peso.',
};

// ===== Purchase page assets =====
const purchaseLogoImage = 'https://video.musclemonster.fit/webfunnel/a5/de/a5deb26627f1ea47f9c3af1a6e40b995.png';
const compareArrowImage = 'https://dailyyogaappimage.dailyyoga.com/71/79/7179dc0690655f914f8d2b205b09a651.png';
const targetWeightIcon = 'https://dailyyogaappimage.dailyyoga.com/4e/07/4e070d65bbfb45b6fbc1329cb023e308.webp';
const startingLevelIcon = 'https://dailyyogaappimage.dailyyoga.com/07/a2/07a2ba6765ccaa410f43594877343381.webp';
const guaranteeBadgeImage = 'https://dailyyogaappimage.dailyyoga.com/75/58/7558a61b2e3ac4cb0065409ebcb69f31.webp';
const safePaymentImage = 'https://dailyyogaappimage.dailyyoga.com/40/88/4088513dbd44655f4ffd384fb5935754.webp';
const moneyBackImage = 'https://dailyyogaappimage.dailyyoga.com/a8/dc/a8dc01451f7374a23bb6c5866deee8cb.png';
const storyStarsImage = 'https://dailyyogaappimage.dailyyoga.com/56/2d/562d88940f26341cfb559cf622f47f9d.png';
const storyUserImage = 'https://dailyyogaappimage.dailyyoga.com/ea/43/ea4341eb9f3c712a51ad210a1a117952.webp';
const wheelPointerImage = 'https://dailyyogaappimage.dailyyoga.com/05/24/0524aa3f5cbd3315acb57d3aa4717b0a.webp';
const wheelFaceImage = 'https://dailyyogaappimage.dailyyoga.com/76/c9/76c9a0ea549df0a503cc667fcb5feba3.webp';
const wheelGlowImage = 'https://dailyyogaappimage.dailyyoga.com/3d/e8/3de8c9069a7e97913a291790767e50c0.png';
const wheatLeftImage = 'https://dailyyogaappimage.dailyyoga.com/1b/38/1b385ffa1b50578e54fefb54b53193b6.webp';
const wheatRightImage = 'https://dailyyogaappimage.dailyyoga.com/ad/fd/adfd4e59646d91b1c9630717bf198427.webp';
const starsCardImage = 'https://dailyyogaappimage.dailyyoga.com/6f/6a/6f6a27149a7556e3feb97a3b5bf1d804.webp';
const appStoreImage = 'https://dailyyogaappimage.dailyyoga.com/df/2f/df2f84cb57bfd4a6dd1ef737ce76fea8.webp';
const googlePlayImage = 'https://dailyyogaappimage.dailyyoga.com/49/34/4934bd728087c117563ae759f9a8aacb.webp';
const platformIconImage = 'https://dailyyogaappimage.dailyyoga.com/ae/0a/ae0aa60228d3906d7d8807ef1e372619.webp';
const platformImage = 'https://dailyyogaappimage.dailyyoga.com/8b/e3/8be3827ee4e08bb2e39ca703157731ac.png';
const weeklyImage = 'https://video.musclemonster.fit/webfunnel/2a/0b/2a0b3c12708b7e121086d44e2eca40aa.webp';
const reviewAvatar1 = 'https://dailyyogaappimage.dailyyoga.com/45/a9/45a91308bf489d69e15001a09a727bdd.webp';
const reviewAvatar2 = 'https://dailyyogaappimage.dailyyoga.com/1a/bc/1abcc6263473512696ffc94f8be4bdbb.webp';
const reviewSourceImage = 'https://dailyyogaappimage.dailyyoga.com/ec/ab/ecaba746c4ceb71752002e70e124fa2f.webp';

const nowGoalImages: Record<Gender, { now: string; goal: string; fatNow: string; fatGoal: string }> = {
  male: {
    now: 'https://video.musclemonster.fit/webfunnel/4b/9a/4b9acb3e724278a060951b88a293ad54.webp',
    goal: 'https://video.musclemonster.fit/webfunnel/0e/8f/0e8fcde24e349656c64916a946fdd844.webp',
    fatNow: '12–24%', fatGoal: '8–12%',
  },
  female: {
    now: 'https://video.musclemonster.fit/webfunnel/15/35/15353c137a6ede9933706e048b65459d.webp',
    goal: 'https://video.musclemonster.fit/webfunnel/e1/ab/e1aba100ba51a01bbbb16887532a5a85.webp',
    fatNow: '24–32%', fatGoal: '18–24%',
  },
};

const appSliderImages = [
  'https://video.musclemonster.fit/webfunnel/7f/b9/7fb9a57bd1545896e24e0161841fcc0c.webp',
  'https://video.musclemonster.fit/webfunnel/d9/63/d963927efe4aee57bb15018aefbf1689.webp',
  'https://video.musclemonster.fit/webfunnel/a4/45/a445eb82be14711611c499ecd274ca3e.webp',
  'https://video.musclemonster.fit/webfunnel/00/8f/008f182c7b9d27e7a0ebcb710a2cc038.webp',
  'https://video.musclemonster.fit/webfunnel/21/b9/21b9186b9af5c61d0c211f857072cc49.png',
];

type Story = { before: string; after: string; short: string; date: string; user: string; long: string };
const successStories: Story[] = [
  {
    before: 'https://dailyyogaappimage.dailyyoga.com/9e/fe/9efe0d4dc17f216c30803685c024c48b.png',
    after: 'https://dailyyogaappimage.dailyyoga.com/19/23/1923c0429172db175f9c5a704ce197b0.png',
    short: 'Adeus rigidez', date: '16 de out.', user: 'Sarah',
    long: 'A rigidez matinal nas articulações durava horas. Depois de 1 mês de rotinas na cadeira pela manhã, já estou jardimando sem dor às 9h. As modificações em vídeo para artrite salvam vidas.',
  },
  {
    before: 'https://video.musclemonster.fit/webfunnel/76/24/762403cc0e1401ea25c97da80b5a3101.webp',
    after: 'https://video.musclemonster.fit/webfunnel/90/0a/900aeb72a005c23f1747581d87934259.webp',
    short: 'Mágica de energia', date: '30 de nov.', user: 'Emily',
    long: 'Como cuidadora com agenda cheia, faço sessões de 15 minutos, mas minha postura e resistência melhoraram muito. Agora consigo acompanhar meu marido nas caminhadas – já estamos planejando uma trilha.',
  },
  {
    before: 'https://video.musclemonster.fit/webfunnel/e8/c0/e8c08eab9729dad9a84775b02a23ea1b.webp',
    after: 'https://video.musclemonster.fit/webfunnel/37/c8/37c82406f05915039ffdcc4026eca2bd.webp',
    short: 'Mais definido, forte e sem dor', date: '1º de dez.', user: 'Tom',
    long: 'Aos 45 anos, tentar perder gordura e ganhar músculos sempre vinha com dores na lombar. Depois de 3 semanas nesse programa, eliminei a gordura teimosa, minha força está subindo e a dor nas costas sumiu completamente.',
  },
];

const faqItems = [
  { question: 'Como meu plano é criado?', answer: 'Usamos as respostas que você forneceu e nossos algoritmos exclusivos para direcionar o programa especificamente às suas necessidades e objetivos individuais. Nossos programas são verificados por especialistas, então fique tranquilo: o seu programa vai funcionar para você.' },
  { question: 'Como vejo o meu programa?', answer: 'Cada plano é personalizado e nossos especialistas em fitness trabalham duro para garantir que você vai amá-los. Normalmente leva algumas horas até que o acesso ao seu plano seja liberado por e-mail.' },
  { question: 'Quais são os requisitos de dispositivo?', answer: 'Para acessar e usar o seu plano, você precisa de um smartphone com sistema iOS (14.0 ou posterior) ou Android (8.0 ou posterior).' },
];

const lovePlanReviews = [
  {
    avatar: reviewAvatar1, nick: 'kicsicirpi',
    text: 'Já tentei incontáveis programas de treino, mas nenhum deixou se exercitar tão fácil e prazeroso. As rotinas na cadeira são tão bem feitas – desafiadoras, mas nunca dolorosas. Minhas articulações agradecem todos os dias!',
  },
  {
    avatar: reviewAvatar2, nick: 'kimmi',
    text: 'Aos 68 anos, a maioria dos apps de fitness vai rápida demais. O seu me deixa controlar o ritmo e ainda me sentir realizado. As rotinas de cardio sentado me devolveram a energia – viciada.',
  },
  {
    avatar: reviewAvatar1, nick: 'stella',
    text: 'As rotinas de 10 minutos pela manhã transformaram meus dias. Chega de "esperar o corpo aquecer" – começo cada manhã leve e pronta.',
  },
];

const whatYouGetItems = [
  'Um treinador dedicado guiando você em cada movimento',
  'Mais de 360 sessões em HD com explicação detalhada',
  'Plano de treino desenhado para os seus objetivos',
  'Grande variedade de estilos de treino e músicas',
  'Recursos bônus gratuitos: comunidade fitness, dicas de saúde e receitas',
];

type PurchasePlan = { id: string; name: string; full: number; discounted: number; days: number; popular?: boolean };
const purchasePlans: PurchasePlan[] = [
  { id: 'trial', name: 'TESTE DE 7 DIAS', full: 19.96, discounted: 4.99, days: 7 },
  { id: '4week', name: 'PLANO DE 4 SEMANAS', full: 49.95, discounted: 9.99, days: 28, popular: true },
  { id: '3month', name: 'PLANO DE 3 MESES', full: 79.13, discounted: 18.99, days: 90 },
];

const formatBRL = (value: number) => `R$${value.toFixed(2).replace('.', ',')}`;
const padTwo = (value: number) => String(value).padStart(2, '0');
const padThree = (value: number) => String(value).padStart(3, '0');

function Header({ menuOpen, onMenuToggle, showBack, onBack, progress }: { menuOpen: boolean; onMenuToggle: () => void; showBack: boolean; onBack: () => void; progress?: number }) {
  return <>
    <header className="quiz-header">
      {showBack && <button className="back-button" type="button" aria-label="Voltar" onClick={onBack}><ArrowLeft size={31} strokeWidth={1.8} /></button>}
      <div className="brand" aria-label="Muscle Monster"><span className="brand-mark"><Armchair size={28} strokeWidth={2.7} /></span><i><span className="brand-name">Tai Chi Vital</span></i></div>
      {progress !== undefined && <div className="progress-count" aria-label={`Pergunta ${progress} de 22`}><strong>{progress}</strong><span>/</span>22</div>}
      <button className="menu-button" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={onMenuToggle}>{menuOpen ? <X size={31} strokeWidth={2.3} /> : <Menu size={31} strokeWidth={2.3} />}</button>
    </header>
    {progress !== undefined && <div className="progress-line"><span style={{ width: `${(progress / 22) * 100}%` }} /></div>}
  </>;
}

function LanguagePill() { return <div className="language-pill"><Globe2 size={15} strokeWidth={2.2} /><span>PT</span></div>; }
function MenuPanel({ onClose, onHome }: { onClose: () => void; onHome: () => void }) { return <div className="menu-panel"><button type="button" onClick={onHome}>Início</button><button type="button" onClick={onClose}>Termos de uso</button><button type="button" onClick={onClose}>Política de privacidade</button></div>; }
function ContinueButton({ onClick, disabled = false }: { onClick: () => void; disabled?: boolean }) { return <button className="continue-button" type="button" onClick={onClick} disabled={disabled}>Continuar</button>; }

function AgeScreen({ onSelect }: { onSelect: (label: string) => void }) {
  return <section className="quiz-content view-enter"><h1>Tai Chi na Cadeira para Iniciantes</h1><p className="question">DE ACORDO COM A SUA <strong>IDADE</strong></p><LanguagePill /><div className="age-grid">{ageOptions.map((option) => <button className="age-card" key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="age-image-wrap"><img src={option.image} alt="" /></span><span className="age-label">{option.label}</span></button>)}</div><LegalFooter /></section>;
}

function GenderScreen({ onSelect }: { onSelect: (gender: Gender | 'prefer-not-to-say') => void }) {
  return <section className="simple-screen view-enter"><LanguagePill /><div className="simple-card"><h1>Qual é o seu gênero?</h1><div className="simple-options"><button type="button" onClick={() => onSelect('female')}>Feminino</button><button type="button" onClick={() => onSelect('male')}>Masculino</button><button type="button" onClick={() => onSelect('prefer-not-to-say')}>Prefiro não informar</button></div></div></section>;
}

function ProofScreen({ gender, ageGroup, onContinue }: { gender: Gender; ageGroup: string; onContinue: () => void }) {
  const isFemale = gender === 'female';
  const age = ageGroup.match(/^(\d+)/)?.[1] ?? '50';
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout proof-layout"><div className="feature-copy centered-copy"><h1>{isFemale ? <>Mais de 20 milhões<br />de mulheres</> : <>Mais de 30 milhões<br />de homens</>}</h1><p>{isFemale ? <>com <strong>mais de {age} anos</strong> já experimentaram o TaiChiVital®</> : <>já começaram sua jornada de <strong className="orange-emphasis">Tai Chi na Cadeira</strong> com a gente</>}</p></div><img className="feature-image proof-image" src={spImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function WelcomeScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Bem-vindo à sua jornada de Tai Chi na Cadeira!</h1><p>Sem tapete, sem pulos — ideal para as articulações! Ative todos os músculos do corpo usando apenas uma cadeira.</p></div><img className="feature-image" src={wlcmImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function GoalScreen({ gender, onSelect }: { gender: Gender; onSelect: () => void }) { return <ChoiceListScreen title="O que você quer alcançar?" options={gender === 'female' ? femaleGoals : maleGoals} onSelect={onSelect} className="goal-list" />; }
function TriedScreen({ onSelect }: { onSelect: (answer: TriedAnswer) => void }) { return <section className="simple-screen view-enter"><LanguagePill /><div className="simple-card"><h1>Você já experimentou o Tai Chi na Cadeira?</h1><div className="simple-options"><button type="button" onClick={() => onSelect('yes')}>Sim</button><button type="button" onClick={() => onSelect('no')}>Não</button></div></div></section>; }

function TriedProofScreen({ answer, gender, onContinue }: { answer: TriedAnswer; gender: Gender; onContinue: () => void }) {
  const hasTried = answer === 'yes';
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout tried-layout"><div className="feature-copy"><h1>{hasTried ? <>Ótimo! Você já viu<br />como o Tai Chi na<br />Cadeira é incrível!</> : <>Confie em mim!<br />Vale a pena tentar.</>}</h1><p>O Tai Chi na Cadeira desbloqueia uma força sem esforço. Ele capacita você a:</p><ul className="benefit-list"><li>Mover-se livremente — desenvolver a mobilidade das articulações sem forçar os músculos.</li><li>Manter-se ativo com segurança — melhorar a circulação sentado ou em pé.</li><li>Desafiar limitações — transformar qualquer espaço no seu estúdio de fitness.</li></ul></div><img className="feature-image" src={triedProofImages[answer]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function CurrentBodyTypeScreen({ gender, onSelect }: { gender: Gender; onSelect: (label: string) => void }) { return <ChoiceListScreen title="Escolha o seu tipo de corpo atual" options={gender === 'female' ? femaleCurrentBodyTypes : maleCurrentBodyTypes} onSelect={onSelect} className="current-body-type-list" />; }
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

function ChairIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Seu corpo ideal começa com uma cadeira — sem esforço!</h1><p>O Tai Chi na Cadeira proporciona queima de gordura amigável às articulações e fortalecimento de baixo impacto, ajudando você a avançar com segurança em direção aos seus objetivos. Seja para recuperar sua forma favorita ou descobrir uma versão mais forte de si, cada movimento sentado respeita o seu corpo enquanto entrega resultados reais.</p></div><img className="feature-image intro-image" src={chairImages[gender]} alt="Pessoa fazendo Tai Chi sentada" /></div><ContinueButton onClick={onContinue} /></section>; }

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

function UnitToggle({ first, second }: { first: string; second: string }) { return <div className="unit-toggle" aria-label={`Unidade em ${second}`}><strong>{second}</strong></div>; }

function MeasureInfoCard({ title, children, variant = 'info', image }: { title: string; children: ReactNode; variant?: 'info' | 'goal'; image?: string }) {
  return <div className={`measure-info-card ${variant}`} role="status"><span className="measure-info-icon">{image ? <img className="measure-info-image" src={image} alt="" /> : <CircleHelp size={17} strokeWidth={2.4} />}</span><div><strong>{title}</strong><p>{children}</p></div></div>;
}

function NumberInputScreen({ question, unit, unitToggle, value, onChange, min, max, helper, info, onContinue, buttonAtBottom = false, className = '' }: { question: string; unit: string; unitToggle: [string, string]; value: string; onChange: (value: string) => void; min: number; max: number; helper: string; info?: ReactNode; onContinue: () => void; buttonAtBottom?: boolean; className?: string }) {
  const numeric = Number(value);
  const isValid = value !== '' && Number.isFinite(numeric) && numeric >= min && numeric <= max;
  return <section className={`choice-screen measure-screen ${buttonAtBottom ? 'measure-bottom-button' : ''} ${className} view-enter`}><LanguagePill /><h1>{question}</h1>{unitToggle[0] && <UnitToggle first={unitToggle[0]} second={unitToggle[1]} />}<div className="measure-input-wrap"><input className="measure-input" type="number" inputMode="numeric" min={min} max={max} placeholder="0" value={value} onChange={(event) => onChange(event.target.value)} aria-label={question} /><span className="measure-unit">{unit}</span></div>{helper && <p className="measure-helper">{helper}</p>}{info}<ContinueButton onClick={onContinue} disabled={!isValid} /></section>;
}

function HeightScreen({ height, onChange, onContinue }: { height: string; onChange: (value: string) => void; onContinue: () => void }) { return <NumberInputScreen question="Qual é a sua altura?" unit="cm" unitToggle={['FT' ,'CM']} value={height} onChange={onChange} min={90} max={243} helper="Insira um valor de 90 cm a 243 cm" info={<MeasureInfoCard title="Calculando seu índice de massa corporal (IMC)">O IMC é uma ferramenta comum para avaliar o risco de diversos problemas de saúde.</MeasureInfoCard>} onContinue={onContinue} />; }
function getBmiCategory(bmi: number): BmiCategory { if (bmi < 18.5) return 'underweight'; if (bmi < 25) return 'normal'; return 'overweight'; }

function BmiCard({ bmi }: { bmi: number }) {
  const category = getBmiCategory(bmi);
  const bmiColor = category === 'underweight' ? '#1680d1' : category === 'normal' ? '#27ad55' : '#e53935';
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

function AgeInputScreen({ age, onChange, onContinue }: { age: string; onChange: (value: string) => void; onContinue: () => void }) { return <NumberInputScreen question="Qual é a sua idade?" unit="" unitToggle={['', '']} value={age} onChange={onChange} min={13} max={100} helper="" info={<MeasureInfoCard image={ageInputImage} title="Pedimos sua idade para personalizar seu plano.">Vamos personalizar um plano de treino adequado à sua faixa etária.</MeasureInfoCard>} onContinue={onContinue} className="age-input-screen" />; }

function ProfileSummaryScreen({ gender, ageGroup, currentBodyType, bodyType, activity, height, weight, onContinue }: { gender: Gender; ageGroup: string; currentBodyType: string; bodyType: string; activity: string; height: string; weight: string; onContinue: () => void }) {
  const heightM = Number(height) / 100;
  const bmi = Number(weight) / (heightM * heightM);
  const category = getBmiCategory(bmi);
  const currentOptions = gender === 'female' ? femaleCurrentBodyTypes : maleCurrentBodyTypes;
  const selectedCurrent = currentOptions.find((option) => option.label === currentBodyType);
  const profileImage = selectedCurrent?.image || (category === 'overweight' ? overweightImages[gender] : summaryImages[gender]);
  const bmiText = category === 'normal'
    ? 'Com base em pesquisas, uma porcentagem ideal de gordura corporal para começar a ganhar músculos e construir um corpo em forma mais rapidamente fica entre 18% e 25%.'
    : 'Pressão arterial elevada, doenças cardiovasculares, acidentes vasculares cerebrais, diabetes mellitus tipo 2, certos tipos de câncer, doença articular degenerativa, desconforto lombar e aumento geral do risco de mortalidade.';
  const bmiTitle = category === 'normal' ? 'Bom começo para seus objetivos fitness' : 'Riscos de um IMC pouco saudável';
  const marker = Math.min(96, Math.max(4, ((bmi - 12) / 28) * 100));
  return <section className="profile-summary-screen view-enter"><LanguagePill /><h1>Aqui está o resumo do seu perfil de saúde</h1><div className="profile-summary-layout"><div className="profile-summary-card"><div className="profile-person"><img src={profileImage} alt="Pessoa representando seu perfil" /></div><div className="profile-facts"><div className="profile-fact"><img src={fitnessImage} alt="" /><span><small>Nível de atividade</small><strong>{activity || 'Moderadamente ativo'}</strong></span></div><div className="profile-fact"><img src={targetImage} alt="" /><span><small>Tipo físico atual</small><strong>{currentBodyType || 'Personalizado'}</strong></span></div><div className="profile-fact"><img src={ageGroupImage} alt="" /><span><small>Faixa etária</small><strong>{ageGroup || 'Sua faixa etária'}</strong></span></div></div></div><div className="profile-bmi-card"><h2>Índice de Massa Corporal (IMC)</h2><strong className={`profile-bmi-value ${category}`}>Você — {Number.isFinite(bmi) ? bmi.toFixed(1) : '—'}</strong><p className="profile-bmi-normal">{category === 'normal' ? 'Normal' : category === 'underweight' ? 'Abaixo do peso' : 'Acima do peso'} — 21,5</p><div className="profile-bmi-meter"><span className={`profile-bmi-marker ${category}`} style={{ left: `${marker}%` }} /></div><div className="profile-bmi-labels"><span>BAIXO</span><span>NORMAL</span><span>OBESO</span></div><div className={`profile-risk-card ${category}`}><strong>{bmiTitle}</strong><p>{category !== 'normal' && <img src={profileRiskImage} alt="" aria-hidden="true" />}{bmiText}</p></div></div></div><ContinueButton onClick={onContinue} /></section>;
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
function AiIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Tenha resultados impressionantes em apenas <strong>15 minutos</strong> por dia!</h1><p>Como seu parceiro fitness com inteligência artificial, otimizamos continuamente os seus treinos com base no seu desempenho e na evolução dos seus objetivos.</p></div><img className="feature-image intro-image" src={aiImages[gender]} alt="Pessoa se exercitando" /></div><ContinueButton onClick={onContinue} /></section>; }

function AppPromo({ onContinue }: { onContinue: () => void }) { return <section className="app-promo-screen view-enter"><LanguagePill /><div className="app-promo-layout"><div className="app-promo-copy"><img className="number-one-image" src={numberOneImage} alt="Aplicativo fitness número um" /><h1>Comece sua jornada de Tai Chi na Cadeira agora!</h1><p>A escolha de milhões para se movimentar melhor, ganhar confiança e cuidar do corpo todos os dias.</p></div><img className="app-promo-photo" src={promoImage} alt="Homem sorrindo com o aplicativo" /></div><p className="save-data-copy">Crie uma conta para salvar seus dados</p><ContinueButton onClick={onContinue} /></section>; }

function CompleteScreen({ onRestart }: { onRestart: () => void }) { return <section className="complete-screen view-enter"><LanguagePill /><div className="complete-card"><span className="complete-mark"><Check size={34} /></span><h1>Seu plano personalizado está pronto!</h1><p>Suas respostas ajudam a montar uma jornada de Tai Chi na Cadeira feita para você.</p><ContinueButton onClick={onRestart} /></div></section>; }
function MandarScreen({ onContinue }: { onContinue: () => void }) { return <section className="mandar-screen view-enter"><img src={mandarTwoImage} alt="Seu plano personalizado está pronto" /><ContinueButton onClick={onContinue} /></section>; }
function LegalFooter() { return <footer className="quiz-footer">
  <p className="copyright">Copyright © 2026 Tai Chi Vital. Todos os direitos reservados.</p></footer>; }

function LevelBar({ active }: { active: number }) {
  return <div className="compare-level-bar">{[0, 1, 2, 3, 4].map((index) => <span key={index} style={{ opacity: index < active ? 1 : 0.3 }} />)}</div>;
}

function SpinWheelModal({ phase, rotation, onSpin, onClose }: { phase: 'spinning' | 'won'; rotation: number; onSpin: () => void; onClose: () => void }) {
  return <div className="spin-overlay" role="dialog" aria-modal="true" aria-label="Roleta de desconto">
    <div className="spin-modal">
      <button className="spin-close" type="button" aria-label="Fechar" onClick={onClose}><X size={20} strokeWidth={2.4} /></button>
      {phase === 'spinning'
        ? <>
          <h2>Gire e ganhe um <span>Desconto Extra</span> de até 80%</h2>
          <div className="spin-wheel-wrap">
            <img className="spin-glow" src={wheelGlowImage} alt="" aria-hidden="true" />
            <img className="spin-wheel" src={wheelFaceImage} alt="Roleta de descontos" style={{ transform: `rotate(${rotation}deg)` }} />
            <img className="spin-pointer" src={wheelPointerImage} alt="" aria-hidden="true" />
          </div>
          <button className="spin-button" type="button" onClick={onSpin} disabled>GIRANDO...</button>
        </>
        : <>
          <h2 className="spin-won-title">Parabéns! 🎉</h2>
          <p className="spin-won-text">Você ganhou o <span>Maior Desconto Extra</span> 80%!</p>
          <div className="spin-wheel-wrap spin-wheel-wrap--won">
            <img className="spin-glow" src={wheelGlowImage} alt="" aria-hidden="true" />
            <img className="spin-wheel" src={wheelFaceImage} alt="Roleta de descontos" style={{ transform: `rotate(${rotation}deg)` }} />
            <img className="spin-pointer" src={wheelPointerImage} alt="" aria-hidden="true" />
          </div>
          <button className="spin-button" type="button" onClick={onClose}>ENTENDI</button>
        </>}
    </div>
  </div>;
}

function CheckoutModal({ plan, discount, onClose }: { plan: PurchasePlan; discount: number; onClose: () => void }) {
  const price = discount > 0 ? plan.discounted : plan.full;
  const saved = plan.full - price;
  const period = plan.id === 'trial' ? 'por 7 dias' : plan.id === '4week' ? 'por 4 semanas' : 'por 3 meses';
  return <div className="checkout-overlay" role="dialog" aria-modal="true" aria-label="Finalizar compra">
    <div className="checkout-modal">
      <button className="spin-close" type="button" aria-label="Fechar" onClick={onClose}><X size={20} strokeWidth={2.4} /></button>
      <h2>Finalizar compra</h2>
      <div className="checkout-rows">
        <div className="checkout-row"><span>Plano regular {plan.name.toLowerCase()}</span><strong>{formatBRL(plan.full)}</strong></div>
        {discount > 0 && <div className="checkout-row"><span>Desconto promocional de {discount}%</span><strong className="checkout-discount">-{formatBRL(saved)}</strong></div>}
        <div className="checkout-row"><span>Guia de Alongamento Pós-Treino</span><strong className="checkout-free">GRÁTIS</strong></div>
        <div className="checkout-divider" />
        <div className="checkout-row checkout-total"><span>Total hoje:</span><strong>{formatBRL(price)} <small>{period}</small></strong></div>
        {discount > 0 && <p className="checkout-saved">🔥 Você acabou de economizar {formatBRL(saved)} ({discount}% off)</p>}
      </div>
      <p className="checkout-security">✓ Todas as transações são seguras e criptografadas</p>
      <div className="checkout-method checkout-method--active"><span className="checkout-method-dot" />Pagamento em um clique</div>
      <div className="checkout-method"><span className="checkout-method-dot" />Cartão de crédito<span className="checkout-brands">VISA · MASTERCARD · AMEX</span></div>
      <button className="checkout-button" type="button" onClick={onClose}>CONTINUAR</button>
    </div>
  </div>;
}

function PurchaseScreen({ gender, activity, targetWeight, currentBodyType }: { gender: Gender; activity: string; targetWeight: string; currentBodyType: string }) {
  const [discount, setDiscount] = useState(0);
  const [spinOpen, setSpinOpen] = useState(false);
  const [spinPhase, setSpinPhase] = useState<'spinning' | 'won'>('spinning');
  const [rotation, setRotation] = useState(0);
  const [selectedPlanId, setSelectedPlanId] = useState('4week');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [headerSeconds, setHeaderSeconds] = useState(9 * 60 + 33);
  const [bannerMs, setBannerMs] = useState(9 * 60 * 1000 + 33 * 1000 + 405);
  const [showPurchaseHeader, setShowPurchaseHeader] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => setSpinOpen(true), 2000);
    return () => window.clearTimeout(timeout);
  }, []);
  useEffect(() => {
    const interval = window.setInterval(() => setHeaderSeconds((current) => (current > 0 ? current - 1 : 9 * 60 + 33)), 1000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    const interval = window.setInterval(() => setBannerMs((current) => (current > 0 ? current - 7 : 9 * 60 * 1000 + 33 * 1000 + 405)), 70);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 720);
    const updateHeader = () => {
      const ready = document.getElementById('purchase-plan-ready');
      const stories = document.getElementById('purchase-stories');
      const readyTop = ready?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const storiesTop = stories?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      setShowPurchaseHeader(!(readyTop <= 92 && storiesTop > 92));
    };
    updateViewport();
    updateHeader();
    window.addEventListener('resize', updateViewport);
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('scroll', updateHeader);
    };
  }, []);
  useEffect(() => {
    if (!isMobile) return;
    const interval = window.setInterval(() => setStoryIndex((index) => (index + 1) % successStories.length), 4000);
    return () => window.clearInterval(interval);
  }, [isMobile]);

  const spin = () => {
    setSpinPhase('spinning');
    setRotation((current) => current + 1980);
    window.setTimeout(() => setSpinPhase('won'), 4400);
  };
  const applyDiscount = () => { setDiscount(80); setSpinOpen(false); };

  const selectedPlan = purchasePlans.find((plan) => plan.id === selectedPlanId) ?? purchasePlans[1];
  const images = nowGoalImages[gender];
  const currentBodyOptions = gender === 'female' ? femaleCurrentBodyTypes : maleCurrentBodyTypes;
  const currentBodyImage = currentBodyOptions.find((option) => option.label === currentBodyType)?.image || (gender === 'female' ? overweightImages.female : overweightImages.male);
  const bannerMinutes = Math.floor(bannerMs / 60000);
  const bannerSeconds = Math.floor((bannerMs % 60000) / 1000);
  const bannerMilliseconds = bannerMs % 1000;
  const activityLabel = activity || 'Levemente ativo';
  const targetLabel = targetWeight ? `${targetWeight} kg` : '66 kg';

  return <section className="purchase-screen view-enter">
    <div className="purchase-marquee" aria-hidden="true"><div className="purchase-marquee-track">{Array.from({ length: 24 }, (_, index) => <span key={index}>⚡️Oferta Relâmpago</span>)}</div></div>
    <header className={`purchase-header${showPurchaseHeader ? '' : ' purchase-header--hidden'}`}>
      <div className="purchase-reserved">80% de desconto reservado para:</div>
      <div className="purchase-countdown"><span>Oferta termina em</span><strong>{padTwo(Math.floor(headerSeconds / 60))}<i>:</i>{padTwo(headerSeconds % 60)}</strong></div>
      <button className="purchase-cta" type="button" onClick={() => setCheckoutOpen(true)}>PEGAR MEU PLANO</button>
    </header>

    <div className="purchase-compare">
      <div className="purchase-compare-card">
        <div className="purchase-compare-labels"><span>Agora</span><span>Seu Objetivo</span></div>
        <div className="purchase-compare-people">
          <span className="purchase-compare-arrow" style={{ backgroundImage: `url(${compareArrowImage})` }} aria-hidden="true" />
          <div><img className="slide-in-left" src={currentBodyImage} alt="Você agora" /></div>
          <div><img className="slide-in-right" src={images.goal} alt="Seu objetivo" /></div>
        </div>
      </div>
      <div className="purchase-bodyfat">
        <div className="purchase-bodyfat-item">
          <small>Gordura corporal</small><strong>{images.fatNow}</strong><span className="purchase-bodyfat-line" /><small>Nível</small><LevelBar active={3} />
        </div>
        <span className="purchase-bodyfat-divider" aria-hidden="true" />
        <div className="purchase-bodyfat-item">
          <small>Gordura corporal</small><strong>{images.fatGoal}</strong><span className="purchase-bodyfat-line" /><small>Nível</small><LevelBar active={5} />
        </div>
      </div>
    </div>

    <div id="purchase-plan-ready" className="purchase-plan-ready">
      <h2>Seu Plano Personalizado está Pronto!</h2>
      <p>Com base no seu nível de intensidade atual: <strong>✅ {activityLabel}</strong></p>
      <div className="purchase-plan-targets">
        <div className="purchase-plan-target"><small>Peso Alvo</small><span><img src={targetWeightIcon} alt="" aria-hidden="true" />{targetLabel}</span></div>
        <span className="purchase-plan-target-divider" aria-hidden="true" />
        <div className="purchase-plan-target"><small>Nível Inicial</small><span><img src={startingLevelIcon} alt="" aria-hidden="true" />{activityLabel}</span></div>
      </div>
    </div>

    {discount > 0 && <div className="purchase-coupon-banner">
      <div className="purchase-coupon-off"><strong>{discount}%<small>off</small></strong><span>esperando por você!</span></div>
      <span className="purchase-coupon-separator" aria-hidden="true" />
      <div className="purchase-coupon-timer"><small>Esta oferta termina em</small><span>{padTwo(bannerMinutes)}<i>:</i>{padTwo(bannerSeconds)}<i>:</i><em>{padThree(bannerMilliseconds)}</em></span></div>
    </div>}

    <div className="purchase-sku">
      <div className="purchase-sku-list">
        {purchasePlans.map((plan) => {
          const isSelected = plan.id === selectedPlanId;
          const fullPerDay = plan.full / plan.days;
          const discountedPerDay = plan.discounted / plan.days;
          return <button key={plan.id} className={`purchase-sku-item${isSelected ? ' selected' : ''}${plan.popular ? ' popular' : ''}`} type="button" aria-pressed={isSelected} onClick={() => setSelectedPlanId(plan.id)}>
            {plan.popular && <span className="purchase-sku-flag">🎉MAIS POPULAR</span>}
            <span className="purchase-sku-circle" aria-hidden="true" />
            <span className="purchase-sku-content">
              <span className="purchase-sku-top"><span className="purchase-sku-name"><strong>{plan.name}</strong><span className="purchase-sku-price-group">{discount > 0 ? <><s>{formatBRL(plan.full)}</s><b>{formatBRL(plan.discounted)}</b></> : <b>{formatBRL(plan.full)}</b>}</span></span><span className="purchase-sku-perday-price">{formatBRL(discount > 0 ? discountedPerDay : fullPerDay)}</span></span>
              <span className="purchase-sku-perday">
                <small>por dia</small>
              </span>
            </span>
          </button>;
        })}
      </div>
      <div className="purchase-guarantee"><img src={guaranteeBadgeImage} alt="" aria-hidden="true" /><span>Garantia de Devolução de 100% do Dinheiro</span></div>
      <button className="purchase-main-cta" type="button" onClick={() => setCheckoutOpen(true)}><span>PEGAR MEU PLANO</span><i aria-hidden="true">→</i></button>
      <p className="purchase-tip">Para evitar qualquer interrupção, você concorda que o plano selecionado será renovado automaticamente pelo preço cheio em períodos sucessivos e você será cobrado {formatBRL(49.99)} a cada 4 semanas. Cancele quando quiser.</p>
      <div className="purchase-safe-payment"><img src={safePaymentImage} alt="Formas de pagamento seguras" /></div>
    </div>

    <div id="purchase-stories" className="purchase-stories">
      <h2>Nossos usuários alcançam seus objetivos</h2>
      <div className="purchase-stories-grid">
        {(isMobile ? [successStories[storyIndex]] : successStories).map((story) => <article className="purchase-story" key={story.short}>
          <div className="purchase-story-media"><img src={story.before} alt="Antes" /><img src={story.after} alt="Depois" /></div>
          <div className="purchase-story-info">
            <header><strong>{story.short}</strong><span>{story.date}</span></header>
            <div className="purchase-story-rate"><img src={storyStarsImage} alt="5 estrelas" /><span><img src={storyUserImage} alt="" aria-hidden="true" />- {story.user}</span></div>
            <p>{story.long}</p>
          </div>
        </article>)}
      </div>
    </div>

    <div className="purchase-faq">
      <h2>perguntas frequentes</h2>
      <div className="purchase-faq-list">
        {faqItems.map((item) => <div className="purchase-faq-item" key={item.question}><span className="purchase-faq-icon" aria-hidden="true">?</span><div><strong>{item.question}</strong><p>{item.answer}</p></div></div>)}
      </div>
    </div>

    <div className="purchase-slider">
      <h2>Maximize seus resultados com nosso aplicativo fácil de usar</h2>
      <div className="purchase-slider-track">
        {appSliderImages.map((image, index) => <img key={image} src={image} alt={`Tela do aplicativo ${index + 1}`} loading="lazy" />)}
      </div>
      <div className="purchase-slider-dots" aria-hidden="true">{appSliderImages.map((image, index) => <span key={image} className={index === 2 ? 'active' : ''} />)}</div>
    </div>

    <div className="purchase-love">
      <h2>Nossos usuários amam nosso plano</h2>
      <div className="purchase-love-list">
        {lovePlanReviews.map((review) => <div className="purchase-love-item" key={review.nick}>
          <div className="purchase-love-info"><img src={review.avatar} alt="" aria-hidden="true" /><strong>{review.nick}</strong><img className="purchase-love-source" src={reviewSourceImage} alt="" aria-hidden="true" /></div>
          <p>{review.text}</p>
        </div>)}
      </div>
    </div>

    <div className="purchase-star-nest">
      <div className="purchase-star-header"><img src={wheatLeftImage} alt="" aria-hidden="true" /><div><strong>60+ milhões</strong><span>começaram sua jornada fitness com a gente</span></div><img src={wheatRightImage} alt="" aria-hidden="true" /></div>
      <div className="purchase-star-card">
        <img src={starsCardImage} alt="5 estrelas" />
        <span className="purchase-star-divider" aria-hidden="true" />
        <img src={appStoreImage} alt="App Store" />
        <span className="purchase-star-divider" aria-hidden="true" />
        <img src={googlePlayImage} alt="Google Play" />
      </div>
      <p>mais de 32,5 mil avaliações de 5 estrelas</p>
    </div>

    <div className="purchase-what-you-get">
      <h2>O que você vai receber</h2>
      <p>Recursos bônus gratuitos desenvolvidos para ajudar você a alcançar seus objetivos: comunidade fitness, dicas de saúde e receitas.</p>
      <div className="purchase-platform"><img src={platformIconImage} alt="" aria-hidden="true" /><span>Celular 📱 + Tablet + PC 💻 Tudo disponível</span></div>
      <img className="purchase-platform-img" src={platformImage} alt="Plataformas disponíveis" loading="lazy" />
      <ul className="purchase-get-list">
        {whatYouGetItems.map((item) => <li key={item}><span className="purchase-get-check" aria-hidden="true">✓</span>{item}</li>)}
      </ul>
      <img className="purchase-weekly-img" src={weeklyImage} alt="Plano semanal" loading="lazy" /><div className="purchase-plan-ready purchase-plan-ready--secondary"><h2>Seu Plano Personalizado está Pronto!</h2><p>Seu programa completo está pronto para começar.</p></div>
    </div>

    <div className="purchase-money-back">
      <img src={moneyBackImage} alt="Garantia de devolução" loading="lazy" />
      <h2>Garantia de Devolução de 100% do Dinheiro</h2>
      <p>Estamos confiantes de que nosso programa vai funcionar para você, com resultados perceptíveis em até um mês! Se você não tiver os resultados desejados e puder demonstrar que seguiu as nossas orientações, faremos o reembolso total. Consulte nossa Política de Reembolso para todos os detalhes.</p>
      <div className="purchase-money-links"><a href="#privacidade">Política de Privacidade,</a><a href="#reembolso">Política de Reembolso,</a><a href="#termos">Termos de Serviço</a></div>
      <div className="purchase-safe-payment"><img src={safePaymentImage} alt="Formas de pagamento seguras" /></div>
    </div>

    <p className="purchase-copyright">Copyright © 2026 Tai Chi Vital. Todos os direitos reservados.</p>

    {spinOpen && <SpinWheelModal phase={spinPhase} rotation={rotation} onSpin={spin} onClose={applyDiscount} />}
    {checkoutOpen && <CheckoutModal plan={selectedPlan} discount={discount} onClose={() => setCheckoutOpen(false)} />}
  </section>;
}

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
  const [currentBodyType, setCurrentBodyType] = useState('');
  const [activity, setActivity] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const progressByScreen: Partial<Record<Screen, number>> = { gender: 1, goal: 2, tried: 4, 'current-body-type': 7, 'body-type': 8, 'target-zones': 10, 'best-shape': 11, bends: 12, activity: 13, focus: 15, sleep: 16, diets: 17, height: 18, weight: 19, 'dream-weight': 20, 'age-input': 21, 'goal-now': 22 };
  const goBack = () => {
    const previous: Partial<Record<Screen, Screen>> = { gender: 'age', 'gender-proof': 'gender', welcome: 'gender-proof', goal: 'welcome', tried: 'goal', 'tried-yes': 'tried', 'tried-no': 'tried', 'current-body-type': triedAnswer === 'yes' ? 'tried-yes' : 'tried-no', 'body-type': 'current-body-type', 'target-zones': 'body-type', 'chair-intro': 'target-zones', 'best-shape': 'chair-intro', bends: 'best-shape', activity: 'bends', 'ai-intro': 'activity', focus: 'ai-intro', sleep: 'focus', diets: 'sleep', height: 'diets', weight: 'height', 'dream-weight': 'weight', 'age-input': 'dream-weight', 'goal-now': 'age-input', 'profile-summary': 'goal-now', occasion: 'profile-summary', 'event-date': 'occasion', plan: 'event-date', 'app-promo': 'plan', mandar: 'app-promo', purchase: 'mandar' };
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
  const hideBack = screen === 'age' || screen === 'profile-summary' || screen === 'occasion' || screen === 'event-date' || screen === 'plan' || screen === 'analyzing' || screen === 'app-promo' || screen === 'mandar' || screen === 'purchase' || screen === 'complete';

  return <main className={`quiz-page screen-${screen}`}><Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} showBack={!hideBack} onBack={goBack} progress={progressByScreen[screen]} />{menuOpen && <MenuPanel onClose={() => setMenuOpen(false)} onHome={goHome} />}
    {screen === 'age' && <AgeScreen onSelect={(label) => { setAgeGroup(label); setScreen('gender'); }} />}
    {screen === 'gender' && <GenderScreen onSelect={selectGender} />}
    {screen === 'gender-proof' && <ProofScreen gender={gender} ageGroup={ageGroup} onContinue={() => setScreen('welcome')} />}
    {screen === 'welcome' && <WelcomeScreen gender={gender} onContinue={() => setScreen('goal')} />}
    {screen === 'goal' && <GoalScreen gender={gender} onSelect={() => setScreen('tried')} />}
    {screen === 'tried' && <TriedScreen onSelect={(answer) => { setTriedAnswer(answer); setScreen(answer === 'yes' ? 'tried-yes' : 'tried-no'); }} />}
    {(screen === 'tried-yes' || screen === 'tried-no') && <TriedProofScreen answer={triedAnswer} gender={gender} onContinue={() => setScreen('current-body-type')} />}
    {screen === 'current-body-type' && <CurrentBodyTypeScreen gender={gender} onSelect={(label) => { setCurrentBodyType(label); setScreen('body-type'); }} />}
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
    {screen === 'profile-summary' && <ProfileSummaryScreen gender={gender} ageGroup={ageGroup} currentBodyType={currentBodyType} bodyType={bodyType} activity={activity} height={height} weight={weight} onContinue={() => setScreen('occasion')} />}
    {screen === 'occasion' && <OccasionScreen onSelect={() => setScreen('event-date')} />}
    {screen === 'event-date' && <EventDateScreen value={eventDate} onChange={setEventDate} onContinue={() => setScreen('plan')} onSkip={() => setScreen('plan')} />}
    {screen === 'plan' && <PlanScreen currentWeight={weight} targetWeight={dreamWeight} eventDate={eventDate} onContinue={() => setScreen('analyzing')} />}
    {screen === 'analyzing' && <AnalyzingScreen onFinish={() => setScreen('app-promo')} />}
    {screen === 'app-promo' && <AppPromo onContinue={() => setScreen('mandar')} />}
    {screen === 'mandar' && <MandarScreen onContinue={() => setScreen('purchase')} />}
    {screen === 'purchase' && <PurchaseScreen gender={gender} activity={activity} targetWeight={dreamWeight} currentBodyType={currentBodyType} />}
    {screen === 'complete' && <CompleteScreen onRestart={goHome} />}
    {screen !== 'age' && screen !== 'profile-summary' && screen !== 'occasion' && screen !== 'event-date' && screen !== 'plan' && screen !== 'analyzing' && screen !== 'app-promo' && screen !== 'mandar' && screen !== 'purchase' && screen !== 'complete' }
  </main>;
}
