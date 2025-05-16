export const monsterDatabase = {
  Bat: {
    char: 'B',
    hp: 12,
    atk: 4,
    def: 1,
    color: 'rgb(230,255,230)',       // pale green
    xp: 40,
    image: 'dungeon/images/monsters/bat.png',
    attackMessages: [
      'The goblin slashes you for {points} damage!',
      'The goblin jabs you for {points} damage!'
    ],
    behavior: 'retaliate',
    levels: [1, 12],
    hostile: false,
    agro: false
  },

  Goblin: {
    char: 'G',
    hp: 15,
    atk: 4,
    def: 1,
    color: 'rgb(230,255,230)',       // pale green
    xp: 40,
    image: 'dungeon/images/monsters/goblin.png',
    attackMessages: [
      'The goblin slashes you for {points} damage!',
      'The goblin jabs you for {points} damage!'
    ],
    behavior: 'retaliate',
    levels: [1, 6],
    hostile: true,
    agro: false
  },

  Kobold: {
    char: 'K',
    hp: 22,
    atk: 3,
    def: 1,
    color: 'rgb(255,245,230)',       // pale orange
    xp: 30,
    image: 'dungeon/images/monsters/kobold.png',
    attackMessages: [
      'The kobold bites you for {points} damage!',
      'The kobold slices you for {points} damage!'
    ],
    behavior: 'retaliate',
    levels: [4, 12],
    hostile: true,
    agro: false
  },

  Phantom: {
    char: 'P',
    hp: 56,
    atk: 9,
    def: 3,
    color: 'rgb(0,0,0)',             // pure black
    xp: 110,
    image: 'dungeon/images/monsters/phantom.png',
    attackMessages: [
      'You feel an invisible force strike you for {points} damage!',
      'A chilling presence grazes you for {points} damage!'
    ],
    special: 'invisible',
    behavior: 'stalker',
    levels: [12, 25],
    hostile: true,
    agro: true
  },

  Wraith: {
    char: 'W',
    hp: 45,
    atk: 11,
    def: 5,
    color: 'rgb(230,230,230)',       // very light gray
    xp: 160,
    image: 'dungeon/images/monsters/wraith.png',
    attackMessages: [
      'The wraith claws your soul for {points} damage!',
      'The wraith drains your life for {points} damage!'
    ],
    special: 'life_drain',
    behavior: 'aggressive',
    levels: [18, 25],
    hostile: true,
    agro: true
  },

  IceMonster: {
    char: 'I',
    hp: 20,
    atk: 5,
    def: 3,
    color: 'rgb(230,255,255)',       // pale cyan
    xp: 80,
    image: 'dungeon/images/monsters/iceMonster.png',
    attackMessages: [
      'The ice monster chills you for {points} damage!',
      'Frozen claws rake you for {points} damage!'
    ],
    special: 'freeze',
    behavior: 'aggressive',
    levels: [7, 20],
    hostile: false,
    agro: false
  },

  Flytrap: {
    char: 'F',
    hp: 15,
    atk: 5,
    def: 2,
    color: 'rgb(230,255,230)',       // pale green
    xp: 60,
    image: 'dungeon/images/monsters/flytrap.png',
    attackMessages: [
      'The flytrap lashes you for {points} damage!',
      'The flytrap ensnares you with its vines for {points} damage!'
    ],
    special: 'root',
    behavior: 'guard_treasure',
    levels: [1, 16],
    hostile: false,
    agro: false
  },

  MyconidWarrior: {
    char: 'M',
    hp: 18,
    atk: 4,
    def: 3,
    color: 'rgb(245,230,255)',       // pale purple
    xp: 65,
    image: 'dungeon/images/monsters/myconid_warrior.png',
    attackMessages: [
      'The myconid warrior clubs you for {points} damage!',
      'Spores burst from its fist as it strikes for {points} damage!'
    ],
    special: 'poison_cloud',
    behavior: 'retaliate',
    levels: [12, 22],
    hostile: true,
    agro: false
  },

  Nymph: {
    char: 'N',
    hp: 10,
    atk: 3,
    def: 1,
    color: 'rgb(240,255,240)',       // very light green
    xp: 50,
    image: 'dungeon/images/monsters/nymph.png',
    attackMessages: [
      'The nymph charms you for {points} damage!',
      'Her laughter distracts you as you take {points} damage!'
    ],
    special: 'charm',
    behavior: 'flee_on_hit',
    levels: [15, 25],
    hostile: false,
    agro: false
  },

  Quagrot: {
    char: 'Q',
    hp: 22,
    atk: 6,
    def: 2,
    color: 'rgb(230,255,230)',       // pale green
    xp: 80,
    image: 'dungeon/images/monsters/quagrot.png',
    attackMessages: [
      'The quagrot spews acidic bile for {points} damage!',
      'You are slammed by the quagrot’s slimy mass for {points} damage!'
    ],
    special: 'acid_slow',
    behavior: 'guard_treasure',
    levels: [20, 25],
    hostile: true,
    agro: false
  },

  Ogre: {
    char: 'O',
    hp: 35,
    atk: 9,
    def: 4,
    color: 'rgb(245,235,220)',       // pale brown
    xp: 120,
    image: 'dungeon/images/monsters/ogre.png',
    attackMessages: [
      'The ogre smashes you with a club for {points} damage!',
      'You are pummeled by the ogre’s mighty fists for {points} damage!'
    ],
    special: 'stun',
    behavior: 'aggressive',
    levels: [4, 20],
    hostile: true,
    agro: false
  },

  StoneElemental: {
    char: 'S',
    hp: 40,
    atk: 7,
    def: 7,
    color: 'rgb(240,240,240)',       // very light gray
    xp: 150,
    image: 'dungeon/images/monsters/stone_elemental.png',
    attackMessages: [
      'The stone elemental slams you for {points} damage!',
      'Stone fists crash down for {points} damage!'
    ],
    special: 'armor_break',
    behavior: 'retaliate',
    levels: [7, 18],
    hostile: false,
    agro: false
  },

  Razorquill: {
    char: 'R',
    hp: 25,
    atk: 5,
    def: 1,
    color: 'rgb(255,255,230)',       // pale yellow
    xp: 45,
    image: 'dungeon/images/monsters/razorQuill.png',
    attackMessages: [
      'The Razorquill pierces you for {points} damage!',
      'Quills sink into your arm for {points} damage!'
    ],
    special: 'poison',
    behavior: 'ambush',
    levels: [2, 12],
    hostile: false,
    agro: false
  },

  Troll: {
    char: 'T',
    hp: 45,
    atk: 10,
    def: 4,
    color: 'rgb(230,255,230)',       // pale green
    xp: 160,
    image: 'dungeon/images/monsters/troll.png',
    attackMessages: [
      'The troll claws you for {points} damage!',
      'The troll hurls a rock at you for {points} damage!'
    ],
    special: 'regenerate',
    behavior: 'aggressive',
    levels: [16, 25],
    hostile: true,
    agro: false
  },

  UrVile: {
    char: 'U',
    hp: 30,
    atk: 9,
    def: 3,
    color: 'rgb(240,230,255)',       // pale violet
    xp: 170,
    image: 'dungeon/images/monsters/ur_vile.png',
    attackMessages: [
      'The Ur-vile drains your essence for {points} damage!',
      'Dark energy lashes from the Ur-vile for {points} damage!'
    ],
    special: 'curse',
    behavior: 'stalker',
    levels: [21, 25],
    hostile: false,
    agro: false
  },

  Vampire: {
    char: 'V',
    hp: 25,
    atk: 8,
    def: 3,
    color: 'rgb(255,230,230)',       // pale red
    xp: 140,
    image: 'dungeon/images/monsters/vampire.png',
    attackMessages: [
      'The vampire sinks its fangs into you for {points} damage!',
      'Blood is drawn as the vampire strikes for {points} damage!'
    ],
    special: 'life_drain',
    behavior: 'stalker',
    levels: [14, 22],
    hostile: true,
    agro: false
  },

  Xerox: {
    char: 'X',
    hp: 18,
    atk: 6,
    def: 2,
    color: 'rgb(245,245,245)',       // near-white silver
    xp: 90,
    image: 'dungeon/images/monsters/xerox.png',
    attackMessages: [
      'The Xerox mimics your attack and strikes back for {points} damage!',
      'You’re hit by your own reflection for {points} damage!'
    ],
    special: 'copy_attack',
    behavior: 'mirror',
    levels: [12, 20],
    hostile: false,
    agro: false
  },

  Yeti: {
    char: 'Y',
    hp: 38,
    atk: 8,
    def: 4,
    color: 'rgb(255,255,255)',       // pure white
    xp: 130,
    image: 'dungeon/images/monsters/yeti.png',
    attackMessages: [
      'The yeti swipes with icy claws for {points} damage!',
      'A chilling roar accompanies a blow for {points} damage!'
    ],
    special: 'freeze',
    behavior: 'territorial',
    levels: [10, 18],
    hostile: false,
    agro: false
  },

  Zombie: {
    char: 'Z',
    hp: 20,
    atk: 4,
    def: 2,
    color: 'rgb(240,255,240)',       // pale green-gray
    xp: 55,
    image: 'dungeon/images/monsters/zombie.png',
    attackMessages: [
      'The zombie moans as it slams you for {points} damage!',
      'Rotting hands claw at you for {points} damage!'
    ],
    special: 'resist_pain',
    behavior: 'wander',
    levels: [1, 12],
    hostile: true,
    agro: true
  }
};
