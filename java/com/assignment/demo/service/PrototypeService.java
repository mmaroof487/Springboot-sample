import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/books")
public class BookController {
    private List<Book> books = new ArrayList<>();

    @GetMapping
    public List<Book> getAllBooks() { return books; }

    @PostMapping
    public Book createBook(@RequestBody Book book) {
        books.add(book);
        return book;
    }

    @GetMapping("/{id}")
    public Book getBook(@PathVariable int id) {
        return books.stream().filter(b -> b.getId() == id).findFirst()
                .orElseThrow(() -> new BookNotFoundException("Book not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable int id) {
        books.removeIf(b -> b.getId() == id);
    }
}
