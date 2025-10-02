// queries.js

// Switch to our database
db = db.getSiblingDB('plp_bookstore');

print("=== TASK 2: BASIC CRUD OPERATIONS ===");

// 1. Find all books in a specific genre
print("\n1. All Fantasy books:");
db.books.find({ genre: "Fantasy" });

// 2. Find books published after a certain year
print("\n2. Books published after 2000:");
db.books.find({ published_year: { $gt: 2000 } });

// 3. Find books by a specific author
print("\n3. Books by J.K. Rowling:");
db.books.find({ author: "J.K. Rowling" });

// 4. Update the price of a specific book
print("\n4. Updating price of 'The Hobbit' to 17.99:");
db.books.updateOne(
  { title: "The Hobbit" },
  { $set: { price: 17.99 } }
);
print("Price updated!");

// 5. Delete a book by its title
print("\n5. Deleting 'The Shining':");
db.books.deleteOne({ title: "The Shining" });
print("Book deleted!");

print("\n=== TASK 3: ADVANCED QUERIES ===");

// 1. Find books that are both in stock and published after 2010
print("\n1. Books in stock and published after 2010:");
db.books.find({ 
  in_stock: true, 
  published_year: { $gt: 2010 } 
});

// 2. Use projection to return only title, author, and price
print("\n2. Books with projection (title, author, price only):");
db.books.find(
  {},
  { title: 1, author: 1, price: 1, _id: 0 }
);

// 3. Implement sorting by price (ascending and descending)
print("\n3. Books sorted by price (ascending):");
db.books.find().sort({ price: 1 });

print("\n4. Books sorted by price (descending):");
db.books.find().sort({ price: -1 });

// 4. Implement pagination (5 books per page)
print("\n5. Pagination - Page 1 (books 1-5):");
db.books.find().limit(5).skip(0);

print("\n6. Pagination - Page 2 (books 6-10):");
db.books.find().limit(5).skip(5);

print("\n=== TASK 4: AGGREGATION PIPELINE ===");

// 1. Calculate average price by genre
print("\n1. Average price by genre:");
db.books.aggregate([
  {
    $group: {
      _id: "$genre",
      averagePrice: { $avg: "$price" },
      bookCount: { $sum: 1 }
    }
  },
  {
    $sort: { averagePrice: -1 }
  }
]);

// 2. Find author with most books
print("\n2. Author with most books:");
db.books.aggregate([
  {
    $group: {
      _id: "$author",
      bookCount: { $sum: 1 }
    }
  },
  {
    $sort: { bookCount: -1 }
  },
  {
    $limit: 1
  }
]);

// 3. Group books by publication decade and count them
print("\n3. Books by publication decade:");
db.books.aggregate([
  {
    $project: {
      title: 1,
      published_year: 1,
      decade: {
        $subtract: [
          "$published_year",
          { $mod: ["$published_year", 10] }
        ]
      }
    }
  },
  {
    $group: {
      _id: "$decade",
      bookCount: { $sum: 1 },
      books: { $push: "$title" }
    }
  },
  {
    $sort: { _id: 1 }
  }
]);

print("\n=== TASK 5: INDEXING ===");

// 1. Create index on title field
print("\n1. Creating index on title field:");
db.books.createIndex({ title: 1 });
print("Index created on title field!");

// 2. Create compound index on author and published_year
print("\n2. Creating compound index on author and published_year:");
db.books.createIndex({ author: 1, published_year: 1 });
print("Compound index created on author and published_year!");

// 3. Demonstrate performance improvement with explain()
print("\n3. Performance comparison with explain():");

print("Without index (on genre field - no index):");
db.books.find({ genre: "Fantasy" }).explain("executionStats");

print("With index (on title field):");
db.books.find({ title: "The Hobbit" }).explain("executionStats");

print("\nAll tasks completed successfully!");