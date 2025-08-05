export const sampleChannels = [
  { name: "geral", icon: "hash", unread: 12, isPrivate: false },
  { name: "projeto-x", icon: "hash", unread: 3, isPrivate: false, isActive: true },
  { name: "design-team", icon: "lock", unread: 0, isPrivate: true }
];

export const sampleDirectMessages = [
  { name: "Ana Silva", status: "online", unread: 2 },
  { name: "João Doe", status: "away", unread: 0 },
  { name: "Maria Rosa", status: "offline", unread: 1 }
];

export const sampleMessages = [
  {
    id: 1,
    author: "Ana Silva",
    avatar: "",
    content: "Pessoal, acabei de finalizar o design da nova tela. O que acham?",
    timestamp: "há 2 horas",
    initials: "AS",
    gradient: "from-[var(--monday-purple)] to-[var(--monday-pink)]"
  },
  {
    id: 2,
    author: "João Doe", 
    avatar: "",
    content: "Ficou incrível! Já posso começar a implementação. 🚀",
    timestamp: "há 1 hora",
    initials: "JD",
    gradient: "from-[var(--monday-blue)] to-[var(--monday-green)]"
  },
  {
    id: 3,
    author: "Maria Rosa",
    avatar: "",
    content: "Perfeito! Vou criar os assets finais ainda hoje.",
    timestamp: "há 30 min", 
    initials: "MR",
    gradient: "from-[var(--monday-orange)] to-[var(--monday-yellow)]"
  }
];