async function getdata() {
       const params = new URLSearchParams(window.location.search);
        let movieId = params.get("movie_id");
    let url =  `https://movies-api.accel.li/api/v2/movie_details.json?movie_id=${movieId}`;
    let suggestionApi =`https://movies-api.accel.li/api/v2/movie_suggestions.json?movie_id=${movieId}`;
    

      console.log(movieId);
      
    let request = await fetch(url);
    let data = await request.json();
     console.log({data,movieId});

    let requestSimiler =  await fetch(suggestionApi);
    let similerMoviedata = await requestSimiler.json();
    // console.log(similerMoviedata);
    // console.log(suggestionApi);
    
   
    

    return {data, movieId,similerMoviedata};
}
const displayMovieDetaile = async()=>{
    const  {data, movieId,similerMoviedata} = await getdata();
   const moviedata = data.data.movie || {};

console.log(movieId);

   //suggestion data 
   const similarMovie = similerMoviedata.data.movies || [];
   console.log(similerMoviedata);
   
//    console.log(data);
   
//    console.log(moviedata);
   
const detailEle = document.getElementById("movie-detail");   

const tempdetail = `<div class="flex justify-between">
                <div><img src="${moviedata.medium_cover_image}" class="border-3 border-white h-full mr-8" alt=""></div>
                <div>
                    <h1 class="text-3xl text-white font-bold mb-6">${moviedata.title}</h1>
                    <p class="text-white font-semibold text-lg">${moviedata.year} <a href="" class="uppercase text-sky-200">[${moviedata.language}]</a></p>
                    <p  class="text-white font-semibold text-lg">${moviedata.genres?.join(" / ")}</p>
                    <div class="flex flex-col mt-5 text-white">
                        <div class="mb-4">
                            <span class="text italic text-lg font-semibold">Available  in:</span>
                            ${moviedata.torrents.map(torrent=>`
                                 <a href="#" class="border-2 px-4 py-1 rounded-[5px] border-olive-600 ">${torrent.quality} <span class="text-lime-400">${torrent.type}</span>
                                 <span class="text-lime-400">${torrent.video_codec}</span>
                                 </a>
                            `)?.join("")}
                           
                        </div>
                        <span class="mb-2 text-olive-400 ">Web:same quality as BluRay</span>
                        <span class="text-olive-400">BluRay estimated release date:<span class="ml-2 text-sky-200">
                        ${moviedata.torrents?.[0]?.date_uploaded}</span></span>
                        <div class="mt-3">     
                            <a href="#"  class="border-2 px-4 py-1 rounded-[5px] border-olive-600 "> <i class="fa-solid fa-download text-lime-400 mr-2"></i>Download Subtitles</a>
                        </div>
                        <div>
                            <div class="flex gap-8 p-3 items-center">
                                <i class="fa-solid fa-heart  text-lime-400"></i>
                                <span class="font-semibold text-lg">${moviedata.like_count}</span>
                            </div>
                            
                            <div class="rating text-white font-semibold flex gap-5">
                                <a href="#" class="bg-yellow-500 rounded-[3px] px-[2px] text-black font-bold">IMDB</a>
                                <div><span>${moviedata.rating}</span><span class="text-olive-400 font-sm">/10</span></div>
                                <div>
                                    <i class="fa-solid fa-star text-lime-400"></i>
                                    <span class="text-olive-400">432</span>
                                </div>
                                
                                
                            </div>
                        </div>

                    </div>

                </div>
            <div>
                <p class="text-white font-semibold">Similar Movie</p>
                <div class="grid grid-cols-2 gap-5">
                    ${similarMovie.map(movie => `
                        <a href = "detail.html?movie_id=${movie.id}">
                        <img 
                            src="${movie.medium_cover_image}" 
                            class="w-25 border-3 border-white hover:border-2 hover:border-lime-400" 
                            alt="${movie.title}"
                        >
                        </a>
                    `).join("")}
                </div>
            </div>
        </div>`
            detailEle.innerHTML= tempdetail;
   
}
displayMovieDetaile();


