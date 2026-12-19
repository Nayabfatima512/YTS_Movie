let searchInputEle = document.getElementById("searchInput");
let search_btn = document.getElementById("searchBtn");
let sort_ele = document.getElementById("sortMovies");
let genereEle = document.getElementById("genre");
let qualityEle = document.getElementById("quality");
let ratingEle = document.getElementById("rating");



async function getdata(query_term = "", sortBy = "date_added", orderBy = "desc" , genre ="", quality = "" ,rating=0 , page =1) {

    let url = "https://movies-api.accel.li/api/v2/list_movies.json"
    url += `?query_term=${encodeURIComponent(query_term)}`
    if (sortBy && orderBy) {
        url += `&sort_by=${sortBy}&order_by=${orderBy}`;
    }
    if(genre){
        url += `&genre=${encodeURIComponent(genre)}`;
    }
    if(quality){
        url += `&quality=${encodeURIComponent(quality)}`;
    }
    if(rating>=0 && rating<=9){
        url += `&minimum_rating=${rating}`;
    }
    url += `&page=${page}`;
     console.log(url);
    let req = await fetch(url)
   
    let d = await req.json()


    return d;
}

const displayMovie = async (data) => {
    let moviesEle = document.getElementById("movies-list");
    // console.log(moviesEle);
    moviesEle.innerHTML = '';

    let moviesList = data.data.movies || []
    console.log(data);    
     moviesList.forEach(movie => {

        let tempMoiveCard = `<a href ="detail.html?movie_id=${movie.id}">
                                <div class="main   group relative w-full h-70 md:h-50 lg:h-70    overflow-hidden border-4 border-white 
                                    hover:border-3 hover:border-lime-400 ">
                                    <div class=" absolute inset-0 ">
                                        <img src="${movie.large_cover_image}" alt="" class="w-[100%] h-full object-cover">
                                    </div>
                                    <div class= "movie-detail absolute w-[100%] flex flex-col justify-center 
                                        items-center bg-black/70 text-white invisible group-hover:visible transition duration-3000 h-[100%]">
                                        <span class="text-lime-400 lg:text-4xl font-bold text-center">★</span>
                                        <p class="text-2xl font-bold opacity-0 group-hover:opacity-100 
                                        group-hover:translate-y-[-3px]
                                        transition-all duration-300 ease-in ">${movie.rating}/10</p>
                                        <p class="text-lg lg:text-2xl font-bold text-center mt-2 opacity-0 group-hover:opacity-100
                                        group-hover:translate-y-[-3px]
                                        transition-all duration-300 ease-in ">${movie.genres?.slice(0, 2).join("<br>")}</p>
                                        <span id="detail_btn" class="bg-lime-400 px-4 lg:px-6 rounded-[5px] py-1 mt-4 lg:text-xl font-semibold
                                        opacity-0 group-hover:opacity-100 group-hover:translate-y-[-3px]
                                        transition-all duration-300 ease-in ">view Details</span>
                                    </div>
                                </div>
                
                
            </a>
            <div>
                <a href="detail.html?movie_id=${movie.id}" class="movie-title block text-white font-semibold w-38 truncate">${movie.title}</a>
            <div class="year text-olive-500 font-semibold">${movie.year}</div>
             </div>`
          

        let movieCard = document.createElement('div')
        movieCard.innerHTML = tempMoiveCard;
        movieCard.className = "w-45  md:w-35 lg:w-45";
        moviesEle.append(movieCard);
    });
}
getdata().then((data) => {
    displayMovie(data);
    displayPagination(data);
});


// search movies by inputs 
const searchMovie = async () => {
    console.log(searchInputEle.value);
    let query = searchInputEle.value;
    let sortValue = sort_ele.value;
    let genreValue = genereEle.value;
    let qualityValue = qualityEle.value;
    let ratingValue = ratingEle.value;

    let sortBy = "";
    let orderBy = "";

    if (sortValue) {
        [sortBy, orderBy] = sortValue.split("-");
    }
    
    let data = await getdata(query,sortBy,orderBy,genreValue,qualityValue, ratingValue);
    displayMovie(data);

}


search_btn.addEventListener('click', searchMovie);
// pagination section


let currentPage = 1;
function displayPagination(data){
let paginationEle =document.getElementById("pagination");
let totalMovie = data.data.movie_count;
let pageLimit = data.data.limit;
let totalPages = Math.ceil(totalMovie / pageLimit);
let html = "";
        if(currentPage > 1){
 html += `
            <button onclick="changePage(1)" class = "focus:bg-lime-400 text-white font-semibold text-center p-2 border-1 border-olive-600 rounded-[3px] cursor-pointer hover:bg-lime-400">« First</button>
            <button onclick="changePage(${currentPage - 1})" class="focus:bg-lime-400 text-white font-semibold text-center p-2 border-1 border-olive-600 rounded-[3px] cursor-pointer hover:bg-lime-400">« Previous</button>`;
    }
    html += `
    <button onclick="changePage(1)"
            class="${currentPage === 1 ? 'bg-lime-400 ' : ''} 
            font-semibold text-center px-3 text-white border border-olive-600 rounded-[3px]">
            1</button>
`;
      if (totalPages >= 2) {
        html += `
            <button onclick="changePage(2)" class="${currentPage === 2 ? 'bg-lime-400 ' : ''} focus:bg-lime-400  text-white font-semibold text-center px-3 py-2 border-1 border-olive-600 rounded-[3px] cursor-pointer">2</button>`;
    }

    // ...
    if (currentPage > 4) {
        html += `<span class = "focus:bg-lime-400 text-white font-semibold text-center px-3 border-1 border-olive-600 rounded-[3px]">...</span>`;
    }
let startPage = Math.max(2, currentPage - 2);
let endPage = Math.min(totalPages - 1, currentPage + 7);
for(let i = startPage; i<=endPage ; i++){
    if (i <= 2) continue;

        html += `
            <button
                onclick="changePage(${i})"
                class="${i === currentPage ? 'bg-lime-400 text-white' : ''} text-white font-semibold text-center px-3 py-2 border-1 border-olive-600 rounded-[3px] cursor-pointer hover:bg-lime-400">
                ${i}
            </button>`;
    }
    if (currentPage + 4 < totalPages) {
        html += `<span class = "focus:bg-lime-400 text-white font-semibold text-center px-3 py-2 border-1 border-olive-600 rounded-[3px] cursor-pointer hover:bg-lime-400">...</span>`;
    }
        
    if (currentPage < totalPages) {
        html += `
            <button onclick="changePage(${currentPage + 1})" class = "focus:bg-lime-400 text-white font-semibold text-center px-3 py-2 border-1 border-olive-600 rounded-[3px] cursor-pointer hover:bg-lime-400">
                Next »
            </button>
        `;
    }

    // 13. HTML page par show karo
    paginationEle.innerHTML = html;

}

async function changePage(page){
 currentPage = page;
 let query = searchInputEle.value;
 let sortValue = sort_ele.value;
let genreValue = genereEle.value;
let qualityValue = qualityEle.value;
let ratingValue = ratingEle.value;

let sortBy = "";
let orderBy = "";

    if (sortValue) {
        [sortBy, orderBy] = sortValue.split("-");
    }

     let data = await getdata(
        query,
        sortBy,
        orderBy,
        genreValue,
        qualityValue,
        ratingValue,
        currentPage
    );
    displayMovie(data);
    displayPagination(data);
}


let searchIcon = document.getElementById("search-icon");

function filterMovie(){
let searchSection = document.getElementById("search_Movie");
searchSection.classList.toggle("hidden");

}
searchIcon.addEventListener('click',filterMovie)