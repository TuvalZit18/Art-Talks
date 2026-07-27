const pictures = [
  {
    id: 1,
    name: "Starry Night",
    artist: "Vincent van Gogh",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    imageUrl: "https://picsum.photos/id/1015/800/600",
    resolution: "800x600",
    weight: "245 KB",
  },
  {
    id: 2,
    name: "The Persistence of Memory",
    artist: "Salvador Dalí",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    imageUrl: "https://picsum.photos/id/1016/800/600",
    resolution: "800x600",
    weight: "198 KB",
  },
  {
    id: 3,
    name: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    imageUrl: "https://picsum.photos/id/1018/800/600",
    resolution: "800x600",
    weight: "312 KB",
  },
  {
    id: 4,
    name: "The Scream",
    artist: "Edvard Munch",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    imageUrl: "https://picsum.photos/id/1020/800/600",
    resolution: "800x600",
    weight: "276 KB",
  },
  {
    id: 5,
    name: "Water Lilies",
    artist: "Claude Monet",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    imageUrl: "https://picsum.photos/id/1021/800/600",
    resolution: "800x600",
    weight: "289 KB",
  },
  {
    id: 6,
    name: "The Kiss",
    artist: "Gustav Klimt",
    description:
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    imageUrl: "https://picsum.photos/id/1022/800/600",
    resolution: "800x600",
    weight: "301 KB",
  },
  {
    id: 7,
    name: "Guernica",
    artist: "Pablo Picasso",
    description:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.",
    imageUrl: "https://picsum.photos/id/1024/800/600",
    resolution: "800x600",
    weight: "254 KB",
  },
  {
    id: 8,
    name: "The Birth of Venus",
    artist: "Sandro Botticelli",
    description:
      "Et harum quidem rerum facilis est et expedita distinctio nam libero tempore cum soluta nobis.",
    imageUrl: "https://picsum.photos/id/1025/800/600",
    resolution: "800x600",
    weight: "267 KB",
  },
  {
    id: 9,
    name: "American Gothic",
    artist: "Grant Wood",
    description:
      "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id.",
    imageUrl: "https://picsum.photos/id/1027/800/600",
    resolution: "800x600",
    weight: "233 KB",
  },
  {
    id: 10,
    name: "The Night Watch",
    artist: "Rembrandt",
    description:
      "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut.",
    imageUrl: "https://picsum.photos/id/1029/800/600",
    resolution: "800x600",
    weight: "298 KB",
  },
  {
    id: 11,
    name: "Composition VIII",
    artist: "Wassily Kandinsky",
    description:
      "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias.",
    imageUrl: "https://picsum.photos/id/1031/800/600",
    resolution: "800x600",
    weight: "221 KB",
  },
  {
    id: 12,
    name: "Nighthawks",
    artist: "Edward Hopper",
    description:
      "Consequatur aut perferendis doloribus asperiores repellat quia dolorem ipsum quia dolor sit amet.",
    imageUrl: "https://picsum.photos/id/1033/800/600",
    resolution: "800x600",
    weight: "244 KB",
  },
  {
    id: 13,
    name: "The Sleeping Gypsy",
    artist: "Henri Rousseau",
    description:
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.",
    imageUrl: "https://picsum.photos/id/1035/800/600",
    resolution: "800x600",
    weight: "265 KB",
  },
  {
    id: 14,
    name: "A Sunday on La Grande Jatte",
    artist: "Georges Seurat",
    description:
      "Consectetur adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore.",
    imageUrl: "https://picsum.photos/id/1037/800/600",
    resolution: "800x600",
    weight: "310 KB",
  },
  {
    id: 15,
    name: "Las Meninas",
    artist: "Diego Velázquez",
    description:
      "Ut aliquid ex ea commodi consequatur quis autem vel eum iure reprehenderit qui in ea voluptate.",
    imageUrl: "https://picsum.photos/id/1040/800/600",
    resolution: "800x600",
    weight: "287 KB",
  },
  {
    id: 16,
    name: "The Garden of Earthly Delights",
    artist: "Hieronymus Bosch",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur.",
    imageUrl: "https://picsum.photos/id/1041/800/600",
    resolution: "800x600",
    weight: "276 KB",
  },
  {
    id: 17,
    name: "Impression, Sunrise",
    artist: "Claude Monet",
    description:
      "Magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem.",
    imageUrl: "https://picsum.photos/id/1043/800/600",
    resolution: "800x600",
    weight: "255 KB",
  },
  {
    id: 18,
    name: "The Arnolfini Portrait",
    artist: "Jan van Eyck",
    description:
      "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia.",
    imageUrl: "https://picsum.photos/id/1044/800/600",
    resolution: "800x600",
    weight: "292 KB",
  },
  {
    id: 19,
    name: "Whistler's Mother",
    artist: "James McNeill Whistler",
    description:
      "Ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut.",
    imageUrl: "https://picsum.photos/id/1047/800/600",
    resolution: "800x600",
    weight: "238 KB",
  },
  {
    id: 20,
    name: "Christina's World",
    artist: "Andrew Wyeth",
    description:
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
    imageUrl: "https://picsum.photos/id/1049/800/600",
    resolution: "800x600",
    weight: "281 KB",
  },
  {
    id: 21,
    name: "The Great Wave off Kanagawa",
    artist: "Katsushika Hokusai",
    description:
      "Vel illum qui dolorem eum fugiat quo voluptas nulla pariatur at vero eos et accusamus et iusto.",
    imageUrl: "https://picsum.photos/id/1050/800/600",
    resolution: "800x600",
    weight: "263 KB",
  },
  {
    id: 22,
    name: "Liberty Leading the People",
    artist: "Eugène Delacroix",
    description:
      "Odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.",
    imageUrl: "https://picsum.photos/id/1052/800/600",
    resolution: "800x600",
    weight: "299 KB",
  },
  {
    id: 23,
    name: "The Death of Marat",
    artist: "Jacques-Louis David",
    description:
      "Et quasi architecto beatae vitae dicta sunt explicabo nemo enim ipsam voluptatem quia voluptas sit.",
    imageUrl: "https://picsum.photos/id/1053/800/600",
    resolution: "800x600",
    weight: "247 KB",
  },
  {
    id: 24,
    name: "Wanderer above the Sea of Fog",
    artist: "Caspar David Friedrich",
    description:
      "Aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi.",
    imageUrl: "https://picsum.photos/id/1054/800/600",
    resolution: "800x600",
    weight: "274 KB",
  },
  {
    id: 25,
    name: "Dance at Le Moulin de la Galette",
    artist: "Pierre-Auguste Renoir",
    description:
      "Nesciunt neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur adipisci.",
    imageUrl: "https://picsum.photos/id/1056/800/600",
    resolution: "800x600",
    weight: "285 KB",
  },
  {
    id: 26,
    name: "The Third of May 1808",
    artist: "Francisco Goya",
    description:
      "Velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat.",
    imageUrl: "https://picsum.photos/id/1057/800/600",
    resolution: "800x600",
    weight: "268 KB",
  },
  {
    id: 27,
    name: "Bal du moulin de la Galette",
    artist: "Pierre-Auguste Renoir",
    description:
      "Ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam aliquid.",
    imageUrl: "https://picsum.photos/id/1059/800/600",
    resolution: "800x600",
    weight: "256 KB",
  },
  {
    id: 28,
    name: "The Hay Wain",
    artist: "John Constable",
    description:
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
    imageUrl: "https://picsum.photos/id/1060/800/600",
    resolution: "800x600",
    weight: "273 KB",
  },
  {
    id: 29,
    name: "Luncheon of the Boating Party",
    artist: "Pierre-Auguste Renoir",
    description:
      "Vel illum qui dolorem eum fugiat quo voluptas nulla pariatur at vero eos et accusamus et iusto odio.",
    imageUrl: "https://picsum.photos/id/1062/800/600",
    resolution: "800x600",
    weight: "290 KB",
  },
  {
    id: 30,
    name: "The Tower of Babel",
    artist: "Pieter Bruegel the Elder",
    description:
      "Odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et.",
    imageUrl: "https://picsum.photos/id/1063/800/600",
    resolution: "800x600",
    weight: "302 KB",
  },
];

export default pictures;
