export interface PageButton {
  x: number;
  y: number;
  width: number;
  height: number;
  action: string;
  label?: string;
}

export interface BookPage {
  pageNumber: number;
  imageUrl: string;
  buttons?: PageButton[];
}

export interface Book {
  id: string;
  title: string;
  pages: BookPage[];
}

export const sampleBook: Book = {
  id: 'issue1v1',
  title: 'My First Book',
  pages: [
    {
      pageNumber: 1,
      imageUrl: '/books/issue1v1-page1.jpg',
    },
    {
      pageNumber: 2,
      imageUrl: '/books/issue1v1-page2.jpg',
    },
  ]
};

export const books: Book[] = [
  sampleBook,
];

export const getBookById = (bookId: string): Book | undefined => {
  return books.find(book => book.id === bookId);
};
