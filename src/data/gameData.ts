export interface GamePage {
  pageNumber: number;
  text: string;
  imageUrl?: string;
  textPosition?: 'top' | 'bottom' | 'center';
}

export interface Game {
  id: string;
  title: string;
  pages: GamePage[];
}

export const sampleGame: Game = {
  id: 'sample-game-1',
  title: 'Play the Game',
  pages: [
    {
      pageNumber: 1,
      text: "I'm glad you are here…",
      imageUrl: '/books/test.png',
      textPosition: 'bottom'
    },
    {
      pageNumber: 2,
      text: `On the night of your birthday, you felt it — a strange tugging at your heart, like a whisper from the stars. 

You looked out your window, and for a moment, you thought you saw something shimmering in the sky — a doorway made of silver light. Without even thinking, you stepped through it.`,
      textPosition: 'center'
    }
  ]
};

export const games: Game[] = [
  sampleGame,
];

export const getGameById = (gameId: string): Game | undefined => {
  return games.find(game => game.id === gameId);
};
