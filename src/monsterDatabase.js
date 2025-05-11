export const monsterDatabase = {
  Bat: {
    char: 'B',
    hp: 12,
    atk: 4,
    def: 1,
    color: 'green',
    xp: 40,
    image: './images/monsters/bat.png',
    attackMessages: [
      'The goblin slashes you for {points} damage!',
      'The goblin jabs you for {points} damage!'
    ],
    behavior: 'retaliate',
    levels: [1, 12],
  },

  Goblin: {
    char: 'G',
    hp: 15,
    atk: 4,
    def: 1,
    color: 'green',
    xp: 40,
    image: './images/monsters/goblin.png',
    attackMessages: [
      'The goblin slashes you for {points} damage!',
      'The goblin jabs you for {points} damage!'
    ],
    behavior: 'retaliate',
    levels: [1, 6],
  },

  Kobold: {
    char: 'K',
    hp: 22,
    atk: 3,
    def: 1,
    color: 'orange',
    xp: 30,
    image: './images/monsters/kobold.png',
    attackMessages: [
      'The kobold bites you for {points} damage!',
      'The kobold slices you for {points} damage!'
    ],
    behavior: 'retaliate',
    levels: [4, 12],
  },

  Phantom: {
    char: 'P',
    hp: 56,
    atk: 9,
    def: 3,
    color: 'black',
    xp: 110,
    image: './images/monsters/phantom.png',
    attackMessages: [
      'You feel an invisible force strike you for {points} damage!',
      'A chilling presence grazes you for {points} damage!'
    ],
    special: 'invisible',
    behavior: 'stalker',
    levels: [12, 25],
  },

  Wraith: {
    char: 'W',
    hp: 45,
    atk: 11,
    def: 5,
    color: 'black',
    xp: 160,
    image: './images/monsters/wraith.png',
    attackMessages: [
      'The wraith claws your soul for {points} damage!',
      'The wraith drains your life for {points} damage!'
    ],
    special: 'life_drain',
    behavior: 'aggressive',
    levels: [18, 25],
  },

  IceMonster: {
    char: 'I',
    hp: 20,
    atk: 5,
    def: 3,
    color: 'cyan',
    xp: 80,
    image: './images/monsters/iceMonster.png',
    attackMessages: [
      'The ice monster chills you for {points} damage!',
      'Frozen claws rake you for {points} damage!'
    ],
    special: 'freeze',
    behavior: 'aggressive',
    levels: [7, 20],
  },

  Flytrap: {
    char: 'F',
    hp: 15,
    atk: 5,
    def: 2,
    color: 'green',
    xp: 60,
    image: './images/monsters/flytrap.png',
    attackMessages: [
      'The flytrap lashes you for {points} damage!',
      'The flytrap ensnares you with its vines for {points} damage!'
    ],
    special: 'root',
    behavior: 'guard_treasure',
    levels: [1, 16],
  },

MyconidWarrior: {
  char: 'M',
  hp: 18,
  atk: 4,
  def: 3,
  color: 'purple',
  xp: 65,
  image: './images/monsters/myconid_warrior.png',
  attackMessages: [
    'The myconid warrior clubs you for {points} damage!',
    'Spores burst from its fist as it strikes for {points} damage!'
  ],
  special: 'poison_cloud',
  behavior: 'retaliate',
  levels: [12, 22],
},

Nymph: {
  char: 'N',
  hp: 10,
  atk: 3,
  def: 1,
  color: 'lightblue',
  xp: 50,
  image: './images/monsters/nymph.png',
  attackMessages: [
    'The nymph charms you for {points} damage!',
    'Her laughter distracts you as you take {points} damage!'
  ],
  special: 'charm',
  behavior: 'flee_on_hit',
  levels: [15, 25],
},

Quagrot: {
  char: 'Q',
  hp: 22,
  atk: 6,
  def: 2,
  color: 'darkgreen',
  xp: 80,
  image: './images/monsters/quagrot.png',
  attackMessages: [
    'The quagrot spews acidic bile for {points} damage!',
    'You are slammed by the quagrot’s slimy mass for {points} damage!'
  ],
  special: 'acid_slow',
  behavior: 'guard_treasure',
  levels: [20, 25],
},

Ogre: {
  char: 'O',
  hp: 35,
  atk: 9,
  def: 4,
  color: 'brown',
  xp: 120,
  image: './images/monsters/ogre.png',
  attackMessages: [
    'The ogre smashes you with a club for {points} damage!',
    'You are pummeled by the ogre’s mighty fists for {points} damage!'
  ],
  special: 'stun',
  behavior: 'aggressive',
  levels: [4, 20],
},

StoneElemental: {
  char: 'S',
  hp: 40,
  atk: 7,
  def: 7,
  color: 'gray',
  xp: 150,
  image: './images/monsters/stone_elemental.png',
  attackMessages: [
    'The stone elemental slams you for {points} damage!',
    'Stone fists crash down for {points} damage!'
  ],
  special: 'armor_break',
  behavior: 'retaliate',
  levels: [7, 18],
},

Rattlesnake: {
  char: 'R',
  hp: 8,
  atk: 5,
  def: 1,
  color: 'yellow',
  xp: 45,
  image: './images/monsters/rattlesnake.png',
  attackMessages: [
    'The rattlesnake bites you for {points} damage!',
    'Fangs sink into your leg for {points} damage!'
  ],
  special: 'poison',
  behavior: 'ambush',
  levels: [2, 12],
},

Troll: {
  char: 'T',
  hp: 45,
  atk: 10,
  def: 4,
  color: 'darkgreen',
  xp: 160,
  image: './images/monsters/troll.png',
  attackMessages: [
    'The troll claws you for {points} damage!',
    'The troll hurls a rock at you for {points} damage!'
  ],
  special: 'regenerate',
  behavior: 'aggressive',
  levels: [16, 25],
},

UrVile: {
  char: 'U',
  hp: 30,
  atk: 9,
  def: 3,
  color: 'darkpurple',
  xp: 170,
  image: './images/monsters/ur_vile.png',
  attackMessages: [
    'The Ur-vile drains your essence for {points} damage!',
    'Dark energy lashes from the Ur-vile for {points} damage!'
  ],
  special: 'curse',
  behavior: 'stalker',
  levels: [21, 25],
},

Vampire: {
  char: 'V',
  hp: 25,
  atk: 8,
  def: 3,
  color: 'maroon',
  xp: 140,
  image: './images/monsters/vampire.png',
  attackMessages: [
    'The vampire sinks its fangs into you for {points} damage!',
    'Blood is drawn as the vampire strikes for {points} damage!'
  ],
  special: 'life_drain',
  behavior: 'stalker',
  levels: [14, 22],
},

Xerox: {
  char: 'X',
  hp: 18,
  atk: 6,
  def: 2,
  color: 'silver',
  xp: 90,
  image: './images/monsters/xerox.png',
  attackMessages: [
    'The Xerox mimics your attack and strikes back for {points} damage!',
    'You’re hit by your own reflection for {points} damage!'
  ],
  special: 'copy_attack',
  behavior: 'mirror',
  levels: [12, 20],
},

Yeti: {
  char: 'Y',
  hp: 38,
  atk: 8,
  def: 4,
  color: 'white',
  xp: 130,
  image: './images/monsters/yeti.png',
  attackMessages: [
    'The yeti swipes with icy claws for {points} damage!',
    'A chilling roar accompanies a blow for {points} damage!'
  ],
  special: 'freeze',
  behavior: 'territorial',
  levels: [10, 18],
},

Zombie: {
  char: 'Z',
  hp: 20,
  atk: 4,
  def: 2,
  color: 'graygreen',
  xp: 55,
  image: './images/monsters/zombie.png',
  attackMessages: [
    'The zombie moans as it slams you for {points} damage!',
    'Rotting hands claw at you for {points} damage!'
  ],
  special: 'resist_pain',
  behavior: 'wander',
  levels: [1, 12],
}
}