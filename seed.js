// seed.js – Seed 50 books into MongoDB

const mongoose = require("mongoose");
const Book = require("./models/Book");

// Helper to add days (for future use)
function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

async function seedBooks() {
  try {
    // 1. Connect to MongoDB
    await mongoose.connect("mongodb://127.0.0.1:27017/library_lms");
    console.log("MongoDB connected for seeding ✅");

    // 2. Optional: clear old books (remove if you don't want to delete)
    await Book.deleteMany({});
    console.log("Old books cleared.");

    // 3. List of 50 books with unique serial numbers
    const books = [
      { title: "Data Structures Using C", author: "Reema Thareja", category: "CS", available: true, serialNumber: "DSC-001" },
      { title: "Operating System Concepts", author: "Silberschatz", category: "CS", available: true, serialNumber: "OS-002" },
      { title: "Database Management Systems", author: "Ramakrishnan", category: "CS", available: true, serialNumber: "DB-003" },
      { title: "Computer Networks", author: "Tanenbaum", category: "CS", available: true, serialNumber: "CN-004" },
      { title: "Let Us C", author: "Kanetkar", category: "CS", available: true, serialNumber: "LC-005" },
      { title: "Java Complete Reference", author: "Herbert Schildt", category: "CS", available: true, serialNumber: "JCR-006" },
      { title: "Clean Code", author: "Robert C. Martin", category: "Software", available: true, serialNumber: "CC-007" },
      { title: "Algorithms Unlocked", author: "Cormen", category: "CS", available: true, serialNumber: "AL-008" },
      { title: "Python Crash Course", author: "Eric Matthes", category: "CS", available: true, serialNumber: "PCC-009" },
      { title: "Machine Learning", author: "Tom Mitchell", category: "ML", available: true, serialNumber: "ML-010" },
      { title: "Deep Learning", author: "Ian Goodfellow", category: "AI", available: true, serialNumber: "DL-011" },

      // --- Remaining auto-generated 39 books ---
      { title: "C Programming Absolute Beginner", author: "Greg Perry", category: "CS", available: true, serialNumber: "B-012" },
      { title: "Head First Java", author: "Kathy Sierra", category: "CS", available: true, serialNumber: "B-013" },
      { title: "You Don't Know JS", author: "Kyle Simpson", category: "Web", available: true, serialNumber: "B-014" },
      { title: "Eloquent JavaScript", author: "Marijn Haverbeke", category: "Web", available: true, serialNumber: "B-015" },
      { title: "React Quick Start", author: "Azat Mardan", category: "Web", available: true, serialNumber: "B-016" },
      { title: "Node.js in Action", author: "Mike Cantelon", category: "Backend", available: true, serialNumber: "B-017" },
      { title: "Express.js Guide", author: "Evan Hahn", category: "Backend", available: true, serialNumber: "B-018" },
      { title: "MongoDB Basics", author: "Peter Membrey", category: "Database", available: true, serialNumber: "B-019" },
      { title: "Mongoose for Pros", author: "Valeri Karpov", category: "Database", available: true, serialNumber: "B-020" },
      { title: "Learning REST APIs", author: "Leonard Richardson", category: "Backend", available: true, serialNumber: "B-021" },
      { title: "System Design Simplified", author: "Alex Xu", category: "Software", available: true, serialNumber: "B-022" },
      { title: "Grokking Algorithms", author: "Aditya Bhargava", category: "CS", available: true, serialNumber: "B-023" },
      { title: "Design Patterns for Beginners", author: "Elisabeth Freeman", category: "Software", available: true, serialNumber: "B-024" },
      { title: "Cracking the Coding Interview", author: "Gayle McDowell", category: "Interview", available: true, serialNumber: "B-025" },
      { title: "Aptitude Reasoning Guide", author: "RS Aggarwal", category: "Aptitude", available: true, serialNumber: "B-026" },
      { title: "Verbal Ability & Reading Comprehension", author: "Arun Sharma", category: "Aptitude", available: true, serialNumber: "B-027" },
      { title: "Digital Logic & Computer Design", author: "M Morris Mano", category: "Electronics", available: true, serialNumber: "B-028" },
      { title: "Discrete Mathematics", author: "Kenneth Rosen", category: "CS", available: true, serialNumber: "B-029" },
      { title: "Artificial Intelligence Essentials", author: "Kevin Knight", category: "AI", available: true, serialNumber: "B-030" },
      { title: "Neural Networks Guide", author: "Simon Haykin", category: "AI", available: true, serialNumber: "B-031" },
      { title: "Big Data Analytics", author: "Judith Hurwitz", category: "Data", available: true, serialNumber: "B-032" },
      { title: "Cloud Computing", author: "Rajkumar Buyya", category: "Cloud", available: true, serialNumber: "B-033" },
      { title: "Learning Kubernetes", author: "Jonathan Baier", category: "DevOps", available: true, serialNumber: "B-034" },
      { title: "Docker Deep Dive", author: "Nigel Poulton", category: "DevOps", available: true, serialNumber: "B-035" },
      { title: "DevOps Handbook", author: "Gene Kim", category: "DevOps", available: true, serialNumber: "B-036" },
      { title: "Cyber Security Guide", author: "William Stallings", category: "Security", available: true, serialNumber: "B-037" },
      { title: "Ethical Hacking", author: "Jon Erickson", category: "Security", available: true, serialNumber: "B-038" },
      { title: "Modern Web Development", author: "Dino Esposito", category: "Web", available: true, serialNumber: "B-039" },
      { title: "Angular for Beginners", author: "Minko Gechev", category: "Web", available: true, serialNumber: "B-040" },
      { title: "Learning Next.js", author: "Scott Moss", category: "Web", available: true, serialNumber: "B-041" },
      { title: "Frontend Dev Handbook", author: "Cody Lindley", category: "Web", available: true, serialNumber: "B-042" },
      { title: "JavaScript DSA", author: "Loiane Groner", category: "CS", available: true, serialNumber: "B-043" },
      { title: "Coding-Decoding Logic", author: "Kunal Kushwaha", category: "Interview", available: true, serialNumber: "B-044" },
      { title: "Aptitude Speed Math", author: "Aashish Arora", category: "Aptitude", available: true, serialNumber: "B-045" },
      { title: "Reasoning Tricks", author: "Ravi Handa", category: "Aptitude", available: true, serialNumber: "B-046" },
      { title: "Chetu Placement Prep", author: "Test Publication", category: "Placement", available: true, serialNumber: "B-047" },
      { title: "Interview Toolkit", author: "John Sonmez", category: "Interview", available: true, serialNumber: "B-048" },
      { title: "CSS Mastery", author: "Andy Budd", category: "Web", available: true, serialNumber: "B-049" },
      { title: "JavaScript Patterns", author: "Stoyan Stefanov", category: "Web", available: true, serialNumber: "B-050" }
    ];

    // 4. Insert into DB
    await Book.insertMany(books);
    console.log("50 Books seeded successfully 📚✅");

    // 5. Close process
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed ❌", err);
    process.exit(1);
  }
}

seedBooks();
