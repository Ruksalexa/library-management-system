import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Create genres
  const fantasy = await prisma.genre.upsert({
    where: { name: "Fantasy" },
    update: {},
    create: {
      name: "Fantasy",
      description: "Stories involving magic and imaginary worlds",
    },
  });

  const romance = await prisma.genre.upsert({
    where: { name: "Romance" },
    update: {},
    create: {
      name: "Romance",
      description: "Stories centered on love and relationships",
    },
  });

  const mystery = await prisma.genre.upsert({
    where: { name: "Mystery" },
    update: {},
    create: {
      name: "Mystery",
      description: "Stories involving puzzles and investigations",
    },
  });

  const scienceFiction = await prisma.genre.upsert({
    where: { name: "Science Fiction" },
    update: {},
    create: {
      name: "Science Fiction",
      description: "Stories exploring science and future technology",
    },
  });

  // 2. Create books
  const books = [
    {
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      isbn: "9780547928227",
      publishedYear: 1937,
      totalCopies: 5,
      genreId: fantasy.id,
    },
    {
      title: "Harry Potter and the Philosopher's Stone",
      author: "J.K. Rowling",
      isbn: "9780747532699",
      publishedYear: 1997,
      totalCopies: 4,
      genreId: fantasy.id,
    },
    {
      title: "The Fellowship of the Ring",
      author: "J.R.R. Tolkien",
      isbn: "9780547928210",
      publishedYear: 1954,
      totalCopies: 3,
      genreId: fantasy.id,
    },
    {
      title: "The Name of the Wind",
      author: "Patrick Rothfuss",
      isbn: "9780756404741",
      publishedYear: 2007,
      totalCopies: 2,
      genreId: fantasy.id,
    },
    {
      title: "A Game of Thrones",
      author: "George R.R. Martin",
      isbn: "9780553593716",
      publishedYear: 1996,
      totalCopies: 3,
      genreId: fantasy.id,
    },
    {
      title: "Pride and Prejudice",
      author: "Jane Austen",
      isbn: "9780141439518",
      publishedYear: 1813,
      totalCopies: 4,
      genreId: romance.id,
    },
    {
      title: "Jane Eyre",
      author: "Charlotte Bronte",
      isbn: "9780141441146",
      publishedYear: 1847,
      totalCopies: 3,
      genreId: romance.id,
    },
    {
      title: "Me Before You",
      author: "Jojo Moyes",
      isbn: "9780143124542",
      publishedYear: 2012,
      totalCopies: 2,
      genreId: romance.id,
    },
    {
      title: "The Notebook",
      author: "Nicholas Sparks",
      isbn: "9780446605236",
      publishedYear: 1996,
      totalCopies: 3,
      genreId: romance.id,
    },
    {
      title: "Outlander",
      author: "Diana Gabaldon",
      isbn: "9780440212560",
      publishedYear: 1991,
      totalCopies: 2,
      genreId: romance.id,
    },
    {
      title: "The Girl with the Dragon Tattoo",
      author: "Stieg Larsson",
      isbn: "9780307454546",
      publishedYear: 2005,
      totalCopies: 3,
      genreId: mystery.id,
    },
    {
      title: "Murder on the Orient Express",
      author: "Agatha Christie",
      isbn: "9780062693662",
      publishedYear: 1934,
      totalCopies: 4,
      genreId: mystery.id,
    },
    {
      title: "The Silent Patient",
      author: "Alex Michaelides",
      isbn: "9781250301697",
      publishedYear: 2019,
      totalCopies: 2,
      genreId: mystery.id,
    },
    {
      title: "And Then There Were None",
      author: "Agatha Christie",
      isbn: "9780062073488",
      publishedYear: 1939,
      totalCopies: 3,
      genreId: mystery.id,
    },
    {
      title: "Dune",
      author: "Frank Herbert",
      isbn: "9780441172719",
      publishedYear: 1965,
      totalCopies: 4,
      genreId: scienceFiction.id,
    },
    {
      title: "The Martian",
      author: "Andy Weir",
      isbn: "9780553418026",
      publishedYear: 2011,
      totalCopies: 3,
      genreId: scienceFiction.id,
    },
    {
      title: "Foundation",
      author: "Isaac Asimov",
      isbn: "9780553293357",
      publishedYear: 1951,
      totalCopies: 2,
      genreId: scienceFiction.id,
    },
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book,
    });
  }

  console.log("Database seeded successfully!");
  console.log(`Created/confirmed ${books.length} books across 4 genres.`);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });