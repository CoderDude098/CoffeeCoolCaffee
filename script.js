
function handleSiteRating() {
    const rating = prompt('Rate our site from 1 to 10');
    
    if (rating !== null) {
        alert('Thank You!!');
    }
}

setTimeout(handleSiteRating, 50000);