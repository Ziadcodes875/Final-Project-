async function loadBooks(params) {
    const url = 'https://book-info-hub.p.rapidapi.com/book-info-hub/books?offset=0&limit=20';
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '297009f0cdmsh22eeab45e9bb3fcp1e0ecdjsn302aa303af6f',
            'x-rapidapi-host': 'book-info-hub.p.rapidapi.com'
        }
    };
    const bookList = document.getElementById('book-list');
    // Implementation for loading books
    bookList.innerHTML = ''; // Clear existing content
    // Add book items dynamically
    try {
        const response = await fetch(url, options); 
        if (!response.ok) {
            throw new Error('Failed to fetch books');
        
         
        }       
    
   
	const result = await response.text();
    const booksjson = JSON.parse(result);
    const books = booksjson.data;
    console.log('books', books);
    books.forEach(book => {
        const li = document.createElement('li');
       li.className = 'list-group-item';
        const a = document.createElement('a');
        a.href = `bookDetails.html?id=${book.id}`;
        a.textContent = book.title;
        li.appendChild(a);
        bookList.appendChild(li);
    });
  }  catch (error) {
            console.error('Error fetching books:', error);
            bookList.innerHTML = '<li class="list-group-item">Failed to load books. Please try again later.</li>';
            return;      
}}
const bookList = document.getElementById('book-list');
if (bookList) {
    loadBooks();

document.getElementById('search-input').addEventListener('input', function (event) {
    
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim().toLowerCase();    
    document.querySelectorAll('#book-list li').forEach(function (li) {
        const bookTitle = li.textContent.trim().toLowerCase();
        if (bookTitle.includes(searchTerm)) {
            li.style.display = 'block';
        } else {
            li.style.display = 'none';
        }
    });
});}
async function loadBookDetails() {
    console.log('loadBookDetails');
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');
    console.log('bookId', bookId);
    const url = `https://book-info-hub.p.rapidapi.com/book-info-hub/books/${bookId}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '297009f0cdmsh22eeab45e9bb3fcp1e0ecdjsn302aa303af6f',
            'x-rapidapi-host': 'book-info-hub.p.rapidapi.com'
        }
    };
   try {
        const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error('Failed to fetch book details');
    }
	const result = await response.text();
    const jsonResult = JSON.parse(result);
    const bookDetails = jsonResult.data;
    const bookcoverElement = document.getElementById('book-cover');
    bookcoverElement.src = bookDetails.cover
    const titleElement = document.getElementById('title');
    const authorElement = document.getElementById('author');


    titleElement.innerHTML = `<p>${bookDetails.title}</p>`;
    authorElement.innerHTML = `<p>${bookDetails.authors[0].name}</p>`;
    const publishDateElement = document.getElementById('publish-date');
publishDateElement.textContent = bookDetails.first_published || 'N/A';

	console.log(bookDetails);
}catch (error) {
    console.error(error);
    document.getElementById('book-details').textContent = 'Failed to load book details. Please try again later.';   
}

}const bookDetails = document.getElementById('book-details');
if (bookDetails) {
    loadBookDetails();
}
