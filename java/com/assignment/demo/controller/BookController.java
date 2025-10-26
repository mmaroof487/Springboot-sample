@GetMapping("/{id}")
public ResponseEntity<Book> getBook(@PathVariable int id) {
    return books.stream().filter(b -> b.getId() == id)
        .findFirst()
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(null));
}
