import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Armchair, ArrowLeft, Check, CircleHelp, Globe2, Menu, X } from 'lucide-react';

type Gender = 'female' | 'male';
type TriedAnswer = 'yes' | 'no';
type Screen =
  | 'age' | 'gender' | 'gender-proof' | 'welcome' | 'goal' | 'tried' | 'tried-yes' | 'tried-no'
  | 'current-body' | 'body-type' | 'target-zones' | 'chair-intro' | 'best-shape' | 'bends' | 'activity' | 'ai-intro'
  | 'focus' | 'sleep' | 'diets' | 'height' | 'weight' | 'dream-weight' | 'age-input' | 'goal-now'
  | 'profile-summary' | 'occasion' | 'event-date' | 'plan' | 'analyzing' | 'app-promo' | 'plan-ready' | 'purchase' | 'complete';

type ImageOption = { label: string; image: string; subtitle?: string };
type ZoneId = 'armsShoulders' | 'chest' | 'abs' | 'back' | 'glutes' | 'legs';
type ZoneOption = { id: ZoneId | 'fullBody' | 'fullBodySlimming'; label: string };
type BmiCategory = 'underweight' | 'normal' | 'overweight';
type Spot = { top: number; left: number; width: number; height: number };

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

// Posição (em % da PRÓPRIA imagem do corpo — o contêiner agora tem exatamente a proporção da imagem) de cada brilho.
// Cada gênero tem seus pontos. Se algum ficar fora do lugar, ajuste só os números daqui.
const zoneSpots: Record<Gender, Record<ZoneId, Spot[]>> = {
  female: {
    // um braço só (o que está com a mão na cintura)
    armsShoulders: [{ top: 18, left: 3, width: 36, height: 24 }],
    chest: [{ top: 24, left: 38, width: 34, height: 10 }],
    abs: [{ top: 34, left: 38, width: 33, height: 11 }],
    // costas e glúteos (mulher) deslocados ~30px para a esquerda (≈16% da largura da figura)
    back: [{ top: 22, left: 31, width: 26, height: 24 }],
    glutes: [{ top: 46, left: 18, width: 36, height: 11 }],
    legs: [
      { top: 52, left: 34, width: 50, height: 20 },
      { top: 72, left: 22, width: 44, height: 22 },
    ],
  },
  male: {
    armsShoulders: [{ top: 17, left: 1, width: 32, height: 26 }],
    chest: [{ top: 22, left: 33, width: 38, height: 11 }],
    abs: [{ top: 34, left: 33, width: 37, height: 12 }],
    back: [],
    glutes: [{ top: 47, left: 23, width: 42, height: 11 }],
    legs: [
      { top: 56, left: 26, width: 48, height: 22 },
      { top: 76, left: 24, width: 46, height: 18 },
    ],
  },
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

// ===== Novas constantes do quiz =====
const triedOptions: ImageOption[] = [
  { label: 'Sim', image: 'https://video.musclemonster.fit/webfunnel/a9/45/a945bd5021c69e1b26cb82db6ca3552a.webp' },
  { label: 'Não', image: 'https://video.musclemonster.fit/webfunnel/10/dc/10dcbf32e22d47905734fd252fc2c3b0.png' },
];
const currentBodyFemale: ImageOption[] = [
  { label: 'Magra', image: 'https://video.musclemonster.fit/webfunnel/ef/6d/ef6d6f5e8a475c3af32898eeed40858e.png' },
  { label: 'Porte médio', image: 'https://video.musclemonster.fit/webfunnel/4d/61/4d61d784a2274ded3d36998209d21d43.png' },
  { label: 'Corpulenta', image: 'https://video.musclemonster.fit/webfunnel/49/6d/496d85204bd15b149451bb98b57642e1.png' },
  { label: 'Tamanho extra', image: 'https://video.musclemonster.fit/webfunnel/2e/db/2edb4fc2c4152f66fdeab2b5b7cfbc72.png' },
];
const currentBodyMale: ImageOption[] = [
  { label: 'Magro', image: 'https://video.musclemonster.fit/webfunnel/d0/a1/d0a139fdb8530d06f81cd3c9dd46bba7.webp' },
  { label: 'Porte médio', image: 'https://video.musclemonster.fit/webfunnel/b9/35/b93523955e719751c46b4d6955df38ee.webp' },
  { label: 'Robusto', image: 'https://video.musclemonster.fit/webfunnel/6f/90/6f90f41989a4088278e83a842691c946.webp' },
  { label: 'Acima do peso', image: 'https://video.musclemonster.fit/webfunnel/29/fc/29fc0dc02290c2e65467b04f3b329cbd.webp' },
];
// A última faixa (corpo mais gordo) mostra ">45%" no checkout, igual à versão original
const fatByBody: Record<Gender, string[]> = {
  male: ['8–14%', '15–20%', '21–27%', '>45%'],
  female: ['14–20%', '21–27%', '28–33%', '>45%'],
};
const fatManImage = 'https://video.musclemonster.fit/webfunnel/f3/08/f308fc4d55dc5ce4cc708262cc0c0499.webp';
const fatWomanImage = 'https://video.musclemonster.fit/webfunnel/c3/de/c3de2021432e021c91625f92fbf0c82d.webp';
const fatImages: Record<Gender, string> = { male: fatManImage, female: fatWomanImage };
const riskImage = 'https://dailyyogaappimage.dailyyoga.com/fe/18/fe18bb472afb4cbf9143ab7d833b3fef.webp';
const ageInfoImage = 'https://video.musclemonster.fit/webfunnel/1f/03/1f03cc8af9aba2eda81e6e4d5fde44aa.png';
const heightInfoImage = 'https://video.musclemonster.fit/webfunnel/e4/1a/e41a32eda14f2b032a9b35dbac0ca4ff.png';

// ===== Purchase page assets =====
const compareArrowImage = 'https://dailyyogaappimage.dailyyoga.com/71/79/7179dc0690655f914f8d2b205b09a651.png';
const targetWeightIcon = 'https://dailyyogaappimage.dailyyoga.com/4e/07/4e070d65bbfb45b6fbc1329cb023e308.webp';
const startingLevelIcon = 'https://dailyyogaappimage.dailyyoga.com/07/a2/07a2ba6765ccaa410f43594877343381.webp';
const guaranteeBadgeImage = 'https://dailyyogaappimage.dailyyoga.com/75/58/7558a61b2e3ac4cb0065409ebcb69f31.webp';
const safePaymentImage = 'https://dailyyogaappimage.dailyyoga.com/40/88/4088513dbd44655f4ffd384fb5935754.webp';
const moneyBackImage = 'https://dailyyogaappimage.dailyyoga.com/a8/dc/a8dc01451f7374a23bb6c5866deee8cb.png';
const storyStarsImage = 'https://dailyyogaappimage.dailyyoga.com/56/2d/562d88940f26341cfb559cf622f47f9d.png';
const storyUserImage = 'https://dailyyogaappimage.dailyyoga.com/ea/43/ea4341eb9f3c712a51ad210a1a117952.webp';
const wheelPointerImage = 'https://dailyyogaappimage.dailyyoga.com/05/24/0524aa3f5cbd3315acb57d3aa4717b0a.webp';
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

const nowGoalImages: Record<Gender, { now: string; goal: string; fatGoal: string }> = {
  male: {
    now: 'https://video.musclemonster.fit/webfunnel/69/1a/691af99b8e5359c3894a70a8ff8cc028.webp',
    goal: 'https://video.musclemonster.fit/webfunnel/21/55/21550aee1712ef06231d3a1238b50e85.webp',
    fatGoal: '8–12%',
  },
  female: {
    now: 'https://video.musclemonster.fit/webfunnel/c3/de/c3de2021432e021c91625f92fbf0c82d.webp',
    goal: 'https://video.musclemonster.fit/webfunnel/3a/8c/3a8ce95465688298e66dbb78724465e5.webp',
    fatGoal: '18–24%',
  },
};

const appSliderImages = [
  'https://video.musclemonster.fit/webfunnel/7f/b9/7fb9a57bd1545896e24e0161841fcc0c.webp',
  'https://video.musclemonster.fit/webfunnel/d9/63/d963927efe4aee57bb15018aefbf1689.webp',
  'https://video.musclemonster.fit/webfunnel/a4/45/a445eb82be14711611c499ecd274ca3e.webp',
  'https://video.musclemonster.fit/webfunnel/00/8f/008f182c7b9d27e7a0ebcb710a2cc038.webp',
  'https://video.musclemonster.fit/webfunnel/21/b9/21b9186b9af5c61d0c211f857072cc49.png',
];

// Imagens da tela "Analisando seus dados": só fotos de exercício na cadeira / corpos / app (sem as imagens de ícone/emoji das opções)
const allQuizImages = Array.from(new Set([
  ...analysisImages, ...Object.values(spImages), ...Object.values(wlcmImages), ...Object.values(greatImages),
  ...Object.values(chairImages), ...Object.values(targetImages), ...Object.values(aiImages), ...Object.values(sleepImages),
  goalNowImage, ...Object.values(summaryImages), ...Object.values(nowGoalImages).flatMap((item) => [item.now, item.goal]),
  ...currentBodyFemale.map((o) => o.image), ...currentBodyMale.map((o) => o.image),
  ...femaleBodyTypes.map((o) => o.image), ...maleBodyTypes.map((o) => o.image),
  fatWomanImage, ...appSliderImages,
].filter(Boolean)));
const ANALYSIS_ROW_COUNT = 4;
const ANALYSIS_TOTAL_MS = 15000;
const analysisRows = Array.from({ length: ANALYSIS_ROW_COUNT }, (_, row) => allQuizImages.filter((_, index) => index % ANALYSIS_ROW_COUNT === row));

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
  'Recursos gratuitos especiais criados para ajudar você a alcançar seus objetivos: comunidade fitness, dicas de saúde e dicas de receitas',
];

// ===== LINKS DE CHECKOUT =====
// Troque cada link abaixo pelo link de checkout real de cada plano.
// Ao clicar em "PEGAR MEU PLANO", a pessoa é enviada para o link do plano que estiver selecionado.
const CHECKOUT_LINKS = {
  trial: 'https://SEU-CHECKOUT.com/teste-7-dias',
  '4week': 'https://SEU-CHECKOUT.com/plano-4-semanas',
  '3month': 'https://SEU-CHECKOUT.com/plano-3-meses',
};

type PurchasePlan = { id: string; name: string; full: number; discounted: number; days: number; checkoutUrl: string; popular?: boolean };
const purchasePlans: PurchasePlan[] = [
  { id: 'trial', name: 'TESTE DE 7 DIAS', full: 19.96, discounted: 4.99, days: 7, checkoutUrl: CHECKOUT_LINKS.trial },
  { id: '4week', name: 'PLANO DE 4 SEMANAS', full: 49.95, discounted: 9.99, days: 28, checkoutUrl: CHECKOUT_LINKS['4week'], popular: true },
  { id: '3month', name: 'PLANO DE 3 MESES', full: 79.13, discounted: 18.99, days: 90, checkoutUrl: CHECKOUT_LINKS['3month'] },
];

const TIMER_START_MS = (9 * 60 + 33) * 1000 + 405;

// ===== Roleta de desconto =====
type WheelSegment = { lines: string[]; fill: string; color: string };
const WHEEL_SEGMENTS: WheelSegment[] = [
  { lines: ['16%', 'OFF'], fill: '#ff9a5b', color: '#ffffff' },
  { lines: ['Boa', 'tentativa'], fill: '#fff4ea', color: '#17223e' },
  { lines: ['40%', 'OFF'], fill: '#ff7a3d', color: '#ffffff' },
  { lines: ['Boa', 'tentativa'], fill: '#fff4ea', color: '#17223e' },
  { lines: ['JACKPOT'], fill: '#e8412a', color: '#ffffff' },
  { lines: ['Boa', 'tentativa'], fill: '#fff4ea', color: '#17223e' },
];
const WHEEL_JACKPOT_INDEX = 4;
// Ângulo (em graus, sentido horário a partir do topo) do centro do JACKPOT = 240°. Para ele parar sob o ponteiro (topo),
// a roleta precisa girar um valor que, somado a 240, dê múltiplo de 360 → 120 (+ voltas completas).
const WHEEL_FINAL_ROTATION = 360 * 6 + (360 - WHEEL_JACKPOT_INDEX * 60) + 6;
const WHEEL_SPIN_MS = 8000;
const WHEEL_AUTO_SPIN_DELAY_MS = 3000;
const PURCHASE_OFFER_DELAY_MS = 6000;

const wheelPoint = (angle: number, radius: number) => {
  const rad = (angle * Math.PI) / 180;
  return `${(100 + radius * Math.sin(rad)).toFixed(2)} ${(100 - radius * Math.cos(rad)).toFixed(2)}`;
};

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

function LanguagePill() { return ; }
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
  const ageText = `mais de ${parseInt(ageGroup, 10) || 50} anos`;
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout proof-layout"><div className="feature-copy centered-copy"><h1>{isFemale ? <>Mais de 10 milhões<br />de mulheres</> : <>Mais de 30 milhões<br />de homens</>}</h1><p>{isFemale ? <>com <b>{ageText}</b> já experimentaram o TaiChiVital®</> : <>já começaram sua jornada de <strong>Tai Chi na Cadeira</strong> com a gente</>}</p></div><img className="feature-image proof-image" src={spImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function WelcomeScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) {
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Bem-vindo à sua jornada de Tai Chi na Cadeira!</h1><p>Sem tapete, sem pulos — ideal para as articulações! Ative todos os músculos do corpo usando apenas uma cadeira.</p></div><img className="feature-image" src={wlcmImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function GoalScreen({ gender, onSelect }: { gender: Gender; onSelect: () => void }) { return <ChoiceListScreen title="O que você quer alcançar?" options={gender === 'female' ? femaleGoals : maleGoals} onSelect={onSelect} className="goal-list" />; }

function TriedScreen({ onSelect }: { onSelect: (answer: TriedAnswer) => void }) {
  return <ChoiceListScreen title="Você já experimentou o Tai Chi na Cadeira?" options={triedOptions} onSelect={(label) => onSelect(label === 'Sim' ? 'yes' : 'no')} className="body-type-list" />;
}

function TriedProofScreen({ answer, gender, onContinue }: { answer: TriedAnswer; gender: Gender; onContinue: () => void }) {
  const hasTried = answer === 'yes';
  return <section className="feature-screen view-enter"><LanguagePill /><div className="feature-layout tried-layout"><div className="feature-copy"><h1>{hasTried ? <>Ótimo! Você já viu<br />como o Tai Chi na<br />Cadeira é incrível!</> : <>Confie em mim!<br />Vale a pena tentar.</>}</h1><p>O Tai Chi na Cadeira libera <strong>força sem esforço.</strong> Ele capacita você a:</p><ul className="benefit-list"><li><b>Mova-se livremente</b>—desenvolva mobilidade articular sem forçar os músculos.</li><li><b>Mantenha-se ativo com segurança</b>—estimule a circulação sentado ou em pé.</li><li><b>Desafie limitações</b>—transforme qualquer espaço em seu estúdio fitness.</li></ul></div><img className="feature-image" src={greatImages[gender]} alt="Pessoa praticando Tai Chi na cadeira" /></div><ContinueButton onClick={onContinue} /></section>;
}

function CurrentBodyScreen({ gender, onSelect }: { gender: Gender; onSelect: (label: string) => void }) {
  return <ChoiceListScreen title="Escolha o seu tipo de corpo atual" options={gender === 'female' ? currentBodyFemale : currentBodyMale} onSelect={onSelect} className="body-type-list" />;
}

function BodyTypeScreen({ gender, onSelect }: { gender: Gender; onSelect: (label: string) => void }) { return <ChoiceListScreen title="Escolha o tipo de corpo que você deseja ter" options={gender === 'female' ? femaleBodyTypes : maleBodyTypes} onSelect={onSelect} className="body-type-list" />; }

function BodyFigure({ gender, selectedZones }: { gender: Gender; selectedZones: ZoneId[] }) {
  const active = new Set(selectedZones);
  return <div className={`body-figure ${gender}`}><img src={targetImages[gender]} alt="Figura mostrando as áreas do corpo selecionadas" /><div className="zone-overlay" aria-hidden="true">{allZones[gender].flatMap((zone) => zoneSpots[gender][zone].map((spot, index) => <span key={`${zone}-${index}`} className={`zone-glow${active.has(zone) ? ' active' : ''}`} style={{ top: `${spot.top}%`, left: `${spot.left}%`, width: `${spot.width}%`, height: `${spot.height}%` }} />))}</div></div>;
}

function TargetZonesScreen({ gender, selectedZones, onToggle, onContinue }: { gender: Gender; selectedZones: ZoneId[]; onToggle: (id: ZoneOption['id']) => void; onContinue: () => void }) {
  const options = targetZoneSets[gender];
  const fullId = gender === 'female' ? 'fullBodySlimming' : 'fullBody';
  const fullSelected = selectedZones.length === allZones[gender].length;
  return <section className="target-screen view-enter"><LanguagePill /><h1>Escolha as áreas que você quer trabalhar</h1><div className="target-layout"><BodyFigure gender={gender} selectedZones={selectedZones} /><div className="target-options">{options.map((option) => { const selected = option.id === fullId ? fullSelected : selectedZones.includes(option.id as ZoneId); return <button key={option.id} className={`target-option${selected ? ' selected' : ''}`} type="button" aria-pressed={selected} onClick={() => onToggle(option.id)}>{option.label}</button>; })}</div></div><ContinueButton onClick={onContinue} disabled={selectedZones.length === 0} /></section>;
}

function ChairIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Seu corpo ideal começa com um assento – sem esforço!</h1><p>O Tai Chi na Cadeira oferece queima de gordura amiga das articulações e fortalecimento de baixo impacto, ajudando você a progredir com segurança rumo aos seus objetivos. Seja para recuperar sua forma favorita ou descobrir uma versão mais forte de si, cada movimento sentado é pensado para respeitar seu corpo e entregar resultados reais.</p></div><img className="feature-image intro-image" src={chairImages[gender]} alt="Pessoa fazendo Tai Chi sentada" /></div><ContinueButton onClick={onContinue} /></section>; }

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

function HeightScreen({ height, onChange, onContinue }: { height: string; onChange: (value: string) => void; onContinue: () => void }) { return <NumberInputScreen question="Qual é a sua altura?" unit="cm" unitToggle={['FT' ,'CM']} value={height} onChange={onChange} min={90} max={243} helper="Insira um valor de 90 cm a 243 cm" info={<MeasureInfoCard title="Calculando seu índice de massa corporal (IMC)" image={heightInfoImage}>O IMC é uma ferramenta comum para avaliar o risco de diversos problemas de saúde.</MeasureInfoCard>} onContinue={onContinue} />; }
function getBmiCategory(bmi: number): BmiCategory { if (bmi < 18.5) return 'underweight'; if (bmi < 25) return 'normal'; return 'overweight'; }
function getBmiLevel(bmi: number) {
  if (bmi < 18.5) return { label: 'Abaixo do peso', color: '#3293de', bg: '#dbefff' };
  if (bmi < 25) return { label: 'Normal', color: '#37b958', bg: '#daf7e1' };
  if (bmi < 30) return { label: 'Acima do peso', color: '#ff8f24', bg: '#ffe5cd' };
  return { label: 'Obeso', color: '#f24a35', bg: '#fde0dc' };
}

function BmiCard({ bmi }: { bmi: number }) {
  const category = getBmiCategory(bmi);
  const level = getBmiLevel(bmi);
  const marker = Math.min(96, Math.max(4, ((bmi - 12) / 28) * 100));
  return <div className="bmi-card" role="status"><div className="bmi-card-header"><strong>Seu IMC:</strong><span className="bmi-status" style={{ color: level.color, background: level.bg }}>{level.label}</span></div><div className="bmi-meter"><span className="bmi-marker" style={{ left: `${marker}%`, background: level.color, '--c': level.color } as CSSProperties}>{bmi.toFixed(1)}</span></div><div className="bmi-labels"><span>Abaixo do peso</span><span>Normal</span><span>Acima do peso</span></div><p>{bmiMessages[category]}</p></div>;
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

function AgeInputScreen({ age, onChange, onContinue }: { age: string; onChange: (value: string) => void; onContinue: () => void }) { return <NumberInputScreen question="Qual é a sua idade?" unit="" unitToggle={['', '']} value={age} onChange={onChange} min={13} max={100} helper="" info={<MeasureInfoCard title="Pedimos sua idade para personalizar seu plano." image={ageInfoImage}>Vamos personalizar um plano de treino adequado à sua faixa etária.</MeasureInfoCard>} onContinue={onContinue} className="age-input-screen" />; }

function ProfileSummaryScreen({ gender, ageGroup, currentBody, activity, height, weight, onContinue }: { gender: Gender; ageGroup: string; currentBody: string; activity: string; height: string; weight: string; onContinue: () => void }) {
  const heightM = Number(height) / 100;
  const bmi = Number(weight) / (heightM * heightM);
  const category = getBmiCategory(bmi);
  const isNormal = category === 'normal';
  const riskTitle = isNormal ? 'Bom ponto de partida de IMC para objetivos fitness' : 'Riscos de um IMC pouco saudável';
  const bmiText = isNormal
    ? 'Com base em pesquisas, um percentual ideal de gordura corporal para começar a ganhar músculo e construir um corpo em forma mais rápido fica entre 18% e 25%.'
    : 'Pressão arterial elevada, doenças cardiovasculares, acidentes vasculares cerebrais, diabetes mellitus tipo 2, certos tipos de câncer, doença articular degenerativa, desconforto lombar e aumento geral do risco de mortalidade.';
  const shapeOptions = gender === 'female' ? currentBodyFemale : currentBodyMale;
  const bodyIdx = shapeOptions.findIndex((option) => option.label === currentBody);
  const profileImage = bodyIdx === 3 ? fatImages[gender] : bodyIdx >= 0 ? shapeOptions[bodyIdx].image : summaryImages[gender];
  return <section className="profile-summary-screen view-enter"><LanguagePill /><h1>Aqui está o resumo do seu perfil de saúde</h1><div className="profile-summary-layout"><div className="profile-summary-card"><div className="profile-person"><img src={profileImage} alt="Pessoa representando seu perfil" /></div><div className="profile-facts"><div className="profile-fact"><img src={fitnessImage} alt="" /><span><small>Nível de atividade</small><strong>{activity || 'Moderadamente ativo'}</strong></span></div><div className="profile-fact"><img src={targetImage} alt="" /><span><small>Tipo físico</small><strong>{currentBody || 'Personalizado'}</strong></span></div><div className="profile-fact"><img src={ageGroupImage} alt="" /><span><small>Faixa etária</small><strong>{ageGroup || 'Sua faixa etária'}</strong></span></div></div></div><div className="profile-bmi-card"><h2>Índice de Massa Corporal (IMC)</h2><strong className="profile-bmi-value">Você — {Number.isFinite(bmi) ? bmi.toFixed(1) : '—'}</strong><p className="profile-bmi-normal">Normal — 21,5</p><div className="profile-bmi-meter"><span className={`profile-bmi-marker ${category}`} style={{ left: `${Math.min(96, Math.max(4, ((bmi - 12) / 28) * 100))}%` }} /></div><div className="profile-bmi-labels"><span>BAIXO</span><span>NORMAL</span><span>OBESO</span></div><div className={`profile-risk-card ${category}`}>{!isNormal && <img className="profile-risk-image" src={riskImage} alt="" />}<div><strong>{riskTitle}</strong><p>{bmiText}</p></div></div></div></div><ContinueButton onClick={onContinue} /></section>;
}

function OccasionScreen({ onSelect }: { onSelect: (label: string) => void }) { return <section className="occasion-screen choice-screen view-enter"><LanguagePill /><h1>Existe alguma ocasião especial se aproximando?</h1><p className="occasion-subtitle">Com motivação, seus objetivos ficarão mais fáceis de alcançar.</p><div className="occasion-list">{occasionOptions.map((option) => <button className="choice-card occasion-card" key={option.label} type="button" onClick={() => onSelect(option.label)}><span className="choice-text"><strong>{option.label}</strong></span><img src={option.image} alt="" aria-hidden="true" /></button>)}</div></section>; }

const toISODate = (date: Date) => `${date.getFullYear()}-${padTwo(date.getMonth() + 1)}-${padTwo(date.getDate())}`;

// Data de hoje (fuso local) no formato AAAA-MM-DD
const todayISO = () => toISODate(new Date());

// Data daqui a 3 meses (mesmo dia; se o mês de destino for mais curto, usa o último dia dele) no formato AAAA-MM-DD
const threeMonthsISO = () => {
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() + 3, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(now.getDate(), lastDay));
  return toISODate(target);
};

// Converte "2026-12-25" (valor interno do <input type="date">) em "25/12/2026" (formato Brasil)
const formatDateBR = (iso: string) => {
  const [year, month, day] = iso.split('-');
  return year && month && day ? `${day}/${month}/${year}` : '';
};

function EventDateScreen({ value, onChange, onContinue, onSkip }: { value: string; onChange: (value: string) => void; onContinue: () => void; onSkip: () => void }) {
  const today = todayISO();
  return <section className="event-date-screen view-enter"><LanguagePill /><h1>Quando será o seu evento?</h1><p>Quando soubermos disso, poderemos montar um plano para ajudar você a entrar em forma.<br />Seus dados não serão compartilhados com terceiros.</p><div className="date-field"><span className={`date-display${value ? ' filled' : ''}`}>{value ? formatDateBR(value) : 'dd/mm/aaaa'}</span><input className="date-input" type="date" lang="pt-BR" min={today} value={value} onChange={(event) => onChange(event.target.value)} onClick={(event) => { try { (event.currentTarget as HTMLInputElement & { showPicker?: () => void }).showPicker?.(); } catch { /* alguns navegadores não permitem */ } }} aria-label="Data do evento (dd/mm/aaaa)" /></div><ContinueButton onClick={onContinue} disabled={!value} /><button className="skip-button" type="button" onClick={onSkip}>Pular esta pergunta</button></section>;
}

function PlanChart({ current, target }: { current: number; target: number }) {
  const diff = current - target;
  const values = [current, current - diff * 0.2, current - diff * 0.6, target].map((value) => Math.round(value * 10) / 10);
  const xs = [45, 140, 240, 340];
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const ys = values.map((value) => 66 + ((max - value) / span) * 70);
  let line = `M${xs[0]} ${ys[0]}`;
  for (let i = 1; i < xs.length; i += 1) {
    const mid = (xs[i - 1] + xs[i]) / 2;
    line += ` C${mid} ${ys[i - 1]}, ${mid} ${ys[i]}, ${xs[i]} ${ys[i]}`;
  }
  const area = `${line} L${xs[3]} 160 L${xs[0]} 160 Z`;
  const now = new Date();
  const months = [0, 1, 2, 3].map((offset) => new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(new Date(now.getFullYear(), now.getMonth() + offset, 1)).replace('.', ''));
  const fmt = (value: number) => `${String(value).replace('.', ',')} kg`;
  const delay = (index: number) => `${(0.15 + ((xs[index] - xs[0]) / (xs[3] - xs[0])) * 2.1).toFixed(2)}s`;
  const stroke = ['#fa3b24', '#ff9b2f', '#ff9b2f', '#43bae8'];
  return <div className="chart-card"><svg viewBox="0 0 410 175" role="img" aria-label="Gráfico de progresso estimado"><defs><linearGradient id="plan-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff9a5b" stopOpacity=".34" /><stop offset="1" stopColor="#ff9a5b" stopOpacity=".03" /></linearGradient><linearGradient id="plan-line" x1="0" x2="1"><stop stopColor="#ff552c" /><stop offset=".6" stopColor="#ff9d2d" /><stop offset="1" stopColor="#52c9f5" /></linearGradient><clipPath id="plan-clip"><rect x="0" y="0" width="0" height="175"><animate attributeName="width" from="0" to="410" dur="2.4s" begin="0s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" /></rect></clipPath></defs><g className="chart-grid">{xs.map((x) => <path key={x} d={`M${x} 30V160`} />)}<path d="M25 160H385" /></g><g clipPath="url(#plan-clip)"><path className="chart-area" d={area} /><path className="chart-line" d={line} /></g>{xs.map((x, index) => <g key={x}><circle className="chart-point" cx={x} cy={ys[index]} r={index === 0 || index === 3 ? 6 : 5} style={{ animationDelay: delay(index), stroke: stroke[index] }} /><g className="chart-tag" style={{ animationDelay: delay(index) }}><rect x={x - 31} y={ys[index] - 40} width="62" height="24" rx="5" fill="#ff7627" /><polygon points={`${x - 5},${ys[index] - 16} ${x + 5},${ys[index] - 16} ${x},${ys[index] - 9}`} fill="#ff7627" /><text x={x} y={ys[index] - 28} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="#fff">{fmt(values[index])}</text>{index === 3 && <><text x={x} y={ys[index] - 57} textAnchor="middle" fontSize="10" fontWeight="700" fill="#17223e">Resultado</text><text x={x} y={ys[index] - 46} textAnchor="middle" fontSize="10" fontWeight="700" fill="#17223e">esperado</text></>}</g></g>)}</svg><div className="chart-months">{months.map((month, index) => <span key={`${month}-${index}`} style={{ left: `${(xs[index] / 410) * 100}%` }}>{month}</span>)}</div></div>;
}

function PlanScreen({ currentWeight, targetWeight, onContinue }: { currentWeight: string; targetWeight: string; onContinue: () => void }) {
  const current = Number(currentWeight) || 80;
  const target = Number(targetWeight) || Math.max(30, current - 10);
  const today = new Date();
  const goalDate = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate(), 12);
  return <section className="plan-screen view-enter"><LanguagePill /><div className="plan-layout"><div className="plan-copy"><h1>Acreditamos que este é o plano que você vai precisar — diferente de qualquer outro.</h1><p>Com base nas informações que você forneceu, você alcançará seu objetivo</p><strong>{Math.round(target)} kg até {new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }).format(goalDate)}</strong><span>Prepare-se para surpreender todo mundo</span></div><PlanChart current={current} target={target} /></div><ContinueButton onClick={onContinue} /></section>;
}

function AnalyzingScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => setProgress((current) => Math.min(current + 1, 100)), ANALYSIS_TOTAL_MS / 100);
    const timeout = window.setTimeout(onFinish, ANALYSIS_TOTAL_MS + 600);
    return () => { window.clearInterval(interval); window.clearTimeout(timeout); };
  }, [onFinish]);
  const showFeatured = progress >= 78;
  const statusText = progress < 30 ? 'Analisando o seu perfil...' : progress < 60 ? 'Calculando suas metas...' : progress < 90 ? 'Personalizando seus treinos...' : 'Criando seu plano personalizado.';
  return <section className="analyzing-screen view-enter"><div className="analysis-progress"><span className="progress-ring" style={{ '--progress': `${progress * 3.6}deg` } as CSSProperties}>{progress}%</span><strong>{statusText}</strong></div><h1>Analisando seus dados</h1><p>Aguarde enquanto criamos seu plano personalizado</p>{showFeatured ? <div className="featured-analysis"><img src={analysisFeaturedImage} alt="Resultados do programa" /><div className="rating-card"><strong>32,5 mil</strong><span>★★★★★</span><small>Avaliações de 5 estrelas</small></div></div> : <div className="analysis-marquee">{analysisRows.map((row, rowIndex) => <div className={`analysis-row${rowIndex % 2 === 1 ? ' reverse' : ''}`} key={rowIndex}><div className="analysis-row-track" style={{ animationDuration: `${Math.max(30, row.length * 2.6)}s`, animationDelay: `-${rowIndex * 7}s` }}>{[...row, ...row].map((image, index) => <img key={`${image}-${index}`} src={image} alt="" aria-hidden="true" />)}</div></div>)}</div>}</section>;
}

function GoalNowScreen({ onContinue }: { onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Ótimo! Agora entendemos o seu objetivo!</h1><p>Com mais de 1.000 guias de movimentos passo a passo e mais de 500 planos de treino criados por especialistas, personalizamos cada sessão para as suas necessidades. Sua transformação começa agora!</p></div><img className="feature-image intro-image" src={goalNowImage} alt="Pessoa se exercitando em casa" /></div><ContinueButton onClick={onContinue} /></section>; }
function AiIntroScreen({ gender, onContinue }: { gender: Gender; onContinue: () => void }) { return <section className="feature-screen intro-screen view-enter"><LanguagePill /><div className="feature-layout"><div className="feature-copy"><h1>Tenha resultados impressionantes em apenas <strong>15 minutos</strong> por dia!</h1><p>Como seu parceiro fitness com inteligência artificial, otimizamos continuamente os seus treinos com base no seu desempenho e na evolução dos seus objetivos.</p></div><img className="feature-image intro-image" src={aiImages[gender]} alt="Pessoa se exercitando" /></div><ContinueButton onClick={onContinue} /></section>; }

function AppPromo({ onContinue }: { onContinue: () => void }) { return <section className="app-promo-screen view-enter"><LanguagePill /><div className="app-promo-layout"><div className="app-promo-copy"><img className="number-one-image" src={numberOneImage} alt="Aplicativo fitness número um" /><h1>Comece sua jornada de Tai Chi na Cadeira agora!</h1><p>A escolha de milhões para se movimentar melhor, ganhar confiança e cuidar do corpo todos os dias.</p></div><img className="app-promo-photo" src={promoImage} alt="Homem sorrindo com o aplicativo" /></div><p className="save-data-copy">Crie uma conta para salvar seus dados</p><ContinueButton onClick={onContinue} /></section>; }

function PlanReadyScreen({ onContinue }: { onContinue: () => void }) {
  // O peso começa no topo (Agora) e DESCE até a Semana 4
  return <section className="plan-ready-screen view-enter"><LanguagePill />
    <div className="plan-ready-body">
      <h1 className="plan-ready-heading">Seu Peso</h1>
      <div className="ready-chart">
        <svg viewBox="0 0 420 290" role="img" aria-label="Gráfico de progresso em 4 semanas">
          <defs>
            <linearGradient id="ready-line" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ff3b1f" /><stop offset=".3" stopColor="#ff9b2f" /><stop offset=".55" stopColor="#f4df25" /><stop offset=".78" stopColor="#52e0b8" /><stop offset="1" stopColor="#43bae8" /></linearGradient>
            <linearGradient id="ready-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f2a0a8" stopOpacity=".55" /><stop offset="1" stopColor="#f6c7a6" stopOpacity=".05" /></linearGradient>
            <clipPath id="ready-clip"><rect x="0" y="0" width="0" height="290"><animate attributeName="width" from="0" to="420" dur="2.6s" begin="0s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" /></rect></clipPath>
          </defs>
          <g className="ready-grid"><path d="M20 32H400" /><path d="M20 92H400" /><path d="M20 152H400" /><path d="M20 212H400" /><path d="M20 252H400" /><path d="M60 32V252" /><path d="M358 32V252" /></g>
          <g clipPath="url(#ready-clip)">
            <path d="M60 32 C95 36, 105 49, 130 84 C155 119, 175 146, 215 152 C255 156, 285 152, 310 172 C330 188, 345 214, 358 232 L358 252 L60 252 Z" fill="url(#ready-fill)" />
            <path d="M60 32 C95 36, 105 49, 130 84 C155 119, 175 146, 215 152 C255 156, 285 152, 310 172 C330 188, 345 214, 358 232" fill="none" stroke="url(#ready-line)" strokeWidth="5" strokeLinecap="round" />
          </g>
          <circle className="chart-point" cx="60" cy="32" r="7" style={{ animationDelay: '0.1s', stroke: '#fa3b24', strokeWidth: 4 }} />
          <g className="chart-tag" style={{ animationDelay: '0.2s' }}><rect x="28" y="50" width="64" height="28" rx="5" fill="#ff7627" /><polygon points="54,50 66,50 60,42" fill="#ff7627" /><text x="60" y="64" textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#fff">Agora</text></g>
          <circle className="chart-point" cx="358" cy="232" r="7" style={{ animationDelay: '2.3s', stroke: '#43bae8', strokeWidth: 4 }} />
          <g className="chart-tag" style={{ animationDelay: '2.3s' }}><rect x="228" y="210" width="100" height="44" rx="5" fill="#ff7627" /><polygon points="328,226 328,238 346,232" fill="#ff7627" /><text x="278" y="224" textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#fff">Após</text><text x="278" y="241" textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#fff">4 semanas</text></g>
          <g className="ready-weeks"><text x="55" y="278" textAnchor="middle">Semana 1</text><text x="150" y="278" textAnchor="middle">Semana 2</text><text x="248" y="278" textAnchor="middle">Semana 3</text><text x="345" y="278" textAnchor="middle">Semana 4</text></g>
        </svg>
      </div>
      <h2 className="plan-ready-title">Seu <span>Plano de Tai Chi na Cadeira</span> de 4 semanas está pronto!</h2>
    </div>
    <ContinueButton onClick={onContinue} />
  </section>;
}

function CompleteScreen({ onRestart }: { onRestart: () => void }) { return <section className="complete-screen view-enter"><LanguagePill /><div className="complete-card"><span className="complete-mark"><Check size={34} /></span><h1>Seu plano personalizado está pronto!</h1><p>Suas respostas ajudam a montar uma jornada de Tai Chi na Cadeira feita para você.</p><ContinueButton onClick={onRestart} /></div></section>; }
function LegalFooter() { return <footer className="quiz-footer">
  <p className="copyright">Copyright © 2026 Tai Chi Vital. Todos os direitos reservados.</p></footer>; }

function LevelBar({ active }: { active: number }) {
  return <div className="compare-level-bar">{[0, 1, 2, 3, 4].map((index) => <span key={index} style={{ opacity: index < active ? 1 : 0.3 }} />)}</div>;
}

function WheelFace() {
  return <svg className="spin-wheel-svg" viewBox="0 0 200 200" aria-hidden="true">
    <circle cx="100" cy="100" r="99" fill="#ff6b35" />
    {WHEEL_SEGMENTS.map((segment, index) => {
      const center = index * 60;
      const path = `M100 100 L${wheelPoint(center - 30, 94)} A94 94 0 0 1 ${wheelPoint(center + 30, 94)} Z`;
      const ys = segment.lines.length === 2 ? [33, 46] : [40];
      return <g key={index}>
        <path d={path} fill={segment.fill} stroke="#ffffff" strokeWidth="1.5" />
        {segment.lines.map((text, lineIndex) => <text key={lineIndex} transform={`rotate(${center} 100 100)`} x="100" y={ys[lineIndex]} textAnchor="middle" dominantBaseline="central" fontSize={segment.lines.length === 1 ? 12 : 11} fontWeight="800" fill={segment.color}>{text}</text>)}
      </g>;
    })}
    <circle cx="100" cy="100" r="94" fill="none" stroke="#ffffff" strokeWidth="2" />
  </svg>;
}

function SpinWheelModal({ phase, rotation, onSpin, onClaim }: { phase: 'ready' | 'spinning' | 'won'; rotation: number; onSpin: () => void; onClaim: () => void }) {
  const won = phase === 'won';
  return <div className="spin-overlay" role="dialog" aria-modal="true" aria-label="Roleta de desconto">
    <div className="spin-modal">
      {won && <p className="spin-congrats">Parabéns! 🎉</p>}
      <h2>{won ? <>Você ganhou o <span>Maior Desconto Extra</span> 80%!</> : <>Gire e ganhe um <span>Desconto Extra</span> de até 80%</>}</h2>
      <div className="spin-wheel-wrap">
        <div className="spin-wheel" style={{ transform: `rotate(${rotation}deg)`, transition: phase === 'ready' ? 'none' : `transform ${WHEEL_SPIN_MS}ms cubic-bezier(.12,.62,.16,1)` }}><WheelFace /></div>
        <span className="spin-hub" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 L21 13.5 H15 V21.5 H9 V13.5 H3 Z" fill="#ff6b35" /></svg></span>
        <img className="spin-pointer" src={wheelPointerImage} alt="" aria-hidden="true" />
      </div>
      {won && <p className="spin-note">O desconto será adicionado automaticamente ao primeiro período de cobrança</p>}
      {won
        ? <button className="spin-button" type="button" onClick={onClaim}>OBTER MEU DESCONTO</button>
        : <button className="spin-button" type="button" onClick={onSpin} disabled={phase === 'spinning'}>{phase === 'spinning' ? 'GIRANDO...' : 'GIRAR (2)'}</button>}
    </div>
  </div>;
}

function PurchaseScreen({ gender, activity, targetWeight, currentBody }: { gender: Gender; activity: string; targetWeight: string; currentBody: string }) {
  const [discount, setDiscount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [spinOpen, setSpinOpen] = useState(false);
  const [spinPhase, setSpinPhase] = useState<'ready' | 'spinning' | 'won'>('ready');
  const [rotation, setRotation] = useState(0);
  const [selectedPlanId, setSelectedPlanId] = useState('4week');
  const [remaining, setRemaining] = useState(TIMER_START_MS);
  const [stuck, setStuck] = useState(false);
  const [hideTop, setHideTop] = useState(false);
  const [topHeight, setTopHeight] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [sliderIndex, setSliderIndex] = useState(0);

  const slotRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const plan1Ref = useRef<HTMLDivElement>(null);
  const plan2Ref = useRef<HTMLDivElement>(null);
  const offerRef = useRef<HTMLDivElement>(null);
  const storiesRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const spinTimer = useRef<number | undefined>(undefined);
  const hiddenRef = useRef(false);

  // Nos primeiros 6 segundos não existe oferta relâmpago, header do timer nem banner de 80%.
  // Passou 6s: aparece a roleta (fundo desfocado) e, junto, tudo isso aparece por trás.
  useEffect(() => {
    const timeout = window.setTimeout(() => { setRevealed(true); setSpinOpen(true); }, PURCHASE_OFFER_DELAY_MS);
    return () => window.clearTimeout(timeout);
  }, []);

  // Roleta gira sozinha 3 segundos depois de aparecer, gira ~8s e cai no JACKPOT
  useEffect(() => {
    if (!spinOpen || spinPhase !== 'ready') return;
    const timeout = window.setTimeout(() => {
      setSpinPhase('spinning');
      setRotation(WHEEL_FINAL_ROTATION);
      spinTimer.current = window.setTimeout(() => setSpinPhase('won'), WHEEL_SPIN_MS + 300);
    }, WHEEL_AUTO_SPIN_DELAY_MS);
    return () => window.clearTimeout(timeout);
  }, [spinOpen, spinPhase]);

  useEffect(() => () => { if (spinTimer.current !== undefined) window.clearTimeout(spinTimer.current); }, []);

  // Cronômetro único (header + banner), sempre sincronizado — começa quando a oferta aparece
  useEffect(() => {
    if (!revealed) return;
    let end = Date.now() + TIMER_START_MS;
    setRemaining(TIMER_START_MS);
    const interval = window.setInterval(() => {
      const left = end - Date.now();
      if (left <= 0) { end = Date.now() + TIMER_START_MS; setRemaining(TIMER_START_MS); } else { setRemaining(left); }
    }, 37);
    return () => window.clearInterval(interval);
  }, [revealed]);

  // Header fixo no topo; some em "Seu Plano Personalizado está Pronto!" e volta em "Nossos usuários alcançam seus objetivos"; some de novo no segundo bloco.
  // Usa uma pequena "histerese" (margem) + requestAnimationFrame para o header não ficar piscando perto do ponto de troca.
  useEffect(() => {
    let frame = 0;
    const compute = () => {
      frame = 0;
      const slot = slotRef.current;
      const bar = topRef.current;
      if (!slot || !bar) return;
      const isStuck = slot.getBoundingClientRect().top <= 0;
      if (!isStuck) { const barHeight = bar.offsetHeight; setTopHeight((previous) => (previous === barHeight ? previous : barHeight)); }
      setStuck(isStuck);
      const h = bar.offsetHeight;
      const margin = hiddenRef.current ? 40 : 0;
      const top1 = plan1Ref.current ? plan1Ref.current.getBoundingClientRect().top : Infinity;
      const topStories = storiesRef.current ? storiesRef.current.getBoundingClientRect().top : Infinity;
      const top2 = plan2Ref.current ? plan2Ref.current.getBoundingClientRect().top : Infinity;
      const shouldHide = (top1 <= h + margin && topStories > h - margin) || top2 <= h + margin;
      hiddenRef.current = shouldHide;
      setHideTop((previous) => (previous === shouldHide ? previous : shouldHide));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(compute); };
    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { if (frame) window.cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [revealed]);

  // Slide automático dos depoimentos (celular), a cada 4 segundos
  useEffect(() => {
    const interval = window.setInterval(() => setStoryIndex((current) => (current + 1) % successStories.length), 4000);
    return () => window.clearInterval(interval);
  }, []);

  // Clique manual em "GIRAR (2)" (antes dos 3 segundos automáticos)
  const spin = () => {
    if (spinPhase !== 'ready') return;
    setSpinPhase('spinning');
    setRotation(WHEEL_FINAL_ROTATION);
    spinTimer.current = window.setTimeout(() => setSpinPhase('won'), WHEEL_SPIN_MS + 300);
  };
  // "OBTER MEU DESCONTO": aplica 80%, fecha a roleta e rola até o "80% off esperando por você" centralizando os planos
  const applyDiscount = () => {
    setDiscount(80);
    setSpinOpen(false);
    window.setTimeout(() => offerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
  };

  const slideStep = () => { const first = sliderRef.current?.children[0] as HTMLElement | undefined; return first ? first.offsetWidth + 12 : 212; };
  const onSliderScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    setSliderIndex(Math.min(appSliderImages.length - 1, Math.max(0, Math.round(el.scrollLeft / slideStep()))));
  };
  const goSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const clamped = Math.min(appSliderImages.length - 1, Math.max(0, index));
    el.scrollTo({ left: clamped * slideStep(), behavior: 'smooth' });
  };

  const selectedPlan = purchasePlans.find((plan) => plan.id === selectedPlanId) ?? purchasePlans[1];
  // "PEGAR MEU PLANO": envia direto para o checkout do plano que estiver selecionado
  const goToCheckout = () => { window.location.href = selectedPlan.checkoutUrl; };
  const images = nowGoalImages[gender];
  const bodyOptions = gender === 'female' ? currentBodyFemale : currentBodyMale;
  const bodyIdx = bodyOptions.findIndex((option) => option.label === currentBody);
  const fatNow = bodyIdx >= 0 ? fatByBody[gender][bodyIdx] : gender === 'male' ? '21–27%' : '28–33%';
  const levelNow = bodyIdx >= 0 ? 4 - bodyIdx : 3;
  // Homem "Acima do peso" usa a imagem de homem mais gordo no "Agora"
  const nowImage = gender === 'male' && bodyIdx === 3 ? fatManImage : images.now;
  const timerMinutes = Math.floor(remaining / 60000);
  const timerSeconds = Math.floor((remaining % 60000) / 1000);
  const timerMilliseconds = Math.floor(remaining % 1000);
  const activityLabel = activity || 'Levemente ativo';
  const targetLabel = targetWeight ? `${targetWeight} kg` : '66 kg';

  const renderPlanBlock = (ref: RefObject<HTMLDivElement>, offer?: RefObject<HTMLDivElement>) => <>
    <div className="purchase-plan-ready" ref={ref}>
      <h2>Seu Plano Personalizado está Pronto!</h2>
      <p>Com base no seu nível de intensidade atual: <strong>✅ {activityLabel}</strong></p>
      <div className="purchase-plan-targets">
        <div className="purchase-plan-target"><small>Peso Alvo</small><span><img src={targetWeightIcon} alt="" aria-hidden="true" />{targetLabel}</span></div>
        <span className="purchase-plan-target-divider" aria-hidden="true" />
        <div className="purchase-plan-target"><small>Nível Inicial</small><span><img src={startingLevelIcon} alt="" aria-hidden="true" />{activityLabel}</span></div>
      </div>
    </div>

    <div className="purchase-offer" ref={offer}>
      {revealed && <div className="purchase-coupon-banner">
        <div className="purchase-coupon-off"><strong>80%<small>off</small></strong><span>oferta esperando por você!</span></div>
        <div className="purchase-coupon-timer">
          <small>Esta oferta termina em</small>
          <div className="purchase-timer-group">
            <span className="purchase-timer-box">{padTwo(timerMinutes)}</span><i>:</i><span className="purchase-timer-box">{padTwo(timerSeconds)}</span><i>:</i><span className="purchase-timer-box">{padThree(timerMilliseconds)}</span>
          </div>
        </div>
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
                <strong className="purchase-sku-name">{plan.name}</strong>
                <span className="purchase-sku-price-group">{discount > 0 ? <><s>{formatBRL(plan.full)}</s><b>{formatBRL(plan.discounted)}</b></> : <b>{formatBRL(plan.full)}</b>}</span>
              </span>
              <span className="purchase-sku-perday"><b>{formatBRL(discount > 0 ? discountedPerDay : fullPerDay)}</b><small>por dia</small></span>
            </button>;
          })}
        </div>
        <div className="purchase-guarantee"><img src={guaranteeBadgeImage} alt="" aria-hidden="true" /><span>Garantia de Devolução de 100% do Dinheiro</span></div>
        <button className="purchase-main-cta" type="button" onClick={goToCheckout}><span>PEGAR MEU PLANO</span><i aria-hidden="true">→</i></button>
        <p className="purchase-tip">Para evitar qualquer interrupção, você concorda que o plano selecionado será renovado automaticamente pelo preço cheio em períodos sucessivos e você será cobrado {formatBRL(49.99)} a cada 4 semanas. Cancele quando quiser.</p>
        <div className="purchase-safe-payment"><img src={safePaymentImage} alt="Formas de pagamento seguras" /></div>
      </div>
    </div>
  </>;

  return <section className="purchase-screen">
    {revealed && <div className="purchase-top-slot" ref={slotRef} style={{ minHeight: topHeight || undefined }}>
      <div className={`purchase-top${stuck ? ' stuck' : ''}${stuck && hideTop ? ' hidden' : ''}`} ref={topRef}>
        <div className="purchase-marquee" aria-hidden="true"><div className="purchase-marquee-track">{Array.from({ length: 24 }, (_, index) => <span key={index}>⚡️Oferta Relâmpago</span>)}</div></div>
        <header className="purchase-header">
          <div className="purchase-countdown"><span>{discount > 0 ? '80% de desconto reservado para:' : 'Oferta reservada para:'}</span><strong>{padTwo(timerMinutes)}<i>:</i>{padTwo(timerSeconds)}</strong></div>
          <button className="purchase-cta" type="button" onClick={goToCheckout}>PEGAR MEU PLANO</button>
        </header>
      </div>
    </div>}

    <div className="purchase-compare">
      <div className="purchase-compare-card">
        <div className="purchase-compare-labels"><span>Agora</span><span>Seu Objetivo</span></div>
        <div className="purchase-compare-people">
          <span className="purchase-compare-arrow" style={{ backgroundImage: `url(${compareArrowImage})` }} aria-hidden="true" />
          <div><img className="slide-in-left" src={nowImage} alt="Você agora" /></div>
          <div><img className="slide-in-right" src={images.goal} alt="Seu objetivo" /></div>
        </div>
      </div>
      <div className="purchase-bodyfat">
        <div className="purchase-bodyfat-item">
          <small>Gordura corporal</small><strong>{fatNow}</strong><span className="purchase-bodyfat-line" /><small>Nível</small><LevelBar active={levelNow} />
        </div>
        <span className="purchase-bodyfat-divider" aria-hidden="true" />
        <div className="purchase-bodyfat-item">
          <small>Gordura corporal</small><strong>{images.fatGoal}</strong><span className="purchase-bodyfat-line" /><small>Nível</small><LevelBar active={5} />
        </div>
      </div>
    </div>

    {renderPlanBlock(plan1Ref, offerRef)}

    <div className="purchase-stories" ref={storiesRef}>
      <h2>Nossos usuários alcançam seus objetivos</h2>
      <div className="purchase-stories-viewport">
        <div className="purchase-stories-grid" style={{ '--story-index': storyIndex } as CSSProperties}>
          {successStories.map((story) => <article className="purchase-story" key={story.short}>
            <div className="purchase-story-media"><img src={story.before} alt="Antes" /><img src={story.after} alt="Depois" /></div>
            <div className="purchase-story-info">
              <header><strong>{story.short}</strong><span>{story.date}</span></header>
              <div className="purchase-story-rate"><img src={storyStarsImage} alt="5 estrelas" /><span><img src={storyUserImage} alt="" aria-hidden="true" />- {story.user}</span></div>
              <p>{story.long}</p>
            </div>
          </article>)}
        </div>
      </div>
      <div className="purchase-stories-dots" aria-hidden="true">{successStories.map((story, index) => <span key={story.short} className={index === storyIndex ? 'active' : ''} />)}</div>
    </div>

    <div className="purchase-faq">
      <h2>perguntas frequentes</h2>
      <div className="purchase-faq-list">
        {faqItems.map((item) => <div className="purchase-faq-item" key={item.question}><span className="purchase-faq-icon" aria-hidden="true">?</span><div><strong>{item.question}</strong><p>{item.answer}</p></div></div>)}
      </div>
    </div>

    <div className="purchase-slider">
      <h2>Maximize seus resultados com nosso aplicativo fácil de usar</h2>
      <div className="purchase-slider-track" ref={sliderRef} onScroll={onSliderScroll}>
        {appSliderImages.map((image, index) => <img key={image} src={image} alt={`Tela do aplicativo ${index + 1}`} loading="lazy" draggable={false} />)}
      </div>
      <div className="purchase-slider-controls">
        <button type="button" className="purchase-slider-arrow" aria-label="Anterior" onClick={() => goSlide(sliderIndex - 1)} disabled={sliderIndex === 0}>‹</button>
        <div className="purchase-slider-dots">{appSliderImages.map((image, index) => <button type="button" key={image} aria-label={`Ir para a tela ${index + 1}`} className={index === sliderIndex ? 'active' : ''} onClick={() => goSlide(index)} />)}</div>
        <button type="button" className="purchase-slider-arrow" aria-label="Próximo" onClick={() => goSlide(sliderIndex + 1)} disabled={sliderIndex === appSliderImages.length - 1}>›</button>
      </div>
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
      <p>Nosso algoritmo de IA inteligente cria um plano de treino personalizado com base nos seus objetivos e dados pessoais.</p>
      <div className="purchase-platform"><img src={platformIconImage} alt="" aria-hidden="true" /><span>Celular 📱 + Tablet + PC 💻 Tudo disponível</span></div>
      <img className="purchase-platform-img" src={platformImage} alt="Plataformas disponíveis" loading="lazy" />
      <ul className="purchase-get-list">
        {whatYouGetItems.map((item) => <li key={item}><span className="purchase-get-check" aria-hidden="true">✓</span>{item}</li>)}
      </ul>
      <img className="purchase-weekly-img" src={weeklyImage} alt="Plano semanal" loading="lazy" />
    </div>

    {renderPlanBlock(plan2Ref)}

    <div className="purchase-money-back">
      <img src={moneyBackImage} alt="Garantia de devolução" loading="lazy" />
      <h2>Garantia de Devolução de 100% do Dinheiro</h2>
      <p>Estamos confiantes de que nosso programa vai funcionar para você, com resultados perceptíveis em até um mês! Se você não tiver os resultados desejados e puder demonstrar que seguiu as nossas orientações, faremos o reembolso total. Consulte nossa Política de Reembolso para todos os detalhes.</p>
      <div className="purchase-money-links"><a href="#privacidade">Política de Privacidade,</a><a href="#reembolso">Política de Reembolso,</a><a href="#termos">Termos de Serviço</a></div>
      <div className="purchase-safe-payment"><img src={safePaymentImage} alt="Formas de pagamento seguras" /></div>
    </div>

    <p className="purchase-copyright">Copyright © 2026 Tai Chi Vital. Todos os direitos reservados.</p>

    {spinOpen && <SpinWheelModal phase={spinPhase} rotation={rotation} onSpin={spin} onClaim={applyDiscount} />}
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
  const [currentBody, setCurrentBody] = useState('');
  const [activity, setActivity] = useState('');
  const [eventDate, setEventDate] = useState(threeMonthsISO);
  const [menuOpen, setMenuOpen] = useState(false);

  // Sempre que troca de tela, volta para o topo da página (importante no celular)
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); }, [screen]);

  const progressByScreen: Partial<Record<Screen, number>> = { gender: 1, goal: 2, tried: 4, 'current-body': 6, 'body-type': 7, 'target-zones': 10, 'best-shape': 11, bends: 12, activity: 13, focus: 15, sleep: 16, diets: 17, height: 18, weight: 19, 'dream-weight': 20, 'age-input': 21, 'goal-now': 22 };
  const goBack = () => {
    const previous: Partial<Record<Screen, Screen>> = { gender: 'age', 'gender-proof': 'gender', welcome: 'gender-proof', goal: 'welcome', tried: 'goal', 'tried-yes': 'tried', 'tried-no': 'tried', 'current-body': triedAnswer === 'yes' ? 'tried-yes' : 'tried-no', 'body-type': 'current-body', 'target-zones': 'body-type', 'chair-intro': 'target-zones', 'best-shape': 'chair-intro', bends: 'best-shape', activity: 'bends', 'ai-intro': 'activity', focus: 'ai-intro', sleep: 'focus', diets: 'sleep', height: 'diets', weight: 'height', 'dream-weight': 'weight', 'age-input': 'dream-weight', 'goal-now': 'age-input', 'profile-summary': 'goal-now', occasion: 'profile-summary', 'event-date': 'occasion', plan: 'event-date', 'app-promo': 'plan', 'plan-ready': 'app-promo', purchase: 'plan-ready' };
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
  const hideBack = screen === 'age' || screen === 'profile-summary' || screen === 'occasion' || screen === 'event-date' || screen === 'plan' || screen === 'analyzing' || screen === 'app-promo' || screen === 'plan-ready' || screen === 'purchase' || screen === 'complete';

  return <main className={`quiz-page screen-${screen}`}><Header menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} showBack={!hideBack} onBack={goBack} progress={progressByScreen[screen]} />{menuOpen && <MenuPanel onClose={() => setMenuOpen(false)} onHome={goHome} />}
    {screen === 'age' && <AgeScreen onSelect={(label) => { setAgeGroup(label); setScreen('gender'); }} />}
    {screen === 'gender' && <GenderScreen onSelect={selectGender} />}
    {screen === 'gender-proof' && <ProofScreen gender={gender} ageGroup={ageGroup} onContinue={() => setScreen('welcome')} />}
    {screen === 'welcome' && <WelcomeScreen gender={gender} onContinue={() => setScreen('goal')} />}
    {screen === 'goal' && <GoalScreen gender={gender} onSelect={() => setScreen('tried')} />}
    {screen === 'tried' && <TriedScreen onSelect={(answer) => { setTriedAnswer(answer); setScreen(answer === 'yes' ? 'tried-yes' : 'tried-no'); }} />}
    {(screen === 'tried-yes' || screen === 'tried-no') && <TriedProofScreen answer={triedAnswer} gender={gender} onContinue={() => setScreen('current-body')} />}
    {screen === 'current-body' && <CurrentBodyScreen gender={gender} onSelect={(label) => { setCurrentBody(label); setScreen('body-type'); }} />}
    {screen === 'body-type' && <BodyTypeScreen gender={gender} onSelect={() => setScreen('target-zones')} />}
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
    {screen === 'profile-summary' && <ProfileSummaryScreen gender={gender} ageGroup={ageGroup} currentBody={currentBody} activity={activity} height={height} weight={weight} onContinue={() => setScreen('occasion')} />}
    {screen === 'occasion' && <OccasionScreen onSelect={() => setScreen('event-date')} />}
    {screen === 'event-date' && <EventDateScreen value={eventDate} onChange={setEventDate} onContinue={() => setScreen('plan')} onSkip={() => setScreen('plan')} />}
    {screen === 'plan' && <PlanScreen currentWeight={weight} targetWeight={dreamWeight} onContinue={() => setScreen('analyzing')} />}
    {screen === 'analyzing' && <AnalyzingScreen onFinish={() => setScreen('app-promo')} />}
    {screen === 'app-promo' && <AppPromo onContinue={() => setScreen('plan-ready')} />}
    {screen === 'plan-ready' && <PlanReadyScreen onContinue={() => setScreen('purchase')} />}
    {screen === 'purchase' && <PurchaseScreen gender={gender} activity={activity} targetWeight={dreamWeight} currentBody={currentBody} />}
    {screen === 'complete' && <CompleteScreen onRestart={goHome} />}
  </main>;
}
