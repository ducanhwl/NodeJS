let books = [
  { id: 'B001', title: 'Lập trình JavaScript cơ bản',      author: 'Nguyễn Văn An',    genre: 'Công nghệ',        year: 2020, quantity: 5  },
  { id: 'B002', title: 'Clean Code',                       author: 'Robert C. Martin', genre: 'Công nghệ',        year: 2008, quantity: 3  },
  { id: 'B003', title: 'Đắc Nhân Tâm',                     author: 'Dale Carnegie',    genre: 'Kỹ năng sống',     year: 1936, quantity: 8  },
  { id: 'B004', title: 'Nhà Giả Kim',                      author: 'Paulo Coelho',     genre: 'Tiểu thuyết',      year: 1988, quantity: 4  },
  { id: 'B005', title: 'Sapiens: Lược sử loài người',      author: 'Yuval Noah Harari',genre: 'Lịch sử',          year: 2011, quantity: 6  },
  { id: 'B006', title: 'Tư Duy Nhanh và Chậm',             author: 'Daniel Kahneman',  genre: 'Tâm lý học',       year: 2011, quantity: 2  },
  { id: 'B007', title: 'Harry Potter và Hòn Đá Phù Thủy',  author: 'J.K. Rowling',     genre: 'Fantasy',          year: 1997, quantity: 10 },
  { id: 'B008', title: 'Chiến Tranh và Hòa Bình',          author: 'Leo Tolstoy',      genre: 'Văn học cổ điển',  year: 1869, quantity: 2  },
  { id: 'B009', title: 'Đàn Ông Sao Hỏa, Đàn Bà Sao Kim',  author: 'John Gray',        genre: 'Kỹ năng sống',     year: 1992, quantity: 5  },
  { id: 'B010', title: 'Lược Sử Thời Gian',                author: 'Stephen Hawking',  genre: 'Khoa học',         year: 1988, quantity: 3  },
  { id: 'B011', title: 'Dám Bị Ghét',                      author: 'Ichiro Kishimi',   genre: 'Tâm lý học',       year: 2013, quantity: 7  },
  { id: 'B012', title: 'Giết Con Chim Nhại',               author: 'Harper Lee',       genre: 'Văn học cổ điển',  year: 1960, quantity: 4  }
];

module.exports = {
  getAll: () => [...books],

  getById: (id) => books.find(b => b.id.toLowerCase() === String(id).toLowerCase()),

  search: (q) => {
    const kw = (q || '').trim().toLowerCase();
    if (!kw) return [...books];
    return books.filter(b =>
      b.id.toLowerCase().includes(kw) ||
      b.title.toLowerCase().includes(kw) ||
      b.author.toLowerCase().includes(kw) ||
      b.genre.toLowerCase().includes(kw) ||
      String(b.year).includes(kw)
    );
  },

  create: (data) => {
    const book = { ...data };
    books.push(book);
    return book;
  },

  update: (id, data) => {
    const idx = books.findIndex(b => b.id.toLowerCase() === String(id).toLowerCase());
    if (idx === -1) return null;
    books[idx] = { ...books[idx], ...data, id: books[idx].id };
    return books[idx];
  },

  remove: (id) => {
    const idx = books.findIndex(b => b.id.toLowerCase() === String(id).toLowerCase());
    if (idx === -1) return false;
    books.splice(idx, 1);
    return true;
  }
};