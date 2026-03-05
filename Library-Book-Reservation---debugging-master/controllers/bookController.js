const Book = require("../models/Book");

const reserveBooks = async (req, res) => {
try{  const { bookIds } = req.body;

  let reservedCount = 0;
// for...of تحترم الـ await وتنتظر، بينما forEach تتجاهله تماماً.
for (const element of bookIds) {
   await Book.findByIdAndUpdate(element, { isAvailable: false })
   reservedCount++;
}

  

  res
    .status(201)
    .json({ msg: "Books reserved successfully", count: reservedCount });
  }
  catch(err){console.log(err)
    
  res
    .status(500)
    .json({ msg: "Erere server"});
  }
};
// const reserveBooks = async (req, res) => {
//   const { bookIds } = req.body;

//   const reservedCount = 0;



//   bookIds.forEach(async (id) => {
//     await Book.findByIdAndUpdate(id, { isAvailable: false });
//     reservedCount++;
//   });
 
//   res
//     .status(200)
//     .json({ msg: "Books reserved successfully", count: reservedCount });
// };

const deleteBook = async (req, res) => {
 try{ const { id } = req.params;
// using findByIdAndDelete
  const deletedBook = await Book.findByIdAndDelete(id);

  if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(201).json({ msg: "Book deleted" });}
  catch(err){console.log(err)
    
  res
    .status(500)
    .json({ msg: "Erere server"});
  }
};

module.exports = { reserveBooks, deleteBook };
